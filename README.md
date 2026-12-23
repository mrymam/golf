# Golf

Astroを使用したゴルフブログサイトです。[astro-paper](https://github.com/satnaing/astro-paper)テンプレートをベースにしています。構成は[blog](../blog)と同じです。

## 概要

- **フレームワーク**: [Astro](https://astro.build/) v5
- **テンプレート**: [astro-paper](https://github.com/satnaing/astro-paper)
- **スタイリング**: TailwindCSS v4
- **ホスティング**: GitHub Pages
- **デプロイ**: GitHub Actions
- **公開URL**: https://golf.mrymam.net/

## 開発環境

開発環境のセットアップについては [dev/README.md](dev/README.md) を参照してください。

### クイックスタート

```bash
pnpm install    # 依存関係のインストール
pnpm dev        # 開発サーバー起動 (http://localhost:4321)
```

### その他のコマンド

```bash
pnpm build          # 本番ビルド
pnpm preview        # ビルド結果のプレビュー
pnpm format         # コード整形
pnpm lint           # リント
```

## 命名規則

### 記事

`src/data/blog/` 配下のファイルは以下の命名規則に従います:

```
{YYYYMMDD}{XX}_name.md
```

- `{YYYYMMDD}`: 日付
- `{XX}`: 2桁のインデックス（00, 01, ...）

例: `2026010100_my-first-post.md`

## アフィリエイト

楽天アフィリエイトのリンクを記事に埋め込めます。リンクを貼る記事は `.mdx` にしてください（`.md` ではコンポーネントが使えません）。

1. フロントマターに `affiliate: true` を付ける（記事冒頭に広告を含む旨の表示が出ます。ステマ規制対応のため必須）
2. コンポーネントを import して使う

```mdx
---
title: 記事タイトル
affiliate: true
---

import AffiliateCard from "@/components/AffiliateCard.astro";
import AffiliateLink from "@/components/AffiliateLink.astro";

<AffiliateCard
  url="https://hb.afl.rakuten.co.jp/..."
  name="商品名"
  image="https://thumbnail.image.rakuten.co.jp/..."
  shop="ショップ名"
  price="12,800円"
/>

文中に貼る場合は <AffiliateLink url="https://hb.afl.rakuten.co.jp/...">商品名</AffiliateLink> を使います。
```

- `url` には楽天アフィリエイトの管理画面で発行したリンクをそのまま指定します
- リンクには `rel="nofollow sponsored noopener"` が付きます
- 広告ブロックはPagefindの検索インデックスから除外されます
- 広告を含むサイトとして [プライバシーポリシー・免責事項](src/pages/privacy.astro) を公開しています

## AIと自動化の活用

- Claude Codeを使用した開発支援
- GitHub Actionsによる自動デプロイ

## セキュリティ

- 機密情報は環境変数で管理
- `.env`ファイルはコミットしない
- 依存パッケージは定期的に更新
