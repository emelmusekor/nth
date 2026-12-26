/* 첫 콜 묶음: rider/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것
   - 통장(S.coin)이 핵심 자원. 콜 수입은 주마다 쌓였다가 달 끝에 정산되고, 생활비·오토바이 값·보험·기름값이 달마다 나간다.
     주 수입 = 근무 시간 기본 × 동네 × 등급 배율 × 길눈 × 달 × 길·앱 배율(PAY). 지사·가게 길은 등급과 상관없다.
   - 등급(grade): 주마다 줄고(두 앱·앱 전업은 더 빨리), 콜을 넘기면(놓침) 크게 깎인다. 70 이상이면 프로모션으로 수입이 오른다.
     → 중심 긴장 「콜을 다 받을 것인가」: 받으면 등급·돈, 넘기면 체력·안전·내 시간.
   - 안전(safe): 주마다 줄고 서둘러 처리·궂은 날 콜에서 깎인다. 「길 위에서」 창(custom crash)의 확률을 정한다.
     보험 종류(S.ins)에 따라 사고 처리 선택지의 손익이 다르고, 보험 처리를 하면 다음 해 보험료가 오른다.
   - 시작 조건은 엔진 START_AXES(판마다 자동, 직전 판 조합 피함): 타는 것 × 사는 형편 × 일하는 동네.
   - 결말 S.endKind: ace | boss | lead | owner | shopRider | mech | coach(12년차 끝) | quit(12년차 끝).
   - 선택 성향(lean): 엔진 P.LEAN 으로 센다(call/safe/people/calc/self). */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.RIDER_DATA || (isNode && require('./data.js'));
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var ENV = (isNode && process.env) || {};
  var T = Object.assign({}, K.T, D.T);
  var B = Object.assign({}, D.BAL), ST0 = D.STAGES, END = D.END, PAY = D.PAY, CR = D.CRASH;
  var PATHS = ['app', 'branch', 'shop', 'prep'];
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}\{([^{}\s]{1,2})\}/g, function (m, k, j) { return o[k] === undefined ? m : o[k] + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function yearOf(S) { return ST0[S.si].year; }
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr && S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }

  var cur = null;
  function bind(S) { if (S && S.res) { cur = S; sync(S); } return S; }
  /* 시작 조건(엔진이 뽑아 S.vary.starts 에 둠)을 S.st 로 비춘다. 옛 판·시험 판은 기본값 */
  var DEF_ST = { ride: 'lease', home: 'one', zone: 'alley' };
  function sync(S) {
    var v = S.vary && S.vary.starts;
    if (v && (!S.st || S.st._k !== S.vary.start)) { S.st = Object.assign({ _k: S.vary.start }, v); if (S.si === 0 && !S.w) S.ride = S.st.ride; } // 시작 조건은 첫 bind 뒤에 뽑히므로 타는 것도 여기서 맞춘다
    if (!S.st) S.st = Object.assign({}, DEF_ST);
    if (!S.ride && S.st.ride) S.ride = S.st.ride;
    if (!S.ins) S.ins = 'time';
  }
  /* v33: 타는 것에 따라 바뀌는 낱말. {bike} 오토바이/스쿠터, {fuel} 기름값/충전비, {letgo} 그만둘 때 탈것 정리 */
  var TOKW = { bike: { used: '오토바이', lease: '오토바이', ev: '스쿠터' }, fuel: { used: '기름값', lease: '기름값', ev: '충전비' }, letgo: { used: '오토바이를 팔고', lease: '리스를 끝내고', ev: '렌탈을 끝내고' }, rent: { used: '수리비', lease: '리스료', ev: '렌탈비' } };
  function rideOf(S) { return (S && (S.ride || (S.st && S.st.ride))) || 'lease'; }
  function tok(t, S) { if (typeof t !== 'string' || t.indexOf('{') < 0) return t; var r = rideOf(S || cur); return fill(t, { bike: TOKW.bike[r], fuel: TOKW.fuel[r], letgo: TOKW.letgo[r], rent: TOKW.rent[r] }); }
  function live(o, seen) {
    if (!o || typeof o !== 'object') return o;
    seen = seen || []; if (seen.indexOf(o) >= 0) return o; seen.push(o);
    Object.keys(o).forEach(function (k) {
      var ds = Object.getOwnPropertyDescriptor(o, k); if (!ds || ds.get) return;
      var v = o[k];
      if (typeof v === 'string' && /\{(bike|fuel|letgo|rent)\}/.test(v)) Object.defineProperty(o, k, { enumerable: true, configurable: true, get: function () { return tok(v, cur); } });
      else if (v && typeof v === 'object') live(v, seen);
    });
    return o;
  }
  function zoneOpt(S) { var ax = find(D.STARTS, 'zone'); return find(ax.opts, (S && S.st && S.st.zone) || 'alley') || ax.opts[0]; }
  /* 단계: 0 입문(1~2) 1 고수(3~4) 2 길(6~8) 3 고참(10~12) 4 마지막(15) */
  function phaseOf(S) { var y = S ? yearOf(S) : 1; return y <= 2 ? 0 : y <= 4 ? 1 : y <= 8 ? 2 : y <= 12 ? 3 : 4; }
  function lateRole(S) {
    if (!S) return null; var y = yearOf(S);
    if (y >= 15 && S.flags.bossOn) return 'boss';
    if (y >= 15 && S.flags.takeShop) return 'owner';
    if (y >= 15 && S.flags.ownGarage) return 'garage';
    if (y >= 10 && S.flags.brLead && S.path === 'branch') return 'lead';
    return null;
  }
  function postFor(S, si) {
    var id = ST0[si].id, p = D.POSTS[id]; if (typeof p === 'string') return p;
    var lr = S && S.si === si ? lateRole(S) : null; if (lr && p[lr]) return p[lr];
    return p[(S && S.path && p[S.path]) ? S.path : 'none'] || p.none;
  }
  function stName(i) { var S = cur; if (S && S.nameAt && S.nameAt[i] && i < S.si) return S.nameAt[i]; return postFor(S && i === S.si ? S : null, i); }
  var STAGES = ST0.map(function (st, i) {
    var x = {}; Object.keys(st).forEach(function (k) { x[k] = st[k]; });
    Object.defineProperty(x, 'name', { enumerable: true, get: function () { return stName(i); } });
    return x;
  });

  /* 콜 카드 제목: 단계마다 다른 목록, {place} 는 일하는 동네 */
  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k])); delete t.titles;
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () {
      var L = D.TITLES_BY_TIER[k], l = L[Math.min(L.length - 1, phaseOf(cur))], pl = zoneOpt(cur).place;
      var ev = rideOf(cur) === 'ev', l2 = ev ? l.filter(function (x) { return !/엔진|체인/.test(x); }) : l; // 전기 스쿠터에는 엔진 오일·체인이 없다
      return (l2.length ? l2 : l).map(function (x) { return tok(x.replace('{place}', pl), cur); });
    } });
    TASKS[k] = t;
  });

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST0, c.from || 1); return x; });
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = { rate: o.mod || {}, regen: o.regen || 0 }; return x; }); }
  var HOURS_FROM = K.fromYear(ST0, D.ASSIGN_META.hours.from), APPS_FROM = K.fromYear(ST0, D.ASSIGN_META.apps.from);

  /* 딜레마: 시작 조건·길 딜레마 포함. keep 은 판마다 늘 나옴 */
  var KEEP = [];
  function prep(d) { var x = Object.assign({}, d); if (d.keep) KEEP.push(d.id); delete x.keep; return x; }
  var DLG = K.timed(ST0, D.DILEMMAS).map(prep);
  K.timed(ST0, D.PATH_DLG).forEach(function (d) {
    var x = prep(d), p = d.path, c0 = d.cond;
    x.cond = function (S) { return S.path === p && (!c0 || c0(S)); };
    KEEP.push(d.id); // 길마다 셋뿐이라 빼지 않는다
    DLG.push(x);
  });
  D.DILEMMAS.forEach(function (d) { if (d.cond && /^r_(alley|market|family|campus|ev|loan|hill|rent)$/.test(d.id)) KEEP.push(d.id); }); // 시작 조건 딜레마
  KEEP.push('r_first', 'doha1'); // v33: 도하를 처음 소개하는 창(첫 콜·지름길)은 판마다 빼지 않는다

  function need(p) {
    var n = p.need; if (!n) return null;
    function repNeed(S) { return n.rep ? n.rep - (n.cut && S.flags[n.cut] ? 10 : 0) : 0; }
    return { text: n.text + (n.cut ? ' (' + (n.cut === 'ohTry' ? '지사 콜을 해 봤으면' : '진 사장 제안을 받아 두었으면') + ' ' + (n.rep - 10) + ')' : ''),
      now: function (S) { return n.coin ? Math.round(S.coin || 0) + T.bankUnit : T.rep + ' ' + Math.round(S.res.rep); },
      ok: function (S) { return n.coin ? (S.coin || 0) >= n.coin : S.res.rep >= repNeed(S); } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p);
    x.mod = { rate: {} }; x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p); x.events = [];
    return x;
  });

  function lowText(l, S) {
    var list = l.texts[phaseOf(S)], used = (S && S.lowUsed) || [];
    return tok(list.filter(function (t) { return used.indexOf(t) < 0; })[0] || list[(S ? S.si : 0) % list.length], S);
  }
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts;
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur; if (S && S.queue && S.queue[0] && S.queue[0].kind === 'low' && S.queue[0].t) return S.queue[0].t; return lowText(l, S); } });
    return x;
  });

  var P = {
    id: 'rider', save: 'jobtycoon.rider', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: [], sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'grade', name: T.grade, icon: 'star', max: 100, start: 50 },
      { id: 'safe', name: T.safe, icon: 'flag', max: 100, start: 50 },
      { id: 'rep', name: T.rep, icon: 'heart', max: 100, start: 50 }
    ],
    CNT: [{ id: 'calls', name: T.calls, icon: 'bolt', start: 0, unit: '건' }, { id: 'crash', name: T.crash, icon: 'moon', start: 0, unit: '번' }, { id: 'study', name: T.study, icon: 'cap', start: 0, unit: '' }],
    STAGES: STAGES,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      regen: B.regen, vacRegen: B.regen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress, rates: B.rates, monthBusy: B.monthBusy,
      sickWeeks: D.COLLAPSE.sickWeeks || 2, sickHp: B.sickHp, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 0.95,
      rateMul: 1.0, rateCap: 0.6, pileAt: 2, termGain: 1, overStress: 0, overSteps: [2, 5, 12, 24], autoWait: 1, autoGood: 74, autoCards: 1, autoGoalW: 1.5,
      drift: { ids: ['rep', 'safe'], to: 55, rate: 0.02, late: [['y10', 0.03]] }, goalKeep: { y10: 13, y12: 9 },
      dlgMul: [['y6', 1.2], ['y10', 1.35], ['y15', 1.45]], dlgHp: [['y10', 1.2]],
      weekK: B.weekK || [['y2', 1.2]],
      missMul: 1.35, cardMul: 1.0, overlapFrom: 4, overlapRate: 0.15, slots: 3, tutFx: { hp: -1, skill: 2 }, low: []
    },
    TASKS: TASKS,
    TUTORIAL: live(D.TUTORIAL.map(function (t) { return Object.assign({}, t); })), TUT_WEEKS: 4,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'hours', label: T.hoursLabel, opts: opts(D.HOURS), first: D.ASSIGN_META.hours.first, fromStage: HOURS_FROM, now: T.hoursNow, cond: function (S) { return !(S.path === 'shop' || (S.flags && S.flags.nxJob)); } },
      { id: 'apps', label: T.appsLabel, opts: opts(D.APPS), first: D.ASSIGN_META.apps.first, fromStage: APPS_FROM, now: T.appsNow, cond: function (S) { return !S.path || S.path === 'app' || S.path === 'prep'; } }
    ] },
    FLAGS: D.FLAGS,
    WARN_EVENTS: K.warn(D.WARN_EVENTS, ['hours', 'apps']),
    DILEMMAS: DLG.map(function (d) { return live(d); }),
    EVENTS: K.timed(ST0, D.EVENTS).map(function (e) { return live(e); }),
    CROSS: { stage: K.stageByYear(ST0, D.FORK.year), week: K.w0(D.FORK.week), head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 근무 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: LOW,
    LEAN: D.LEAN,
    coinMain: true,
    hooks: {}
  };
  var H = P.hooks, FORK_SI = K.fromYear(ST0, D.FORK.year);
  H.fill = function (t, S) { return tok(t, S); };
  P.DILEMMAS.forEach(function (d) { if (d.cond === undefined) delete d.cond; });

  /* ---------- 통장: 주 수입은 쌓였다가 달 끝에 정산 ---------- */
  function monthOf(w) { return D.MONTHS[Math.floor(clamp(w, 0, 47) / 4)]; }
  function gradeMul(S) {
    if (S.path === 'branch' || S.path === 'shop' || (S.flags.nxJob)) return 1;
    if (S.assign.apps === 'sub') return 1;
    var g = S.res.grade;
    if (S.path === 'app' && g >= 85) return B.gradeTopMul;
    return g >= B.gradeHi ? B.gradeHiMul : g < B.gradeLo ? B.gradeLoMul : 1;
  }
  function weekIncome(S) {
    var lr = lateRole(S), y = yearOf(S);
    if (lr === 'boss') return PAY.bossWeek;
    if (lr === 'owner') return PAY.ownerWeek;
    if (lr === 'garage') return PAY.garageWeek;
    if (S.path === 'shop') return PAY.shopWeek + (S.flags.shPaid ? PAY.shopPaid : 0) + (S.flags.shOther ? PAY.shopOther : 0);
    if (S.path === 'prep' && S.flags.nxJob) return PAY.nxJobWeek;
    var h = S.si >= HOURS_FROM ? S.assign.hours : 'mid', base = PAY.hours[h] || PAY.hours.mid;
    var m = base * (zoneOpt(S).inc || 1) * gradeMul(S) * (1 + 0.02 * (lv(S) - 1)) * (PAY.month[monthOf(S.w)] || 1);
    if (S.si >= APPS_FROM && (!S.path || S.path === 'app' || S.path === 'prep')) m *= S.assign.apps === 'two' ? PAY.apps.two : S.assign.apps === 'sub' ? PAY.apps.sub : 1;
    if (S.path === 'app') m *= PAY.path.app;
    if (S.path === 'prep') m *= PAY.path.prep;
    if (S.path === 'branch') m *= PAY.path.branch * (S.flags.brAccept ? 0.95 : S.flags.brHalf ? 0.975 : 1) * (S.flags.brLead ? 1 + PAY.leadMul : 1);
    if (S.cards.indexOf('rest') >= 0) m *= PAY.restMul;
    return m;
  }
  /* v38: 한 주에 마친 콜(새 판 S.cv). 해 끝 「올해 마친 콜」, 세월의 콜, 결말의 「마친 콜」이 모두 같은 셈 */
  function weekCalls(S) {
    var lr = lateRole(S); if (lr === 'boss' || lr === 'owner' || lr === 'garage') return 0;
    if (S.path === 'prep' && S.flags.nxJob) return 0;
    var n = S.path === 'shop' ? PAY.callsShop : PAY.callsWeek[S.si >= HOURS_FROM ? S.assign.hours : 'mid'] || PAY.callsWeek.mid;
    if (S.cards.indexOf('rest') >= 0) n *= PAY.restMul;
    if (S.hurtTo !== undefined && S.w < S.hurtTo) n *= 0.15;
    return Math.round(n);
  }
  function insCost(S) {
    var c = PAY.ins[S.ins] || PAY.ins.time;
    if (S.insUp !== undefined && S.insUp >= S.si) c += PAY.ins.up;
    if (S.flags.dtg) c += PAY.ins.dtg;
    return c;
  }
  function loanCost(S) {
    if (S.st.home !== 'loan') return 0;
    var yrs = S.flags.loanFast ? 6 : S.flags.loanLong ? 11 : PAY.loan.years; if (yearOf(S) > yrs) return 0;
    return S.flags.loanFast ? PAY.loan.fast : S.flags.loanLong ? PAY.loan.long : PAY.loan.base;
  }
  function fixed(S) {
    sync(S);
    var X = PAY.extra, f = (PAY.living[S.st.home] || PAY.living.one) + (PAY.livingUp ? PAY.livingUp[phaseOf(S)] : 0);
    if (S.flags.rentUp) f += X.rentUp; else if (S.flags.rentHalf) f += X.rentHalf; else if (S.flags.rentFar) f += X.rentFar;
    f += loanCost(S);
    var lr = lateRole(S);
    if (lr !== 'owner' && lr !== 'boss') {
      f += PAY.ride[S.ride] || 0; f += PAY.fuel[S.ride] || 0;
      if (S.ride === 'ev' && S.flags.evNew) f += X.evNew;
      if (S.ride === 'ev' && S.flags.evSpare) f += X.evSpare;
      if (S.flags.newBike && yearOf(S) <= 6) f += X.newBike;
      if (S.flags.twoBikes) f += X.twoBikes;
      if (S.path !== 'shop') f += insCost(S);
    }
    if (S.flags.unionIn) f += X.union;
    return r1(f);
  }
  P.fixedNow = fixed;
  function payday(S, A, m, quiet) {
    var inc = r1(S.mIn || 0), out = fixed(S); S.mIn = 0;
    A.fx({ coin: r1(inc - out) });
    S.yr.in = r1((S.yr.in || 0) + inc); S.yr.out = r1((S.yr.out || 0) + out);
    if (S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin;
    if (!quiet) {
      S.coinPops = [Math.round(inc), -Math.round(out)];
      A.news(fill(inc < out ? T.bankLow : T.bankLine, { m: m, 'in': Math.round(inc), out: Math.round(out) }), inc < out ? 'warn' : 'info');
    }
  }
  H.everyWeek = function (S, A) {
    bind(S);
    var inc = 0;
    if (!S.sick) { inc = weekIncome(S); if (S.hurtTo !== undefined && S.w < S.hurtTo) inc *= 0.15; }
    S.mIn = (S.mIn || 0) + inc; S.lastInc = inc;
    if (S.cv && !S.sick && S.yr.rest !== true) S.cnt.calls = (S.cnt.calls || 0) + weekCalls(S);
    mDue(S, A);
    if (S.w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, A.month());
  };
  H.leaveWeeks = function (S, from, to, A) {
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, D.MONTHS[Math.floor(w / P.CAL.wpm)], true);
  };

  /* ---------- 「길 위에서」 ---------- */
  function crashP(S) {
    var c = B.crash, p = c.base + Math.max(0, 60 - S.res.safe) * c.per, mo = monthOf(S.w);
    if ([6, 7, 8, 12, 1, 2].indexOf(mo) >= 0) p *= c.wet;
    if (S.si >= HOURS_FROM && S.assign.hours === 'long') p *= c.long;
    if (S.path === 'shop') p *= 0.7; else if (S.path === 'prep') p *= 0.6;
    if (lateRole(S) === 'boss' || lateRole(S) === 'owner') p *= 0.3;
    if (S.cards.indexOf('night') >= 0) p *= 1.2;
    if (S.flags.dtg) p *= 0.9;
    return p;
  }
  function crashView(S, d) {
    var txt = CR.text[(d.i || 0) % CR.text.length]; if (d.after) txt = CR.after[d.after] + txt;
    var ins = S.ins || 'time';
    var ch = CR.choices.map(function (c) {
      var x = { label: c.label, fx: Object.assign({}, c.fx[ins]), lean: c.lean };
      var nt = typeof c.note === 'string' ? c.note : c.note && c.note[ins]; if (nt) x.note = nt;
      if (c.out) x.out = c.out;
      return x;
    });
    return { title: T.crashHead, tag: T.crashTag, text: txt, choices: ch };
  }
  function crashChoose(S, d, a, A) {
    var v = crashView(S, d), i = a || 0, src = CR.choices[i] || CR.choices[0], c = v.choices[i] || v.choices[0], lines = [];
    // 성향 세기(엔진 leanCount 와 같은 모양)
    S.lean = S.lean || {}; S.leanN = S.leanN || {}; var seen = {};
    v.choices.forEach(function (x) { if (x.lean && !seen[x.lean]) { seen[x.lean] = 1; S.leanN[x.lean] = (S.leanN[x.lean] || 0) + 1; } });
    if (c.lean) { S.lean[c.lean] = (S.lean[c.lean] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[c.lean] = (S.yr.lean[c.lean] || 0) + 1; }
    var res = A.fx(c.fx); A.fx({ crash: 1 });
    if (c.out) { var o = A.rnd() < c.out[0].p ? c.out[0] : c.out[1]; A.fx(o.fx).forEach(function (x) { res.push(x); }); if (o.news) lines.push(o.news); }
    if (src.act === 'ins') S.insUp = S.si + 1;
    if (src.hurt) { S.hurtTo = Math.min(47, S.w + src.hurt * 1); A.news(T.hurtNews, 'bad'); }
    S.lastCrash = src.act === 'rush' ? 'self' : src.act;
    S.res.safe = clamp(S.res.safe + 6, 0, 100); // 사고 뒤에는 조심하게 된다
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  /* ---------- v38 돈 고민 창(D.MONEY) ---------- */
  var MNY = D.MONEY;
  function mTopic(id) { return MNY.topics.filter(function (t) { return t.id === id; })[0]; }
  function mOk(S, t) { return !(t.noShop && S.path === 'shop'); }
  function mNext(S, A) {
    if (!S.mOrd) { var ids = MNY.topics.map(function (t) { return t.id; }), o = []; while (ids.length) o.push(ids.splice(Math.floor(A.rnd() * ids.length), 1)[0]); S.mOrd = o; }
    S.mSeen = S.mSeen || {}; var best = null;
    S.mOrd.forEach(function (id) { var t = mTopic(id); if (!t || !mOk(S, t)) return; if (!best || (S.mSeen[id] || 0) < (S.mSeen[best] || 0)) best = id; });
    return best;
  }
  function mBy(S, o, k) { var x = o[rideOf(S)]; return x && x[k] !== undefined ? x[k] : o[k]; } // 리스·전기 스쿠터에 맞는 글
  function mC(S) { return Math.max(MNY.min, Math.min(MNY.max, Math.round((S.coin || 0) * MNY.frac / 10) * 10)); }
  function mView(S, d) {
    var t = mTopic(d.id), c = d.c;
    return { title: tok(t.title, S), tag: tok(t.tag, S), text: mBy(S, t, 'text')[Math.min(mBy(S, t, 'text').length - 1, d.n || 0)], choices: t.choices.map(function (ch) {
      var fx = Object.assign({}, ch.fx || {}); if (ch.cost) fx.coin = -Math.round(ch.cost * c);
      var x = { label: mBy(S, ch, 'label'), fx: fx, lean: ch.lean }; if (ch.note) x.note = ch.note.replace('{inc}', Math.round((d.inc || 0) * (ch.rest || 0) * 0.85)); return x;
    }) };
  }
  function mChoose(S, d, a, A) {
    var t = mTopic(d.id), v = mView(S, d), i = a || 0, ch = t.choices[i] || t.choices[0], c = v.choices[i] || v.choices[0];
    S.lean = S.lean || {}; S.leanN = S.leanN || {}; var seen = {};
    v.choices.forEach(function (x) { if (x.lean && !seen[x.lean]) { seen[x.lean] = 1; S.leanN[x.lean] = (S.leanN[x.lean] || 0) + 1; } });
    if (c.lean) { S.lean[c.lean] = (S.lean[c.lean] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[c.lean] = (S.yr.lean[c.lean] || 0) + 1; }
    var res = A.fx(c.fx);
    if (ch.rest) S.hurtTo = Math.min(47, S.w + ch.rest);
    if (ch.later) {
      var r = A.rnd(), acc = 0, o = null;
      ch.later.forEach(function (x) { if (!o) { acc += x.p; if (r < acc) o = x; } });
      if (o) { S.mq = S.mq || []; S.mq.push({ at: Math.min(P.CAL.wpm * 12 - 2, S.w + o.w), coin: Math.round((o.coin || 0) * d.c), fx: o.fx || null, text: tok(o.text, S), good: o.good ? 1 : 0 }); }
    }
    return { fx: res, lines: [] };
  }
  function mDue(S, A, all) {
    if (!S.mq || !S.mq.length) return;
    var keep = [];
    S.mq.forEach(function (x) {
      if (!all && x.at > S.w) { keep.push(x); return; }
      var fx = Object.assign({}, x.fx || {}); if (x.coin) fx.coin = (fx.coin || 0) + x.coin;
      A.fx(fx); if (x.text) A.news(x.text, x.good ? 'good' : 'bad');
    });
    S.mq = keep;
  }
  function mQueue(S, A) {
    if (!S.cv || yearOf(S) < MNY.from || yearOf(S) > MNY.to || S.endKind || (S.coin || 0) < MNY.minCoin) return false;
    var slots = MNY.weeks.slice(); if ((S.coin || 0) >= MNY.third.coin) slots.push(MNY.third.week);
    S.yr.mDone = S.yr.mDone || {};
    var k = slots.filter(function (w) { return S.w >= w && S.w < w + 6 && !S.yr.mDone[w]; })[0]; if (k === undefined) return false;
    S.yr.mDone[k] = 1;
    var id = mNext(S, A); if (!id) return false;
    var n = S.mSeen[id] || 0; S.mSeen[id] = n + 1;
    A.queue({ kind: 'custom', id: 'money', data: { id: id, n: n, c: mC(S), inc: Math.round(S.lastInc || 0) } });
    return true;
  }
  H.custom = {
    money: { view: function (S, d) { bind(S); return mView(S, d); }, choose: mChoose, auto: function (S, d) { var t = mTopic(d.id); return t ? t.auto || 0 : 0; } },
    crash: { view: function (S, d) { bind(S); return crashView(S, d); }, choose: crashChoose, auto: function (S) { return S.ins === 'time' ? 2 : 0; } }
  };

  /* ---------- 흐름 ---------- */
  function setPath(S, p) { S.path = p; PATHS.forEach(function (x) { delete S.flags['pc_' + x]; }); if (p) S.flags['pc_' + p] = true; }
  function setEnd(S, k) { if (S.endKind) return; S.endKind = k; S.endY = yearOf(S); S.endNow = 1; }
  function leanRate(S, k) { var N = (S.leanN || {})[k] || 0; return N >= 4 ? ((S.lean || {})[k] || 0) / N : 0; }
  H.start = function (S) {
    S.nameAt = {}; S.crashN = 0; S.mIn = 0; S.ins = 'time'; S.gv = 2; S.cv = 1; // v32 gv: 새 목표 · v38 cv: 콜을 주마다 셈
    bind(S);
  };
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^ph\d$|^m_|^hurt$|^boss$|^owner$|^garage$/.test(f)) delete S.flags[f]; });
    var ph = phaseOf(S); S.flags['ph' + ph] = true;
    if (S.path) S.flags['pc_' + S.path] = true;
    var lr = lateRole(S); if (lr === 'boss' || lr === 'owner' || lr === 'garage') S.flags[lr] = true;
    if (S.flags.shortHours) { S.assign.hours = 'short'; delete S.flags.shortHours; }
    if (S.flags.toEv) { S.ride = 'ev'; delete S.flags.toEv; }
    if (S.flags.toUsed) { S.ride = 'used'; delete S.flags.toUsed; }
    if (S.flags.leaseOwn && S.ride === 'lease') { S.ride = 'used'; S.owned = 1; }
    S.nameAt[S.si] = stName(S.si);
    mDue(S, A, true); // v38: 지난해에 남은 돈 고민 결과(없어야 정상)
    S.yr.in = 0; S.yr.out = 0; S.yr.minCoin = S.coin; S.yr.crash = 0; S.hurtTo = undefined;
    if (S.si > 0) S.openLines.push([T.grade, Math.round(S.res.grade) + ''], [T.bank, Math.round(S.coin) + T.bankUnit]);
    if (S.si > FORK_SI && !S.path) A.queue({ kind: 'cross' });
  };
  H.tut = function (S, t, A) { if (S.tut >= D.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good'); };
  H.task = function (S, t, mode, A) {
    bind(S);
    S.yr.tk = S.yr.tk || {}; S.yr.tk[t.k] = (S.yr.tk[t.k] || 0) + 1;
  };
  H.afterFx = function (S) {
    if (!S.res) return;
    sync(S);
    if (S.yr && S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin;
  };
  H.week = function (S, A) {
    bind(S);
    S.lowUsed = S.lowUsed || []; S.queue.forEach(function (q) { if (q.kind === 'low' && !q.t) { q.t = lowText(D.LOW.filter(function (l) { return l.res === q.id; })[0], S); S.lowUsed.push(q.t); } });
    // 다음 주 철: 궂은 날 콜은 장마·폭염·겨울에만
    var mo = monthOf(S.w + 1); delete S.flags.m_wet; delete S.flags.m_dry;
    if ([6, 7, 8, 12, 1, 2].indexOf(mo) >= 0) S.flags.m_wet = true; else S.flags.m_dry = true;
    if (S.hurtTo !== undefined && S.w + 1 < S.hurtTo) S.flags.hurt = true; else delete S.flags.hurt;
    // 등급과 안전은 주마다 줄어든다
    if (!S.sick) {
      var gd = B.gradeDecay * (S.si >= APPS_FROM && S.assign.apps === 'two' && (!S.path || S.path === 'app' || S.path === 'prep') ? 1.2 : 1) * (S.path === 'app' ? 1.3 : S.path === 'branch' || S.path === 'shop' ? 0.5 : 1);
      S.res.grade = clamp(S.res.grade - gd, 0, 100);
      var sd = B.safeDecay * (S.ride === 'used' ? 1.3 : S.ride === 'lease' ? 0.85 : 1) * (S.si >= HOURS_FROM && S.assign.hours === 'long' ? 1.3 : 1);
      S.res.safe = clamp(S.res.safe - sd, 0, 100);
    }
    // 안내를 마친 뒤 첫 콜 둘은 정해진 주에 온다(첫 달 흐름을 판마다 고르게)
    var te = S.fired.tutEndW; if (S.si === 0 && te !== undefined && !S.sick && (S.w === te + 1 || S.w === te + 3) && S.tasks.length < 3) A.spawn('call');
    S.safeLean = leanRate(S, 'safe') >= 0.3; S.selfLean = leanRate(S, 'self') >= 0.42;
    S.coachOk = !!(S.flags.unionSafe || S.flags.nxCoach || S.flags.eunSafe) || S.safeLean || S.res.safe >= 66;
    var free = !S.queue.length && !S.sick && !A.tutOn();
    if (free && !S.path && S.si === FORK_SI && S.w > P.CROSS.week) { A.queue({ kind: 'cross' }); free = false; }
    if (free && mQueue(S, A)) free = false; // v38 돈 고민 창
    // 「길 위에서」
    if (free && (S.si > 0 || S.w >= B.crash.from + 8) && (S.yr.crash || 0) < B.crash.max && !(S.hurtTo !== undefined && S.w < S.hurtTo + 6) && A.rnd() < crashP(S)) {
      S.yr.crash = (S.yr.crash || 0) + 1;
      A.queue({ kind: 'custom', id: 'crash', data: { i: S.crashN, after: S.lastCrash || null } }); S.crashN++;
    }
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    if (c.ins) S.ins = c.ins;
    if (c.end) setEnd(S, c.end);
    if (c.noCoach) S.flags.coachNo = true; // v32: 강사 제안에 「현장에 남는다」
  };
  H.cross = function (S, p) { setPath(S, p.id); };
  H.yearClose = function (S, A) {
    if (S.yr.minus || (S.yr.minCoin !== undefined && S.yr.minCoin < 0)) S.minusYears = (S.minusYears || 0) + 1;
    S.lastNet = r1((S.yr.in || 0) - (S.yr.out || 0));
    S.yr.calls = yrN(S, 'calls');
    if (S.si >= STAGES.length - 1 && !S.endKind) S.endKind = endKindOf(S);
  };
  H.skip = function (S, n, info, lines, habit) {
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    var care = habit && habit.care !== undefined ? habit.care : 0.5;
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + care * 0.9));
    var add = S.cv ? Math.round((S.yr.calls || yrN(S, 'calls')) * n * (0.85 + care * 0.15)) : s ? Math.round(s.calls * (0.6 + care * 0.5)) : 0; S.cnt.calls = (S.cnt.calls || 0) + add; // v38: 새 판은 지난해 콜 수로 이어 셈
    var net = Math.round((S.lastNet || 0) * n * 0.7); S.coin = r1(S.coin + net);
    lines.push([T.calls, '+' + add + '건'], [T.bank, (net >= 0 ? '+' : '') + net + T.bankUnit]);
  };

  /* ---------- 한 해 정리 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) { var y = yearOf(S); return !(x.y && (y < x.y[0] || y > x.y[1])); }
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
        if (tag === 'crash') return (S.yr.crash || 0) > 0;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: tok(K.letter(S, A, LET), S) }; };
  function gradeWord(v) { return T.gradeWord[v >= 70 ? 2 : v >= 40 ? 1 : 0]; }
  H.yearRows = function (S) {
    return [[T.yearCalls, (S.yr.rest === true ? 0 : yrN(S, 'calls')) + '건'], [T.yearGrade, Math.round(S.res.grade) + ' ' + gradeWord(S.res.grade)],
      [T.yearIn, Math.round(S.yr.in || 0) + T.bankUnit], [T.yearOut, Math.round(S.yr.out || 0) + T.bankUnit], [T.yearBank, Math.round(S.coin) + T.bankUnit]];
  };
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var h = S.si >= HOURS_FROM && !(S.path === 'shop' || S.flags.nxJob) ? find(D.HOURS, S.assign.hours) : null;
    return [postFor(S, S.si), h && h.name].filter(Boolean).join(' · ');
  };
  function endKindOf(S) {
    if (S.endKind) return S.endKind;
    if (S.flags.bossOn && S.path === 'branch') return 'boss';
    if (S.flags.takeShop && S.path === 'shop') return 'owner';
    if (S.path === 'prep' && S.flags.nxCoach && !S.flags.coachNo) return 'coach'; // v32: 강사 과정을 들은 판은 강사 제안을 거절하지 않았으면 교통안전 교육 강사로
    if (S.path === 'prep') return 'mech';
    if (S.path === 'shop') return 'shopRider';
    if (S.path === 'branch' && S.flags.brLead) return 'lead';
    return 'ace';
  }
  H.title = function (S) {
    var k = endKindOf(S);
    if (k === 'mech' && S.flags.ownGarage) return D.TITLES.garage;
    return D.TITLES[k] || '';
  };
  H.endInfo = function (S) {
    var k = endKindOf(S), o = { y: S.endY || yearOf(S) }, L = [];
    var key = k === 'mech' && S.flags.ownGarage ? 'garage' : k;
    var cr = Math.round(S.cnt.crash || 0); L.push(cr ? fill(END.crashN, { n: cr }) : END.crash0);
    L.push(fill(END.calls, { n: Math.round(S.cnt.calls || 0) }));
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(fill(END.restN, { n: S.rests.length }));
    var pe = { app: END.pathApp, branch: END.pathBranch, shop: END.pathShop, prep: END.pathPrep }[S.path];
    var main = fill(tok(END[key] || '', S), o);
    return { head: T.endHead, text: (main + (pe && (k === 'coach' || k === 'quit' || k === 'owner') ? ' ' + pe : '')).trim(), lines: L.slice(0, 3),
      rows: [[T.calls, Math.round(S.cnt.calls || 0) + '건'], [T.crash, cr + '번'], [T.bank, Math.round(S.coin) + T.bankUnit], [T.minusYears, (S.minusYears || 0) + '번'],
        [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'grade', 'safe', 'rep']; };
  H.growth = function (S) {
    bind(S);
    var rows = [[T.skill, lv(S) + T.stage], [T.grade, Math.round(S.res.grade) + ' ' + gradeWord(S.res.grade)], [T.safe, Math.round(S.res.safe) + ''], [T.rep, Math.round(S.res.rep) + ''],
      [T.incNow, Math.round(S.lastInc || 0) + T.perWeek], [T.outNow, Math.round(fixed(S)) + T.bankUnit], [T.calls, Math.round(S.cnt.calls || 0) + '건']];
    if ((S.cnt.crash || 0) > 0) rows.push([T.crash, Math.round(S.cnt.crash) + '번']);
    if ((S.cnt.study || 0) > 0) rows.push([T.study, Math.round(S.cnt.study) + '']);
    rows.push([T.minusYears, (S.minusYears || 0) + '번']);
    return rows;
  };
  H.shopNote = function (S) { return fill(T.shopNote, { f: Math.round(fixed(S)), s: Math.round(S.lastInc || 0) }); };
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, y = yearOf(S), fl = S.flags || {}, lr = S.res ? lateRole(S) : null;
    sc.stage = S.si; sc.year = y; sc.level = S.res ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    sc.room = S.path === 'branch' ? 'branch' : S.path === 'shop' ? 'shop' : S.path === 'prep' && (fl.nxJob || fl.ownGarage || y >= 12) ? 'garage' : 'street';
    sc.lead = lr === 'lead' || (S.path === 'branch' && fl.brLead && y >= 10) ? 1 : 0;
    sc.boss = lr === 'boss' || lr === 'owner' || lr === 'garage' ? 1 : 0;
    var st = S.st || DEF_ST;
    sc.home = st.home || 'one'; sc.better = y >= 8 && (S.coin || 0) >= 1500 ? 1 : 0;
    sc.bills = st.home === 'loan' ? Math.min(3, Math.max(0, S.coin < 0 ? 3 : S.coin < 200 ? 2 : 1)) : (S.coin || 0) < 0 ? 2 : 0;
    sc.ride = S.ride || st.ride || 'lease'; sc.zone = st.zone || 'alley';
    var mo = S.res ? monthOf(S.w || 0) : 4;
    sc.wx = S.flags && S.flags.m_wet ? ([6, 7].indexOf(mo) >= 0 ? 'rain' : mo === 8 ? 'heat' : 'snow') : '';
    sc.grade = S.res ? Math.round(S.res.grade) : 50; sc.safe = S.res ? Math.round(S.res.safe) : 50;
    sc.calls = Math.min(6, (S.tasks || []).filter(function (t) { return ['call', 'far', 'bundle', 'apt', 'storm', 'wait'].indexOf(t.k) >= 0; }).length);
    sc.twoApps = S.assign && S.assign.apps === 'two' && S.si >= APPS_FROM ? 1 : 0;
    sc.waiting = (S.tasks || []).some(function (t) { return t.k === 'wait'; }) ? 1 : 0;
    D.SCENE.forEach(function (o) {
      var wh = o.when; if (!wh) return;
      if ((wh.study && (cn.study || 0) >= wh.study) || (wh.calls && (cn.calls || 0) >= (S.cv && wh.calls2 ? wh.calls2 : wh.calls)) || (wh.flag && fl[wh.flag])) sc[o.id] = 1;
    });
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.RD_GOALS || 'null'); } catch (e) { return null; } })() || {};
  function gOf(id, S) { var g = D.GOALS[id]; if (g.kind === 'path') { var p = S && S.path && g[S.path] ? S.path : 'app'; g = g[p]; } var t = GOAL_FIX[id + (D.GOALS[id].kind === 'path' ? '_' + ((S && S.path) || 'app') : '')]; if (t !== undefined && t !== g.target) g = Object.assign({}, g, { text: g.text.replace(String(g.target), String(t)), target: t }); return g; }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'good') return S.yr.good;
    if (g.kind === 'coinEnd') return S.coin || 0;
    if (g.kind === 'cnt') return S.cnt[g.id] || 0;
    return 0;
  }
  P.GOALS = {};
  Object.keys(D.GOALS).forEach(function (id) {
    P.GOALS[id] = {
      get text() { return gOf(id, cur).text; }, get target() { return gOf(id, cur).target; }, get atEnd() { return gOf(id, cur).kind === 'coinEnd'; },
      cur: function (S) { bind(S); return gCur(gOf(id, S), S); }
    };
  });
  /* v32: 새 판(S.gv 2)은 D.GOALS2(고른 창이 가르는 수치를 번갈아), 옛 저장본(S.gv 없음)은 위 P.GOALS. 해 끝 화면 까닭 줄은 엔진 goalWhy */
  var G2D = (function () { try { return JSON.parse(ENV.RD_GOALS2 || 'null'); } catch (e) { return null; } })() || D.GOALS2 || {}, G2 = {};
  Object.keys(G2D).forEach(function (id) { var g = G2D[id]; G2[id] = { text: g.text, target: g.target, atEnd: g.kind === 'coinEnd', key: g.kind === 'coinEnd' ? 'coin' : g.kind === 'res' ? g.id : null, cur: function (S) { bind(S); return gCur(g, S); } }; });
  P.goalFor = function (S, id) { return (S && S.gv && G2[id]) || P.GOALS[id] || null; };
  H.goalWhy = function (S, info) { return K.goalWhy(S, info, { grade: [T.grade, ''], skill: [T.skill, ''], safe: [T.safe, ''], rep: [T.rep, ''], coin: [T.bank, T.bankUnit] }); };
  P.SCORE = { label: T.calls, get: function (S) { return Math.round(S.cnt.calls || 0); } }; // v32 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { call: ['shop1', 'apt'], far: ['shop2', 'road', 'apt'], bundle: ['shop1', 'shop2', 'apt'], wait: 'shop2', apt: 'apt', storm: 'road', maint: 'fix', book: 'desk', desk: 'desk', learn: 'desk',
    edu: 'rest', ins: 'desk', check: 'bike', app: 'phone', bag: 'bike', map: 'rest', first: 'shop1', settle: 'phone' };
  P.endKind = endKindOf;
  P.phaseOf = phaseOf;
  P.crashP = crashP;
  P.weekIncome = weekIncome;

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.RIDER_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO) {
    MO = Object.assign({}, MO);
    if (MO.PEOPLE) MO.PEOPLE = MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); });
    if (MO.DAYS) MO.DAYS = MO.DAYS.map(function (d) {
      var x = Object.assign({}, d);
      x.steps = d.steps.map(function (sp) {
        var y = Object.assign({}, sp), base = sp.text, tx = sp.texts; delete y.texts; delete y.text;
        Object.defineProperty(y, 'text', { enumerable: true, get: function () { var S = cur, id = S ? ST0[S.si].id : ''; return tok((tx && S && (tx[id + '_' + (S.path || '')] || tx[id])) || base, S); } });
        return y;
      });
      return x;
    });
  }
  if (MO) ['ARCS', 'WEEKEND', 'SHOP', 'DAYS'].forEach(function (k) { if (MO[k]) live(MO[k]); });
  P.MORE = MO;

  /* ---------- 판마다 달라지는 것(엔진 VARY·START_AXES·SITS) ---------- */
  P.VARY = { rate: 0.72, rate0: 0.8, days: 0.9, jitter: 2, dlgK: 1.1, keep: KEEP };
  P.T.startHead = T.startHead;
  P.START_AXES = D.STARTS.map(function (ax) {
    return { id: ax.id, name: ax.name, opts: ax.opts.map(function (o) {
      var fx = Object.assign({}, o.fx || {}); fx.coin = (fx.coin || 0) + (o.coin || 0);
      return { id: o.id, name: o.name, text: o.text, fx: fx, mod: o.mod || {} };
    }) };
  });
  P.SITS = [
    { id: 'wet', name: '비가 잦은 해', text: '장마가 길고 비 오는 날이 많습니다. 궂은 날 콜과 할증이 늘고 안전이 더 빨리 닳습니다.', mod: { rate: { storm: 1.3 } }, dlg: { safe: 1.2 } },
    { id: 'newApt', name: '새 단지가 들어선 해', text: '솔빛동에 새 아파트 단지가 입주했습니다. 단지 배달과 먼 콜이 늘고 길눈이 더 빨리 오릅니다.', mod: { rate: { apt: 1.3, far: 1.15 }, gainMul: { skill: 1.1 } } },
    { id: 'promo', name: '프로모션이 많은 해', text: '두 앱이 라이더를 붙잡으려고 미션을 자주 띄웁니다. 콜이 늘고 등급이 더 잘 오릅니다.', mod: { rate: { call: 1.15, bundle: 1.15 }, gainMul: { grade: 1.15 } } },
    { id: 'fuel', cond: function (S) { return rideOf(S) !== 'ev'; }, name: '기름값이 오른 해', text: '기름값과 부품값이 올랐습니다. 통장이 줄어든 채 시작하고 점검이 더 자주 옵니다.', start: { coin: -40 }, mod: { rate: { maint: 1.2 } } },
    { id: 'crowd', name: '라이더가 늘어난 해', text: '부업 라이더가 많이 늘어 콜이 나뉩니다. 콜이 덜 오고 평판이 걸린 선택의 손익이 커집니다.', mod: { rate: { call: 0.85, bundle: 0.85 } }, dlg: { rep: 1.25 } },
    { id: 'shops', name: '새 가게가 많은 해', text: '골목에 새 가게가 여럿 문을 열었습니다. 조리 대기가 늘고 가게와 사이를 쌓을 일이 많습니다.', mod: { rate: { wait: 1.3 }, gainMul: { rep: 1.1 } } }
  ];
  root.RIDER_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
