/** 集計期間の算出。
 *
 * Search Console の確定値は2〜3日遅れて入るので、終点を今日にすると
 * 直近が必ず少なく見えて前期間比が歪む。既定で3日前を終点にする。
 */
const DAY = 24 * 60 * 60 * 1000;
const LAG_DAYS = 3;

const ymd = d => new Date(d).toISOString().slice(0, 10);
const shift = (base, days) => ymd(new Date(base).getTime() + days * DAY);

export const SPAN = { weekly: 7, monthly: 28 };

/** kind は "weekly" | "monthly" | "all"。
 *
 *  weekly/monthly は「直近N日」と「その前のN日」を返す（Issue #5 の比較）。
 *  all は計測開始からの累計で、比較期間を持たない（Issue #4 の基準値）。 */
export function period(kind = "monthly", { endDate, startDate } = {}) {
  const end = endDate || shift(Date.now(), -LAG_DAYS);

  if (kind === "all") {
    // Search Console が保持しているのは16か月ぶん
    const start = startDate || shift(end, -480);
    return { kind, span: null, current: { startDate: start, endDate: end }, previous: null };
  }

  const span = SPAN[kind];
  if (!span) throw new Error(`期間の指定が不正です: ${kind}`);

  return {
    kind,
    span,
    current: { startDate: shift(end, -(span - 1)), endDate: end },
    previous: { startDate: shift(end, -(span * 2 - 1)), endDate: shift(end, -span) },
  };
}

export const label = p =>
  p.previous
    ? `${p.current.startDate} 〜 ${p.current.endDate}（前期間 ${p.previous.startDate} 〜 ${p.previous.endDate}）`
    : `${p.current.startDate} 〜 ${p.current.endDate}`;
