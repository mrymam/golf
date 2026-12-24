import type { CollectionEntry } from "astro:content";
import { PREFECTURES, THEMES } from "@/data/taxonomy";

export type RelatedGroup = {
  heading: string;
  posts: CollectionEntry<"blog">[];
};

/** 読み終えた人が次に見たくなる記事を、同じ県／同じ切り口の順で集める */
export default function getRelatedPosts(
  post: CollectionEntry<"blog">,
  all: CollectionEntry<"blog">[]
): RelatedGroup[] {
  const { prefecture, theme } = post.data;
  const others = all.filter(p => p.id !== post.id);
  const groups: RelatedGroup[] = [];

  if (prefecture) {
    const samePrefecture = others.filter(
      p => p.data.prefecture === prefecture && p.data.theme !== "report"
    );
    if (samePrefecture.length > 0) {
      groups.push({
        heading: `${PREFECTURES[prefecture].full}を別の条件で探す`,
        posts: samePrefecture,
      });
    }
  }

  if (theme && theme !== "report" && theme !== "area") {
    const sameTheme = others.filter(
      p => p.data.theme === theme && p.data.prefecture !== prefecture
    );
    if (sameTheme.length > 0) {
      groups.push({
        heading: `ほかの県で「${THEMES[theme].label}」コースを探す`,
        posts: sameTheme,
      });
    }
  }

  return groups;
}
