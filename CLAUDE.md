# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Astroを使用したゴルフブログサイト。astro-paperテンプレートベース。GitHub Pagesでホスティング（golf.mrymam.net）。構成は同階層の blog リポジトリと同じ。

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

## Affiliate

楽天アフィリエイトを導入している。

- アフィリエイトリンクを含む記事は `.mdx` にし、フロントマターに `affiliate: true` を付ける（記事冒頭に広告表記が出る。ステマ規制対応のため必須）
- リンクは `AffiliateCard.astro`（商品カード）/ `AffiliateLink.astro`（文中リンク）を使う。生の `<a>` や Markdown リンクで広告を貼らない（`rel="nofollow sponsored"` と広告表記が抜けるため）
- プライバシーポリシー・免責事項は `src/pages/privacy.astro`

## Deploy

`main`ブランチへのプッシュでGitHub Actionsが自動デプロイを実行。
