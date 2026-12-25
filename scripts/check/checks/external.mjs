/** 記事から出ている外部リンクが生きているか見る。ネットワークを使う。
 *
 * アフィリエイトリンクは叩かない。クリックの偽装になりうるため。
 */
import { loadPages } from "../lib/dist.mjs";

export const name = "external";
export const title = "外部リンクの死活";
export const needsNetwork = true;

const SKIP_HOST =
  /(afl\.rakuten\.co\.jp|maps\.google\.com|google\.com\/maps|x\.com|facebook\.com|pinterest\.com|t\.me|wa\.me|mailto)/;
const CONCURRENCY = 6;

async function head(url) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 15000);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: ac.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; golf.mrymam.net link check)" },
    });
    // HEAD を受け付けないサイトがあるので GET で確かめ直す
    if (res.status === 405 || res.status === 403) {
      res = await fetch(url, { method: "GET", redirect: "follow", signal: ac.signal });
    }
    return { status: res.status, finalUrl: res.url };
  } catch (e) {
    return { status: 0, error: e.name === "AbortError" ? "タイムアウト" : e.message };
  } finally {
    clearTimeout(timer);
  }
}

export async function run(report) {
  const targets = new Map();
  for (const { url, html } of loadPages()) {
    for (const m of html.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"/g)) {
      const href = m[1];
      if (SKIP_HOST.test(href)) continue;
      if (!targets.has(href)) targets.set(href, url);
    }
    for (const m of html.matchAll(/<img\b[^>]*src="(https?:\/\/[^"]+)"/g)) {
      if (SKIP_HOST.test(m[1])) continue;
      if (!targets.has(m[1])) targets.set(m[1], url);
    }
  }

  const list = [...targets];
  const dead = [];
  const redirected = [];
  let done = 0;

  async function worker(queue) {
    for (const [href, from] of queue) {
      const r = await head(href);
      done++;
      if (r.status === 0) dead.push(`${r.error} ${href}\n        （${from}）`);
      else if (r.status >= 400) dead.push(`${r.status} ${href}\n        （${from}）`);
      else if (r.finalUrl && r.finalUrl !== href) redirected.push(`${href}\n        -> ${r.finalUrl}`);
    }
  }

  const chunks = Array.from({ length: CONCURRENCY }, (_, i) =>
    list.filter((_, idx) => idx % CONCURRENCY === i)
  );
  await Promise.all(chunks.map(worker));

  if (dead.length) report.error(name, `到達できない外部URL ${dead.length}件`, dead);
  if (redirected.length) report.warn(name, `リダイレクトされる ${redirected.length}件`, redirected);
  report.info(name, `外部URL ${done}件を確認（アフィリエイトリンクは対象外）`);
}
