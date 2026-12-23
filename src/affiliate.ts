export interface AffiliateBanner {
  /** 管理用のラベル（画面には出ない） */
  label: string;
  /** 楽天アフィリエイトで発行したリンクURL */
  href: string;
  /** バナー画像URL */
  imageSrc: string;
  /** 画像の横に出す名前。ゴルフ場など対象が決まっているバナーで指定する */
  name?: string;
}

/**
 * 記事末尾に出すバナー。
 * 記事のフロントマターで `banner: <キー>` を指定すると切り替わる。
 * 指定がなければ DEFAULT_AFFILIATE_BANNER、`banner: none` で非表示。
 */
export const AFFILIATE_BANNERS = {
  // 楽天GORAの共通バナー（link_type=pict）
  gora: {
    label: "楽天GORA",
    href: "https://hb.afl.rakuten.co.jp/hsc/5b61fa41.bc8d9a17.5b61f911.1d9f981b/?link_type=pict&ut=eyJwYWdlIjoic2hvcCIsInR5cGUiOiJwaWN0IiwiY29sIjoxLCJjYXQiOjEsImJhbiI6Njk5NzI2LCJhbXAiOmZhbHNlfQ%3D%3D",
    imageSrc:
      "https://hbb.afl.rakuten.co.jp/hsb/5b61fa41.bc8d9a17.5b61f911.1d9f981b/?me_id=2100005&me_adv_id=699726&t=pict",
  },
  // ゴルフ場ごとのバナー（link_type=picttext）
  nishinasuno: {
    label: "西那須野カントリー倶楽部",
    name: "西那須野カントリー倶楽部",
    href: "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90088&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIxMDB4MTAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
    imageSrc:
      "https://hbb.afl.rakuten.co.jp/hgb/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?me_id=2100005&item_id=&pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fimg%2Fgolf%2F90088%2Fcmp_photo1.jpg",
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
