/* 첫 불길 묶음: firefighter/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것
   - 근무 주기: 한 주 = 한 칸으로 당번·비번·휴무가 돈다(CAL.shift). 다음 주 근무에 따라 출동 수가 달라진다(깃발 w_duty·w_off).
   - 준비(ready): 주마다 BAL.readyDecay 씩 줄고(진압 길 ×0.7, 예방 길 ×1.3, 노하우 hoseRoll ×0.75), 훈련·장비 점검·비번 훈련·카드로 오른다.
   - 「큰 출동」 창: 해마다 BAL.bigWeeks(1년차 bigWeeks1, 예방 길은 한 번, 큰 출동이 두 번인 해는 똑같이 두 번). 결과 확률 = base + 준비 × ready + (숙련 단계 − 3) × lv + 선택지 p + 준비 × rp.
     큰 출동은 준비를 BAL.big.cost 만큼 쓴다. 나쁘게 끝나면 heavy(마음에 남은 출동) +1. 단계·길마다 글 키가 다르고 같은 글은 두 번 오지 않는다.
   - 「마음에 남은 출동」 창: heavy 가 BAL.talkAt 에 닿을 때(한 판 세 번까지). 상담 = 4주 출동 없음(S.calm), 버팀 = 그해 체력 최대 90.
   - 계급(S.rank s0 소방사~s4 소방경)은 해 끝에서만 바뀐다. 근속 기본 + 4·9년차 끝 시험·심사 + 20년차 끝 소방경 심사. 징계·시보 '가'·육아휴직은 다음 승진을 늦춘다.
   - 덮은 선택(cover)은 다음 감사(2년차부터 해마다 40주)에 확률로 드러난다. 규정대로 기록한 선택(honest:true)은 감사 때 평정으로 돌아오고, honest:'own' 은 선택지에 적힌 것(관계·소식·일 부담)만 돌아온다.
   - 결말 S.endKind: chief 센터장 | fire | rescue | ems | admin | teach 교관(20년차 끝) | quit 사직(16·20·24년차). 이른 결말은 16년차 끝부터.
   - 선택 성향(lean) 다섯 가지를 세어 결말 칭호 앞말로 쓴다. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.FIREFIGHTER_DATA || (isNode && require('./data.js'));
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T);
  var B = Object.assign({}, D.BAL), ST0 = D.STAGES, END = D.END, BG = D.BIG, TK = D.TALK;
  var RANKS = ['s0', 's1', 's2', 's3', 's4'];
  var BASE = [0, 0, 1, 1, 2, 2, 3, 3, 3];
  var PATHS = ['fire', 'rescue', 'ems', 'admin'];
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}([」』"')\]]*)\{([^{}\s]{1,2})\}/g, function (m, k, q, j) { return o[k] === undefined ? m : o[k] + q + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function yearOf(S) { return ST0[S.si].year; }
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr && S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }

  var cur = null;
  function bind(S) { if (S && S.res) cur = S; return S; }
  function rankI(S) { return S && S.rankI !== undefined ? S.rankI : 0; }
  /* 단계: 연차로 정한다(0 소방사 1~2, 1 소방교 4~6, 2 소방장 9~12, 3 팀장 16~20, 4 센터장 24) */
  function phaseOf(S) { var y = S ? yearOf(S) : 1; return y <= 2 ? 0 : y <= 6 ? 1 : y <= 12 ? 2 : y <= 20 ? 3 : 4; }
  function isChief(S) { return !!S && S.rank === 's4' && S.path !== 'admin'; }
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
    if (st.goal2) Object.defineProperty(x, 'goal', { enumerable: true, get: function () { return cur && rankI(cur) === 4 && cur.path !== 'admin' ? st.goal : st.goal2; } }); // 마지막 해: 센터장이 아니면 다른 글
    return x;
  });

  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k])); delete t.titles;
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { var L = D.TITLES_BY_TIER[k]; return L[Math.min(L.length - 1, phaseOf(cur))]; } });
    TASKS[k] = t;
  });

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST0, c.from || 1); if (c.until) x.untilStage = K.fromYear(ST0, c.until); delete x.until; return x; });
  function optMod(o) { return { rate: o.mod || {}, gain: o.gainMod || {}, cost: o.cost || {}, regen: o.regen || 0, shiftRegen: o.shiftRegen || {} }; }
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }); }
  var OFF_FROM = K.fromYear(ST0, D.ASSIGN_META.off.from), PROMO_FROM = K.fromYear(ST0, D.ASSIGN_META.promo.from);
  var PROMOS = D.PROMOS.map(function (o) { var x = Object.assign({}, o); if (o.id === 'exam') x.gainMod = { study: 0.35 }; return x; });
  var WARN = D.WARN_EVENTS.map(function (e) {
    var x = Object.assign({}, e), w = e.when || {}, g = w.off ? 'off' : 'promo', o = w[g], from = g === 'off' ? OFF_FROM : PROMO_FROM;
    x.week = K.w0(w.week); x.cond = function (S) { return S.si >= from && S.assign[g] === o; };
    return x;
  });

  /* 덮은 선택은 "나중에 p% 평정 −n"으로 보이게(실제 셈은 감사에서 한 번) */
  function prep(c) {
    var x = Object.assign({}, c);
    if (c.cover) x.out = [{ p: c.cover.p, delay: 999, fx: { eval: c.cover.eval } }, { p: Math.round((1 - c.cover.p) * 100) / 100, delay: 999, fx: {} }];
    /* honest: true 는 감사 때 평정으로 돌아옴. honest: 'own' 은 그 선택지에 적힌 것(관계·소식·일 부담·없음)만 돌아옴 */
    if (c.honest === true) x.out = (x.out || []).concat([{ p: 1, delay: 999, fx: { eval: B.honestEval } }]);
    if (c.wait && !x.note) x.note = '기다리는 출동 마감 1주 당겨짐';
    return x;
  }
  function prepD(d) { var x = Object.assign({}, d); if (d.choices) x.choices = d.choices.map(prep); return x; }
  var DLG = K.timed(ST0, D.DILEMMAS.filter(function (d) { return d.year !== 99; })).map(prepD)
    .concat(D.DILEMMAS.filter(function (d) { return d.year === 99; }).map(function (d) { var x = prepD(d); x.stage = 'never'; x.week = -1; delete x.year; return x; }));
  K.timed(ST0, D.PATH_DLG).forEach(function (d) {
    var x = prepD(d), p = d.path, c0 = d.cond;
    x.cond = function (S) { return S.path === p && (!c0 || c0(S)); };
    DLG.push(x);
  });

  function need(p) {
    var n = p.need; if (!n) return null;
    return { text: n.text,
      now: function (S) { var a = []; if (n.hp) a.push(T.hp + ' ' + Math.round(S.res.hp)); if (n.rsc) a.push(T.rsc + ' ' + Math.round(S.cnt.rsc || 0)); if (n.emt) a.push(T.emt + ' ' + Math.round(S.cnt.emt || 0)); return a.join(' · '); },
      ok: function (S) { return (!n.hp || S.res.hp >= n.hp) && (!n.rsc || (S.cnt.rsc || 0) >= n.rsc) && (!n.emt || (S.cnt.emt || 0) >= n.emt); } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p), m = p.mod || {};
    x.mod = { gainMul: Object.assign({}, m.gainMul || {}), gain: {}, rate: {}, regen: m.regen || 0 };
    x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p); x.events = [];
    return x;
  });

  var FLAGS = Object.assign({}, D.FLAGS);

  function lowText(l, S) {
    var list = l.texts[phaseOf(S)], used = (S && S.lowUsed) || [];
    return list.filter(function (t) { return used.indexOf(t) < 0; })[0] || list[(S ? S.si : 0) % list.length];
  }
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts;
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur; if (S && S.queue && S.queue[0] && S.queue[0].kind === 'low' && S.queue[0].t) return S.queue[0].t; return lowText(l, S); } });
    return x;
  });

  var CYC = ['duty', 'off', 'rest'];
  var CAL = { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: [], sems: [{ at: 0 }, { at: 24 }], shift: { cycle: CYC, weeks: D.SHIFT.weeks } };
  function shiftAt(S, w) { return CYC[((w % 3) + 3) % 3]; }

  var P = {
    id: 'firefighter', save: 'jobtycoon.firefighter', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: CAL,
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'ready', name: T.ready, icon: 'flag', max: 100, start: B.readyStart },
      { id: 'team', name: T.team, icon: 'team', max: 100, start: 50 },
      { id: 'eval', name: T.eval, icon: 'star', max: 100, start: 50, carry: { base: B.evalBase, k: 1 - B.evalCarry } },
      { id: 'cit', name: T.cit, icon: 'heart', max: 100, start: 50 }
    ],
    CNT: [{ id: 'drl', name: T.drl, icon: 'run', start: 0, unit: '건' }, { id: 'bigOk', name: T.bigOk, icon: 'bolt', start: 0, unit: '번' }, { id: 'heavy', name: T.heavy, icon: 'moon', start: 0, unit: '건' },
      { id: 'emt', name: T.emt, icon: 'heart', start: 0, unit: '' }, { id: 'rsc', name: T.rsc, icon: 'run', start: 0, unit: '' }, { id: 'study', name: T.study, icon: 'cap', start: 0, unit: '' }],
    STAGES: STAGES,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      regen: 2.4, vacRegen: 2.4, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress, rates: B.rates, monthBusy: B.monthBusy,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 0.95,
      rateMul: 1.0, rateCap: 0.62, pileAt: 2, termGain: 1, overStress: 0, overSteps: [2, 5, 12, 24], autoWait: 1, autoGood: 78, autoCards: 1, autoGoalW: 1.5,
      drift: { ids: ['team', 'eval', 'cit'], to: 55, rate: 0.02, late: [['y16', 0.03]] },
      dlgMul: [['y9', 1.2], ['y16', 1.4], ['y24', 1.5]],
      weekK: B.weekK || [['y2', 1.2]], // v18: 2년차부터 한 주를 조금 길게(1× 2.7초). 첫 해는 그대로라 손 뗀 사람의 쓰러지는 초는 같다
      missMul: 1.35, cardMul: 1.0, overlapFrom: 4, overlapRate: 0.15, cardSems: [['y9', [0]]], slots: 3, tutFx: { hp: -1, skill: 2 }, low: []
    },
    TASKS: TASKS,
    TUTORIAL: D.TUTORIAL, TUT_WEEKS: 4,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'off', label: T.offLabel, opts: opts(D.OFFS), first: D.ASSIGN_META.off.first, fromStage: OFF_FROM, now: T.offNow },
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
  P.night = function (S) { return !!S && shiftAt(S, S.w) === 'duty'; };

  /* ---------- 성향 ---------- */
  var LEANS = ['rule', 'field', 'team', 'prep', 'self'];
  function lean(S, k, list) {
    S.lean = S.lean || {}; S.leanOpp = S.leanOpp || {};
    if (list) { var seen = {}; list.forEach(function (c) { if (c.lean && !seen[c.lean]) { seen[c.lean] = 1; S.leanOpp[c.lean] = (S.leanOpp[c.lean] || 0) + 1; } }); }
    if (k) S.lean[k] = (S.lean[k] || 0) + 1;
    S.selfRate = (S.leanOpp.self || 0) >= 4 ? (S.lean.self || 0) / S.leanOpp.self : 0;
    S.prepRate = (S.leanOpp.prep || 0) >= 4 ? (S.lean.prep || 0) / S.leanOpp.prep : 0;
  }
  function topLean(S) {
    var L = S.lean || {}, O = S.leanOpp || {}, tot = 0, vs = [];
    LEANS.forEach(function (k) { tot += L[k] || 0; vs.push([k, ((L[k] || 0) + 2) / ((O[k] || 0) + 6)]); });
    vs.sort(function (a, b) { return b[1] - a[1]; });
    return tot >= 4 && vs[0][1] - vs[1][1] >= 0.04 ? vs[0][0] : null;
  }
  function addCover(S, c) { S.covers.push({ what: c.cover.what, p: c.cover.p, eval: c.cover.eval, si: S.si, w: S.w }); }
  function setPath(S, p) { S.path = p; PATHS.forEach(function (x) { delete S.flags['pc_' + x]; }); if (p) S.flags['pc_' + p] = true; }

  /* ---------- 「큰 출동」 ---------- */
  function bigKey(S) {
    var ph = phaseOf(S), p = S.path;
    if (ph === 0) return 't0';
    if (ph === 1) return 't1_' + (p || 'none');
    if (p === 'admin') return 'tA';
    if (ph === 2) return p === 'rescue' || p === 'ems' ? 't2_' + p : 't2';
    if (ph === 4 && isChief(S)) return 't4';
    return 't3';
  }
  function bigSet(key) {
    if (key === 't0' || key === 't2' || key === 't3' || key === 't4') return { text: BG[key].text, choices: BG[key].choices };
    if (key.indexOf('t1_') === 0) { var p = key.slice(3), src = BG.t1[p]; return { text: src.text, choices: (BG.t1[p === 'none' ? 'fire' : p]).choices }; }
    if (key === 'tA') return { text: BG.t2p.admin, choices: BG.t1.admin.choices };
    var q = key.slice(3); return { text: BG.t2p[q], choices: BG.t1[q].choices };
  }
  function bigP(S, c) {
    var g = B.big, p = g.base + S.res.ready * g.ready + (lv(S) - 3) * g.lv + (c.p || 0) + (c.rp || 0) * S.res.ready;
    if (S.path === 'rescue') p += 0.05;
    return clamp(Math.round(p * 100) / 100, g.min, g.max);
  }
  function bigView(S, d) {
    var set = bigSet(d.key), txt = set.text[Math.min(set.text.length - 1, d.i || 0)];
    if (d.after) txt = BG.after[d.after] + txt;
    var ch = set.choices.map(function (c) {
      var fx = Object.assign({}, c.fx); fx.ready = (fx.ready || 0) - B.big.cost;
      var p = bigP(S, c);
      var x = { label: c.label, fx: fx, lean: c.lean, out: [{ p: p, fx: c.ok, news: c.okN }, { p: Math.round((1 - p) * 100) / 100, fx: c.bad, news: c.badN }] };
      if (c.note) x.note = c.note;
      return x;
    });
    return { title: T.bigHead, tag: T.bigTag, text: txt, choices: ch };
  }
  function bigChoose(S, d, a, A) {
    var v = bigView(S, d), c = v.choices[a || 0] || v.choices[0], lines = [];
    lean(S, c.lean, v.choices);
    var res = A.fx(c.fx), ok = A.rnd() < c.out[0].p, o = ok ? c.out[0] : c.out[1];
    A.fx(o.fx).forEach(function (x) { res.push(x); });
    if (ok) A.fx({ bigOk: 1 });
    S.yr.big = (S.yr.big || 0) + 1; if (ok) S.yr.bigOk = (S.yr.bigOk || 0) + 1;
    S.bigAll = (S.bigAll || 0) + 1; S.lastBig = ok ? 'ok' : 'bad';
    if (S.cnt.heavy < 0) S.cnt.heavy = 0;
    if (o.news) { lines.push(o.news); A.news(o.news, ok ? 'good' : 'bad'); }
    return { fx: res, lines: lines };
  }
  function tryBig(S, A) {
    var at = S.yr.bigAt || []; if (!at.length || at[0] > S.w) return false;
    var key = bigKey(S), set = bigSet(key); S.bigN = S.bigN || {};
    at.shift();
    if ((S.bigN[key] || 0) >= set.text.length) return false; // 같은 글로 두 번 오지 않게
    A.queue({ kind: 'custom', id: 'big', data: { key: key, i: S.bigN[key] || 0, after: S.lastBig || null } });
    S.bigN[key] = (S.bigN[key] || 0) + 1;
    return true;
  }
  /* ---------- 「마음에 남은 출동」 ---------- */
  function talkView(S, d) {
    var txt = TK.text[Math.min(TK.text.length - 1, d.i || 0)];
    if (d.after) txt = TK.after[d.after] + txt;
    return { title: T.talkHead, tag: T.talkTag, text: txt, choices: TK.choices.map(function (c) { var x = { label: c.label, fx: Object.assign({}, c.fx), lean: c.lean }; if (c.note) x.note = c.note; if (c.out) x.out = c.out; return x; }) };
  }
  function talkChoose(S, d, a, A) {
    var v = talkView(S, d), src = TK.choices[a || 0] || TK.choices[0], c = v.choices[a || 0] || v.choices[0], lines = [];
    lean(S, c.lean, v.choices);
    var res = A.fx(c.fx);
    if (c.out) { var o = A.rnd() < c.out[0].p ? c.out[0] : c.out[1]; A.fx(o.fx).forEach(function (x) { res.push(x); }); if (o.news) lines.push(o.news); }
    if (src.act === 'talk') { S.flags.talked = true; S.calm = Math.max(S.calm || 0, S.w + 4); S.lastTalk = 'talked'; }
    else if (src.act === 'hold') { S.flags.y_hpCap = true; S.lastTalk = 'hold'; }
    else S.lastTalk = 'talked';
    if (S.cnt.heavy < 0) S.cnt.heavy = 0;
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  /* 자동: 체력이 낮을수록 체력을 무겁게 보고, 마음에 남는 출동은 −3으로 셈해 가장 나은 쪽(2번이 늘 '무난한 쪽'이 아니게) */
  function bigAuto(S, d) {
    var v = bigView(S, d || { key: bigKey(S), i: 0 }), w = S.res.hp >= 55 ? 0.5 : 1.5, best = 0, bs = -1e9;
    v.choices.forEach(function (c, i) {
      var s = 0;
      function add(fx, k) { Object.keys(fx || {}).forEach(function (x) { var n = fx[x] * k; s += x === 'hp' ? n * w : x === 'heavy' ? -3 * n : n; }); }
      add(c.fx, 1); add(c.out[0].fx, c.out[0].p); add(c.out[1].fx, c.out[1].p);
      if (s > bs) { bs = s; best = i; }
    });
    return best;
  }
  H.custom = {
    big: { view: function (S, d) { bind(S); return bigView(S, d); }, choose: bigChoose, auto: bigAuto },
    talk: { view: function (S, d) { bind(S); return talkView(S, d); }, choose: talkChoose, auto: function () { return 1; } }
  };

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
      if (S.path === 'admin') p -= 0.15;
    }
    if (S.block > 0) p -= 0.15;
    return clamp(p, kind === 'review' && p <= 0 ? 0 : 0.03, 0.9);
  }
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
      if (A.rnd() < promoP(S, 'chief')) { to = 4; how = 'chief'; } else msg = T.chiefNo;
    }
    to = Math.min(from + 1, to);
    if (to > from && S.block > 0) { S.block--; to = from; msg = T.promoBlocked; how = null; }
    S.rankI = to;
    var lines = [];
    if (msg) lines.push(msg);
    if (to > from) lines.push(how === 'chief' ? T.chiefOk : how ? fill(T.promoEarly, { how: how, r: T.rankNames[RANKS[to]] }) : fill(T.promoKeep, { r: T.rankNames[RANKS[to]] }));
    if (lines.length) { A.queue({ kind: 'note', head: T.promoHead, text: lines.join(' ') }); A.news(lines[lines.length - 1], to > from ? 'good' : 'bad'); }
  }
  function setEnd(S, k) { if (S.endKind) return; S.endKind = k; S.endY = yearOf(S); S.endNow = 1; }

  /* ---------- 감사 ---------- */
  function audit(S, A) {
    var due = S.covers.filter(function (c) { return !c.done && (c.si < S.si || c.w < S.w); }), lines = [];
    due.forEach(function (c) {
      c.done = 1;
      if (A.rnd() < c.p) { S.found = (S.found || 0) + 1; S.block = (S.block || 0) + 1; A.fx({ eval: c.eval, disc: 1 }); lines.push(fill(T.auditFound, { what: c.what })); }
    });
    var h = Math.min(2, (S.honestEv || 0) - (S.honestPaid || 0));
    if (h > 0) { S.honestPaid = (S.honestPaid || 0) + h; A.fx({ eval: B.honestEval * h }); lines.push(T.auditHonest); }
    if (lines.length) A.queue({ kind: 'note', head: T.auditHead, text: lines.join(' ') });
    else A.news(T.auditClean, 'info');
  }

  /* ---------- 흐름 ---------- */
  H.start = function (S) {
    S.rankI = 0; S.rank = 's0'; S.lean = {}; S.leanOpp = {}; S.covers = []; S.found = 0; S.honest = 0; S.honestPaid = 0; S.block = 0;
    S.nameAt = {}; S.home = 'one'; S.bigN = {}; S.talkN = 0; S.bigAll = 0;
    bind(S);
  };
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^y_|^st\d$|^w_|^m_|^calm$/.test(f)) delete S.flags[f]; });
    var y = yearOf(S), ph = phaseOf(S);
    S.flags['st' + ph] = true; S.flags.ff = true;
    if (S.path) S.flags['pc_' + S.path] = true;
    if (S.si === 0) S.flags.calm = true;
    var rk = RANKS[S.rankI]; if (rk !== S.rank) { S.rank = rk; S.rankUpSi = S.si; }
    S.nameAt[S.si] = stName(S.si);
    S.yr.tk = {}; S.yr.big = 0; S.yr.bigOk = 0; S.calm = 0;
    var wk = S.si === 0 ? B.bigWeeks1 : (B.bigTwice && B.bigTwice[ST0[S.si].id]) || B.bigWeeks;
    if (S.path === 'admin' && !(B.bigTwice && B.bigTwice[ST0[S.si].id])) wk = wk.slice(0, 1); // 큰 출동 두 번이 목표인 해는 예방 길도 두 번
    S.yr.bigAt = wk.map(function (w) { return K.w0(w) + Math.floor(A.rnd() * 3) - 1; });
    if (S.si > 0) S.openLines.push([T.rankNow, T.rankNames[S.rank]]);
    if (S.si > FORK_SI && !S.path) A.queue({ kind: 'cross' });
  };
  H.tut = function (S, t, A) { if (S.tut >= D.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good'); };
  H.afterFx = function (S) {
    if (S.flags && (S.flags.hpCap || S.flags.y_hpCap) && S.res.hp > 90) S.res.hp = 90;
    if (S.cnt && S.cnt.heavy < 0) S.cnt.heavy = 0;
  };
  H.task = function (S, t, mode, A) {
    bind(S);
    if (mode === 'good') { S.yr.tk = S.yr.tk || {}; S.yr.tk[t.k] = (S.yr.tk[t.k] || 0) + 1; }
  };
  function monthOf(w) { return D.MONTHS[Math.floor(Math.min(47, w) / 4)]; }
  H.week = function (S, A) {
    bind(S);
    S.lowUsed = S.lowUsed || []; S.queue.forEach(function (q) { if (q.kind === 'low' && !q.t) { q.t = lowText(D.LOW.filter(function (l) { return l.res === q.id; })[0], S); S.lowUsed.push(q.t); } });
    var y = yearOf(S);
    var nx = shiftAt(S, S.w + 1); delete S.flags.w_duty; delete S.flags.w_off;
    if (nx === 'duty') S.flags.w_duty = true; else if (nx === 'off') S.flags.w_off = true;
    var mo = monthOf(S.w + 1); delete S.flags.m_summer; delete S.flags.m_winter; delete S.flags.m_alert;
    if (mo >= 6 && mo <= 9) S.flags.m_summer = true; else if (mo === 12 || mo === 1 || mo === 2) S.flags.m_winter = true;
    if ((S.w >= 39 && S.w <= 42) || S.w === 26 || S.w === 27) S.flags.m_alert = true;
    if (S.flags.calm && S.w >= 4 + 13) delete S.flags.calm;
    if (S.calm && S.w < S.calm) S.flags.talkOff = true; else { delete S.flags.talkOff; if (S.calm && S.w >= S.calm) S.calm = 0; }
    if (S.flags.toFire && S.path === 'admin') { delete S.flags.toFire; setPath(S, 'fire'); }
    // 준비는 주마다 줄어든다
    var dec = B.readyDecay * (S.path === 'fire' ? 0.7 : S.path === 'admin' ? 1.3 : 1) * (S.know.indexOf('hoseRoll') >= 0 ? 0.75 : 1);
    S.res.ready = clamp(S.res.ready - dec, 0, 100);
    if (S.si === 0 && B.eduWeeks.indexOf(S.w) >= 0) A.spawn('drill');
    var free = !S.queue.length && !S.sick && !A.tutOn();
    if (free && !S.path && S.si === FORK_SI && S.w > P.CROSS.week) { A.queue({ kind: 'cross' }); free = false; }
    if (free && tryBig(S, A)) free = false;
    if (free && S.talkN < B.talkAt.length && (S.cnt.heavy || 0) >= B.talkAt[S.talkN] && S.w >= 3) {
      A.queue({ kind: 'custom', id: 'talk', data: { i: S.talkN, after: S.lastTalk || null } }); S.talkN++; free = false;
    }
    if (free && y === 2 && !S.fired['d:f_offduty'] && S.w >= 6 && shiftAt(S, S.w) === 'off') { S.fired['d:f_offduty'] = 1; A.queue({ kind: 'dilemma', id: 'f_offduty' }); free = false; }
    if (free && (y === 16 || y === 20) && !S.fired['d:f_body'] && S.w >= 5 && (S.collapses || 0) >= 2) { S.fired['d:f_body'] = 1; A.queue({ kind: 'dilemma', id: 'f_body' }); }
    if (y >= B.auditFrom && S.w === K.w0(B.auditWeek)) audit(S, A);
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    lean(S, c.lean, d.choices);
    if (c.honest) S.honest = (S.honest || 0) + 1;
    if (c.honest === true) S.honestEv = (S.honestEv || 0) + 1;
    if (c.cover) addCover(S, c);
    if (c.home) S.home = c.home;
    if (c.wait) { var w = S.tasks.filter(function (x) { return !x.over; }).sort(function (a2, b2) { return a2.left - b2.left; })[0]; if (w) { w.left -= c.wait; A.news(fill(T.waitNews, { t: w.title }), 'info'); } }
    if (c.flag === 'parental') S.block = (S.block || 0) + 1;
    if (c.end) setEnd(S, c.end);
  };
  H.cross = function (S, p) { setPath(S, p.id); };
  H.yearClose = function (S, A) {
    if (S.si === 0) {
      S.probOk = S.yr.goal === 'ok';
      if (!S.probOk) S.block = (S.block || 0) + 1;
      A.queue({ kind: 'note', head: T.rankNames.s0, text: S.probOk ? T.probOk : T.probLate });
    }
    if (!S.endNow && S.si < STAGES.length - 1) rankStep(S, A);
    if (S.si >= STAGES.length - 1 && !S.endKind) S.endKind = endKindOf(S);
  };
  H.skip = function (S, n, info, lines, habit) {
    var rk = RANKS[S.rankI];
    if (rk !== S.rank) lines.push([T.rankNow, T.rankNames[rk]]);
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    var pay = P.MORE && P.MORE.WALLET ? Math.round(P.MORE.WALLET.perYear(S) * B.skipCoin * n) : 0;
    if (pay) S.coin = Math.round((S.coin || 0) + pay);
    ['drl'].forEach(function (k) { S.cnt[k] = (S.cnt[k] || 0) + Math.round(yrN(S, k) * 0.8 * n); });
  };

  /* ---------- 한 해 정리 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) { var y = yearOf(S); if (x.c && !x.c(S)) return false; return !(x.y && (y < x.y[0] || y > x.y[1])); }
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
        if (tag === 'heavy') return (S.cnt.heavy || 0) >= 2;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  function gradeOf(v) { return T.grades[v >= 80 ? 3 : v >= 60 ? 2 : v >= 40 ? 1 : 0]; }
  function readyWord(v) { return T.readyWord[v >= 65 ? 2 : v >= 40 ? 1 : 0]; }
  H.yearRows = function (S) {
    return [[T.rankNow, T.rankNames[S.rank]], [T.yearGrade, gradeOf(S.res.eval)], [T.yearBig, (S.yr.big || 0) + '번 · ' + T.bigOkWord + ' ' + (S.yr.bigOk || 0)], [T.yearReady, Math.round(S.res.ready) + ' ' + readyWord(S.res.ready)]];
  };
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var p = S.path && find(paths, S.path), of = S.si >= OFF_FROM ? find(D.OFFS, S.assign.off) : null;
    return [postFor(S, S.si), of && of.name, p && p.name].filter(Boolean).join(' · ');
  };
  function endKindOf(S) {
    if (S.endKind) return S.endKind;
    if (isChief(S)) return 'chief';
    return S.path || 'fire';
  }
  H.title = function (S) {
    var k = endKindOf(S), l = topLean(S), o = { r: T.rankNames[S.rank], y: S.endY || yearOf(S), p: l ? D.LEAN[l].pre : '' };
    return fill(l && D.TITLES_L[k] ? D.TITLES_L[k] : D.TITLES[k] || '', o);
  };
  H.endInfo = function (S) {
    var k = endKindOf(S), o = { y: S.endY || yearOf(S) };
    var key = k === 'quit' && (S.endY || 0) >= 24 ? 'quitLast' : k;
    var L = [], l = topLean(S);
    if (l) L.push(D.LEAN[l].line);
    var ok = Math.round(S.cnt.bigOk || 0); L.push(ok ? fill(END.bigN, { n: S.bigAll || 0, k: ok }) : END.big0);
    if (S.flags.talked) L.push(END.talked); else if ((S.cnt.heavy || 0) >= 2) L.push(fill(END.heavy, { n: Math.round(S.cnt.heavy) }));
    var cv = (S.covers || []).length; if (cv) L.push(fill(END.covers, { n: cv }));
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(fill(END.restN, { n: S.rests.length }));
    var pe = { fire: END.pathFire, rescue: END.pathRescue, ems: END.pathEms, admin: END.pathAdmin }[S.path];
    /* v24: 결말 글 = 길 결말 첫 문장 + 그 판에서 있었던 일(시작 조건·큰 선택·줄기·사람·올해 사정). 조각은 data.js D.END_BITS */
    var pp = pe && k !== S.path ? pe : '';
    var bits = (D.END_BITS || []).concat(pp ? [{ g: 'stem', id: 'path', pri: 1, text: pp }] : []);
    var C1 = C0 || root.FPCore;
    return { head: T.endHead, text: K.endCompose(P, S, { bits: bits, path: fill(END[key] || '', o), q: { stem: 2 }, fill: function (t) { return C1 ? C1.vFill(P, S, t) : t; }, who0: '' }), lines: L.slice(0, 3),
      rows: [[T.rankNow, T.rankNames[S.rank]], [T.bigOk, ok + '번'], [T.drl, Math.round(S.cnt.drl || 0) + '건'], [T.heavy, Math.round(S.cnt.heavy || 0) + '건'],
        [T.disc, (S.found || 0) + '회'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'ready', 'team', 'eval']; };
  function word(p) { return T.promoWords[p < 0.25 ? 0 : p < 0.55 ? 1 : 2]; }
  H.growth = function (S) {
    bind(S);
    var rows = [[T.rankNow, T.rankNames[S.rank] + ' · ' + postFor(S, S.si)], [T.skill, lv(S) + T.stage], [T.ready, Math.round(S.res.ready) + ' ' + readyWord(S.res.ready)],
      [T.eval, gradeOf(S.res.eval) + ' ' + Math.round(S.res.eval)], [T.cit, Math.round(S.res.cit) + '']];
    var ek = earlyKind(S);
    if (ek) rows.push([T.promoNext, (ek === 'exam' ? T.promoExam : T.promoReview) + ' · ' + word(promoP(S, ek))]);
    else if (yearOf(S) === 20 && S.rankI === 3) rows.push([T.promoNext, T.rankNames.s4 + ' · ' + word(promoP(S, 'chief'))]);
    rows.push([T.yearBig, (S.yr.big || 0) + '번 · 모두 ' + Math.round(S.cnt.bigOk || 0) + '번 ' + T.bigOkWord], [T.drl, Math.round(S.cnt.drl || 0) + '건']);
    if ((S.cnt.heavy || 0) > 0) rows.push([T.heavy, Math.round(S.cnt.heavy) + '건']);
    if (!S.path && yearOf(S) <= 4) rows.push([T.rsc, Math.round(S.cnt.rsc || 0) + ''], [T.emt, Math.round(S.cnt.emt || 0) + '']);
    if ((S.cnt.study || 0) > 0) rows.push([T.study, Math.round(S.cnt.study) + '']);
    if (S.found) rows.push([T.disc, S.found + '회']);
    return rows;
  };
  H.dayOk = function (S, d) {
    if (d.needRankUp && S.rankUpSi !== S.si) return false;
    if (S.endKind && S.endNow && d.id.indexOf('promo') === 0) return false;
    return true;
  };
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, y = yearOf(S), ph = phaseOf(S);
    sc.stage = S.si; sc.year = y; sc.rank = S.rank || 's0'; sc.level = S.res && S.res.skill !== undefined ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    sc.room = isChief(S) && ph === 4 ? 'chief' : S.path === 'admin' ? 'admin' : ph >= 3 ? 'lead' : S.path || 'center';
    sc.home = S.home === 'fam' ? 'fam' : 'one';
    sc.kids = sc.home === 'fam' ? (y >= 12 ? 2 : y >= 6 ? 1 : 0) : 0;
    sc.lead = ph >= 3 ? 1 : 0; sc.senior = ph >= 2 ? 1 : 0;
    sc.ready = S.res ? Math.round(S.res.ready) : 50;
    sc.big = Math.min(4, (S.yr && S.yr.big) || 0);
    sc.logs = Math.min(10, Math.round((S.tasks || []).filter(function (t) { return t.k === 'paper' || t.k === 'ems'; }).length * 2 + ((S.yr && S.yr.tk && S.yr.tk.ems) || 0) / 3));
    sc.calls = Math.min(6, (S.tasks || []).filter(function (t) { return ['ems', 'minor', 'rescue', 'fire', 'bee'].indexOf(t.k) >= 0; }).length);
    sc.shift = S.res ? shiftAt(S, S.w || 0) : 'duty';
    sc.alert = S.flags && S.flags.m_alert ? 1 : 0;
    sc.mateQuit = S.flags && S.flags.munQuit ? 1 : 0;
    D.SCENE.forEach(function (o) {
      var wh = o.when; if (!wh) return;
      if ((wh.study && (cn.study || 0) >= wh.study) || (wh.drl && (cn.drl || 0) >= wh.drl) || (wh.honest && (S.honest || 0) >= wh.honest) || (wh.flag && (S.flags || {})[wh.flag])) sc[o.id] = 1;
    });
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  function gOf(id, S) { var g = D.GOALS[id]; if (g.kind === 'path6') { var p = S && S.path && g[S.path] ? S.path : 'fire'; return g[p]; } return g; }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'lv') return lv(S);
    if (g.kind === 'probation') return S.res.eval >= 40 && !(S.found > 0) ? (S.cnt.drl || 0) : Math.min(g.target - 1, S.cnt.drl || 0);
    if (g.kind === 'yrTask') return (S.yr.tk && S.yr.tk[g.task]) || 0;
    if (g.kind === 'bigYr') return S.yr.bigOk || 0;
    return 0;
  }
  P.GOALS = {};
  Object.keys(D.GOALS).forEach(function (id) {
    P.GOALS[id] = {
      get text() { return gOf(id, cur).text; }, get target() { return gOf(id, cur).target; },
      cur: function (S) { bind(S); return gCur(gOf(id, S), S); }
    };
  });
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { ems: 'amb_spot', minor: 'market_spot', rescue: 'truck_spot', bee: 'tree_spot', fire: 'truck_spot', gear: 'gear_spot', drill: 'yard_spot', paper: 'desk', safety: 'counter',
    arrive: 'desk', roster: 'board_spot', suit: 'gear_spot', mask: 'gear_spot', truck: 'truck_spot', bell: 'amb_spot', report: 'desk', handover: 'board_spot' };
  P.milestone = function (S) { return !!S.probOk; };
  P.endKind = endKindOf;
  P.leanOf = topLean;
  P.phaseOf = phaseOf; P.bigKey = bigKey;

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  function jinLine(S) {
    var y = S && S.si !== undefined ? ST0[S.si].year : 1;
    return y < 9 ? '1~6년차에는 동네 고등학생·수험생입니다. 소방 공채를 준비합니다.' : y < 12 ? '9년차에 진 소방사로 푸른결119안전센터에 신임으로 왔습니다.' : y < 16 ? '진 소방사로 푸른결119안전센터에 신임으로 와 지금은 진 소방교입니다.' : '진 소방사로 푸른결119안전센터에 신임으로 와 지금은 진 소방장입니다.';
  }
  /* 사람 이름표: 해가 가면 계급이 바뀌고(names), 그만둔 사람은 이름만(gone = [깃발, 이름]) */
  function nameAt(p, S) {
    if (!S || S.si === undefined) return p.name; if (p.gone && S.flags && S.flags[p.gone[0]]) return p.gone[1];
    var y = ST0[S.si].year, n = p.name; Object.keys(p.names).forEach(function (k) { if (y >= +k) n = p.names[k]; }); return n;
  }
  var MO = root.FIREFIGHTER_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO) {
    MO = Object.assign({}, MO);
    if (MO.PEOPLE) MO.PEOPLE = MO.PEOPLE.map(function (p) {
      var x = Object.assign({}, p, { role: ROLE[p.role] || p.role });
      if (p.names) Object.defineProperty(x, 'name', { enumerable: true, get: function () { return nameAt(p, cur); } });
      if (p.id === 'jin') Object.defineProperty(x, 'line', { enumerable: true, get: function () { return jinLine(cur); } }); // v24: 진의 소개는 그 판의 해에 맞춤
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
  P.VARY = { rate: 0.45, rate0: 0.7, min: 1, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y2', 1.2]], keep: ['f_hose', 'f_old', 'f_quota'] }; // 갈라지는 줄기의 시작 창
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '소방관이 된 길', opts: [
      { id: 'gong', name: '공채 시험 합격', text: '보고·일지가 덜 힘듭니다. 현장 장비는 처음이라 준비가 낮습니다.', fx: { ready: -4 }, mod: { cost: { paper: 0.85 } }, prefer: ['f_hose', 'f_quota'] },
      { id: 'emt', name: '응급구조사 경력', text: '구급 출동이 덜 힘듭니다. 화재·구조 장비는 낯설어 준비가 낮습니다.', fx: { skill: 8, ready: -6 }, mod: { cost: { ems: 0.85 } }, prefer: ['f_cpr', 'f_drunk'] },
      { id: 'mil', name: '의무소방 출신', text: '준비가 높게 시작합니다. 시민 응대가 서툴러 신뢰가 덜 오릅니다.', fx: { ready: 8 }, mod: { gainMul: { cit: 0.9 } }, prefer: ['f_alarm', 'f_hose'], unlock: 1 }
    ] },
    { id: 'habit', name: '몸과 생활', opts: [
      { id: 'swim', name: '수영·운동 습관', text: '체력이 조금 빨리 돌아옵니다. 훈련이 더 자주 옵니다.', mod: { regen: 0.15, rate: { drill: 1.15 } }, prefer: ['f_junior', 'p_res3'] },
      { id: 'light', name: '잠이 얕은 편', text: '늘 깨어 있어 준비가 높게 시작합니다. 체력 회복이 느립니다.', fx: { ready: 6 }, mod: { regen: -0.15 }, prefer: ['f_mate', 'f_quiet'] },
      { id: 'town', name: '동네 모임 활동', text: '시민 신뢰가 높게 시작하고 안전교육이 더 자주 와서 더 힘듭니다.', fx: { cit: 6 }, mod: { rate: { safety: 1.3 }, cost: { safety: 1.15 } }, prefer: ['f_teach', 'f_bee'] }
    ] },
    { id: 'mate', name: '같은 센터', opts: [
      { id: 'seo', name: '꼼꼼한 팀장', text: '준비가 높게 시작하고 장비 점검이 더 자주 옵니다.', fx: { ready: 6 }, mod: { rate: { gear: 1.2 } }, prefer: ['f_hose', 'f_junior'] },
      { id: 'young', name: '젊은 팀', text: '팀 신뢰가 높게 시작합니다. 팀 신뢰가 걸린 선택의 손익이 커집니다.', fx: { team: 6 }, dlg: { team: 1.25 }, prefer: ['f_mate', 'f_quiet'] },
      { id: 'far', name: '외곽 센터', text: '구조 출동이 늘어 숙련이 더 오르지만 체력 회복이 느립니다.', mod: { rate: { rescue: 1.2, minor: 0.8 }, gainMul: { skill: 1.1 }, regen: -0.1 }, prefer: ['f_old', 'f_bee'] }
    ] }
  ];
  P.SITS = [
    { id: 'newgear', name: '장비가 새로 온 해', text: '새 장비로 점검이 덜 오고 준비가 더 잘 오릅니다.', mod: { rate: { gear: 0.85 }, gainMul: { ready: 1.2 } } },
    { id: 'calm', name: '출동이 뜸한 해', text: '신고가 줄어 구급 출동이 덜 오고 체력이 조금 빨리 돌아옵니다.', mod: { rate: { ems: 0.85 }, regen: 0.1 } },
    { id: 'heat', name: '폭염과 한파의 해', text: '더위와 추위가 심해 구급·구조 출동이 늘고 체력 회복이 느립니다.', mod: { rate: { ems: 1.2, rescue: 1.15 }, regen: -0.15 } },
    { id: 'short', name: '인원이 빠진 해', text: '팀 인원이 줄어 한 사람이 맡는 출동이 늘고 팀 신뢰가 걸린 선택의 손익이 커집니다.', mod: { regen: -0.1, rate: { ems: 1.1 } }, dlg: { team: 1.3 } },
    { id: 'drill', name: '훈련이 많은 해', text: '훈련이 자주 와 힘들지만 숙련이 더 오릅니다.', mod: { rate: { drill: 1.3 }, cost: { drill: 1.1 }, gainMul: { skill: 1.15 } } },
    { id: 'safeyr', name: '안전 점검이 많은 해', text: '안전교육·점검이 늘어 시민 신뢰가 더 오르지만 보고·일지도 늘어납니다.', mod: { rate: { safety: 1.4, paper: 1.15 }, gainMul: { cit: 1.2 } } }
  ];
  // v24: 판마다 바뀌는 사람 이름({p:역할}), 갈래 기록
  P.CAST = {
    chief: [{ name: '곽 과장님' }, { name: '추 과장님' }, { name: '도 과장님' }, { name: '마 과장님' }],
    liaison: [{ name: '인 복지사' }, { name: '채 복지사' }, { name: '표 복지사' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  P.SCORE = { label: '잘 마친 큰 출동', get: function (S) { return Math.round(S.cnt.bigOk || 0); } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  root.FIREFIGHTER_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
