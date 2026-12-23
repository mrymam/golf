export interface GolfCourse {
  /** 楽天GORAのコースID（予約URLの c_id） */
  id: string;
  /** コース名 */
  name: string;
  /** エリア（例: "栃木県那須塩原市"） */
  area?: string;
  /** プレー費の目安（例: "平日 8,900円〜"） */
  playFee?: string;
  /** アクセスの目安（例: "西那須野塩原ICから15分"） */
  access?: string;
  /** コース画像URL */
  image?: string;
  /** アフィリエイトリンク。楽天GORA APIの reserveCalUrl / golfCourseDetailUrl に相当する */
  affiliateUrl: string;
}

/**
 * 記事で紹介するゴルフ場。
 *
 * 将来的には楽天GORA APIから取得して生成する（`affiliateId` を渡すと
 * レスポンスのURLがアフィリエイトURLになる）。それまでは手で書く。
 * 詳細は .claude/skills/golf-course/SKILL.md を参照。
 */
export const GOLF_COURSES = {
  nishinasuno: {
    id: "90088",
    name: "西那須野カントリー倶楽部",
    area: "栃木県",
    image:
      "https://hbb.afl.rakuten.co.jp/hgb/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?me_id=2100005&item_id=&pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fimg%2Fgolf%2F90088%2Fcmp_photo1.jpg",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90088&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIxMDB4MTAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
  },
  watarase: {
    id: "90131",
    name: "渡良瀬カントリークラブ",
    area: "栃木県栃木市",
    access: "東北道・館林ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90131&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  karasawa: {
    id: "90023",
    name: "唐沢ゴルフ倶楽部 唐沢コース",
    area: "栃木県佐野市",
    access: "東北道・佐野藤岡ICから約6km（約10分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90023&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sano: {
    id: "90041",
    name: "佐野ゴルフクラブ",
    area: "栃木県佐野市",
    access: "北関東道・出流原ICから約3.8km",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90041&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  goldsano: {
    id: "90108",
    name: "ゴールド佐野カントリークラブ",
    area: "栃木県佐野市",
    access: "北関東道・佐野田沼ICから約5分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90108&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyosano: {
    id: "90104",
    name: "太平洋クラブ佐野ヒルクレストコース",
    area: "栃木県佐野市",
    access: "北関東道・佐野田沼ICから約8km（約10分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90104&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  minagawajo: {
    id: "90118",
    name: "皆川城カントリークラブ",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから約5km（約10分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90118&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tochigigaoka: {
    id: "90070",
    name: "栃木ヶ丘ゴルフ倶楽部",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから約2km",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90070&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tsuga: {
    id: "90020",
    name: "オリムピック・スタッフ都賀ゴルフコース",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから約5km（約8分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90020&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
} as const satisfies Record<string, GolfCourse>;

export type GolfCourseKey = keyof typeof GOLF_COURSES;
