/** 検索キーワードを広げる。
 *
 * Search Console に出てくるのは「すでに表示されたクエリ」だけなので、
 * まだ1回も表示されていない需要は見えない。そこを Google のサジェストで補う。
 *
 * サジェストは公式APIではないので、間隔を空けて少しずつ叩く。
 * 取れた語は Search Console の実績と突き合わせて、
 *   既出  … すでに表示されている（順位を上げる話）
 *   未開拓 … 一度も表示されていない（記事を書く話）
 * に仕分ける。
 */
import { suggest, sleep } from "./lib/api.mjs";
import { PREFECTURE_LABELS } from "./lib/vocab.mjs";

const INTERVAL_MS = 400;

/** 語尾に足して裾を広げる修飾語。ゴルフ場探しで実際に併記されるもの。 */
const MODIFIERS = [
  "おすすめ",
  "安い",
  "初心者",
  "予約",
  "口コミ",
  "1人",
  "早朝",
  "電車",
  "練習場",
  "ランキング",
];

/** 種になる語を組み立てる。
 *  Search Console の上位クエリ ＋ 都県×切り口の掛け合わせ。 */
export function seeds({ gsc, posts, extra = [] }) {
  const fromGsc = (gsc?.byQuery ?? [])
    .slice()
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15)
    .map(q => q.query);

  const fromPosts = [
    ...new Set(
      posts
        .filter(p => p.prefecture)
        .map(p => `${PREFECTURE_LABELS[p.prefecture] ?? p.prefecture} ゴルフ場`)
    ),
  ];

  return [...new Set([...extra, ...fromGsc, ...fromPosts])].filter(Boolean);
}

export async function expand(seedWords, { log = () => {}, withModifiers = true } = {}) {
  const found = new Map();
  const record = (word, from) => {
    if (!word) return;
    if (!found.has(word)) found.set(word, { keyword: word, from: new Set() });
    found.get(word).from.add(from);
  };

  const queue = withModifiers
    ? seedWords.flatMap(s => [s, ...MODIFIERS.map(m => `${s} ${m}`)])
    : seedWords;

  for (const [i, q] of queue.entries()) {
    log(`[${i + 1}/${queue.length}] ${q}`);
    try {
      for (const s of await suggest(q)) record(s, q);
    } catch (e) {
      log(`  取得できず: ${e.message}`);
    }
    await sleep(INTERVAL_MS);
  }

  return [...found.values()].map(v => ({ keyword: v.keyword, from: [...v.from] }));
}

/** サジェストで拾った語を、Search Console の実績と突き合わせる。 */
export function classify(keywords, gsc) {
  const seen = new Map((gsc?.byQuery ?? []).map(q => [q.query, q]));
  return keywords
    .map(k => {
      const hit = seen.get(k.keyword);
      return {
        ...k,
        status: hit ? "既出" : "未開拓",
        impressions: hit?.impressions ?? 0,
        clicks: hit?.clicks ?? 0,
        position: hit ? Number(hit.position.toFixed(1)) : null,
      };
    })
    .sort((a, b) => b.impressions - a.impressions || a.keyword.localeCompare(b.keyword, "ja"));
}

export function printKeywords(rows) {
  const seen = rows.filter(r => r.status === "既出");
  const fresh = rows.filter(r => r.status === "未開拓");
  console.log(`\nサジェスト ${rows.length}語（既出 ${seen.length} / 未開拓 ${fresh.length}）`);

  if (seen.length) {
    console.log("\n既出（順位を上げる話）");
    for (const r of seen.slice(0, 15)) {
      console.log(`  ${String(r.impressions).padStart(5)}回 ${String(r.position).padStart(5)}位  ${r.keyword}`);
    }
  }
  if (fresh.length) {
    console.log("\n未開拓（記事を書く話）");
    for (const r of fresh.slice(0, 30)) console.log(`         ${r.keyword}`);
    if (fresh.length > 30) console.log(`         …ほか${fresh.length - 30}語`);
  }
}
