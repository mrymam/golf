# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Astroを使用したゴルフブログサイト。astro-paperテンプレートベース。GitHub Pagesでホスティング（golf.mrymam.net）。構成は同階層の blog リポジトリと同じ。

## Workflow

- このリポジトリは worktree を使わず main で直接作業してよい（ユーザー指示）
- 変更は main にコミットしてそのまま push する
- 記事のIssue管理（ラウンド記／切り口記事）は GitHub Issue ではなく Muse の中（golfブログ管理スペース）で行う
- 運用で得た知識・方針は、まずこのリポジトリの Claude スキル（`.claude/skills/`）とこのファイルに更新して残す（2026-12-24 ユーザー指示）。Muse 側のメモリだけに置かない
- **Muse から修正して push してよいのは、Claude スキル（`.claude/skills/`）、README 等のドキュメント、記事本体の MDX（`src/data/blog/`）だけ。JavaScript / TypeScript 系のコード（`src/**/*.ts`・`*.astro`・設定ファイル等）は絶対に修正しない**（2026-12-24 ユーザー指示）。コース登録（`src/data/courses.ts`）やバナー登録（`src/affiliate.ts`）が必要な場合は、変更内容をユーザーに提示して本人に反映してもらうか、指示を仰ぐ
- push する前に必ずビルドを通す（`pnpm build`。最後の `pnpm check` まで含む）。ビルドが通らないものは push しない（2026-12-25 ユーザー指示。theme欠落でデプロイが連続失敗したため）
- 記事を複数本まとめて書くときは、1本ずつ push せず、全部書いてからまとめて1回で push する（2026-12-25 ユーザー指示）
- Muse（かつとし）が書いた記事は frontmatter の `author: かつとし` にする。ユーザーが書いた記事の `author: mrymam` と区別するため（2026-12-25 ユーザー指示）
- コネクタ／スペース経由で依頼されて記事を書くときは、下書き・push前確認は不要。**そのまま記事を書いて公開状態で push してよい**。push したら記事URLをチャットでユーザーに知らせる。チェックは push 後にユーザーが行う（2026-12-25 ユーザー指示。2026-12-24 の push前共有ルールを置き換え）

## Commands

```bash
pnpm install        # 依存関係のインストール
pnpm dev            # 開発サーバーの起動 (localhost:4321)
pnpm build          # ビルド
pnpm preview        # プレビュー
pnpm format         # Prettierでコード整形
pnpm format:check   # コード整形チェック
pnpm lint           # ESLintでリント
pnpm sync           # Astro型生成
```

## Tech Stack

- Framework: Astro v5
- Template: astro-paper
- Styling: TailwindCSS v4
- Type Checking: TypeScript
- Linting: ESLint
- Formatting: Prettier
- Search: Pagefind
- Package Manager: pnpm
- Hosting: GitHub Pages
- CI/CD: GitHub Actions

## Project Structure

```
src/
  ├── components/   # UIコンポーネント
  ├── data/blog/    # 記事 (Markdown)
  ├── layouts/      # レイアウト
  ├── pages/        # ページルーティング
  ├── styles/       # スタイル
  └── utils/        # ユーティリティ
public/             # 静的アセット
```

## Naming Conventions

### 記事

`src/data/blog/` 配下のファイルは以下の命名規則に従う:

```
{YYYYMMDD}{XX}_name.md
```

- `{YYYYMMDD}`: 日付
- `{XX}`: 2桁のインデックス（00, 01, ...）

例: `2026010100_my-first-post.md`

## Article Components

- `heroImage` / `heroCredit`: 記事冒頭のヒーロー画像と出典。画像は `src/assets/images/` に置いて相対パスで指定する（`public/` 配下は `image()` が解決できない）
- `bandHeadings: true`: 本文の `##` を帯見出し、`###` を小セクションの見た目にする。スタイルは `src/styles/typography.css` の `.band-headings`
- `Figure.astro`: 画像＋キャプション＋「引用元：〜」
- `GoogleMap.astro`: Googleマップの埋め込み。`query` に施設名か住所を渡すだけでよい（APIキー不要）

## Design

- **ホバー効果は使わない。** アプリ（スマホ）利用者を優先する方針のため、`hover:` は全廃している。押した感触が必要な場合は `active:` を使う
- 予約ボタンは楽天GORAのブランドカラー `--gora`（light `#bf0000` / dark `#d80000`）。サイトのアクセント色（グリーン）とは別扱い
- タップ領域は最小48px（`min-h-12`）を確保する

## Affiliate

楽天アフィリエイトを導入している。**楽天アフィリエイトガイドラインで、リンク作成が生成したHTMLソースの改変（aタグ・imgタグの属性の追加/削除/変更、画像サイズの変更）が禁止されている**ため、画像・バナーは生成HTMLを1文字も直さずに貼る。

- 画像つきのリンク（バナー・商品画像）は `src/affiliate.ts` の `AFFILIATE_BANNERS` に生成HTMLをそのまま登録し、`AffiliateBanner.astro` で出力する。独自マークアップに組み直さない
- 記事末尾に出す場合はフロントマターの `banner: <キー>`（省略時は既定、`none` で非表示）、本文の途中に挟む場合は `.mdx` で `<AffiliateBanner type="<キー>" />`
- 文中のテキストリンクは `AffiliateLink.astro`。楽天の「テキストのみ」リンクと同じ属性だけを付け、文言は自由に書ける
- アフィリエイトリンクを含む記事は `.mdx` にする（`.md` ではコンポーネントが使えない）
- ゴルフ場の紹介は `src/data/courses.ts` に登録して `GolfCourseCard.astro` を使う。APIが返すURLは自前マークアップで使ってよい（改変禁止条項はリンク作成が生成したHTMLにかかるもの）
- 記事を書くときは `.claude/skills/write-post/SKILL.md`（`/write-post`）、ゴルフ場リンクを扱うときは `.claude/skills/golf-course/SKILL.md` に従う
- エリア×条件のまとめ記事（◯選）を作るときは `.claude/skills/course-roundup/SKILL.md`（`/course-roundup`）。GORAからのデータ収集スクリプトを同梱している
- 広告であることの表示はフッターの1行と `src/pages/privacy.astro` に集約している。記事冒頭の注記や広告ユニットごとのラベルは出さない方針（楽天アフィリエイトの基本機能のみの利用ではPR表記は任意）

## SEO / サイト構造

- **既存の分類に当てはめようとして記事の中身を曲げないこと。** 検索流入が目的なので、「カートに冷房がある」「景色がいい」「クラブハウスが綺麗」のような細かい切り口こそ拾う価値がある。当てはまる `theme` が無ければ `src/data/taxonomy.ts` の `THEMES` に足す（label と desc の3行）。記事2本目から `/feature/<key>/` が自動でできる
- 記事のフロントマターに `theme`（切り口）を必ず書く。`prefecture`（都県）は任意で、都県を限定しない記事は `/posts/` の「その他」に出る。定義は `src/data/taxonomy.ts`。トップページの入口、記事下の関連記事、パンくず、ハブページが全部ここから生成される
- タグページは `noindex`。`/area/` と `/feature/` のハブと中身が重なるため、検索では食い合わせずサイト内の回遊用に残している。サイトマップからも除外
- ハブページは2系統。**都県を足したら `PREFECTURES` に `courses` / `lead` / `points` も書く**（トップの一覧を複製しただけのページにしないため）
  - `/area/<prefecture>/` — 記事が1本でもある都県に作る
  - `/feature/<theme>/` — 記事が `MIN_FEATURE_POSTS`（2本）以上ある切り口だけに作る。1本だとリンク1本の薄いページになるため
- **`getStaticPaths` の中からモジュール内の定数は参照できない**（Astro が別スコープに切り出すため）。共有したい値は `src/data/taxonomy.ts` 等に置いて import する
- `pickup: <数値>` を付けた記事がトップと記事脇の「ピックアップ」に出る（小さいほど先）。未指定なら新しい記事で埋まる
- 構造化データは `src/utils/getStructuredData.ts` に集約。`BlogPosting` は `pubDatetime` のあるページだけ、トップなどは `WebSite` のみ。パンくずは画面表示と `BreadcrumbList` で同じ配列（`breadcrumbs` prop）を使う
- **生成は `scripts/generate/`、検査は `scripts/check/`** と分けている。サイトマップの生成ルールは `scripts/generate/sitemap.ts`（`astro.config.ts` からはそれを読むだけ）。記事の `lastmod` は `modDatetime`、タグの2ページ目以降・`/featured/`・公開日が未来の記事は除外する
- **公開日を未来にしない。** `postFilter` が一覧・タグ・RSSから隠すのに記事ページだけ残るため、孤立ページになる

- **サイト内リンクは末尾スラッシュ付きで書く。** canonical とサイトマップが末尾スラッシュなので、揃えないと内部リンクのたびに301が1回挟まる。記事へのリンクは `getPostUrl()` を使う（`getPath()` は getStaticPaths のルートパラメータとOG画像のパス用でスラッシュなし）
- **`pnpm build` の最後に `pnpm check` が走る。** リンク切れ・メタ情報の欠落や重複・mixed content・構造化データの不整合・アフィリエイトの rel 不足・記事の件数ずれがあるとビルドが失敗してデプロイされない。詳細は `docs/check-tools.md`
- ネットワークを使う検査は別コマンド。外部リンクの死活は `pnpm check:net`、速度は `pnpm check:speed`。週次で `.github/workflows/weekly-check.yml` が両方回す
- `pnpm check:speed` は `PAGESPEED_API_KEY` を使う。ローカルは `.env`（書式は `.env.example`）、CI は Actions secrets から読む
- **記事の画像は全て外部URL（楽天GORA・各ゴルフ場の公式サイト）。配信の最適化（リサイズ・WebP化・CDN）はしない方針**（2026-12-25 ユーザー指示）
- **画像を追加したら `node scripts/generate/image-sizes.mjs` を実行する。** 外部画像の実寸を `src/data/image-sizes.json` に保存していて、`Figure.astro` とヒーロー画像が `width` / `height` に使う。出さないとブラウザが高さを確保できず CLS が悪化する。取得できなかった画像は404の可能性があるので確認すること

## 既知のハマりどころ

- **`.astro` のフロントマターに日本語コメントを増やすと ESLint が落ちる。** `astro-eslint-parser` がマルチバイト文字でオフセットを誤り、`Parsing error: Unknown token ... expected: "<style"` になる。説明が必要なロジックは `.ts` モジュールに切り出して、そちらに日本語で書く（`.ts` は問題なし）

## Docs

- `docs/sitemap.md` — サイトマップの生成経路。サイトマップやリンクまわりを触る前に読む
- `docs/check-tools.md` — チェックツール群の一覧といつ走るか。検査を足すときはここ
- `docs/affiliate-programs.md` — 使えるアフィリエイトプログラムの調査（楽天GORA導入済み、じゃらんが次の候補、GDOは募集終了）
- `docs/article-ideas/` — 記事の企画帳（切り口一覧・タイトル案100本・データで裏取りできるかの仕分け）。何を書くか決めるときはここを見る
- `docs/benchmark/` — ベンチマークサイト（トーゴル / ゴルフメドレー）の調査メモ。広告の置き方・記事フォーマット・PR表記の判断材料はここにある。収益まわりの設計を変えるときは `docs/benchmark/ad-placement.md` を先に読む

## Google Analytics

- 楽天GORAへの遷移は `affiliate_click` イベントで計測している。実装は `src/components/AnalyticsEvents.astro`
  - **楽天の生成HTML（バナー）には属性を足さない。** document 単位のイベント委譲でクリックを拾うので、マークアップに触れずに計測できる。原文に属性を足すと `pnpm check` が落ちる
  - `GolfCourseCard` と `AffiliateLink` は自前マークアップなので `data-affiliate-*` を直接付けている。記事側で書くことはない
  - 送っているパラメータ: `placement`（course_card / text_link / banner）、`course_id`、`course_name`、`page_path`
  - GA4 の拡張計測が出す `click` とは別イベント。足し合わせないこと

- 測定IDは `src/config.ts` の `googleAnalyticsId`。空文字にすると読み込まない
- **blog リポジトリと同じIDを使わないこと。** 2サイトのデータが1プロパティに混ざり、golf 単独の数字が取れなくなる。2026-12-25 までは blog の `G-BG4B0KZJ4K` を共用してしまっていたので、それ以前のデータは blog 側に混ざっている

## Deploy

`main`ブランチへのプッシュでGitHub Actionsが自動デプロイを実行。
