/** 記事の公開日・更新日を、ビルド設定（astro.config.ts）から読めるようにする。
 *
 * astro.config.ts では astro:content が使えないので、
 * フロントマターを直接読んでサイトマップの lastmod に使う。
 */
import fs from "node:fs";
import path from "node:path";

export type PostDate = { pubDatetime: Date; modDatetime: Date | null };

const BLOG_DIR = "src/data/blog";

const field = (src: string, key: string) =>
  src.match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?\\s*$`, "m"))?.[1]?.trim();

/** URLパス（例: /posts/tochigi-golf-train/）から日付を引ける表を作る */
export function readPostDates(): Map<string, PostDate> {
  const map = new Map<string, PostDate>();
  let files: string[];
  try {
    files = fs.readdirSync(BLOG_DIR);
  } catch {
    return map;
  }
  for (const file of files) {
    if (!/\.mdx?$/.test(file) || file.startsWith("_")) continue;
    const src = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const slug = field(src, "slug");
    const pub = field(src, "pubDatetime");
    if (!slug || !pub) continue;
    if (field(src, "draft") === "true") continue;
    const mod = field(src, "modDatetime");
    map.set(`/posts/${slug}/`, {
      pubDatetime: new Date(pub),
      modDatetime: mod ? new Date(mod) : null,
    });
  }
  return map;
}
