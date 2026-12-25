/** 取得したデータの置き場所。
 *
 *   data/seo/snapshots/<kind>-<終了日>.json   期間ごとの実績＋改善候補（AI が読む）
 *   data/seo/latest.json                      最新スナップショットへの近道
 *   data/seo/index-status.json                インデックス状況の最新（Issue #3）
 *   docs/reports/seo/<終了日>-<kind>.md        人間が読むレポート（Issue #5）
 *
 * JSON は git にコミットする。数百KB程度で、履歴が残ると推移を追える。
 */
import fs from "node:fs";
import path from "node:path";

export const DATA_DIR = "data/seo";
export const REPORT_DIR = "docs/reports/seo";

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return file;
}

export const writeJson = (file, data) => write(file, JSON.stringify(data, null, 2) + "\n");
export const writeText = write;

export function readJson(file) {
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return null;
  }
}

export const snapshotPath = (kind, endDate) =>
  path.join(DATA_DIR, "snapshots", `${kind}-${endDate}.json`);

export const latestPath = path.join(DATA_DIR, "latest.json");
export const indexStatusPath = path.join(DATA_DIR, "index-status.json");

export const reportPath = (kind, endDate) => path.join(REPORT_DIR, `${endDate}-${kind}.md`);

/** 同じ kind の1つ前のスナップショット（前回との比較用）。 */
export function previousSnapshot(kind, endDate) {
  const dir = path.join(DATA_DIR, "snapshots");
  if (!fs.existsSync(dir)) return null;
  const file = fs
    .readdirSync(dir)
    .filter(f => f.startsWith(`${kind}-`) && f.endsWith(".json"))
    .filter(f => f < `${kind}-${endDate}.json`)
    .sort()
    .pop();
  return file ? readJson(path.join(dir, file)) : null;
}
