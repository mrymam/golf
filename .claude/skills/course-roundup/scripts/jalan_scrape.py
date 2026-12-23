"""じゃらんゴルフから、GORAにない設備情報と項目別評価を取る。

使い方:
  python3 jalan_scrape.py <gc番号> [gc番号...]      # 例: gc00599 なら 00599

gc番号は「コース名 golf-jalan」でウェブ検索して調べる（GORAのコースIDとは別体系）。

取れるもの:
  設備   練習場 / レストラン / 風呂・温泉 / 宿泊施設 / コンペルーム / レンタルクラブ
  基本   開場年月日 / ラウンドスタイル / カート
  評価   総合・コスパ・コースの広さ・設備・コースメンテ・接客・食事・戦略性（件数つき）
  構成比 プレー目的 / プレイヤータイプ / 女性比率

評価は「実際にプレーした人の投稿の平均」。記事では出典と件数と時点を必ず添えること。
口コミの本文は転載しない。数値だけ使う。
"""

import html
import json
import pathlib
import re
import sys
import time
import urllib.request

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)
CACHE = pathlib.Path(".jalan_cache")
SCORES = [
    "総合評価",
    "コスパ",
    "コースの広さ",
    "設備",
    "コースメンテ",
    "接客",
    "食事",
    "戦略性",
]


def fetch(url: str, key: str) -> str:
    CACHE.mkdir(exist_ok=True)
    f = CACHE / f"{key}.html"
    if f.exists() and f.stat().st_size > 0:
        return f.read_text(errors="ignore")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as res:
        body = res.read().decode("utf-8", errors="ignore")
    f.write_text(body)
    time.sleep(1)
    return body


def to_text(s: str) -> str:
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)))


def detail(gc: str) -> dict:
    info = to_text(fetch(f"https://golf-jalan.net/gc{gc}/info/", f"i{gc}"))
    review = to_text(fetch(f"https://golf-jalan.net/gc{gc}/review/", f"r{gc}"))

    def pick(text: str, pattern: str, group: int = 1) -> str | None:
        m = re.search(pattern, text)
        return m.group(group).strip() if m else None

    scores = {}
    block = pick(review, r"項目別評価 (.{0,200}?)※")
    if block:
        for label in SCORES:
            m = re.search(re.escape(label) + r" ([\d.]+)", block)
            scores[label] = m.group(1) if m else None

    return {
        "gc": gc,
        "name": pick(info, r"^\s*(.+?)\s*(?:の詳細|｜|\|)"),
        "opened": pick(info, r"開場年月日 (\S+)"),
        "round_style": pick(info, r"ラウンドスタイル (\S+)"),
        "cart": pick(info, r"カート (\S+ \S+?) キャンセル"),
        "facilities": {
            k: pick(info, re.escape(k) + r" (あり|なし)")
            for k in ["練習場", "レストラン", "風呂・温泉", "宿泊施設"]
        },
        "compe_room": pick(info, r"コンペルーム (.{0,40}?) その他付帯施設"),
        "rental_club": pick(info, r"レンタルクラブ (あり|なし)"),
        "reviews": pick(review, r"全 ([\d,]+) 件"),
        "scores": scores,
        "purpose": pick(review, r"プレー目的 (.{0,80}?) プレイヤータイプ"),
        "player_type": pick(review, r"プレイヤータイプ (.{0,80}?) 項目別評価"),
    }


def main() -> None:
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    print(
        json.dumps(
            [detail(gc) for gc in sys.argv[1:]], ensure_ascii=False, indent=1
        )
    )


if __name__ == "__main__":
    main()
