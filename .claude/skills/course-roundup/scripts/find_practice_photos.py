"""ゴルフ場の公式サイトから、練習場・アプローチ・バンカー練習場の写真を探す。

使い方:
  python3 find_practice_photos.py https://www.karasuyamajo.com/

トップページと、施設紹介にありがちなパスを順に見て、
画像の alt / data-caption / 前後のテキストに練習まわりの語が入っているものを出す。

見つからないことのほうが多い。JavaScriptで描画するサイトは静的取得では拾えない。
見つからなければ「なかった」で終わらせること。コースの写真に
「バンカー練習場」とキャプションを付けるような代用は絶対にしない。
"""

import html
import re
import sys
import time
import urllib.parse
import urllib.request

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)
PATHS = [
    "",
    "facility.html",
    "facility",
    "facilities",
    "facilities/",
    "shisetsu.html",
    "practice.html",
    "practice",
    "renshujo.html",
    "guide/facility.html",
    "course/facility.html",
]
KEYWORDS = ["練習", "レンジ", "バンカー", "アプローチ", "range", "Range", "practice"]


def get(url: str) -> str | None:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as res:
            raw = res.read()
    except Exception:
        return None
    for enc in ("utf-8", "cp932", "euc_jp"):
        try:
            s = raw.decode(enc)
            if "<" in s:
                return s
        except Exception:
            continue
    return None


def scan(base: str) -> None:
    seen_img = set()
    for path in PATHS:
        url = urllib.parse.urljoin(base, path)
        s = get(url)
        time.sleep(1)
        if not s:
            continue
        hits = 0
        for m in re.finditer(r"<img[^>]+>", s):
            tag = m.group(0)
            src = re.search(r'src="([^"]+)"', tag)
            if not src:
                continue
            alt = re.search(r'alt="([^"]*)"', tag)
            alt = alt.group(1) if alt else ""
            ctx = re.sub(r"<[^>]+>", " ", s[max(0, m.start() - 250) : m.end() + 250])
            ctx = re.sub(r"\s+", " ", html.unescape(ctx))
            blob = alt + " " + ctx + " " + src.group(1)
            if not any(k in blob for k in KEYWORDS):
                continue
            full = urllib.parse.urljoin(url, src.group(1))
            if full in seen_img:
                continue
            seen_img.add(full)
            hits += 1
            print(f"{full}\n    alt: {alt}\n    文脈: {ctx[:120]}")
        if hits:
            print(f"  ↑ {url} で {hits} 件\n")
    if not seen_img:
        print("見つからず")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    scan(sys.argv[1])
