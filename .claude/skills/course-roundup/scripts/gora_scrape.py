"""楽天GORAの公開ページからコース情報を集める。

使い方:
  python3 gora_scrape.py list <都道府県ローマ字>        # 例: tochigi
  python3 gora_scrape.py detail <コースID> [コースID...]

出力はJSON。detail は取得したHTMLを ./.gora_cache/ に残すので、
同じIDを再実行してもリクエストは飛ばない。

標準ライブラリのみで動く。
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
CACHE = pathlib.Path(".gora_cache")


def fetch(url: str, cache_key: str | None = None) -> str:
    if cache_key:
        CACHE.mkdir(exist_ok=True)
        f = CACHE / f"{cache_key}.html"
        if f.exists() and f.stat().st_size > 0:
            return f.read_text(errors="ignore")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as res:
        body = res.read().decode("utf-8", errors="ignore")
    if cache_key:
        (CACHE / f"{cache_key}.html").write_text(body)
    time.sleep(1)  # 連続アクセスを避ける
    return body


def list_courses(pref: str) -> dict[str, str]:
    """エリアページからコースIDと名前を取る。レッスン等も混ざるので目視で選ぶこと。"""
    s = fetch(f"https://gora.golf.rakuten.co.jp/doc/area/{pref}/", f"area-{pref}")
    out: dict[str, str] = {}
    for cid, name in re.findall(r"/c_id/(\d+)[^>]*>([^<]{3,60})</a>", s):
        name = html.unescape(name).strip()
        if name and not name.isdigit() and cid not in out:
            out[cid] = name
    return out


def to_text(s: str) -> str:
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)))


def _one(text: str, pattern: str, group: int = 1) -> str | None:
    m = re.search(pattern, text)
    return m.group(group).strip() if m else None


def detail(cid: str) -> dict[str, str | None]:
    s = fetch(
        f"https://booking.gora.golf.rakuten.co.jp/guide/disp/c_id/{cid}", f"c{cid}"
    )
    t = to_text(s)
    # アクセス詳細（電車・クラブバス）は別ページにある
    a = to_text(
        fetch(
            f"https://booking.gora.golf.rakuten.co.jp/guide/map/c_id/{cid}",
            f"m{cid}",
        )
    )

    def one(pattern: str, group: int = 1) -> str | None:
        m = re.search(pattern, t)
        return m.group(group).strip() if m else None

    fac = _one(t, r"設備・サービス (.{0,400}?) (?:もっと見る|ゴルフ場の週間天気)") or ""
    fac = fac.replace("ゴルフ場周辺の練習場を探す", "").strip()

    course = re.search(
        r"ホール数 (\d+ホール) 距離 ([\d,]+Y) パー (\d+) 種別 (\S+) "
        r"グリーン数 (\S+) グリーン (\S+) コース高低差 (\S+)",
        t,
    )
    return {
        "id": cid,
        "name": one(r"^\s*(.+?)\s*\|【楽天GORA】"),
        "pref": one(r"基本情報 住所 〒[\d-]+ (\S+?) (\S+?) アクセス詳細", 1),
        "address": one(r"基本情報 住所 〒[\d-]+ (\S+?) (\S+?) アクセス詳細", 2),
        "access": one(r"(\S+(?:自動車道|有料道路|道路)・\S+ \S*以内)"),
        "holes": course.group(1) if course else None,
        "yards": course.group(2) if course else None,
        "par": course.group(3) if course else None,
        "kind": course.group(4) if course else None,
        "greens": course.group(5) if course else None,
        "grass": course.group(6) if course else None,
        "updown": course.group(7) if course else None,
        "designer": one(r"設計者 (.+?) (?:ドラコン推奨|もっと見る|コースレート)"),
        "range": one(r"練習場 (\d+Y \d+打席)"),
        # 設備・サービス欄。アプローチ練習場・バンカー練習場・カートの装備などが並ぶ。
        # ページ全体を検索するとナビの文言を拾うので、必ずこの欄の中だけを見る
        "facilities": fac,
        "approach_range": "アプローチ練習場" in fac,
        "bunker_range": "バンカー練習場" in fac,
        "cart_nav": "GPSナビ付" in fac,
        "cart_fairway": "カート乗入可" in fac,
        "compe_room": _one(fac, r"コンペルーム (.{0,30}?) (?:宅配便|クラブバス|レンタル|$)"),
        "course_rate": one(r"コースレーティング ヤード .{0,20}?バック ([\d.]{3,4}) [\d,]{3,6}"),
        "rating": one(r"5つ星評価中、[\d.]+の評価 ([\d.]+) [\d,]+件"),
        "reviews": one(r"5つ星評価中、[\d.]+の評価 [\d.]+ ([\d,]+)件"),
        "train": _one(a, r"電車 (.{0,200}?) (?:クラブバス|もっと見る|Google Mapで確認する)"),
        "club_bus": _one(
            a, r"クラブバス (.{0,200}?) (?:もっと見る|Google Mapで確認する|ゴルフ場の週間天気)"
        ),
        "image": f"https://image.gora.golf.rakuten.co.jp/img/golf/{cid}/img/c0/001.jpg",
    }


def main() -> None:
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    cmd = sys.argv[1]
    if cmd == "list":
        print(json.dumps(list_courses(sys.argv[2]), ensure_ascii=False, indent=1))
    elif cmd == "detail":
        print(
            json.dumps(
                [detail(cid) for cid in sys.argv[2:]], ensure_ascii=False, indent=1
            )
        )
    else:
        print(__doc__)
        sys.exit(1)


if __name__ == "__main__":
    main()
