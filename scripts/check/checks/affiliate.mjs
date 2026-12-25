import fs from "node:fs";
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

  checkBannerIntact(report);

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

/** 楽天アフィリエイトの生成HTMLが1文字も変わっていないか確かめる。
 *
 * ガイドラインで a タグ・img タグの属性の追加/削除/変更と画像サイズの変更が
 * 禁止されている。クリック計測のために data 属性を足したくなるが、やってはいけない。
 * （計測は AnalyticsEvents.astro の document 単位のイベント委譲で行う。
 *   マークアップに触らないので規約に抵触しない）
 */
function checkBannerIntact(report) {
  const source = fs.readFileSync("src/affiliate.ts", "utf-8");
  const banners = [...source.matchAll(/html:\s*`([\s\S]*?)`,/g)].map(m => m[1]);
  if (banners.length === 0) {
    report.warn(name, "src/affiliate.ts からバナーのHTMLを読み取れなかった");
    return;
  }

  // 楽天の「リンク作成」が出さない属性が混ざっていないか。
  // クリック計測や見た目の調整で足してしまう事故を止める。
  const FORBIDDEN = /\s(data-[\w-]+|onclick|class|loading|width|height|id|srcset|fetchpriority)=/g;
  for (const banner of banners) {
    const added = [...banner.matchAll(FORBIDDEN)].map(m => m[1]);
    if (added.length) {
      report.error(
        name,
        `src/affiliate.ts のバナーHTMLに楽天が出さない属性が足されている`,
        [...new Set(added)].map(a => `${a}= （a / img タグへの属性追加はガイドライン違反）`)
      );
    }
  }

  const pages = loadPages();
  const modified = [];
  let rendered = 0;

  for (const banner of banners) {
    // 出力側は属性順もそのままなので、文字列として含まれていれば無改変
    const marker = banner.match(/href="([^"]+)"/)?.[1];
    if (!marker) continue;
    for (const { url, html } of pages) {
      if (!html.includes(marker)) continue;
      rendered++;
      if (!html.includes(banner)) modified.push(url);
    }
  }

  if (modified.length) {
    report.error(
      name,
      `楽天の生成HTMLが改変されている ${modified.length}件（ガイドライン違反）`,
      [...new Set(modified)]
    );
  }
  report.info(name, `バナー ${banners.length}種 / 出力 ${rendered}ページで無改変を確認`);
}
