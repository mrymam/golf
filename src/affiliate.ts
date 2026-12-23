export interface AffiliateBanner {
  /** 管理用のラベル（画面には出ない） */
  label: string;
  /**
   * 楽天アフィリエイトの「リンク作成」が生成したHTMLをそのまま保持する。
   * 楽天アフィリエイトガイドラインで a タグ・img タグの属性の追加/削除/変更、
   * 画像サイズの変更が禁止されているため、1文字も直さずに貼ること。
   */
  html: string;
}

/**
 * サイト共通のバナー。
 * 記事のフロントマターで `banner: <キー>` を指定すると記事末尾に出る。
 * 指定がなければ DEFAULT_AFFILIATE_BANNER、`banner: none` で非表示。
 *
 * 個別のゴルフ場は src/data/courses.ts と GolfCourseCard.astro を使う。
 */
export const AFFILIATE_BANNERS = {
  // 楽天GORAの共通バナー（link_type=pict）
  gora: {
    label: "楽天GORA",
    html: `<a href="https://hb.afl.rakuten.co.jp/hsc/5b61fa41.bc8d9a17.5b61f911.1d9f981b/?link_type=pict&ut=eyJwYWdlIjoic2hvcCIsInR5cGUiOiJwaWN0IiwiY29sIjoxLCJjYXQiOjEsImJhbiI6Njk5NzI2LCJhbXAiOmZhbHNlfQ%3D%3D" target="_blank" rel="nofollow sponsored noopener" style="word-wrap:break-word;"><img src="https://hbb.afl.rakuten.co.jp/hsb/5b61fa41.bc8d9a17.5b61f911.1d9f981b/?me_id=2100005&me_adv_id=699726&t=pict" border="0" style="margin:2px" alt="" title=""></a>`,
  },
} as const satisfies Record<string, AffiliateBanner>;

export type AffiliateBannerType = keyof typeof AFFILIATE_BANNERS;

/** フロントマターで banner を指定しなかったときに使うバナー */
export const DEFAULT_AFFILIATE_BANNER: AffiliateBannerType = "gora";

/** バナーを出さないときにフロントマターへ書く値 */
export const NO_AFFILIATE_BANNER = "none";

export const AFFILIATE_BANNER_KEYS: [string, ...string[]] = [
  NO_AFFILIATE_BANNER,
  ...Object.keys(AFFILIATE_BANNERS),
];
