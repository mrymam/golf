/** URL検査（Issue #3）。
 *
 * 「書いたのに検索に出ない」の原因は、たいてい順位ではなく登録。
 * 表示回数の分析より先にここを見る。
 *
 * 割り当ては 1日2000件・1分600件。20ページ程度なら間隔を空けても数秒。
 */
import { inspectUrl, sleep } from "./lib/api.mjs";
import { indexStatusPath, readJson, writeJson } from "./lib/store.mjs";

const INTERVAL_MS = 150;

export async function inspectAll({ siteUrl, origin, paths, log = () => {} }) {
  const results = [];

  for (const [i, path] of paths.entries()) {
    const url = origin + path;
    log(`[${i + 1}/${paths.length}] ${path}`);
    try {
      const r = await inspectUrl(siteUrl, url);
      results.push({ path, ...r });
    } catch (e) {
      results.push({ path, url, verdict: "ERROR", coverageState: e.message });
    }
    await sleep(INTERVAL_MS);
  }

  const pass = results.filter(r => r.verdict === "PASS").length;
  const previous = readJson(indexStatusPath);
  const status = {
    checkedAt: new Date().toISOString(),
    site: siteUrl,
    total: results.length,
    pass,
    results,
    // 推移だけ残す（毎回の全文は残さない）
    history: [
      ...(previous?.history ?? []).slice(-23),
      { checkedAt: new Date().toISOString().slice(0, 10), total: results.length, pass },
    ],
  };
  writeJson(indexStatusPath, status);
  return status;
}

export function printIndexStatus(status) {
  console.log(`\n登録済み ${status.pass} / ${status.total}`);
  const ng = status.results.filter(r => r.verdict !== "PASS");
  if (!ng.length) {
    console.log("すべて登録されている。");
    return;
  }
  console.log("\n登録されていないURL");
  for (const r of ng) {
    console.log(`  ✖ ${r.path}`);
    console.log(`      ${r.verdict}${r.coverageState ? ` / ${r.coverageState}` : ""}`);
    if (r.googleCanonical && r.userCanonical && r.googleCanonical !== r.userCanonical) {
      console.log(`      正規URLのズレ 申告 ${r.userCanonical} → Google ${r.googleCanonical}`);
    }
  }
}
