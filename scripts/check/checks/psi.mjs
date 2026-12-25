/** PageSpeed Insights で本番サイトを計測する。ネットワークを使う。
 *
 * APIキーなしでも叩ける（低頻度なら）。計測対象は本番URLなので、
 * デプロイが終わってから実行すること。
 */
export const name = "psi";
export const title = "PageSpeed Insights";
export const needsNetwork = true;

const SITE = "https://golf.mrymam.net";
const TARGETS = ["/", "/posts/", "/posts/tokyo-golf-course/", "/posts/tochigi-golf-driving-range/"];
const STRATEGIES = ["mobile", "desktop"];

// 閾値（これを超えたら warn）
const LIMITS = { performance: 0.8, LCP: 2500, CLS: 0.1, TBT: 200 };

async function measure(url, strategy) {
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", strategy);
  for (const c of ["performance", "seo", "accessibility"]) {
    api.searchParams.append("category", c);
  }
  const res = await fetch(api, { signal: AbortSignal.timeout(120000) });
  if (!res.ok) throw new Error(`PSI ${res.status}`);
  const json = await res.json();
  const lh = json.lighthouseResult;
  const audit = id => lh.audits[id]?.numericValue;
  return {
    performance: lh.categories.performance?.score,
    seo: lh.categories.seo?.score,
    accessibility: lh.categories.accessibility?.score,
    LCP: audit("largest-contentful-paint"),
    CLS: audit("cumulative-layout-shift"),
    TBT: audit("total-blocking-time"),
  };
}

export async function run(report) {
  for (const strategy of STRATEGIES) {
    for (const path of TARGETS) {
      const url = SITE + path;
      let r;
      try {
        r = await measure(url, strategy);
      } catch (e) {
        report.warn(name, `計測できず ${strategy} ${path}`, e.message);
        continue;
      }
      const line =
        `perf ${(r.performance * 100).toFixed(0)} / seo ${(r.seo * 100).toFixed(0)} / ` +
        `a11y ${(r.accessibility * 100).toFixed(0)} / ` +
        `LCP ${(r.LCP / 1000).toFixed(1)}s / CLS ${r.CLS.toFixed(3)} / TBT ${r.TBT.toFixed(0)}ms`;

      const over = [];
      if (r.performance < LIMITS.performance) over.push("performance");
      if (r.LCP > LIMITS.LCP) over.push("LCP");
      if (r.CLS > LIMITS.CLS) over.push("CLS");
      if (r.TBT > LIMITS.TBT) over.push("TBT");

      if (over.length) report.warn(name, `${strategy} ${path} — ${over.join(", ")} が基準外`, line);
      else report.info(name, `${strategy} ${path}`, line);
    }
  }
}
