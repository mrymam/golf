"""楽天GORAの予約カレンダーから、いま出ているプラン名を取る。

使い方:
  python3 gora_plans.py <コースID> [コースID...]

出力はJSON。プラン名と最安価格（税込総額）。

注意:
- カレンダーに**いま出ている分**しか見えない。数週間先までの枠が対象で、
  時期によって増減する。記事にするときは「確認した時点で」と必ず書くこと
- ページは EUC-JP。デコードを間違えると文字化けする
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


def fetch(cid: str) -> str:
    CACHE.mkdir(exist_ok=True)
    f = CACHE / f"cal{cid}.html"
    if f.exists() and f.stat().st_size > 0:
        return f.read_text(encoding="euc_jp", errors="ignore")
    req = urllib.request.Request(
        f"https://search.gora.golf.rakuten.co.jp/cal/disp/c_id/{cid}",
        headers={"User-Agent": UA},
    )
    with urllib.request.urlopen(req, timeout=60) as res:
        raw = res.read()
    body = raw.decode("euc_jp", errors="ignore")
    f.write_bytes(raw)
    time.sleep(1)
    return body


def plans(cid: str) -> dict:
    t = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", fetch(cid))))
    # 「プラン名 5,091 円 総額 6,400 円」の並びを拾う
    found = re.findall(r"([^ ][^円]{4,60}?) ([\d,]+) 円 総額 ([\d,]+) 円", t)
    out = []
    seen = set()
    # カレンダーの日付と空き記号（− ○ △ ×）が先頭にくっつくので落とす
    junk = set("−○△×休-") | set("月火水木金土日")
    for name, price, total in found:
        tokens = name.strip().split(" ")
        while tokens and (tokens[0] in junk or tokens[0].isdigit() or tokens[0] == ""):
            tokens.pop(0)
        name = " ".join(tokens).strip()
        if name and name not in seen:
            seen.add(name)
            out.append({"name": name, "price": price, "total": total})
    return {"id": cid, "plans": out}


# 1.5ラウンド（27ホール）プレーを示す表記
ROUND15 = ["1.5", "27H", "27ホール", "追加ハーフ", "ハーフ追加", "スルー+"]


def main() -> None:
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    print(json.dumps([plans(c) for c in sys.argv[1:]], ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
