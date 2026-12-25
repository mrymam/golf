/** dist/ を読み込んで、各チェックが使いやすい形にする。
 *
 * 外部ライブラリは使わない。HTMLは正規表現で雑に見ているだけで、
 * 厳密なパースはしていない。壊れたHTMLを見つけるのが目的ではなく、
 * 「書いたはずのものが出ているか」を見るのが目的。
 */
import fs from "node:fs";
import path from "node:path";

export const DIST = "dist";

export function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

/** dist 内の全ファイルパス（URLパス表記） */
export function allFilePaths() {
  return new Set(walk(DIST).map(f => "/" + path.relative(DIST, f)));
}

/** HTMLページの一覧。url は末尾スラッシュ付きの正規形 */
export function loadPages() {
  return walk(DIST)
    .filter(f => f.endsWith(".html"))
    .map(file => {
      const rel = "/" + path.relative(DIST, file);
      const url = rel.replace(/index\.html$/, "").replace(/\.html$/, "/");
      return { file, url, html: fs.readFileSync(file, "utf-8") };
    })
    .sort((a, b) => a.url.localeCompare(b.url));
}

/** 記事ページかどうか */
export function isPost(url) {
  return /^\/posts\/[^/]+\/$/.test(url);
}

/** <tag ...> の属性を取り出す */
export function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][-\w:.]*)(?:="([^"]*)")?/g)) {
    if (m.index === 0) continue; // タグ名自体
    out[m[1].toLowerCase()] = m[2] ?? "";
  }
  return out;
}

/** 指定した要素の開始タグを全部拾う */
export function openTags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(m => m[0]);
}

/** <title> などの中身 */
export function textOf(html, name) {
  const m = html.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return m ? m[1].replace(/<[^>]+>/g, "").trim() : null;
}

/** <meta name="..." content="..."> / property 版 */
export function meta(html, key) {
  const m = html.match(
    new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]*content="([^"]*)"`, "i")
  );
  return m ? m[1] : null;
}

/** 文字参照をざっくり戻す（長さを数えるとき用） */
export function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&raquo;/g, "»");
}
