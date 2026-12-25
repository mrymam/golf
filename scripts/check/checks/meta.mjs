import { loadPages, textOf, meta, decode, openTags } from "../lib/dist.mjs";

export const name = "meta";
export const title = "タイトル・説明文";

const TITLE_MAX = 60;
const DESC_MIN = 60;
const DESC_MAX = 130;

export function run(report) {
  const pages = loadPages().filter(p => p.url !== "/404.html");
  const titles = new Map();
  const descs = new Map();
  const missing = [];
  const noCanonical = [];
  const badH1 = [];
  const longTitle = [];
  const badDesc = [];

  for (const { url, html } of pages) {
    const t = textOf(html, "title");
    const d = meta(html, "description");
    if (!t) missing.push(`${url} title なし`);
    if (!d) missing.push(`${url} description なし`);
    if (t) {
      titles.set(t, [...(titles.get(t) ?? []), url]);
      if (decode(t).length > TITLE_MAX) {
        longTitle.push(`${decode(t).length}文字 ${url}`);
      }
    }
    if (d) {
      descs.set(d, [...(descs.get(d) ?? []), url]);
      const len = decode(d).length;
      if (len < DESC_MIN || len > DESC_MAX) badDesc.push(`${len}文字 ${url}`);
    }
    if (!/rel="canonical"/.test(html)) noCanonical.push(url);

    const h1 = openTags(html, "h1").length;
    if (h1 !== 1) badH1.push(`${url} h1が${h1}個`);
  }

  if (missing.length) report.error(name, `title / description の欠落 ${missing.length}件`, missing);
  if (noCanonical.length) report.error(name, `canonical なし ${noCanonical.length}件`, noCanonical);
  if (badH1.length) report.error(name, `h1 が1個でない ${badH1.length}件`, badH1);

  const dupT = [...titles].filter(([, u]) => u.length > 1);
  if (dupT.length) {
    report.error(
      name,
      `title の重複 ${dupT.length}種`,
      dupT.map(([t, u]) => `"${t.slice(0, 40)}" ${u.join(" ")}`)
    );
  }
  const dupD = [...descs].filter(([, u]) => u.length > 1);
  if (dupD.length) {
    report.error(
      name,
      `description の重複 ${dupD.length}種`,
      dupD.map(([d, u]) => `${u.length}ページ "${decode(d).slice(0, 30)}…" ${u.join(" ")}`)
    );
  }

  if (longTitle.length) report.warn(name, `title が${TITLE_MAX}文字超 ${longTitle.length}件`, longTitle);
  if (badDesc.length) {
    report.warn(name, `description が${DESC_MIN}〜${DESC_MAX}文字の外 ${badDesc.length}件`, badDesc);
  }
}
