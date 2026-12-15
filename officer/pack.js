/* 첫 소대 묶음: officer/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것
   - 계급(S.rank)과 자리: 대표 해 이름이 계급·자리·길에 따라 바뀐다(STAGES 이름은 getter).
   - 인원: 주마다 빈칸 비율(S.short/S.cap)을 정한다. 10%를 넘으면 안전이 깎인다. 빈칸이 많은 주에는 「빈자리」 창(한 해 두 번까지).
   - 안전이 60·40·20 아래로 내려가면 「사고 보고」 창. 정식 보고는 사고 보고 건수가 늘고, 줄여 보고는 덮은 일로 남는다.
   - 덮은 선택(cover)은 다음 감사(3년차부터 해마다 40주)에 정한 확률로 드러난다. 드러나면 평정이 깎이고 다음 심사가 불리하다. 두 번 드러나면 징계 전역.
     정식 보고(honest)는 감사 때 평정으로 돌아온다(한 번에 둘까지).
   - 장기복무 선발(3년차 끝, 미루면 5년차 끝), 소령(10년차 끝, 떨어지면 12년차에 한 번 더), 중령(16년차 끝). 확률은 평정·지휘력·교육 성적·깃발·길.
   - 결말은 S.endKind: ltc 대대장 | maj20 소령 20년 | honor 명예전역 | quit 희망전역 | term 의무복무 만료 | age 근속정년 | disc 징계 전역.
     5년차 전에는 결말이 나지 않는다. 그해 끝에 끝나는 결말은 S.endNow(엔진 core.js 가 읽음).
   - 선택 성향(lean)을 세어 결말 칭호 앞말로 쓴다.
   깃발을 읽는 곳: data.js 의 EVENTS(cond), 딜레마 cond, 아래 rollP(진급 확률), crewNow(가용 인원), 감사. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.OFFICER_DATA || (isNode && require('./data.js'));
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T, {
    goalGood: '제대로 마친 일 {n}건', honestNote: '정식 기록으로 남습니다',
    promoNext: '다음 심사', postNow: '자리', crewHead: '가용 인원', safeHead: '안전', foundHead: '드러난 일', coverHead: '덮은 일'
  });
  var B = Object.assign({}, D.BAL), ST0 = D.STAGES, END = D.END, GAP = D.GAP, ACC = D.ACC;
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}([」』"')\]]*)\{([^{}\s]{1,2})\}/g, function (m, k, q, j) { return o[k] === undefined ? m : o[k] + q + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function absW(S) { return S.si * 48 + S.w; }
  function yearOf(S) { return ST0[S.si].year; }

  /* ---------- 지금 판: 이름·제목 getter 가 읽는다 ---------- */
  var cur = null;
  function bind(S) { if (S && S.res) cur = S; return S; }
  var RANK0 = ['2lt', '1lt', '1lt', 'cpt', 'cpt', 'cpt', 'maj', 'maj', 'ltc'];
  function rankFor(S, si) {
    if (!S) return RANK0[si];
    if (si <= 0) return '2lt';
    if (si <= 2) return '1lt';
    if (si <= 5) return 'cpt';
    if (si <= 7) return S.majOk ? 'maj' : 'cpt';
    return S.ltcOk ? 'ltc' : 'maj';
  }
  function tierOf(S, si) { if (si === undefined) si = S ? S.si : 0; if (si <= 2) return 0; if (si <= 4) return 1; if (si <= 7) return 2; return S && S.ltcOk === false ? 2 : 3; }
  function postFor(S, si) {
    var id = ST0[si].id, p = D.POSTS[id]; if (typeof p === 'string') return p;
    if (id === 'y20') return S && S.ltcOk === false ? p.maj : p.ltc;
    if (id === 'y12' && S && S.majOk === false) return p.cpt;
    return p[(S && S.path && p[S.path]) ? S.path : 'none'] || p.none;
  }
  function stName(i) {
    var S = cur;
    if (S && S.nameAt && S.nameAt[i] && i < S.si) return S.nameAt[i];
    var rk = S && i === S.si && S.rank ? S.rank : RANK0[i];
    return T.rankNames[rk] + ' ' + postFor(S, i);
  }
  var STAGES = ST0.map(function (st, i) {
    var x = {}; Object.keys(st).forEach(function (k) { x[k] = st[k]; });
    Object.defineProperty(x, 'name', { enumerable: true, get: function () { return stName(i); } });
    return x;
  });

  /* 할 일 제목은 단계(소대장·중대장·참모·대대장)마다 */
  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k])); delete t.titles;
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { return k === 'family' && solo(cur) ? D.FAMILY_SOLO : D.TITLES_BY_TIER[k][tierOf(cur)]; } }); // 혼자 사는 해에는 아이·배우자 일이 없다
    TASKS[k] = t;
  });

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST0, c.from || 1); return x; });
  function optMod(o) { var m = { rate: o.mod || {}, gain: o.gainMod || {}, cost: o.cost || {}, regen: o.regen || 0 }; if (o.goodBonus) m.goodBonus = o.goodBonus; return m; }
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }); }
  var STY_FROM = K.fromYear(ST0, D.ASSIGN_META.style.from), HOME_FROM = K.fromYear(ST0, D.ASSIGN_META.home.from);
  /* 예고했던 일: byTier 가 있으면 단계(소대장·중대장·참모·대대장)마다 글이 다른 사건 넷으로 나눈다 */
  var WARN = [];
  D.WARN_EVENTS.forEach(function (e) {
    var w = e.when || {}, g = w.style ? 'style' : 'home', o = w[g], from = g === 'style' ? STY_FROM : HOME_FROM;
    (e.byTier || [null]).forEach(function (bt, t) {
      var x = Object.assign({}, e); delete x.byTier;
      if (bt) { x.id = e.id + '_t' + t; x.text = bt.text; x.okText = bt.okText; }
      x.week = K.w0(w.week); x.cond = function (S) { return S.si >= from && S.assign[g] === o && (!bt || tierOf(S) === t); };
      WARN.push(x);
    });
  });

  /* ---------- 선택지 손질: 덮은 선택은 "나중에 p% 평정 −n"으로 보이게(실제 셈은 감사에서 한 번) ---------- */
  function prep(c) {
    var x = Object.assign({}, c);
    if (c.cover) x.out = [{ p: c.cover.p, delay: 999, fx: { eval: c.cover.eval } }, { p: Math.round((1 - c.cover.p) * 100) / 100, delay: 999, fx: {} }];
    if (c.honest) x.out = (x.out || []).concat([{ p: 1, delay: 999, fx: { eval: B.honestEval } }]); // 정식 보고는 다음 감사 때 평정 +3(실제 셈은 audit 에서 한 번)
    return x;
  }
  function prepD(d) { var x = Object.assign({}, d); if (d.choices) x.choices = d.choices.map(prep); return x; }
  /* 해마다 정해진 주가 없는 딜레마(year 99)는 pack 이 부른다. 조건이 붙은 길 사건은 딜레마로 옮긴다(엔진의 길 사건은 cond 를 보지 않음) */
  var DLG = K.timed(ST0, D.DILEMMAS.filter(function (d) { return d.year !== 99; })).map(prepD)
    .concat(D.DILEMMAS.filter(function (d) { return d.year === 99; }).map(function (d) { var x = prepD(d); x.stage = 'never'; x.week = -1; delete x.year; return x; }));
  function need(p) {
    var n = p.need; if (!n) return null;
    if (p.id === 'front') return { text: n.text, now: function (S) { return T.trust + ' ' + Math.round(S.res.trust); }, ok: function (S) { return S.res.trust >= n.trust; } };
    if (p.id === 'staff') return { text: n.text, now: function (S) { return T.eval + ' ' + Math.round(S.res.eval); }, ok: function (S) { return S.res.eval >= (S.flags.grad ? n.eval - 5 : n.eval); } };
    return { text: n.text, now: function (S) { return S.flags.exitReady ? '써 둠' : '안 씀'; }, ok: function (S) { return !!S.flags[n.flag]; } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p), m = p.mod || {};
    x.mod = { gainMul: m.skillRate ? { skill: m.skillRate } : {}, gain: m.gain || {}, rate: m.rate || {}, regen: m.regen || 0 };
    x.promo = m.promo || 0; x.ltcBonus = m.ltcBonus || 0;
    x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p);
    var ev = K.timed(ST0, p.events).map(function (e) { e.title = e.title || p.name; return prepD(e); });
    ev.filter(function (e) { return e.cond; }).forEach(function (e) { var c0 = e.cond, y = Object.assign({}, e); y.cond = function (S) { return S.path === p.id && c0(S); }; y.tag = y.tag || p.name; DLG.push(y); });
    x.events = ev.filter(function (e) { return !e.cond; });
    return x;
  });
  var YEARLY = ['adminLoad', 'quietFix', 'ncoSide', 'ltSide', 'sentSoldier', 'staffLeft', 'ltLeft', 'leaveAll'];
  var FLAGS = { st0: D.FLAGS.st0, st1: D.FLAGS.st1, st2: D.FLAGS.st2, st3: D.FLAGS.st3, grad: D.FLAGS.grad, rearMove: D.FLAGS.rearMove,
    y_adminLoad: D.FLAGS.adminLoad, y_quietFix: D.FLAGS.quietFix, y_ncoSide: D.FLAGS.ncoSide, y_ltSide: D.FLAGS.ltSide, repInflate: D.FLAGS.repInflate, repPlan: D.FLAGS.repPlan };
  /* 바닥 면담: 단계 글 가운데 아직 안 쓴 것부터. 가족 글은 혼자 사는 해와 가족과 사는 해가 다르다 */
  function solo(S) { return !S || S.si < HOME_FROM0() || !S.assign.home || S.assign.home === 'bq'; }
  function HOME_FROM0() { return K.fromYear(ST0, D.ASSIGN_META.home.from); }
  function lowText(l, S) {
    var list = l.solo ? (solo(S) ? l.solo : l.fam.filter(function (t) { return yearOf(S) >= 7 || t.indexOf('아이') < 0; })) : l.texts[tierOf(S)], used = (S && S.lowUsed) || []; // 아이는 7년차부터
    return list.filter(function (t) { return used.indexOf(t) < 0; })[0] || list[(S ? S.si : 0) % list.length];
  }
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts; delete x.solo; delete x.fam;
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur; if (S && S.queue && S.queue[0] && S.queue[0].kind === 'low' && S.queue[0].t) return S.queue[0].t; return lowText(l, S); } });
    return x;
  });
  var P = {
    id: 'officer', save: 'jobtycoon.officer', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: D.SEASON.vac, sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'eval', name: T.eval, icon: 'star', max: 100, start: 50, carry: { base: B.evalBase, k: 1 - B.evalCarry } },
      { id: 'trust', name: T.trust, icon: 'heart', max: 100, start: 50, carry: { base: B.trustBase, k: 1 - B.trustCarry } },
      { id: 'fam', name: T.fam, icon: 'room', max: 100, start: 60 },
      { id: 'safe', name: T.safe, icon: 'shield', max: 100, start: 90 },
      { id: 'crew', name: T.crew, icon: 'team', max: 999, start: 27, fmt: function (v) { return Math.round(v) + '/' + ((cur && cur.cap) || 31); } }
    ],
    CNT: [{ id: 'acc', name: T.acc, icon: 'doc', start: 0, unit: '건' }, { id: 'study', name: T.study, icon: 'cap', start: 0, unit: '' }, { id: 'drills', name: T.drills, icon: 'run', start: 0, unit: '건' }],
    STAGES: STAGES,
    SKIP: function (a, b) {
      var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; if (!s) return '';
      if (s.maj && cur && cur.ltcOk === false) return s.maj; // 중령 심사에 떨어진 해에는 대대장 자리를 기다리지 않음
      if (s.staff && cur && cur.path === 'staff') return s.staff;
      return s.text;
    },
    BAL: {
      regen: B.regen, vacRegen: B.vacRegen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress * 1.2, rates: B.rates, monthBusy: B.monthBusy,
      overlapFrom: 4, overlapRate: 0.15,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 0.75,
      rateMul: 0.56, rateCap: 0.32, pileAt: 2, termGain: 1, overStress: 0, overSteps: [3, 7, 13, 21], autoWait: 1, autoGood: 78, autoCards: 1, autoGoalW: 1.5, drift: { ids: ['trust'], to: 58, rate: 0.025 },
      missMul: 1.35, cardMul: 1.0, slots: 3, tutFx: { hp: -1, skill: 2 },
      low: [{ res: 'trust', below: B.lowTrustAt, task: 'talk', add: B.lowRate }]
    },
    TASKS: TASKS,
    TUTORIAL: D.TUTORIAL, TUT_WEEKS: 4, // 안내 8단계는 3월 한 달(설 연휴가 2월이라 엔진 기본값으로는 한 해가 다 안내가 됨)
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'style', label: T.styleLabel, opts: opts(D.STYLES), first: D.ASSIGN_META.style.first, fromStage: STY_FROM, now: T.styleNow },
      { id: 'home', label: T.homeLabel, opts: opts(D.HOMES), first: D.ASSIGN_META.home.first, fromStage: HOME_FROM, now: T.homeNow }
    ] },
    FLAGS: FLAGS,
    WARN_EVENTS: WARN,
    DILEMMAS: DLG,
    EVENTS: K.timed(ST0, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST0, D.FORK.year), week: K.w0(8), head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: LOW,
    hooks: {}
  };
  var H = P.hooks;

  /* ---------- 인원 ---------- */
  var UFS = D.SEASON.ufs.map(K.w0);
  function month(S) { return D.MONTHS[Math.floor(S.w / P.CAL.wpm)]; }
  function capOf(S) { var t = tierOf(S); return t === 2 && S.path === 'staff' ? B.capStaff : B.cap[t]; }
  function crewNow(S, A) {
    var m = month(S), r = B.shortBase + (A.rnd() - 0.5) * 2 * B.shortNoise;
    if (m >= 6 && m <= 8) r += B.shortSummer;
    if (UFS.indexOf(S.w) >= 0) r += B.shortUfs;
    if (m === 12 || m === 1) r += B.shortWinter;
    if (S.res.trust < 40) r += 0.02;
    if (S.flags.roomJunior && S.si > (S.roomSi || 0)) r -= 0.012;
    if (absW(S) < (S.supportTo || 0)) r -= 0.03;
    r = Math.max(0.02, r);
    var cap = capOf(S), extra = (S.flags.y_sentSoldier ? 1 : 0) + (S.flags.y_staffLeft ? 1 : 0) + (S.flags.y_ltLeft ? 1 : 0) + (S.flags.y_leaveAll ? 3 : 0);
    var short = Math.min(cap - 1, Math.round(cap * r) + extra);
    S.cap = cap; S.short = short; S.res.crew = cap - short;
    S.yr.maxShort = Math.max(S.yr.maxShort || 0, short);
    return short / cap;
  }

  /* ---------- 「빈자리」 창 ---------- */
  function gapView(S, d) {
    var t = d.t, sl = find(GAP.slots, d.slot), wy = find(GAP.why, d.why);
    var o = { slot: sl.t[t], who: wy.who[t], why: wy.t, n: d.n, k: d.k };
    return { title: GAP.head, tag: T.crewHead, text: fill(d.k >= 2 ? GAP.textAgain : GAP.text, o), choices: [
      { label: GAP.me[t], fx: { hp: GAP.meHp[t], trust: 3 }, lean: 'people' },
      { label: GAP.call[t], fx: { trust: GAP.callTrust[t], safe: GAP.callSafe[t], eval: 1 }, lean: 'mission' },
      { label: (GAP.reportBy && GAP.reportBy[d.slot]) || GAP.report, fx: { eval: -3, trust: 1 }, out: [{ p: 0.3, fx: { safe: 4 } }, { p: 0.7, fx: {} }], lean: 'rule' }
    ] };
  }
  function gapChoose(S, d, a, A) {
    var v = gapView(S, d), c = v.choices[a || 0], res = A.fx(c.fx), lines = [];
    lean(S, c.lean, v.choices);
    if (c.out) {
      if (A.rnd() < c.out[0].p) { A.fx(c.out[0].fx).forEach(function (x) { res.push(x); }); S.supportTo = absW(S) + 4; lines.push(GAP.supportNews); }
      else lines.push(GAP.noSupport);
    }
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  /* ---------- 「사고 보고」 창 ---------- */
  function accView(S, d) {
    var t = d.t, kd = find(ACC.kinds, d.kind), unit = S.si === 2 ? '중대' : ACC.unit[t]; // 3년차는 부중대장
    var o = { unit: unit, kind: kd.t, after: kd.after, n: (S.cnt.acc || 0) - ((S.yr.cnt0 && S.yr.cnt0.acc) || 0) };
    return { title: ACC.head, tag: T.safeHead, text: fill(ACC.text, o), choices: [
      prep({ label: ACC.report, fx: { eval: -4, acc: 1, trust: 2, safe: 6 }, honest: true, lean: 'rule' }),
      prep({ label: ACC.shrink, fx: { eval: 1 }, cover: { id: 'acc', what: ACC.coverWhat, p: 0.12, eval: -12 }, lean: 'mission' }),
      prep({ label: ACC.prevent, fx: { eval: -4, acc: 1, hp: -6, safe: 12, trust: 3 }, honest: true, lean: 'people' })
    ] };
  }
  function accChoose(S, d, a, A) {
    var v = accView(S, d), c = v.choices[a || 0], res = A.fx(c.fx);
    lean(S, c.lean, v.choices);
    if (c.honest) { S.honest = (S.honest || 0) + 1; if (S.w >= 16 && S.w < 28) S.yr.accU = (S.yr.accU || 0) + 1; }
    if (c.cover) S.covers.push({ what: c.cover.what, p: c.cover.p, eval: c.cover.eval, si: S.si, w: S.w });
    return { fx: res, lines: [] };
  }
  H.custom = {
    gap: { view: function (S, d) { bind(S); return gapView(S, d); }, choose: gapChoose, auto: function (S) { return S.res.hp >= 55 ? 0 : 2; } },
    acc: { view: function (S, d) { bind(S); return accView(S, d); }, choose: accChoose, auto: function () { return 0; } }
  };
  /* 성향: 고른 횟수 ÷ 그 성향 선택지가 있었던 창 수(성향마다 나오는 횟수가 달라서) */
  function lean(S, k, list) {
    S.lean = S.lean || {}; S.leanOpp = S.leanOpp || {};
    if (list) { var seen = {}; list.forEach(function (c) { if (c.lean && !seen[c.lean]) { seen[c.lean] = 1; S.leanOpp[c.lean] = (S.leanOpp[c.lean] || 0) + 1; } }); }
    if (k) S.lean[k] = (S.lean[k] || 0) + 1;
  }

  /* ---------- 선발·진급 ---------- */
  function rollP(S, kind) {
    var c = B[kind], p = c.base + (S.res.eval - (kind === 'sel' ? 60 : 65)) * c.eval + (lv(S) - (kind === 'sel' ? 2 : 4)) * c.lv;
    var study = (S.cnt.study || 0) - (S.flags.schoolLate ? 5 : 0);
    if (c.study) p += Math.min(60, study) * c.study;
    if (c.trust) p += (S.res.trust - 60) * c.trust;
    p += c.col * Math.min(2, S.collapses || 0);
    var pt = S.path && find(paths, S.path);
    if (kind === 'sel') { if (S.flags.civPrep) p += c.civ; if (S.flags.schoolEarly) p += 0.03; }
    if (kind === 'maj') {
      if (pt) p += pt.promo;
      if (S.flags.tf) p += 0.05; if (S.flags.parental) p -= 0.15; if (S.flags.retryHQ) p += 0.08; if (S.flags.rearMove) p -= 0.04;
    }
    if (kind === 'ltc') {
      if (pt) p += pt.promo + pt.ltcBonus;
      if (S.flags.fieldExp) p += 0.08; if (S.flags.treated && !S.treatedUsed) p -= 0.1; if (S.flags.rearMove) p -= 0.04;
    }
    if (S.block > 0) p -= 0.15;
    return clamp(p, 0.05, 0.92);
  }
  function rollNow(S, kind, A) {
    var p = rollP(S, kind), ok = A.rnd() < p;
    if (S.dbgRoll) S.dbgRoll.push(kind + ':' + Math.round(p * 100) + (ok ? '+' : '-'));
    if (S.block > 0) { S.block--; A.news(T.blockNews, 'warn'); }
    if (kind === 'ltc' && S.flags.treated) S.treatedUsed = 1;
    return ok;
  }
  /* 올해 끝에 받는 심사(없으면 null) */
  function examOf(S) {
    if (S.endKind) return null;
    var y = yearOf(S);
    if (y === 3 && S.selMode === 'apply' && !S.selOk) return 'sel';
    if (y === 5 && !S.selOk && (S.selMode === 'later' || S.selFail === 1)) return 'sel';
    if (y === 10 && S.majOk === undefined) return 'maj';
    if (y === 12 && S.majFail === 1 && !S.majOk) return 'maj';
    if (y === 16 && S.majOk && S.ltcOk === undefined) return 'ltc';
    return null;
  }
  function doExam(S, A) {
    if (S.yr.rolled) return; S.yr.rolled = 1;
    var k = examOf(S); if (!k) return;
    var ok = rollNow(S, k, A), y = yearOf(S), txt;
    if (k === 'sel') {
      if (ok) { S.selOk = 1; S.selY = y; txt = T.selOk; }
      else if (y === 3) { S.selFail = 1; txt = T.selNo; }
      else { S.selFail = 2; txt = S.selMode === 'later' ? T.selNoLast : T.selNo2; setEnd(S, 'term'); }
    } else if (k === 'maj') {
      if (ok) { S.majOk = true; S.majSi = S.si; txt = T.majOk; }
      else if (y === 10) { S.majOk = false; S.majFail = 1; txt = T.majNo; }
      else { S.majFail = 2; txt = T.majNo2; setEnd(S, 'age'); }
    } else {
      S.ltcOk = !!ok; txt = ok ? T.ltcOk : T.ltcNo;
    }
    A.queue({ kind: 'note', head: k === 'sel' ? T.selHead : T.promoHead, text: txt });
    A.news(txt, ok ? 'good' : 'bad');
  }
  function setEnd(S, k) {
    if (S.endKind) return;
    if (k === 'honor' && !S.honorOk) { k = 'quit'; S.honorNo = 1; }
    S.endKind = k; S.endY = yearOf(S);
    if (k !== 'ltc' && k !== 'maj20') S.endNow = 1;
  }

  /* ---------- 감사 ---------- */
  function audit(S, A) {
    var due = S.covers.filter(function (c) { return !c.done && (c.si < S.si || c.w < S.w); }), lines = [];
    due.forEach(function (c) {
      c.done = 1;
      if (A.rnd() < c.p) { S.found = (S.found || 0) + 1; S.block = (S.block || 0) + 1; A.fx({ eval: c.eval }); lines.push(fill(T.auditFound, { what: c.what })); }
    });
    var h = (S.honest || 0) - (S.honestPaid || 0);
    if (h > 0) { S.honestPaid = (S.honestPaid || 0) + h; A.fx({ eval: B.honestEval * h }); lines.push(T.auditHonest); }
    if (lines.length) A.queue({ kind: 'note', head: T.auditHead, text: lines.join(' ') });
    else A.news(T.auditClean, 'info');
  }

  /* ---------- 흐름 ---------- */
  H.start = function (S) {
    S.gv = 2; // v28: 새 목표
    S.rank = '2lt'; S.lean = { rule: 0, people: 0, mission: 0, self: 0 }; S.covers = []; S.found = 0; S.honest = 0; S.honestPaid = 0; S.block = 0;
    S.gapUsed = []; S.accUsed = []; S.nameAt = {}; S.cap = B.cap[0]; S.short = 4;
    bind(S);
  };
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^y_|^st\d$/.test(f)) delete S.flags[f]; });
    var t = tierOf(S); S.flags['st' + t] = true;
    var rk = rankFor(S, S.si); if (rk !== S.rank) { S.rank = rk; S.rankUpSi = S.si; }
    S.nameAt[S.si] = stName(S.si);
    S.yr.accU = 0; S.yr.gaps = 0; S.yr.maxShort = 0;
    if (S.flags.hpCap) S.res.hp = Math.min(90, S.res.hp);
    if (S.si > 0) S.openLines.push([T.rankNow, T.rankNames[S.rank]]);
  };
  H.tut = function (S, t, A) { if (S.tut >= D.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good'); };
  H.afterFx = function (S) { if (S.flags && S.flags.hpCap && S.res.hp > 90) S.res.hp = 90; };
  H.week = function (S, A) {
    bind(S);
    S.lowUsed = S.lowUsed || []; S.queue.forEach(function (q) { if (q.kind === 'low' && !q.t) { q.t = lowText(D.LOW.filter(function (l) { return l.res === q.id; })[0], S); S.lowUsed.push(q.t); } }); // 바닥 면담 글을 이때 정해 두고 다시 쓰지 않는다
    var ratio = crewNow(S, A), y = yearOf(S);
    if (ratio > 0.1) S.res.safe = clamp(S.res.safe - (ratio - 0.1) * B.shortDrain, 0, 100);
    S.res.safe = clamp(S.res.safe + (B.safeTo - S.res.safe) * B.safeDrift, 0, 100); // 손 놓으면 '보통'으로 돌아온다
    if (S.si === 8) S.honorOk = (S.found || 0) === 0 && S.res.eval >= 60;
    var free = !S.queue.length && !S.sick && !A.tutOn() && !A.vac();
    // 빈자리
    if (free && ratio >= B.gapAt && S.w >= 3 && (S.yr.gaps || 0) < B.gapMax && S.w - (S.yr.gapW === undefined ? -99 : S.yr.gapW) >= B.gapGap) {
      var pool = []; GAP.slots.forEach(function (sl) { GAP.why.forEach(function (wy) { var k = sl.id + ':' + wy.id; if (S.gapUsed.indexOf(k) < 0) pool.push(k); }); });
      if (pool.length) {
        var pk = pool[Math.floor(A.rnd() * pool.length)].split(':'); S.gapUsed.push(pk.join(':'));
        S.yr.gaps = (S.yr.gaps || 0) + 1; S.yr.gapW = S.w;
        A.queue({ kind: 'custom', id: 'gap', data: { slot: pk[0], why: pk[1], n: S.short, k: S.yr.gaps, t: tierOf(S) } });
        free = false;
      }
    }
    // 사고 보고
    for (var i = 0; free && i < B.accAt.length; i++) {
      if (S.res.safe >= B.accAt[i] || S.yr['acc' + i]) continue;
      S.yr['acc' + i] = 1;
      var m = month(S), summer = m >= 6 && m <= 8, t = tierOf(S);
      var ks = ACC.kinds.filter(function (k) { return (summer || !k.summer) && S.accUsed.indexOf(k.id + ':' + t) < 0; });
      if (!ks.length) ks = ACC.kinds.filter(function (k) { return summer || !k.summer; });
      var kd = ks[Math.floor(A.rnd() * ks.length)]; S.accUsed.push(kd.id + ':' + t);
      S.accN = (S.accN || 0) + 1; A.queue({ kind: 'custom', id: 'acc', data: { kind: kd.id, t: t } });
      free = false;
    }
    // 조건이 되면 오는 딜레마
    if (free && y === 5 && !S.fired['d:o_ncotired'] && S.w >= 10 && (ratio >= 0.1 || S.w >= 26)) { S.fired['d:o_ncotired'] = 1; A.queue({ kind: 'dilemma', id: 'o_ncotired' }); free = false; }
    if (free && y === 5 && !S.fired['d:o_ankle'] && S.w >= 17 && (S.cnt.acc || 0) === (S.yr.cnt0.acc || 0)) { S.fired['d:o_ankle'] = 1; S.accUsed.push('ankle:1'); A.queue({ kind: 'dilemma', id: 'o_ankle' }); free = false; }
    if (free && y === 16 && !S.fired['d:o_checkup'] && S.w >= 5 && (S.collapses || 0) >= 2) { S.fired['d:o_checkup'] = 1; A.queue({ kind: 'dilemma', id: 'o_checkup' }); }
    // 감사, 심사
    if (y >= B.auditFrom && S.w === K.w0(B.auditWeek)) audit(S, A);
    if (S.w === 46) doExam(S, A);
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    lean(S, c.lean, d.choices);
    if (c.honest) S.honest = (S.honest || 0) + 1;
    if (c.cover) S.covers.push({ what: c.cover.what, p: c.cover.p, eval: c.cover.eval, si: S.si, w: S.w });
    if (c.flag && YEARLY.indexOf(c.flag) >= 0) S.flags['y_' + c.flag] = true;
    if (c.flag === 'toSplit') S.assign.home = 'split';
    if (c.flag === 'roomJunior') S.roomSi = S.si;
    if (d.id === 'o_long') { S.selMode = a === 1 ? 'later' : 'apply'; if (a === 2) S.flags.longApply = true; }
    if (d.id === 'o_interview2' && a === 0) S.civLater = 1;
    if (c.end) setEnd(S, c.end);
  };
  H.cross = function (S, p) { if (p.id === 'exit') { S.flags.exitTaken = true; setEnd(S, 'quit'); } };
  H.yearClose = function (S, A) {
    doExam(S, A); // 쉬어 간 반기로 심사 주를 건너뛴 해
    if (yearOf(S) === 3 && S.selMode === 'later' && S.yr.goal === 'ok') S.hurdle = 1;
    if (S.dbgRoll && yearOf(S) === 3) S.dbgRoll.push('y3:' + S.selMode + ':eval' + Math.round(S.res.eval) + ':goal' + S.yr.goal);
    if ((S.found || 0) >= 2 && yearOf(S) >= 5) { S.endKind = null; setEnd(S, 'disc'); }
    if (S.si >= STAGES.length - 1 && !S.endKind) setEnd(S, S.rank === 'ltc' ? 'ltc' : 'maj20');
  };
  H.skip = function (S, n, info, lines, habit, A) {
    var to = STAGES.indexOf(info.to), rk = rankFor(S, to);
    if (rk !== S.rank) lines.push([T.rankNow, T.rankNames[rk]]);
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    var pay = P.MORE && P.MORE.WALLET ? Math.round(P.MORE.WALLET.perYear(S) * B.skipCoin * n) : 0;
    if (pay) S.coin = Math.round((S.coin || 0) + pay);
    S.cnt.drills = (S.cnt.drills || 0) + Math.round(((S.cnt.drills || 0) - ((S.yr.cnt0 && S.yr.cnt0.drills) || 0)) * 0.8 * n);
  };

  /* ---------- 편지 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) {
    var y = yearOf(S);
    if (x.y && (y < x.y[0] || y > x.y[1])) return false;
    if (x.solo && !solo(S)) return false;
    if (x.fam && solo(S)) return false;
    if (x.flag && !(S.flags && S.flags[x.flag])) return false; // 앞 선택을 한 사람에게만 나오는 한마디
    return true;
  }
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
        if (tag === 'short') return (S.yr.maxShort || 0) / (S.cap || 31) >= 0.13;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { var t = K.letter(S, A, LET); return { head: T.letter, text: C0 && t ? C0.vFill(P, S, t) : t }; };
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }
  H.yearRows = function (S) {
    return [[T.rankNow, T.rankNames[S.rank]], [T.yearAcc, yrN(S, 'acc') + '건'], [T.yearDrills, (S.yr.rest === true ? 0 : yrN(S, 'drills')) + '건'], [T.yearShort, (S.yr.maxShort || 0) + '명']];
  };
  function styleOf(S) { return S.si >= STY_FROM ? find(D.STYLES, S.assign.style) : null; }
  function homeOf(S) { return S.si >= HOME_FROM ? find(D.HOMES, S.assign.home) : null; }
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var p = S.path && find(paths, S.path), st = styleOf(S), hm = homeOf(S);
    return [postFor(S, S.si), st && st.name, hm && hm.name, p && p.id !== 'exit' && p.name].filter(Boolean).join(' · ');
  };
  function topLean(S) {
    var L = S.lean || {}, O = S.leanOpp || {}, tot = 0, vs = [];
    ['rule', 'people', 'mission', 'self'].forEach(function (k) { tot += L[k] || 0; vs.push([k, ((L[k] || 0) + 2) / ((O[k] || 0) + 6)]); });
    vs.sort(function (a, b) { return b[1] - a[1]; });
    return tot >= 4 && vs[0][1] - vs[1][1] >= 0.07 ? vs[0][0] : null; // 한쪽으로 뚜렷할 때만 칭호 앞말
  }
  function endKindOf(S) { return S.endKind || (S.rank === 'ltc' ? 'ltc' : 'maj20'); }
  H.title = function (S) {
    var k = endKindOf(S), l = topLean(S), o = { r: T.rankNames[S.rank], y: S.endY || yearOf(S), p: l ? D.LEAN[l].pre : '' };
    return fill(l && D.TITLES_L[k] ? D.TITLES_L[k] : D.TITLES[k] || '', o);
  };
  H.endInfo = function (S) {
    var k = endKindOf(S), p = S.path && find(paths, S.path), o = { y: S.endY || yearOf(S), n: S.found || 0 };
    var prep2 = S.flags.civPrep || S.civLater || S.flags.civAdvice;
    var key = k === 'ltc' ? (S.flags.ltcGo ? 'ltcGo' : 'ltc') : k === 'quit' ? (S.honorNo ? 'honorNo' : prep2 ? 'quitPrep' : 'quit') : k === 'term' ? (prep2 ? 'termPrep' : 'term') : k;
    var L = [], l = topLean(S);
    if (l && !(k === 'disc' && l === 'rule')) L.push(D.LEAN[l].line); // 덮다가 징계받은 판에 "원칙과 보고를 먼저"는 부딪침
    var acc = S.cnt.acc || 0; L.push(acc ? fill(END.accN, { n: acc }) : END.acc0);
    var cv = (S.covers || []).length; if (cv && k !== 'disc') L.push(fill(END.covers, { n: cv })); // 징계 전역 글에 같은 건수가 이미 있음
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(fill(END.restN, { n: S.rests.length }));
    var pe = p && p.id !== 'exit' ? (p.id === 'front' ? (o.y >= 12 ? END.front : END.frontShort) : END.staff) : '';
    // v24: 결말 글 = 시작 조건 + 길 첫 문장 / 그 판의 큰 선택·줄기 / 사람·올해 사정
    var main = fill(END[key] || '', o), tx = K.endCompose(P, S, { bits: D.END_BITS || [], path: main, fill: function (t) { return C0 ? C0.vFill(P, S, t) : t; } }).split('\n').filter(Boolean);
    if (!tx.length) tx = [''];
    var first = String(main).split(/(?<=[다요]\.)\s+/)[0], rest = String(main).slice(first.length).trim();
    if (rest && key !== 'ltc') tx[0] = (tx[0] + ' ' + rest).trim();
    if (pe) tx[0] = (tx[0] + ' ' + pe).trim();
    return { head: T.endHead, text: tx.join('\n'), lines: L.slice(0, 3),
      rows: [[T.rankNow, T.rankNames[S.rank]], [T.acc, acc + '건'], [T.drills, Math.round(S.cnt.drills || 0) + '건'], [T.study, Math.round(S.cnt.study || 0) + ''],
        [T.foundHead, (S.found || 0) + '건'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'eval', 'trust', 'safe', 'crew']; };
  function word(p) { return T.promoWords[p < 0.4 ? 0 : p < 0.7 ? 1 : 2]; }
  function safeWord(v) { return T.safeWords[v < 25 ? 0 : v < 50 ? 1 : v < 75 ? 2 : 3]; }
  H.growth = function (S) {
    bind(S);
    var ex = examOf(S), next = ex || (yearOf(S) < 3 && S.selMode ? 'sel' : yearOf(S) < 10 && S.selOk !== undefined ? null : null);
    var rows = [[T.rankNow, T.rankNames[S.rank] + ' · ' + postFor(S, S.si)], [T.skill, lv(S) + T.stage], [T.crewHead, fill(T.crewLine, { a: S.res.crew, c: S.cap || 31 })], [T.safeHead, safeWord(S.res.safe) + ' ' + Math.round(S.res.safe)]];
    if (next) rows.push([T.promoNext, ({ sel: T.selHead, maj: '소령 진급', ltc: '중령 진급' })[next] + ' · ' + word(rollP(S, next))]);
    rows.push([T.acc, (S.cnt.acc || 0) + '건'], [T.study, Math.round(S.cnt.study || 0) + ''], [T.drills, Math.round(S.cnt.drills || 0) + '건']);
    if (S.found) rows.push([T.foundHead, S.found + '건']);
    return rows;
  };
  H.dayOk = function (S, d) {
    if (d.needRankUp && S.rankUpSi !== S.si) return false;
    if (d.needCommand && d.stage === 'y20' && S.rank !== 'ltc') return false;
    if (S.endKind && S.endNow && d.id.indexOf('promo') === 0) return false;
    return true;
  };
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {};
    sc.tier = tierOf(S); sc.stage = S.si; sc.year = yearOf(S); sc.rank = S.rank || '2lt'; sc.level = S.res && S.res.skill !== undefined ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    var hm = S.si >= HOME_FROM ? S.assign.home : 'bq'; sc.home = hm || 'bq';
    sc.kids = sc.home === 'bq' ? 0 : yearOf(S) >= 10 ? 2 : yearOf(S) >= 7 ? 1 : 0;
    sc.cap = S.cap || 31; sc.short = S.short || 0; sc.avail = sc.cap - sc.short;
    var sv = S.res ? S.res.safe : 90; sc.riskBand = sv >= 70 ? 0 : sv >= 50 ? 1 : sv >= 30 ? 2 : 3;
    D.SCENE.forEach(function (o) {
      var w = o.when; if (!w) return;
      if ((w.study && (cn.study || 0) >= w.study) || (w.drills && (cn.drills || 0) >= w.drills) || (w.honest && (S.honest || 0) >= w.honest) || (w.flag && (S.flags || {})[w.flag])) sc[o.id] = 1;
    });
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  function gAlt(id, S) {
    if (!S) return false;
    if (id === 'y3') return S.selMode === 'later';
    if (id === 'y12') return S.majFail === 1 && !S.majOk;
    if (id === 'y20') return S.ltcOk === false;
    return false;
  }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'yrDrills') return yrN(S, 'drills');
    if (g.kind === 'noAcc') return yrN(S, 'acc') === 0 ? 1 : 0;
    if (g.kind === 'sel') return S.selOk ? 1 : 0;
    if (g.kind === 'maj') return S.majOk ? 1 : 0;
    if (g.kind === 'ltc') return S.ltcOk ? 1 : 0;
    if (g.kind === 'ufs') return S.w >= 28 && !(S.yr.accU > 0) && S.res.eval >= 70 ? 1 : 0;
    return 0;
  }
  P.GOALS = {};
  Object.keys(D.GOALS).forEach(function (id) {
    var g0 = D.GOALS[id];
    function g() { return gAlt(id, cur) && g0.alt ? g0.alt : g0; }
    P.GOALS[id] = {
      get text() { return g().text; }, get target() { return g().target; }, get atEnd() { return g().kind === 'noAcc'; },
      cur: function (S) { bind(S); var x = gAlt(id, S) && g0.alt ? g0.alt : g0; return gCur(x, S); }
    };
  });
  /* v28: 새 판(S.gv 2)은 GOALS2, 옛 저장본은 위 P.GOALS */
  var G2 = {};
  if (D.GOALS2) Object.keys(D.GOALS2).forEach(function (id) {
    var g0 = D.GOALS2[id];
    function g() { return gAlt(id, cur) && g0.alt ? g0.alt : g0; }
    G2[id] = {
      get text() { return g().text; }, get target() { return g().target; }, get atEnd() { return g().kind === 'noAcc'; }, get key() { var x = g(); return x.kind === 'res' ? x.id : ''; },
      cur: function (S) { bind(S); var x = gAlt(id, S) && g0.alt ? g0.alt : g0; return gCur(x, S); }
    };
  });
  P.goalFor = function (S, id) { if (S) bind(S); return (S && S.gv && G2[id]) || P.GOALS[id] || null; };
  H.goalWhy = function (S, info) { bind(S); return K.goalWhy(S, info, { trust: [T.trust, ''], eval: [T.eval, ''], safe: [T.safe, ''] }); };
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { drill: 'field_spot', check: 'store_spot', duty: 'duty_spot', talk: 'talk_spot', paper: 'desk', work: 'field_spot2', family: 'home_phone',
    arrive: 'desk', roster: 'board_spot', meet: 'talk_spot', plan: 'desk' };
  /* sim·결말 확인용: 첫 고비(장기복무 선발)를 넘었는가 */
  P.milestone = function (S) { return !!S.selOk || !!S.hurdle; }; // 선발, 또는 미룬 사람은 3년차 목표
  P.endKind = endKindOf;
  P.leanOf = topLean;

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.OFFICER_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO) {
    MO = Object.assign({}, MO);
    if (MO.PEOPLE) MO.PEOPLE = MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); });
    /* 행사 날: 걸음 글이 계급·대표 해마다 다르면(texts) 지금 판에 맞는 글을 읽는다 */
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
  P.VARY = { rate: 0.45, rate0: 0.7, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y2', 1.5]], keep: ['o_long', 'o_interview2', 'o_exit_window', 'o_20years', 'o_20years_b', 'o_report100', 'o_teasing', 'o_count'] };
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '임관 경로', opts: [
      { id: 'rotc', name: '학군단 출신', text: '행정 보고는 익숙해 덜 힘듭니다. 평정은 조금 높게 시작합니다.', fx: { eval: 4 }, mod: { cost: { paper: 0.85 } }, prefer: ['o_report100', 'o_school'] },
      { id: 'academy', name: '사관학교 출신', text: '지휘 지식을 갖고 시작하지만 병사와는 처음이라 신뢰가 낮습니다.', fx: { skill: 10, trust: -5 }, mod: { cost: { talk: 1.15 } }, prefer: ['o_sgt', 'o_talk_due'] },
      { id: 'civil', name: '사회 경험 뒤 임관', text: '병사들과 말이 잘 통하지만 훈련 체력이 모자라 훈련이 더 힘듭니다.', fx: { trust: 6 }, mod: { cost: { drill: 1.2 } }, prefer: ['o_teasing', 'o_leave2'] }
    ] },
    { id: 'habit', name: '생활 습관', opts: [
      { id: 'runner', name: '달리기 습관', text: '체력이 조금 빨리 돌아옵니다. 대신 행정·보고가 더 자주 옵니다.', mod: { regen: 0.15, rate: { paper: 1.15 } }, prefer: ['o_heat', 'o_night_move'] },
      { id: 'reader', name: '책 읽는 편', text: '공부한 만큼 지휘력이 더 오릅니다. 잠이 줄어 체력 회복이 느립니다.', mod: { regen: -0.1, gainMul: { skill: 1.15 } }, prefer: ['o_school', 'o_adminboy'] },
      { id: 'family', name: '가족과 가까움', text: '가족 점수가 높게 시작하고 가족 관련 선택의 손익이 커집니다.', fx: { fam: 10 }, dlg: { fam: 1.25 }, prefer: ['o_duty_wed', 'o_holiday_work'] }
    ] },
    { id: 'mate', name: '함께하는 사람들', opts: [
      { id: 'vet', name: '경험 많은 부사관', text: '현장 일이 안정돼 신뢰가 오르지만 행정 일이 조금 더 옵니다.', fx: { trust: 5 }, mod: { rate: { paper: 1.1 } }, prefer: ['o_sgt', 'o_backlog'] },
      { id: 'newbie', name: '신병이 많은 소대', text: '면담이 자주 오고 신뢰가 걸린 선택의 손익이 커집니다.', mod: { rate: { talk: 1.2 } }, dlg: { trust: 1.25 }, prefer: ['o_count', 'o_parent'] },
      { id: 'strict', name: '엄격한 중대장', text: '평정이 높게 시작하지만 보고가 많고 체력 회복이 조금 느립니다.', fx: { eval: 6 }, mod: { rate: { paper: 1.2 }, regen: -0.1 }, prefer: ['o_eval_eve', 'o_fix_number'], unlock: 1 }
    ] }
  ];
  P.SITS = [
    { id: 'quiet', name: '조용히 지나간 해', text: '큰 일 없이 지나갑니다. 체력이 조금 빨리 돌아오고 당직이 덜 옵니다.', mod: { regen: 0.15, rate: { duty: 0.85 } } },
    { id: 'newgear', name: '장비가 새로 온 해', text: '새 장비가 들어와 점검이 덜 옵니다. 안전 점수가 더 잘 오릅니다.', mod: { rate: { check: 0.85 }, gainMul: { safe: 1.2 } } },
    { id: 'short', name: '인원이 모자란 해', text: '근무자가 부족해 당직이 늘고 체력 회복이 느립니다.', mod: { rate: { duty: 1.25 }, regen: -0.1 } },
    { id: 'rain', name: '날씨가 궂은 해', text: '비와 눈이 잦아 작업·시설 일이 늘고 안전이 걸린 선택의 손익이 커집니다.', mod: { rate: { work: 1.3 }, cost: { duty: 1.15 } }, dlg: { safe: 1.3 } },
    { id: 'train', name: '훈련이 많은 해', text: '훈련이 자주 와 힘들지만 지휘력이 더 오릅니다.', mod: { rate: { drill: 1.25 }, gainMul: { skill: 1.15 } } },
    { id: 'audit', name: '감사가 있는 해', text: '보고 일이 크게 늘고 평정이 걸린 선택의 손익이 커집니다.', mod: { rate: { paper: 1.25 } }, dlg: { eval: 1.3 } }
  ];
  P.CAST = {
    manager: [{ name: '윤' }, { name: '오' }, { name: '문' }, { name: '노' }],
    mate: [{ name: '김' }, { name: '류' }, { name: '설' }, { name: '성' }],
    senior: [{ name: '정' }, { name: '조' }, { name: '마' }, { name: '배' }],
    student: [{ name: '박' }, { name: '차' }, { name: '봉' }, { name: '연' }],
    staffer: [{ name: '신' }, { name: '구' }, { name: '남' }, { name: '탁' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  P.SCORE = { label: '마친 훈련', get: function (S) { return Math.round(S.cnt.drills || 0); } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  root.OFFICER_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
