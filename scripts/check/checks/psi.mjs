/** PageSpeed Insights で本番サイトを計測する。ネットワークを使う。
 *
 * 計測対象は本番URLなので、デプロイが終わってから実行すること。
 *
 * APIキーは .env の PAGESPEED_API_KEY から読む（CI では環境変数が優先）。
 * 無くても叩けるが、発信元IPの共有枠を使うため 429 で止まりやすい。
 * 取り方は .env.example を見ること。
 */
import { loadEnv } from "../lib/env.mjs";
export const name = "psi";
export const title = "PageSpeed Insights";
export const needsNetwork = true;

const SITE = "https://golf.mrymam.net";
const TARGETS = ["/", "/posts/", "/posts/tokyo-golf-course/", "/posts/tochigi-golf-driving-range/"];
const STRATEGIES = ["mobile", "desktop"];

// 閾値（これを超えたら warn）
const LIMITS = { performance: 0.8, LCP: 2500, CLS: 0.1, TBT: 200 };

async function measure(url, strategy, apiKey) {
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", strategy);
  for (const c of ["performance", "seo", "accessibility"]) {
    api.searchParams.append("category", c);
  }
  if (apiKey) api.searchParams.set("key", apiKey);

  const res = await fetch(api, { signal: AbortSignal.timeout(120000) });
  if (res.status === 429) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      `クォータ超過（429）。${apiKey ? "キーの上限に達している" : "APIキーを設定すると自分の枠で回せる。取り方は .env.example を参照"}` +
        (body.error?.message ? `\n        ${body.error.message.slice(0, 110)}` : "")
    );
  }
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
  loadEnv();
  const apiKey = process.env.PAGESPEED_API_KEY || "";
  report.info(
    name,
    apiKey ? "APIキーあり（自分のクォータで計測）" : "APIキーなし（共有クォータ。429 で止まりやすい）"
  );

  for (const strategy of STRATEGIES) {
    for (const path of TARGETS) {
      const url = SITE + path;
      let r;
      try {
        r = await measure(url, strategy, apiKey);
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
