import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { SITE } from "@/config";
import { AFFILIATE_BANNER_KEYS } from "@/affiliate";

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
      hideEditPost: z.boolean().optional(),
      // trueにするとアフィリエイト広告を含む旨の表示を記事冒頭に出す
      affiliate: z.boolean().optional(),
      // 記事末尾に出すバナーの種類。省略時は既定のバナー、"none" で非表示
      banner: z.enum(AFFILIATE_BANNER_KEYS).optional(),
      timezone: z.string().optional(),
    }),
});

export const collections = { blog };
