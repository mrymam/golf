/** 記事を「どの都県の」「どの切り口か」で整理するための分類。
 *
 * 記事のフロントマターに `prefecture` と `theme` を書くと、
 * 関連記事（同じ県の別の切り口 / 同じ切り口の別の県）が自動で並ぶ。
 * トップページの入口もここの並び順をそのまま使う。
 */

/** 都県ごとの概況。
 *
 * `courses` は楽天GORAに載っているコース数（記事を書くときに数えた母集団）。
 * `lead` と `points` は /area/<pref>/ に出す。トップページの一覧を
 * 複製しただけのページにしないために、ここは実際に調べて分かったことを書く。
 */
export const PREFECTURES = {
  tochigi: {
    label: "栃木",
    full: "栃木県",
    courses: 114,
    lead: "東北道と北関東道が通っていて、都心から1〜2時間。コース数が多く、条件で絞っても候補が残るエリアです。",
    points: [
      "練習場が250ヤード以上あるのは23コース",
      "高低差がフラットに分類されるのは32コース",
      "1.5ラウンドのプランが出ているのは22コース（関東でも多いほう）",
    ],
  },
  ibaraki: {
    label: "茨城",
    full: "茨城県",
    courses: 103,
    lead: "常磐道と圏央道。電車なら常磐線の特急で友部・石岡・水戸まで1時間前後で、特急の到着に合わせてクラブバスを出しているコースがあります。",
    points: [
      "駅からクラブバスが出ているのは34コース",
      "練習場が250ヤード以上・12打席以上あるのは22コース",
    ],
  },
  chiba: {
    label: "千葉",
    full: "千葉県",
    courses: 144,
    lead: "関東で最もコース数が多いエリア。アクアライン経由なら都心から近く、木更津・市原あたりは1時間を切ります。",
    points: [
      "アクアラインを降りてすぐの圏内に44コース",
      "練習場が250ヤード以上あるのは32コース",
      "1.5ラウンドのプランは5コースと少ない",
    ],
  },
  kanagawa: {
    label: "神奈川",
    full: "神奈川県",
    courses: 34,
    lead: "コース数は多くありませんが、小田急1本で行ける駅からクラブバスが出ているコースが揃っています。箱根・湯河原の温泉地にもコースがあります。",
    points: [
      "34コース中19コースが駅からクラブバスを運行",
      "箱根町・湯河原町に8コース",
    ],
  },
  tokyo: {
    label: "東京",
    full: "東京都",
    courses: 9,
    lead: "都内のゴルフ場は9コースだけ。23区内にあるのは荒川の河川敷にある2つのみで、残りは多摩・八王子・青梅と伊豆大島です。",
    points: [
      "23区内は赤羽ゴルフ倶楽部と新東京都民ゴルフ場の2つ",
      "新宿から20分＋徒歩7分で行けるコースがある",
    ],
  },
} as const;

export type PrefectureKey = keyof typeof PREFECTURES;
export const PREFECTURE_KEYS = Object.keys(PREFECTURES) as [
  PrefectureKey,
  ...PrefectureKey[],
];

/** 記事の切り口。
 *
 * **ここに無い角度で書きたくなったら、迷わず足すこと。** 既存の分類に
 * 当てはめようとして記事の中身を曲げるのは本末転倒。検索流入が目的なので、
 * 「カートに冷房がある」「景色がいい」「クラブハウスが綺麗」のような
 * 細かい切り口こそ拾う価値がある。
 *
 * 足し方は3行（label と desc を書くだけ）。記事2本目から
 * /feature/<key>/ のハブページが自動でできる。
 * トップページの入口に出したい場合は PRIMARY_THEMES にも入れる。
 */
export const THEMES = {
  access: {
    label: "車で行きやすい",
    desc: "高速ICから近いコース",
  },
  train: {
    label: "電車で行ける",
    desc: "駅からクラブバスが出ているコース",
  },
  "driving-range": {
    label: "練習場が広い",
    desc: "スタート前にドライバーを振れるコース",
  },
  "short-game": {
    label: "アプローチ・バンカー練習場",
    desc: "寄せとバンカーを打ってから回れるコース",
  },
  flat: {
    label: "高低差が少ない",
    desc: "歩いても疲れにくいコース",
  },
  round15: {
    label: "1日27ホール",
    desc: "1.5ラウンドのプランがあるコース",
  },
  short: {
    label: "距離が短い",
    desc: "飛距離が出なくても楽しめるコース",
  },
  "2samu": {
    label: "2サム割増なし",
    desc: "2人でも追加料金がかからないコース",
  },
  area: {
    label: "エリア特集",
    desc: "その土地ごとのまとまった紹介",
  },
  report: {
    label: "ラウンド記",
    desc: "実際に回った日の記録",
  },
} as const;

export type ThemeKey = keyof typeof THEMES;
export const THEME_KEYS = Object.keys(THEMES) as [ThemeKey, ...ThemeKey[]];

/** 切り口別ハブページ（/feature/<theme>/）を作る最低記事数。
 *  1本しかない切り口でページを作ると、記事1本へのリンクだけの薄いページになる。 */
export const MIN_FEATURE_POSTS = 2;

/** トップページの入口に出す切り口。エリア特集とラウンド記は別枠で扱う */
export const PRIMARY_THEMES = [
  "access",
  "train",
  "driving-range",
  "short-game",
  "flat",
  "round15",
  "short",
  "2samu",
] as const satisfies readonly ThemeKey[];
