# サイトのチェックツール

ビルド結果を検査して、壊れた状態でデプロイされるのを防ぐ。

- 置き場所: `scripts/check/`
- 最終更新: 2026-12-25

**ここは検査専用で、何も生成しない。** サイトマップなどの生成は `scripts/generate/`（[docs/sitemap.md](sitemap.md)）。

## いつ走るか

| コマンド           | 内容               | 所要     | タイミング                                                      | 失敗したら           |
| ------------------ | ------------------ | -------- | --------------------------------------------------------------- | -------------------- |
| `pnpm check`       | 静的検査7種        | 1秒未満  | **`pnpm build` の末尾**（ローカルでも GitHub Actions でも毎回） | **デプロイされない** |
| `pnpm check:net`   | 外部リンクの死活   | 30秒程度 | 手動                                                            | —                    |
| `pnpm check:speed` | PageSpeed Insights | 1〜2分   | 手動（デプロイ後）                                              | —                    |

`pnpm build` は `astro check && astro build && pagefind … && pnpm check` なので、
**push するたびに A層が走る**。error が1件でもあれば終了コード1で、GitHub Actions の Build ステップが落ちて
デプロイまで進まない。

ネットワークを使う2つはビルドに入れていない。遅いのと、相手側の一時的な不調でデプロイが止まるのを避けるため。
代わりに `.github/workflows/weekly-check.yml` が**毎週月曜 9時（JST）**に回す。
手動実行は Actions の「Weekly site check」から。

## PageSpeed Insights の APIキー

`pnpm check:speed` は `PAGESPEED_API_KEY` を使う。

| 場所           | 設定先                                                  |
| -------------- | ------------------------------------------------------- |
| ローカル       | `.env`（gitignore 済み。書式は `.env.example`）         |
| GitHub Actions | リポジトリの **Actions secrets** に `PAGESPEED_API_KEY` |

環境変数が既にあればそちらが優先されるので、CI では Secrets の値が使われる。
キーが無くても動くが、発信元IPの共有枠を使うため 429（クォータ超過）で止まりやすい。

キーは PageSpeed Insights API 専用に制限をかけておくこと。取り方は `.env.example` に書いてある。

### オプション

```
pnpm check --only=meta,images   指定したチェックだけ
pnpm check --json               機械可読出力（Issueの自動起票用）
pnpm check --warn-only          error でも終了コード0
```

## 検査の種類

| 名前              | 見ているもの                         | error にするもの                                                              |
| ----------------- | ------------------------------------ | ----------------------------------------------------------------------------- |
| `links`           | サイト内リンク                       | リンク切れ、末尾スラッシュの不統一                                            |
| `meta`            | title / description / canonical / h1 | 欠落、重複                                                                    |
| `images`          | 画像                                 | `http://`（mixed content）                                                    |
| `structured-data` | JSON-LD                              | パース不能、`"undefined"` 混入、必須プロパティ欠落、パンくずとの不一致        |
| `affiliate`       | アフィリエイトリンク                 | `rel` に `nofollow` `sponsored` `noopener` が足りない                         |
| `content`         | 記事のフロントマターと本文           | `prefecture`/`theme` 欠落、未来日付で `draft: false`、「N選」と紹介数の不一致 |
| `weight`          | ページの重さ                         | （warn のみ）                                                                 |
| `external`        | 外部リンクの死活                     | 4xx / 5xx / 到達不能                                                          |
| `psi`             | LCP / CLS / TBT / スコア             | （warn のみ）                                                                 |

`content` だけは `dist/` ではなく `src/data/blog/` を読む。
「タイトルは23選なのに `GolfCourseCard` が21個」のような、ビルド結果からは分からないズレを拾うため。

### 意図的に見ていないもの

- **楽天アフィリエイトが生成したHTML内の画像**（`afl.rakuten.co.jp`）。改変がガイドラインで禁止されていて、
  `width` / `height` や `loading` を足せない。指摘しても直せないので `images` から除外している
  - 逆に `affiliate` では、`src/affiliate.ts` のバナーHTMLに `data-*` / `class` / `loading` / `width` などが
    足されていないかを検査して、足されていたらビルドを落とす
- **アフィリエイトURLの死活**。`external` では叩かない。クリックの偽装になりうるため
- **サイトマップの整合**。生成側（`scripts/generate/sitemap.ts`）で担保する

## 出力

```
チェック          内容                        ✖    ▲    ·
──────────────────────────────────────────────────────────────
▲ links           サイト内リンク              0    1    1
▲ meta            タイトル・説明文            0    1    0
▲ images          画像                        0    1    1
✓ structured-data 構造化データ                0    0    1
✓ affiliate       アフィリエイト              0    0    1
✓ content         記事のフロントマターと本文  0    0    1
▲ weight          ページの重さ                0    1    1
──────────────────────────────────────────────────────────────
合計                                          0    5    6   (0.0s)

[links]
  ▲ 孤立ページ 1件（どこからもリンクされていない）
      /404/
  · 記事の被リンク数 最少10 / 最多24
...
```

先頭に集計、そのあとにチェックごとの明細が出る。明細は1項目につき8件までで、
それ以上は「…ほかN件」にまとめる。

- `✖ error` — 直すまでデプロイされない
- `▲ warn` — 出すだけ。傾向を見るためのもの
- `·  info` — 件数などの記録

## 導入時に見つかって直したもの

ツールを入れた時点で error が3件出て、すべて実害があった。

| 内容                                       | 影響                                                                                                        | 対応                                                                                       |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `http://` の画像3枚                        | HTTPSページなのでブラウザにブロックされ、表示されていなかった                                               | `eastwoodcc.jp` は https に差し替え。`mayflower-gc.com` は HTTPS 非対応なので画像2枚を削除 |
| description が15ページで同一               | タグページ全部と about / privacy / 404 / featured が `SITE.desc` の使い回し。検索結果で区別がつかない       | 各ページに固有の description を設定。タグページは記事タイトルから自動生成                  |
| パンくずの表示と `BreadcrumbList` の不一致 | トップと `/posts/` で、表示が英語（`Home > Posts (page 1)`）、JSON-LD が日本語（`ホーム > 記事一覧`）だった | `Main.astro` に `breadcrumbs` を渡すようにして一本化                                       |

## 速度の推移

| 計測日         | できごと                                                    |
| -------------- | ----------------------------------------------------------- |
| 2026-12-25 (1) | APIキーを入れて初回計測                                     |
| 2026-12-25 (2) | 画像に width / height を付け、ヒーローを preload（fd9848e） |

| ページ                                       |    perf |            LCP |               CLS | SEO |
| -------------------------------------------- | ------: | -------------: | ----------------: | --: |
| mobile `/`                                   | 97 → 97 |     2.2 → 2.1s |             0.000 | 100 |
| mobile `/posts/`                             | 95 → 97 |     2.2 → 2.1s |             0.000 | 100 |
| mobile `/posts/tokyo-golf-course/`           | 72 → 78 | 5.4 → **5.1s** | 0.128 → **0.000** | 100 |
| mobile `/posts/tochigi-golf-driving-range/`  | 78 → 86 | 4.4 → **3.8s** | 0.118 → **0.000** | 100 |
| desktop `/`                                  |     100 |     0.6 → 0.5s |             0.000 | 100 |
| desktop `/posts/`                            |     100 |           0.5s |             0.000 | 100 |
| desktop `/posts/tokyo-golf-course/`          | 92 → 99 |     1.4 → 0.8s | 0.109 → **0.000** | 100 |
| desktop `/posts/tochigi-golf-driving-range/` | 96 → 97 |     0.9 → 1.2s | 0.102 → **0.000** | 100 |

**CLS は全ページ 0.000 になった。** デスクトップも全て基準内。
SEOは一貫して100点。

### 残っているのはモバイルの LCP だけ

記事ページで 3.8〜5.1秒（基準2.5秒）。ヒーロー画像が外部ホストから
原寸（950×530）で届くのが主因で、配信の最適化をしない方針である以上
ここから大きくは縮まない。やれることは一通り入れてある。

- `width` / `height` で高さを確保
- ヒーローに `fetchpriority="high"` と `<link rel="preload">`
- `image.gora.golf.rakuten.co.jp` へ `preconnect` / `dns-prefetch`
- ヒーロー以外は `loading="lazy"`

さらに縮めるなら、ヒーロー画像を自前で配信する（＝方針転換）か、
ヒーロー画像を置かない選択になる。

## 残っている warn

| 件数 | 内容                             | 対応の方向                                             |
| ---- | -------------------------------- | ------------------------------------------------------ |
| 0件  | 画像に `width` / `height` がない | 対応済み。`src/data/image-sizes.json` に実寸を持たせた |
| 11件 | description が60〜130文字の外    | 短いページが中心。実害は小さい                         |
| 1件  | `/404/` が孤立ページ             | 仕様どおり                                             |
| 1件  | HTMLが150KB超（練習場記事）      | 画像41枚。分割するか様子見                             |

## チェックを足すときは

`scripts/check/checks/` に1ファイル追加して、`scripts/check/index.mjs` の `ALL` に入れる。

```js
export const name = "xxx"; // --only= で指定する名前
export const title = "日本語の説明"; // サマリ表に出る
export const needsNetwork = true; // 付けると pnpm check から外れる
export function run(report) {
  // async でもよい
  report.error(name, "メッセージ", ["明細1", "明細2"]);
  report.warn(name, "…");
  report.info(name, "…");
}
```

HTMLの読み取りは `scripts/check/lib/dist.mjs` のヘルパーを使う（`loadPages` / `openTags` / `attrs` / `meta` / `textOf`）。
外部ライブラリは入れていない。

## 関連

- [docs/sitemap.md](sitemap.md) — 生成側
- Search Console との関係は [Issue #3](https://github.com/mrymam/golf/issues/3)
