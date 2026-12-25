import IMAGE_SIZES from "@/data/image-sizes.json";

/** 外部画像の実寸を引く。
 *
 * width / height を出さないとブラウザが高さを確保できず、画像が読み込まれるたびに
 * 本文がずれる（CLS）。画像は全て外部URLで配信は相手任せだが、寸法さえ分かれば
 * 配信を変えずに防げる。
 *
 * 表は scripts/generate/image-sizes.mjs が取得して src/data/image-sizes.json に
 * 保存している。画像を足したら再実行すること。
 */
const sizes: Record<string, number[]> = IMAGE_SIZES;

export function imageSize(src: string | undefined) {
  const found = src ? sizes[src] : undefined;
  return { width: found?.[0], height: found?.[1] };
}
