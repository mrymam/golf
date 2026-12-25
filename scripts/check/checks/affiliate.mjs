import { loadPages } from "../lib/dist.mjs";

export const name = "affiliate";
export const title = "アフィリエイト";

const AFFILIATE_HOST = /^https?:\/\/(hb|hbb)\.afl\.rakuten\.co\.jp\//;
const REQUIRED_REL = ["nofollow", "sponsored", "noopener"];

export function run(report) {
  const pages = loadPages();
  const badRel = [];
  const noTarget = [];
  let total = 0;

  for (const { url, html } of pages) {
    for (const m of html.matchAll(/<a\b([^>]*)>/g)) {
      const tag = m[1];
      const href = tag.match(/href="([^"]+)"/)?.[1] ?? "";
      if (!AFFILIATE_HOST.test(href)) continue;
      total++;

      const rel = (tag.match(/rel="([^"]*)"/)?.[1] ?? "").split(/\s+/);
      const missing = REQUIRED_REL.filter(r => !rel.includes(r));
      if (missing.length) {
        badRel.push(`${url} rel に ${missing.join(",")} がない`);
      }
      if (!/target="_blank"/.test(tag)) noTarget.push(url);
    }
  }

  if (badRel.length) {
    report.error(
      name,
      `アフィリエイトリンクの rel 不足 ${badRel.length}件`,
      [...new Set(badRel)]
    );
  }
  if (noTarget.length) {
    report.warn(name, `target="_blank" なし ${noTarget.length}件`, [...new Set(noTarget)]);
  }
  report.info(name, `アフィリエイトリンク ${total}本`);
}
