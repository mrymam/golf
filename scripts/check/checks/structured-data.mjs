import { loadPages, isPost, decode } from "../lib/dist.mjs";

export const name = "structured-data";
export const title = "構造化データ";

function extract(html) {
  return [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map(
    m => m[1]
  );
}

export function run(report) {
  const pages = loadPages().filter(p => p.url !== "/404.html");
  const unparsable = [];
  const undef = [];
  const missingField = [];
  const crumbMismatch = [];
  const strayPosting = [];
  let withBreadcrumb = 0;

  for (const { url, html } of pages) {
    for (const raw of extract(html)) {
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        unparsable.push(url);
        continue;
      }
      if (/"(undefined|null|NaN)"/.test(raw)) undef.push(url);

      const graph = data["@graph"] ?? [data];
      const posting = graph.find(g => g["@type"] === "BlogPosting");
      if (posting) {
        if (!isPost(url)) strayPosting.push(url);
        for (const field of ["headline", "datePublished", "image", "author"]) {
          if (!posting[field]) missingField.push(`${url} BlogPosting.${field} なし`);
        }
      }

      const crumb = graph.find(g => g["@type"] === "BreadcrumbList");
      if (crumb) {
        withBreadcrumb++;
        // 画面に出ているパンくずと突き合わせる
        const nav = html.match(/<nav[^>]*aria-label="breadcrumb"[\s\S]*?<\/nav>/);
        if (nav) {
          const shown = [...nav[0].matchAll(/<(?:a|span)[^>]*>([^<]+)<\/(?:a|span)>/g)]
            .map(m => decode(m[1]).trim())
            .filter(t => t && t !== "»");
          const listed = crumb.itemListElement.map(i => i.name);
          if (shown.join("|") !== listed.join("|")) {
            crumbMismatch.push(`${url}\n        表示: ${shown.join(" > ")}\n        JSON: ${listed.join(" > ")}`);
          }
        }
      }
    }
  }

  if (unparsable.length) report.error(name, `JSON-LD が壊れている ${unparsable.length}件`, unparsable);
  if (undef.length) report.error(name, `"undefined" などが混入 ${undef.length}件`, undef);
  if (missingField.length) {
    report.error(name, `BlogPosting の必須プロパティ欠落 ${missingField.length}件`, missingField);
  }
  if (crumbMismatch.length) {
    report.error(name, `パンくずの表示と BreadcrumbList が不一致 ${crumbMismatch.length}件`, crumbMismatch);
  }
  if (strayPosting.length) {
    report.warn(name, `記事以外に BlogPosting が出ている ${strayPosting.length}件`, strayPosting);
  }
  report.info(name, `BreadcrumbList ${withBreadcrumb}ページ / 検査 ${pages.length}ページ`);
}
