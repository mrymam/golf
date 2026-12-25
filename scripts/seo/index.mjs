#!/usr/bin/env node
/** Search Console と GA4 を読んで、次に書く・直す記事を出すツール。
 *
 *   pnpm seo:login              初回だけ。gcloud でブラウザ認可
 *   pnpm seo:setup              認証・サイト・プロパティの確認
 *   pnpm seo                    月次レポート（直近28日 vs その前の28日）
 *   pnpm seo --weekly           週次レポート（直近7日）
 *   pnpm seo --all              計測開始からの累計（基準値の保存）
 *   pnpm seo --inspect          レポートのついでに URL 検査もやり直す
 *   pnpm seo:inspect            URL検査だけ（インデックス状況）
 *   pnpm seo:keywords "栃木 ゴルフ場"   サジェストでキーワードを広げる
 *
 * 出力:
 *   data/seo/latest.json                   AI が読む構造化データ
 *   data/seo/snapshots/<kind>-<日付>.json   期間ごとの記録（git に残す）
 *   docs/reports/seo/<日付>-<kind>.md       人間が読むレポート
 *
 * 認証は gcloud の ADC。鍵は .env に置かない（lib/auth.mjs）。
 */
import { loadEnv } from "../check/lib/env.mjs";
import { login, accessToken, quotaProject, configDir } from "./lib/auth.mjs";
import { gscSites, ga4Properties } from "./lib/api.mjs";
import { loadPosts, allPaths, siteOrigin } from "./lib/posts.mjs";
import { period, label } from "./lib/period.mjs";
import {
  writeJson,
  writeText,
  readJson,
  snapshotPath,
  latestPath,
  indexStatusPath,
  reportPath,
} from "./lib/store.mjs";
import { collect } from "./fetch.mjs";
import { analyze } from "./analyze.mjs";
import { buildReport, printSummary } from "./report.mjs";
import { inspectAll, printIndexStatus } from "./inspect.mjs";
import { seeds, expand, classify, printKeywords } from "./keywords.mjs";

const args = process.argv.slice(2);
const flag = n => args.includes(`--${n}`);
const value = n => args.find(a => a.startsWith(`--${n}=`))?.split("=")[1];
const positional = args.filter(a => !a.startsWith("--"));
const command = ["login", "setup", "inspect", "keywords", "report"].includes(positional[0])
  ? positional.shift()
  : "report";

const quiet = flag("quiet");
const log = (...m) => !quiet && console.log(...m);

loadEnv();
const origin = siteOrigin();
const siteUrl = process.env.GSC_SITE_URL || `${origin}/`;
const propertyId = process.env.GA4_PROPERTY_ID || "";

function kindFromFlags() {
  if (flag("all")) return "all";
  if (flag("weekly")) return "weekly";
  return "monthly";
}

// ── login ───────────────────────────────────────────────────────

if (command === "login") {
  login();
  console.log("\n認可しました。`pnpm seo:setup` で確認してください。");
  process.exit(0);
}

// ── setup ───────────────────────────────────────────────────────

if (command === "setup") {
  console.log(`gcloud 設定ディレクトリ  ${configDir()}`);
  console.log(`クォータプロジェクト     ${quotaProject() || "（未設定）"}`);

  try {
    accessToken();
    console.log("アクセストークン         取得できた");
  } catch (e) {
    console.error(`\n✖ ${e.message}`);
    process.exit(1);
  }

  console.log("\n── Search Console のプロパティ ──");
  try {
    const sites = await gscSites();
    if (!sites.length) console.log("  （このアカウントで見られるプロパティが無い）");
    for (const s of sites) {
      const mark = s.siteUrl === siteUrl ? "→" : " ";
      console.log(`  ${mark} ${s.siteUrl}  (${s.permissionLevel})`);
    }
    console.log(`\n  いま使う設定: GSC_SITE_URL=${siteUrl}`);
  } catch (e) {
    console.log(`  取れない: ${e.message}`);
  }

  console.log("\n── GA4 のプロパティ ──");
  try {
    const props = await ga4Properties();
    if (!props.length) console.log("  （このアカウントで見られるプロパティが無い）");
    for (const p of props) {
      const mark = p.id === propertyId ? "→" : " ";
      console.log(`  ${mark} ${p.id}  ${p.account} / ${p.property}`);
    }
    console.log(
      `\n  いま使う設定: GA4_PROPERTY_ID=${propertyId || "（未設定。上の数値を .env に書く）"}`
    );
  } catch (e) {
    console.log(`  取れない: ${e.message}`);
  }

  process.exit(0);
}

// ── inspect ─────────────────────────────────────────────────────

const posts = loadPosts();

if (command === "inspect") {
  const status = await inspectAll({ siteUrl, origin, paths: allPaths(posts), log });
  printIndexStatus(status);
  console.log(`\n${indexStatusPath} に保存しました。`);
  process.exit(0);
}

// ── keywords ────────────────────────────────────────────────────

if (command === "keywords") {
  const latest = readJson(latestPath);
  const seedWords = positional.length
    ? positional
    : seeds({ gsc: latest?.raw?.gsc, posts, extra: [] });

  log(`種になる語 ${seedWords.length}件から広げます`);
  const found = await expand(seedWords, { log: m => log(`  ${m}`) });
  const rows = classify(found, latest?.raw?.gsc);

  const file = "data/seo/keywords.json";
  writeJson(file, {
    generatedAt: new Date().toISOString(),
    seeds: seedWords,
    total: rows.length,
    keywords: rows,
  });
  printKeywords(rows);
  console.log(`\n${file} に保存しました。`);
  process.exit(0);
}

// ── report（既定） ──────────────────────────────────────────────

const p = period(kindFromFlags(), { endDate: value("end"), startDate: value("start") });
log(`対象サイト  ${siteUrl}`);
log(`集計期間    ${label(p)}`);

const data = await collect({ period: p, siteUrl, propertyId, log: m => log(`  ${m}`) });

let indexStatus = readJson(indexStatusPath);
if (flag("inspect") || !indexStatus) {
  log("URL検査");
  indexStatus = await inspectAll({ siteUrl, origin, paths: allPaths(posts), log: m => log(`  ${m}`) });
}

const result = analyze({ data, posts, indexStatus, period: p });

const snapshot = {
  generatedAt: new Date().toISOString(),
  site: siteUrl,
  period: p,
  summary: result.summary,
  pages: result.pages,
  actions: result.actions,
  posts: posts.map(({ path, file, title, prefecture, theme, pubDate, modDate, courseCards }) => ({
    path,
    file,
    title,
    prefecture,
    theme,
    pubDate,
    modDate,
    courseCards,
  })),
  indexStatus: indexStatus
    ? {
        checkedAt: indexStatus.checkedAt,
        pass: indexStatus.pass,
        total: indexStatus.total,
        notIndexed: indexStatus.results
          .filter(r => r.verdict !== "PASS")
          .map(r => ({ path: r.path, verdict: r.verdict, coverageState: r.coverageState })),
      }
    : null,
  // 生データも残す（AI が独自に集計し直せるように）
  raw: data,
};

const snapFile = snapshotPath(p.kind, p.current.endDate);
writeJson(snapFile, snapshot);
writeJson(latestPath, snapshot);

const md = buildReport({
  period: p,
  result,
  indexStatus,
  site: siteUrl,
  fetchedAt: snapshot.generatedAt,
});
const mdFile = reportPath(p.kind, p.current.endDate);
writeText(mdFile, md);

if (flag("json")) {
  console.log(JSON.stringify(snapshot, null, 2));
} else {
  printSummary(result, p);
  console.log(`\nレポート      ${mdFile}`);
  console.log(`構造化データ  ${snapFile}`);
  console.log(`              ${latestPath}（最新への近道。/seo-action が読む）`);
}
