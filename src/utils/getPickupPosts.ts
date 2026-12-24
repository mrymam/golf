import type { CollectionEntry } from "astro:content";

/** トップや記事の脇に出すピックアップ。
 *  フロントマターの `pickup`（小さいほど先）で指定し、足りなければ新しい記事で埋める。 */
export default function getPickupPosts(
  sorted: CollectionEntry<"blog">[],
  limit = 4,
  exclude?: string
): CollectionEntry<"blog">[] {
  const pool = sorted.filter(p => p.id !== exclude);
  const picked = pool
    .filter(p => typeof p.data.pickup === "number")
    .sort((a, b) => (a.data.pickup ?? 0) - (b.data.pickup ?? 0));
  const rest = pool.filter(p => typeof p.data.pickup !== "number");
  return [...picked, ...rest].slice(0, limit);
}
