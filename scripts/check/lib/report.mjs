/** チェック結果の集約と出力。
 *
 * error が1件でもあれば終了コード1。warn と info は出すだけ。
 */

const MARK = { error: "✖", warn: "▲", info: "·" };
const MAX_DETAIL = 8;

export function createReport() {
  const items = [];
  const make = level => (check, message, detail) =>
    items.push({ level, check, message, detail });
  return { items, error: make("error"), warn: make("warn"), info: make("info") };
}

function pad(s, n) {
  // 全角を2文字ぶんとして数える
  let w = 0;
  for (const ch of s) w += /[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 2 : 1;
  return s + " ".repeat(Math.max(0, n - w));
}

export function print(items, checks, { json = false, elapsed = 0 } = {}) {
  if (json) {
    console.log(JSON.stringify({ elapsed, items }, null, 2));
    return items.filter(i => i.level === "error").length;
  }

  const counts = { error: 0, warn: 0, info: 0 };
  const per = new Map(checks.map(c => [c.name, { error: 0, warn: 0, info: 0 }]));
  for (const i of items) {
    counts[i.level]++;
    if (per.has(i.check)) per.get(i.check)[i.level]++;
  }

  // ── サマリ ──
  console.log("\n" + pad("チェック", 18) + pad("内容", 26) + "  ✖    ▲    ·");
  console.log("─".repeat(62));
  for (const c of checks) {
    const n = per.get(c.name);
    const mark = n.error ? "✖" : n.warn ? "▲" : "✓";
    console.log(
      pad(`${mark} ${c.name}`, 18) + pad(c.title, 26) +
      `${String(n.error).padStart(3)}  ${String(n.warn).padStart(3)}  ${String(n.info).padStart(3)}`
    );
  }
  console.log("─".repeat(62));
  console.log(
    pad("合計", 44) +
    `${String(counts.error).padStart(3)}  ${String(counts.warn).padStart(3)}  ${String(counts.info).padStart(3)}` +
    `   (${(elapsed / 1000).toFixed(1)}s)`
  );

  // ── 明細 ──
  const byCheck = new Map();
  for (const i of items) {
    if (!byCheck.has(i.check)) byCheck.set(i.check, []);
    byCheck.get(i.check).push(i);
  }
  for (const [check, list] of byCheck) {
    console.log(`\n[${check}]`);
    for (const i of list) {
      console.log(`  ${MARK[i.level]} ${i.message}`);
      if (!i.detail) continue;
      const lines = Array.isArray(i.detail) ? i.detail : [i.detail];
      for (const line of lines.slice(0, MAX_DETAIL)) console.log(`      ${line}`);
      if (lines.length > MAX_DETAIL) console.log(`      …ほか${lines.length - MAX_DETAIL}件`);
    }
  }

  console.log(
    counts.error
      ? `\n${MARK.error} error が ${counts.error}件あります。修正してください。`
      : `\n${counts.warn ? MARK.warn + " warn はありますが、" : ""}error はありません。`
  );
  return counts.error;
}
