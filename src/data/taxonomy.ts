/** 記事を「どの都県の」「どの切り口か」で整理するための分類。
 *
 * 記事のフロントマターに `prefecture` と `theme` を書くと、
 * 関連記事（同じ県の別の切り口 / 同じ切り口の別の県）が自動で並ぶ。
 * トップページの入口もここの並び順をそのまま使う。
 */

export const PREFECTURES = {
  tochigi: { label: "栃木", full: "栃木県" },
  ibaraki: { label: "茨城", full: "茨城県" },
  chiba: { label: "千葉", full: "千葉県" },
  kanagawa: { label: "神奈川", full: "神奈川県" },
  tokyo: { label: "東京", full: "東京都" },
} as const;

export type PrefectureKey = keyof typeof PREFECTURES;
export const PREFECTURE_KEYS = Object.keys(PREFECTURES) as [
  PrefectureKey,
  ...PrefectureKey[],
];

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
