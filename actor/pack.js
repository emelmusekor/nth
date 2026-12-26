/* 첫 대사 묶음: actor/data.js·dilemmas.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·dilemmas.js·more.js 에만 있다.
   이 모드만의 것
   - 통장 모드(P.coinMain). 달마다 생계 일 수입(올해 생계 일) − 고정 지출(생활 시작 조건 + 단계). 일정이 묶인 주가 있는 달은 생계 일 수입이 준다.
   - 「들어온 일」 창(해마다 BAL.offerWeeks, 1년차 offerWeeks1, 소속사가 있으면 offerAgency 한 번 더): 받는다 / 비워 둔다 / 조건을 묻는다 / 동료에게 넘긴다.
     받으면 출연료는 PAY.delay 주 뒤 통장에(S.later), 일정이 lock 주 묶인다(S.lockUntil, 깃발 locked, 묶인 주마다 BAL.lockTask 확률로 촬영·연습 일).
     같은 결(type)을 거듭 받으면 역의 폭이 더 줄고, 다른 결이면 조금 는다.
   - 「큰 오디션」 창(2년차부터 BAL.bigWeeks, 매체 길은 bigMedia): 합격 확률 = base + (연기력 단계 − 1)×lv + 역의 폭×range + 평판×rep + 비워 둠 open + 선택지 p.
     묶인 주면 선택지가 바뀐다(영상 / 양해 / 안 보냄).
   - 결말 S.endKind: lead | support | stage | musical | voice (20년차 끝, 길로) · teach | make | quit (13·16년차 문 창에서 고르면 그해 끝). */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.ACTOR_DATA || (isNode && require('./data.js'));
  if (isNode && !D.OFFERS) require('./dilemmas.js');
  var ENV = (isNode && process.env) || {};
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T);
  var B = Object.assign({}, D.BAL), ST = D.STAGES, PAY = D.PAY, OC = D.OFFER_CH, BG = D.BIG;
  var PATHS = ['media', 'stage', 'musical', 'voice'];
  /* 시험용 손잡이(ACT_*): 출연료·생계 수입·고정 지출 배율 */
  var PAYK = +ENV.ACT_PAY || 1, SIDEK = +ENV.ACT_SIDE || 1, FIXK = +ENV.ACT_FIX || 1;
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}([」』"')\]]*)\{([^{}\s]{1,2})\}/g, function (m, k, q, j) { return o[k] === undefined ? m : o[k] + q + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rI(v) { return Math.round(v); }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function yearOf(S) { return ST[S.si].year; }
  /* 단계: 0 = 1~2년차, 1 = 3~5, 2 = 7~10, 3 = 13~16, 4 = 20 */
  function phaseOf(S) { var y = S && S.si !== undefined ? yearOf(S) : 1; return y <= 2 ? 0 : y <= 5 ? 1 : y <= 10 ? 2 : y <= 16 ? 3 : 4; }
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr && S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }
  function starts(S) { return (S && S.vary && S.vary.starts) || {}; }
  var cur = null;
  function bind(S) { if (S && S.res) cur = S; return S; }

  /* ---------- 할 일: 단계마다 제목 ---------- */
  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k]));
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { var L = D.TITLES_BY_TIER[k]; return L[Math.min(L.length - 1, phaseOf(cur))]; } });
    TASKS[k] = t;
  });
  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST, c.from || 1); delete x.from; return x; });

  /* ---------- 생계 일 ---------- */
  var LIFE_FROM = K.fromYear(ST, D.ASSIGN_META.life.from);
  var LIVES = D.LIVES.map(function (o) {
    var x = Object.assign({}, o);
    x.mod = { rate: o.mod || {}, gainMul: o.mul || {}, regen: o.regen || 0 };
    if (o.fromYear) { var fy = o.fromYear; x.ok = function (S) { return yearOf(S) >= fy; }; }
    delete x.fromYear; delete x.mul; delete x.regen;
    return x;
  });
  var WARN = K.warn(D.WARN_EVENTS, ['life'], function (w) { var o = w.life; return function (S) { return S.si >= LIFE_FROM && S.assign.life === o; }; });

  /* ---------- 갈림길 ---------- */
  function need(n) {
    if (!n) return null;
    return { text: n.text,
      now: function (S) { var a = []; if (n.rep) a.push(T.rep + ' ' + rI(S.res.rep)); if (n.lv) a.push(T.skill + ' ' + lv(S) + T.stage); if (n.lesson) a.push(T.lesson + ' ' + rI(S.cnt.lesson || 0)); return a.join(' · '); },
      ok: function (S) { return (!n.rep || S.res.rep >= n.rep) && (!n.lv || lv(S) >= n.lv) && (!n.lesson || (S.cnt.lesson || 0) >= n.lesson); } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p);
    x.mod = {}; x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p.need); x.events = [];
    return x;
  });
  var DLG = K.timed(ST, D.DILEMMAS);
  K.timed(ST, D.PATH_DLG).forEach(function (d) { var p = d.path; d.cond = function (S) { return S.path === p; }; DLG.push(d); });

  /* 바닥 면담: 같은 글이 한 판에 거듭 나오지 않게 대표 해마다 다른 글 */
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts;
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur, L = l.texts || [l.text]; return L[Math.min(L.length - 1, S && S.si !== undefined ? (l.res === 'coin' ? S.si : Math.floor(S.si / 2)) : 0)]; } });
    return x;
  });
  var P = {
    id: 'actor', save: 'jobtycoon.actor', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: [], sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'rep', name: T.rep, icon: 'star', max: 100, start: 45 },
      { id: 'range', name: T.range, icon: 'focus', max: 100, start: 40 }
    ],
    CNT: [{ id: 'works', name: T.works, icon: 'star', start: 0, unit: '편' }, { id: 'aud', name: T.aud, icon: 'note', start: 0, unit: '번' }, { id: 'big', name: T.big, icon: 'medal', start: 0, unit: '번' },
      { id: 'shows', name: T.shows, icon: 'seat', start: 0, unit: '회' }, { id: 'lesson', name: T.lesson, icon: 'cap', start: 0, unit: '' }, { id: 'teach', name: T.teach, icon: 'kid', start: 0, unit: '달' }],
    STAGES: ST,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      regen: B.regen, vacRegen: B.regen, stageRegen: B.stageRegen, taskDue: 7,
      pendingStress: B.pendingStress, rates: B.rates, monthBusy: B.monthBusy,
      sickWeeks: 3, sickHp: B.sickHp, sickRegen: 14, sickCoin: B.sickCoin, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 1,
      rateMul: 1.0, rateCap: 0.6, pileAt: 2, termGain: 1, overStress: 0, overSteps: [2, 5, 12, 24], autoWait: 1, autoGood: 82, autoCards: 1, autoGoalW: 1.5, goalKeep: { y16: 6, y20: 6 },
      drift: { ids: ['rep'], to: 50, rate: 0.02, late: [['y13', 0.03]] },
      dlgMul: [['y7', 1.2], ['y13', 1.35]], dlgHp: [['y7', 1.1]],
      weekK: B.weekK,
      missMul: 1.35, cardMul: 1.0, overlapFrom: 4, overlapRate: 0.15, cardSems: [['y10', [0]]], slots: 3, tutFx: { hp: -2, skill: 2 }, low: []
    },
    TASKS: TASKS,
    TUTORIAL: D.TUTORIAL, TUT_WEEKS: 4,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'life', label: T.lifeLabel, opts: LIVES, first: D.ASSIGN_META.life.first, fromStage: LIFE_FROM, now: T.lifeNow }
    ] },
    FLAGS: D.FLAGS,
    WARN_EVENTS: WARN,
    DILEMMAS: DLG,
    EVENTS: K.timed(ST, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST, D.FORK.year), week: K.w0(D.FORK.week), head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: LOW,
    coinMain: true,
    hooks: {}
  };
  var H = P.hooks, FORK_SI = K.fromYear(ST, D.FORK.year);
  P.DILEMMAS.forEach(function (d) { if (d.cond === undefined) delete d.cond; });

  /* ---------- 돈 ---------- */
  function lifeStart(S) { var l = starts(S).life; return PAY.fixed[l] !== undefined ? l : 'rent'; }
  /* v30: 부모님 집 판의 압박. 월세 대신 집에 내는 생활비가 출연작이 적은 해마다 늘고, 출연작이 많은 해에 줄어든다(PAY.home) */
  var HM = Object.assign({ step: 0, good: 0, goodCame: 0, cap: 0, promise: 0, help: 0, bad: 2, okW: 3, floor: 0 }, PAY.home, (function () { try { return JSON.parse(ENV.ACT_HOME || '{}'); } catch (e) { return {}; } })());
  if (ENV.ACT_PFIX) PAY.fixed.parents = +ENV.ACT_PFIX;
  function homeNow(S) {
    if (lifeStart(S) !== 'parents' || !starts(S).life) return 0;
    return rI((S.homeAdd || 0) + (S.flags && S.flags.homeHelp ? HM.help : 0));
  }
  function homeYear(S, A) {
    if (lifeStart(S) !== 'parents' || !starts(S).life || S.si >= ST.length - 1) return;
    var w = yrN(S, 'works'), ok = (S.yr.bigOk || 0) > 0 || w >= HM.okW, h0 = S.homeAdd || 0, h = h0;
    if (S.promBad === 1) { S.promBad = 2; h0 = h = h0 + HM.promise; S.homeAdd = h; } // 3년 약속: 소식은 e_promise3b 가 이미 냄
    if (ok) h = Math.max(0, h - (S.flags.parentsCame ? HM.goodCame : HM.good));
    else if (w < HM.bad && (S.coin || 0) >= -HM.floor) h = Math.min(HM.cap, h + (S.flags.homeHelp ? HM.step / 2 : HM.step)); // 통장이 많이 마이너스인 해에는 더 올리지 않는다
    else if (w < HM.bad && h > 0 && (S.coin || 0) < -HM.floor) h = Math.max(0, h - HM.step / 2); // 통장이 비면 집에서 사정을 봐 준다
    S.homeAdd = h;
    if (h > h0) A.news(fill(T.homeUp, { n: w, d: rI(h - h0), h: homeNow(S) }), 'warn');
    else if (h < h0) A.news(fill(ok ? T.homeDown : T.homeEase, { d: rI(h0 - h), h: homeNow(S) }), 'good');
  }
  function fixedNow(S) {
    var f = PAY.fixed[lifeStart(S)] + PAY.fixedAdd[phaseOf(S)] + homeNow(S);
    if (starts(S).way === 'school' && phaseOf(S) <= 1) f += PAY.loan;
    if (starts(S).base === 'local') f -= 6;
    return rI(f * FIXK);
  }
  P.fixedNow = fixedNow;
  function sideNow(S) { var l = S.si >= LIFE_FROM ? S.assign.life : 'half'; return rI((PAY.side[l] || 0) * SIDEK); }
  function payday(S, A, quiet) {
    var noWork = S.yr.rest === true || S.yr.rest === 'sem' || S.sick;
    var lockW = Math.min(4, S.yr.lockM || 0); S.yr.lockM = 0;
    var inc = noWork ? 0 : rI(sideNow(S) * (1 - 0.12 * lockW)), fixed = fixedNow(S);
    A.fx({ coin: inc - fixed });
    if (!noWork && S.si >= LIFE_FROM && S.assign.life === 'teach') S.cnt.teach = (S.cnt.teach || 0) + 1;
    S.yr.in = (S.yr.in || 0) + inc; S.yr.out = (S.yr.out || 0) + fixed;
    if (S.coin < 0) S.yr.minus = 1;
    if (!quiet) {
      S.coinPops = [inc, -fixed];
      var m = D.MONTHS[Math.floor(Math.min(47, S.w) / 4)];
      if (inc < fixed) A.news(fill(T.bankLowLine, { m: m }), 'warn');
      else A.news(fill(T.bankLine, { m: m, inc: inc, fixed: fixed }), 'info');
    }
  }
  function stageK(S) { return PAY.stageK[ST[S.si].id] || 1; }
  function payOf(S, base) {
    var p = base * stageK(S) * (S.path ? PAY.pathK[S.path] : 1) * PAYK;
    if (S.flags.agencyIn && !S.flags.agencyOut) p *= PAY.agencyK;
    return Math.max(1, rI(p));
  }
  function addPay(S, A, amt, name) {
    var d = PAY.delay[0] + Math.floor(A.rnd() * (PAY.delay[1] - PAY.delay[0] + 1));
    S.later.push({ at: S.w + d, fx: { coin: amt }, news: fill(T.payNews, { w: name, c: amt }) });
    S.yr.fee = (S.yr.fee || 0) + amt;
  }

  /* ---------- 일정 묶임 ---------- */
  function locked(S) { return (S.lockUntil || 0) > S.w; }
  function lockFor(S, n, task) {
    if (S.path === 'voice') n = Math.max(1, Math.round(n / 2));
    S.lockUntil = Math.max(S.lockUntil || 0, S.w) + n; S.lockTask = task || 'shoot';
  }

  /* ---------- 성향(사용자 창) ---------- */
  function leanCount(S, list, my) {
    var kinds = {}; list.forEach(function (c) { if (c.lean) kinds[c.lean] = 1; });
    if (Object.keys(kinds).length < 2) return;
    S.lean = S.lean || {}; S.leanN = S.leanN || {}; S.yr.lean = S.yr.lean || {};
    Object.keys(kinds).forEach(function (l) { S.leanN[l] = (S.leanN[l] || 0) + 1; });
    if (my) { S.lean[my] = (S.lean[my] || 0) + 1; S.yr.lean[my] = (S.yr.lean[my] || 0) + 1; }
  }
  function relUp(S, id, d) { S.rel = S.rel || {}; S.rel[id] = clamp((S.rel[id] === undefined ? 2 : S.rel[id]) + d, 0, 5); }

  /* ---------- 「들어온 일」 ---------- */
  function offerPick(S, A) {
    var ph = phaseOf(S), pw = S.path ? D.OFFER_PATH[S.path] : null, L = [], tot = 0;
    D.OFFERS.forEach(function (o) {
      if (o.ph.indexOf(ph) < 0) return;
      if (o.path && S.path && o.path !== S.path && o.id !== 'musical' && o.id !== 'voice') return;
      if (o.id === 'lead' && S.path !== 'media') return;
      if ((o.id === 'musical' || o.id === 'voice') && !S.path && ph < 1) return;
      var w = o.w * (pw && pw[o.id] !== undefined ? pw[o.id] : 1);
      if (o.same && !S.lastType) w = 0;
      if (o.id === S.lastOffer) w *= 0.3;
      w *= Math.pow(0.5, (S.offSeen || {})[o.id] || 0);
      if (w > 0) { L.push([o, w]); tot += w; }
    });
    var r = A.rnd() * tot; for (var i = 0; i < L.length; i++) { r -= L[i][1]; if (r <= 0) return L[i][0].id; }
    return L.length ? L[L.length - 1][0].id : 'bit';
  }
  function askP(S) { return clamp(Math.round((0.3 + S.res.rep * 0.006) * 100) / 100, 0.3, 0.85); }
  /* 직접 띄우는 창은 엔진이 이름 자리({p:역할})를 채우지 않으므로 여기서 채운다 */
  function castFill(S, v) {
    if (!C0 || !C0.vFill) return v;
    var f = function (t) { return typeof t === 'string' && t.indexOf('{p:') >= 0 ? C0.vFill(P, S, t) : t; };
    v.title = f(v.title); v.text = f(v.text);
    (v.choices || []).forEach(function (c) { c.label = f(c.label); c.note = f(c.note); (c.out || []).forEach(function (o) { o.news = f(o.news); }); });
    return v;
  }
  function offerView(S, d) {
    var o = find(D.OFFERS, d.k) || D.OFFERS[0], busy = locked(S), pay = payOf(S, o.pay), ln = o.lock, p = askP(S);
    var txt = (d.after && OC.after[d.after] ? OC.after[d.after] : '') + o.text;
    var take = Object.assign({}, o.fx); take.hp = (take.hp || 0) - (busy ? 8 : 2);
    var ask = Object.assign({}, o.fx); ask.hp = (ask.hp || 0) - 3;
    var ch = [
      { label: busy ? OC.takeBusy : OC.take, fx: take, out: [{ p: 1, delay: 5, fx: { coin: pay } }], note: busy ? OC.noteBusy : fill(OC.noteTake, { n: S.path === 'voice' ? Math.max(1, Math.round(ln / 2)) : ln }), lean: 'self', act: 'take' },
      { label: OC.open, fx: { skill: 2, hp: -1 }, note: fill(OC.noteOpen, { p: Math.round(B.big.open * 100) }), lean: 'craft', act: 'open' },
      { label: OC.ask, fx: { hp: -3 }, out: [{ p: p, fx: Object.assign({}, ask, { coin: rI(pay * 1.3) }) }, { p: Math.round((1 - p) * 100) / 100, fx: {} }], note: fill(OC.noteAsk, { o: Math.round(B.big.open * 100) }), lean: 'rule', act: 'ask' },
      { label: OC.pass, fx: { hp: 1 }, out: [{ p: 0.6, delay: 10, fx: { rep: 2, aud: 1 } }, { p: 0.4, fx: {} }], note: OC.notePass, lean: 'people', act: 'pass' }
    ];
    return castFill(S, { title: T.offerHead + ' · ' + o.name, tag: T.offerTag, text: txt, choices: ch, cast: 'peer' });
  }
  function takeOffer(S, A, o, mul) {
    var fx = Object.assign({}, o.fx), res;
    fx.hp = (fx.hp || 0) - (locked(S) ? 8 : 2);
    if (o.type && S.lastType) {
      if (o.type === S.lastType) fx.range = (fx.range || 0) - (S.path === 'media' ? 3 : 2);
      else fx.range = (fx.range || 0) + 1;
    }
    if (fx.range < 0 && S.path === 'media') fx.range = rI(fx.range * 1.3);
    res = A.fx(fx);
    addPay(S, A, rI(payOf(S, o.pay) * (mul || 1)), o.name);
    lockFor(S, o.lock, o.task);
    if (o.type) S.lastType = o.type;
    S.kinds = S.kinds || {}; S.kinds[o.type || o.id] = (S.kinds[o.type || o.id] || 0) + 1;
    S.takeN = (S.takeN || 0) + 1; S.yr.take = (S.yr.take || 0) + 1;
    S.lastOff = 'took';
    return res;
  }
  function offerChoose(S, d, a, A) {
    var v = offerView(S, d), c = v.choices[a || 0] || v.choices[0], o = find(D.OFFERS, d.k) || D.OFFERS[0], lines = [], res = [];
    leanCount(S, v.choices, c.lean);
    S.lastOffer = o.id; S.offSeen = S.offSeen || {}; S.offSeen[o.id] = (S.offSeen[o.id] || 0) + 1;
    if (c.act === 'take') res = takeOffer(S, A, o, 1);
    else if (c.act === 'open') { res = A.fx(c.fx); S.open = 1; S.openN = (S.openN || 0) + 1; S.lastOff = 'open'; }
    else if (c.act === 'ask') {
      res = A.fx({ hp: -3 });
      if (A.rnd() < c.out[0].p) { takeOffer(S, A, o, 1.3).forEach(function (x) { res.push(x); }); S.flags.written = true; S.askOk = (S.askOk || 0) + 1; lines.push(T.askOk); }
      else { S.open = 1; lines.push(T.askNo); S.lastOff = 'ask'; } // v30: 못 받으면 일정이 비어 다음 큰 오디션 준비에 씀
    } else {
      res = A.fx(c.fx); relUp(S, 'peer', 1); S.flags.passPeer = true; S.passN = (S.passN || 0) + 1; S.lastOff = 'pass';
      if (A.rnd() < 0.6) S.later.push({ at: S.w + 10, fx: { rep: 2, aud: 1 }, news: C0 ? C0.vFill(P, S, T.peerBack) : T.peerBack });
      lines.push(fill(T.passNews, { p: C0 ? C0.vFill(P, S, '{p:peer}') : '' }));
    }
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  function offerAuto(S, d) {
    if (S.res.hp < 30) return 3;
    if ((S.coin || 0) < fixedNow(S) * 2 || !locked(S)) return 0;
    return 1;
  }

  /* ---------- 「큰 오디션」 ---------- */
  function bigP(S, c) {
    var g = B.big, p = g.base + (lv(S) - 1) * g.lv + S.res.range * g.range + S.res.rep * g.rep + (S.open ? g.open : 0) + (c.p || 0);
    return clamp(Math.round(p * 100) / 100, g.min, g.max);
  }
  function bigView(S, d) {
    var busy = locked(S), list = busy ? BG.lockChoices : BG.choices, ph = phaseOf(S);
    var txt = (busy ? BG.locked : S.open ? BG.open : '') + fill(BG.text[Math.min(BG.text.length - 1, Math.max(0, ph - 1))], { w: d.w }) + (BG.okLine ? fill(BG.okLine, { n: S.path === 'voice' ? Math.round(B.big.lock / 2) : B.big.lock }) : '');
    var ch = list.map(function (c) {
      var x = { label: c.label, fx: Object.assign({}, c.fx), lean: c.lean, skip: c.skip };
      if (!c.skip) { var p = bigP(S, c); x.p = p; x.out = [{ p: p, fx: Object.assign({}, BG.okFx) }, { p: Math.round((1 - p) * 100) / 100, fx: Object.assign({}, BG.badFx) }]; if (BG.okNote) x.note = fill(BG.okNote, { n: S.path === 'voice' ? Math.round(B.big.lock / 2) : B.big.lock }); }
      return x;
    });
    return castFill(S, { title: T.bigHead, tag: T.bigTag, text: txt, choices: ch, cast: 'peer' });
  }
  function bigChoose(S, d, a, A) {
    var v = bigView(S, d), c = v.choices[a || 0] || v.choices[0], lines = [], res;
    leanCount(S, v.choices, c.lean);
    res = A.fx(c.fx);
    if (c.skip) {
      if (!locked(S)) relUp(S, 'peer', 1);
      lines.push(T.bigSkip); S.lastBig = 'skip';
    } else {
      S.yr.bigTry = (S.yr.bigTry || 0) + 1; S.bigAll = (S.bigAll || 0) + 1; S.open = 0;
      A.fx({ aud: 1 });
      if (A.rnd() < c.p) {
        A.fx(BG.okFx).forEach(function (x) { res.push(x); });
        S.yr.bigOk = (S.yr.bigOk || 0) + 1;
        addPay(S, A, payOf(S, B.big.pay), d.w);
        lockFor(S, B.big.lock, S.path === 'stage' || S.path === 'musical' ? 'rehearse' : 'shoot');
        S.bigWorks = S.bigWorks || []; S.bigWorks.push(d.w);
        lines.push(fill(T.bigPass, { w: d.w })); S.lastBig = 'ok';
      } else { A.fx(BG.badFx).forEach(function (x) { res.push(x); }); lines.push(T.bigFail); S.lastBig = 'bad'; }
    }
    lines.forEach(function (l) { A.news(l, S.lastBig === 'ok' ? 'good' : 'event'); });
    return { fx: res, lines: lines };
  }
  function bigAuto(S, d) {
    var v = bigView(S, d), w = S.res.hp >= 50 ? 0.3 : 1.2, best = 0, bs = -1e9;
    v.choices.forEach(function (c, i) {
      var s = (c.fx.hp || 0) * w - (c.fx.rep || 0) * 0.2 - (c.fx.coin || 0) * 0.15 + (c.skip ? 0 : c.p * 30);
      if (s > bs) { bs = s; best = i; }
    });
    return best;
  }
  H.custom = {
    offer: { view: function (S, d) { bind(S); return offerView(S, d); }, choose: offerChoose, auto: offerAuto },
    big: { view: function (S, d) { bind(S); return bigView(S, d); }, choose: bigChoose, auto: bigAuto }
  };

  /* ---------- 흐름 ---------- */
  function setPath(S, p) { S.path = p; PATHS.forEach(function (x) { delete S.flags['pc_' + x]; }); if (p) S.flags['pc_' + p] = true; }
  function setEnd(S, k) { if (S.endKind) return; S.endKind = k; S.endY = yearOf(S); S.endNow = 1; }
  function jit(A, w) { return Math.max(1, K.w0(w) + Math.floor(A.rnd() * 5) - 2); }
  H.start = function (S) {
    S.coin = PAY.start; S.lean = {}; S.leanN = {}; S.openN = 0; S.takeN = 0; S.bigAll = 0; S.minusYears = 0; S.lockUntil = 0; S.bigI = 0;
    bind(S);
  };
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^y_|^st\d$|^calm$|^locked$/.test(f)) delete S.flags[f]; });
    var ph = phaseOf(S), y = yearOf(S);
    S.flags['st' + ph] = true;
    if (S.path) S.flags['pc_' + S.path] = true;
    if (S.si === 0) S.flags.calm = true;
    if (S.flags.loan) { S.loanY = (S.loanY || 0) + 1; if (S.loanY > 3) { delete S.flags.loan; S.loanY = 0; } }
    S.lockUntil = 0; S.yr.lockM = 0;
    S.yr.cnt0 = Object.assign({}, S.cnt); S.yr.bigOk = 0; S.yr.bigTry = 0; S.yr.take = 0; S.yr.fee = 0; S.yr.in = 0; S.yr.out = 0;
    var ow = S.si === 0 || S.si === ST.length - 1 ? B.offerWeeks1 : B.offerWeeks.slice();
    if (S.flags.agencyIn && !S.flags.agencyOut && S.si > 0 && S.si % 2 === 0) ow = ow.concat([B.offerAgency]);
    S.yr.offAt = ow.map(function (w) { return jit(A, w); }).sort(function (a, b) { return a - b; });
    var bw = y < 2 ? [] : S.path === 'media' ? B.bigMedia : B.bigWeeks;
    S.yr.bigAt = bw.map(function (w) { return jit(A, w); }).sort(function (a, b) { return a - b; });
    if (S.si > 0) S.openLines.push([T.rep, rI(S.res.rep) + ''], [T.range, rI(S.res.range) + '']);
    if (homeNow(S) > 0) S.openLines.push([T.homeRow, fill(T.homeRowVal, { h: homeNow(S) })]);
    if (S.si > FORK_SI && !S.path) A.queue({ kind: 'cross' });
  };
  H.tut = function (S, t, A) {
    if (t.id === 'audition') { S.cnt.aud = (S.cnt.aud || 0) + 1; }
    if (t.id === 'wait') { S.cnt.works = (S.cnt.works || 0) + 1; }
    if (S.tut >= D.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good');
  };
  H.task = function (S, t, mode, A) {
    bind(S);
    S.fired['done:' + t.k] = 1;
    if (t.k === 'audition' && mode === 'good' && A.rnd() < B.auditPass * (S.si === 0 ? 1 : 0.6)) {
      A.fx({ works: 1, rep: 2 }); addPay(S, A, payOf(S, 8), T.works); A.news(T.auditionPass, 'good');
    }
    if (t.k === 'shoot' && mode !== 'miss') S.cnt.shows = (S.cnt.shows || 0) + (S.lockTask === 'rehearse' ? 2 : 0);
  };
  H.afterFx = function (S) { if (S.cnt && S.cnt.aud < 0) S.cnt.aud = 0; };
  H.everyWeek = function (S, A) {
    if (locked(S)) S.yr.lockM = (S.yr.lockM || 0) + 1;
    if (S.w % P.CAL.wpm !== P.CAL.wpm - 1) return;
    payday(S, A, false);
  };
  H.leaveWeeks = function (S, from, to, A) {
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) { var sv = S.w; S.w = w; payday(S, A, true); S.w = sv; }
  };
  H.week = function (S, A) {
    bind(S);
    if (S.flags.calm && S.w >= 4 + (+ENV.ACT_CALM || B.calmWeeks || 13)) delete S.flags.calm;
    /* v30: 첫해 안내 뒤 몇 주가 지나도 할 일이 하나도 없으면 알바 근무 하나가 온다(손 뗀 판이 쓰러지는 때가 너무 늦어지는 꼬리를 줄임) */
    if (S.si === 0 && !A.tutOn() && S.w >= (+ENV.ACT_FLOOR || B.firstTaskBy || 99) && !S.tasks.length && !S.firstFloor) { S.firstFloor = 1; A.spawn('parttime'); }
    if (S.flags.promise3 && S.promBad === undefined && yearOf(S) === 3 && S.w >= K.w0(44)) S.promBad = (S.cnt.works || 0) < 5 ? 1 : 0; // e_promise3·e_promise3b 와 같은 때 정함
    if (locked(S)) {
      S.flags.locked = true;
      if (A.rnd() < B.lockTask && S.w + 1 < (S.lockUntil || 0)) A.spawn(S.lockUntil - S.w <= 2 ? 'shoot' : (S.lockTask || 'shoot'));
    } else delete S.flags.locked;
    var free = !S.queue.length && !S.sick && !A.tutOn();
    if (free && !S.path && S.si === FORK_SI && S.w > P.CROSS.week) { A.queue({ kind: 'cross' }); free = false; }
    var oa = S.yr.offAt || [];
    if (free && oa.length && oa[0] <= S.w) {
      oa.shift();
      A.queue({ kind: 'custom', id: 'offer', data: { k: offerPick(S, A), after: S.lastOff || null } }); free = false;
    }
    var ba = S.yr.bigAt || [];
    if (free && ba.length && ba[0] <= S.w) {
      ba.shift(); S.bigI = (S.bigI || 0) + 1;
      var seed = (S.vary && S.vary.seed) >>> 0 || 0;
      A.queue({ kind: 'custom', id: 'big', data: { w: BG.works[(seed + S.bigI * 3) % BG.works.length] } });
    }
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    if (c.end) setEnd(S, c.end);
  };
  H.cross = function (S, p) { setPath(S, p.id); };
  function endKindOf(S) {
    if (S.endKind) return S.endKind;
    var p = S.path || 'media';
    if (p === 'media') return (S.cnt.big || 0) >= 5 && S.res.rep >= 72 && S.res.range >= 55 ? 'lead' : 'support';
    return p;
  }
  H.yearClose = function (S, A) {
    if (S.yr.minus || (S.coin || 0) < 0) S.minusYears = (S.minusYears || 0) + 1;
    homeYear(S, A);
    if (S.si >= ST.length - 1 && !S.endKind) S.endKind = endKindOf(S);
  };
  H.skip = function (S, n, info, lines, habit) {
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (!s) return;
    if (s.fx && s.fx.skill) S.res.skill += rI(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    S.cnt.works = (S.cnt.works || 0) + (s.works || 0); S.cnt.shows = (S.cnt.shows || 0) + (s.shows || 0);
    var add = n * 8; S.coin = rI((S.coin || 0) + add);
    lines.push([T.works, '+' + (s.works || 0) + '편'], [T.bank, '+' + add + T.bankUnit]);
  };

  /* ---------- 한 해 정리 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) { var y = yearOf(S); return !(x.y && (y < x.y[0] || y > x.y[1])); }
  Object.keys(D.LETTERS).forEach(function (grp) {
    var g = D.LETTERS[grp];
    ['high', 'mid', 'low'].forEach(function (band) {
      (g[band] || []).forEach(function (x) {
        LET.push({ text: x.t, ok: function (S) { var v = S.res[grp], b = v >= 62 ? 'high' : v >= 40 ? 'mid' : 'low'; return b === band && letOk(x, S); } });
      });
    });
  });
  Object.keys(D.LETTER_TAGS || {}).forEach(function (tag) {
    (D.LETTER_TAGS[tag] || []).forEach(function (x) {
      LET.push({ text: x.t, ok: function (S) {
        if (!letOk(x, S)) return false;
        if (tag === 'tired') return tired(S);
        if (tag === 'poor') return (S.coin || 0) < 10;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  H.yearRows = function (S) {
    return [[T.yearWorks, yrN(S, 'works') + '편'], [T.yearAud, yrN(S, 'aud') + '번'], [T.yearBig, (S.yr.bigTry || 0) + '번 · ' + T.bigOkWord + ' ' + (S.yr.bigOk || 0)],
      [T.yearIn, rI(S.yr.fee || 0) + T.bankUnit], [T.bank, rI(S.coin || 0) + T.bankUnit]];
  };
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var p = S.path && find(paths, S.path), l = S.si >= LIFE_FROM ? find(D.LIVES, S.assign.life) : null;
    return [ST[S.si].name, p && p.name, l && l.name].filter(Boolean).join(' · ');
  };
  H.title = function (S) { return fill(D.TITLES[endKindOf(S)] || '', { y: S.endY || yearOf(S) }); };
  H.endInfo = function (S) {
    var k = endKindOf(S), o = { y: S.endY || yearOf(S) }, L = [];
    var big = rI(S.cnt.big || 0), wk = rI(S.cnt.works || 0);
    L.push(big ? fill(T.endWorks, { n: wk, b: big }) : fill(T.endNoBig, { n: wk }));
    if ((S.minusYears || 0) >= 2) L.push(fill(T.endMinus, { n: S.minusYears }));
    if (S.rests.length === 1) L.push(T.endRest1); else if (S.rests.length >= 2) L.push(fill(T.endRestN, { n: S.rests.length }));
    var C1 = C0 || root.FPCore;
    return { head: T.endHead, text: K.endCompose(P, S, { bits: D.END_BITS || [], path: fill(D.END[k] || '', o), q: { choice: 2 }, fill: function (t) { return C1 ? C1.vFill(P, S, t) : t; }, who0: '' }), lines: L.slice(0, 3),
      rows: [[T.works, wk + '편'], [T.big, big + '번'], [T.shows, rI(S.cnt.shows || 0) + '회'], [T.aud, rI(S.cnt.aud || 0) + '번'], [T.minusYears, (S.minusYears || 0) + '번'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'skill', 'rep', 'range']; };
  function topType(S) { var k = S.kinds || {}, b = null; Object.keys(k).forEach(function (x) { if (!b || k[x] > k[b]) b = x; }); return b; }
  var TYPE_NAME = { tv: '드라마', film: '영화', stage: '연극', ad: '광고', musical: '뮤지컬', voice: '더빙', extra: '보조출연' };
  H.growth = function (S) {
    bind(S);
    var rows = [[T.skill, lv(S) + T.stage], [T.rep, rI(S.res.rep) + ''], [T.range, rI(S.res.range) + ''], [T.works, rI(S.cnt.works || 0) + '편'], [T.big, rI(S.cnt.big || 0) + '번'], [T.shows, rI(S.cnt.shows || 0) + '회']];
    rows.push([T.lockNow, locked(S) ? fill(T.lockWeeks, { n: S.lockUntil - S.w }) : T.lockFree]);
    if (S.open) rows.push([T.openNow, fill(T.openYes, { p: Math.round(B.big.open * 100) })]);
    var tt = topType(S); rows.push([T.typeNow, tt ? TYPE_NAME[tt] || tt : T.typeNone]);
    if ((S.cnt.teach || 0) > 0) rows.push([T.teach, rI(S.cnt.teach) + '달']);
    if (homeNow(S) > 0) rows.push([T.homeRow, fill(T.homeRowVal, { h: homeNow(S) })]);
    return rows;
  };
  H.shopNote = function (S) { return fill(T.shopNote, { f: fixedNow(S), s: sideNow(S) }); };
  H.dayOk = function (S, d) { return !(S.endNow && d.id === 'curtain'); };
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, y = S.si !== undefined ? yearOf(S) : 1, ph = phaseOf(S);
    sc.stage = S.si || 0; sc.year = y; sc.level = S.res ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    sc.room = S.path === 'media' ? 'set' : S.path === 'stage' ? 'stage' : S.path === 'musical' ? 'musical' : S.path === 'voice' ? 'booth' : ph >= 1 ? 'dressing' : 'studio';
    sc.home = starts(S).life === 'parents' ? 'parents' : 'rent';
    sc.booked = S.res ? Math.min(8, Math.max(0, (S.lockUntil || 0) - (S.w || 0))) : 0;
    sc.range = S.res ? rI(S.res.range) : 40;
    sc.scripts = Math.min(6, Math.floor((cn.works || 0) / 3));
    sc.coinLow = (S.coin || 0) < 0 ? 1 : 0;
    sc.big = Math.min(4, rI(cn.big || 0));
    sc.agency = S.flags && S.flags.agencyIn && !S.flags.agencyOut ? 1 : 0;
    sc.troupe = starts(S).base === 'troupe' || S.path === 'stage' ? 1 : 0;
    sc.alba = S.si >= LIFE_FROM ? ({ full: 2, half: 1, none: 0, teach: 0 }[S.assign.life] || 0) : 1;
    sc.teach = S.si >= LIFE_FROM && S.assign.life === 'teach' ? 1 : 0;
    D.SCENE.forEach(function (o) {
      var wh = o.when; if (!wh) return;
      if ((wh.works && (cn.works || 0) >= wh.works) || (wh.lesson && (cn.lesson || 0) >= wh.lesson) || (wh.shows && (cn.shows || 0) >= wh.shows) || (wh.flag && (S.flags || {})[wh.flag])) sc[o.id] = 1;
    });
    return sc;
  };
  P.night = function (S) { return !!S && locked(S) && (S.w % 3 === 1); };

  /* ---------- 올해 목표 ---------- */
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.ACT_GOALS || 'null'); } catch (e) { return null; } })() || {};
  function gOf(id, S) { var g = D.GOALS[id]; if (g.kind === 'path20') { var p = S && S.path && g[S.path] ? S.path : 'none'; g = g[p]; } var t = GOAL_FIX[id]; if (t !== undefined && id !== 'y20') { g = Object.assign({}, g, { text: g.text.replace(String(g.target), String(t)), target: t }); } return g; }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'cnt') return S.cnt[g.id] || 0;
    if (g.kind === 'yrAud') return yrN(S, 'aud');
    if (g.kind === 'coinEnd') return S.coin || 0;
    if (g.kind === 'yrBig') return S.yr.bigOk || 0;
    return 0;
  }
  P.GOALS = {};
  Object.keys(D.GOALS).forEach(function (id) {
    P.GOALS[id] = {
      get text() { return gOf(id, cur).text; }, get target() { return gOf(id, cur).target; },
      get atEnd() { return gOf(id, cur).kind === 'coinEnd'; },
      cur: function (S) { bind(S); return gCur(gOf(id, S), S); }
    };
  });
  H.goalFit = function (S, g, v) { return /출연작/.test(g.text) ? { t: g.text.replace(/\d+/, v + 2), n: v + 2 } : null; }; // 해가 시작될 때 이미 넘은 출연작 목표는 두 편 더(엔진 goalFit)
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { audition: 'mirror', profile: 'home_desk', lesson: 'studio_spot', rehearse: 'studio_spot', shoot: ['bus_spot', 'set_spot'], parttime: ['home_door', 'cafe_spot'], money: 'home_desk',
    contact: 'phone_spot', promo: 'theater_door', notice: 'home_desk', photo: 'mirror', apply: 'home_desk', lines: 'mirror', call: ['home_door', 'bus_spot'], wait: 'wait_spot', pay: 'home_desk' };
  P.endKind = endKindOf;
  P.milestone = function (S) { return (S.cnt.works || 0) >= 3; }; // 시험기의 첫 고비: 출연작 3편
  P.phaseOf = phaseOf;

  var MO = root.ACTOR_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  P.MORE = MO;
  // v21: 판마다 달라지는 것. keep 은 줄기의 시작 창과 pack 이 따로 세는 창
  P.VARY = { rate: 0.3, rate0: 0.65, min: 1, people: 2, days: 0.45, jitter: 2, dlgK: 1.15, weekK: B.weekK, keep: ['a_unpaid'] }; // v30: 기획사 수업료 창은 판마다 나올지 갈림
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '배우가 된 길', opts: [
      { id: 'school', name: '연극영화과 졸업', text: '연기력과 현장 평판이 조금 높게 시작합니다. 5년차까지 달마다 학자금 5만 원이 나갑니다.', fx: { skill: 12, rep: 4 }, prefer: ['w_school'] },
      { id: 'late', name: '회사 다니다 늦게 시작', text: '모아 둔 돈 10만 원을 더 들고 시작하고 정산·서류가 덜 힘듭니다. 현장 평판이 조금 낮게 시작합니다.', fx: { coin: 10, rep: -4 }, mod: { cost: { money: 0.8 } }, prefer: ['w_late'] },
      { id: 'child', name: '아역 출신', text: '현장 평판이 높게 시작하지만 어릴 때 역의 인상 때문에 역의 폭이 낮습니다.', fx: { rep: 6, range: -4, skill: 8 }, prefer: ['w_child', 'a_type'], unlock: 1 }
    ] },
    { id: 'life', name: '생활', opts: [
      { id: 'parents', name: '부모님 집에서', text: '고정 지출이 달마다 50만 원으로 가장 적게 시작합니다. 출연작이 3편이 안 되는 해가 지나면 집에 내는 생활비가 늘고, 4편 이상이거나 큰 역을 맡은 해에는 줄어듭니다.', prefer: ['w_parents', 'a_family'] },
      { id: 'rent', name: '혼자 월세', text: '고정 지출이 달마다 56만 원입니다. 알바 근무가 조금 더 자주 옵니다.', mod: { rate: { parttime: 1.15 } }, prefer: ['w_rent'] },
      { id: 'family', name: '집에 생활비를 보탬', text: '고정 지출이 달마다 59만 원으로 가장 큽니다. 모아 둔 돈 30만 원을 더 들고 시작합니다.', fx: { coin: 30 }, prefer: ['w_family'] }
    ] },
    { id: 'base', name: '소속', opts: [
      { id: 'troupe', name: '극단 막내 단원', text: '역의 폭이 높게 시작하고 연습 일이 자주 옵니다. 통장은 조금 얇습니다.', fx: { range: 6, coin: -10 }, mod: { rate: { rehearse: 1.4 } }, prefer: ['w_troupe', 'a_agency'] },
      { id: 'solo', name: '혼자 지원', text: '프로필·지원서 일이 자주 오고 현장 평판이 조금 덜 오릅니다. 오디션 준비는 덜 힘듭니다.', mod: { rate: { profile: 1.3 }, gainMul: { rep: 0.9 }, cost: { audition: 0.85 } }, prefer: ['w_solo'] },
      { id: 'local', name: '지방에서 오가며', text: '고정 지출이 6만 원 적지만 오가는 길이 길어 오디션과 촬영이 더 힘듭니다.', mod: { cost: { audition: 1.15, shoot: 1.1 } }, prefer: ['w_local'] }
    ] }
  ];
  P.SITS = [
    { id: 'calls', name: '공고가 몰린 해', text: '오디션 공고가 많습니다. 오디션 준비와 지원서 일이 늘고 연기력이 조금 더 오릅니다.', mod: { rate: { audition: 1.25, profile: 1.15 }, gainMul: { skill: 1.1 } } },
    { id: 'slump', name: '드라마 제작이 줄어든 해', text: '제작 편수가 줄었습니다. 통장이 줄어든 채 시작하고 알바 근무가 더 자주 옵니다.', start: { coin: -25 }, mod: { rate: { parttime: 1.25, audition: 0.85 } } },
    { id: 'stages', name: '공연이 많은 해', text: '극장마다 공연이 많습니다. 연습 일이 늘고 역의 폭이 더 잘 오릅니다.', mod: { rate: { rehearse: 1.3 }, gainMul: { range: 1.2 } } },
    { id: 'flu', name: '감기가 도는 해', text: '아픈 사람이 많습니다. 체력이 천천히 돌아오고 일정 조율이 늘어납니다.', mod: { regen: -0.15, rate: { contact: 1.2 } } },
    { id: 'ads', name: '광고가 늘어난 해', text: '광고 촬영이 많습니다. 통장이 조금 늘어난 채 시작하지만 홍보와 연락 일이 늡니다.', start: { coin: 25 }, mod: { rate: { contact: 1.15, promo: 1.3 } } },
    { id: 'fee', name: '출연료 기준이 바뀐 해', text: '편집된 장면도 촬영한 몫을 주도록 계약서가 바뀌었다는 소식이 돌았습니다. 정산 일이 늘고 평판이 더 잘 오릅니다.', mod: { rate: { money: 1.3 }, gainMul: { rep: 1.1 } } }
  ];
  P.CAST = {
    peer: [{ name: '류 배우' }, { name: '민 배우' }, { name: '진 배우' }],
    senior: [{ name: '마 선배' }, { name: '주 선배' }, { name: '탁 선배' }],
    boss: [{ name: '곽 사장님' }, { name: '엄 사장님' }, { name: '편 사장님' }],
    dir: [{ name: '한 연출님' }, { name: '성 연출님' }, { name: '백 연출님' }],
    mgr: [{ name: '오 실장님' }, { name: '권 실장님' }, { name: '남 실장님' }],
    cd: [{ name: '석 팀장님' }, { name: '변 팀장님' }, { name: '길 팀장님' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  P.SCORE = { label: '출연작', get: function (S) { return rI(S.cnt.works || 0); } };
  root.ACTOR_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
