---
name: write-post
description: golf ブログ（golf.mrymam.net）の記事を新規作成・編集する。ラウンド記・練習メモ・ギア紹介のいずれかをヒアリングし、命名規則に沿ったファイルとフロントマターを作り、楽天アフィリエイトのカード・文中リンク・末尾バナー（種類指定可）を組み込む。「記事を書いて」「ラウンド記を作って」「今日のラウンドまとめて」「練習メモ書いて」「ギアの記事作って」「バナーを変えて」などで使う。
---

# ゴルフブログの記事を書く

`src/data/blog/` に記事を1本作る（または既存記事を直す）ためのスキル。

## 1. ヒアリング

足りない情報だけ聞く。すでにユーザーが書いている内容は聞き返さない。

- **記事タイプ**: ラウンド記 / 練習メモ / ギア紹介 / その他
- **公開日**: 省略時は今日
- **タイトル**
- **中身**: ラウンド記ならコース・天気・スコア・良かった点・反省。練習メモなら試したこと・効いたこと・効かなかったこと。ギア紹介なら使った期間・良い点・いまいちな点
- **アフィリエイト**: 貼るか貼らないか。貼るなら楽天アフィリエイトで発行済みのリンクURL（`https://hb.afl.rakuten.co.jp/...`）
- **バナー**: 記事末尾に出すバナーの種類（後述）。こだわりがなければ既定のまま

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
slug: first-round-2026
featured: false
draft: false
affiliate: true # アフィリエイトリンクを貼る記事だけ true
banner: rakuten # 省略可。記事末尾のバナーの種類
tags:
  - ラウンド記
  - ゴルフ
description: "一覧とOGPに出る1〜2文の説明。"
---
```

- `pubDatetime` は `+09:00` 付きで書く
- `tags` は既存のタグに揃える（`ラウンド記` / `練習` / `ゴルフ` / `お知らせ` など）。ヘッダーのナビは `ラウンド記` に固定リンクしている
- `featured: true` にすると About ページの Featured に載る
- **`affiliate: true` を付けると記事冒頭に「広告を含む」表記が自動で出る。アフィリエイトリンクを貼るなら必ず付ける**（ステマ規制対応）

## 4. バナーの種類を指定する

記事末尾のバナーは `src/affiliate.ts` の `AFFILIATE_BANNERS` に登録したものから選ぶ。

```yaml
banner: gora # 楽天GORAの共通バナー（既定）
banner: nishinasuno # 西那須野カントリー倶楽部のコース個別バナー
banner: none # この記事ではバナーを出さない
# 省略した場合は DEFAULT_AFFILIATE_BANNER
```

登録済みのキーは必ず `src/affiliate.ts` を読んで確認する（増えているため）。ラウンド記は、そのコースのバナーが登録されていればそれを指定する。無ければ既定のままにして、ユーザーにリンクを発行するか聞く。

### 新しいバナーを登録する

ユーザーが楽天アフィリエイトのバナーHTMLを渡してきたら、キーを決めて `AFFILIATE_BANNERS` に追記する。HTMLから抜き出すのは **リンクURL（`a` の href）** と **画像URL（`img` の src）**、コース個別バナーの場合はさらに **コース名**（リンクのテキスト）。

共通バナー（`link_type=pict`、画像のみ）:

```html
<a href="https://hb.afl.rakuten.co.jp/hsc/..." ...><img src="https://hbb.afl.rakuten.co.jp/hsb/..." ...></a>
```

ゴルフ場ごとのバナー（`link_type=picttext`、画像＋コース名。テーブルで囲まれた長いHTMLで届く）:

```html
<a href="https://hb.afl.rakuten.co.jp/hgc/...?pc=...booking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90088..." ...><img src="https://hbb.afl.rakuten.co.jp/hgb/..." ...></a>
...
<a href="（同じURL）">西那須野カントリー倶楽部</a>
```

```ts
// src/affiliate.ts
export const AFFILIATE_BANNERS = {
  gora: { label: "楽天GORA", href: "...", imageSrc: "..." },
  // コース個別は name を付ける（画像の横にコース名が出る）
  nishinasuno: {
    label: "西那須野カントリー倶楽部",
    name: "西那須野カントリー倶楽部",
    href: "...",
    imageSrc: "...",
  },
} as const satisfies Record<string, AffiliateBanner>;
```

- キーはコース名のローマ字など短いものにする
- 渡されたHTMLのインラインstyleやtableは持ち込まない。URLと名前だけ抜く
- キーを足せばフロントマターの `banner` で選べるようになる（`content.config.ts` は自動で追従する）
- URLは**絶対に加工・短縮・捏造しない**。渡された文字列をそのまま貼る

## 5. アフィリエイトの貼り方

`.mdx` の先頭（フロントマターの直後）で import する。

```mdx
import AffiliateCard from "@/components/AffiliateCard.astro";
import AffiliateLink from "@/components/AffiliateLink.astro";
```

**商品（楽天市場）**

```mdx
<AffiliateCard
  url="https://hb.afl.rakuten.co.jp/..."
  name="商品名"
  image="https://thumbnail.image.rakuten.co.jp/..."
  shop="ショップ名"
  price="12,800円"
/>
```

**ゴルフ場（楽天GORA）**

```mdx
<AffiliateCard
  service="楽天GORA"
  url="https://hb.afl.rakuten.co.jp/..."
  name="ゴルフ場名"
  shop="千葉県 / 丘陵コース"
  price="平日 8,900円〜"
/>
```

**文中リンク**

```mdx
<AffiliateLink url="https://hb.afl.rakuten.co.jp/...">練習用マット</AffiliateLink>
```

ルール:

- 生の `<a>` や Markdown リンクでアフィリエイトを貼らない（`rel="nofollow sponsored"` と広告表記が抜ける）
- ユーザーがまだリンクを発行していない場合、URL を**捏造しない**。プレースホルダを置いて「楽天アフィリエイトでリンクを発行して差し替えてください」と伝える
- ラウンド記にはゴルフ場（楽天GORA）、練習・ギア記事には商品（楽天市場）が噛み合う

## 6. 本文の書き方

- 日本語。一人称の記録として書く。レッスン記事のような断定はしない
- 目次を出す場合は本文の先頭に `## 目次` を置く（remark-toc が中身を生成する）
- 見出しは `##` から。`#` はタイトルが使う
- コース情報やスコアは表にすると読みやすい
- 事実（スコア・天気・コース名）をユーザーの入力以上に作らない。足りなければ聞く

## 7. 仕上げ

```bash
pnpm dev    # http://localhost:4321 で確認
pnpm build  # 型チェックまで通す
pnpm format
```

作業はユーザーの方針どおり Git Worktree 上で行う。終わったら worktree を削除する。
