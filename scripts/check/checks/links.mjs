import { loadPages, allFilePaths } from "../lib/dist.mjs";

export const name = "links";
export const title = "サイト内リンク";

const SKIP = /^(https?:|mailto:|tel:|#|data:)/;
const ASSET = /\.(xml|png|jpe?g|gif|svg|webp|avif|ico|css|js|json|txt|pdf|woff2?)$/i;

export function run(report) {
  const pages = loadPages();
  const files = allFilePaths();
  const urls = new Set(pages.map(p => p.url));

  const broken = [];
  const noSlash = [];
  const inbound = new Map(pages.map(p => [p.url, 0]));

  for (const page of pages) {
    const seen = new Set();
    for (const m of page.html.matchAll(/\shref="([^"]+)"/g)) {
      const href = m[1];
      if (SKIP.test(href) || !href.startsWith("/")) continue;
      const target = decodeURIComponent(href.split("#")[0].split("?")[0]);
      if (!target || ASSET.test(target)) continue;
      if (seen.has(target)) continue;
      seen.add(target);

      if (urls.has(target) || files.has(target)) {
        if (inbound.has(target) && target !== page.url) {
          inbound.set(target, inbound.get(target) + 1);
        }
      } else if (urls.has(target + "/")) {
        noSlash.push(`${page.url} -> ${href}`);
      } else {
        broken.push(`${page.url} -> ${href}`);
      }
    }
  }

  if (broken.length) {
    report.error(name, `リンク切れ ${broken.length}件`, broken);
  }
  if (noSlash.length) {
    report.error(
      name,
      `末尾スラッシュなし ${noSlash.length}件（canonical と不一致で301が挟まる）`,
      noSlash
    );
  }

  const orphans = [...inbound]
    .filter(([url, n]) => n === 0 && url !== "/" && url !== "/404.html")
    .map(([url]) => url);
  if (orphans.length) {
    report.warn(name, `孤立ページ ${orphans.length}件（どこからもリンクされていない）`, orphans);
  }

  const posts = [...inbound].filter(([url]) => /^\/posts\/[^/]+\/$/.test(url));
  if (posts.length) {
    const sorted = posts.sort((a, b) => a[1] - b[1]);
    report.info(
      name,
      `記事の被リンク数 最少${sorted[0][1]} / 最多${sorted.at(-1)[1]}`,
      sorted.slice(0, 3).map(([u, n]) => `${n}本 ${u}`)
    );
  }
}
