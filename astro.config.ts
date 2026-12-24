import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import embeds from "astro-embed/integration";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { SITE } from "./src/config";
import { readPostDates } from "./src/utils/postDates";

// サイトマップの lastmod / 除外判定に使う記事の日付
const postDates = readPostDates();

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  integrations: [
    sitemap({
      // 検索結果に出す価値のあるURLだけ載せる
      filter: page => {
        const { pathname } = new URL(page);
        // タグ一覧の2ページ目以降は中身が重複するので外す
        if (/^\/tags\/.+\/\d+\/$/.test(pathname)) return false;
        // featured は該当記事がないと空ページになる
        if (pathname === "/featured/") return false;
        // 公開日が未来の記事はサイト内の一覧にも出ていないので外す
        const post = postDates.get(pathname);
        if (post && post.pubDatetime.getTime() > Date.now()) return false;
        return true;
      },
      // 記事は modDatetime（なければ pubDatetime）を lastmod にする
      serialize: item => {
        const post = postDates.get(new URL(item.url).pathname);
        if (post) {
          item.lastmod = (post.modDatetime ?? post.pubDatetime).toISOString();
        }
        return item;
      },
    }),
    embeds(),
    mdx(),
  ],
  markdown: {
    remarkPlugins: [
      [remarkToc, { heading: "目次" }],
      [remarkCollapse, { test: "目次" }],
    ],
    shikiConfig: {
      // For more themes, visit https://shiki.style/themes
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    // eslint-disable-next-line
    // @ts-ignore
    // This will be fixed in Astro 6 with Vite 7 support
    // See: https://github.com/withastro/astro/issues/14030
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  image: {
    responsiveStyles: true,
    layout: "constrained",
  },
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    preserveScriptOrder: true,
  },
});
