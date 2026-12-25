#!/usr/bin/env node
/** 記事で使っている外部画像の実寸を取得して src/data/image-sizes.json に保存する。
 *
 *   node scripts/generate/image-sizes.mjs
 *
 * 画像は全て外部URL（楽天GORA・各ゴルフ場の公式サイト）で、配信は相手任せ。
 * width / height を出さないとブラウザが高さを確保できず、読み込むたびに
 * 本文がずれる（CLS）。実寸さえ分かれば配信を変えずに防げるので、
 * 一度だけ取得して結果をコミットしておく。
 *
 * 画像を追加したら再実行すること。ビルド時には走らない（ネットワークに依存させない）。
 */
import fs from "node:fs";
import path from "node:path";

const BLOG_DIR = "src/data/blog";
const OUT = "src/data/image-sizes.json";
const CONCURRENCY = 8;

/** 記事から外部画像のURLを集める */
function collectUrls() {
  const urls = new Set();
  for (const file of fs.readdirSync(BLOG_DIR)) {
    if (!/\.mdx?$/.test(file)) continue;
    const src = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    for (const m of src.matchAll(/(?:src|heroImage):?\s*=?\s*"(https?:\/\/[^"]+)"/g)) {
      urls.add(m[1]);
    }
  }
  return [...urls].sort();
}

/** JPEG / PNG / GIF / WebP のヘッダーから寸法を読む */
function sizeOf(buf) {
  if (buf.length < 24) return null;

  // PNG
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // GIF
  if (buf.subarray(0, 3).toString() === "GIF") {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }
  // WebP (VP8X / VP8 / VP8L のうち VP8X だけ対応)
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") {
    if (buf.subarray(12, 16).toString() === "VP8X") {
      return {
        width: 1 + buf.readUIntLE(24, 3),
        height: 1 + buf.readUIntLE(27, 3),
      };
    }
  }
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = buf[i + 1];
      // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}

async function fetchSize(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; golf.mrymam.net)", Range: "bytes=0-65535" },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok && res.status !== 206) return { error: `HTTP ${res.status}` };
    const buf = Buffer.from(await res.arrayBuffer());
    const size = sizeOf(buf);
    return size ?? { error: "寸法を読み取れない形式" };
  } catch (e) {
    return { error: e.name === "TimeoutError" ? "タイムアウト" : e.message };
  }
}

const urls = collectUrls();
console.log(`外部画像 ${urls.length}件の寸法を取得します`);

const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf-8")) : {};
const sizes = {};
const failed = [];
let done = 0;

async function worker(queue) {
  for (const url of queue) {
    // 取得済みのものは使い回す（画像は差し替わらない前提）
    if (previous[url]) {
      sizes[url] = previous[url];
      done++;
      continue;
    }
    const result = await fetchSize(url);
    done++;
    if (result.error) failed.push(`${result.error}  ${url}`);
    else sizes[url] = [result.width, result.height];
    if (done % 25 === 0) console.log(`  ${done}/${urls.length}`);
  }
}

await Promise.all(
  Array.from({ length: CONCURRENCY }, (_, i) =>
    worker(urls.filter((_, idx) => idx % CONCURRENCY === i))
  )
);

const sorted = Object.fromEntries(Object.keys(sizes).sort().map(k => [k, sizes[k]]));
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");

console.log(`\n取得できた: ${Object.keys(sorted).length}件 -> ${OUT}`);
if (failed.length) {
  console.log(`取得できず: ${failed.length}件（width/height なしで出力される）`);
  for (const f of failed.slice(0, 10)) console.log(`  ${f}`);
}
