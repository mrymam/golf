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
 * バナー。
 * 記事のフロントマターで `banner: <キー>` を指定すると記事末尾に出る。
 * 指定がなければ DEFAULT_AFFILIATE_BANNER、`banner: none` で非表示。
 * 本文の途中に出す場合は .mdx で <AffiliateBanner type="<キー>" /> を書く。
 */
export const AFFILIATE_BANNERS = {
  // 楽天GORAの共通バナー（link_type=pict）
  gora: {
    label: "楽天GORA",
    html: `<a href="https://hb.afl.rakuten.co.jp/hsc/5b61fa41.bc8d9a17.5b61f911.1d9f981b/?link_type=pict&ut=eyJwYWdlIjoic2hvcCIsInR5cGUiOiJwaWN0IiwiY29sIjoxLCJjYXQiOjEsImJhbiI6Njk5NzI2LCJhbXAiOmZhbHNlfQ%3D%3D" target="_blank" rel="nofollow sponsored noopener" style="word-wrap:break-word;"><img src="https://hbb.afl.rakuten.co.jp/hsb/5b61fa41.bc8d9a17.5b61f911.1d9f981b/?me_id=2100005&me_adv_id=699726&t=pict" border="0" style="margin:2px" alt="" title=""></a>`,
  },
  // ゴルフ場ごとのバナー（link_type=picttext）
  nishinasuno: {
    label: "西那須野カントリー倶楽部",
    html: `<table border="0" cellpadding="0" cellspacing="0"><tr><td><div style="border:1px solid #95a5a6;border-radius:.75rem;background-color:#FFFFFF;margin:0px;padding:5px;text-align:center;overflow:hidden;"><table><tr><td style="width:100px"><a href="https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90088&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIxMDB4MTAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" target="_blank" rel="nofollow sponsored noopener" style="word-wrap:break-word;"><img src="https://hbb.afl.rakuten.co.jp/hgb/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?me_id=2100005&item_id=&pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fimg%2Fgolf%2F90088%2Fcmp_photo1.jpg" border="0" style="margin:2px" alt="" title=""></a></td><td style="vertical-align:top;display: block;"><p style="font-size:12px;line-height:1.4em;text-align:left;margin:0px;padding:2px 6px;word-wrap:break-word"><a href="https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90088&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIxMDB4MTAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" target="_blank" rel="nofollow sponsored noopener" style="word-wrap:break-word;">西那須野カントリー倶楽部</a></p></td></tr></table></div><br><p style="color:#000000;font-size:12px;line-height:1.4em;margin:5px;word-wrap:break-word"></p></td></tr></table>`,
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
