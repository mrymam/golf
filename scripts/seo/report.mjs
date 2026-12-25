/** 人間が読むレポート（Markdown）を組み立てる。
 *
 * 形は Issue #5 の月次レビューのテンプレートに合わせている。
 * 数字をただ並べず、「次に試す変更」まで1行で書くのが目的。
 */
import { label } from "./lib/period.mjs";
import { pathKind } from "./lib/posts.mjs";

const esc = s => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const pct = n => (n === null || n === undefined ? "—" : `${(n * 100).toFixed(1)}%`);
const pos = n => (n === null || n === undefined ? "—" : n.toFixed(1));

/** 増減の表示。順位だけは小さいほうが良いので向きを反転する。 */
function diff(n, { lowerIsBetter = false, digits = 0, percent = false } = {}) {
  if (n === null || n === undefined) return "—";
  const v = percent ? n * 100 : n;
  const sign = v > 0 ? "+" : "";
  const body = `${sign}${v.toFixed(digits)}${percent ? "pt" : ""}`;
  if (Math.abs(v) < (percent ? 0.1 : 0.05)) return "±0";
  const good = lowerIsBetter ? v < 0 : v > 0;
  return `${body} ${good ? "▲" : "▼"}`;
}

const TYPE_LABEL = {
  index: "検索に登録されていない",
  "no-impressions": "公開済みだが表示されない",
  rewrite: "あと一歩で上位（リライト）",
  title: "表示される割にクリックされない（タイトル）",
  new: "受け止める記事がない（新規）",
  cannibal: "記事どうしの食い合い",
  cv: "読まれるが予約先へ行かない",
  drop: "順位の下落",
};

export function buildReport({ period, result, indexStatus, site, fetchedAt }) {
  const { summary, pages, actions } = result;
  const kindLabel = period.kind === "all" ? "累計" : period.kind === "weekly" ? "週次" : "月次";
  const L = [];

  L.push(`# SEO レポート ${period.current.endDate}（${kindLabel}）`);
  L.push("");
  L.push(`- 対象サイト: ${site}`);
  L.push(`- 集計期間: ${label(period)}`);
  L.push(`- 取得日: ${fetchedAt.slice(0, 10)}`);
  L.push("");
  if (summary.note) L.push(`> ${summary.note}`, "");

  // ── サマリ ──
  L.push("## サマリ");
  L.push("");
  const g = summary.gsc;
  const d = g.delta;
  L.push("| 指標 | 今期 | 前期比 |");
  L.push("| --- | ---: | ---: |");
  L.push(`| クリック | ${g.clicks} | ${diff(d?.clicks)} |`);
  L.push(`| 表示回数 | ${g.impressions} | ${diff(d?.impressions)} |`);
  L.push(`| CTR | ${pct(g.ctr)} | ${diff(d?.ctr, { digits: 2, percent: true })} |`);
  L.push(
    `| 平均掲載順位 | ${pos(g.position)} | ${diff(d?.position, { lowerIsBetter: true, digits: 1 })} |`
  );
  if (summary.ga4.available !== false) {
    const a = summary.ga4;
    L.push(`| セッション (GA4) | ${a.sessions} | ${diff(a.delta?.sessions)} |`);
    L.push(`| ユーザー (GA4) | ${a.users} | ${diff(a.delta?.users)} |`);
    L.push(`| 予約先クリック | ${a.affiliateClicks} | ${diff(a.delta?.affiliateClicks)} |`);
  } else {
    L.push("");
    L.push(`> GA4 は取れていない: ${summary.ga4.reason}`);
  }
  L.push("");

  // ── レビュー表 ──
  L.push("## ページ別");
  L.push("");
  if (!pages.length) {
    L.push("表示された記事ページがまだない。");
  } else {
    L.push(
      "| 対象ページ | 主な検索語 | 表示 | クリック | CTR | 平均順位 | 予約先 | 次に試す変更 |"
    );
    L.push("| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |");
    for (const p of pages) {
      const name = p.title ? `[${esc(p.title)}](${p.path})` : p.path;
      L.push(
        `| ${name} | ${esc(p.topQueries.join(" / "))} | ${p.impressions} | ${p.clicks} | ` +
          `${pct(p.ctr)} | ${pos(p.position)} | ${p.affiliateClicks ?? "—"} | ${esc(p.next)} |`
      );
    }
  }
  L.push("");

  // ── 次にやること ──
  L.push("## 次にやること");
  L.push("");
  if (!actions.length) {
    L.push("しきい値を超えた改善候補はなし。データが貯まるまでは順位の上下を気にしない。");
  }
  let currentPriority = "";
  for (const a of actions) {
    if (a.priority !== currentPriority) {
      currentPriority = a.priority;
      L.push(`### ${a.priority}`);
      L.push("");
    }
    L.push(`#### ${a.title}`);
    L.push("");
    L.push(`- 種類: ${TYPE_LABEL[a.type] ?? a.type}`);
    if (a.path) L.push(`- ページ: ${a.path}（${pathKind(a.path)}）`);
    if (a.file) L.push(`- ファイル: \`src/data/blog/${a.file}\``);
    L.push(`- 状況: ${a.summary}`);
    for (const e of a.evidence ?? []) L.push(`  - ${e}`);
    if (a.queries?.length) {
      L.push("");
      L.push("| 検索語 | 表示 | クリック | 順位 |");
      L.push("| --- | ---: | ---: | ---: |");
      for (const q of a.queries) {
        L.push(`| ${esc(q.query)} | ${q.impressions} | ${q.clicks} | ${q.position} |`);
      }
    }
    L.push("");
    L.push(`**次に試す変更**: ${a.suggestion}`);
    L.push("");
  }

  // ── インデックス状況 ──
  if (indexStatus?.results?.length) {
    const ng = indexStatus.results.filter(r => r.verdict !== "PASS");
    L.push("## インデックス状況");
    L.push("");
    L.push(`- 検査日: ${indexStatus.checkedAt.slice(0, 10)}`);
    L.push(`- 登録済み ${indexStatus.results.length - ng.length} / ${indexStatus.results.length}`);
    L.push("");
    if (ng.length) {
      L.push("| URL | 判定 | カバレッジ | 最終クロール |");
      L.push("| --- | --- | --- | --- |");
      for (const r of ng) {
        L.push(
          `| ${r.path} | ${r.verdict} | ${esc(r.coverageState)} | ${r.lastCrawlTime?.slice(0, 10) || "—"} |`
        );
      }
      L.push("");
    }
  }

  // ── 記録欄 ──
  L.push("## メモ");
  L.push("");
  L.push("<!-- 季節・曜日・連休・料金改定・記事の更新など、数字の背景をここに書く -->");
  L.push("");
  L.push("| 日付 | 変更したこと |");
  L.push("| --- | --- |");
  L.push("|  |  |");
  L.push("");

  return L.join("\n");
}

/** ターミナルに出す短いサマリ。 */
export function printSummary(result, period) {
  const g = result.summary.gsc;
  const d = g.delta;
  console.log(`\n期間  ${label(period)}`);
  console.log(
    `検索  クリック ${g.clicks}（${diff(d?.clicks)}） / 表示 ${g.impressions}（${diff(d?.impressions)}） / ` +
      `CTR ${pct(g.ctr)} / 平均${pos(g.position)}位`
  );
  if (result.summary.ga4.available !== false) {
    const a = result.summary.ga4;
    console.log(
      `GA4   セッション ${a.sessions} / ユーザー ${a.users} / 予約先クリック ${a.affiliateClicks}`
    );
  }

  const counts = result.summary.counts;
  if (Object.keys(counts).length) {
    console.log("\n改善候補");
    for (const [type, n] of Object.entries(counts)) {
      console.log(`  ${String(n).padStart(3)}件  ${TYPE_LABEL[type] ?? type}`);
    }
  } else {
    console.log("\nしきい値を超えた改善候補はなし。");
  }
}
