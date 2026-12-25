export const SITE = {
  website: "https://golf.mrymam.net/",
  author: "Tsukasa Maruyama",
  profile: "", // 構造化データの著者URL。空なら出力しない
  desc: "栃木・茨城・千葉・神奈川・東京のゴルフ場を、アクセス・練習場・高低差などの条件で比べて紹介しています。",
  title: "mrymam golf",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: false, // trueにすると切り替えボタンが表示される
  postPerIndex: 4,
  postPerPage: 50, // タグ一覧を1ページに収めて、中身の薄い2ページ目以降を作らない
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "https://github.com/mrymam/golf/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr",
  lang: "ja",
  timezone: "Asia/Tokyo",
  // Google Analytics の測定ID。空にすると読み込まない。
  // blog リポジトリとは別のプロパティを使うこと（同じIDだとデータが混ざる）
  googleAnalyticsId: "G-2JTLQWJ831",
} as const;
