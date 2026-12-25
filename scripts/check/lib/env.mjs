import fs from "node:fs";

/** .env を読み込む。
 *
 * dotenv は入れていないので自前。すでに環境変数が設定されていれば
 * そちらを優先する（CI では GitHub Secrets から渡ってくるため）。
 */
export function loadEnv(file = ".env") {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
    if (/^\s*(#|$)/.test(line)) continue;
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    const [, key, raw] = m;
    if (key in process.env) continue;
    process.env[key] = raw.trim().replace(/^["']|["']$/g, "");
  }
}
