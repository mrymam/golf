/** src/data/blog/ の記事と、サイト上のURLを対応づける。
 *
 * Search Console はページを絶対URLで返すので、どの記事のことかを
 * ここで引き当てる。ハブページ（/area/ /feature/）も記事から導ける
 * （都県は1本から、切り口は2本から作られる — taxonomy.ts の MIN_FEATURE_POSTS）。
 */
import fs from "node:fs";
import path from "node:path";
import { loadEnv } from "../../check/lib/env.mjs";

const BLOG_DIR = "src/data/blog";
const MIN_FEATURE_POSTS = 2;

export function siteOrigin() {
  loadEnv();
  return (process.env.SEO_SITE_URL || "https://golf.mrymam.net/").replace(/\/+$/, "");
}

/** 末尾スラッシュ付きのパスに揃える（canonical と同じ形）。 */
export function toPath(url) {
  let p = String(url || "");
  p = p.replace(/^https?:\/\/[^/]+/, "");
  p = p.split(/[?#]/)[0];
  if (!p.startsWith("/")) p = "/" + p;
  if (!p.endsWith("/")) p += "/";
  try {
    return decodeURIComponent(p);
  } catch {
    return p;
  }
}

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const out = {};
  let listKey = null;
  for (const line of m[1].split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (listKey && item) {
      out[listKey].push(item[1].replace(/^["']|["']$/g, "").trim());
      continue;
    }
    const kv = line.match(/^([a-zA-Z][a-zA-Z0-9_]*):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    if (raw === "") {
      listKey = key;
      out[key] = [];
    } else {
      listKey = null;
      out[key] = raw.replace(/^["']|["']$/g, "").trim();
    }
  }
  return out;
}

const DAY = 24 * 60 * 60 * 1000;

export function loadPosts() {
  const files = fs.readdirSync(BLOG_DIR).filter(f => /\.mdx?$/.test(f));
  return files
    .map(file => {
      const src = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
      const fm = frontmatter(src);
      const body = src.replace(/^---\n[\s\S]*?\n---/, "");
      const pub = fm.pubDatetime ? new Date(fm.pubDatetime) : null;
      const mod = fm.modDatetime ? new Date(fm.modDatetime) : null;
      return {
        file,
        slug: fm.slug || file.replace(/^\d+_/, "").replace(/\.mdx?$/, ""),
        path: `/posts/${fm.slug || file.replace(/^\d+_/, "").replace(/\.mdx?$/, "")}/`,
        title: fm.title || "",
        description: fm.description || "",
        prefecture: fm.prefecture || "",
        theme: fm.theme || "",
        tags: Array.isArray(fm.tags) ? fm.tags : [],
        draft: fm.draft === "true",
        pubDate: pub ? pub.toISOString().slice(0, 10) : "",
        modDate: mod ? mod.toISOString().slice(0, 10) : "",
        ageDays: pub ? Math.floor((Date.now() - pub.getTime()) / DAY) : null,
        daysSinceUpdate: Math.floor((Date.now() - (mod || pub || new Date()).getTime()) / DAY),
        courseCards: (body.match(/<GolfCourseCard\b/g) ?? []).length,
        chars: body.length,
      };
    })
    .filter(p => !p.draft)
    .sort((a, b) => (a.pubDate < b.pubDate ? 1 : -1));
}

/** URL（またはパス）から記事を引く辞書。 */
export function postIndex(posts) {
  return new Map(posts.map(p => [p.path, p]));
}

/** インデックス状況を調べる対象URL（Issue #3）。記事とハブと固定ページ。 */
export function allPaths(posts) {
  const prefCount = {};
  const themeCount = {};
  for (const p of posts) {
    if (p.prefecture) prefCount[p.prefecture] = (prefCount[p.prefecture] ?? 0) + 1;
    if (p.theme) themeCount[p.theme] = (themeCount[p.theme] ?? 0) + 1;
  }
  return [
    "/",
    "/posts/",
    "/about/",
    "/privacy/",
    ...Object.keys(prefCount).map(k => `/area/${k}/`),
    ...Object.entries(themeCount)
      .filter(([, n]) => n >= MIN_FEATURE_POSTS)
      .map(([k]) => `/feature/${k}/`),
    ...posts.map(p => p.path),
  ];
}

/** 記事ページかどうか。 */
export const isPostPath = p => p.startsWith("/posts/") && p !== "/posts/";

/** ページの種類を日本語で返す（レポート表示用）。 */
export function pathKind(p) {
  if (p === "/") return "トップ";
  if (p === "/posts/") return "記事一覧";
  if (isPostPath(p)) return "記事";
  if (p.startsWith("/area/")) return "県ハブ";
  if (p.startsWith("/feature/")) return "切り口ハブ";
  if (p.startsWith("/tags/")) return "タグ";
  return "その他";
}
