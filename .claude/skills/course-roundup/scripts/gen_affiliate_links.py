"""楽天GORAのアフィリエイトリンクを、既存リンクをひな形にしてコースIDぶん作る。

使い方:
  python3 gen_affiliate_links.py <コースID> [コースID...]

src/data/courses.ts に登録済みの hybrid_url 形式のリンクをひな形として読み、
パスと ut はそのままに pc= のコースIDだけ差し替える。

注意: 楽天アフィリエイトガイドラインは「生成されたHTMLソースの中でリンク先URLを
変更すること」を禁止している。この方法を使うかはユーザーの判断。迷ったら聞くこと。
詳細は .claude/skills/golf-course/SKILL.md を参照。
"""

import pathlib
import re
import sys
import urllib.parse

COURSES_TS = pathlib.Path("src/data/courses.ts")
DEST = "https://booking.gora.golf.rakuten.co.jp/guide/disp/c_id/{cid}"


def template() -> tuple[str, str]:
    """登録済みリンクから (パス, ut) を取り出す。"""
    if not COURSES_TS.exists():
        sys.exit(f"{COURSES_TS} が見つかりません。リポジトリのルートで実行してください")
    s = COURSES_TS.read_text()
    m = re.search(
        r'"(https://hb\.afl\.rakuten\.co\.jp/hgc/[0-9a-f.]+/)\?pc=[^"&]*'
        r'&link_type=hybrid_url&ut=([^"]+)"',
        s,
    )
    if not m:
        sys.exit(
            "hybrid_url 形式のリンクが courses.ts にありません。"
            "まず1本だけ楽天アフィリエイトの「URLリンク」で発行してもらってください"
        )
    return m.group(1), m.group(2)


def main() -> None:
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    base, ut = template()
    for cid in sys.argv[1:]:
        pc = urllib.parse.quote(DEST.format(cid=cid), safe="")
        print(cid)
        print(f"{base}?pc={pc}&link_type=hybrid_url&ut={ut}")


if __name__ == "__main__":
    main()
