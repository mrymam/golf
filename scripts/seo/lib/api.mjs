/** Google の各APIを叩く薄いラッパ。
 *
 * 公式クライアントは入れていない（このリポジトリは外部ライブラリなしで通している）。
 * REST を直接叩くので、認可は Authorization ヘッダと x-goog-user-project だけ。
 *
 * - Search Console    検索パフォーマンス / サイト一覧 / URL検査
 * - GA4 Data API      ページ別の実績と affiliate_click
 * - GA4 Admin API     プロパティIDを引くため（初期設定の補助）
 * - サジェスト         公式APIではない。間隔を空けて少しずつ叩く
 */
import { accessToken, quotaProject } from "./auth.mjs";

const HINTS = {
  SERVICE_DISABLED:
    "そのAPIが Google Cloud プロジェクトで有効になっていません。コンソールで有効化してください",
  PERMISSION_DENIED:
    "認可したアカウントに権限がありません。Search Console / GA4 でそのアカウントが見られるか確認してください",
  RESOURCE_EXHAUSTED: "APIの割り当てを使い切っています。時間をおいてください",
  UNAUTHENTICATED: "トークンが無効です。`pnpm seo:login` で認可し直してください",
};

function explain(status, text, url) {
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return `${status} ${url}\n        ${text.slice(0, 200)}`;
  }
  const err = body.error || {};
  const reason = err.status || err.details?.[0]?.reason || "";
  const hint = HINTS[reason] ? `\n        → ${HINTS[reason]}` : "";
  return `${status} ${err.message || text.slice(0, 200)}${hint}`;
}

async function call(url, body, method = "POST") {
  const headers = {
    Authorization: `Bearer ${accessToken()}`,
    "Content-Type": "application/json",
  };
  const project = quotaProject();
  if (project) headers["x-goog-user-project"] = project;

  const res = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(90000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(explain(res.status, text, url));
  return text ? JSON.parse(text) : {};
}

// ── Search Console ──────────────────────────────────────────────

const SC = "https://searchconsole.googleapis.com";

/** 認可したアカウントで見られるプロパティの一覧。 */
export async function gscSites() {
  const json = await call(`${SC}/webmasters/v3/sites`, undefined, "GET");
  return json.siteEntry ?? [];
}

/** 検索パフォーマンス。25000行ずつページングして全部取る。
 *
 *  dataState は既定の "final"（確定値）。直近2〜3日は確定していないので、
 *  期間の終点は lib/period.mjs で手前にずらしている。 */
export async function searchAnalytics(siteUrl, { startDate, endDate, dimensions, filters }) {
  const url = `${SC}/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const rows = [];
  const rowLimit = 25000;

  for (let startRow = 0; ; startRow += rowLimit) {
    const page = await call(url, {
      startDate,
      endDate,
      dimensions,
      rowLimit,
      startRow,
      type: "web",
      dataState: "final",
      ...(filters ? { dimensionFilterGroups: [{ filters }] } : {}),
    });
    const got = page.rows ?? [];
    rows.push(...got);
    if (got.length < rowLimit) break;
  }

  return rows.map(r => ({
    keys: r.keys ?? [],
    clicks: r.clicks ?? 0,
    impressions: r.impressions ?? 0,
    ctr: r.ctr ?? 0,
    position: r.position ?? 0,
  }));
}

/** URL検査。1URLずつしか聞けない（Issue #3 の自動化用）。
 *
 *  割り当ては 1日2000件・1分600件なので、20ページ程度なら余裕がある。 */
export async function inspectUrl(siteUrl, inspectionUrl) {
  const json = await call(`${SC}/v1/urlInspection/index:inspect`, {
    inspectionUrl,
    siteUrl,
    languageCode: "ja",
  });
  const r = json.inspectionResult ?? {};
  const idx = r.indexStatusResult ?? {};
  return {
    url: inspectionUrl,
    verdict: idx.verdict ?? "UNKNOWN",
    coverageState: idx.coverageState ?? "",
    robotsTxtState: idx.robotsTxtState ?? "",
    indexingState: idx.indexingState ?? "",
    pageFetchState: idx.pageFetchState ?? "",
    lastCrawlTime: idx.lastCrawlTime ?? "",
    googleCanonical: idx.googleCanonical ?? "",
    userCanonical: idx.userCanonical ?? "",
    sitemap: idx.sitemap ?? [],
    referringUrls: idx.referringUrls ?? [],
    mobileUsability: r.mobileUsabilityResult?.verdict ?? "",
    richResults: r.richResultsResult?.verdict ?? "",
    inspectionLink: r.inspectionResultLink ?? "",
  };
}

// ── GA4 ─────────────────────────────────────────────────────────

/** アカウントとプロパティの一覧（プロパティIDを調べるため）。 */
export async function ga4Properties() {
  const json = await call(
    "https://analyticsadmin.googleapis.com/v1beta/accountSummaries",
    undefined,
    "GET"
  );
  return (json.accountSummaries ?? []).flatMap(a =>
    (a.propertySummaries ?? []).map(p => ({
      account: a.displayName,
      property: p.displayName,
      // "properties/123456789" から数値だけ取る
      id: String(p.property || "").split("/").pop(),
    }))
  );
}

export async function runReport(propertyId, body) {
  const json = await call(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    body
  );
  const dims = (json.dimensionHeaders ?? []).map(h => h.name);
  const mets = (json.metricHeaders ?? []).map(h => h.name);
  return (json.rows ?? []).map(row => {
    const out = {};
    dims.forEach((name, i) => (out[name] = row.dimensionValues?.[i]?.value ?? ""));
    mets.forEach((name, i) => (out[name] = Number(row.metricValues?.[i]?.value ?? 0)));
    return out;
  });
}

// ── サジェスト ───────────────────────────────────────────────────

/** Google のサジェスト。公式APIではないので、呼び出し間隔を空けて少量だけ。 */
export async function suggest(query) {
  const url =
    "https://suggestqueries.google.com/complete/search" +
    `?client=firefox&hl=ja&gl=jp&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; mrymam-golf-seo/1.0)" },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`サジェスト ${res.status}`);
  const json = JSON.parse(await res.text());
  return Array.isArray(json?.[1]) ? json[1] : [];
}

export const sleep = ms => new Promise(r => setTimeout(r, ms));
