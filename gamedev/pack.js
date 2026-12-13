/* 첫 출시 묶음: gamedev/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것: 통장(S.coin)이 핵심 자원. 달마다 월급(낮 직장·갈림길에 따라)과 판매 수익이 들어오고 생활비가 나간다.
   출시하는 주에 위시리스트가 판매 수익으로 바뀌고, 판매 수익은 달마다 줄어든다(세일 달에는 늚). */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.GAMEDEV_DATA || (isNode && require('./data.js'));
  var ENV = (isNode && process.env) || {};
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var T = Object.assign({}, K.T, D.T, {
    goalGood: '제대로 마친 일 {n}건',
    keepCode: '쌓아 온 코드의 상태', keepFans: '플레이어들 사이의 평판',
    endRest1: '한 반기는 개발을 내려놓고 몸을 돌봤습니다.', endRestN: '개발을 {n}번 내려놓아 가며 여기까지 왔습니다.',
    endGoalsHigh: '해마다 세운 목표를 거의 다 이루었습니다.', endGoalsLow: '해마다 세운 목표는 자주 다음 해로 밀렸습니다.',
    endCoinHigh: '월급이 끊긴 달에도 통장이 바닥난 적이 드물었습니다.', endCoinLow: '판매 수익 보고서를 열 때마다 통장 잔액을 함께 세었습니다.',
    shopNote: '달마다 생활비 {f}만 원 · 판매 수익 지난달 {s}만 원',
    minusYears: '통장이 바닥난 해'
  }), B = Object.assign({}, D.BAL), ST = D.STAGES, PAY = D.PAY, SL = D.SALES;
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return t.replace(/\{(\w+)\}\{(\S)\}/g, function (m, k, j) { return o[k] + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST, c.from || 1); return x; });
  var NEED_NOW = {
    skillStage: function (S) { return lv(S) + T.stage; }, code: function (S) { return Math.round(S.res.code) + ''; },
    fans: function (S) { return Math.round(S.res.fans) + ''; }, coin: function (S) { return Math.round(S.coin || 0) + T.bankUnit; },
    games: function (S) { return (S.cnt.games || 0) + '개'; }
  };
  var NEED_OK = {
    skillStage: function (S, v) { return lv(S) >= v; }, code: function (S, v) { return S.res.code >= v; }, fans: function (S, v) { return S.res.fans >= v; },
    coin: function (S, v) { return (S.coin || 0) >= v; }, games: function (S, v) { return (S.cnt.games || 0) >= v; }
  };
  function need(n) {
    if (!n) return null;
    var keys = Object.keys(n).filter(function (k) { return NEED_OK[k]; });
    return { text: n.text, now: function (S) { return keys.map(function (k) { return NEED_NOW[k](S); }).join(' · '); },
      ok: function (S) { return keys.every(function (k) { return NEED_OK[k](S, n[k]); }); } };
  }
  var TASK_KEYS = Object.keys(D.TASKS);
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p), m = p.mod || {}, mod = { rate: {}, gainMul: {}, gain: m.gain || {} };
    if (m.skillRate) mod.gainMul.skill = m.skillRate;
    if (m.fansRate) mod.gainMul.fans = m.fansRate;
    if (m.codeRate) mod.gainMul.code = m.codeRate;
    TASK_KEYS.forEach(function (k) { if (m[k]) mod.rate[k] = m[k]; });
    x.mod = mod; x.salesMul = m.salesMul || 1; x.salary = m.salary || 0; x.fixedAdd = m.fixedAdd || 0;
    x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain; delete x.real;
    x.need = need(p.need);
    x.events = K.timed(ST, p.events).map(function (e) { e.title = e.title || p.name; return e; });
    return x;
  });
  function stageYear(S) { return ST[S.si].year; }
  function optMod(o) { return { rate: o.mod || {}, gain: o.gainMod || {}, cost: o.cost || {}, regen: o.regen || 0 }; }
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }); }

  var P = {
    id: 'gamedev', save: 'jobtycoon.gamedev', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: D.SEASON.vac, sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'code', name: T.code, icon: 'wrench', max: 100, start: 50, carry: { base: B.codeBase, k: 1 - B.codeCarry } },
      { id: 'fans', name: T.fans, icon: 'heart', max: 100, start: 50, carry: { base: B.fansBase, k: 1 - B.fansCarry } }
    ],
    CNT: [{ id: 'builds', name: T.builds, icon: 'check', start: 0, unit: '개' }, { id: 'wish', name: T.wish, icon: 'star', start: 0, unit: '명' }, { id: 'games', name: T.games, icon: 'flag', start: 0, unit: '개' }],
    STAGES: ST,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      weekMs: B.weekMs, regen: B.regen, vacRegen: B.vacRegen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress * 1.2, rates: (function () { var r = {}; Object.keys(B.rates).forEach(function (k) { r[k] = B.rates[k] * 0.8; }); return r; })(), monthBusy: B.monthBusy,
      overlapFrom: 4, overlapRate: 0.15,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, sickCoin: D.COLLAPSE.sickCoin, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 1.4,
      rateMul: 0.45, rateCap: 0.3, pileAt: 2, termGain: 1, overStress: 0, overSteps: [3, 7, 13, 21], autoWait: 1, autoGood: 70, autoCards: 1, autoGoalW: 1.5, drift: { ids: ['code', 'fans'], to: 60, rate: 0.03 },
      missMul: 1.35, cardMul: 1.05, slots: 3, tutFx: { hp: -3, skill: 2 },
      low: [{ res: 'code', below: B.lowCodeAt, task: 'bug', add: B.lowRate }, { res: 'fans', below: B.lowFansAt, task: 'reply', add: B.lowRate }]
    },
    TASKS: JSON.parse(JSON.stringify(D.TASKS)),
    TUTORIAL: D.TUTORIAL,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'code', label: T.codeLabel, opts: opts(D.CODES), first: D.ASSIGN_META.code.first, fromStage: K.fromYear(ST, D.ASSIGN_META.code.from), now: T.codeNow },
      { id: 'job', label: T.jobLabel, opts: opts(D.JOBS), first: D.ASSIGN_META.job.first, fromStage: K.fromYear(ST, D.ASSIGN_META.job.from), now: T.jobNow, cond: function (S) { return !S.path; } }
    ] },
    FLAGS: D.FLAGS,
    WARN_EVENTS: K.warn(D.WARN_EVENTS, ['code', 'job']),
    DILEMMAS: K.timed(ST, D.DILEMMAS),
    EVENTS: K.timed(ST, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST, D.FORK.year), week: 4, head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: D.LOW,
    coinMain: true,
    hooks: {}
  };

  /* ---------- 통장: 월급 + 판매 수익 − 생활비 ---------- */
  function stageKey(tab, S) { var id = ST[S.si].id; if (tab[id] !== undefined) return tab[id]; var best = null; ST.forEach(function (st, i) { if (i <= S.si && tab[st.id] !== undefined) best = tab[st.id]; }); return best || 0; }
  function curPath(S) { return S.path && find(paths, S.path); }
  function salary(S) {
    var p = curPath(S); if (p) return p.salary;
    var j = find(D.JOBS, S.assign.job); return r1(stageKey(PAY.salary, S) * (j ? j.salMul : 1));
  }
  function fixed(S) { var p = curPath(S), j = find(D.JOBS, S.assign.job); return r1(stageKey(PAY.fixed, S) + (p ? p.fixedAdd : 0) - (j && j.fixedCut || 0)); }
  function salesNow(S, m) {
    var mul = (D.SEASON.sale || {})[m] || 1;
    return r1((S.salesList || []).reduce(function (a, x) { return a + x.base * x.k; }, 0) * mul);
  }
  function payday(S, A, m, quiet) {
    var sal = salary(S), sale = salesNow(S, m), fx = fixed(S);
    (S.salesList || []).forEach(function (x) { x.k = Math.max(SL.tail, x.k * SL.decay); });
    A.fx({ coin: r1(sal + sale - fx) });
    S.yr.in = r1((S.yr.in || 0) + sal + sale); S.yr.out = r1((S.yr.out || 0) + fx); S.yr.sales = r1((S.yr.sales || 0) + sale);
    S.salesSum = r1((S.salesSum || 0) + sale); S.lastSale = sale;
    if (S.coin < S.yr.minCoin || S.yr.minCoin === undefined) S.yr.minCoin = S.coin;
    if (!quiet) {
      S.coinPops = [r1(sal + sale), -fx];
      if (sal + sale < fx) A.news(sal ? T.bankLowLine : fill(T.bankLineNoSal, { m: m, sale: sale, fixed: fx }), 'warn');
      else A.news(fill(sal ? T.bankLine : T.bankLineNoSal, { m: m, sal: sal, sale: sale, fixed: fx }), 'info');
    }
  }
  P.fixedNow = fixed;
  /* 출시: 그 해에 고른 것들이 판매 배율이 됨 */
  var FLAGS_AT = { y4: ['cut', 'bigScope', 'early', 'dateClash', 'dateMove', 'priceLow', 'priceHigh', 'aiHidden', 'mobile'], y8: ['pub'], y12: [] };
  function release(S, A, rel) {
    var p = curPath(S);
    S.cnt.games = (S.cnt.games || 0) + 1;
    if (p && p.id === 'company') { A.fx({ coin: 60 }); A.news(fill(T.releaseCo, { name: rel.name }), 'good'); return; }
    var mul = 1; (FLAGS_AT[rel.stage] || []).forEach(function (f) { if (S.flags[f] && D.SALES_FLAG[f]) mul *= D.SALES_FLAG[f]; });
    if (p) mul *= p.salesMul;
    var w = S.cnt.wish || 0;
    var base = r1(w * SL.conv * (0.6 + S.res.fans / 100 * 0.8) * (0.8 + S.res.code / 100 * 0.4) * SL.price * (1 - SL.storeCut) * mul);
    S.salesList = (S.salesList || []).concat([{ base: base, k: 1 }]);
    A.news(fill(T.release, { name: rel.name, wish: Math.round(w) }) + ' ' + fill(T.salesFirst, { n: Math.round(base) }), 'good');
    S.cnt.wish = Math.round(w * SL.carryWish);
  }

  P.DILEMMAS.forEach(function (d) { if (d.cond === undefined) delete d.cond; });
  var H = P.hooks;
  H.start = function (S) { S.coin = PAY.start || 0; S.salesList = []; S.salesSum = 0; };
  H.yearOpen = function (S) {
    S.yr.in = 0; S.yr.out = 0; S.yr.sales = 0; S.yr.minCoin = S.coin; S.yrBuilds = 0;
    if (S.si > 0) S.openLines.push([T.code, Math.round(S.res.code) + ' · ' + T.keepCode], [T.fans, Math.round(S.res.fans) + ' · ' + T.keepFans]);
    if (ST[S.si].id === 'y8' && S.flags.pub) S.cnt.wish = (S.cnt.wish || 0) + 1500; // 퍼블리셔 홍보
  };
  H.tut = function (S, t, A) {
    if (t.id === 'build') { S.cnt.builds++; S.yrBuilds = (S.yrBuilds || 0) + 1; }
    if (S.tut >= P.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good');
  };
  H.everyWeek = function (S, A) {
    if (S.w % P.CAL.wpm !== P.CAL.wpm - 1) return;
    payday(S, A, A.month());
  };
  H.leaveWeeks = function (S, from, to, A) {
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, D.MONTHS[Math.floor(w / P.CAL.wpm)], true);
  };
  H.task = function (S, t, mode, A) {
    S.fired['done:' + t.k] = 1;
    if ((t.k === 'make' || t.k === 'bug') && mode === 'good') { S.cnt.builds++; S.yrBuilds = (S.yrBuilds || 0) + 1; }
  };
  H.afterFx = function (S) { if (S.yr && S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin; };
  /* 주마다: 출시, 입소문 위시리스트, 갈림길 뒤 낮 직장 맞추기 */
  var WISH = { base: +ENV.GD_WB || 12, fans: +ENV.GD_WF || 0.25 };
  H.week = function (S, A) {
    var id = ST[S.si].id, p = curPath(S);
    if (p) S.assign.job = p.id === 'company' ? 'work' : 'full';
    D.RELEASE.forEach(function (r) { if (r.stage === id && S.w >= K.w0(r.week) && !S.fired['rel:' + id]) { S.fired['rel:' + id] = 1; release(S, A, r); } });
    if (S.si >= 1 && !A.vac()) S.cnt.wish = Math.round((S.cnt.wish || 0) + WISH.base + S.res.fans * WISH.fans);
  };
  H.dayOk = function (S, d) { return !(/^launch/.test(d.id) && S.si > 4 && S.path === 'company'); };
  H.yearClose = function (S, A) {
    var id = ST[S.si].id; // 쉬느라 출시 주를 건너뛰었으면 해 끝에 출시
    D.RELEASE.forEach(function (r) { if (r.stage === id && !S.fired['rel:' + id]) { S.fired['rel:' + id] = 1; release(S, A, r); } });
    if (S.yr.rest === true) return;
    var r = B.buildsPerYear, l = A.level(), add = Math.round(r[0] + (r[1] - r[0]) * Math.min(1, (l - 1) / 5));
    if (S.yr.rest === 'sem') add = Math.round(add / 2);
    S.cnt.builds += add; S.yrBuilds = (S.yrBuilds || 0) + add;
    if (S.yr.minus || S.yr.minCoin < 0) S.minusYears = (S.minusYears || 0) + 1;
  };
  H.skip = function (S, n, info, lines, habit, A) {
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (!s) return;
    S.cnt.builds += s.builds || 0;
    var sc = s.fx && s.fx.coin ? Math.round(s.fx.coin) : 0; S.coin = r1(S.coin + sc);
    if (s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    lines.push([T.buildsSum, '+' + (s.builds || 0) + '개'], [T.bank, (sc ? '+' + sc : '0') + T.bankUnit]);
  };

  /* ---------- 편지 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  Object.keys(D.LETTERS).forEach(function (grp) {
    var g = D.LETTERS[grp];
    ['high', 'mid', 'low'].forEach(function (band) {
      (g[band] || []).forEach(function (t) {
        LET.push({ text: t, ok: function (S) {
          var v = grp === 'fans' ? S.res.fans : S.res.code, b = v >= 62 ? 'high' : v >= 40 ? 'mid' : 'low';
          return b === band;
        } });
      });
    });
  });
  var TAGS = D.LETTER_TAGS || {};
  Object.keys(TAGS).forEach(function (tag) {
    (TAGS[tag] || []).forEach(function (t) {
      LET.push({ text: t, ok: function (S) {
        if (tag === 'tired') return tired(S);
        if (tag === 'poor') return (S.yr.minCoin || 0) < 50;
        if (tag === 'late') return stageYear(S) >= 10;
        if (tag === 'many') return (S.cnt.games || 0) >= 2;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  H.yearRows = function (S) {
    return [[T.skill, lv(S) + T.stage], [T.buildsYear, (S.yr.rest === true ? 0 : S.yrBuilds || 0) + '개'], [T.yearSales, r1(S.yr.sales || 0) + T.bankUnit], [T.yearIn, r1(S.yr.in || 0) + T.bankUnit], [T.yearOut, r1(S.yr.out || 0) + T.bankUnit], [T.yearBank, r1(S.coin) + T.bankUnit]];
  };
  H.yearLine = function (S) {
    var c = find(D.CODES, S.assign.code), j = find(D.JOBS, S.assign.job), p = curPath(S);
    return S.yr.rest === true ? T.restYearMark : [p ? p.name : (j && S.si > 1 && j.name), c && S.si > 0 && c.name].filter(Boolean).join(' · ') || ST[S.si].name;
  };
  function pathEnd(S) { var p = curPath(S); return p ? { title: D.TITLES[p.id] || '', text: p.ending } : null; }
  H.title = function (S) {
    var TT = D.TITLES;
    if (S.rests.length >= 3) return TT.rest;
    var pe = pathEnd(S); if (pe && pe.title) return pe.title;
    if (S.rests.length >= 2) return TT.rest; if (S.res.fans >= 70) return TT.fans; if (S.res.code >= 70) return TT.code; if (!S.minusYears && S.coin >= 500) return TT.coin; if (S.res.skill >= 300) return TT.skill; return TT.even;
  };
  H.endInfo = function (S) {
    var pe = pathEnd(S), L = [], g = S.hist.filter(function (h) { return h.goal === 'ok'; }).length, n = S.hist.length;
    if (!S.minusYears) L.push(T.endCoinHigh); else if (S.minusYears >= 3) L.push(T.endCoinLow);
    if (S.rests.length === 1) L.push(T.endRest1); else if (S.rests.length >= 2) L.push(T.endRestN.replace('{n}', S.rests.length));
    if (g >= n * 0.7) L.push(T.endGoalsHigh); else if (g < n * 0.35) L.push(T.endGoalsLow);
    return { head: T.endHead, text: pe ? pe.text : '', lines: L.slice(0, 2),
      rows: [[T.games, (S.cnt.games || 0) + '개'], [T.buildsSum, S.cnt.builds + '개'], [T.salesSum, Math.round(S.salesSum || 0) + T.bankUnit], [T.bank, Math.round(S.coin) + T.bankUnit], [T.minusYears, (S.minusYears || 0) + '번'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  P.actorsShown = function (S) { return { mate: !!((S.scene || {}).playtest || S.si > 0) }; }; // 도현은 같이 해 보기 안내부터 방에 온다
  H.top = function () { return ['hp', 'skill', 'code', 'fans']; };
  H.growth = function (S) { return [[T.games, (S.cnt.games || 0) + '개'], [T.wish, Math.round(S.cnt.wish || 0) + '명'], [T.buildsSum, S.cnt.builds + '개'], [T.salesSum, Math.round(S.salesSum || 0) + T.bankUnit], [T.minusYears, (S.minusYears || 0) + '번']]; };
  H.shopNote = function (S) { return fill(T.shopNote, { f: Math.round(fixed(S)), s: Math.round(S.lastSale || 0) }); };
  H.sceneState = function (S) {
    var sc = Object.assign({}, S.scene), y = stageYear(S), cn = S.cnt || {}; // 처음 화면의 가짜 상태에는 assign·cnt 가 없을 수 있다
    sc.stage = S.si; sc.year = y; sc.level = lv(S);
    sc.job = (S.assign || {}).job || 'work'; sc.games = cn.games || 0; sc.wish = cn.wish || 0; sc.builds = cn.builds || 0;
    D.SCENE.forEach(function (o) {
      var w = o.when; if (!w) return;
      if ((w.task && (S.fired || {})['done:' + w.task]) || (w.wish && (cn.wish || 0) >= w.wish) || (w.builds && (cn.builds || 0) >= w.builds) ||
        (w.games && (cn.games || 0) >= w.games) || (w.card && (S.cards || []).indexOf(w.card) >= 0) || (w.flag && (S.flags || {})[w.flag])) sc[o.id] = 1;
    });
    sc.commute = 1;
    if (S.path) sc.path = S.path;
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  function goalFrom(g) {
    var cur;
    if (g.kind === 'res') cur = function (S) { return S.res[g.id]; };
    else if (g.kind === 'stage') cur = lv;
    else if (g.kind === 'coin') cur = function (S) { return S.coin || 0; };
    else if (g.kind === 'good') cur = function (S) { return S.yr.good; };
    else if (g.kind === 'cnt') cur = function (S) { return S.cnt[g.id] || 0; };
    else cur = function () { return 0; };
    return { text: g.text, cur: cur, target: g.target, atEnd: g.kind === 'coin' };
  }
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.GD_GOALS || 'null'); } catch (e) { return null; } })() || {};
  P.GOALS = {}; Object.keys(D.GOALS).forEach(function (k) {
    var g = Object.assign({}, D.GOALS[k]), t = GOAL_FIX[k];
    if (t !== undefined && t !== g.target) { g.text = g.text.replace(String(g.target), String(t)); g.target = t; }
    P.GOALS[k] = goalFrom(g);
  });
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  /* 할 일마다 주인공이 걸어갈 자리(지원서·외주는 집 문 → 길 → 큰 방 문) */
  P.SPOT = { make: 'dev_desk', bug: 'dev_desk', post: 'home_bed', reply: 'test_spot', paper: 'home_print', pitch: ['home_door', 'road', 'work_door'],
    idea: 'dev_desk', prompt: 'dev_desk', run: 'dev_desk', fix: 'dev_desk', build: 'dev_desk', playtest: 'test_spot', upload: 'dev_desk', feedback: 'home_bed' };

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.GAMEDEV_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO && MO.PEOPLE) MO = Object.assign({}, MO, { PEOPLE: MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); }) });
  P.MORE = MO;
  root.GAMEDEV_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
