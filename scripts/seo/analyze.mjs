/** 集めた数字から「次に何をするか」を出す。
 *
 * 判定のルールは Issue #5 の「見かたの目安」をそのまま実装したもの。
 *
 *   表示回数がほぼない       → 登録状況と公開からの日数を見る  … no-impressions
 *   表示はされるがクリック少 → 検索語・順位・タイトルを見る    … title
 *   読まれるが予約先へ行かない → 情報とボタン位置を見る         … cv
 *   同じ検索語で複数記事     → 役割を分けるか統合する          … cannibal
 *
 * これに「あと一歩で上位のクエリ（リライト）」と「記事が無いのに
 * 流入しているクエリ（新規）」を足している。
 *
 * 出力は人間が読むレポートと、AI が読んで記事を直すための JSON の両方に使う。
 */
import { isPostPath, pathKind } from "./lib/posts.mjs";

/** 掲載順位ごとの、だいたいの期待CTR。これを大きく下回る＝タイトルで損している。 */
function expectedCtr(p) {
  const table = [
    [1, 0.28], [2, 0.16], [3, 0.11], [4, 0.08], [5, 0.06],
    [6, 0.05], [7, 0.04], [8, 0.033], [9, 0.028], [10, 0.024],
    [15, 0.015], [20, 0.01], [30, 0.006],
  ];
  for (const [pos, ctr] of table) if (p <= pos) return ctr;
  return 0.003;
}

const PRIORITY_ORDER = { P1: 0, P2: 1, P3: 2 };

export function analyze({ data, posts, indexStatus, period }) {
  const { gsc, gscPrev, ga4, ga4Prev } = data;
  const byPath = new Map(posts.map(p => [p.path, p]));

  // 期間の長さに合わせてしきい値を伸縮させる（週次は28日の1/4）
  const scale = (period.span ?? 28) / 28;
  const min = n => Math.max(3, Math.round(n * scale));

  const gscPage = new Map(gsc.byPage.map(r => [r.path, r]));
  const prevPage = new Map((gscPrev?.byPage ?? []).map(r => [r.path, r]));
  const ga4Page = new Map((ga4.byPage ?? []).map(r => [r.path, r]));

  // ページごとの上位クエリ
  const queriesByPage = new Map();
  for (const r of gsc.byPageQuery) {
    if (!queriesByPage.has(r.path)) queriesByPage.set(r.path, []);
    queriesByPage.get(r.path).push(r);
  }
  for (const list of queriesByPage.values()) list.sort((a, b) => b.impressions - a.impressions);

  // クエリごとの、表示されているページ
  const pagesByQuery = new Map();
  for (const r of gsc.byPageQuery) {
    if (!pagesByQuery.has(r.query)) pagesByQuery.set(r.query, []);
    pagesByQuery.get(r.query).push(r);
  }
  for (const list of pagesByQuery.values()) list.sort((a, b) => b.impressions - a.impressions);

  const actions = [];
  const add = a => actions.push(a);

  // ① インデックスされていない（まずここを潰す）
  for (const s of indexStatus?.results ?? []) {
    if (s.verdict === "PASS") continue;
    add({
      type: "index",
      priority: "P1",
      path: s.path,
      title: byPath.get(s.path)?.title ?? pathKind(s.path),
      summary: `検索に登録されていない（${s.coverageState || s.verdict}）`,
      evidence: [
        `verdict: ${s.verdict}`,
        s.coverageState && `カバレッジ: ${s.coverageState}`,
        s.pageFetchState && `取得: ${s.pageFetchState}`,
        s.robotsTxtState && `robots: ${s.robotsTxtState}`,
        s.googleCanonical &&
          s.userCanonical &&
          s.googleCanonical !== s.userCanonical &&
          `正規URLのズレ: 申告 ${s.userCanonical} / Google ${s.googleCanonical}`,
        s.lastCrawlTime && `最終クロール: ${s.lastCrawlTime.slice(0, 10)}`,
      ].filter(Boolean),
      suggestion:
        "Search Console でインデックス登録をリクエストする。正規URLがズレているなら canonical と内部リンクの末尾スラッシュを確認する",
    });
  }

  // ② 公開から時間が経ったのに表示されない
  for (const post of posts) {
    if (post.ageDays === null || post.ageDays < 14) continue;
    const row = gscPage.get(post.path);
    const impressions = row?.impressions ?? 0;
    if (impressions >= min(20)) continue;
    add({
      type: "no-impressions",
      priority: "P1",
      path: post.path,
      title: post.title,
      summary: `公開${post.ageDays}日で表示${impressions}回`,
      evidence: [
        `公開 ${post.pubDate}（${post.ageDays}日前）`,
        `表示回数 ${impressions} / クリック ${row?.clicks ?? 0}`,
        gsc.measured ? "計測はできている（実測が少ない）" : "この期間はデータ自体が無い",
      ],
      suggestion:
        "まず登録の問題を潰す（pnpm seo:inspect）。登録済みなら、狙うクエリが絞れていない可能性が高いのでタイトルと見出しを具体化する",
    });
  }

  // ③ あと一歩で上位（リライト候補）
  for (const [path, list] of queriesByPage) {
    if (!isPostPath(path)) continue;
    const near = list.filter(
      r => r.position >= 8 && r.position <= 30 && r.impressions >= min(20)
    );
    if (!near.length) continue;
    const post = byPath.get(path);
    add({
      type: "rewrite",
      priority: "P2",
      path,
      title: post?.title ?? path,
      summary: `あと一歩で上位のクエリが${near.length}件`,
      queries: near.slice(0, 10).map(r => ({
        query: r.query,
        impressions: r.impressions,
        clicks: r.clicks,
        position: Number(r.position.toFixed(1)),
      })),
      evidence: near
        .slice(0, 5)
        .map(r => `「${r.query}」 ${r.position.toFixed(1)}位 / 表示${r.impressions}回`),
      suggestion:
        "上のクエリに正面から答える節を本文に足す（見出しにその言い回しを使う）。該当のゴルフ場が記事に無ければ足し、modDatetime を更新する",
      file: post?.file,
    });
  }

  // ④ 表示はされているがクリックされない（タイトル・説明文）
  for (const row of gsc.byPage) {
    if (!isPostPath(row.path)) continue;
    if (row.impressions < min(50) || row.position > 20) continue;
    const expected = expectedCtr(row.position);
    if (row.ctr >= expected * 0.6) continue;
    const post = byPath.get(row.path);
    add({
      type: "title",
      priority: "P2",
      path: row.path,
      title: post?.title ?? row.path,
      summary: `${row.position.toFixed(1)}位で CTR ${(row.ctr * 100).toFixed(1)}%（目安 ${(expected * 100).toFixed(1)}%）`,
      queries: (queriesByPage.get(row.path) ?? []).slice(0, 5).map(r => ({
        query: r.query,
        impressions: r.impressions,
        clicks: r.clicks,
        position: Number(r.position.toFixed(1)),
      })),
      evidence: [
        `表示 ${row.impressions} / クリック ${row.clicks}`,
        `現在のタイトル: ${post?.title ?? "不明"}`,
        `現在の説明文: ${post?.description ?? "不明"}`,
      ],
      suggestion:
        "検索結果で違いが分かるタイトルに直す。実際に表示されているクエリの言い回しと、数（N選）・条件（駅名・IC名・打席数）をタイトルの前半に入れる",
      file: post?.file,
    });
  }

  // ⑤ 記事が受け止められていないクエリ（新規記事候補）
  for (const q of gsc.byQuery) {
    if (q.impressions < min(30)) continue;
    const pages = pagesByQuery.get(q.query) ?? [];
    const top = pages[0];
    const covered = top && isPostPath(top.path) && top.position <= 20;
    if (covered) continue;
    add({
      type: "new",
      priority: "P2",
      query: q.query,
      title: `「${q.query}」を受け止める記事がない`,
      summary: `表示${q.impressions}回 / 平均${q.position.toFixed(1)}位`,
      evidence: [
        `いま当たっているページ: ${top ? `${top.path}（${top.position.toFixed(1)}位）` : "なし"}`,
        `クリック ${q.clicks} / CTR ${(q.ctr * 100).toFixed(1)}%`,
      ],
      suggestion:
        "このクエリを主題にした記事を1本書く。既存記事の一部で触れているだけなら、切り出して独立させたほうが順位が付きやすい",
    });
  }

  // ⑥ 同じクエリで記事が食い合っている
  for (const [query, pages] of pagesByQuery) {
    const real = pages.filter(p => isPostPath(p.path) && p.impressions >= min(10));
    if (real.length < 2) continue;
    add({
      type: "cannibal",
      priority: "P2",
      query,
      title: `「${query}」で記事が${real.length}本ぶつかっている`,
      summary: real.map(p => `${p.path}（${p.position.toFixed(1)}位）`).join(" / "),
      evidence: real
        .slice(0, 5)
        .map(p => `${p.path} 表示${p.impressions} / ${p.position.toFixed(1)}位`),
      suggestion:
        "どちらが主役かを決める。主役の記事に内容を寄せ、もう一方はその記事へのリンクに留めるか、答える問いをずらす",
      paths: real.map(p => p.path),
    });
  }

  // ⑦ 読まれているのに予約先へ行かない
  for (const row of ga4.byPage ?? []) {
    if (!isPostPath(row.path) || row.views < min(50)) continue;
    const rate = row.views ? row.affiliateClicks / row.views : 0;
    if (rate >= 0.03) continue;
    const post = byPath.get(row.path);
    add({
      type: "cv",
      priority: "P3",
      path: row.path,
      title: post?.title ?? row.path,
      summary: `${row.views}表示で予約先クリック${row.affiliateClicks}回（${(rate * 100).toFixed(1)}%）`,
      evidence: [
        `滞在 ${row.engagementPerUser}秒/人`,
        `紹介コース ${post?.courseCards ?? "?"}件`,
      ],
      suggestion:
        "比較に足りない情報（料金の条件・予約の取りやすさ）を足し、料金条件の直後に予約ボタンを置く",
      file: post?.file,
    });
  }

  // ⑧ 順位が落ちた
  for (const row of gsc.byPage) {
    const prev = prevPage.get(row.path);
    if (!prev || row.impressions < min(50)) continue;
    const drop = row.position - prev.position;
    if (drop < 3) continue;
    add({
      type: "drop",
      priority: "P2",
      path: row.path,
      title: byPath.get(row.path)?.title ?? row.path,
      summary: `平均順位が ${prev.position.toFixed(1)} → ${row.position.toFixed(1)}（${drop.toFixed(1)}下落）`,
      evidence: [
        `表示 ${prev.impressions} → ${row.impressions}`,
        `クリック ${prev.clicks} → ${row.clicks}`,
      ],
      suggestion:
        "季節要因（プレー時期）と、同じクエリで上がってきた他記事を先に疑う。内容が古いなら料金・プラン・施設の記述を更新する",
    });
  }

  actions.sort(
    (a, b) =>
      PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
      (b.queries?.[0]?.impressions ?? 0) - (a.queries?.[0]?.impressions ?? 0)
  );

  // ── 月次レビュー表（Issue #5 のテンプレート） ──
  const suggestionByPath = new Map();
  for (const a of actions) {
    if (!a.path || suggestionByPath.has(a.path)) continue;
    suggestionByPath.set(a.path, a.suggestion);
  }

  const pages = gsc.byPage
    .filter(r => isPostPath(r.path))
    .sort((a, b) => b.impressions - a.impressions)
    .map(r => {
      const prev = prevPage.get(r.path);
      const ga = ga4Page.get(r.path);
      return {
        path: r.path,
        title: byPath.get(r.path)?.title ?? "",
        topQueries: (queriesByPage.get(r.path) ?? []).slice(0, 3).map(q => q.query),
        impressions: r.impressions,
        clicks: r.clicks,
        ctr: r.ctr,
        position: r.position,
        affiliateClicks: ga?.affiliateClicks ?? null,
        views: ga?.views ?? null,
        delta: prev
          ? {
              impressions: r.impressions - prev.impressions,
              clicks: r.clicks - prev.clicks,
              position: r.position - prev.position,
            }
          : null,
        next: suggestionByPath.get(r.path) ?? "",
      };
    });

  const delta = (now, before) =>
    before === null || before === undefined ? null : Number((now - before).toFixed(4));

  const summary = {
    measured: gsc.measured,
    note: gsc.measured
      ? null
      : "この期間は Search Console にデータがない（未計測か、まだ表示されていない）",
    gsc: {
      ...gsc.totals,
      delta: gscPrev
        ? {
            clicks: delta(gsc.totals.clicks, gscPrev.totals.clicks),
            impressions: delta(gsc.totals.impressions, gscPrev.totals.impressions),
            ctr: delta(gsc.totals.ctr, gscPrev.totals.ctr),
            position: delta(gsc.totals.position, gscPrev.totals.position),
          }
        : null,
    },
    ga4: ga4.available
      ? {
          ...ga4.totals,
          delta: ga4Prev?.available
            ? {
                sessions: delta(ga4.totals.sessions, ga4Prev.totals.sessions),
                users: delta(ga4.totals.users, ga4Prev.totals.users),
                views: delta(ga4.totals.views, ga4Prev.totals.views),
                affiliateClicks: delta(
                  ga4.totals.affiliateClicks,
                  ga4Prev.totals.affiliateClicks
                ),
              }
            : null,
        }
      : { available: false, reason: ga4.reason },
    counts: actions.reduce((acc, a) => ({ ...acc, [a.type]: (acc[a.type] ?? 0) + 1 }), {}),
  };

  return { summary, pages, actions };
}
