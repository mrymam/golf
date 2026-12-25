/** 都県と切り口の日本語ラベルを src/data/taxonomy.ts から読む。
 *
 * ここで定義を持たない。taxonomy.ts が唯一の出どころで、
 * 切り口を足したときに書き換え忘れが起きないようにしている
 * （.mjs から .ts は import できないので、正規表現で読むだけ）。
 */
import fs from "node:fs";

const FILE = "src/data/taxonomy.ts";

function labelsIn(src, exportName) {
  const start = src.indexOf(`export const ${exportName} =`);
  if (start < 0) return {};
  const end = src.indexOf("\n} as const", start);
  const block = src.slice(start, end < 0 ? undefined : end);

  const out = {};
  const entry = /^ {2}"?([a-zA-Z0-9-]+)"?:\s*\{([\s\S]*?)^ {2}\},/gm;
  for (const m of block.matchAll(entry)) {
    const label = m[2].match(/label:\s*"([^"]*)"/)?.[1];
    if (label) out[m[1]] = label;
  }
  return out;
}

const src = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf-8") : "";

export const PREFECTURE_LABELS = labelsIn(src, "PREFECTURES");
export const THEME_LABELS = labelsIn(src, "THEMES");
