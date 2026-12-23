---
name: golf-course
description: golf ブログでゴルフ場（楽天GORA）のアフィリエイトリンクを扱う。コースを追加する、コースカードを記事に入れる、楽天GORA APIでリンク取得を自動化する、バナーの見た目を変える、といった作業で使う。「コースを追加して」「このゴルフ場のリンクを入れて」「GORAのAPIを組み込んで」「アフィリエイトリンクを自動で取れるようにして」「コースカードの見た目を変えて」などで呼ばれる。
---

# ゴルフ場のアフィリエイトリンクを扱う

楽天GORAのリンクを記事に出すための仕組みと、その自動化。

## いまの構成

| ファイル | 役割 |
| --- | --- |
| `src/data/courses.ts` | コースのマスタ。ID・名前・エリア・画像・アフィリエイトURL |
| `src/components/GolfCourseCard.astro` | コースカード。`course` にキーを渡す |
| `src/affiliate.ts` | サイト共通バナー（コース個別ではないもの） |
| `src/components/AffiliateBanner.astro` | 共通バナーの表示。楽天の生成HTMLを無改変で出す |

記事での使い方:

```mdx
import GolfCourseCard from "@/components/GolfCourseCard.astro";

<GolfCourseCard course="nishinasuno" />
```

ラウンド記なら、コンディションの表の直後など、コースの話をしている位置に置く。1記事1枚で十分。

## コースを追加する

`src/data/courses.ts` の `GOLF_COURSES` にエントリを足す。

```ts
nishinasuno: {
  id: "90088",                       // 楽天GORAのコースID（予約URLの c_id）
  name: "西那須野カントリー倶楽部",
  area: "栃木県",
  playFee: "平日 8,900円〜",          // 任意
  access: "西那須野塩原ICから15分",   // 任意
  image: "https://...",
  affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/...",
},
```

- キーはコース名のローマ字など短いもの
- `playFee` と `access` はユーザーが言った値だけ入れる。**勝手に調べて埋めない**
- `affiliateUrl` と `image` は楽天アフィリエイトで発行したものを使う。**URLを組み立てたり短縮したりしない**

## ここが重要: 2つの経路で規約の扱いが違う

### リンク作成（管理画面）で発行したHTML

[楽天アフィリエイトガイドライン](https://affiliate.rakuten.co.jp/guideline/rule/)で改変が禁止されている。

> 生成されたHTMLソースにおいて、編集可能と明記されている部分以外を変更又は追加する行為
> リンクタグ（aタグ）、イメージタグ（imgタグ）の属性を追加・削除・変更する行為
> 生成されたHTMLソースの中でリンク先URLを変更すること

よって**HTMLで渡されたものは `src/affiliate.ts` にそのまま貼って `AffiliateBanner` で出す**。class を足したり独自マークアップに組み直したりしない。

### 楽天GORA APIが返すURL

APIはHTMLではなくURLを返すので、改変禁止条項の対象ではない。**自前のマークアップで自由にデザインしてよい**。`GolfCourseCard.astro` がこれにあたる。

迷ったら: HTMLで来たものは無改変、URLで来たものは自由、と覚える。

## 自動化（楽天GORA API）

毎回管理画面でリンクを発行する手作業をなくすのが目的。これが本命の方針。

### 使うAPI

- [楽天GORAゴルフ場検索API](https://webservice.rakuten.co.jp/documentation/gora-golf-course-search)
- [楽天GORAゴルフ場詳細API](https://webservice.rakuten.co.jp/documentation/gora-golf-course-detail)
- [楽天GORAプラン検索API](https://webservice.rakuten.co.jp/documentation/gora-plan-search)

リクエストに `affiliateId` を渡すと、レスポンスのゴルフ場詳細ページURL（`golfCourseDetailUrl`）と予約カレンダーURL（`reserveCalUrl`）が**アフィリエイトURLになって返る**。これが正規の自動生成手段。

### 実装するときの手順

1. 公式ドキュメントでパラメータ名・レスポンスのフィールド名・リクエスト制限を確認する（**記憶で書かない**。2026-12-24 時点ではドキュメントサイトが503を返していて読めなかった）
2. 楽天ウェブサービスでアプリを登録して `applicationId` を取得（ユーザーにやってもらう）
3. `applicationId` と `affiliateId` を環境変数にする。`astro.config.ts` の `env.schema` に secret / server で足し、GitHub Actions の Secrets に登録する。**コードに直書きしない**
4. ビルド時にAPIを叩いて `GOLF_COURSES` 相当のデータを作る。Astro は SSG なので、閲覧者のリクエストでAPIは叩かれない
5. 記事には `<GolfCourseCard course="..." />` または コースID だけ書けば済む形にする
6. APIが落ちているとビルドが失敗するので、取得結果をリポジトリにキャッシュするか、前回の値にフォールバックする設計にする

`src/data/courses.ts` の型は、そのままAPIレスポンスの受け皿になるように作ってある。API化しても記事側の書き方は変わらない。

### やらないこと: URLの手組み

「アフィリエイトIDは固定なんだから `pc=` だけ差し替えれば量産できるのでは」という発想は、技術的には成立する。ベンチマーク先の[トーゴル](../../../docs/benchmark/lala-tamago.md)は実際にそうしていて、1ページ内の181本のGORAリンクが同一パス `hgc/1631fd66.5ad40e58.1631fd67.c762137f/_RTLink114607` を共有し、`pc=` のコースIDだけが違う（`link_type=hybrid_url`）。

[kiki golfer](../../../docs/benchmark/kiki-golfer.md) も同じで、7本のGORAリンクが同一パスを共有している（遷移先はコースページだけでなく練習場やエリア一覧も）。つまり個人サイトの実務では標準的な方法。ただしこれは「生成されたHTMLソースの中でリンク先URLを変更すること」に当たるおそれがあり、楽天GORAの5%料率が「専用リンク経由の成果のみ」である点ともリスクが噛み合う。**ユーザーから明示的に指示されない限り、URLを手で組み立てない。**

## 見た目を変えるとき

`GolfCourseCard.astro` は自前マークアップなので自由に変えてよい。設計の参考は [docs/benchmark/ad-placement.md](../../../docs/benchmark/ad-placement.md)。要点だけ再掲する。

- 判断材料（プレー費・アクセス）をカード内に出してから送る。情報を出し惜しみして飛ばさない
- ボタン文言は行動が想像できるものにする（「詳細」より「料金・空き状況を見る」）
- ラウンド記は1コース1枚。まとめ記事を作るときだけ、冒頭の比較表・各コース・末尾の3層に増やす

`AffiliateBanner` が出す共通バナーは楽天の生成HTMLなので、**中身のデザインは変えられない**。変えられるのは外側の余白や配置だけ。見た目が気に入らない場合は、楽天のリンク作成画面で別のデザインを選んで出し直してもらう。

## 関連

- 記事そのものを書く手順は `.claude/skills/write-post/SKILL.md`
- 広告の配置方針は `docs/benchmark/ad-placement.md`
- 実装の制約まとめは `CLAUDE.md` の Affiliate 節
