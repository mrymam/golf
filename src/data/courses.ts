export interface GolfCourse {
  /** 楽天GORAのコースID（予約URLの c_id） */
  id: string;
  /** コース名 */
  name: string;
  /** エリア（例: "栃木県那須塩原市"） */
  area?: string;
  /** プレー費の目安（例: "平日 8,900円〜"） */
  playFee?: string;
  /** 車でのアクセスの目安（例: "東北道・栃木ICから5km"） */
  access?: string;
  /** 電車でのアクセス（例: "東武日光線・栃木駅からクラブバス約15分"） */
  train?: string;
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
    train: "東北新幹線・那須塩原駅からクラブバス（予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90088&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIxMDB4MTAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
  },
  watarase: {
    id: "90131",
    name: "渡良瀬カントリークラブ",
    area: "栃木県栃木市",
    access: "東北道・館林ICから10km以内",
    train: "東武日光線・藤岡駅からクラブバス（要予約）",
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
    train: "東武日光線・栃木駅からクラブバス約15分（平日は予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90118&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tochigigaoka: {
    id: "90070",
    name: "栃木ヶ丘ゴルフ倶楽部",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから約2km",
    train: "東武日光線／JR両毛線・栃木駅からクラブバス（完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90070&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tsuga: {
    id: "90020",
    name: "オリムピック・スタッフ都賀ゴルフコース",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから約5km（約8分）",
    train: "東武日光線・新栃木駅／JR両毛線・栃木駅からクラブバス",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90020&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tobufujigaoka: {
    id: "90067",
    name: "東武藤が丘カントリー倶楽部",
    area: "栃木県栃木市",
    access: "東北道・佐野藤岡ICから5km以内",
    train: "東武日光線・板倉東洋大前駅からクラブバス約25分（要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90067&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tsugacountry: {
    id: "90061",
    name: "都賀カンツリー倶楽部",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから10km以内",
    train: "東武日光線／JR両毛線・栃木駅からクラブバス（平日は予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90061&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taka: {
    id: "90058",
    name: "鷹ゴルフ倶楽部",
    area: "栃木県鹿沼市",
    access: "北関東道・都賀ICから10km以内",
    train: "東武日光線・栃木駅からクラブバス約25分（全日予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90058&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  omoigawa: {
    id: "90018",
    name: "思い川ゴルフ倶楽部",
    area: "栃木県鹿沼市",
    access: "北関東道・都賀ICから15km以内",
    train: "東武日光線・新鹿沼駅からクラブバス約13分（予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90018&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kanuma72: {
    id: "90022",
    name: "鹿沼72カントリークラブ",
    area: "栃木県鹿沼市",
    access: "北関東道・都賀ICから10km以内",
    train: "東武日光線・新鹿沼駅／楡木駅からクラブバス（完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90022&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kanumapremier: {
    id: "90032",
    name: "鹿沼プレミアゴルフ倶楽部",
    area: "栃木県鹿沼市",
    access: "北関東道・都賀ICから30km以内",
    train: "東武日光線・新鹿沼駅からクラブバス（完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90032&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nanmajo: {
    id: "90086",
    name: "南摩城カントリークラブ",
    area: "栃木県鹿沼市",
    access: "東北道・栃木ICから20km以内",
    train: "東武日光線・新鹿沼駅からクラブバス",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90086&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kinugawa: {
    id: "90028",
    name: "鬼怒川カントリークラブ",
    area: "栃木県日光市",
    access: "日光宇都宮道路・今市ICから10km以内",
    train: "東武鬼怒川線・新高徳駅からクラブバス約1分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90028&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hitotonoya: {
    id: "90103",
    name: "ひととのやカントリー倶楽部",
    area: "栃木県小山市",
    access: "圏央道・五霞ICから20km以内",
    train: "JR小山駅からクラブバス約10分（土日祝のみ運行）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90103&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  yaita: {
    id: "90123",
    name: "矢板カントリークラブ",
    area: "栃木県矢板市",
    access: "東北道・矢板ICから15km以内",
    train: "JR矢板駅からクラブバス約15分（要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90123&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nasukasumigajo: {
    id: "90116",
    name: "ホテル＆リゾート 那須霞ヶ城ゴルフクラブ",
    area: "栃木県那須郡那須町",
    access: "東北道・那須ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90116&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  horai: {
    id: "90109",
    name: "ホウライカントリー倶楽部",
    area: "栃木県那須塩原市",
    access: "東北道・西那須野塩原ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90109&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  rope: {
    id: "90130",
    name: "ロペ倶楽部",
    area: "栃木県塩谷郡塩谷町",
    access: "東北道・矢板ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90130&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  jgmutsunomiya: {
    id: "90012",
    name: "JGM宇都宮ゴルフクラブ",
    area: "栃木県宇都宮市",
    access: "東北道・宇都宮ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90012&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  junclassic: {
    id: "90050",
    name: "ジュンクラシックカントリークラブ",
    area: "栃木県那須郡那珂川町",
    access: "東北道・矢板ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90050&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  arrowace: {
    id: "90004",
    name: "アローエース ゴルフクラブ",
    area: "栃木県矢板市",
    access: "東北道・矢板ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90004&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ohinata: {
    id: "90016",
    name: "大日向カントリー倶楽部",
    area: "栃木県さくら市",
    access: "東北道・矢板ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90016&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyomashiko: {
    id: "90057",
    name: "太平洋クラブ益子PGAコース",
    area: "栃木県芳賀郡益子町",
    access: "北関東道・真岡ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90057&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  bato: {
    id: "90097",
    name: "馬頭ゴルフ倶楽部",
    area: "栃木県那須郡那珂川町",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90097&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  mayflower: {
    id: "90121",
    name: "メイフラワーゴルフクラブ",
    area: "栃木県矢板市",
    access: "東北道・西那須野塩原ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90121&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  royalmeadow: {
    id: "90129",
    name: "ロイヤルメドウゴルフ倶楽部",
    area: "栃木県芳賀郡芳賀町",
    access: "北関東道・真岡ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90129&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  olympicashikaga: {
    id: "90137",
    name: "オリムピック・スタッフ足利ゴルフコース",
    area: "栃木県足利市",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90137&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  g7country: {
    id: "90014",
    name: "G7カントリー倶楽部",
    area: "栃木県那須烏山市",
    access: "北関東道・宇都宮上三川ICから30km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90014&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shiobara: {
    id: "90047",
    name: "塩原カントリークラブ",
    area: "栃木県那須塩原市",
    access: "東北道・西那須野塩原ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90047&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tori: {
    id: "90068",
    name: "桃里カントリー倶楽部",
    area: "栃木県栃木市",
    access: "東北道・佐野SAスマートICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90068&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tochimaru: {
    id: "90072",
    name: "栃木県民ゴルフ場 とちまるゴルフクラブ",
    area: "栃木県塩谷郡高根沢町",
    access: "東北道・宇都宮ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90072&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nasuchifuri: {
    id: "90083",
    name: "那須ちふり湖カントリークラブ",
    area: "栃木県那須郡那須町",
    access: "東北道・白河ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90083&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nasuyoko: {
    id: "90077",
    name: "那須陽光ゴルフクラブ",
    area: "栃木県那須郡那須町",
    access: "東北道・那須ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90077&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  higashinomiya: {
    id: "90100",
    name: "東ノ宮カントリークラブ",
    area: "栃木県芳賀郡茂木町",
    access: "北関東道・真岡ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90100&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kanumacc: {
    id: "90021",
    name: "鹿沼カントリー倶楽部",
    area: "栃木県鹿沼市",
    access: "東北道・鹿沼ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90021&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sunhills: {
    id: "90042",
    name: "サンヒルズカントリークラブ",
    area: "栃木県宇都宮市",
    access: "東北道・宇都宮ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90042&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  prestige: {
    id: "90107",
    name: "プレステージカントリークラブ",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90107&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  karasuyamajo: {
    id: "90025",
    name: "烏山城カントリークラブ",
    area: "栃木県那須烏山市",
    access: "東北道・矢板ICから30km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90025&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  goldenlakes: {
    id: "90036",
    name: "ゴールデンレイクスカントリークラブ",
    area: "栃木県真岡市",
    access: "北関東道・桜川筑西ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90036&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  goldtochigi: {
    id: "90106",
    name: "ゴールド栃木プレジデントカントリークラブ",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90106&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  haga: {
    id: "90095",
    name: "芳賀カントリークラブ",
    area: "栃木県芳賀郡市貝町",
    access: "北関東道・真岡ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90095&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  fugetsu: {
    id: "90105",
    name: "風月カントリー倶楽部",
    area: "栃木県那須烏山市",
    access: "東北道・矢板ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90105&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  mashiko: {
    id: "90111",
    name: "益子カントリー倶楽部",
    area: "栃木県芳賀郡益子町",
    access: "北関東道・真岡ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90111&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  murasakizuka: {
    id: "90120",
    name: "紫塚ゴルフ倶楽部",
    area: "栃木県さくら市",
    access: "東北道・宇都宮ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90120&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sevenhundred: {
    id: "90054",
    name: "セブンハンドレッドクラブ",
    area: "栃木県さくら市",
    access: "東北道・矢板ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90054&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  newstandrews: {
    id: "90093",
    name: "ニュー・セントアンドリュースゴルフクラブ・ジャパン",
    area: "栃木県大田原市",
    access: "東北道・矢板ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90093&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  uguisunomori: {
    id: "90064",
    name: "うぐいすの森ゴルフクラブ＆ホテル馬頭",
    area: "栃木県那須郡那珂川町",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90064&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  lakeland: {
    id: "90127",
    name: "レイクランドカントリークラブ",
    area: "栃木県宇都宮市",
    access: "東北道・鹿沼ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90127&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  eastwood: {
    id: "90005",
    name: "イーストウッドカントリークラブ",
    area: "栃木県さくら市",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90005&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  iwafune: {
    id: "90008",
    name: "岩舟ゴルフクラブ",
    area: "栃木県栃木市",
    access: "東北道・佐野藤岡ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90008&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ohiradai: {
    id: "90017",
    name: "大平台カントリークラブ",
    area: "栃木県栃木市",
    access: "東北道・栃木ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90017&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kitsuregawa: {
    id: "90027",
    name: "喜連川カントリー倶楽部",
    area: "栃木県さくら市",
    access: "東北道・矢板ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90027&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  koryo: {
    id: "90034",
    name: "広陵カントリークラブ",
    area: "栃木県鹿沼市",
    access: "東北道・鹿沼ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90034&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  satsukikanuma: {
    id: "90038",
    name: "皐月ゴルフ倶楽部 鹿沼コース",
    area: "栃木県鹿沼市",
    access: "北関東道・都賀ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90038&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shinutsunomiya: {
    id: "90052",
    name: "新宇都宮カントリークラブ",
    area: "栃木県芳賀郡市貝町",
    access: "北関東道・宇都宮上三川ICから30km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90052&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nasuogawa: {
    id: "90076",
    name: "那須小川ゴルフクラブ",
    area: "栃木県那須郡那珂川町",
    access: "東北道・矢板ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90076&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  peteddyvip: {
    id: "90101",
    name: "ピートダイゴルフクラブ VIPコース",
    area: "栃木県日光市",
    access: "日光宇都宮道路・大沢ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90101&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  peteddyroyal: {
    id: "90102",
    name: "ピートダイゴルフクラブ ロイヤルコース",
    area: "栃木県日光市",
    access: "日光宇都宮道路・大沢ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90102&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  biwaike: {
    id: "90089",
    name: "琵琶池ゴルフ倶楽部",
    area: "栃木県大田原市",
    access: "東北道・矢板ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90089&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  dearlake: {
    id: "90049",
    name: "ディアレイク・カントリー倶楽部",
    area: "栃木県鹿沼市",
    access: "東北道・鹿沼ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F90049&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ohatsugisakura: {
    id: "140024",
    name: "大厚木カントリークラブ 桜コース",
    area: "神奈川県厚木市",
    access: "東名高速道路・厚木ICから15km以内",
    train: "小田急小田原線・本厚木駅からクラブバス約35分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140024&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  aqualinegc: {
    id: "120033",
    name: "アクアラインゴルフクラブ",
    area: "千葉県木更津市",
    access: "圏央道・木更津東ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120033&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ccjapan: {
    id: "120051",
    name: "ザ・カントリークラブ・ジャパン",
    area: "千葉県木更津市",
    access: "圏央道・木更津東ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120051&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  pgmmaria: {
    id: "120035",
    name: "PGMマリアゴルフリンクス",
    area: "千葉県木更津市",
    access: "圏央道・木更津東ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120035&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nationalchiba: {
    id: "120078",
    name: "ザ ナショナルカントリー倶楽部 千葉",
    area: "千葉県市原市",
    access: "圏央道・木更津東ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120078&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  anegasaki: {
    id: "120003",
    name: "姉ヶ崎カントリー倶楽部",
    area: "千葉県市原市",
    access: "館山道・姉崎袖ケ浦ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120003&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  newnanso: {
    id: "120105",
    name: "ニュー南総ゴルフ倶楽部",
    area: "千葉県市原市",
    access: "館山道・姉崎袖ケ浦ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120105&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  royalstar: {
    id: "120036",
    name: "ロイヤルスターゴルフクラブ",
    area: "千葉県君津市",
    access: "圏央道・木更津東ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120036&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kazusafuji: {
    id: "120023",
    name: "上総富士ゴルフクラブ",
    area: "千葉県君津市",
    access: "圏央道・木更津東ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120023&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  brickwood: {
    id: "520028",
    name: "ブリック＆ウッドクラブ",
    area: "千葉県市原市",
    access: "圏央道・木更津東ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F520028&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  pgmminamiichihara: {
    id: "120006",
    name: "PGM南市原ゴルフクラブ",
    area: "千葉県市原市",
    access: "圏央道・木更津東ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120006&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kisarazuhigashi: {
    id: "120028",
    name: "木更津東カントリークラブ",
    area: "千葉県君津市",
    access: "圏央道・木更津東ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120028&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kazusamonarch: {
    id: "120024",
    name: "上総モナークカントリークラブ",
    area: "千葉県君津市",
    access: "館山道・姉崎袖ケ浦ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120024&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chibaisumi: {
    id: "120073",
    name: "千葉夷隅ゴルフクラブ",
    area: "千葉県夷隅郡大多喜町",
    access: "圏央道・木更津東ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120073&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  caledonian: {
    id: "120032",
    name: "カレドニアン・ゴルフクラブ",
    area: "千葉県山武郡横芝光町",
    access: "千葉東金道路・松尾横芝ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120032&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tsurumai: {
    id: "120088",
    name: "鶴舞カントリー倶楽部",
    area: "千葉県市原市",
    access: "館山道・市原ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120088&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  pgmsonari: {
    id: "120061",
    name: "PGM総成ゴルフクラブ",
    area: "千葉県成田市",
    access: "圏央道・下総ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120061&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shinkimitsu: {
    id: "120155",
    name: "新君津ベルグリーンカントリー倶楽部",
    area: "千葉県君津市",
    access: "館山道・君津ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120155&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hamano: {
    id: "120111",
    name: "浜野ゴルフクラブ",
    area: "千葉県市原市",
    access: "京葉道路・蘇我ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120111&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  mangijo: {
    id: "120127",
    name: "万木城カントリークラブ",
    area: "千葉県いすみ市",
    access: "圏央道・市原鶴舞ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120127&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  morinagatakataki: {
    id: "120137",
    name: "森永高滝カントリー倶楽部",
    area: "千葉県市原市",
    access: "圏央道・市原鶴舞ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120137&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  camelliahills: {
    id: "120029",
    name: "カメリアヒルズカントリークラブ",
    area: "千葉県袖ケ浦市",
    access: "館山道・木更津北ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120029&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kingfields: {
    id: "120039",
    name: "キングフィールズゴルフクラブ",
    area: "千葉県市原市",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120039&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  naritahightree: {
    id: "120102",
    name: "ゴルフ倶楽部成田ハイツリー",
    area: "千葉県香取郡多古町",
    access: "東関東道・大栄ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120102&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  oakvillage: {
    id: "120017",
    name: "ゴルフ5カントリーオークビレッヂ",
    area: "千葉県市原市",
    access: "圏央道・市原鶴舞ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120017&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chibasakuranosato: {
    id: "120081",
    name: "千葉桜の里ゴルフクラブ",
    area: "千葉県香取市",
    access: "東関東道・佐原香取ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120081&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chotaro: {
    id: "120085",
    name: "長太郎カントリークラブ",
    area: "千葉県成田市",
    access: "東関東道・大栄ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120085&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  naritagc: {
    id: "120099",
    name: "成田ゴルフ倶楽部",
    area: "千葉県成田市",
    access: "圏央道・下総ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120099&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  naritahills: {
    id: "120050",
    name: "成田ヒルズカントリークラブ",
    area: "千葉県印旛郡栄町",
    access: "東関東道・成田ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120050&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nanso: {
    id: "120104",
    name: "南総カントリークラブ",
    area: "千葉県市原市",
    access: "館山道・市原ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120104&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  higashiabiko: {
    id: "120112",
    name: "東我孫子カントリークラブ",
    area: "千葉県我孫子市",
    access: "常磐道・柏ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120112&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  bosocc: {
    id: "120121",
    name: "房総カントリークラブ 房総ゴルフ場",
    area: "千葉県長生郡睦沢町",
    access: "圏央道・市原鶴舞ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120121&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  yonehara: {
    id: "120143",
    name: "米原ゴルフ倶楽部",
    area: "千葉県市原市",
    access: "圏央道・市原鶴舞ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120143&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  keiyo: {
    id: "120043",
    name: "京葉カントリー倶楽部",
    area: "千葉県千葉市若葉区",
    access: "京葉道路・貝塚ICから10km以内",
    train: "JR都賀駅東口からクラブバス（定期便・予約不要／平日3便・土日祝4便）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120043&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  bosoohgami: {
    id: "120120",
    name: "房総カントリークラブ 大上ゴルフ場",
    area: "千葉県長生郡睦沢町",
    access: "圏央道・市原鶴舞ICから15km以内",
    train: "JR茂原駅南口から無料クラブバス（東京駅から特急わかしお約50分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120120&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyonarita: {
    id: "120069",
    name: "太平洋クラブ成田コース",
    area: "千葉県成田市",
    access: "東関東道・富里ICから10km以内",
    train: "JR成田駅東口から8:45発のクラブバス（予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120069&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  funabashicc: {
    id: "120119",
    name: "船橋カントリークラブ",
    area: "千葉県白井市",
    access: "常磐道・柏ICから25km以内",
    train: "北総線・千葉ニュータウン中央駅（日本橋から直通）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120119&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  lotteminayoshidai: {
    id: "120132",
    name: "ロッテ皆吉台カントリー倶楽部",
    area: "千葉県市原市",
    access: "館山道・市原ICから20km以内",
    train: "JR五井駅から7:40発のクラブバス（予約制・最大9名）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120132&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  oakhills: {
    id: "120016",
    name: "オーク・ヒルズカントリークラブ",
    area: "千葉県香取市",
    access: "東関東道・大栄ICから10km以内",
    train: "成田空港第2ビル駅から8:15発のクラブバス",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120016&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  katsuura: {
    id: "120115",
    name: "勝浦ゴルフ倶楽部",
    area: "千葉県勝浦市",
    access: "圏央道・市原鶴舞ICから25km以内",
    train: "JR大原駅からクラブバス（東京7:15発わかしおで8:55着）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120115&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sobuimba: {
    id: "120062",
    name: "総武カントリークラブ 印旛コース",
    area: "千葉県印西市",
    access: "東関東道・四街道ICから15km以内",
    train: "北総線・千葉ニュータウン中央駅から約15分／東葉勝田台駅から約30分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120062&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyoichihara: {
    id: "120068",
    name: "太平洋クラブ市原コース",
    area: "千葉県市原市",
    access: "館山道・市原ICから20km以内",
    train: "JR五井駅東口8:25発のクラブバス（前日16時まで要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120068&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tatsunoclassic: {
    id: "120071",
    name: "立野クラシックゴルフ倶楽部",
    area: "千葉県市原市",
    access: "館山道・市原ICから10km以内",
    train: "JR五井駅からクラブバス約20分（平日は予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120071&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  glenoaks: {
    id: "120042",
    name: "グレンオークスカントリークラブ",
    area: "千葉県香取市",
    access: "東関東道・成田ICから15km以内",
    train: "成田空港第2ビル駅8:15発のクラブバス（要連絡）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120042&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  cpgcc: {
    id: "120056",
    name: "CPGカントリークラブ",
    area: "千葉県市原市",
    access: "館山道・市原ICから10km以内",
    train: "JR五井駅東口8:35発のクラブバス（完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120056&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sobusobu: {
    id: "120063",
    name: "総武カントリークラブ 総武コース",
    area: "千葉県印西市",
    access: "東関東道・四街道ICから15km以内",
    train: "北総線・千葉ニュータウン中央駅から約15分／東葉勝田台駅から約30分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120063&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  japanpga: {
    id: "120057",
    name: "ジャパンPGAゴルフクラブ",
    area: "千葉県君津市",
    access: "館山道・君津ICから10km以内",
    train: "東京湾フェリー金谷港7:05発の送迎（予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120057&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nouvelle: {
    id: "120153",
    name: "ヌーヴェルゴルフ倶楽部 金谷郷コース",
    area: "千葉県大網白里市",
    access: "圏央道・大網白里ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120153&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  izumicc: {
    id: "120007",
    name: "泉カントリー倶楽部",
    area: "千葉県印西市",
    access: "東関東道・千葉北ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120007&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ichiharagc: {
    id: "120010",
    name: "市原ゴルフクラブ市原コース",
    area: "千葉県市原市",
    access: "圏央道・市原鶴舞ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120010&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  omigawatokyu: {
    id: "120018",
    name: "小見川東急ゴルフクラブ",
    area: "千葉県香取市",
    access: "東関東道・佐原香取ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120018&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  katoricc: {
    id: "120026",
    name: "香取カントリークラブ",
    area: "千葉県香取市",
    access: "東関東道・佐原香取ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120026&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  glissando: {
    id: "120053",
    name: "グリッサンドゴルフクラブ",
    area: "千葉県成田市",
    access: "東関東道・成田ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120053&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chibabirdie: {
    id: "520177",
    name: "千葉バーディクラブ",
    area: "千葉県八街市",
    access: "東関東道・佐倉ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F520177&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tonosho: {
    id: "120093",
    name: "東庄ゴルフ倶楽部",
    area: "千葉県香取郡東庄町",
    access: "東関東道・佐原香取ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120093&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nodakeyaki: {
    id: "120106",
    name: "野田市パブリックゴルフ場 けやきコース",
    area: "千葉県野田市",
    access: "常磐道・柏ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120106&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  yamadagc: {
    id: "120140",
    name: "山田ゴルフ倶楽部",
    area: "千葉県山武市",
    access: "圏央道・松尾横芝ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120140&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  minamimobara: {
    id: "120131",
    name: "南茂原カントリークラブ",
    area: "千葉県長生郡長南町",
    access: "圏央道・茂原長南ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120131&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kascohanaha: {
    id: "520398",
    name: "キャスコ花葉CLUB 本コース・花葉コース",
    area: "千葉県成田市",
    access: "東関東道・成田ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F520398&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyoyachiyo: {
    id: "120138",
    name: "太平洋クラブ八千代コース",
    area: "千葉県八千代市",
    access: "東関東道・千葉北ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120138&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kanozan: {
    id: "120049",
    name: "鹿野山ゴルフ倶楽部",
    area: "千葉県君津市",
    access: "館山道・君津ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120049&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tateyamacc: {
    id: "120072",
    name: "館山カントリークラブ",
    area: "千葉県館山市",
    access: "富津館山道路・富浦ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120072&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kakinokidai: {
    id: "120011",
    name: "市原ゴルフクラブ柿の木台コース",
    area: "千葉県市原市",
    access: "圏央道・市原鶴舞ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120011&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chonan: {
    id: "120087",
    name: "長南パブリックコース",
    area: "千葉県長生郡長南町",
    access: "圏央道・茂原長南ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120087&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  motochiba: {
    id: "120123",
    name: "本千葉カントリークラブ",
    area: "千葉県千葉市緑区",
    access: "千葉東金道路・大宮ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120123&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chibamatsuo: {
    id: "120124",
    name: "千葉松尾ゴルフクラブ",
    area: "千葉県山武市",
    access: "圏央道・松尾横芝ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120124&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shibayama: {
    id: "120152",
    name: "芝山ゴルフ倶楽部",
    area: "千葉県山武郡芝山町",
    access: "圏央道・松尾横芝ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120152&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kyocc: {
    id: "120038",
    name: "京カントリークラブ",
    area: "千葉県山武郡芝山町",
    access: "東関東道・酒々井ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120038&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kukonarita: {
    id: "120098",
    name: "空港ゴルフコース 成田",
    area: "千葉県香取市",
    access: "東関東道・大栄ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120098&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kazusacc: {
    id: "120022",
    name: "かずさカントリークラブ",
    area: "千葉県市原市",
    access: "圏央道・市原鶴舞ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120022&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  moonlakemobara: {
    id: "120151",
    name: "ムーンレイクゴルフクラブ 茂原コース",
    area: "千葉県茂原市",
    access: "圏央道・茂原北ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F120151&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  oneway: {
    id: "80107",
    name: "ワンウェイゴルフクラブ",
    area: "茨城県土浦市",
    access: "常磐道・土浦北ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80107&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  pgmishioka: {
    id: "80007",
    name: "PGM石岡ゴルフクラブ",
    area: "茨城県小美玉市",
    access: "常磐道・石岡小美玉ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80007&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sunnyfield: {
    id: "80052",
    name: "ゴルフ5カントリー サニーフィールド",
    area: "茨城県常陸大宮市",
    access: "常磐道・水戸ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80052&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  miho: {
    id: "80114",
    name: "美浦ゴルフ倶楽部",
    area: "茨城県稲敷郡美浦村",
    access: "圏央道・阿見東ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80114&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  jgmyasato: {
    id: "80115",
    name: "JGMやさと石岡ゴルフクラブ",
    area: "茨城県石岡市",
    access: "常磐道・千代田石岡ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80115&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shizuhills: {
    id: "80058",
    name: "静ヒルズカントリークラブ",
    area: "茨城県常陸大宮市",
    access: "常磐道・水戸北ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80058&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  jgmkasama: {
    id: "80015",
    name: "JGM笠間ゴルフクラブ",
    area: "茨城県桜川市",
    access: "北関東道・笠間西ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80015&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  jgmkasumioka: {
    id: "80028",
    name: "JGM霞丘ゴルフクラブ",
    area: "茨城県稲敷市",
    access: "圏央道・稲敷ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80028&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyominori: {
    id: "80113",
    name: "太平洋クラブ美野里コース",
    area: "茨城県小美玉市",
    access: "常磐道・石岡小美玉ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80113&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  startskasama: {
    id: "80023",
    name: "スターツ笠間ゴルフ倶楽部",
    area: "茨城県笠間市",
    access: "常磐道・水戸ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80023&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  southernyard: {
    id: "80050",
    name: "サザンヤードカントリークラブ",
    area: "茨城県東茨城郡城里町",
    access: "常磐道・水戸北ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80050&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  seve: {
    id: "80071",
    name: "JGMセベバレステロスゴルフクラブ",
    area: "茨城県稲敷市",
    access: "圏央道・稲敷ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80071&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  bobos: {
    id: "80039",
    name: "ボボスカントリークラブ 久慈川コース",
    area: "茨城県常陸大宮市",
    access: "常磐道・那珂ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80039&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  wildduck: {
    id: "80119",
    name: "ワイルドダックカントリークラブ",
    area: "茨城県神栖市",
    access: "東関東道・潮来ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80119&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  thelakes: {
    id: "80036",
    name: "カントリークラブ ザ・レイクス",
    area: "茨城県笠間市",
    access: "北関東道・友部ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80036&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kasamaforest: {
    id: "80074",
    name: "ゴルフ5カントリー かさまフォレスト",
    area: "茨城県笠間市",
    access: "北関東道・笠間西ICから5km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80074&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  northshore: {
    id: "80037",
    name: "ノースショアカントリークラブ",
    area: "茨城県行方市",
    access: "東関東道・潮来ICから25km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80037&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  fujikasama: {
    id: "80101",
    name: "富士カントリー笠間倶楽部",
    area: "茨城県笠間市",
    access: "北関東道・友部ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80101&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  segovia: {
    id: "80070",
    name: "セゴビアゴルフクラブ イン チヨダ",
    area: "茨城県かすみがうら市",
    access: "常磐道・千代田石岡ICから10km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80070&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  fukuroda: {
    id: "80077",
    name: "袋田の滝カントリークラブ",
    area: "茨城県久慈郡大子町",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80077&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ibarakiroyal: {
    id: "80013",
    name: "茨城ロイヤルカントリー倶楽部",
    area: "茨城県常陸太田市",
    access: "常磐道・那珂ICから20km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80013&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  oldorchard: {
    id: "80021",
    name: "オールドオーチャードゴルフクラブ",
    area: "茨城県東茨城郡茨城町",
    access: "常磐道・岩間ICから15km以内",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80021&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  edosaki: {
    id: "80018",
    name: "江戸崎カントリー倶楽部",
    area: "茨城県稲敷市",
    access: "圏央道・稲敷ICから5km以内",
    train: "JR龍ケ崎市駅東口から8:00・8:35発（約30分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80018&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kinnodai: {
    id: "80038",
    name: "太平洋クラブグループ 金乃台カントリークラブ",
    area: "茨城県牛久市",
    access: "圏央道・牛久阿見ICから5km以内",
    train: "JR牛久駅からクラブバス（タクシーなら約7分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80038&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  asami: {
    id: "80001",
    name: "浅見ゴルフ倶楽部",
    area: "茨城県東茨城郡",
    access: "常磐道・水戸ICから5km以内",
    train: "JR友部駅北口8:20・8:45発（約10分・完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80001&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  summit: {
    id: "80053",
    name: "サミットゴルフクラブ",
    area: "茨城県石岡市",
    access: "常磐道・千代田石岡ICから15km以内",
    train: "JR石岡駅東側広場7:35・8:40発（8:40は上野7:30発の特急に接続）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80053&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  higashitsukuba: {
    id: "80096",
    name: "東筑波カントリークラブ",
    area: "茨城県石岡市",
    access: "常磐道・千代田石岡ICから10km以内",
    train: "JR石岡駅東口8:35発（定期便・土日祝のみ）／帰り16:30・17:30",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80096&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shiraho: {
    id: "80063",
    name: "白帆カントリークラブ",
    area: "茨城県かすみがうら市",
    access: "常磐道・千代田石岡ICから25km以内",
    train: "平日はJR高浜駅8:35発、休日はJR石岡駅東口8:40発（完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80063&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shirosato: {
    id: "80035",
    name: "城里ゴルフ倶楽部",
    area: "茨城県東茨城郡城里町",
    access: "常磐道・水戸ICから30km以内",
    train: "JR友部駅北口8:50発（約20分・要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80035&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  chiyodacc: {
    id: "80080",
    name: "千代田カントリークラブ",
    area: "茨城県かすみがうら市",
    access: "常磐道・千代田石岡ICから5km以内",
    train: "JR石岡駅西口7:40・8:40発（完全予約制・正会員優先）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80080&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  itako: {
    id: "80008",
    name: "潮来カントリー倶楽部",
    area: "茨城県潮来市",
    access: "東関東道・潮来ICから10km以内",
    train: "高速バス「水郷潮来バス停」まで随時送迎（無料・要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80008&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nishiyamaso: {
    id: "80069",
    name: "新・西山荘カントリー倶楽部",
    area: "茨城県常陸太田市",
    access: "常磐道・那珂ICから20km以内",
    train: "JR常陸太田駅から1名でも送迎（水戸駅からは6名以上・要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80069&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tsukubatokyu: {
    id: "80084",
    name: "筑波東急ゴルフクラブ",
    area: "茨城県石岡市",
    access: "常磐道・土浦北ICから20km以内",
    train: "つくばエクスプレス・つくば駅7:10・8:30発（完全予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80084&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  rockhill: {
    id: "80118",
    name: "ロックヒルゴルフクラブ",
    area: "茨城県常陸大宮市",
    access: "常磐道・那珂ICから25km以内",
    train: "JR水郡線・常陸大宮駅から送迎（予約制）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80118&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tsukubane: {
    id: "80085",
    name: "つくばねカントリークラブ",
    area: "茨城県石岡市",
    access: "常磐道・土浦北ICから20km以内",
    train:
      "つくばエクスプレス・つくば駅8:30発（木・土・日のみ／1週間前まで要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80085&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nisso: {
    id: "80095",
    name: "ニッソーカントリークラブ",
    area: "茨城県稲敷市",
    access: "東関東道・成田ICから25km以内",
    train: "JR龍ケ崎市駅西口8:00発（約30分・要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F80095&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ohakone: {
    id: "140026",
    name: "大箱根カントリークラブ",
    area: "神奈川県足柄下郡箱根町",
    access: "東名・御殿場ICから15km以内",
    train: "箱根湯本駅からタクシー約5,500円／小田原駅から約7,000円",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140026&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  fujiyasengoku: {
    id: "140022",
    name: "富士屋ホテル仙石ゴルフコース",
    area: "神奈川県足柄下郡箱根町",
    access: "東名・御殿場ICから10km以内",
    train: "箱根湯本駅からタクシー30分／小田原駅から45分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140022&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hakonekohan: {
    id: "140038",
    name: "箱根湖畔ゴルフコース",
    area: "神奈川県足柄下郡箱根町",
    access: "東名・御殿場ICから20km以内",
    train: "小田原駅／箱根湯本駅から",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140038&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hakonekurakake: {
    id: "140037",
    name: "箱根くらかけゴルフ場",
    area: "神奈川県足柄下郡箱根町",
    access: "小田原厚木道路・小田原西ICから20km以内",
    train: "箱根湯本駅からタクシー約6,000円／小田原駅から約8,500円",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140037&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hakoneyunohana: {
    id: "140039",
    name: "箱根湯の花ゴルフ場",
    area: "神奈川県足柄下郡箱根町",
    access: "小田原厚木道路・小田原西ICから20km以内",
    train:
      "小田原駅からタクシー約40分（約7,000円）／伊豆箱根バス45分・芦之湯バス停下車",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140039&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hakoneen: {
    id: "140035",
    name: "箱根園ゴルフ場",
    area: "神奈川県足柄下郡箱根町",
    access: "東名・御殿場ICから25km以内",
    train: "箱根湯本駅からタクシー約7,000円／小田原駅から約7,800円",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140035&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  yugawara: {
    id: "140046",
    name: "湯河原カンツリー倶楽部",
    area: "神奈川県足柄下郡湯河原町",
    train: "JR東海道本線・湯河原駅／真鶴駅",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140046&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  odawarayumoto: {
    id: "140008",
    name: "小田原湯本カントリークラブ",
    area: "神奈川県足柄下郡箱根町",
    access: "小田原厚木道路・小田原西ICから5km以内",
    train: "箱根湯本駅からタクシー約10分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140008&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  odakyufujisawa: {
    id: "140005",
    name: "小田急藤沢ゴルフクラブ",
    area: "神奈川県綾瀬市",
    access: "東名・綾瀬ICから5km以内",
    train:
      "小田急江ノ島線・長後駅東口からクラブバス（6:15〜9:45に30分毎・所要10〜15分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140005&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  odawarajo: {
    id: "140007",
    name: "小田原城カントリー倶楽部",
    area: "神奈川県小田原市",
    train:
      "JR東海道本線・根府川駅からクラブバス（完全予約制・7:30／8:10／9:00ほか）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140007&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  nakatsugawa: {
    id: "140034",
    name: "中津川カントリークラブ",
    area: "神奈川県厚木市",
    access: "圏央道・相模原ICから15km以内",
    train:
      "小田急・本厚木駅北口からクラブバス（平日6:30〜9:00の5便・所要約30分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140034&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kanagawacc: {
    id: "140009",
    name: "神奈川カントリークラブ",
    area: "神奈川県相模原市緑区",
    access: "中央道・相模湖ICから10km以内",
    train: "JR中央線・藤野駅からクラブバス（平日7:30／8:05／8:45・所要約10分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140009&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kamakuracc: {
    id: "140010",
    name: "鎌倉カントリークラブ",
    area: "神奈川県鎌倉市",
    access: "横浜横須賀道路・日野ICから10km以内",
    train: "JR大船駅東口からクラブバス（6:15〜9:15に30分毎）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140010&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  kamakurapublic: {
    id: "140011",
    name: "鎌倉パブリックゴルフ場",
    area: "神奈川県鎌倉市",
    access: "横浜横須賀道路・日野ICから10km以内",
    train: "JR大船駅東口からクラブバス（6:15〜9:15に30分毎・所要約20分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140011&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tomeiatsugi: {
    id: "140031",
    name: "東名厚木カントリー倶楽部【ＰＧＭ】",
    area: "神奈川県愛甲郡愛川町",
    access: "圏央道・相模原愛川ICから10km以内",
    train: "JR横浜線・相模原駅からクラブバス7:00発（2日前17時までに要予約）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140031&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  taiheiyosagami: {
    id: "140027",
    name: "太平洋クラブ相模コース",
    area: "神奈川県秦野市",
    access: "新東名・新秦野ICから5km以内",
    train:
      "小田急・渋沢駅南口からクラブバス（完全予約制・7:50／8:45発、月曜運休）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140027&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  hadanocc: {
    id: "140040",
    name: "秦野カントリークラブ【ＰＧＭ】",
    area: "神奈川県秦野市",
    access: "東名・秦野中井ICから5km以内",
    train: "小田急・秦野駅北口からクラブバス（全日6:40〜9:30の5便）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140040&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  isehara: {
    id: "140002",
    name: "伊勢原カントリークラブ【ＰＧＭ】",
    area: "神奈川県伊勢原市",
    access: "新東名・伊勢原大山ICから5km以内",
    train: "小田急・伊勢原駅北口からクラブバス（平日6:10〜9:05の5便／休日6便）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140002&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  ohadano: {
    id: "140004",
    name: "大秦野カントリークラブ【ＰＧＭ】",
    area: "神奈川県秦野市",
    access: "新東名・秦野丹沢ICから5km以内",
    train:
      "小田急・秦野駅前からクラブバス（毎日6:00／7:00／8:00／9:00・所要約25分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140004&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  olimpicsakawa: {
    id: "140018",
    name: "オリムピックナショナルゴルフクラブ サカワコース",
    area: "神奈川県足柄上郡山北町",
    access: "東名・大井松田ICから20km以内",
    train: "JR御殿場線・谷峨駅からクラブバス（完全予約制・7:40／8:25／9:05発）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140018&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  lakewood: {
    id: "140048",
    name: "レイクウッドゴルフクラブ",
    area: "神奈川県中郡大磯町",
    access: "東名・秦野中井ICから10km以内",
    train:
      "JR東海道線・二宮駅（東京から約75分）／小田急・秦野駅（新宿から約70分）から無料クラブバス",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F140048&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  akabane: {
    id: "130001",
    name: "赤羽ゴルフ倶楽部",
    area: "東京都北区",
    access: "首都高・中台出入口から5km以内",
    train:
      "JR埼京線・浮間舟渡駅から徒歩7分（新宿から各駅停車で20分）。クラブバスは6:45〜9:30に15分毎",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130001&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  shintokyotomin: {
    id: "130012",
    name: "新東京都民ゴルフ場",
    area: "東京都足立区",
    access: "首都高・板橋本町出入口から5km以内",
    train:
      "JR王子駅から都バス「新田1丁目」行き終点下車（約3分）／タクシー約15分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130012&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  sakuragaoka: {
    id: "130004",
    name: "桜ヶ丘カントリークラブ",
    area: "東京都多摩市",
    access: "中央道・稲城ICから10km以内",
    train: "京王線・聖蹟桜ヶ丘駅下車（クラブバスは発生手配）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130004&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tokyokokusai: {
    id: "130011",
    name: "東京国際ゴルフ倶楽部",
    area: "東京都町田市",
    access: "東名・横浜町田ICから20km以内",
    train:
      "小田急多摩線・唐木田駅からタクシー約3分（800円程度）／多摩センター駅から約10分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130011&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tokyosobu: {
    id: "130007",
    name: "東京相武カントリークラブ【アコーディア・ゴルフ】",
    area: "東京都八王子市",
    access: "中央道・八王子ICから15km以内",
    train: "JR横浜線・八王子みなみ野駅／京王線・めじろ台駅",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130007&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tokyosobushort: {
    id: "520096",
    name: "東京相武カントリークラブショートコース【アコーディア・ゴルフ】",
    area: "東京都町田市",
    access: "中央道・八王子ICから15km以内",
    train:
      "JR横浜線・相原駅から徒歩3分のバスターミナルより東京家政学院行き終点下車、徒歩3分",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F520096&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  musashino: {
    id: "130017",
    name: "武蔵野ゴルフクラブ",
    area: "東京都八王子市",
    access: "中央道・八王子ICから5km以内",
    train: "立川駅南口からクラブバス（平日7:00／8:30、土日祝は4便）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130017&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  tokyobirdie: {
    id: "130013",
    name: "東京バーディクラブ",
    area: "東京都青梅市",
    access: "圏央道・青梅ICから10km以内",
    train:
      "JR青梅線・東青梅駅北口からクラブバス（平日7:15／8:20／9:20・所要15分）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F130013&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
  izuoshima: {
    id: "1711",
    name: "伊豆大島リゾートゴルフクラブ",
    area: "東京都大島町",
    train:
      "大島・岡田港からタクシー5分／元町港から15分（東京から高速ジェット船または飛行機）",
    affiliateUrl:
      "https://hb.afl.rakuten.co.jp/hgc/5b61fa0e.afe590d2.5b61fa0f.b021bb1a/?pc=https%3A%2F%2Fbooking.gora.golf.rakuten.co.jp%2Fguide%2Fdisp%2Fc_id%2F1711&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
  },
} as const satisfies Record<string, GolfCourse>;

export type GolfCourseKey = keyof typeof GOLF_COURSES;
