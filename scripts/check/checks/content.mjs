/** 記事のソース（src/data/blog/*.mdx）を見る唯一のチェック。
 *  ビルド成果物からは分からない「書き手の意図とのズレ」を拾う。
 */
import fs from "node:fs";
import path from "node:path";

export const name = "content";
export const title = "記事のフロントマターと本文";

const BLOG_DIR = "src/data/blog";

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-zA-Z]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^"|"$/g, "").trim();
  }
  return out;
}

export function run(report) {
  const files = fs.readdirSync(BLOG_DIR).filter(f => /\.mdx?$/.test(f));
  const noTaxonomy = [];
  const futurePublished = [];
  const countMismatch = [];
  const tableMismatch = [];

  for (const file of files) {
    const src = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const fm = frontmatter(src);
    if (fm.draft === "true") continue;

    // theme は必須。ハブページと関連記事がこれで組み上がる。
    // 当てはまる切り口がなければ src/data/taxonomy.ts の THEMES に足す（3行）。
    // prefecture は任意。「関東で◯◯なコース」のような横断記事を書けるようにしている。
    if (!fm.theme) noTaxonomy.push(`${file} theme がない`);
    if (fm.pubDatetime && new Date(fm.pubDatetime).getTime() > Date.now()) {
      futurePublished.push(`${file} ${fm.pubDatetime}`);
    }

    // タイトルの「N選」と GolfCourseCard の数
    const declared = fm.title?.match(/(\d+)選/)?.[1];
    const cards = (src.match(/<GolfCourseCard\b/g) ?? []).length;
    if (declared && Number(declared) !== cards) {
      countMismatch.push(`${file} タイトルは${declared}選だが GolfCourseCard は${cards}個`);
    }

    // 比較表の行数（最初のテーブル）とカード数
    const table = src.match(/\n\|[^\n]*\|\n\|[\s|:-]+\|\n((?:\|[^\n]*\|\n)+)/);
    if (table && cards > 0) {
      const rows = table[1].trim().split("\n").length;
      if (rows !== cards) {
        tableMismatch.push(`${file} 比較表${rows}行 / カード${cards}個`);
      }
    }
  }

  if (noTaxonomy.length) {
    report.error(
      name,
      `theme の欠落 ${noTaxonomy.length}件（当てはまる切り口がなければ taxonomy.ts に足す）`,
      noTaxonomy
    );
  }
  if (futurePublished.length) {
    report.error(
      name,
      `公開日が未来なのに draft: false ${futurePublished.length}件（孤立ページになる）`,
      futurePublished
    );
  }
  if (countMismatch.length) {
    report.error(name, `タイトルの「N選」と紹介数が不一致 ${countMismatch.length}件`, countMismatch);
  }
  if (tableMismatch.length) {
    report.warn(name, `比較表の行数と紹介数が不一致 ${tableMismatch.length}件`, tableMismatch);
  }
  report.info(name, `記事 ${files.length}本を検査`);
}
