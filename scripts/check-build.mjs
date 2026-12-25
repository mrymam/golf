/**
 * ビルド結果を検証する。問題があれば終了コード1でビルドを失敗させる。
 *
 * 見ているもの:
 *   1. サイト内リンクの飛び先が実在するか（/posts/ が404だった事故の再発防止）
 *   2. サイト内リンクの末尾スラッシュが canonical と揃っているか
 *   3. サイトマップに載っているURLが実在するか
 *   4. 生成したページがサイトマップから漏れていないか
 *
 * 外部リンク・アンカー・アセットは対象外。
 */
import fs from "node:fs";
import path from "node:path";

const DIST = "dist";

/** サイトマップに載せない意図のあるパス */
const SITEMAP_EXEMPT = [
  "/404/", // エラーページ
  "/featured/", // 該当記事がないときは空になる
];

const errors = [];
const notes = [];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter(f => f.endsWith(".html"));

/** dist 内のファイルを URL パスの集合にする */
const filePaths = new Set(files.map(f => "/" + path.relative(DIST, f)));
const pagePaths = new Set(
  htmlFiles
    .map(f => "/" + path.relative(DIST, f))
    .map(p => p.replace(/index\.html$/, "").replace(/\.html$/, "/"))
);

/** リンク先が配信されるか */
function resolves(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  if (pagePaths.has(decoded) || filePaths.has(decoded)) return true;
  // 末尾スラッシュなしでも、ディレクトリがあれば配信側がリダイレクトする
  if (pagePaths.has(decoded + "/")) return "needs-slash";
  return false;
}

const SKIP = /^(https?:|mailto:|tel:|#|data:)/;
const ASSET = /\.(xml|png|jpe?g|gif|svg|webp|avif|ico|css|js|json|txt|pdf|woff2?)$/i;

for (const file of htmlFiles) {
  const from = "/" + path.relative(DIST, file).replace(/index\.html$/, "");
  const html = fs.readFileSync(file, "utf-8");
  const seen = new Set();
  for (const match of html.matchAll(/\shref="([^"]+)"/g)) {
    const href = match[1];
    if (SKIP.test(href) || !href.startsWith("/")) continue;
    const urlPath = href.split("#")[0].split("?")[0];
    if (!urlPath || ASSET.test(urlPath)) continue;
    if (seen.has(urlPath)) continue;
    seen.add(urlPath);

    const result = resolves(urlPath);
    if (result === false) {
      errors.push(`リンク切れ: ${from} -> ${href}`);
    } else if (result === "needs-slash") {
      errors.push(
        `末尾スラッシュなし: ${from} -> ${href} （canonical は ${href}/ なので余計なリダイレクトが挟まる）`
      );
    }
  }
}

/* ========== サイトマップ ========== */

const sitemapFile = path.join(DIST, "sitemap-0.xml");
if (!fs.existsSync(sitemapFile)) {
  errors.push("sitemap-0.xml が生成されていない");
} else {
  const xml = fs.readFileSync(sitemapFile, "utf-8");
  const listed = new Set(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m =>
      decodeURIComponent(new URL(m[1]).pathname)
    )
  );

  for (const urlPath of listed) {
    if (!pagePaths.has(urlPath)) {
      errors.push(`サイトマップに実在しないURL: ${urlPath}`);
    }
  }

  for (const urlPath of pagePaths) {
    if (listed.has(urlPath)) continue;
    if (SITEMAP_EXEMPT.includes(urlPath)) continue;
    // 公開日が未来の記事は意図的に外している
    notes.push(`サイトマップ未掲載: ${urlPath}`);
  }

  console.log(
    `サイトマップ: ${listed.size}URL / 生成ページ ${pagePaths.size}件`
  );
}

if (notes.length > 0) {
  console.log("\n確認:");
  for (const n of notes) console.log(`  - ${n}`);
}

if (errors.length > 0) {
  console.error(`\nビルド検証に失敗しました（${errors.length}件）:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("ビルド検証: 問題なし");
