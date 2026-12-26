/* 첫 출시 묶음: gamedev/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것: 통장(S.coin)이 핵심 자원. 달마다 월급(낮 직장·갈림길에 따라)과 판매 수익이 들어오고 생활비가 나간다.
   출시하는 주에 위시리스트가 판매 수익으로 바뀌고, 판매 수익은 달마다 줄어든다(세일 달에는 늚). */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.GAMEDEV_DATA || (isNode && require('./data.js'));
  var ENV = (isNode && process.env) || {};
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T, {
    goalGood: '제대로 마친 일 {n}건',
    keepCode: '쌓아 온 코드의 상태', keepFans: '플레이어들 사이의 평판',
    endRest1: '한 반기는 개발을 내려놓고 몸을 돌봤습니다.', endRestN: '개발을 {n}번 내려놓아 가며 여기까지 왔습니다.',
    endGoalsHigh: '해마다 세운 목표를 거의 다 이루었습니다.', endGoalsLow: '해마다 세운 목표는 자주 다음 해로 밀렸습니다.',
    endCoinHigh: '12년 동안 통장이 바닥난 적이 없었습니다.', endCoinLow: '판매 수익 보고서를 열 때마다 통장 잔액을 함께 세었습니다.',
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
    fans: function (S) { return Math.round(S.res.fans) + ''; }, coin: function (S) { return K.won(Math.round(S.coin || 0), T.bankUnit); },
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
      weekMs: B.weekMs, regen: B.regen * 1.1, vacRegen: B.vacRegen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress * 1.2, rates: (function () { var r = {}; Object.keys(B.rates).forEach(function (k) { r[k] = B.rates[k] * 0.8; }); return r; })(), monthBusy: B.monthBusy,
      overlapFrom: 4, overlapRate: 0.15,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, sickCoin: D.COLLAPSE.sickCoin, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 1.4,
      rateMul: 0.45, rateCap: 0.3, pileAt: 2, termGain: 1, overStress: 0, overSteps: [3, 7, 13, 21], autoWait: 1, autoGood: 70, autoCards: 1, autoGoalW: 1.5, drift: { ids: ['code', 'fans'], to: 60, rate: 0.03 },
      missMul: 1.35, cardMul: 0.9, slots: 3, tutFx: { hp: -3, skill: 2 },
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
    DILEMMAS: K.timed(ST, D.DILEMMAS).concat(D.DILEMMAS.filter(function (d) { return d.year === 99; }).map(function (d) { var x = Object.assign({}, d); x.stage = 'never'; x.week = -1; delete x.year; return x; })), // year 99(팀장 면담)는 pack 이 부를 때만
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
    var web = (S.si >= 0 && active(S)) ? Math.round(S.res.fans * 0.06 + (S.cnt.builds || 0) * 0.05) : 0; // 놀이판 무료 게임 광고 수익: 그달에 손을 댔을 때만
    return r1((S.salesList || []).reduce(function (a, x) { return a + x.base * x.k; }, 0) * mul + web);
  }
  function payday(S, A, m, quiet) {
    var sal = salary(S), sale = salesNow(S, m), fx = fixed(S);
    if (S.unpaid > 0 && sal) { S.unpaid--; sal = r1(sal * 0.3); if (!quiet) A.news(T.unpaidLine, 'warn'); } // 병가·휴직 달은 월급이 30%만 들어옴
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
  var FLAGS_AT = { y4: ['cut', 'bigScope', 'early', 'dateClash', 'dateMove', 'dateEarly', 'priceLow', 'priceHigh', 'aiHidden', 'mobile'], y8: ['pub'], y12: [] };
  function release(S, A, rel) {
    var p = curPath(S);
    S.cnt.games = (S.cnt.games || 0) + 1; S.dev = 0; // 다음 게임 진척은 처음부터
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
  H.start = function (S) { S.gv = 2; S.coin = PAY.start || 0; S.salesList = []; S.salesSum = 0; };
  H.yearOpen = function (S) {
    S.yr.in = 0; S.yr.out = 0; S.yr.sales = 0; S.yr.minCoin = S.coin; S.yrBuilds = 0;
    if (S.si > 0) S.openLines.push([T.code, Math.round(S.res.code) + ' · ' + T.keepCode], [T.fans, Math.round(S.res.fans) + ' · ' + T.keepFans]);
    var rn = relNow(S); if (rn) S.openLines.push([T.relHead, fill(T.relLine, { name: rn.name, n: rn.need })]);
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
    S.unpaid = (S.unpaid || 0) + Math.ceil((to - from) / P.CAL.wpm); // 쉬는 달은 무급 휴직
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, D.MONTHS[Math.floor(w / P.CAL.wpm)], true);
  };
  /* 손으로 한 일만 게임을 앞으로 보낸다: 기능 만들기·버그 잡기를 하면 진척(dev)이 오르고, 출시는 진척이 모자라면 미뤄진다 */
  function absW(S) { return S.si * 48 + S.w; }
  H.task = function (S, t, mode, A) {
    S.fired['done:' + t.k] = 1; S.lastDone = absW(S);
    if (t.k === 'make' || t.k === 'bug') { S.dev = (S.dev || 0) + (mode === 'good' ? 1 : 0.5); }
    if ((t.k === 'make' || t.k === 'bug') && mode === 'good') { S.cnt.builds++; S.yrBuilds = (S.yrBuilds || 0) + 1; }
  };
  function active(S) { return S.lastDone !== undefined && absW(S) - S.lastDone <= 6; } // 최근 6주 안에 손으로 한 일이 있는가
  H.afterFx = function (S) { if (S.yr && S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin; };
  /* 주마다: 출시, 입소문 위시리스트, 갈림길 뒤 낮 직장 맞추기 */
  var WISH = { base: +ENV.GD_WB || 12, fans: +ENV.GD_WF || 0.25 };
  H.week = function (S, A) {
    var id = ST[S.si].id, p = curPath(S);
    if ((S.collapses || 0) > (S.colSeen || 0)) { S.unpaid = (S.unpaid || 0) + (S.collapses - (S.colSeen || 0)) * 2; S.colSeen = S.collapses; } // 쓰러질 때마다 두 달 병가
    if (p) S.assign.job = p.id === 'company' ? 'work' : 'full';
    D.RELEASE.forEach(function (r) {
      if (r.stage !== id || S.w < K.w0(r.week) || S.fired['rel:' + id]) return;
      if ((S.dev || 0) >= r.need) { S.fired['rel:' + id] = 1; release(S, A, r); }
      else if (!S.fired['relwait:' + id]) { S.fired['relwait:' + id] = 1; A.news(fill(T.releaseWait, { name: r.name, n: Math.ceil(r.need - (S.dev || 0)) }), 'warn'); }
    });
    // 낮 직장을 다니며 한 해에 두 번 쓰러지면 팀장 면담
    if ((!p || p.id === 'company') && S.assign.job !== 'full' && S.yr.col >= 2 && !S.yr.boss && !S.sick) { S.yr.boss = 1; A.queue({ kind: 'dilemma', id: 'bossTalk' }); }
    if (S.relLate && (S.dev || 0) >= S.relLate.need && S.w >= K.w0(S.relLate.week) && !D.RELEASE.some(function (r) { return r.stage === id; })) { var rl = S.relLate; S.relLate = null; release(S, A, rl); }
    if (S.si >= 1 && !A.vac() && active(S)) S.cnt.wish = Math.round((S.cnt.wish || 0) + WISH.base + S.res.fans * WISH.fans);
  };
  function relNow(S) { var id = ST[S.si].id; return D.RELEASE.filter(function (r) { return r.stage === id; })[0]; }
  H.dayOk = function (S, d) {
    if (/^launch/.test(d.id)) { var r = relNow(S); if (r && (S.dev || 0) < r.need) return false; } // 다 만들지 못했으면 출시일 행사도 없다
    return !(/^launch/.test(d.id) && S.si > 4 && S.path === 'company');
  };
  H.yearClose = function (S, A) {
    var id = ST[S.si].id; // 쉬느라 출시 주를 건너뛰었으면 해 끝에 출시
    D.RELEASE.forEach(function (r) { // 해 끝까지 진척이 모자라면 이번 게임은 나오지 못한다
      if (r.stage !== id || S.fired['rel:' + id]) return;
      S.fired['rel:' + id] = 1;
      if ((S.dev || 0) >= r.need) release(S, A, r);
      else { S.relMiss = (S.relMiss || 0) + 1; S.relLate = r; A.news(fill(T.releaseMiss, { name: r.name }), 'bad'); } // 다음 해에 마저 만들면 낸다
    });
    if (S.yr.rest === true) return;
    var r = B.buildsPerYear, l = A.level(), add = Math.round((r[0] + (r[1] - r[0]) * Math.min(1, (l - 1) / 5)) * Math.min(1, (S.yrBuilds || 0) / 12)); // 손으로 만든 빌드가 적은 해는 덜 쌓인다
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
    lines.push([T.buildsSum, '+' + (s.builds || 0) + '개'], [T.bank, (sc ? '+' + K.won(sc, T.bankUnit) : '0' + T.bankUnit)]);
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
  /* v28: 편지에 이름이 나오는 사람({p:역할})은 그 판에서 만난 사람만(사람 이야기에 답했거나, 그 사람이 나온 창에 답함) */
  var MET_W = null;
  function metWins() {
    if (MET_W) return MET_W; MET_W = {};
    function scan(kind, list) { (list || []).forEach(function (d) { var j = JSON.stringify([d.title, d.text, d.tag, (d.choices || []).map(function (c) { return [c.label, c.note, (c.out || []).map(function (o) { return o.news; })]; })]); (j.match(/\{p:\w+\}/g) || []).forEach(function (m) { var r = m.slice(3, -1); (MET_W[r] = MET_W[r] || []).push(({ dilemma: 'd', event: 'e', arc: 'a', pathEvent: 'p' }[kind]) + ':' + d.id); }); }); }
    scan('dilemma', P.DILEMMAS); scan('event', P.EVENTS); (P.CROSS.paths || []).forEach(function (p) { scan('pathEvent', p.events); });
    var M = P.MORE || {}; scan('arc', M.ARCS); (M.PEOPLE || []).forEach(function (pp) { var r = String(pp.name || '').replace(/^\{p:(\w+)\}$/, '$1'); (M.ARCS || []).forEach(function (a) { if (a.who === pp.id) (MET_W[r] = MET_W[r] || []).push('a:' + a.id); }); });
    return MET_W;
  }
  function metAll(S, t) { var ok = true; String(t).replace(/\{p:(\w+)\}/g, function (m, r) { if (!(metWins()[r] || []).some(function (k) { return S.chose && S.chose[k] !== undefined; })) ok = false; return m; }); return ok; }
  LET.forEach(function (l) { if (/\{p:/.test(l.text)) { var f = l.ok; l.ok = function (S) { return f(S) && (!S.gv || metAll(S, l.text)); }; } });
  H.letter = function (S, A) { var t = K.letter(S, A, LET); return { head: T.letter, text: C0 && t ? C0.vFill(P, S, t) : t }; };
  H.yearRows = function (S) {
    return [[T.skill, lv(S) + T.stage], [T.buildsYear, (S.yr.rest === true ? 0 : S.yrBuilds || 0) + '개'], [T.yearSales, K.won(r1(S.yr.sales || 0), T.bankUnit)], [T.yearIn, K.won(r1(S.yr.in || 0), T.bankUnit)], [T.yearOut, K.won(r1(S.yr.out || 0), T.bankUnit)], [T.yearBank, K.won(r1(S.coin), T.bankUnit)]];
  };
  H.yearLine = function (S) {
    var c = find(D.CODES, S.assign.code), j = find(D.JOBS, S.assign.job), p = curPath(S);
    return S.yr.rest === true ? T.restYearMark : [p ? p.name : (j && S.si > 1 && j.name), c && S.si > 0 && c.name].filter(Boolean).join(' · ') || ST[S.si].name;
  };
  function pathEnd(S) { var p = curPath(S); return p ? { title: D.TITLES[p.id] || '', text: p.ending } : null; }
  H.title = function (S) {
    var TT = D.TITLES;
    if (!(S.cnt.games > 0)) return TT.none; // 결말 칭호도 실제 출시 기록에 맞춘다
    if (S.rests.length >= 3) return TT.rest;
    var pe = pathEnd(S); if (pe && pe.title) return pe.title;
    if (S.rests.length >= 2) return TT.rest; if (S.res.fans >= 70) return TT.fans; if (S.res.code >= 70) return TT.code; if (!S.minusYears && S.coin >= 500) return TT.coin; if (S.res.skill >= 300) return TT.skill; return TT.even;
  };
  H.endInfo = function (S) {
    var pe = pathEnd(S), L = [], g = S.hist.filter(function (h) { return h.goal === 'ok'; }).length, n = S.hist.length;
    if (S.minusYears >= 3) L.push(T.endCoinLow); // v24: 통장이 바닥난 적 없다는 줄은 사람 조각이 없을 때의 한 줄(who0)로
    if (S.rests.length === 1) L.push(T.endRest1); else if (S.rests.length >= 2) L.push(T.endRestN.replace('{n}', S.rests.length));
    if (g < n * 0.35) L.push(T.endGoalsLow);
    var gn = S.cnt.games || 0, rel1 = D.RELEASE[0], p = curPath(S); // 결말 글의 출시 줄은 실제 기록에서
    var gl = p && p.id === 'company' && gn ? fill(T.endGamesCo, { n: gn }) : gn === 0 ? T.endGames0 : gn === 1 ? fill(T.endGames1, { name: rel1.name }) : gn === 2 ? fill(T.endGamesN, { n: gn }) : ''; // 3개 이상은 아래 표에 있음
    // v24: 결말 글 = 시작 조건·길 첫 문장 + 그 판의 큰 선택·줄기 + 사람. 출시 줄은 첫 문단 끝에
    var tx = K.endCompose(P, S, { bits: D.END_BITS || [], path: pe ? pe.text : '', fill: function (t) { return C0 ? C0.vFill(P, S, t) : t; }, who0: S.minusYears ? '' : T.endCoinHigh }).split('\n').filter(Boolean);
    if (!tx.length) tx = ['']; if (gl) tx[0] = (tx[0] ? tx[0] + ' ' : '') + gl;
    return { head: T.endHead, text: tx.join('\n'), lines: L.slice(0, 2),
      rows: [[T.games, (S.cnt.games || 0) + '개'], [T.buildsSum, S.cnt.builds + '개'], [T.salesSum, K.won(Math.round(S.salesSum || 0), T.bankUnit)], [T.bank, K.won(Math.round(S.coin), T.bankUnit)], [T.minusYears, (S.minusYears || 0) + '번'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  P.actorsShown = function (S) { return { mate: !!((S.scene || {}).playtest || S.si > 0) }; }; // 도현은 같이 해 보기 안내부터 방에 온다
  H.top = function () { return ['hp', 'skill', 'code', 'fans']; };
  H.growth = function (S) { var rn = D.RELEASE.filter(function (r) { return !S.fired['rel:' + r.stage]; })[0]; return (rn ? [[T.relHead, fill(T.relProg, { name: rn.name, d: Math.floor(S.dev || 0), n: rn.need })]] : []).concat([[T.games, (S.cnt.games || 0) + '개'], [T.wish, Math.round(S.cnt.wish || 0) + '명'], [T.buildsSum, S.cnt.builds + '개'], [T.salesSum, K.won(Math.round(S.salesSum || 0), T.bankUnit)], [T.minusYears, (S.minusYears || 0) + '번']]); };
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
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.GD_GOALS || 'null'); } catch (e) { return null; } })() || { y1: 68, y3: 2970, y5: 79, y6: 83, y12: 80, y2: 73, y10: 323 };
  P.GOALS = {}; Object.keys(D.GOALS).forEach(function (k) {
    var g = Object.assign({}, D.GOALS[k]), t = GOAL_FIX[k];
    if (t !== undefined && t !== g.target) { g.text = g.text.replace(String(g.target), String(t)); g.target = t; }
    P.GOALS[k] = goalFrom(g);
  });
  /* v28: 새 판(S.gv 2)은 GOALS2, 옛 저장본은 위 P.GOALS */
  var G2 = {}; if (D.GOALS2) Object.keys(D.GOALS2).forEach(function (k) { var x = goalFrom(D.GOALS2[k]); x.key = D.GOALS2[k].id; G2[k] = x; });
  P.goalFor = function (S, id) { return (S && S.gv && G2[id]) || P.GOALS[id] || null; };
  H.goalWhy = function (S, info) { return K.goalWhy(S, info, { code: [T.code, ''], skill: [T.skill, ''], fans: [T.fans, ''], wish: [T.wish, '명'] }); };
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  /* 할 일마다 주인공이 걸어갈 자리(지원서·외주는 집 문 → 길 → 큰 방 문) */
  P.SPOT = { make: 'dev_desk', bug: 'dev_desk', post: 'home_bed', reply: 'test_spot', paper: 'home_print', pitch: ['home_door', 'road', 'work_door'],
    idea: 'dev_desk', prompt: 'dev_desk', run: 'dev_desk', fix: 'dev_desk', build: 'dev_desk', playtest: 'test_spot', upload: 'dev_desk', feedback: 'home_bed' };

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.GAMEDEV_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO && MO.PEOPLE) MO = Object.assign({}, MO, { PEOPLE: MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); }) });
  P.MORE = MO;
  // 9차: 딜레마 손익 배율(체력 밖 수치 ×dlgMul, 체력 손실 ×dlgHp), 뒤 해일수록 신뢰가 가운데로 빨리 돌아옴. 목표 문턱은 v13 측정으로 맞춤
  P.BAL.dlgMul = 2.4; P.BAL.dlgHp = [[P.STAGES[4].id, 1.4]];
  if (P.BAL.drift) P.BAL.drift.late = [[P.STAGES[Math.floor(P.STAGES.length / 2)].id, 0.05]];
  // v21: 판마다 달라지는 것(엔진 VARY). keep 은 pack 코드나 창 밖에서 쓰는 딜레마라 늘 나온다
  P.VARY = { rate: 0.45, rate0: 0.7, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y2', 1.45]], keep: ['blackbox', 'scopeCut', 'aiDisclose', 'releaseDate', 'price', 'publisher', 'mobilePort', 'sequel', 'friendart', 'boss'] };
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '개발을 시작한 길', opts: [
      { id: 'dev', name: '회사 개발자 출신', text: '코드 상태가 좋게 시작하고 버그 잡기가 가볍습니다. 팬은 아직 없습니다.', fx: { code: 8, fans: -4 }, mod: { cost: { bug: 0.85 } }, prefer: ['boss', 'nightbug'] },
      { id: 'art', name: '그림·기획 출신', text: '플레이어 반응은 좋게 시작하고 일지가 싸지만 기능 만들기가 더 힘듭니다.', fx: { fans: 6, code: -6 }, mod: { cardCost: { devlog: 0.8 }, cost: { make: 1.15 } }, prefer: ['friendart', 'sound'] },
      { id: 'self', name: '비전공 독학', text: '개발력이 빨리 오르지만 기능 만들기가 더 힘듭니다.', mod: { gainMul: { skill: 1.1 }, cost: { make: 1.12 } }, prefer: ['blackbox', 'aiPlan'] }
    ] },
    { id: 'life', name: '생활 사정', opts: [
      { id: 'savings', name: '모아 둔 돈이 있음', text: '통장이 넉넉하게 시작하지만 마음이 느슨해 개발력이 조금 천천히 오릅니다.', fx: { coin: 40 }, mod: { gainMul: { skill: 0.9 } }, prefer: ['price', 'bizreg'] },
      { id: 'tight', name: '생활비가 빠듯함', text: '통장이 줄어든 채 시작하지만 외주 일 카드가 더 싸집니다.', fx: { coin: -30 }, mod: { cardCost: { gig: 0.8 } }, prefer: ['bizreg', 'chargeback'] },
      { id: 'parents', name: '부모님 집에서 작업', text: '체력이 잘 돌아오지만 작업 공간이 좁아 기능 만들기가 더 힘듭니다.', mod: { regen: 0.2, cost: { make: 1.1 } }, prefer: ['sound', 'license'] }
    ] },
    { id: 'mate', name: '함께하는 사람', opts: [
      { id: 'friend', name: '같이 만드는 친구', text: '플레이어 반응이 오르고 버그가 줄지만 반응 관련 선택의 손익이 커집니다.', fx: { fans: 4 }, mod: { rate: { bug: 0.85 } }, dlg: { fans: 1.2 }, prefer: ['jamKeep', 'scopeCut'] },
      { id: 'online', name: '온라인 개발자 모임', text: '개발자 모임 카드가 싸지지만 평가 답하기가 더 자주 옵니다.', mod: { cardCost: { community: 0.8 }, rate: { reply: 1.2 } }, prefer: ['demofest', 'firstcomment'], unlock: 1 },
      { id: 'alone', name: '혼자 만드는 편', text: '개발력이 조금 더 빨리 오르지만 플레이어 반응이 낮게 시작합니다.', fx: { fans: -4 }, mod: { gainMul: { skill: 1.1 } }, prefer: ['soloSick', 'burnout'] }
    ] }
  ];
  P.SITS = [
    { id: 'trend', name: '내 장르가 유행한 해', text: '내가 만드는 장르가 인기를 끕니다. 플레이어 반응이 더 오르고 홍보 일이 늘어납니다.', mod: { gainMul: { fans: 1.15 }, rate: { post: 1.15 } } },
    { id: 'assets', name: '무료 소재가 풍성한 해', text: '쓸 수 있는 무료 소재가 많아졌습니다. 기능 만들기가 조금 가볍습니다.', mod: { cost: { make: 0.9 } } },
    { id: 'bigtitle', name: '대작이 쏟아진 해', text: '큰 게임이 많이 나옵니다. 플레이어 반응이 천천히 오르고 반응이 걸린 선택의 손익이 커집니다.', mod: { gainMul: { fans: 0.85 } }, dlg: { fans: 1.3 } },
    { id: 'fee', name: '수수료가 오른 해', text: '스토어 수수료가 올랐습니다. 통장이 줄어든 채 시작하고 정산 서류가 늘어납니다.', start: { coin: -20 }, mod: { rate: { paper: 1.2 } } },
    { id: 'aitool', name: '도구가 좋아진 해', text: '개발 도구가 좋아졌습니다. 기능 만들기가 가볍지만 버그가 더 자주 나옵니다.', mod: { cost: { make: 0.85 }, rate: { bug: 1.2 } } },
    { id: 'support', name: '지원사업이 늘어난 해', text: '지원 공고가 많습니다. 통장이 늘어난 채 시작하지만 지원서와 서류가 더 자주 옵니다.', start: { coin: 20 }, mod: { rate: { pitch: 1.2, paper: 1.2 } } }
  ];
  // v24: 판마다 바뀌는 사람 이름({p:역할}, 후보는 끝 글자를 맞춰 조사가 늘 맞음), 갈래 기록
  P.CAST = {
    manager: [{ name: '윤 팀장' }, { name: '오 팀장' }, { name: '한 팀장' }, { name: '문 팀장' }],
    mate: [{ name: '도현' }, { name: '지원' }, { name: '태윤' }, { name: '시현' }],
    agency: [{ name: '서 PD' }, { name: '민 PD' }, { name: '구 PD' }, { name: '방 PD' }],
    learner: [{ name: '하람' }, { name: '보람' }, { name: '가람' }, { name: '소람' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  P.SCORE = { label: '판매 수익', get: function (S) { return Math.round(S.salesSum || 0); } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  root.GAMEDEV_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
