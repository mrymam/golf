import { loadPages, openTags, attrs } from "../lib/dist.mjs";

export const name = "images";
export const title = "画像";

/** 楽天アフィリエイトが生成したHTMLは改変が禁止されているので、
 *  width / height や loading を足せない。指摘しても直せないため除外する。 */
const UNEDITABLE = /afl\.rakuten\.co\.jp/;

export function run(report) {
  const pages = loadPages();
  const mixed = [];
  const noDim = [];
  const noAlt = [];
  const eager = [];
  const hosts = new Map();
  let total = 0;

  for (const { url, html } of pages) {
    // ヒーロー画像は1枚目なので eager のままでよい
    let index = 0;
    for (const tag of openTags(html, "img")) {
      const a = attrs(tag);
      const src = a.src ?? "";
      total++;
      index++;

      if (src.startsWith("http://")) mixed.push(`${url} ${src}`);

      if (!UNEDITABLE.test(src)) {
        if (!a.width || !a.height) noDim.push(`${url} ${src.slice(0, 70)}`);
        if (a.alt === undefined) noAlt.push(`${url} ${src.slice(0, 70)}`);
        if (index > 1 && a.loading !== "lazy") eager.push(`${url} ${src.slice(0, 70)}`);
      }

      const host = src.startsWith("http") ? new URL(src).host : "(自サイト)";
      hosts.set(host, (hosts.get(host) ?? 0) + 1);
    }
  }

  if (mixed.length) {
    report.error(
      name,
      `http:// の画像 ${mixed.length}件（mixed content。HTTPSページでブロックされる）`,
      mixed
    );
  }
  if (noAlt.length) report.warn(name, `alt なし ${noAlt.length}件`, noAlt);
  if (noDim.length) {
    report.warn(
      name,
      `width / height なし ${noDim.length}件（CLSの原因）`,
      [...new Set(noDim.map(s => s.split(" ")[1]))].slice(0, 6)
    );
  }
  if (eager.length) {
    report.warn(name, `2枚目以降で loading="lazy" なし ${eager.length}件`, eager);
  }

  const ext = [...hosts].filter(([h]) => h !== "(自サイト)").sort((a, b) => b[1] - a[1]);
  report.info(
    name,
    `画像 ${total}枚 / 外部ホスト ${ext.length}件`,
    ext.slice(0, 5).map(([h, n]) => `${n}枚 ${h}`)
  );
}
