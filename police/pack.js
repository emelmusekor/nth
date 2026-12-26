/* 첫 출동 묶음: police/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것
   - 근무 주기: 한 주 = 한 칸으로 주간·야간·비번·휴무가 돈다(CAL.shift). 내근이 받아들여진 해는 주간·주간·비번·휴무.
     다음 주 근무에 따라 신고 종류가 달라진다(깃발 w_night·w_off). 휴무 주는 엔진이 신고를 0.3배로 줄인다.
   - 계급(S.rank p0 순경~p4 경감)은 해 끝(yearClose)에서만 바뀐다. 근속 기본값 + 승진 시험·심사(4·9년차 끝) + 경감 심사(20년차 끝).
     징계(드러난 덮은 일)·시보 '가'·육아휴직은 다음 승진을 한 해 늦춘다(S.block).
   - 다시 온 신고: 빨리 마친 신고(BAL.recallP)·놓친 신고(missP)는 4~10주 뒤 같은 곳에서 「○○ 다시」 카드로 돌아온다(그해 안에서만).
     같은 곳에서 두 번째로 돌아오면(가정 다툼·주취자) 「같은 곳, 세 번째」 창(한 해 두 번까지).
   - 끝까지 처리한 신고는 기다리는 다른 일 하나의 마감을 1주 당긴다.
   - 「동시 신고」 창: 급한 신고 둘이 손에 있으면(한 해 두 번, 8주 간격). 실제 카드 둘을 두고 고르며 계급·길마다 글과 갈래가 다르다.
   - 덮은 선택(cover)은 다음 감찰 점검(2년차부터 해마다 40주)에 정한 확률로 드러난다. 드러나면 징계 1회·평정 감점·다음 승진 늦음.
     징계 둘이면(4년차 이후) 그해 끝에 징계 퇴직. 규정대로 기록한 선택(honest)은 점검 때 평정으로 돌아온다.
   - 결말 S.endKind: chief 누리지구대장 | inv 수사관 | leader 동네의 팀장 | riot 경비 전문 | quit 사직 | disc 징계 퇴직. 3년차 전에는 결말이 나지 않는다.
   - 선택 성향(lean) 다섯 가지를 세어 결말 칭호 앞말로 쓴다.
   깃발을 읽는 곳: data.js EVENTS(cond)·딜레마 cond·alt·선택지 when, 아래 FLAGS(배율), promoP(승진 확률), gCur(목표), endInfo. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.POLICE_DATA || (isNode && require('./data.js'));
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T, { honestNote: '정식 기록으로 남습니다' });
  var B = Object.assign({}, D.BAL), ST0 = D.STAGES, END = D.END, RC = D.RECALL, DU = D.DUAL;
  var RANKS = ['p0', 'p1', 'p2', 'p3', 'p4'];
  var BASE = [0, 0, 1, 1, 2, 2, 3, 3, 3];         // 대표 해마다 근속 기본 계급
  var CALLS = ['c1', 'drunk', 'home', 're'];      // 「동시 신고」에 드는 급한 신고
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}([」』"')\]]*)\{([^{}\s]{1,2})\}/g, function (m, k, q, j) { return o[k] === undefined ? m : o[k] + q + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function yearOf(S) { return ST0[S.si].year; }
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr && S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }

  /* ---------- 지금 판 ---------- */
  var cur = null;
  function bind(S) { if (S && S.res) cur = S; return S; }
  function rankI(S) { return S && S.rankI !== undefined ? S.rankI : 0; }
  function tierOf(S) { return Math.min(4, rankI(S)); }
  function isChief(S) { return !!S && S.rank === 'p4' && S.path !== 'inv'; }
  function postFor(S, si) {
    var id = ST0[si].id, p = D.POSTS[id]; if (typeof p === 'string') return p;
    if (id === 'y24' && isChief(S)) return p.chief;
    return p[(S && S.path && p[S.path]) ? S.path : 'none'] || p.none;
  }
  function stName(i) {
    var S = cur;
    if (S && S.nameAt && S.nameAt[i] && i < S.si) return S.nameAt[i];
    var rk = S && i === S.si && S.rank ? S.rank : RANKS[BASE[i]];
    return T.rankNames[rk] + ' ' + postFor(S && i === S.si ? S : null, i);
  }
  var STAGES = ST0.map(function (st, i) {
    var x = {}; Object.keys(st).forEach(function (k) { x[k] = st[k]; });
    Object.defineProperty(x, 'name', { enumerable: true, get: function () { return stName(i); } });
    if (st.goal2) ['goal', 'opens'].forEach(function (k) { Object.defineProperty(x, k, { enumerable: true, get: function () { return cur && rankI(cur) === 4 && cur.path !== 'inv' ? st[k] : st[k + '2']; } }); }); // 마지막 해: 지구대장이 아니면 다른 글
    return x;
  });

  /* 신고 제목은 계급 단계마다. 다시 온 신고는 pack 이 제목을 붙여 넣는다 */
  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k])); delete t.titles;
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { var L = D.TITLES_BY_TIER[k]; return L[Math.min(L.length - 1, tierOf(cur))]; } });
    /* 빨리 처리 체력 1인 일: 비번·휴무 주(엔진이 체력을 0.5~0.7배)에 줄이는 물건·노하우가 겹치면 0으로 반올림되어 '체력 −0'이 보였다. 그 주에만 2로 셈(보이는 값은 −1) */
    var q0 = D.TASKS[k].quick && D.TASKS[k].quick.hp;
    if (q0 && q0 > -2) Object.defineProperty(t.quick, 'hp', { enumerable: true, get: function () { var S = cur; return S && S.res && S.flags && shiftAt(S, S.w || 0) !== 'day' && shiftAt(S, S.w || 0) !== 'night' ? -2 : q0; } });
    TASKS[k] = t;
  });

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST0, c.from || 1); if (c.until) x.untilStage = K.fromYear(ST0, c.until); delete x.until; return x; });
  function optMod(o) { var m = { rate: o.mod || {}, gain: o.gainMod || {}, cost: o.cost || {}, regen: o.regen || 0 }; return m; }
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }); }
  var WORK_FROM = K.fromYear(ST0, D.ASSIGN_META.work.from), PROMO_FROM = K.fromYear(ST0, D.ASSIGN_META.promo.from);
  var PROMOS = D.PROMOS.map(function (o) { var x = Object.assign({}, o); if (o.id === 'exam') x.gainMod = { study: 0.35 }; return x; });
  var WARN = D.WARN_EVENTS.map(function (e) {
    var x = Object.assign({}, e), w = e.when || {}, g = w.work ? 'work' : 'promo', o = w[g], from = g === 'work' ? WORK_FROM : PROMO_FROM;
    x.week = K.w0(w.week); x.cond = function (S) { return S.si >= from && S.assign[g] === o && (g !== 'work' || o !== 'inside' || !!S.flags.inside) && !(e.local && (S.path === 'inv' || S.path === 'riot')); };
    return x;
  });

  /* ---------- 선택지 손질: 덮은 선택은 "나중에 p% 평정 −n"으로 보이게(실제 셈은 감찰 점검에서 한 번) ---------- */
  function prep(c) {
    var x = Object.assign({}, c);
    if (c.cover) x.out = [{ p: c.cover.p, delay: 999, fx: { eval: c.cover.eval } }, { p: Math.round((1 - c.cover.p) * 100) / 100, delay: 999, fx: {} }];
    if (c.cover && !x.note) x.note = '드러나면 징계 · 징계 둘이면 징계 퇴직(판이 끝남)';
    if (c.honest && !c.hret) x.out = (x.out || []).concat([{ p: 1, delay: 999, fx: { eval: B.honestEval } }]); // hret: 감찰 평정 대신 다른 것이 돌아오는 정직한 선택(돌아오는 것은 out·note·flag 에 보임)
    if (c.wait && !x.note) x.note = '기다리는 신고 마감 1주 당겨짐';
    return x;
  }
  function prepD(d) { var x = Object.assign({}, d); if (d.choices) x.choices = d.choices.map(prep); return x; }
  var DLG = K.timed(ST0, D.DILEMMAS.filter(function (d) { return d.year !== 99; })).map(prepD)
    .concat(D.DILEMMAS.filter(function (d) { return d.year === 99; }).map(function (d) { var x = prepD(d); x.stage = 'never'; x.week = -1; delete x.year; return x; }));
  /* 길마다 오는 딜레마: 길 검사를 붙여 딜레마로 */
  K.timed(ST0, D.PATH_DLG).forEach(function (d) {
    var x = prepD(d), p = d.path, c0 = d.cond;
    x.cond = function (S) { return S.path === p && (!c0 || c0(S)); };
    DLG.push(x);
  });
  /* 6년 전 이력서를 낸 사람이 자기 쪽 선택을 많이 했을 때만 두 번째 연락이 온다 */
  (function () { var d = find(DLG, 'p_offer12'); if (d) d.cond = function (S) { return !!S.flags.jobLook && (S.selfRate || 0) >= 0.45; }; })();

  function need(p) {
    var n = p.need; if (!n) return null;
    if (p.id === 'inv') return { text: n.text, now: function (S) { return S.invOk ? '합격' : S.invOk === false ? '불합격' : '안 봄'; }, ok: function (S) { return !!S.invOk; } };
    return { text: n.text, now: function (S) { return T.hp + ' ' + Math.round(S.res.hp); }, ok: function (S) { return S.res.hp >= n.hp; } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p), m = p.mod || {};
    var gm = Object.assign({}, m.gainMul || {}); if (m.skillRate) gm.skill = m.skillRate;
    x.mod = { gainMul: gm, gain: {}, rate: {}, regen: m.regen || 0 };
    x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p); x.events = [];
    return x;
  });

  var FLAGS = Object.assign({}, D.FLAGS, {
    y_planShop: { rate: { c1: 0.85, home: 1.2 } }, y_planHouse: { rate: { home: 0.8, c1: 1.15 } }, y_planSchool: { rate: { road: 0.7, drunk: 1.2 } }
  });
  delete FLAGS.y_plan;

  /* 바닥 면담: 단계 글 가운데 아직 안 쓴 것부터 */
  function lowText(l, S) {
    var list = l.texts[tierOf(S)], used = (S && S.lowUsed) || [];
    return list.filter(function (t) { return used.indexOf(t) < 0; })[0] || list[(S ? S.si : 0) % list.length];
  }
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts;
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur; if (S && S.queue && S.queue[0] && S.queue[0].kind === 'low' && S.queue[0].t) return S.queue[0].t; return lowText(l, S); } });
    return x;
  });

  /* 근무 주기: 엔진이 주마다 읽는다(내근이 받아들여진 해는 야간이 없다) */
  var CYC = ['day', 'night', 'off', 'rest'], CYC_IN = ['day', 'day', 'off', 'rest'];
  var CAL = { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: [], sems: [{ at: 0 }, { at: 24 }] };
  Object.defineProperty(CAL, 'shift', { enumerable: true, get: function () { return { cycle: cur && cur.flags && cur.flags.inside ? CYC_IN : CYC, weeks: D.SHIFT.weeks }; } });
  function shiftAt(S, w) { var c = S.flags && S.flags.inside ? CYC_IN : CYC; return c[((w % 4) + 4) % 4]; }

  var P = {
    id: 'police', save: 'jobtycoon.police', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: CAL,
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'cit', name: T.cit, icon: 'heart', max: 100, start: 50 },
      { id: 'team', name: T.team, icon: 'team', max: 100, start: 50 },
      { id: 'eval', name: T.eval, icon: 'star', max: 100, start: 50, carry: { base: B.evalBase, k: 1 - B.evalCarry } }
    ],
    CNT: [{ id: 'rcl', name: T.rcl, icon: 'bell', start: 0, unit: '건' }, { id: 'edu', name: T.edu, icon: 'run', start: 0, unit: '건' }, { id: 'study', name: T.study, icon: 'cap', start: 0, unit: '' },
      { id: 'inv', name: T.inv, icon: 'book', start: 0, unit: '' }, { id: 'cases', name: T.cases, icon: 'doc', start: 0, unit: '건' }, { id: 'stood', name: T.stood, icon: 'flag', start: 0, unit: '건' }],
    STAGES: STAGES,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      regen: 2.4, vacRegen: 2.4, stageRegen: B.stageRegen, taskDue: 7,
      pendingStress: B.pendingStress, rates: B.rates, monthBusy: B.monthBusy,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 0.95,
      rateMul: 1.0, rateCap: 0.62, pileAt: 2, termGain: 1, overStress: 0, overSteps: [1, 3, 6, 10], autoWait: 2, autoGood: 60, autoCards: 1, autoGoalW: 1.5,
      drift: { ids: ['cit', 'team', 'eval'], to: 55, rate: 0.02, late: [['y16', 0.03]] },
      dlgMul: [['y9', 1.2], ['y16', 1.4], ['y24', 1.5]],
      missMul: 1.1, cardMul: 1.0, overlapFrom: 4, overlapRate: 0.15, slots: 3, tutFx: { hp: -1, skill: 2 }, low: []
    },
    TASKS: TASKS,
    TUTORIAL: D.TUTORIAL, TUT_WEEKS: 4,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'work', label: T.workLabel, opts: opts(D.WORKS), first: D.ASSIGN_META.work.first, fromStage: WORK_FROM, now: T.workNow },
      { id: 'promo', label: T.promoLabel, opts: opts(PROMOS), first: D.ASSIGN_META.promo.first, fromStage: PROMO_FROM, now: T.promoNow }
    ] },
    FLAGS: FLAGS,
    WARN_EVENTS: WARN,
    DILEMMAS: DLG,
    EVENTS: K.timed(ST0, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST0, D.FORK.year), week: K.w0(D.FORK.week), head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 근무 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: LOW,
    hooks: {}
  };
  var H = P.hooks, FORK_SI = K.fromYear(ST0, D.FORK.year);
  P.night = function (S) { return !!S && shiftAt(S, S.w) === 'night'; };

  /* ---------- 성향: 고른 횟수 ÷ 그 성향 선택지가 있었던 창 수 ---------- */
  var LEANS = ['rule', 'cit', 'team', 'perf', 'self'];
  function lean(S, k, list) {
    S.lean = S.lean || {}; S.leanOpp = S.leanOpp || {};
    if (list) { var seen = {}; list.forEach(function (c) { if (c.lean && !seen[c.lean]) { seen[c.lean] = 1; S.leanOpp[c.lean] = (S.leanOpp[c.lean] || 0) + 1; } }); }
    if (k) S.lean[k] = (S.lean[k] || 0) + 1;
    S.selfRate = (S.leanOpp.self || 0) >= 4 ? (S.lean.self || 0) / S.leanOpp.self : 0;
  }
  function topLean(S) {
    var L = S.lean || {}, O = S.leanOpp || {}, tot = 0, vs = [];
    LEANS.forEach(function (k) { tot += L[k] || 0; vs.push([k, ((L[k] || 0) + 2) / ((O[k] || 0) + 6)]); });
    vs.sort(function (a, b) { return b[1] - a[1]; });
    return tot >= 4 && vs[0][1] - vs[1][1] >= 0.07 ? vs[0][0] : null;
  }
  function addCover(S, c) { S.covers.push({ what: c.cover.what, p: c.cover.p, eval: c.cover.eval, si: S.si, w: S.w }); }

  /* ---------- 손에 있는 일 ---------- */
  function addTask(S, A, k, title, extra) {
    var m = A.mods(), due = P.BAL.taskDue + m.due + (m.dueTask[k] || 0);
    var t = { id: ++S.tid, k: k, title: title, due: due, left: due, big: 0 };
    if (extra) Object.keys(extra).forEach(function (x) { t[x] = extra[x]; });
    S.tasks.push(t); S.spw = S.w; return t;
  }
  function taskFx(S, A, t, mode) {
    var fx = JSON.parse(JSON.stringify(D.TASKS[t.k][mode])); delete fx.risk;
    var m = A.mods(), sh = A.shift();
    fx.hp = Math.round((D.TASKS[t.k][mode].hp || 0) * (m.cost[t.k] || 1) * (sh ? Math.max(0.5, sh.cost) : 1) * 10) / 10;
    return fx;
  }
  function pullTask(S, id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks.splice(i, 1)[0]; return null; }
  function getTask(S, id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks[i]; return null; }

  /* ---------- 다시 온 신고 ---------- */
  function placeFor(S, A, k) {
    var L = RC.places[k] || RC.places.home;
    return L[Math.floor(A.rnd() * L.length)];
  }
  function schedRecall(S, A, t, why) {
    var kind = t.k === 're' ? (t.rk || 'home') : t.k, place = t.place || placeFor(S, A, kind);
    if ((S.stopPl || {})[place]) return;
    var at = S.w + B.recallMin + Math.floor(A.rnd() * (B.recallMax - B.recallMin + 1));
    if (at >= 47) return; // 다음 해로 넘기지 않는다
    S.rq.push({ at: at, k: kind, place: place, why: why });
  }
  function runRecall(S, A) {
    var keep = [];
    S.rq.forEach(function (r) {
      if (r.at > S.w) { keep.push(r); return; }
      if (S.tasks.length >= 3 || S.sick || S.w < (S.calm || 0)) { r.at = S.w + 1; if (r.at < 47) keep.push(r); return; }
      S.placeN[r.place] = (S.placeN[r.place] || 0) + 1;
      A.fx({ rcl: 1 });
      if (r.k === 'home') S.homeRe = (S.homeRe || 0) + 1;
      var n = S.placeN[r.place];
      var sk = tierOf(S) >= 3 ? 'lead' : r.k; S.sameN = S.sameN || {};
      if (n >= 2 && (r.k === 'home' || r.k === 'drunk') && (S.yr.same || 0) < B.recallMax2 && !S.queue.length && (S.sameN[sk] || 0) < RC.same[sk].length) {
        S.yr.same = (S.yr.same || 0) + 1;
        A.queue({ kind: 'custom', id: 'same', data: { place: r.place, k: r.k, n: S.yr.same, i: S.sameN[sk] || 0, t: tierOf(S) } });
        S.sameN[sk] = (S.sameN[sk] || 0) + 1;
        return;
      }
      addTask(S, A, 're', fill(RC.title, { place: r.place }), { place: r.place, rk: r.k });
      A.news(fill(T.recallNews, { place: r.place, prev: r.why === 'miss' ? T.recallMiss : T.recallQuick }), 'bad');
    });
    S.rq = keep;
  }
  function sameView(S, d) {
    var L = RC.same, list = d.t >= 3 ? L.lead : L[d.k], txt = list[Math.min(list.length - 1, d.i || 0)];
    var ch = L.choices[d.k].map(function (c) {
      var x = { label: c.label, fx: Object.assign({}, c.fx), lean: c.lean };
      if (c.honest) x.honest = true;
      if (c.stop) x.note = '이곳 다시 오는 신고가 줄어듦'; else if (c.again) x.note = '이곳에서 또 신고가 올 수 있음';
      if (c.risk) x.out = [{ p: c.risk.p, delay: 3, fx: { eval: c.risk.eval } }, { p: 1 - c.risk.p, fx: {} }];
      if (c.spawn) x.spawn = [c.spawn];
      return prep(x);
    });
    return { title: L.head, tag: T.rcl, text: fill(txt, { place: d.place }), choices: ch };
  }
  function sameChoose(S, d, a, A) {
    var v = sameView(S, d), src = RC.same.choices[d.k][a || 0], c = v.choices[a || 0], res = A.fx(c.fx), lines = [];
    lean(S, c.lean, v.choices);
    if (c.honest) { S.honest = (S.honest || 0) + 1; if (!src.hret) S.honestE = (S.honestE || 0) + 1; }
    if (c.spawn) A.spawn(c.spawn[0]);
    if (src.stop && A.rnd() < src.stop) S.stopPl[d.place] = 1;
    if (src.again && A.rnd() < src.again) schedRecall(S, A, { k: d.k, place: d.place }, 'quick');
    if (src.risk && A.rnd() < src.risk.p) { A.later({ at: S.w + 3, fx: { eval: src.risk.eval }, news: RC.same.riskNews }); }
    return { fx: res, lines: lines };
  }

  /* ---------- 「동시 신고」 창 ---------- */
  function dualKind(S) { return S.path === 'inv' && S.si >= 4 ? 'inv' : S.path === 'riot' && S.si >= 4 ? 'riot' : 'call'; }
  function dualView(S, d, A) {
    var a = getTask(S, d.a) || { k: d.ak, title: d.at }, b = getTask(S, d.b) || { k: d.bk, title: d.bt }, t = d.t, o = { a: a.title, b: b.title };
    var ga = taskFx(S, A, a, 'good'), gb = taskFx(S, A, b, 'good'), qa = taskFx(S, A, a, 'quick'), qb = taskFx(S, A, b, 'quick');
    function sum(x, y) { var r = {}; [x, y].forEach(function (f) { Object.keys(f).forEach(function (k) { if (typeof f[k] === 'number') r[k] = Math.round(((r[k] || 0) + f[k]) * 10) / 10; }); }); return r; }
    var kd = dualKind(S), ch;
    if (kd === 'inv') {
      ch = [
        { label: fill(DU.inv.first, o), fx: sum(ga, { cit: 2, eval: -1 }), note: '나머지 하나 1주 당겨짐', lean: 'cit', act: 'a' },
        { label: fill(DU.inv.second, o), fx: sum(gb, { eval: 2, cit: -1 }), note: '나머지 하나 1주 당겨짐', lean: 'perf', act: 'b' },
        { label: DU.inv.split, fx: sum(qa, qb), note: '보완 요구가 올 수 있음', lean: 'self', act: 'split' }
      ];
      return { title: DU.inv.head, tag: T.cases, text: fill(DU.inv.text[d.i || 0], o), choices: ch };
    }
    if (kd === 'riot') {
      ch = [
        { label: DU.riot.rest, fx: { team: 3, eval: -1 }, out: [{ p: 0.3, fx: { eval: -3 }, news: '쉬는 사이 투입 지시가 와서 인원이 모자랐습니다.' }, { p: 0.7, fx: {} }], lean: 'team', act: 'both' },
        { label: DU.riot.hold, fx: { eval: 3, team: -3, hp: -3 }, lean: 'perf', act: 'both' },
        { label: DU.riot.self, fx: { hp: -7, team: 2 }, lean: 'cit', act: 'both' }
      ];
      return { title: DU.riot.head, tag: T.stood, text: fill(DU.riot.text[d.i || 0], o), choices: ch };
    }
    var c1a = a.k === 'c1', c1b = b.k === 'c1';
    ch = [
      { label: fill(DU.first, o), fx: ga, note: '나머지 하나 1주 당겨짐' + (c1b && !c1a ? ' · ' + DU.order : ''), lean: c1a || !c1b ? 'rule' : 'cit', act: 'a' },
      { label: fill(DU.second, o), fx: gb, note: '나머지 하나 1주 당겨짐' + (c1a && !c1b ? ' · ' + DU.order : ''), lean: c1b && !c1a ? 'rule' : 'cit', act: 'b' },
      { label: DU.split[t], fx: sum(qa, qb), note: '같은 곳에서 다시 올 수 있음', lean: 'self', act: 'split' }
    ];
    if (t === 1) ch.push({ label: DU.help, fx: sum(ga, { team: -4 }), note: '하나는 옆 팀이 맡음', lean: 'team', act: 'help', when: S.res.team >= 45 });
    if (t === 2) ch.push({ label: DU.junior, fx: sum(ga, { skill: 1 }), note: '하나는 후배가 맡음', out: [{ p: 0.3, fx: { eval: -4 }, spawn: ['paper'], news: DU.junMiss }, { p: 0.7, fx: { team: 2 } }], lean: 'team', act: 'help' });
    if (t === 3) ch.push({ label: DU.me, fx: sum(ga, { hp: -4, team: 2 }), note: '하나는 팀원이 맡음', lean: 'cit', act: 'help' });
    if (t >= 4) ch.push({ label: DU.near, fx: { cit: 1, eval: -2, team: 1 }, note: '옆 지구대와 나눔', lean: 'team', act: 'both' });
    ch = ch.filter(function (c) { return c.when !== false; });
    var tx = fill(DU.text[t][d.i || 0], o);
    if (shiftAt(S, S.w) !== 'night') tx = tx.replace('야간 순찰 중 ', '순찰 중 ').replace('비가 오는 밤, ', '비가 오는 날, ').replace('새벽 세 시, ', ''); // v18: 야간 주가 아니면 밤 글을 쓰지 않는다
    return { title: DU.head[t], tag: '112', text: tx, choices: ch };
  }
  function dualChoose(S, d, a, A) {
    var v = dualView(S, d, A), c = v.choices[a || 0] || v.choices[0], lines = [];
    lean(S, c.lean, v.choices);
    var res = A.fx(c.fx);
    var ta = getTask(S, d.a), tb = getTask(S, d.b);
    if (c.act === 'a') { pullTask(S, d.a); if (tb) tb.left -= 1; S.yr.good++; }
    else if (c.act === 'b') { pullTask(S, d.b); if (ta) ta.left -= 1; S.yr.good++; }
    else if (c.act === 'split') {
      [ta, tb].forEach(function (t) { if (!t) return; pullTask(S, t.id); S.yr.quick++; if (B.recallP[t.k] && A.rnd() < B.recallP[t.k] * A.mods().risk) schedRecall(S, A, t, 'quick'); });
      if (dualKind(S) === 'inv' && A.rnd() < 0.3) { A.later({ at: S.w + 3, k: 'case', news: TASKS.case.quick.risk.news }); }
    } else if (c.act === 'help') { pullTask(S, d.a); pullTask(S, d.b); S.yr.good++; }
    else if (c.act === 'both') { pullTask(S, d.a); pullTask(S, d.b); }
    if (c.out) { var o = A.rnd() < c.out[0].p ? c.out[0] : c.out[1]; A.fx(o.fx).forEach(function (x) { res.push(x); }); if (o.spawn) A.spawn(o.spawn[0]); if (o.news) lines.push(o.news); }
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  H.custom = {
    same: { view: function (S, d) { bind(S); return sameView(S, d); }, choose: sameChoose, auto: function () { return 1; } },
    dual: { view: function (S, d, A) { bind(S); return dualView(S, d, A); }, choose: dualChoose, auto: function (S) { return S.res.hp >= 55 ? 0 : 2; } }
  };
  function tryDual(S, A) {
    var kd = dualKind(S), ks = kd === 'inv' ? ['case'] : kd === 'riot' ? ['stand'] : CALLS;
    var ts = S.tasks.filter(function (t) { return !t.over && ks.indexOf(t.k) >= 0; }).sort(function (a, b) { return a.left - b.left; });
    if (ts.length < 2) return false;
    if ((S.yr.dual || 0) >= B.dualMax || S.w - (S.yr.dualW === undefined ? -99 : S.yr.dualW) < B.dualGap) return false;
    var key = kd === 'call' ? 't' + tierOf(S) : kd, list = kd === 'call' ? DU.text[tierOf(S)] : DU[kd].text; S.dualN = S.dualN || {};
    if ((S.dualN[key] || 0) >= list.length) return false; // 같은 글로 두 번 오지 않게
    S.yr.dual = (S.yr.dual || 0) + 1; S.yr.dualW = S.w;
    A.queue({ kind: 'custom', id: 'dual', data: { a: ts[0].id, b: ts[1].id, ak: ts[0].k, bk: ts[1].k, at: ts[0].title, bt: ts[1].title, k: S.yr.dual, i: S.dualN[key] || 0, t: tierOf(S) } });
    S.dualN[key] = (S.dualN[key] || 0) + 1;
    return true;
  }

  /* ---------- 승진 ---------- */
  function promoP(S, kind) {
    var p = 0, c;
    if (kind === 'exam') {
      c = B.exam; p = c.base + Math.min(60, (S.cnt.study || 0)) * c.study + (lv(S) - 3) * c.lv + c.col * Math.min(2, S.collapses || 0);
      if (S.flags.y_swapped) p -= 0.1;
    } else if (kind === 'review') {
      c = B.review; p = S.res.eval >= c.at ? Math.min(c.max, 0.15 + (S.res.eval - c.at) * c.per) : 0;
    } else if (kind === 'chief') {
      c = B.chief; p = c.base + (S.res.eval - 60) * c.eval + (S.res.team - 50) * c.team + c.col * Math.min(2, S.collapses || 0);
      if (S.flags.moved20) p += 0.08;
    } else if (kind === 'inv') {
      c = B.invExam; p = c.base + Math.min(40, S.cnt.inv || 0) * c.inv + (lv(S) - 3) * c.lv;
    }
    if (S.block > 0 && kind !== 'inv') p -= 0.15;
    return clamp(p, kind === 'review' && p <= 0 ? 0 : 0.03, 0.9);
  }
  /* 올해 끝에 보는 것: 4·9년차 끝 승진(시험·심사), 20년차 끝 경감 심사 */
  function earlyKind(S) {
    var y = yearOf(S); if (!(y === 4 || y === 9) || S.si < PROMO_FROM) return null;
    var nb = BASE[S.si + 1]; if (S.rankI > nb) return null;
    return S.assign.promo === 'exam' ? 'exam' : 'review';
  }
  function rankStep(S, A) {
    var y = yearOf(S), from = S.rankI, to = Math.max(S.rankI, BASE[Math.min(BASE.length - 1, S.si + 1)]), how = null, msg = null;
    var ek = earlyKind(S);
    if (ek) {
      var ok = A.rnd() < promoP(S, ek);
      if (ok && to === from) { to = from + 1; how = ek === 'exam' ? T.promoExam : T.promoReview; }
      else if (!ok) msg = ek === 'exam' ? T.examFail : (S.res.eval >= B.review.at ? T.reviewFail : null);
    }
    if (y === 20 && S.rankI === 3) {
      var cok = A.rnd() < promoP(S, 'chief');
      if (cok) { to = 4; how = 'chief'; } else msg = T.chiefNo;
    }
    to = Math.min(from + 1, to);
    if (to > from && S.block > 0) { S.block--; to = from; msg = T.promoBlocked; how = null; }
    S.rankI = to;
    var lines = [];
    if (msg) lines.push(msg);
    if (to > from) lines.push(how === 'chief' ? T.chiefOk : how ? fill(T.promoEarly, { how: how, r: T.rankNames[RANKS[to]] }) : fill(T.promoKeep, { r: T.rankNames[RANKS[to]] }));
    if (lines.length) { A.queue({ kind: 'note', head: T.promoHead, text: lines.join(' ') }); A.news(lines[lines.length - 1], to > from ? 'good' : 'bad'); }
  }
  function setEnd(S, k) {
    if (S.endKind) return;
    S.endKind = k; S.endY = yearOf(S); S.endNow = 1;
  }

  /* ---------- 감찰 점검 ---------- */
  function audit(S, A) {
    var due = S.covers.filter(function (c) { return !c.done && (c.si < S.si || c.w < S.w); }), lines = [];
    due.forEach(function (c) {
      c.done = 1;
      if (A.rnd() < c.p) { S.found = (S.found || 0) + 1; S.block = (S.block || 0) + 1; A.fx({ eval: c.eval, disc: 1 }); lines.push(fill(T.auditFound, { what: c.what })); }
    });
    var h = Math.min(2, (S.honestE || 0) - (S.honestPaid || 0));
    if (h > 0) { S.honestPaid = (S.honestPaid || 0) + h; A.fx({ eval: B.honestEval * h }); lines.push(T.auditHonest); }
    if (lines.length) A.queue({ kind: 'note', head: T.auditHead, text: lines.join(' ') });
    else A.news(T.auditClean, 'info');
  }

  /* ---------- 흐름 ---------- */
  H.start = function (S) {
    S.rankI = 0; S.rank = 'p0'; S.lean = {}; S.leanOpp = {}; S.covers = []; S.found = 0; S.honest = 0; S.honestE = 0; S.honestPaid = 0; S.block = 0; S.doneAll = 0;
    S.calm = S.calmOpen = 6;
    S.nameAt = {}; S.rq = []; S.placeN = {}; S.stopPl = {}; S.homeRe = 0; S.home = 'one';
    bind(S);
  };
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^y_|^st\d$|^pc_|^w_|^calm$|^inside$/.test(f)) delete S.flags[f]; });
    var y = yearOf(S), ph = y <= 2 ? 0 : y <= 6 ? 1 : y <= 12 ? 2 : y <= 20 ? 3 : 4;
    S.flags['st' + ph] = true; S.flags.pol = true;
    S.flags[S.path === 'inv' ? 'pc_inv' : S.path === 'riot' ? 'pc_riot' : 'pc_none'] = true;
    if (S.si === 0) S.flags.calm = true;
    var rk = RANKS[S.rankI]; if (rk !== S.rank) { S.rank = rk; S.rankUpSi = S.si; }
    S.nameAt[S.si] = stName(S.si);
    S.rq = []; S.yr.dual = 0; S.yr.same = 0;
    if (S.flags.hpCap) S.res.hp = Math.min(90, S.res.hp);
    if (S.si > 0) S.openLines.push([T.rankNow, T.rankNames[S.rank]]);
    if (S.si > FORK_SI && !S.path) A.queue({ kind: 'cross' });
  };
  H.tut = function (S, t, A) { if (S.si === 0 && !S.calm) S.calm = S.calmOpen = 6; if (S.tut >= D.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good'); };
  H.afterFx = function (S) { if (S.flags && S.flags.hpCap && S.res.hp > 90) S.res.hp = 90; };
  H.task = function (S, t, mode, A) {
    bind(S);
    if (mode === 'quick' && B.recallP[t.k] && A.rnd() < B.recallP[t.k] * A.mods().risk) schedRecall(S, A, t, 'quick');
    if (mode === 'good' && (CALLS.indexOf(t.k) >= 0 || t.k === 'case')) {
      var w = S.tasks.filter(function (x) { return !x.over; }).sort(function (a, b) { return a.left - b.left; })[0];
      if (w) { w.left -= 1; A.news(fill(T.waitNews, { t: w.title }), 'info'); }
    }
  };
  H.week = function (S, A) {
    bind(S);
    S.lowUsed = S.lowUsed || []; S.queue.forEach(function (q) { if (q.kind === 'low' && !q.t) { q.t = lowText(D.LOW.filter(function (l) { return l.res === q.id; })[0], S); S.lowUsed.push(q.t); } });
    var y = yearOf(S);
    // 다음 주 근무에 따라 오는 신고가 달라진다
    var nx = shiftAt(S, S.w + 1); delete S.flags.w_night; delete S.flags.w_off;
    if (nx === 'night') S.flags.w_night = true; else if (nx === 'off') S.flags.w_off = true;
    if (S.flags.calm && S.w >= 4 + 13) delete S.flags.calm;
    // 내근 신청은 해 첫 주에 한 번 정해진다
    if (S.assign.work === 'inside' && S.si >= WORK_FROM && S.yr.inside === undefined) {
      S.yr.inside = A.rnd() < B.insideP ? 1 : 0;
      if (S.yr.inside) S.flags.inside = true;
      A.news(S.yr.inside ? T.insideOk : T.insideNo, S.yr.inside ? 'good' : 'info');
    }
    if (S.cards.indexOf('pt') >= 0) S.flags.ptFit = true;
    if (S.calmOpen !== undefined && S.calm === S.calmOpen) S.calm = 0;
    if (S.si === 0 && B.eduWeeks.indexOf(S.w) >= 0) A.spawn('train'); // 시보 기간 직무교육 일정
    // 시보 첫 넉 달은 신고가 정해진 주에 온다(손을 떼면 쓰러지는 시간이 판마다 같게). 그 뒤부터 무작위
    if (S.si === 0 && S.w >= 4 && S.w < B.openEnd) { if (B.openCalls[S.w]) A.spawn(B.openCalls[S.w]); if (!S.calm) S.calm = S.calmOpen = S.w + 2; }
    // 놓친 신고는 같은 곳에서 다시 온다
    S.tasks.forEach(function (t) { if (t.over && !t.rqd) { t.rqd = 1; if (B.recallP[t.k] !== undefined && A.rnd() < B.missP) schedRecall(S, A, t, 'miss'); } });
    runRecall(S, A);
    var free = !S.queue.length && !S.sick && !A.tutOn();
    if (free && !S.path && S.si === FORK_SI && S.w > P.CROSS.week && !S.sick) { A.queue({ kind: 'cross' }); free = false; } // 쉬는 동안 갈림길 주가 지나갔으면
    if (free && S.w >= 3 && tryDual(S, A)) free = false;
    // 조건이 되면 오는 딜레마
    if (free && y === 2 && !S.fired['d:p_break'] && S.w >= 6 && shiftAt(S, S.w) === 'off') { S.fired['d:p_break'] = 1; A.queue({ kind: 'dilemma', id: 'p_break' }); free = false; }
    if (free && (y === 16 || y === 20) && !S.fired['d:t_body'] && S.w >= 5 && (S.collapses || 0) >= 2) { S.fired['d:t_body'] = 1; A.queue({ kind: 'dilemma', id: 't_body' }); }
    // 수사경과 선발시험(6년차 7월)
    if (y === 6 && S.w === K.w0(16) && S.invOk === undefined) {
      if ((S.cnt.inv || 0) >= 1) { S.invOk = A.rnd() < promoP(S, 'inv'); A.queue({ kind: 'note', head: T.invHead, text: S.invOk ? T.invOk : T.invNo }); }
      else { S.invOk = false; A.news(T.invNone, 'info'); }
    }
    if (y >= B.auditFrom && S.w === K.w0(B.auditWeek)) audit(S, A);
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    lean(S, c.lean, d.choices);
    if (c.honest) { S.honest = (S.honest || 0) + 1; if (!c.hret) S.honestE = (S.honestE || 0) + 1; }
    if (c.cover) addCover(S, c);
    if (c.home) S.home = c.home;
    if (c.wait) { var w = S.tasks.filter(function (x) { return !x.over; }).sort(function (a2, b2) { return a2.left - b2.left; })[0]; if (w) w.left -= c.wait; }
    if (c.flag === 'parental') S.block = (S.block || 0) + 1;
    if (c.plan) S.flags['y_plan' + c.plan.charAt(0).toUpperCase() + c.plan.slice(1)] = true;
    if (c.toPath) { S.path = c.toPath; delete S.flags.pc_inv; delete S.flags.pc_riot; delete S.flags.pc_none; S.flags[S.path === 'inv' ? 'pc_inv' : S.path === 'riot' ? 'pc_riot' : 'pc_none'] = true; }
    if (c.end) setEnd(S, c.end);
  };
  H.cross = function (S, p) {
    delete S.flags.pc_none; S.flags[p.id === 'inv' ? 'pc_inv' : p.id === 'riot' ? 'pc_riot' : 'pc_none'] = true;
  };
  H.yearClose = function (S, A) {
    var y = yearOf(S);
    if (!S.yr.doneAdded) { S.yr.doneAdded = 1; S.doneAll = (S.doneAll || 0) + (S.yr.good || 0); S.lastGood = S.yr.good || 0; }
    if (S.si === 0) {
      S.probOk = S.yr.goal === 'ok';
      if (!S.probOk) S.block = (S.block || 0) + 1;
      A.queue({ kind: 'note', head: T.rankNames.p0, text: S.probOk ? T.probOk : T.probLate });
    }
    if ((S.found || 0) >= 2 && y >= B.discFrom) { S.endKind = null; setEnd(S, 'disc'); }
    if (!S.endNow && S.si < STAGES.length - 1) rankStep(S, A);
    if (S.si >= STAGES.length - 1 && !S.endKind) S.endKind = endKindOf(S);
  };
  H.skip = function (S, n, info, lines, habit, A) {
    var to = STAGES.indexOf(info.to), rk = RANKS[S.rankI];
    if (rk !== S.rank) lines.push([T.rankNow, T.rankNames[rk]]);
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    var pay = P.MORE && P.MORE.WALLET ? Math.round(P.MORE.WALLET.perYear(S) * B.skipCoin * n) : 0;
    if (pay) S.coin = Math.round((S.coin || 0) + pay);
    ['cases', 'stood', 'edu'].forEach(function (k) { S.cnt[k] = (S.cnt[k] || 0) + Math.round(yrN(S, k) * 0.8 * n); });
    S.doneAll = (S.doneAll || 0) + Math.round((S.lastGood || 0) * 0.8 * n); // 건너뛴 해의 끝까지 처리한 신고
    void to;
  };

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) { var y = yearOf(S); if (x.local && (S.path === 'inv' || S.path === 'riot')) return false; return !(x.y && (y < x.y[0] || y > x.y[1])); }
  Object.keys(D.LETTERS).forEach(function (grp) {
    var g = D.LETTERS[grp];
    ['high', 'mid', 'low'].forEach(function (band) {
      (g[band] || []).forEach(function (x) {
        LET.push({ text: x.t, ok: function (S) { var v = S.res[grp], b = v >= 65 ? 'high' : v >= 40 ? 'mid' : 'low'; return b === band && letOk(x, S); } });
      });
    });
  });
  Object.keys(D.LETTER_TAGS || {}).forEach(function (tag) {
    (D.LETTER_TAGS[tag] || []).forEach(function (x) {
      LET.push({ text: x.t, ok: function (S) {
        if (!letOk(x, S)) return false;
        if (tag === 'tired') return tired(S);
        if (tag === 'rcl') return yrN(S, 'rcl') >= 4;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  function gradeOf(v) { return T.grades[v >= 80 ? 3 : v >= 60 ? 2 : v >= 40 ? 1 : 0]; }
  H.yearRows = function (S) {
    var r = [[T.rankNow, T.rankNames[S.rank]], [T.yearGrade, gradeOf(S.res.eval)], [T.yearRcl, yrN(S, 'rcl') + '건'], [T.yearDone, (S.yr.good || 0) + '건']];
    if (S.path === 'inv') r.push([T.cases, yrN(S, 'cases') + '건']);
    if (S.path === 'riot') r.push([T.stood, yrN(S, 'stood') + '건']);
    return r;
  };
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var p = S.path && find(paths, S.path), wk = S.si >= WORK_FROM ? find(D.WORKS, S.assign.work) : null;
    return [postFor(S, S.si), S.flags.inside ? '내근' : wk && wk.id === 'patrol' ? '교대 근무' : '', p && p.name].filter(Boolean).join(' · ');
  };
  function endKindOf(S) {
    if (S.endKind) return S.endKind;
    if (S.path === 'inv') return 'inv';
    if (isChief(S)) return 'chief';
    if (S.path === 'riot') return 'riot';
    return 'leader';
  }
  H.title = function (S) {
    var k = endKindOf(S), l = topLean(S), o = { r: T.rankNames[S.rank], y: S.endY || yearOf(S), p: l ? D.LEAN[l].pre : '' };
    if (k === 'disc' && l === 'rule') l = null;   // 덮은 기록이 드러나 떠난 사람에게 '기록을 남긴' 앞말은 맞지 않음
    return fill(l && D.TITLES_L[k] ? D.TITLES_L[k] : D.TITLES[k] || '', o);
  };
  H.endInfo = function (S) {
    var k = endKindOf(S), o = { y: S.endY || yearOf(S), n: S.found || 0 };
    var key = k === 'inv' && S.rank === 'p4' ? 'invChief' : k === 'quit' && (S.endY || 0) >= 24 ? 'quitLast' : k;
    var L = [], l = topLean(S);
    if (l && !(k === 'disc' && l === 'rule')) L.push(D.LEAN[l].line);
    if (S.flags.lastRecord) L.push(END.lastRecord);
    if (S.flags.mediaOpen) L.push(END.mediaOpen);
    if (k === 'inv' && S.flags.oldCase) L.push(END.oldCase);
    var rc = Math.round(S.cnt.rcl || 0); L.push(rc ? fill(END.rclN, { n: rc }) : END.rcl0);
    var cv = (S.covers || []).length; if (cv) L.push(fill(END.covers, { n: cv }));
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(fill(END.restN, { n: S.rests.length }));
    var pe = S.path === 'inv' && k !== 'inv' ? END.pathInv : S.path === 'riot' && k !== 'riot' ? END.pathRiot : S.path === 'local' && k !== 'leader' ? END.pathLocal : '';
    /* v24: 결말 글 = 길 결말 첫 문장 + 그 판에서 있었던 일(시작 조건·큰 선택·줄기·사람·올해 사정). 조각은 data.js D.END_BITS */
    var bits = (D.END_BITS || []).concat(pe ? [{ g: 'stem', id: 'path', pri: 1, text: pe }] : []);
    var C1 = C0 || root.FPCore;
    return { head: T.endHead, text: K.endCompose(P, S, { bits: bits, path: fill(END[key] || '', o), q: { stem: 2 }, fill: function (t) { return C1 ? C1.vFill(P, S, t) : t; }, who0: '' }), lines: L.slice(0, 3),
      rows: endRows(S, rc) };
  };
  /* 쌓인 기록: 끝까지 처리한 신고는 해마다 더한 값(+ 아직 닫지 않은 해), 사건·경비는 그 길을 걸었거나 1건 넘을 때만 */
  function endRows(S, rc) {
    var done = (S.doneAll || 0) + (S.yr && !S.yr.doneAdded ? (S.yr.good || 0) : 0), cs = Math.round(S.cnt.cases || 0), st = Math.round(S.cnt.stood || 0);
    var r = [[T.rankNow, T.rankNames[S.rank]], [T.yearDone, done + '건'], [T.rcl, rc + '건'], [T.edu, Math.round(S.cnt.edu || 0) + '건']];
    if (cs > 0 || S.path === 'inv') r.push([T.cases, cs + '건']);
    if (st > 0 || S.path === 'riot') r.push([T.stood, st + '건']);
    r.push([T.disc, (S.found || 0) + '회'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']);
    return r;
  };
  H.top = function () { return ['hp', 'cit', 'team', 'eval']; };
  function word(p) { return T.promoWords[p < 0.25 ? 0 : p < 0.55 ? 1 : 2]; }
  H.growth = function (S) {
    bind(S);
    var rows = [[T.rankNow, T.rankNames[S.rank] + ' · ' + postFor(S, S.si)], [T.skill, lv(S) + T.stage], [T.eval, gradeOf(S.res.eval) + ' ' + Math.round(S.res.eval)]];
    var ek = earlyKind(S);
    if (ek) rows.push([T.promoNext, (ek === 'exam' ? T.promoExam : T.promoReview) + ' · ' + word(promoP(S, ek))]);
    else if (yearOf(S) === 20 && S.rankI === 3) rows.push([T.promoNext, T.rankNames.p4 + ' · ' + word(promoP(S, 'chief'))]);
    if (yearOf(S) <= 6 && S.invOk === undefined && (S.cnt.inv || 0) > 0) rows.push([T.invHead, word(promoP(S, 'inv'))]);
    rows.push([T.rcl, yrN(S, 'rcl') + '건 · 모두 ' + Math.round(S.cnt.rcl || 0) + '건'], [T.edu, Math.round(S.cnt.edu || 0) + '건']);
    if ((S.cnt.study || 0) > 0) rows.push([T.study, Math.round(S.cnt.study) + '']);
    if (S.path === 'inv') rows.push([T.cases, Math.round(S.cnt.cases || 0) + '건']);
    if (S.path === 'riot') rows.push([T.stood, Math.round(S.cnt.stood || 0) + '건']);
    if (S.found) rows.push([T.disc, S.found + '회']);
    return rows;
  };
  H.dayOk = function (S, d) {
    if (d.needRankUp && S.rankUpSi !== S.si) return false;
    if (S.endKind && S.endNow && d.id.indexOf('promo') === 0) return false;
    return true;
  };
  H.whenSub = function (S, sub) { var r = T.rankNames[S.rank]; return r ? r + (sub ? '·' + sub.replace(/ 근무$/, '') : '') : sub; }; // fix3: 위 띠에 계급(근무 낱말은 줄임)
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, y = yearOf(S);
    sc.stage = S.si; sc.year = y; sc.rank = S.rank || 'p0'; sc.level = S.res && S.res.skill !== undefined ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    sc.room = S.path === 'inv' ? 'inv' : S.path === 'riot' ? 'riot' : isChief(S) ? 'chief' : rankI(S) >= 3 ? 'lead' : 'box';
    sc.home = S.home === 'fam' ? 'fam' : 'one';
    sc.kids = sc.home === 'fam' ? (y >= 12 ? 2 : y >= 6 ? 1 : 0) : 0;
    sc.lead = rankI(S) >= 3 ? 1 : 0; sc.senior = rankI(S) >= 2 ? 1 : 0;
    sc.cases = Math.min(10, Math.round((S.tasks || []).filter(function (t) { return t.k === 'case'; }).length * 2 + (cn.cases || 0) / 20));
    sc.cars = rankI(S) >= 3 ? 2 : 1;
    sc.shift = S.res ? shiftAt(S, S.w || 0) : 'night';
    var w = S.w || 0; sc.alert = w >= 36 && w <= 43 ? 1 : 0;
    var mo = D.MONTHS[Math.floor(Math.min(47, w) / 4)]; sc.winter = mo === 12 || mo === 1 || mo === 2 ? 1 : 0;
    sc.recall = Math.min(6, S.yr ? yrN(S, 'rcl') : 0);
    sc.calls = Math.min(6, (S.tasks || []).filter(function (t) { return CALLS.indexOf(t.k) >= 0; }).length);
    sc.mateQuit = S.flags && S.flags.yoonQuit ? 1 : 0;
    D.SCENE.forEach(function (o) {
      var wh = o.when; if (!wh) return;
      if ((wh.study && (cn.study || 0) >= wh.study) || (wh.edu && (cn.edu || 0) >= wh.edu) || (wh.honest && (S.honest || 0) >= wh.honest) || (wh.flag && (S.flags || {})[wh.flag])) sc[o.id] = 1;
    });
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  function gOf(id, S) { var g = D.GOALS[id]; if (g.kind === 'path12') { var p = S && S.path && g[S.path] ? S.path : 'local'; return Object.assign({ kind: 'path_' + p }, g[p]); } return g; }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'lv') return lv(S);
    if (g.kind === 'probation') return S.res.eval >= 40 && !(S.found > 0) ? (S.cnt.edu || 0) : Math.min(g.target - 1, S.cnt.edu || 0);
    if (g.kind === 'lowRcl' || g.kind === 'path_local') return yrN(S, 'rcl') <= g.max ? 1 : 0;
    if (g.kind === 'path_inv') return yrN(S, 'cases');
    if (g.kind === 'path_riot') return yrN(S, 'stood');
    if (g.kind === 'noLeave') return !S.flags.leaveHurt && !S.flags.pushLeave && !S.yr['low:team'] && S.res.team >= 72 ? 1 : 0; // v36: 실적을 몰아붙인 해(t_push 1번) 뒤 팀원이 옮겼으면(pushLeave) 이탈이 있던 해
    return 0;
  }
  P.GOALS = {};
  Object.keys(D.GOALS).forEach(function (id) {
    P.GOALS[id] = {
      get text() { return gOf(id, cur).text; }, get target() { return gOf(id, cur).target; },
      get atEnd() { var k = gOf(id, cur).kind; return k === 'lowRcl' || k === 'path_local' || k === 'noLeave'; },
      cur: function (S) { bind(S); return gCur(gOf(id, S), S); }
    };
  });
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { c1: 'car_spot', drunk: 'bench_spot', home: 'apt_spot', road: 'cross_spot', desk: 'counter', paper: 'desk', train: 'train_spot', case: 'desk', stand: 'bus_spot', re: 'apt_spot',
    arrive: 'desk', roster: 'board_spot', radio: 'counter', car: 'car_spot', call: 'counter', care: 'bench_spot', report: 'desk', handover: 'board_spot' };
  /* sim·결말 확인용: 첫 고비(시보를 마치고 정규 임용)를 넘었는가 */
  P.milestone = function (S) { return !!S.probOk; };
  P.endKind = endKindOf;
  P.leanOf = topLean;

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  function haLine(S) {
    if (S && (S.path === 'inv' || S.path === 'riot')) return '동네 고등학생·수험생으로 지구대에 드나들었습니다. 경찰 공채를 준비한다고 했습니다.';
    var y = S && S.si !== undefined ? ST0[S.si].year : 1;
    return y < 9 ? '1~6년차에는 동네 고등학생·수험생입니다. 경찰 공채를 준비합니다.' : y < 16 ? '9년차에 하 순경으로 누리지구대에 신임으로 왔습니다.' : '하 순경으로 누리지구대에 신임으로 와 지금은 하 경사입니다.';
  }
  /* 사람 이름표: 해가 가면 계급이 바뀌고(names), 그만둔 사람은 이름만(gone = [깃발, 이름]) */
  function nameAt(p, S) {
    if (!S || S.si === undefined) return p.name; if (p.gone && S.flags && S.flags[p.gone[0]]) return p.gone[1];
    var y = ST0[S.si].year, n = p.name; Object.keys(p.names).forEach(function (k) { if (y >= +k) n = p.names[k]; }); return n;
  }
  var MO = root.POLICE_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO) {
    MO = Object.assign({}, MO);
    if (MO.PEOPLE) MO.PEOPLE = MO.PEOPLE.map(function (p) {
      var x = Object.assign({}, p, { role: ROLE[p.role] || p.role });
      if (p.names) Object.defineProperty(x, 'name', { enumerable: true, get: function () { return nameAt(p, cur); } });
      if (p.id === 'ha') Object.defineProperty(x, 'line', { enumerable: true, get: function () { return haLine(cur); } }); // v24: 하의 소개는 그 판의 길·해에 맞춤
      return x;
    });
    if (MO.DAYS) MO.DAYS = MO.DAYS.map(function (d) {
      var x = Object.assign({}, d);
      x.steps = d.steps.map(function (sp) {
        var y = Object.assign({}, sp), base = sp.text, tx = sp.texts; delete y.texts; delete y.text;
        Object.defineProperty(y, 'text', { enumerable: true, get: function () { return (tx && cur && (tx[cur.rank] || tx[ST0[cur.si].id])) || base; } });
        return y;
      });
      return x;
    });
  }
  P.MORE = MO;
  // v21: 판마다 달라지는 것(엔진 VARY). keep 은 pack 코드나 창 밖에서 쓰는 딜레마라 늘 나온다
  P.VARY = { rate: 0.45, rate0: 0.7, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y2', 1.25]], keep: ['p_offer12', 'p_sasu', 'p_dv_again', 'p_quota'] }; // 뒤 3개는 갈라지는 줄기의 시작 창
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '입직 경로', opts: [
      { id: 'gong', name: '공채로 입직', text: '기록·보고는 익숙해 덜 힘듭니다. 긴급 출동은 처음이라 더 힘듭니다.', mod: { cost: { paper: 0.85, c1: 1.1 } }, prefer: ['p_sasu', 'p_record'] },
      { id: 'major', name: '관련 학과 졸업', text: '판단력을 갖고 시작하지만 팀과는 낯설어 팀 신뢰가 낮습니다.', fx: { skill: 8, team: -5 }, prefer: ['p_taser', 'p_quota'] },
      { id: 'career', name: '다른 직장 경력', text: '시민 신뢰가 높게 시작하고 평정은 낮게 시작합니다.', fx: { cit: 6, eval: -4 }, prefer: ['p_complaint', 'p_offer'] }
    ] },
    { id: 'habit', name: '몸과 생활', opts: [
      { id: 'night', name: '밤샘에 강함', text: '체력이 조금 빨리 돌아옵니다. 주취자와 가정 다툼 신고가 더 자주 옵니다.', mod: { regen: 0.15, rate: { drunk: 1.2, home: 1.15 } }, prefer: ['p_prank', 'p_drunk'] },
      { id: 'martial', name: '무도 유단자', text: '판단력이 높게 시작하고 긴급 출동이 덜 힘듭니다. 시민 신뢰는 덜 오릅니다.', fx: { skill: 6 }, mod: { cost: { c1: 0.85 }, gainMul: { cit: 0.9 } }, prefer: ['p_pushed', 'p_taser'] },
      { id: 'near', name: '본가 근처 근무', text: '쉬는 날 잘 쉬어 체력이 돌아오지만 기록·보고가 더 힘듭니다.', mod: { regen: 0.1, cost: { paper: 1.15 } }, prefer: ['p_gapho', 'p_overtime'] }
    ] },
    { id: 'mate', name: '같은 팀', opts: [
      { id: 'strict', name: '꼼꼼한 사수', text: '판단력이 높게 시작하지만 보고서 일이 늘고 팀 신뢰는 낮습니다.', fx: { skill: 6, team: -4 }, mod: { rate: { paper: 1.2 } }, prefer: ['p_sasu', 'p_junior_miss'] },
      { id: 'easy', name: '분위기 편한 팀', text: '팀 신뢰가 높게 시작합니다. 배우는 속도는 조금 느립니다.', fx: { team: 8 }, mod: { gainMul: { skill: 0.9 } }, prefer: ['p_quiet', 'p_mentor'] },
      { id: 'busy', name: '신고 많은 구역', text: '긴급·사건 일이 늘고 힘들지만 판단력이 빨리 오릅니다.', mod: { rate: { c1: 1.2, case: 1.2 }, gainMul: { skill: 1.15 }, regen: -0.1 }, prefer: ['p_dv_again', 'p_elder'], unlock: 1 }
    ] }
  ];
  P.SITS = [
    { id: 'gear', name: '장비를 새로 받은 해', text: '순찰차와 장비가 새로 와 긴급 출동이 덜 힘들고 체력이 조금 빨리 돌아옵니다.', mod: { cost: { c1: 0.9 }, regen: 0.1 } },
    { id: 'kind', name: '시민 협조가 많은 해', text: '동네 분들이 잘 도와줍니다. 시민 신뢰가 더 잘 오르고 민원 일이 줄어듭니다.', mod: { gainMul: { cit: 1.15 }, rate: { desk: 0.85 } } },
    { id: 'event', name: '행사가 많은 해', text: '큰 행사가 많아 대기·경비 일이 늘고 더 힘듭니다.', mod: { rate: { stand: 1.3 }, cost: { stand: 1.1 } } },
    { id: 'short', name: '인력이 빠진 해', text: '팀 인원이 줄어 긴급·주취자 신고가 더 많이 오고 체력 회복이 느립니다.', mod: { rate: { c1: 1.15, drunk: 1.15 }, regen: -0.15 }, start: { team: -4 } },
    { id: 'strictyr', name: '평가가 엄한 해', text: '기록·보고가 늘고 평정이 걸린 선택의 손익이 커집니다. 평정은 더 잘 오릅니다.', mod: { rate: { paper: 1.25 }, gainMul: { eval: 1.2 } }, dlg: { eval: 1.3 } },
    { id: 'edu', name: '교육이 많은 해', text: '교육·훈련이 자주 오고 힘들지만 판단력이 더 오릅니다.', mod: { rate: { train: 1.4 }, cost: { train: 1.1 }, gainMul: { skill: 1.15 } } }
  ];
  // v24: 판마다 바뀌는 사람 이름({p:역할}), 갈래 기록
  P.CAST = {
    chief: [{ name: '곽 과장님' }, { name: '추 과장님' }, { name: '도 과장님' }, { name: '마 과장님' }],
    mate: [{ name: '소 순경' }, { name: '구 순경' }, { name: '변 순경' }, { name: '남 순경' }],
    neighbor: [{ name: '방 씨' }, { name: '석 씨' }, { name: '편 씨' }],
    liaison: [{ name: '인 경사' }, { name: '채 경사' }, { name: '표 경사' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  P.SCORE = { label: '처리한 신고', get: function (S) { return (S.doneAll || 0) + (S.yr && !S.yr.doneAdded ? (S.yr.good || 0) : 0); } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  root.POLICE_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
