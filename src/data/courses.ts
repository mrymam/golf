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
} as const satisfies Record<string, GolfCourse>;

export type GolfCourseKey = keyof typeof GOLF_COURSES;
