import type { SitemapOptions } from "@astrojs/sitemap";
import { readPostDates } from "./postDates";
// astro.config.ts から読まれるため、@/ エイリアスではなく相対パスで import する

/** サイトマップの生成ルール。
 *
 * ページそのものは Astro が `src/pages/` と `src/data/blog/` から生成し、
 * @astrojs/sitemap がそれを走査して sitemap-0.xml に書き出す。
 * ここで定義しているのは「どれを載せないか」と「lastmod に何を入れるか」だけ。
 *
 * 出力先は dist/ で、リポジトリにはコミットしない。詳細は docs/sitemap.md。
 *
 * 検査は scripts/check/ の担当。ここでは何も検査しない。
 */

const postDates = readPostDates();

/** 検索結果に出す価値のないURLを落とす */
function filter(page: string): boolean {
  const { pathname } = new URL(page);

  // タグページは noindex。/area/ と /feature/ のハブページと中身が重なるため、
  // 検索結果では食い合わせず、サイト内の回遊用としてだけ残している
  if (pathname === "/tags/" || pathname.startsWith("/tags/")) return false;

  // featured は該当記事がないと空ページになる
  if (pathname === "/featured/") return false;

  // 公開日が未来の記事は一覧・タグ・RSSから隠れているので、
  // サイトマップにだけ載せると孤立ページになる
  const post = postDates.get(pathname);
  if (post && post.pubDatetime.getTime() > Date.now()) return false;

  return true;
}

/** 記事には lastmod を付ける。modDatetime がなければ pubDatetime */
function serialize<T extends { url: string; lastmod?: string }>(item: T): T {
  const post = postDates.get(new URL(item.url).pathname);
  if (post) {
    item.lastmod = (post.modDatetime ?? post.pubDatetime).toISOString();
  }
  return item;
}

export const sitemapOptions: SitemapOptions = { filter, serialize };
