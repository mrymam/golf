import { loadPages, openTags } from "../lib/dist.mjs";

export const name = "weight";
export const title = "ページの重さ";

const HTML_WARN = 150 * 1024;

export function run(report) {
  const pages = loadPages();
  const heavy = [];
  const rows = [];

  for (const { url, html } of pages) {
    const bytes = Buffer.byteLength(html);
    const imgs = openTags(html, "img").length;
    rows.push({ url, bytes, imgs });
    if (bytes > HTML_WARN) {
      heavy.push(`${(bytes / 1024).toFixed(0)}KB / 画像${imgs}枚 ${url}`);
    }
  }

  if (heavy.length) {
    report.warn(name, `HTMLが${HTML_WARN / 1024}KB超 ${heavy.length}件`, heavy);
  }

  rows.sort((a, b) => b.bytes - a.bytes);
  const totalKb = rows.reduce((s, r) => s + r.bytes, 0) / 1024;
  report.info(
    name,
    `HTML合計 ${totalKb.toFixed(0)}KB / ${rows.length}ページ`,
    rows.slice(0, 3).map(r => `${(r.bytes / 1024).toFixed(0)}KB 画像${r.imgs}枚 ${r.url}`)
  );
}
