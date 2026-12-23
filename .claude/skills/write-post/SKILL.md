---
name: write-post
description: golf ブログ（golf.mrymam.net）の記事を新規作成・編集する。ラウンド記・練習メモ・ギア紹介のいずれかをヒアリングし、命名規則に沿ったファイルとフロントマターを作り、楽天アフィリエイトのバナー（種類指定可）や文中リンクを組み込む。「記事を書いて」「ラウンド記を作って」「今日のラウンドまとめて」「練習メモ書いて」「ギアの記事作って」「バナーを変えて」「バナーを追加して」などで使う。
---

# ゴルフブログの記事を書く

`src/data/blog/` に記事を1本作る（または既存記事を直す）ためのスキル。

## 1. ヒアリング

足りない情報だけ聞く。すでにユーザーが書いている内容は聞き返さない。

- **記事タイプ**: ラウンド記 / 練習メモ / ギア紹介 / その他
- **公開日**: 省略時は今日
- **タイトル**
- **中身**: ラウンド記ならコース・天気・スコア・良かった点・反省。練習メモなら試したこと・効いたこと・効かなかったこと。ギア紹介なら使った期間・良い点・いまいちな点
- **アフィリエイト**: 貼るか貼らないか。貼るなら楽天アフィリエイトの「リンク作成」で発行したものを渡してもらう（画像つきはHTMLごと、テキストはURL）
- **バナー**: 記事末尾に出すバナーの種類。こだわりがなければ既定のまま

スコア・天気・コース名などの事実をユーザーの入力以上に作らない。足りなければ聞く。

## 2. ファイル名

```
src/data/blog/{YYYYMMDD}{XX}_{slug}.md
```

- `{YYYYMMDD}`: 公開日
- `{XX}`: その日の 2 桁連番（`00` から。同日に既存記事があれば次の番号）
- アフィリエイトを**貼る記事は拡張子を `.mdx`** にする（`.md` ではコンポーネントが使えない）

## 3. フロントマター

```yaml
---
title: 記事タイトル
author: mrymam
pubDatetime: 2026-01-10T09:00:00.000+09:00
slug: nishinasuno-cc
featured: false
draft: false
banner: nishinasuno # 省略可。記事末尾のバナーの種類
tags:
  - ラウンド記
  - ゴルフ
description: "一覧とOGPに出る1〜2文の説明。"
---
```

- `pubDatetime` は `+09:00` 付きで書く
- `tags` は既存のタグに揃える（`ラウンド記` / `練習` / `ゴルフ` / `お知らせ` など）。ヘッダーのナビは `ラウンド記` に固定リンクしている
- `featured: true` にすると About ページの Featured に載る

## 4. アフィリエイトの大原則

**楽天アフィリエイトガイドラインで、リンク作成が生成したHTMLソースの改変が禁止されている。**

- 禁止: aタグ・imgタグの属性の追加/削除/変更、画像サイズの変更、画像への加工
- 許可: 「テキストのみ」リンクのテキスト部分の編集

したがって画像つきのリンク（バナー・商品画像）は、**渡されたHTMLを1文字も直さずにそのまま出力する**。class を足したり `loading="lazy"` を付けたり独自マークアップに組み直したりしない。位置や余白の調整は、生成HTMLを囲む外側の要素だけで行う。

URLは絶対に加工・短縮・捏造しない。ユーザーがまだリンクを発行していない場合はプレースホルダを置き、「楽天アフィリエイトでリンクを発行して差し替えてください」と伝える。

## 5. ゴルフ場を紹介する

ラウンド記でコースを紹介するときは `GolfCourseCard` を使う。コースは `src/data/courses.ts` に登録する。

```mdx
import GolfCourseCard from "@/components/GolfCourseCard.astro";

<GolfCourseCard course="nishinasuno" />
```

詳しい手順と、楽天GORA APIでの自動化は `.claude/skills/golf-course/SKILL.md` を見る。

## 6. バナー（画像つきリンク）

バナーは `src/affiliate.ts` の `AFFILIATE_BANNERS` に、生成HTMLをそのまま登録して使う。登録済みのキーは**必ず `src/affiliate.ts` を読んで確認する**（増えているため）。

記事末尾に出す場合はフロントマター:

```yaml
banner: gora # 楽天GORAの共通バナー（既定）
banner: nishinasuno # 西那須野カントリー倶楽部のコース個別バナー
banner: none # この記事ではバナーを出さない
```

本文の途中に挟む場合は `.mdx` にコンポーネントを書く。ラウンド記なら、コンディションの表の直後などコースの話をしている位置に置く。

```mdx
import AffiliateBanner from "@/components/AffiliateBanner.astro";

<AffiliateBanner type="nishinasuno" />
```

### 新しいバナーを登録する

ユーザーが楽天アフィリエイトのHTMLを渡してきたら、キーを決めて `AFFILIATE_BANNERS` に追記する。**HTMLは加工せず、テンプレートリテラルにそのまま貼る**（インラインstyleやtableもそのまま。見た目が気に入らないと言われたら、楽天のリンク作成画面で別のデザインを選んで出し直してもらう）。

```ts
// src/affiliate.ts
export const AFFILIATE_BANNERS = {
  gora: { label: "楽天GORA", html: `<a href="...">...</a>` },
  nishinasuno: {
    label: "西那須野カントリー倶楽部",
    html: `<table border="0" ...>...</table>`,
  },
} as const satisfies Record<string, AffiliateBanner>;
```

- キーはコース名のローマ字など短いものにする
- `label` は管理用（画面には出ない）
- キーを足せばフロントマターの `banner` でもコンポーネントの `type` でも使えるようになる（`content.config.ts` は自動で追従する）
- ラウンド記は、そのコースのバナーが登録されていればそれを指定する。無ければ既定のままにして、リンクを発行するか聞く

## 7. 文中のテキストリンク

```mdx
import AffiliateLink from "@/components/AffiliateLink.astro";

使っているのは<AffiliateLink url="https://hb.afl.rakuten.co.jp/...">アライメントスティック</AffiliateLink>です。
```

楽天の「テキストのみ」リンクと同じ属性だけを付ける。文言は自由。生の `<a>` や Markdown リンクでアフィリエイトを貼らない（`rel="nofollow sponsored noopener"` が抜ける）。

## 8. 広告であることの表示

フッターの1行とプライバシーポリシーに集約している。**記事冒頭の注記や広告ユニットごとの「広告」ラベルは出さない**（楽天アフィリエイトの基本機能のみの利用ならPR表記は任意のため）。

ただし、楽天や広告主から商品提供・イベント参加・クーポン提供などを受けた記事はPR表記が必須になる。そうした記事を書くときはユーザーに確認し、必要ならファーストビューに「PR」を入れる。

## 9. 本文の書き方

- 日本語。一人称の記録として書く。レッスン記事のような断定はしない
- 目次を出す場合は本文の先頭に `## 目次` を置く（remark-toc が中身を生成する）
- 見出しは `##` から。`#` はタイトルが使う
- コース情報やスコアは表にすると読みやすい

## 10. 仕上げ

```bash
pnpm dev    # http://localhost:4321 で確認
pnpm build  # 型チェックまで通す
pnpm format
```

作業はユーザーの方針どおり Git Worktree 上で行う。終わったら worktree を削除する。
