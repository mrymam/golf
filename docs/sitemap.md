# サイトマップとビルド時の検証

`https://golf.mrymam.net/sitemap-index.xml` がどう作られ、どこに置かれるかのメモ。

- 最終更新: 2026-12-25

## 結論

**手で書くファイルはない。** `pnpm build` のたびに毎回ゼロから生成される。
リポジトリにサイトマップのファイルはコミットされていない（`dist/` は `.gitignore` 済み）。

記事を1本追加したら、やることは `src/data/blog/` に `.mdx` を置いて push するだけ。
サイトマップの更新漏れは原理的に起きない。

## どこに保存されるか

| 場所                                | 中身                     | 備考                                        |
| ----------------------------------- | ------------------------ | ------------------------------------------- |
| ローカルの `dist/sitemap-0.xml`     | 全URL                    | ビルドのたびに作り直される。gitignore 済み  |
| ローカルの `dist/sitemap-index.xml` | `sitemap-0.xml` への参照 | 同上                                        |
| GitHub Actions のアーティファクト   | `dist/` 一式             | `actions/upload-pages-artifact` が受け取る  |
| GitHub Pages                        | 配信される実体           | `https://golf.mrymam.net/sitemap-index.xml` |

リポジトリには存在せず、ビルドの産物として GitHub Pages にだけ置かれる。

## 生成と検査の置き場所

| ディレクトリ        | 役割                                                           |
| ------------------- | -------------------------------------------------------------- |
| `scripts/generate/` | **生成**。サイトマップのルールと、そこで使う記事日付の読み取り |
| `scripts/check/`    | **検査**。何も生成しない。問題があればビルドを失敗させる       |

サイトマップは生成の話なので `scripts/generate/` 側にある。

## 生成の流れ

```
src/pages/ と src/data/blog/*.mdx
          │
          │ ① astro build
          ▼
      dist/**/index.html
          │
          │ ② @astrojs/sitemap が dist を走査
          │    filter で不要URLを除外、serialize で lastmod を付与
          ▼
  dist/sitemap-0.xml / sitemap-index.xml
          │
          │ ③ scripts/check/index.mjs がページを検査（失敗すれば exit 1）
          ▼
   GitHub Actions → GitHub Pages
```

### ① ページの生成

| 出どころ                                | URL                            |
| --------------------------------------- | ------------------------------ |
| `src/pages/index.astro`                 | `/`                            |
| `src/pages/posts/index.astro`           | `/posts/`                      |
| `src/pages/posts/[...slug]/index.astro` | `/posts/<slug>/` × 記事数      |
| `src/pages/tags/[tag]/[...page].astro`  | `/tags/<タグ>/`                |
| `src/pages/about.astro` ほか            | `/about/` `/privacy/` `/tags/` |

### ② サイトマップへの書き出し

`scripts/generate/sitemap.ts` が担当する。`astro.config.ts` からは `sitemap(sitemapOptions)` と
読み込むだけ。標準のままだと薄いページまで全部載るので、`filter` と `serialize` を足してある。

**除外しているURL**

| 対象                                 | 理由                                                                                |
| ------------------------------------ | ----------------------------------------------------------------------------------- |
| `/tags/<タグ>/<n>/`（2ページ目以降） | 中身が重複する。いまは `postPerPage: 50` なので実際には生成されない                 |
| `/featured/`                         | 該当記事がないと空ページになる                                                      |
| 公開日が未来の記事                   | `postFilter` がサイト内の一覧から隠すので、サイトマップにだけ載ると孤立ページになる |
| `/404/`                              | そもそも `@astrojs/sitemap` が載せない                                              |

**lastmod**

記事は `modDatetime`（なければ `pubDatetime`）を入れる。日付は `scripts/generate/postDates.ts` が供給する。
ビルド設定の文脈では `astro:content` が使えないため、`src/data/blog/*.mdx` のフロントマターを
`fs` で直接読んで `/posts/<slug>/ → 日付` の対応表を作っている。

### ③ 検証

`pnpm build` の最後に `scripts/check/index.mjs` が走る。単体で回すなら `pnpm check:build`。

- サイト内リンクの飛び先が実在するか
- 末尾スラッシュが canonical と揃っているか

サイトマップそのものの正しさは生成側（`scripts/generate/sitemap.ts`）で担保する方針にしたので、
検査側では見ていない。

1つでも引っかかると終了コード1で止まる。GitHub Actions の `Build` ステップも `pnpm build` なので、
**壊れた状態ではデプロイされない**。

成功時の出力:

```
検査対象: 35ページ
ビルド検証: 問題なし
```

## これを入れた経緯

2026-12-25 時点で、以下が壊れていた。

1. **`/posts/` が404だった。** トップの「記事を全部見る」がそこを指していたが、
   記事一覧ページが存在しなかった。トップの年月アーカイブを廃止したことで、
   全記事を一覧できる場所もサイト上から消えていた
2. **内部リンク325本すべてに301が挟まっていた。** `getPath()` が返すURLに末尾スラッシュがなく、
   canonical（末尾スラッシュあり）と不一致だった
3. **中身の薄いタグページが10本あった。** `postPerPage: 4` のため `/tags/ゴルフ/2/` 〜 `/5/` などが生成されていた

いずれも手で確認していたら見落とす類なので、検証をビルドに組み込んだ。

## 検証を追加するときは

`scripts/check/index.mjs` に足す。`dist/` を読むだけの素のNodeスクリプトで、依存はない。

サイトマップから外したいURLができたときは、検査側ではなく `scripts/generate/sitemap.ts` の
`filter` に追加する。

## 関連

- Search Console への送信は別作業。[Issue #2](https://github.com/mrymam/golf/issues/2)
- `robots.txt` も同じく自動生成（`src/pages/robots.txt.ts`）。[Issue #11](https://github.com/mrymam/golf/issues/11)
