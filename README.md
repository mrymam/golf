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

## 記事の見た目

### ヒーロー画像

フロントマターで指定します。画像は `src/assets/images/` に置いて相対パスで参照してください（`public/` 配下のパスは使えません）。

```yaml
heroImage: "../../assets/images/nishinasuno.jpg"
heroCredit: "https://gora.golf.rakuten.co.jp/" # 任意。画像の下に「引用元：〜」が出る
```

### 帯見出し・小セクション

```yaml
bandHeadings: true
```

を付けると、本文の `##` がアクセント色の帯、`###` が左にバーの付いた小セクションになります。markdown のまま書けるので目次にも載ります。

### 画像と出典 / 地図

```mdx
import Figure from "@/components/Figure.astro";
import GoogleMap from "@/components/GoogleMap.astro";

<Figure
  src="https://..."
  caption="10番ホールから"
  credit="https://gora.golf.rakuten.co.jp/"
/>

<GoogleMap query="西那須野カントリー倶楽部" />
```

地図はAPIキー不要です。Googleマップの「地図を埋め込む」でコピーしたURLを使う場合は `src` に渡します。

## アフィリエイト

楽天アフィリエイトのリンクを記事に埋め込めます。リンクを貼る記事は `.mdx` にしてください（`.md` ではコンポーネントが使えません）。

### 画像つきのリンク・バナー

楽天アフィリエイトガイドラインで、リンク作成が生成したHTMLの改変（aタグ・imgタグの属性の追加/削除/変更、画像サイズの変更）が禁止されています。そのため画像を伴うリンクは、生成されたHTMLを**1文字も直さずに** `src/affiliate.ts` の `AFFILIATE_BANNERS` に登録し、`AffiliateBanner.astro` で出力します。

```ts
export const AFFILIATE_BANNERS = {
  gora: {
    label: "楽天GORA",
    html: `<a href="https://hb.afl.rakuten.co.jp/...">...</a>`,
  },
  nishinasuno: {
    label: "西那須野カントリー倶楽部",
    html: `<table ...>...</table>`,
  },
};
```

記事末尾に出す場合はフロントマターで選びます。

```yaml
banner: gora # 登録済みのキーを指定
banner: none # この記事ではバナーを出さない
# 省略時は DEFAULT_AFFILIATE_BANNER
```

本文の途中に挟む場合は `.mdx` でコンポーネントを直接書きます。

```mdx
import AffiliateBanner from "@/components/AffiliateBanner.astro";

<AffiliateBanner type="nishinasuno" />
```

### ゴルフ場の紹介

コースは `src/data/courses.ts` に登録し、`GolfCourseCard.astro` で出します。

```mdx
import GolfCourseCard from "@/components/GolfCourseCard.astro";

<GolfCourseCard course="nishinasuno" />
```

将来的には楽天GORA APIから取得して自動生成する予定です（`affiliateId` を渡すとレスポンスのURLがアフィリエイトURLになる）。手順は `.claude/skills/golf-course/SKILL.md` にまとめています。

### 文中のテキストリンク

```mdx
import AffiliateLink from "@/components/AffiliateLink.astro";

使っているのは<AffiliateLink url="https://hb.afl.rakuten.co.jp/...">アライメントスティック</AffiliateLink>です。
```

楽天の「テキストのみ」リンクと同じ属性（`target="_blank" rel="nofollow sponsored noopener"`）だけを付けます。リンクの文言は自由に書けます。

### 広告であることの表示

フッターの1行と[プライバシーポリシー・免責事項](src/pages/privacy.astro)に集約しています。記事冒頭の注記や広告ユニットごとの「広告」ラベルは出していません（楽天アフィリエイトの基本機能のみの利用であればPR表記は任意のため）。

### 記事を書く

Claude Code 用のスキルを用意しています。

- `/write-post` — ラウンド記・練習メモなど、実際に行った記録を書く
- `/course-roundup` — エリア×条件のゴルフ場まとめ記事（◯選）を作る。楽天GORAからのデータ収集スクリプトつき
- `/golf-course` — ゴルフ場のアフィリエイトリンクを扱う

## ドキュメント

- [docs/affiliate-programs.md](docs/affiliate-programs.md) — アフィリエイトプログラムの調査
- [docs/article-ideas/](docs/article-ideas/) — 記事の企画帳。切り口一覧とタイトル案100本
- [docs/benchmark/](docs/benchmark/) — ベンチマークサイトの調査メモ。広告・アフィリエイトの設計の参考は [ad-placement.md](docs/benchmark/ad-placement.md)

## AIと自動化の活用

- Claude Codeを使用した開発支援
- GitHub Actionsによる自動デプロイ

## セキュリティ

- 機密情報は環境変数で管理
- `.env`ファイルはコミットしない
- 依存パッケージは定期的に更新
