#!/usr/bin/env node
/** サイトのチェックツール群。
 *
 *   pnpm check            静的検査すべて（ネットワーク不要・1秒未満）
 *   pnpm check:net        外部リンクの死活
 *   pnpm check:speed      PageSpeed Insights
 *   pnpm check --only=meta,images
 *   pnpm check --json
 *   pnpm check --warn-only   error でも終了コード0
 *
 * `pnpm build` の最後で `pnpm check` が走るので、
 * error があるとデプロイされない。
 *
 * ここは検査専用。生成は scripts/generate/ の担当。
 */
import { createReport, print } from "./lib/report.mjs";

import * as links from "./checks/links.mjs";
import * as meta from "./checks/meta.mjs";
import * as images from "./checks/images.mjs";
import * as structuredData from "./checks/structured-data.mjs";
import * as affiliate from "./checks/affiliate.mjs";
import * as content from "./checks/content.mjs";
import * as weight from "./checks/weight.mjs";
import * as external from "./checks/external.mjs";
import * as psi from "./checks/psi.mjs";

const ALL = [links, meta, images, structuredData, affiliate, content, weight, external, psi];

const args = process.argv.slice(2);
const flag = n => args.includes(`--${n}`);
const value = n => args.find(a => a.startsWith(`--${n}=`))?.split("=")[1];

const only = value("only")?.split(",");
let checks = only
  ? ALL.filter(c => only.includes(c.name))
  : ALL.filter(c => !c.needsNetwork);

if (only && checks.length === 0) {
  console.error(`そんなチェックはありません: ${only.join(",")}`);
  console.error(`使えるのは: ${ALL.map(c => c.name).join(", ")}`);
  process.exit(2);
}

const report = createReport();
const started = Date.now();

for (const check of checks) {
  try {
    await check.run(report);
  } catch (e) {
    report.error(check.name, `チェック自体が失敗しました: ${e.message}`);
  }
}

const errors = print(report.items, checks, {
  json: flag("json"),
  elapsed: Date.now() - started,
});

process.exit(errors > 0 && !flag("warn-only") ? 1 : 0);
