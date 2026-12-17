/* 첫 출강 묶음: lecturer/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것: 통장(S.coin)이 핵심 자원. 달마다 강사료가 들어오고(성수기 많음, 비수기 거의 없음) 3.3%가 떼이고 고정 지출이 나간다. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.LECTURER_DATA || (isNode && require('./data.js'));
  var ENV = (isNode && process.env) || {};
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  /* 통장 손잡이: 강사료와 고정 지출에 곱하는 값(시험용 LEC_PAY·LEC_FIX 로 바꿔 본다) */
  var PAYK = +ENV.LEC_PAY || 1, PAYK2 = +ENV.LEC_PAY2 || 1, FIXK = +ENV.LEC_FIX || 1, TASKCOIN = ENV.LEC_TC === undefined ? 1 : +ENV.LEC_TC, SKIPK = ENV.LEC_SK === undefined ? 0.5 : +ENV.LEC_SK;
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var T = Object.assign({}, K.T, D.T, {
    goalGood: '제대로 마친 일 {n}건',
    leaveNote: '이번 학기 남은 일감을 내려놓고 체력을 채워 다음 학기에 돌아옵니다. 그동안 강사료는 없고 고정 지출은 나갑니다.',
    keepReq: '담당자들과 이어 가는 사이', keepStu: '수강생들 사이의 평판',
    endRest1: '한 학기는 일감을 내려놓고 몸을 돌봤습니다.', endRestN: '일감을 {n}번 내려놓아 가며 여기까지 왔습니다.',
    endGoalsHigh: '해마다 세운 목표를 거의 다 이루었습니다.', endGoalsLow: '해마다 세운 목표는 자주 다음 해로 밀렸습니다.',
    endCoinHigh: '비수기에도 통장이 바닥난 적이 없었습니다.', endCoinLow: '비수기마다 통장 잔액을 세며 겨울을 났습니다.',
    shopOff: '비수기까지 {n}달 · 달마다 고정 지출 {f}만 원', shopOffNow: '지금 비수기 · 달마다 고정 지출 {f}만 원',
    venueNew: '새로 출강할 곳이 생겼습니다', minusYears: '통장이 바닥난 해'
  }), B = Object.assign({}, D.BAL), ST = D.STAGES, PAY = D.PAY;
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function r1(v) { return Math.round(v * 10) / 10; }

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST, c.from || 1); return x; });
  var NEED_NOW = {
    skillStage: function (S) { return lv(S) + T.stage; }, req: function (S) { return Math.round(S.res.req) + ''; },
    stu: function (S) { return Math.round(S.res.stu) + ''; }, coin: function (S) { return Math.round(S.coin || 0) + T.bankUnit; },
    venues: function (S) { return (S.cnt.venues || 0) + '곳'; }
  };
  var NEED_OK = {
    skillStage: function (S, v) { return lv(S) >= v; }, req: function (S, v) { return S.res.req >= v; }, stu: function (S, v) { return S.res.stu >= v; },
    coin: function (S, v) { return (S.coin || 0) >= v; }, venues: function (S, v) { return (S.cnt.venues || 0) >= v; }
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
    if (m.stuRate) mod.gainMul.stu = m.stuRate;
    if (m.reqRate) mod.gainMul.req = m.reqRate;
    TASK_KEYS.forEach(function (k) { if (m[k]) mod.rate[k] = m[k]; });
    x.mod = mod; x.payMul = m.payMul || 1;
    x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain; delete x.real;
    x.need = need(p.need);
    x.events = K.timed(ST, p.events).map(function (e) { e.title = e.title || p.name; return e; });
    return x;
  });
  function stageYear(S) { return ST[S.si].year; }
  function optMod(o) { return { rate: o.mod || {}, gain: o.gainMod || {} }; }

  var P = {
    id: 'lecturer', save: 'jobtycoon.lecturer', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: D.SEASON.vac, sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'req', name: T.req, icon: 'doc', max: 100, start: 50, carry: { base: B.reqBase, k: 1 - B.reqCarry } },
      { id: 'stu', name: T.stu, icon: 'kid', max: 100, start: 50, carry: { base: B.stuBase, k: 1 - B.stuCarry } }
    ],
    CNT: [{ id: 'classes', name: T.classes, icon: 'check', start: 0, unit: '회' }, { id: 'venues', name: T.venues, icon: 'flag', start: 1, unit: '곳' }],
    STAGES: ST,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      weekMs: B.weekMs, regen: B.regen, vacRegen: B.vacRegen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress * 1.3, rates: (function () { var r = {}; Object.keys(B.rates).forEach(function (k) { r[k] = B.rates[k] * 1.0; }); return r; })(), monthBusy: B.monthBusy,
      overlapFrom: 4, overlapRate: 0.15,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, sickCoin: D.COLLAPSE.sickCoin, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 4,
      rateMul: 0.45, rateCap: 0.5, pileAt: 1, termGain: 1, overStress: 0, overSteps: [3, 8, 15, 26], autoWait: 1, autoGood: 70, autoCards: 1, autoGoalW: 1.5, drift: { ids: ['req', 'stu'], to: 60, rate: 0.03 },
      missMul: 1.35, cardMul: 0.85, slots: 3, tutFx: { hp: -3, skill: 2 },
      low: [{ res: 'req', below: B.lowReqAt, task: 'contact', add: B.lowReqRate }, { res: 'stu', below: B.lowStuAt, task: 'ask', add: B.lowReqRate }]
    },
    TASKS: (function () { // 할 일이 주는 돈은 TASKCOIN 배
      var t = JSON.parse(JSON.stringify(D.TASKS));
      Object.keys(t).forEach(function (k) { ['good', 'miss'].forEach(function (m) { if (t[k][m] && t[k][m].coin) t[k][m].coin = r1(t[k][m].coin * TASKCOIN); }); });
      return t;
    })(),
    TUTORIAL: D.TUTORIAL,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'role', label: T.role, opts: D.ROLES.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }), first: D.ASSIGN_META.role.first, fromStage: K.fromYear(ST, D.ASSIGN_META.role.from), now: T.roleNow },
      { id: 'pay', label: T.payLabel, opts: D.PAYMODES.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }), first: D.ASSIGN_META.pay.first, fromStage: K.fromYear(ST, D.ASSIGN_META.pay.from), now: T.payNow }
    ] },
    FLAGS: D.FLAGS,
    WARN_EVENTS: K.warn(D.WARN_EVENTS, ['role', 'pay']),
    DILEMMAS: K.timed(ST, D.DILEMMAS),
    EVENTS: K.timed(ST, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST, D.FORK.year), week: 4, head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '학기 계획표', '학기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: D.LOW,
    coinMain: true, // 위 띠에 통장을 늘 보인다(휴대폰 포함)
    hooks: {}
  };

  /* ---------- 통장 ---------- */
  function stageKey(tab, S) { var id = ST[S.si].id; if (tab[id] !== undefined) return tab[id]; var best = null; ST.forEach(function (st, i) { if (i <= S.si && tab[st.id] !== undefined) best = tab[st.id]; }); return best || 0; }
  function payMul(S) {
    var r = find(D.ROLES, S.assign.role), pm = find(D.PAYMODES, S.assign.pay), p = S.path && find(paths, S.path);
    var tm = PAY.trustMul || [1, 1], t = Math.max(0, Math.min(1, (S.res.req || 0) / 100));
    return (r ? r.payMul * (1 - (r.fee || 0)) : 1) * (pm ? pm.payMul : 1) * (p ? p.payMul : 1) * (tm[0] + (tm[1] - tm[0]) * t);
  }
  /* 한 달 몫: 강사료(달 비율 × 대표 해 기준 × 짜임) − 3.3% − 고정 지출. 쉬는 학기(rest)면 강사료 없음. */
  function monthPay(S, m, noWork) {
    var gross = noWork ? 0 : r1(stageKey(PAY.base, S) * (S.si < 3 ? PAYK : PAYK2) * (PAY.months[m] || 0) * payMul(S));
    var net = r1(gross * (1 - PAY.tax)), fixed = r1(stageKey(PAY.fixed, S) * FIXK);
    return { gross: gross, net: net, fixed: fixed };
  }
  /* 강사료는 한 달 뒤에 들어온다(이번 달 일한 몫은 S.owed 에 두었다가 다음 달 말에). 고정 지출은 그달에 나간다. */
  function payday(S, A, m, noWork, quiet) {
    var now = monthPay(S, m, noWork), o = S.owed || { m: 0, gross: 0 };
    var gross = o.gross, net = r1(gross * (1 - PAY.tax)), fixed = now.fixed;
    S.owed = { m: m, gross: now.gross };
    A.fx({ coin: r1(net - fixed) });
    S.yr.in = r1((S.yr.in || 0) + net); S.yr.out = r1((S.yr.out || 0) + fixed);
    if (S.coin < S.yr.minCoin || S.yr.minCoin === undefined) S.yr.minCoin = S.coin;
    if (!quiet) {
      S.coinPops = [net, -fixed];
      if (net < fixed * 0.5) A.news(T.bankLowLine, 'warn');
      else A.news(T.bankLine.replace('{m}', o.m).replace('{gross}', gross).replace('{net}', net).replace('{fixed}', fixed), 'info');
    }
  }
  P.fixedNow = function (S) { return r1(stageKey(PAY.fixed, S) * FIXK); }; // 달마다 나가는 돈(시험기가 남겨 둘 몫을 셈)
  function isOff(m) { return D.SEASON.off.indexOf(m) >= 0; }

  P.DILEMMAS.forEach(function (d) { if (d.cond === undefined) delete d.cond; });
  var H = P.hooks;
  H.start = function (S) { S.gv = 2; S.coin = PAY.start || 0; S.cnt.venues = 1; }; // v28 gv: 새 목표
  H.yearOpen = function (S) {
    S.yr.in = 0; S.yr.out = 0; S.yr.minCoin = S.coin; S.yrClasses = 0;
    if (S.si > 0) S.openLines.push([T.req, Math.round(S.res.req) + ' · ' + T.keepReq], [T.stu, Math.round(S.res.stu) + ' · ' + T.keepStu]);
  };
  H.tut = function (S, t, A) {
    if (t.id === 'teach') { S.cnt.classes++; S.yrClasses = (S.yrClasses || 0) + 1; }
    if (S.tut >= P.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good');
  };
  /* 달마다: 마지막 주가 지나면 그달 강사료와 고정 지출. 쉬는 주에도 돈은 드나든다. */
  H.everyWeek = function (S, A) {
    if (S.w % P.CAL.wpm !== P.CAL.wpm - 1) return;
    payday(S, A, A.month(), S.yr.rest === 'sem' || S.yr.rest === true);
  };
  /* 일감을 내려놓은 동안 지나간 달: 강사료 없이 고정 지출만 */
  H.leaveWeeks = function (S, from, to, A) {
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, D.MONTHS[Math.floor(w / P.CAL.wpm)], true, true);
  };
  H.task = function (S, t, mode, A) {
    if (t.k === 'prep' && mode === 'good') { S.cnt.classes++; S.yrClasses = (S.yrClasses || 0) + 1; }
    // 제안서를 제대로 내면 새로 출강할 곳이 생길 수 있다
    if (t.k === 'pitch' && mode === 'good' && A.rnd() < 0.35) { S.cnt.venues++; A.news(T.venueNew, 'good'); }
  };
  H.afterFx = function (S) { if (S.yr && S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin; };
  // 짜임이 출강하는 곳 수를 정한다(이미 더 많이 다녀 봤으면 그대로)
  H.week = function (S) { var r = find(D.ROLES, S.assign.role); if (r && S.si > 0 && (S.cnt.venues || 0) < r.venues) S.cnt.venues = r.venues; };
  H.yearClose = function (S, A) {
    if (S.yr.rest === true) return;
    var r = B.classesPerYear, l = A.level(), add = Math.round(r[0] + (r[1] - r[0]) * Math.min(1, (l - 1) / 5));
    if (S.yr.rest === 'sem') add = Math.round(add / 2);
    S.cnt.classes += add; S.yrClasses = (S.yrClasses || 0) + add;
    if (S.yr.minus || S.yr.minCoin < 0) S.minusYears = (S.minusYears || 0) + 1;
  };
  H.skip = function (S, n, info, lines, habit, A) {
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (!s) return;
    S.cnt.classes += s.classes || 0;
    var sc = s.fx && s.fx.coin ? Math.round(s.fx.coin * SKIPK) : 0; S.coin = r1(S.coin + sc);
    if (s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    lines.push([T.classesSum, '+' + (s.classes || 0) + '회'], [T.bank, (sc ? '+' + sc : '0') + T.bankUnit]);
  };

  /* ---------- 편지 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  Object.keys(D.LETTERS).forEach(function (grp) {
    var g = D.LETTERS[grp];
    if (Array.isArray(g)) { g.forEach(function (t) { LET.push({ text: t, ok: function (S) { return grp === 'tired' ? tired(S) : grp === 'money' ? (S.coin || 0) < 20 : true; } }); }); return; }
    ['high', 'mid', 'low'].forEach(function (band) {
      (g[band] || []).forEach(function (t) {
        LET.push({ text: t, ok: function (S) {
          var v = grp === 'stu' ? S.res.stu : S.res.req, b = v >= 62 ? 'high' : v >= 40 ? 'mid' : 'low';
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
        if (tag === 'poor') return (S.yr.minCoin || 0) < 10;
        if (tag === 'late') return stageYear(S) >= 10;
        if (tag === 'many') return (S.cnt.venues || 0) >= 3;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  H.yearRows = function (S) {
    return [[T.skill, lv(S) + T.stage], [T.classesYear, (S.yr.rest === true ? 0 : S.yrClasses || 0) + '회'], [T.yearIn, Math.round(S.yr.in || 0) + T.bankUnit], [T.yearOut, Math.round(S.yr.out || 0) + T.bankUnit], [T.yearBank, Math.round(S.coin) + T.bankUnit], [T.venues, (S.cnt.venues || 1) + '곳']];
  };
  H.yearLine = function (S) {
    var r = find(D.ROLES, S.assign.role), p = find(D.PAYMODES, S.assign.pay);
    return S.yr.rest === true ? T.restYearMark : [r && S.si > 0 && r.name, p && S.si > 1 && p.name].filter(Boolean).join(' · ') || ST[S.si].name;
  };
  function pathEnd(S) { var p = S.path && find(paths, S.path); return p ? { title: D.TITLES[p.id] || '', text: p.ending } : null; }
  H.title = function (S) {
    var TT = D.TITLES;
    if (S.rests.length >= 3) return TT.rest;
    var pe = pathEnd(S); if (pe && pe.title) return pe.title;
    if (S.rests.length >= 2) return TT.rest; if (S.res.stu >= 70) return TT.stu; if (S.res.req >= 70) return TT.req; if (!S.minusYears && S.coin >= 100) return TT.coin; if (S.res.skill >= 300) return TT.skill; return TT.even;
  };
  /* v24: 결말 글 = 길 결말 첫 문장(뼈대) + 그 판에서 있었던 일(시작 조건·큰 선택·줄기·사람·올해 사정). 조각은 data.js D.END_BITS */
  function endText(S, pe) {
    var C1 = C0 || root.FPCore;
    return K.endCompose(P, S, { bits: D.END_BITS || [], path: pe ? pe.text : '', fill: function (t) { return C1 ? C1.vFill(P, S, t) : t; },
      who0: !S.minusYears ? T.endCoinHigh : '' });
  }
  H.endInfo = function (S) {
    var pe = pathEnd(S), L = [], g = S.hist.filter(function (h) { return h.goal === 'ok'; }).length, n = S.hist.length;
    if (S.minusYears >= 3) L.push(T.endCoinLow); // v24: 통장이 안 비었던 줄은 결말 글 사람 자리로 옮김
    if (S.rests.length === 1) L.push(T.endRest1); else if (S.rests.length >= 2) L.push(T.endRestN.replace('{n}', S.rests.length));
    if (g >= n * 0.7) L.push(T.endGoalsHigh); else if (g < n * 0.35) L.push(T.endGoalsLow);
    return { head: T.endHead, text: endText(S, pe), lines: L.slice(0, 2),
      rows: [[T.classesSum, S.cnt.classes + '회'], [T.venues, (S.cnt.venues || 1) + '곳'], [T.bank, Math.round(S.coin) + T.bankUnit], [T.minusYears, (S.minusYears || 0) + '번'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'skill', 'req', 'stu']; };
  H.growth = function (S) { return [[T.classesSum, S.cnt.classes + '회'], [T.venues, (S.cnt.venues || 1) + '곳'], [T.bank, Math.round(S.coin) + T.bankUnit], [T.minusYears, (S.minusYears || 0) + '번']]; };
  /* 가게 창의 한 줄: 비수기까지 몇 달, 고정 지출 */
  H.shopNote = function (S, A) {
    var w = Math.min(S.w, P.CAL.months.length * P.CAL.wpm - 1), mi = Math.floor(w / P.CAL.wpm), f = Math.round(stageKey(PAY.fixed, S) * FIXK);
    if (isOff(D.MONTHS[mi])) return T.shopOffNow.replace('{f}', f);
    for (var k = 1; k < 12; k++) if (isOff(D.MONTHS[(mi + k) % 12])) return T.shopOff.replace('{n}', k).replace('{f}', f);
    return '';
  };
  H.sceneState = function (S) {
    var sc = Object.assign({}, S.scene), y = stageYear(S);
    sc.stage = S.si; // 장면: 0~2 원룸, 3~5 공유 사무실, 6~ 교육 스튜디오
    sc.crowd = S.path === 'train' || S.path === 'firm' || (S.assign || {}).role === 'agency' ? 'adults' : 'kids'; // 어른 연수인지 아이들 반인지
    sc.year = y; sc.level = lv(S); sc.venues = S.cnt.venues || 1; sc.classes = S.cnt.classes;
    D.SCENE.forEach(function (o) {
      var w = o.when; if (!w) return;
      if ((w.task && (S.fired || {})['done:' + w.task]) || (w.venues && (S.cnt.venues || 0) >= w.venues) || (w.classes && S.cnt.classes >= w.classes) ||
        (w.year && y >= w.year) || (w.card && (S.cards || []).indexOf(w.card) >= 0) || (w.flag && (S.flags || {})[w.flag])) sc[o.id] = 1;
    });
    if (S.path) sc.path = S.path;
    return sc;
  };
  H.afterTask = null;
  var taskHook = H.task;
  H.task = function (S, t, mode, A) { S.fired['done:' + t.k] = 1; taskHook(S, t, mode, A); };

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
  /* 시험기로 맞춘 목표 수치(문구의 숫자도 함께 바꿈). 평범하게 하면 열에 일곱여덟 번 이루는 높이 */
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.LEC_GOALS || 'null'); } catch (e) { return null; } })() || { y1: 77, y3: 75, y4: 13, y7: 78, y10: 100, y20: 90, y2: 69, y15: 349 };
  P.GOALS = {}; Object.keys(D.GOALS).forEach(function (k) {
    var g = Object.assign({}, D.GOALS[k]), t = GOAL_FIX[k];
    if (t !== undefined && t !== g.target) { g.text = g.text.replace(String(g.target), String(t)); g.target = t; }
    P.GOALS[k] = goalFrom(g);
  });
  /* v28: 새 판(S.gv 2)은 GOALS2, 옛 저장본은 위 P.GOALS */
  var G2 = {}; if (D.GOALS2) Object.keys(D.GOALS2).forEach(function (k) { var x = goalFrom(D.GOALS2[k]); x.key = D.GOALS2[k].kind === 'coin' ? 'coin' : D.GOALS2[k].id; G2[k] = x; });
  P.goalFor = function (S, id) { return (S && S.gv && G2[id]) || P.GOALS[id] || null; };
  H.goalWhy = function (S, info) { return K.goalWhy(S, info, { req: [T.req, ''], skill: [T.skill, ''], coin: ['통장', '만 원'] }); };
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  /* 할 일마다 주인공이 걸어갈 자리(교구 챙기기는 집 상자 → 길 → 교실 문) */
  P.SPOT = { prep: 'home_desk', gear: ['home_box', 'road', 'class_door'], contact: 'home_desk', ask: 'class_side', bill: 'home_print', pitch: 'home_desk',
    notice: 'home_desk', apply: 'home_print', interview: ['road', 'class_door'], plan: 'home_desk', pack: ['home_box', 'road', 'class_door'], teach: 'class_front', renew: 'class_side' };

  // 4차: 지갑(=통장)·가게·사람·주말·행사 날·사진첩(내용은 LECTURER_MORE, 없으면 꺼짐). 사람 역할은 장면 역할 이름으로 맞춘다.
  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.LECTURER_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO && MO.PEOPLE) MO = Object.assign({}, MO, { PEOPLE: MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); }) });
  P.MORE = MO;
  // 9차: 딜레마 손익 배율(체력 밖 수치 ×dlgMul, 체력 손실 ×dlgHp), 뒤 해일수록 신뢰가 가운데로 빨리 돌아옴. 목표 문턱은 v13 측정으로 맞춤
  P.BAL.dlgMul = 2.4; P.BAL.dlgHp = [[P.STAGES[4].id, 1.4]];
  if (P.BAL.drift) P.BAL.drift.late = [[P.STAGES[Math.floor(P.STAGES.length / 2)].id, 0.05]];
  // v21: 판마다 달라지는 것(엔진 VARY). keep 은 pack 코드나 창 밖에서 쓰는 딜레마라 늘 나온다
  P.VARY = { rate: 0.45, rate0: 0.7, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y2', 1.45]], keep: ['taxmay', 'contract', 'cutrate', 'doublebook'] };
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '강사가 된 길', opts: [
      { id: 'teacher', name: '교사 경력 뒤 출강', text: '강의력을 갖고 시작하지만 통장이 얇고 학부모 문자가 자주 옵니다.', fx: { skill: 10, coin: -20 }, prefer: ['latetext', 'survey'], mod: { rate: { ask: 1.15 } } },
      { id: 'academy', name: '학원 강사 출신', text: '수업 준비는 빠르지만 수강생 문의가 더 자주 옵니다.', fx: { skill: 6 }, mod: { cost: { prep: 0.85 }, rate: { ask: 1.2 } }, prefer: ['agencycut', 'cutrate'] },
      { id: 'fresh', name: '자격 따고 바로 시작', text: '체력이 잘 돌아오지만 통장이 얇아 제안서를 더 자주 써야 합니다.', fx: { coin: -20 }, mod: { regen: 0.15, rate: { pitch: 1.2 } }, prefer: ['freeask', 'contract'] }
    ] },
    { id: 'life', name: '생활 모습', opts: [
      { id: 'car', name: '자가용으로 이동', text: '교구 이동이 가볍지만 차 비용으로 통장이 줄어든 채 시작합니다.', fx: { coin: -20 }, mod: { cost: { gear: 0.85 } }, prefer: ['bag', 'healthbill'] },
      { id: 'transit', name: '대중교통으로 이동', text: '통장은 조금 여유가 있지만 교구 이동이 더 힘듭니다.', fx: { coin: 20 }, mod: { cost: { gear: 1.2 } }, prefer: ['bag', 'clash'] },
      { id: 'kids', name: '아이를 키우는 집', text: '수강생 반응은 좋게 시작하지만 체력이 천천히 돌아오고 방학에도 덜 쉽니다.', fx: { stu: 6 }, mod: { regen: -0.15, vacRegen: -2 }, prefer: ['schoolday', 'latetext'] }
    ] },
    { id: 'circle', name: '주변 강사들', opts: [
      { id: 'senior', name: '도와주는 선배 강사', text: '담당자 신뢰가 오르고 제안서가 줄지만 담당자 관련 선택의 손익이 커집니다.', fx: { req: 6 }, mod: { rate: { pitch: 0.85 } }, dlg: { req: 1.2 }, prefer: ['doublebook', 'agencycut'] },
      { id: 'solo', name: '혼자 일하는 편', text: '강의력이 조금 더 빨리 오르지만 강사 모임 카드가 더 듭니다.', mod: { cardCost: { meet: 1.2 }, gainMul: { skill: 1.1 } }, prefer: ['freeask', 'planask'] },
      { id: 'online', name: '온라인 강사 모임', text: '콘텐츠와 모임 카드가 싸지지만 청구 서류가 더 자주 옵니다.', mod: { cardCost: { content: 0.8, meet: 0.85 }, rate: { bill: 1.2 } }, dlg: { stu: 1.2 }, prefer: ['copyright', 'planask'], unlock: 1 }
    ] }
  ];
  P.SITS = [
    { id: 'apply', name: '신청이 몰린 해', text: '수강 신청이 많습니다. 통장이 조금 늘어난 채 시작하고 문의도 더 자주 옵니다.', start: { coin: 30 }, mod: { rate: { ask: 1.2 } } },
    { id: 'loose', name: '일정이 느슨한 해', text: '수업 일정에 여유가 있습니다. 체력과 방학 휴식이 조금 더 잘 돌아옵니다.', mod: { regen: 0.15, vacRegen: 2 } },
    { id: 'cut', name: '지원금이 줄어든 해', text: '학교와 기관 예산이 줄었습니다. 통장이 줄어든 채 시작하고 제안서를 더 자주 써야 합니다.', start: { coin: -30 }, mod: { rate: { pitch: 1.2 } } },
    { id: 'flu', name: '감기가 도는 해', text: '아픈 사람이 많습니다. 체력이 천천히 돌아오고 수강생 문의가 늘어납니다.', mod: { regen: -0.15, rate: { ask: 1.15 } } },
    { id: 'paper', name: '서류가 늘어난 해', text: '청구와 세금 서류가 늘었습니다. 담당자와 연락할 일이 많아 담당자 신뢰가 더 오릅니다.', mod: { rate: { bill: 1.3 }, gainMul: { req: 1.1 } } },
    { id: 'trend', name: '새 수업이 유행한 해', text: '새 수업 분야가 인기를 끕니다. 강의력이 더 오르지만 수업 준비가 더 자주 옵니다.', mod: { gainMul: { skill: 1.15 }, rate: { prep: 1.2 } } }
  ];
  P.SCORE = { label: '진행한 수업', get: function (S) { return S.cnt.classes || 0; } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  P.CAST = {
    manager: [{ name: '오 선생님' }, { name: '문 선생님' }, { name: '윤 선생님' }],
    agency: [{ name: '한 실장님' }, { name: '전 실장님' }, { name: '백 실장님' }],
    mate: [{ name: '하 강사님' }, { name: '서 강사님' }, { name: '도 강사님' }],
    student: [{ name: '지안' }, { name: '다온' }, { name: '하온' }],
    senior: [{ name: '강 선배' }, { name: '민 선배' }, { name: '진 선배' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  root.LECTURER_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
