/** Search Console と GA4 からデータを集める。
 *
 * 「まだ計測していない」と「計測したが実測ゼロ」は別物なので、
 * 取得できたかどうかを measured として必ず残す（Issue #4）。
 */
import { searchAnalytics, runReport } from "./lib/api.mjs";
import { toPath } from "./lib/posts.mjs";

const sum = (rows, key) => rows.reduce((n, r) => n + (r[key] ?? 0), 0);

function totals(rows) {
  const clicks = sum(rows, "clicks");
  const impressions = sum(rows, "impressions");
  // 平均掲載順位は表示回数で重みづけする（単純平均だと裾の順位に引っぱられる）
  const position = impressions
    ? rows.reduce((n, r) => n + r.position * r.impressions, 0) / impressions
    : 0;
  return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position };
}

async function gscFor(siteUrl, range) {
  const [byQueryRaw, byPageRaw, byPageQueryRaw] = await Promise.all([
    searchAnalytics(siteUrl, { ...range, dimensions: ["query"] }),
    searchAnalytics(siteUrl, { ...range, dimensions: ["page"] }),
    searchAnalytics(siteUrl, { ...range, dimensions: ["page", "query"] }),
  ]);

  const strip = r => ({
    clicks: r.clicks,
    impressions: r.impressions,
    ctr: r.ctr,
    position: r.position,
  });

  const byQuery = byQueryRaw.map(r => ({ query: r.keys[0], ...strip(r) }));
  const byPage = byPageRaw.map(r => ({ path: toPath(r.keys[0]), ...strip(r) }));
  const byPageQuery = byPageQueryRaw.map(r => ({
    path: toPath(r.keys[0]),
    query: r.keys[1],
    ...strip(r),
  }));

  return {
    range,
    measured: byPageRaw.length > 0 || byQueryRaw.length > 0,
    totals: totals(byPageRaw),
    byQuery,
    byPage,
    byPageQuery,
  };
}

async function ga4For(propertyId, range) {
  const dateRanges = [{ startDate: range.startDate, endDate: range.endDate }];

  const [pages, affiliate, site] = await Promise.all([
    runReport(propertyId, {
      dateRanges,
      dimensions: [{ name: "pagePath" }],
      metrics: [
        { name: "screenPageViews" },
        { name: "totalUsers" },
        { name: "userEngagementDuration" },
      ],
      limit: 500,
      orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
    }),
    runReport(propertyId, {
      dateRanges,
      dimensions: [{ name: "pagePath" }],
      metrics: [{ name: "eventCount" }],
      dimensionFilter: {
        filter: { fieldName: "eventName", stringFilter: { value: "affiliate_click" } },
      },
      limit: 500,
    }),
    runReport(propertyId, {
      dateRanges,
      metrics: [{ name: "sessions" }, { name: "totalUsers" }, { name: "screenPageViews" }],
    }),
  ]);

  const affiliateByPath = new Map(affiliate.map(r => [toPath(r.pagePath), r.eventCount]));

  return {
    range,
    measured: pages.length > 0,
    totals: {
      sessions: site[0]?.sessions ?? 0,
      users: site[0]?.totalUsers ?? 0,
      views: site[0]?.screenPageViews ?? 0,
      affiliateClicks: [...affiliateByPath.values()].reduce((a, b) => a + b, 0),
    },
    byPage: pages.map(r => {
      const path = toPath(r.pagePath);
      return {
        path,
        views: r.screenPageViews,
        users: r.totalUsers,
        // 1ユーザーあたりの滞在秒数
        engagementPerUser: r.totalUsers ? Math.round(r.userEngagementDuration / r.totalUsers) : 0,
        affiliateClicks: affiliateByPath.get(path) ?? 0,
      };
    }),
  };
}

export async function collect({ period, siteUrl, propertyId, log = () => {} }) {
  log(`Search Console ${period.current.startDate} 〜 ${period.current.endDate}`);
  const gsc = await gscFor(siteUrl, period.current);

  let gscPrev = null;
  if (period.previous) {
    log(`Search Console（前期間） ${period.previous.startDate} 〜 ${period.previous.endDate}`);
    gscPrev = await gscFor(siteUrl, period.previous);
  }

  let ga4 = { available: false, reason: "GA4_PROPERTY_ID が未設定" };
  let ga4Prev = null;
  if (propertyId) {
    try {
      log(`GA4 プロパティ ${propertyId}`);
      ga4 = { available: true, ...(await ga4For(propertyId, period.current)) };
      if (period.previous) {
        ga4Prev = { available: true, ...(await ga4For(propertyId, period.previous)) };
      }
    } catch (e) {
      ga4 = { available: false, reason: e.message };
    }
  }

  return { gsc, gscPrev, ga4, ga4Prev };
}
