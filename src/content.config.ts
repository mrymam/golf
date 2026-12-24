import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { SITE } from "@/config";
import { AFFILIATE_BANNER_KEYS } from "@/affiliate";
import { PREFECTURE_KEYS, THEME_KEYS } from "@/data/taxonomy";

export const BLOG_PATH = "src/data/blog";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      // 記事冒頭に大きく出すヒーロー画像
      heroImage: image().or(z.string()).optional(),
      // ヒーロー画像の出典（例: "https://gora.golf.rakuten.co.jp/"）
      heroCredit: z.string().optional(),
      // trueにすると本文の見出し(h2)を帯スタイルにする
      bandHeadings: z.boolean().optional(),
      hideEditPost: z.boolean().optional(),
      // 記事末尾に出すバナーの種類。省略時は既定のバナー、"none" で非表示
      banner: z.enum(AFFILIATE_BANNER_KEYS).optional(),
      timezone: z.string().optional(),
      // 記事が扱う都県。関連記事とトップページの入口に使う
      prefecture: z.enum(PREFECTURE_KEYS).optional(),
      // 記事の切り口。同上
      theme: z.enum(THEME_KEYS).optional(),
      // トップページのピックアップに出す順番。小さいほど先（未指定なら出さない）
      pickup: z.number().optional(),
    }),
});

export const collections = { blog };
