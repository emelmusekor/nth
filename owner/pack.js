/* 첫 주문 묶음: owner/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것
   - 통장(S.coin)이 핵심 자원. 주마다 낸 주문 × 한 건에 남는 돈이 쌓였다가 달 끝에 정산되고, 임대료·관리비·생활비·인건비·상환이 달마다 나간다.
     주 주문 = 업종 기본 × 자리 × 노출·평점 배율 × 달 × 영업·배달 방식 × 길(PAY). 주방 한도를 넘는 주문은 받지 못하고 평점을 깎는다.
     한 건에 남는 돈 = 객단가 × (1 − 원가율 − 수수료 − 포장 − 결제) − 배달비 − 쿠폰·광고·무료배달 몫.
     수수료는 주문이 많을수록 높은 구간(7.8%·6.8%·2.0%), 첫 12주는 7.8%.
     → 중심 긴장 「팔수록 남는가」: 노출을 올리면 주문은 늘지만 한 건에 남는 돈이 줄고 주방이 넘친다.
   - 「버틸까」 창(custom hold): 3년차부터 통장이 −150만 원 아래로 8주 넘게 이어지면(한 판 두 번까지) 대출·가게 넘김(→ 남의 주방)·폐업 뒤 재창업.
   - 시작 조건은 엔진 START_AXES(판마다 자동, 직전 판 조합 피함): 업종 × 가게 자리 × 밑천.
   - 남의 주방(S.chef): 「버틸까」에서 가게를 넘기면 길(S.path)은 그대로 두고 S.chef=1. 가게가 없어 주문·임대료가 멈추고 주급을 받는다.
   - 결말 S.endKind: keep | two | brand | fran | reopen | chef | pass(12년차 끝) | close(12년차 끝).
   - 선택 성향(lean): 엔진 P.LEAN 으로 센다(sell/margin/taste/people/self). */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.OWNER_DATA || (isNode && require('./data.js'));
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var ENV = (isNode && process.env) || {};
  var T = Object.assign({}, K.T, D.T);
  var B = Object.assign({}, D.BAL), ST0 = D.STAGES, END = D.END, PAY = D.PAY;
  var PATHS = ['keep', 'second', 'brand', 'fran'];
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}\{([^{}\s]{1,2})\}/g, function (m, k, j) { return o[k] === undefined ? m : o[k] + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function yearOf(S) { return ST0[S.si].year; }
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr && S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }

  var cur = null;
  function bind(S) { if (S && S.res) { cur = S; sync(S); } return S; }
  var DEF_ST = { kind: 'snack', spot: 'alley', fund: 'save' };
  function sync(S) {
    var v = S.vary && S.vary.starts;
    if (v && (!S.st || S.st._k !== S.vary.start)) { S.st = Object.assign({ _k: S.vary.start }, v); if (S.kindNow) S.st.kind = S.kindNow; if (S.si === 0 && !S.w && S.nameAt) S.nameAt[0] = postFor(S, 0); } // 가게 자리는 첫 bind 뒤에 뽑힘
    if (!S.st) S.st = Object.assign({}, DEF_ST);
    if (S.kindNow) S.st.kind = S.kindNow;
  }
  function kindOf(S) { return (S && S.st && S.st.kind) || 'snack'; }
  function menuWord(S) { return T.menuWord[kindOf(S)] || '떡볶이'; }
  var SPOT_W = { street: '대로변', alley: '골목 끝', shared: '공유주방' }; // v33: 직함·결말의 가게 자리 낱말
  function spotWord(S) { var s = S || cur; return SPOT_W[(s && s.st && s.st.spot) || 'alley'] || '골목 끝'; }
  function fillMenu(t, S) { if (typeof t !== 'string' || (t.indexOf('{menu}') < 0 && t.indexOf('{spot}') < 0)) return t; return fill(t, { menu: menuWord(S || cur), spot: spotWord(S) }); }
  /* {menu} 가 든 글은 읽는 순간 업종 낱말로 채운다(선택지 이름·결과 글까지) */
  function live(o, seen) {
    if (!o || typeof o !== 'object') return o;
    seen = seen || []; if (seen.indexOf(o) >= 0) return o; seen.push(o);
    Object.keys(o).forEach(function (k) {
      var ds = Object.getOwnPropertyDescriptor(o, k); if (!ds || ds.get) return;
      var v = o[k];
      if (typeof v === 'string' && v.indexOf('{menu}') >= 0) Object.defineProperty(o, k, { enumerable: true, configurable: true, get: function () { return fillMenu(v, cur); } });
      else if (v && typeof v === 'object') live(v, seen);
    });
    return o;
  }

  /* 단계: 0 개업(1~2) 1 자리 잡기(3~4) 2 길(6~8) 3 넘길 것(10~12) 4 마지막(15) */
  function phaseOf(S) { var y = S ? yearOf(S) : 1; return y <= 2 ? 0 : y <= 4 ? 1 : y <= 8 ? 2 : y <= 12 ? 3 : 4; }
  function postFor(S, si) {
    var id = ST0[si].id, p = D.POSTS[id]; if (typeof p === 'string') return S && S.chef ? '남의 가게 주방장' : fillMenu(p, S);
    var k = S && S.chef ? 'chef' : S && S.path; return fillMenu(p[(k && p[k]) ? k : 'none'] || p.none, S);
  }
  function stName(i) { var S = cur; if (S && S.nameAt && S.nameAt[i] && i < S.si) return S.nameAt[i]; return postFor(S && i === S.si ? S : null, i); }
  var STAGES = ST0.map(function (st, i) {
    var x = {}; Object.keys(st).forEach(function (k) { x[k] = st[k]; });
    Object.defineProperty(x, 'name', { enumerable: true, get: function () { return stName(i); } });
    return x;
  });

  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k])); delete t.titles;
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { return titlesFor(k, cur); } });
    TASKS[k] = t;
  });
  /* v33: 길에 따라 붙는 일 이름(두 가게·브랜드·전담)은 그 길일 때만. 남의 주방이면 주방 일 이름 */
  var TITLE_IF = [[/두 가게/, function (S) { return S.path === 'second'; }], [/브랜드/, function (S) { return S.path === 'brand'; }], [/전담 라이더/, function (S) { return !!S.flags.ownRider; }], [/새봄/, function (S) { return !!S.staffK && S.staffK !== 'none'; }]];
  function titlesFor(k, S) {
    if (S && S.chef) return D.CHEF.titles[k] || [TASKS[k].name];
    var L = D.TITLES_BY_TIER[k], l = L[Math.min(L.length - 1, phaseOf(S))];
    var ok = l.filter(function (x) { return !S || TITLE_IF.every(function (c) { return !c[0].test(x) || c[1](S); }); });
    return (ok.length ? ok : [TASKS[k].name]).map(function (x) { return fillMenu(x, S); });
  }

  var CHEF_CARDS = ['taste', 'clean', 'study', 'teach'];
  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST0, c.from || 1); delete x.coupon; delete x.cutCost; if (CHEF_CARDS.indexOf(c.id) < 0) x.need = function (S) { return !S.chef; }; return x; });
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = { rate: o.mod || {}, regen: o.regen || 0 }; delete x.mul; return x; }); }
  var OPEN_FROM = K.fromYear(ST0, D.ASSIGN_META.open.from), DELIV_FROM = K.fromYear(ST0, D.ASSIGN_META.deliv.from);

  var KEEP = [];
  function prep(d) { var x = Object.assign({}, d); if (d.keep) KEEP.push(d.id); delete x.keep; return x; }
  /* v33: 남의 주방(S.chef)에는 내 가게가 없으므로 공통 딜레마·소식·이야기·행사 날은 모두 뺀다. 남의 주방 창은 CHEF_SEQ 로 차례대로 */
  function noChef(c0) { return function (S) { return !S.chef && (!c0 || c0(S)); }; }
  var DLG = K.timed(ST0, D.DILEMMAS).map(prep).map(function (x) { x.cond = noChef(x.cond); return x; });
  var CHEF_SEQ = [];
  D.PATH_DLG.filter(function (d) { return d.path === 'chef'; }).forEach(function (d) {
    var x = prep(d); delete x.after; delete x.need; x.cond = function (S) { return !!S.chef; };
    KEEP.push(d.id); DLG.push(x); CHEF_SEQ.push(d);
  });
  K.timed(ST0, D.PATH_DLG.filter(function (d) { return d.path !== 'chef'; })).forEach(function (d) {
    var x = prep(d), p = d.path, c0 = d.cond;
    x.cond = p === 'chef' ? function (S) { return !!S.chef && (!c0 || c0(S)); } : function (S) { return S.path === p && !S.chef && (!c0 || c0(S)); };
    KEEP.push(d.id);
    DLG.push(x);
  });
  D.DILEMMAS.forEach(function (d) { if (/^o_[ksf]_/.test(d.id)) KEEP.push(d.id); });
  DLG.forEach(function (d) { live(d); });

  function need(p) {
    var n = p.need; if (!n) return null;
    return { text: n.text,
      now: function (S) { var a = []; if (n.coin) a.push(K.won(Math.round(S.coin || 0), T.bankUnit)); if (n.star) a.push(T.star + ' ' + Math.round(S.res.star)); if (n.lv) a.push(T.skill + ' ' + lv(S) + T.stage); return a.join(' · '); },
      ok: function (S) { return (!n.coin || (S.coin || 0) >= n.coin) && (!n.star || S.res.star >= n.star) && (!n.lv || lv(S) >= n.lv); } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p);
    x.mod = p.id === 'keep' ? { rate: {}, gainMul: { star: 1.15 } } : { rate: {} }; x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p); x.events = [];
    return x;
  });

  function lowText(l, S) {
    var list = S && S.chef && l.res === 'coin' ? D.CHEF.lowTexts : l.texts[phaseOf(S)], used = (S && S.lowUsed) || [];
    return list.filter(function (t) { return used.indexOf(t) < 0; })[0] || list[(S ? S.si : 0) % list.length];
  }
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts;
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur; if (S && S.queue && S.queue[0] && S.queue[0].kind === 'low' && S.queue[0].t) return S.queue[0].t; return lowText(l, S); } });
    if (l.res === 'coin') {
      Object.defineProperty(x, 'title', { enumerable: true, get: function () { return cur && cur.chef ? D.CHEF.lowTitle : l.title; } });
      Object.defineProperty(x, 'choices', { enumerable: true, get: function () { return cur && cur.chef ? D.CHEF.lowChoices : l.choices; } });
    }
    return x;
  });

  var P = {
    id: 'owner', save: 'jobtycoon.owner', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: [], sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'star', name: T.star, icon: 'star', max: 100, start: 55 },
      { id: 'reach', name: T.reach, icon: 'bolt', max: 100, start: 40 },
      { id: 'clean', name: T.clean, icon: 'flag', max: 100, start: 60 },
      { id: 'bond', name: T.bond, icon: 'heart', max: 100, start: 50 }
    ],
    CNT: [{ id: 'orders', name: T.orders, icon: 'bolt', start: 0, unit: '건' }, { id: 'closes', name: T.closes, icon: 'moon', start: 0, unit: '번' }, { id: 'study', name: T.study, icon: 'cap', start: 0, unit: '' }],
    STAGES: STAGES,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      regen: B.regen, vacRegen: B.regen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress, rates: B.rates, monthBusy: B.monthBusy,
      sickWeeks: D.COLLAPSE.sickWeeks || 2, sickHp: B.sickHp, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 0.95,
      rateMul: 1.0, rateCap: 0.6, pileAt: 2, termGain: 1, overStress: 0, overSteps: [2, 5, 12, 24], autoWait: 1, autoGood: 82, autoQuick: 12, autoCards: 1, autoGoalW: 1.5,
      drift: { ids: ['star', 'bond'], to: 55, rate: 0.02, late: [['y10', 0.03]] }, goalKeep: { y8: 6, y10: 11, y15: 6 },
      dlgMul: [['y6', 1.2], ['y10', 1.35], ['y15', 1.45]], dlgHp: [['y10', 1.2]],
      weekK: B.weekK || [['y2', 1.2]],
      missMul: 1.35, cardMul: 1.0, overlapFrom: 4, overlapRate: 0.15, slots: 3, tutFx: { hp: -1, skill: 2 }, low: []
    },
    TASKS: TASKS,
    TUTORIAL: D.TUTORIAL, TUT_WEEKS: 4,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'open', label: T.openLabel, opts: opts(D.OPENS), first: D.ASSIGN_META.open.first, fromStage: OPEN_FROM, now: T.openNow, cond: function (S) { return !S.chef; } },
      { id: 'deliv', label: T.delivLabel, opts: opts(D.DELIVS), first: D.ASSIGN_META.deliv.first, fromStage: DELIV_FROM, now: T.delivNow, cond: function (S) { return !S.chef; } }
    ] },
    FLAGS: D.FLAGS,
    WARN_EVENTS: K.warn(D.WARN_EVENTS, ['open', 'deliv']),
    DILEMMAS: DLG,
    EVENTS: K.timed(ST0, D.EVENTS).map(function (e) { var x = live(e); x.cond = noChef(e.cond); return x; }),
    CROSS: { stage: K.stageByYear(ST0, D.FORK.year), week: K.w0(D.FORK.week), head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 영업 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: LOW,
    LEAN: D.LEAN,
    coinMain: true,
    hooks: {}
  };
  var H = P.hooks, FORK_SI = K.fromYear(ST0, D.FORK.year), HOLD_SI = K.fromYear(ST0, B.hold.from);
  P.DILEMMAS.forEach(function (d) { if (d.cond === undefined) delete d.cond; });
  H.fill = function (t, S) { return fillMenu(t, S); };

  /* ---------- 주문과 통장 ---------- */
  function monthOf(w) { return D.MONTHS[Math.floor(clamp(w, 0, 47) / 4)]; }
  function kindRow(S) { return D.KINDS[kindOf(S)] || D.KINDS.snack; }
  function staffN(S) { var n = S.staffK === 'regular' ? 1.6 : S.staffK === 'full' ? 1 : S.staffK === 'part' ? 0.6 : 0; return n + (S.flags.handMore ? 0.6 : 0); }
  function card(S, id) { return S.cards.indexOf(id) >= 0; }
  function capOf(S) {
    var k = kindRow(S), c = k.cap * (1 + 0.22 * staffN(S)) * (1 + 0.03 * (lv(S) - 1));
    c *= S.st.spot === 'street' ? 1.1 : S.st.spot === 'shared' ? 0.9 : 1;
    if (S.flags.fryer2) c *= 1.2;
    if (S.path === 'second') c *= PAY.path.second.cap;
    if (S.path === 'brand') c *= 1.3;
    if (S.flags.jinShop) c *= 1.15;
    return c;
  }
  function demand(S) {
    var k = kindRow(S), m = k.base * (PAY.spotMul[S.st.spot] || 1);
    m *= (0.55 + S.res.reach / 100 * 0.7) * (0.7 + S.res.star / 100 * 0.6);
    m *= B.monthBusy[monthOf(S.w)] || 1;
    if (S.si >= OPEN_FROM) { var o = find(D.OPENS, S.assign.open); if (o && o.mul) m *= o.mul; }
    if (S.si >= DELIV_FROM) { var d = find(D.DELIVS, S.assign.deliv); if (d && d.mul) m *= d.mul; }
    if (S.path === 'keep') m *= PAY.path.keep.mul;
    if (S.path === 'second') m *= PAY.path.second.mul;
    if (S.path === 'brand') m *= PAY.path.brand.mul * (S.flags.brand3 ? 1.15 : 1);
    if (S.flags.twoApps) m *= 1.08;
    if (S.flags.hall) m *= 1.05;
    if (S.flags.jinShop) m *= 1.15;
    if (S.flags.priceUp) m *= 0.95;
    if (card(S, 'rest')) m *= 0.85;
    return m;
  }
  function feeRate(S, n) {
    var f = PAY.fee;
    var r = (S.weeksOpen || 0) < f.firstWeeks ? f.first : n >= f.topAt ? f.top : n >= f.midAt ? f.mid : f.low;
    if (S.path === 'fran') r += PAY.path.fran.fee;
    return r;
  }
  function delivFee(S) {
    var d = S.si >= DELIV_FROM ? (PAY.deliv[S.assign.deliv] || PAY.deliv.app) : PAY.deliv.app;
    if (S.path === 'keep') d *= PAY.path.keep.deliv;
    if (S.flags.ownRider) d *= 0.15; else if (S.flags.ownRiderHalf) d *= 0.6;
    return d;
  }
  function perOrder(S, n) {
    var k = kindRow(S), cost = k.cost;
    if (S.flags.coBuy) cost -= 0.01;
    if (card(S, 'market')) cost -= 0.02;
    if (S.path === 'fran') cost += PAY.path.fran.cost + (S.flags.franUp ? 0.01 : 0);
    if (S.flags.warmBox) cost += 0.01;
    var v = k.price * (1 - cost - feeRate(S, n) - PAY.pack - PAY.pay) - delivFee(S);
    if (S.flags.priceUp) v += 0.1;
    if (S.flags.priceDown) v -= 0.1;
    if (S.flags.tipUp) v += 0.05;
    if (S.flags.feeMine) v -= 0.03;
    if (S.flags.freeDel) v -= PAY.free;
    if (S.flags.adPer) v -= PAY.ad.per;
    if (S.flags.agencyAll) v -= 0.06; else if (S.flags.agencyHalf) v -= 0.03;
    if (S.flags.fee3Up) v -= 0.02;
    if (card(S, 'coupon')) v -= PAY.coupon;
    if (card(S, 'event')) v -= PAY.coupon / 2;
    return v;
  }
  /* 이번 주 낸 주문과 남은 돈. 한도를 넘는 주문은 못 받는다 */
  function weekShop(S) {
    var want = demand(S), cap = capOf(S), n = Math.min(want, cap);
    return { want: want, cap: cap, n: n, per: perOrder(S, n), over: want > cap ? want / cap - 1 : 0 };
  }
  function staffCost(S) {
    var c = S.staffK === 'regular' ? PAY.staff.regular : S.staffK === 'full' ? PAY.staff.full : S.staffK === 'part' ? PAY.staff.part : 0;
    if (S.flags.handMore) c += PAY.staff.part;
    return c;
  }
  function fixed(S) {
    sync(S);
    var f = PAY.living + (PAY.livingUp ? PAY.livingUp[phaseOf(S)] : 0), y = yearOf(S);
    if (S.st.fund === 'loan' && y <= PAY.loan.years) f += PAY.loan.month + (S.flags.loanUp ? 5 : 0) - (S.flags.loanPaid ? 10 : 0);
    if (S.st.fund === 'family' && y <= PAY.family.years) f += PAY.family.month;
    f += 15 * (S.holdLoan || 0);
    if (S.chef) return r1(f + 10 * (S.famLoan || 0) - (S.flags.chefCut ? 10 : 0));
    var rent = PAY.rent[S.st.spot] || PAY.rent.alley;
    if (S.flags.rentUp) rent *= 1.1; else if (S.flags.rentHalf) rent *= 1.05;
    f += rent + PAY.upkeep + staffCost(S);
    if (S.flags.adFix) f += PAY.ad.fix;
    if (S.flags.ownRider) f += 120; else if (S.flags.ownRiderHalf) f += 50;
    if (S.path === 'second') f += PAY.path.second.rent;
    if (S.path === 'fran') f += PAY.path.fran.royalty;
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
      var TB = S.chef ? D.CHEF : T;
      A.news(fill(inc < out ? TB.bankLow : TB.bankLine, { m: m, 'in': Math.round(inc), out: Math.round(out) }), inc < out ? 'warn' : 'info');
    }
  }
  H.everyWeek = function (S, A) {
    bind(S);
    var inc = 0, n = 0;
    if (S.chef) { if (!S.sick) { inc = PAY.chefWeek; n = D.CHEF.dish; S.chefW = (S.chefW || 0) + 1; } }
    else if (!S.sick) {
      var w = weekShop(S); n = w.n; inc = w.n * w.per; S.weeksOpen = (S.weeksOpen || 0) + 1;
      S.lastPer = w.per; S.lastCap = w.cap;
      if (w.over > 0) { S.res.star = clamp(S.res.star - Math.min(B.over.star, w.over * 6), 0, 100); S.overW = (S.overW || 0) + 1; }
    }
    S.mIn = (S.mIn || 0) + inc; S.lastInc = inc; S.lastN = n;
    if (n) A.fx({ orders: Math.round(n) });
    if (S.w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, A.month());
  };
  H.leaveWeeks = function (S, from, to, A) {
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, D.MONTHS[Math.floor(w / P.CAL.wpm)], true);
  };

  /* ---------- 「버틸까」 ---------- */
  var HD = D.HOLD;
  /* v38: 남의 주방(S.chef)에는 가게·임대료가 없으므로 「버틸까」 대신 생활비 고민 창(D.CHEF.hold). 은행 대출은 셋째 창부터 막히고 가족에게 빌리기가 열림, 방 줄이기는 한 번만 */
  function chefHoldList(S, d) {
    var i = d.i || 0, cut = !!S.flags.chefCut;
    return D.CHEF.hold.choices.filter(function (c) { return c.act === 'loan' ? i < 2 : c.act === 'cut' ? !cut : c.act === 'family' ? i >= 2 : true; });
  }
  function holdView(S, d) {
    if (S.chef) {
      var CH = D.CHEF.hold;
      return { title: CH.title, tag: T.holdTag, text: CH.text[Math.min(CH.text.length - 1, d.i || 0)], choices: chefHoldList(S, d).map(function (c) { return { label: c.label, fx: Object.assign({}, c.fx), note: c.note, lean: c.lean }; }) };
    }
    var ch = HD.choices.map(function (c) { return { label: c.label, fx: Object.assign({}, c.fx), note: c.note, lean: c.lean }; });
    if ((d.i || 0) >= 2) ch = ch.filter(function (c, i) { return HD.choices[i].act !== 'loan'; });
    return { title: T.holdHead, tag: T.holdTag, text: HD.text[Math.min(HD.text.length - 1, d.i || 0)], choices: ch };
  }
  var KIND_ORDER = ['chicken', 'snack', 'jjim', 'bowl'];
  function holdChoose(S, d, a, A) {
    if (S.chef) return chefHoldChoose(S, d, a, A);
    var v = holdView(S, d), i = a || 0, c = v.choices[i] || v.choices[0], src = find(HD.choices.map(function (x) { return Object.assign({ id: x.act }, x); }), (HD.choices.filter(function (x) { return x.label === c.label; })[0] || HD.choices[0]).act);
    S.lean = S.lean || {}; S.leanN = S.leanN || {}; var seen = {};
    v.choices.forEach(function (x) { if (x.lean && !seen[x.lean]) { seen[x.lean] = 1; S.leanN[x.lean] = (S.leanN[x.lean] || 0) + 1; } });
    if (c.lean) { S.lean[c.lean] = (S.lean[c.lean] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[c.lean] = (S.yr.lean[c.lean] || 0) + 1; }
    var res = A.fx(c.fx), lines = [];
    if (src.act === 'loan') { S.holdLoan = (S.holdLoan || 0) + 1; }
    else if (src.act === 'sell') sellShop(S, A, res); else if (src.act === 'reopen') {
      A.fx({ closes: 1, coin: 250 - PAY.reopenCost }).forEach(function (x) { res.push(x); });
      var k = kindOf(S), nk = KIND_ORDER[(KIND_ORDER.indexOf(k) + 1) % 4]; S.kindNow = nk; S.st.kind = nk;
      S.res.star = 45; S.res.reach = 35; S.weeksOpen = 0; S.reopened = 1;
      ['freeDel', 'priceDown', 'adPer', 'adFix', 'portionCut', 'fryer2'].forEach(function (f) { delete S.flags[f]; });
    }
    S.holdW = 0;
    return { fx: res, lines: lines };
  }
  function sellShop(S, A, res) {
    var back = Math.round(PAY.sellBack * (PAY.rent[S.st.spot] || 110) * 4);
    A.fx({ coin: back }).forEach(function (x) { res.push(x); });
    setChef(S, 1); S.staffK = 'none'; delete S.flags.handMore; delete S.flags.ownRider; delete S.flags.ownRiderHalf;
  }
  /* v38: 빚이 없어도 남의 주방으로 갈 수 있는 계기. 6~8년차 가운데 지친 해(체력·평점이 낮거나, 내 몸 쪽을 많이 골랐거나, 통장이 마이너스였던 해가 있으면) 한 번 */
  var OF = D.CHEF.offer;
  function offerOk(S) { return S.res.hp < B.chefOffer.hp || S.res.star < B.chefOffer.star || S.selfLean || (S.minusYears || 0) >= 1; }
  function offerView(S) { return { title: OF.title, tag: OF.tag, text: OF.text, choices: OF.choices.map(function (c) { return { label: c.label, fx: Object.assign({}, c.fx), note: c.note, lean: c.lean }; }) }; }
  function offerChoose(S, d, a, A) {
    var src = OF.choices[a || 0] || OF.choices[0];
    S.lean = S.lean || {}; S.leanN = S.leanN || {}; var seen = {};
    OF.choices.forEach(function (x) { if (x.lean && !seen[x.lean]) { seen[x.lean] = 1; S.leanN[x.lean] = (S.leanN[x.lean] || 0) + 1; } });
    if (src.lean) { S.lean[src.lean] = (S.lean[src.lean] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[src.lean] = (S.yr.lean[src.lean] || 0) + 1; }
    var res = A.fx(src.fx);
    if (src.act === 'go') { sellShop(S, A, res); S.flags.chefOffer = true; }
    else if (src.act === 'help') S.flags.chefHelp = true;
    return { fx: res, lines: [] };
  }
  function chefHoldChoose(S, d, a, A) {
    var list = chefHoldList(S, d), src = list[a || 0] || list[0];
    S.lean = S.lean || {}; S.leanN = S.leanN || {}; var seen = {};
    list.forEach(function (x) { if (x.lean && !seen[x.lean]) { seen[x.lean] = 1; S.leanN[x.lean] = (S.leanN[x.lean] || 0) + 1; } });
    if (src.lean) { S.lean[src.lean] = (S.lean[src.lean] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[src.lean] = (S.yr.lean[src.lean] || 0) + 1; }
    var res = A.fx(src.fx);
    if (src.act === 'loan') S.holdLoan = (S.holdLoan || 0) + 1;
    else if (src.act === 'family') S.famLoan = (S.famLoan || 0) + 1;
    else if (src.act === 'cut') S.flags.chefCut = true;
    S.holdW = 0;
    return { fx: res, lines: [] };
  }
  H.custom = {
    hold: { view: function (S, d) { bind(S); return holdView(S, d); }, choose: holdChoose, auto: function (S) { return 0; } },
    chefOffer: { view: function (S, d) { bind(S); return offerView(S); }, choose: offerChoose, auto: function (S) { return 0; } }
  };

  /* ---------- 흐름 ---------- */
  function setPath(S, p) { S.path = p; PATHS.concat('chef').forEach(function (x) { delete S.flags['pc_' + x]; }); if (S.chef) S.flags.pc_chef = true; else if (p) S.flags['pc_' + p] = true; }
  function setChef(S, on) { S.chef = on ? 1 : 0; if (on && !S.chefY) S.chefY = yearOf(S); if (on && !S.path) S.path = 'keep'; setPath(S, S.path); if (on && S.yr) S.yr.cg = coinAim(S); }
  /* 통장 목표를 그 판의 통장에 맞춘다(4년차 뒤): 지금 통장 + 지난해 남긴 돈의 8할(적어도 300), 남의 주방에서는 남은 주에 모을 만한 돈. 이미 넘었거나 닿을 수 없는 목표를 막음 */
  function coinAim(S) { var up = S.chef ? 420 * Math.max(0, 48 - S.w) / 48 : Math.max(300, (S.lastNet || 0) * 0.8); return Math.max(50, Math.round(((S.coin || 0) + up) / 50) * 50); }
  function setEnd(S, k) { if (S.endKind) return; S.endKind = k; S.endY = yearOf(S); S.endNow = 1; }
  function leanRate(S, k) { var N = (S.leanN || {})[k] || 0; return N >= 4 ? ((S.lean || {})[k] || 0) / N : 0; }
  H.start = function (S) {
    S.nameAt = {}; S.mIn = 0; S.staffK = 'none'; S.holdW = 0; S.holdN = 0; S.weeksOpen = 0; S.gv = 2; // v32 gv: 새 목표
    bind(S);
  };
  function volFlags(S) {
    ['v_low', 'v_high', 'v_over', 'st1', 'st2', 'closedW'].forEach(function (f) { delete S.flags[f]; });
    if (S.chef) return;
    var w = weekShop(S), base = kindRow(S).base * (PAY.spotMul[S.st.spot] || 1);
    if (w.over > 0) S.flags.v_over = true; else if (w.want > base * 1.15) S.flags.v_high = true; else if (w.want < base * 0.6) S.flags.v_low = true;
    var s = staffN(S); if (s >= 1.5) S.flags.st2 = true; else if (s > 0) S.flags.st1 = true;
  }
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^ph\d$/.test(f)) delete S.flags[f]; });
    var ph = phaseOf(S); S.flags['ph' + ph] = true;
    Object.keys(S.fUntil || {}).forEach(function (f) { if (yearOf(S) > S.fUntil[f]) { delete S.flags[f]; delete S.fUntil[f]; } });
    setPath(S, S.path);
    if (S.flags.franOut && S.path === 'fran' && yearOf(S) >= 15) { setPath(S, 'keep'); S.franLeft = 1; }
    if (S.flags.reopenNow && S.chef) { setChef(S, 0); delete S.flags.reopenNow; S.reopened = 1; S.res.star = 50; S.res.reach = 40; S.weeksOpen = 0; }
    S.nameAt[S.si] = stName(S.si);
    S.yr.in = 0; S.yr.out = 0; S.yr.minCoin = S.coin; if (S.gv && yearOf(S) >= 4) S.yr.cg = coinAim(S);
    volFlags(S);
    if (S.si > 0) S.openLines.push.apply(S.openLines, (S.chef ? [] : [[T.star, Math.round(S.res.star) + '']]).concat([[T.bank, K.won(Math.round(S.coin), T.bankUnit)]]));
    if (S.si > FORK_SI && !S.path) A.queue({ kind: 'cross' });
  };
  H.tut = function (S, t, A) { if (S.tut >= D.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good'); };
  H.task = function (S, t, mode, A) { bind(S); S.yr.tk = S.yr.tk || {}; S.yr.tk[t.k] = (S.yr.tk[t.k] || 0) + 1; };
  H.afterFx = function (S) {
    if (!S.res) return;
    sync(S);
    if (S.yr && S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin;
  };
  H.week = function (S, A) {
    bind(S);
    S.lowUsed = S.lowUsed || []; S.queue.forEach(function (q) { if (q.kind === 'low' && !q.t) { q.t = lowText(D.LOW.filter(function (l) { return l.res === q.id; })[0], S); S.lowUsed.push(q.t); } });
    if (!S.sick && !S.chef) {
      var rd = B.reachDecay * (S.flags.adPer ? 0.5 : S.flags.adFix ? 0.7 : 1) * (S.path === 'fran' ? 0.6 : 1);
      S.res.reach = clamp(S.res.reach - rd / 4, 0, 100);
      var cd = B.cleanDecay * (S.path === 'brand' ? 1.4 : 1) * (S.st.spot === 'shared' ? 0.8 : 1) * (S.flags.v_over ? 1.3 : 1);
      S.res.clean = clamp(S.res.clean - cd, 0, 100);
    }
    volFlags(S);
    if (S.sick) S.flags.closedW = true;
    var te = S.fired.tutEndW; if (S.si === 0 && te !== undefined && !S.sick && (S.w === te + 1 || S.w === te + 3) && S.tasks.length < 3) A.spawn(S.w === te + 1 ? 'lunch' : 'dinner');
    S.selfLean = leanRate(S, 'self') >= 0.42;
    S.passOk = S.staffK === 'regular' || !!(S.flags.saebomLearn || S.flags.saebomStore || S.flags.saebomJin) || leanRate(S, 'people') >= 0.4;
    S.closeOk = S.selfLean || (S.minusYears || 0) >= 3 || (S.collapses || 0) >= 2 || (S.cnt.closes || 0) >= 1;
    // 「버틸까」
    if (S.coin < B.hold.below) S.holdW = (S.holdW || 0) + 1; else S.holdW = 0;
    var free = !S.queue.length && !S.sick && !A.tutOn();
    if (free && !S.path && S.si === FORK_SI && S.w > P.CROSS.week) { A.queue({ kind: 'cross' }); free = false; }
    if (free && S.chef) { // v33: 남의 주방 창을 차례대로
      var nx = CHEF_SEQ.filter(function (d) { return !S.fired['d:' + d.id]; })[0], cw = S.chefW || 0;
      if (nx && cw >= nx.after) {
        if (!nx.need || (S.coin || 0) >= nx.need.coin) { S.fired['d:' + nx.id] = 1; A.queue({ kind: 'dilemma', id: nx.id }); free = false; }
        else if (cw >= nx.after + 60) S.fired['d:' + nx.id] = 1;
      }
    }
    if (free && !S.chef && !S.endKind && !S.fired.chefOffer && S.gv && B.chefOffer.years.indexOf(yearOf(S)) >= 0 && S.w >= B.chefOffer.week && offerOk(S)) {
      S.fired.chefOffer = 1; A.queue({ kind: 'custom', id: 'chefOffer' }); free = false;
    }
    if (free && S.si >= HOLD_SI && S.holdW >= B.hold.weeks && (S.holdN || 0) < B.hold.max && !S.endKind) {
      A.queue({ kind: 'custom', id: 'hold', data: { i: S.holdN || 0 } }); S.holdN = (S.holdN || 0) + 1; S.holdW = 0;
    }
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    if (c.staff) {
      if (c.staff === 'more') S.flags.handMore = true;
      else if (c.staff === 'none') { S.staffK = 'none'; }
      else if (c.staff === 'regular' || S.staffK !== 'regular') S.staffK = c.staff;
      volFlags(S);
    }
    if (c.end) setEnd(S, c.end);
    if (c.flag && D.TIMED[c.flag] !== undefined) { S.fUntil = S.fUntil || {}; S.fUntil[c.flag] = yearOf(S) + D.TIMED[c.flag]; }
  };
  H.cross = function (S, p) {
    setPath(S, p.id); S.pathPicked = 1;
    if (p.id === 'second') S.coin = r1(S.coin - 500);
    if (p.id === 'brand') S.coin = r1(S.coin - 60);
    if (p.id === 'fran') { S.coin = r1(S.coin - 300); S.res.reach = clamp(S.res.reach + 20, 0, 100); }
  };
  H.yearClose = function (S, A) {
    if (S.yr.minus || (S.yr.minCoin !== undefined && S.yr.minCoin < 0)) S.minusYears = (S.minusYears || 0) + 1;
    S.lastNet = r1((S.yr.in || 0) - (S.yr.out || 0));
    S.yr.orders = yrN(S, 'orders');
    if (ENV.OWLOG) (S.ylog = S.ylog || []).push([yearOf(S), Math.round(S.coin), Math.round(S.yr.in || 0), Math.round(S.yr.out || 0), Math.round(S.lastN || 0), r2(S.lastPer || 0), Math.round(S.lastCap || 0), Math.round(S.res.star), Math.round(S.res.reach), Math.round(S.res.clean), S.staffK, S.path || '-'].join(' '));
    if (S.si >= STAGES.length - 1 && !S.endKind) S.endKind = endKindOf(S);
  };
  H.skip = function (S, n, info, lines, habit) {
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    var care = habit && habit.care !== undefined ? habit.care : 0.5;
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + care * 0.9));
    var add = Math.round((S.yr.orders || yrN(S, 'orders') || 0) * n * 0.9); S.cnt.orders = (S.cnt.orders || 0) + add;
    var net = Math.round((S.lastNet || 0) * n * 0.7); S.coin = r1(S.coin + net);
    lines.push([T.orders, '+' + add + T.orderUnit], [T.bank, (net >= 0 ? '+' : '') + K.won(net, T.bankUnit)]);
  };

  /* ---------- 한 해 정리 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) { var y = yearOf(S); return !(x.y && (y < x.y[0] || y > x.y[1])); }
  Object.keys(D.LETTERS).forEach(function (grp) {
    var g = D.LETTERS[grp];
    ['high', 'mid', 'low'].forEach(function (band) {
      (g[band] || []).forEach(function (x) {
        LET.push({ text: x.t, ok: function (S) { var v = S.res[grp], b = v >= 65 ? 'high' : v >= 40 ? 'mid' : 'low'; return !S.chef && b === band && letOk(x, S); } });
      });
    });
  });
  Object.keys(D.LETTER_TAGS || {}).forEach(function (tag) {
    (D.LETTER_TAGS[tag] || []).forEach(function (x) {
      LET.push({ text: x.t, ok: function (S) {
        if (S.chef || !letOk(x, S)) return false;
        if (tag === 'tired') return tired(S);
        if (tag === 'minus') return S.yr.minCoin !== undefined && S.yr.minCoin < 0;
        return true;
      } });
    });
  });
  D.CHEF.letters.forEach(function (x) { LET.push({ text: x.t, ok: function (S) { return !!S.chef && letOk(x, S); } }); });
  D.CHEF.tired.forEach(function (x) { LET.push({ text: x.t, ok: function (S) { return !!S.chef && letOk(x, S) && tired(S); } }); });
  H.letter = function (S, A) { bind(S); return { head: T.letter, text: fillMenu(K.letter(S, A, LET), S) }; };
  H.yearRows = function (S) {
    var on = (S.yr.rest === true ? 0 : yrN(S, 'orders')) + T.orderUnit;
    if (S.chef) return [[D.CHEF.yearOrders, on], [D.CHEF.yearIn, K.won(Math.round(S.yr.in || 0), T.bankUnit)], [T.yearOut, K.won(Math.round(S.yr.out || 0), T.bankUnit)], [T.yearBank, K.won(Math.round(S.coin), T.bankUnit)]];
    return [[T.yearOrders, on], [T.yearStar, Math.round(S.res.star) + ''],
      [T.yearIn, K.won(Math.round(S.yr.in || 0), T.bankUnit)], [T.yearOut, K.won(Math.round(S.yr.out || 0), T.bankUnit)], [T.yearBank, K.won(Math.round(S.coin), T.bankUnit)]];
  };
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var o = S.si >= OPEN_FROM && !S.chef ? find(D.OPENS, S.assign.open) : null;
    return [postFor(S, S.si), o && o.name].filter(Boolean).join(' · ');
  };
  function endKindOf(S) {
    if (S.endKind) return S.endKind;
    if (S.chef) return 'chef';
    if (S.reopened) return 'reopen';
    if (S.path === 'second') return 'two';
    if (S.path === 'brand') return 'brand';
    if (S.path === 'fran') return 'fran';
    return 'keep';
  }
  H.pathShown = function (S) { return S.chef ? 'chef' : null; }; // v32: 남의 주방은 숨은 길로 보임(엔진 C.pathOf)
  H.title = function (S) { var k = endKindOf(S); return fillMenu(D.TITLES[k] || '', S); };
  H.endInfo = function (S) {
    var k = endKindOf(S), o = { y: S.endY || yearOf(S), c: S.chefY || 3 }, L = [];
    var cl = Math.round(S.cnt.closes || 0); if (cl) L.push(fill(END.closeN, { n: cl }));
    L.push(fill(S.chefY ? D.CHEF.orders : END.orders, { n: Math.round(S.cnt.orders || 0) }));
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(fill(END.restN, { n: S.rests.length }));
    var pe = (S.pathPicked || (S.path && !S.chefY)) && { keep: END.pathKeep, second: END.pathSecond, brand: END.pathBrand, fran: END.pathFran }[S.path];
    var main = fill(fillMenu(END[k] || '', S), o) + (k === 'chef' && S.flags.chefHead ? D.CHEF.endHead : '');
    return { head: T.endHead, text: (main + (pe && (k === 'pass' || k === 'close' || k === 'reopen') ? ' ' + pe : '')).trim(), lines: L.slice(0, 3),
      rows: [[T.orders, Math.round(S.cnt.orders || 0) + T.orderUnit], [T.star, Math.round(S.res.star) + ''], [T.bank, K.won(Math.round(S.coin), T.bankUnit)], [T.minusYears, (S.minusYears || 0) + '번'],
        [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function (S) { return S && S.chef ? ['hp', 'skill', 'bond'] : ['hp', 'star', 'reach', 'clean']; };
  H.growth = function (S) {
    bind(S);
    var rows = [[T.skill, lv(S) + T.stage], [T.star, Math.round(S.res.star) + ''], [T.reach, Math.round(S.res.reach) + ''], [T.clean, Math.round(S.res.clean) + ''], [T.bond, Math.round(S.res.bond) + '']];
    if (!S.chef) {
      var w = weekShop(S);
      rows.push([T.perOrder, Math.round(w.per * 10000 / 100) * 100 + T.perOrderUnit], [T.weekOrders, Math.round(S.lastN || 0) + T.orderUnit], [T.kitchenCap, Math.round(w.cap) + T.orderUnit],
        [T.feeNow, (feeRate(S, w.n) * 100).toFixed(1).replace(/\.0$/, '') + '%']);
    }
    rows.push([T.outNow, K.won(Math.round(fixed(S)), T.bankUnit)], [T.orders, Math.round(S.cnt.orders || 0) + T.orderUnit]);
    if ((S.cnt.closes || 0) > 0) rows.push([T.closes, Math.round(S.cnt.closes) + '번']);
    rows.push([T.minusYears, (S.minusYears || 0) + '번']);
    return rows;
  };
  H.shopNote = function (S) { return S.chef ? fill(D.CHEF.shopNote, { f: Math.round(fixed(S)), w: Math.round(PAY.chefWeek * P.CAL.wpm) }) : fill(T.shopNote, { f: Math.round(fixed(S)), n: Math.round(S.lastN || 0) }); };
  H.dayOk = function (S) { return !S.chef; }; // v33: 행사 날(위생교육·축제·설명회)은 내 가게가 있을 때만
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, y = yearOf(S), fl = S.flags || {};
    sc.stage = S.si; sc.year = y; sc.level = S.res ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    sc.room = S.chef ? 'chef' : { second: 'two', brand: 'brand', fran: 'fran' }[S.path] || 'kitchen';
    var st = S.st || DEF_ST;
    sc.home = st.fund === 'family' ? 'fam' : 'one'; sc.better = y >= 8 && (S.coin || 0) >= 1500 ? 1 : 0;
    sc.kind = kindOf(S); sc.spot = st.spot || 'alley'; sc.apps = fl.twoApps ? 2 : 1;
    sc.orders = Math.min(6, (S.tasks || []).filter(function (t) { return ['lunch', 'dinner', 'prep'].indexOf(t.k) >= 0; }).length);
    sc.wait = Math.min(3, (S.tasks || []).filter(function (t) { return t.k === 'pickup'; }).length + (fl.v_over ? 1 : 0));
    sc.star = S.res ? Math.round(S.res.star) : 50; sc.reach = S.res ? Math.round(S.res.reach) : 40; sc.clean = S.res ? Math.round(S.res.clean) : 60;
    sc.busy = fl.v_over ? 1 : 0;
    sc.staff = S.res ? Math.min(2, Math.round(staffN(S) >= 1.5 ? 2 : staffN(S) > 0 ? 1 : 0)) : 0;
    sc.keep = S.path === 'keep' ? 1 : 0; sc.ownRider = fl.ownRider ? 1 : 0; sc.closed = S.sick ? 1 : 0;
    D.SCENE.forEach(function (o) {
      var wh = o.when; if (!wh) return;
      if ((wh.orders && (cn.orders || 0) >= wh.orders) || (wh.flag && fl[wh.flag])) sc[o.id] = 1;
    });
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.OW_GOALS || 'null'); } catch (e) { return null; } })() || {};
  function gOf(id, S) { var g = D.GOALS[id]; if (g.kind === 'path') { var p = S && S.chef ? 'chef' : S && S.path && g[S.path] ? S.path : 'keep'; g = g[p]; } var t = GOAL_FIX[id + (D.GOALS[id].kind === 'path' ? '_' + (S && S.chef ? 'chef' : (S && S.path) || 'keep') : '')]; if (t !== undefined && t !== g.target) g = Object.assign({}, g, { text: g.text.replace(String(g.target), String(t)), target: t }); return g; }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'coinEnd') return S.coin || 0;
    if (g.kind === 'lv') return lv(S);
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
  var G2D = (function () { try { return JSON.parse(ENV.OW_GOALS2 || 'null'); } catch (e) { return null; } })() || D.GOALS2 || {}, G2 = {}, G2C = {};
  function g2(g) { return { text: g.text, target: g.target, atEnd: g.kind === 'coinEnd', key: g.kind === 'coinEnd' ? 'coin' : g.kind === 'res' ? g.id : null, cur: function (S) { bind(S); return gCur(g, S); } }; }
  Object.keys(G2D).forEach(function (id) { G2[id] = g2(G2D[id]); });
  Object.keys(D.GOALS2_CHEF || {}).forEach(function (id) { G2C[id] = g2(D.GOALS2_CHEF[id]); });
  P.goalFor = function (S, id) {
    var g = (S && S.gv && ((S.chef && G2C[id]) || G2[id])) || P.GOALS[id] || null, n = S && S.gv && S.yr && S.yr.cg;
    return g && n && g.key === 'coin' ? { text: '해 끝 통장 ' + K.won(n, T.bankUnit), target: n, atEnd: true, key: 'coin', cur: g.cur } : g;
  };
  H.goalWhy = function (S, info) { return K.goalWhy(S, info, { star: [T.star, ''], reach: [T.reach, ''], clean: [T.clean, ''], bond: [T.bond, ''], skill: [T.skill, ''], coin: [T.bank, T.bankUnit] }); };
  P.SCORE = { label: T.orders, get: function (S) { return Math.round(S.cnt.orders || 0); } }; // v32 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { lunch: ['tablet', 'wok', 'pack'], dinner: ['tablet', 'wok', 'pack'], pickup: 'pickup', review: 'desk', prep: 'fridge', wash: 'sink', books: 'desk', menu: 'tablet', staff: 'desk',
    permit: 'desk', edu: 'desk', health: 'desk', tablet: 'tablet', menuPic: 'tablet', pack: 'pack', fridge: 'fridge', first: 'pickup' };
  P.endKind = endKindOf;
  P.phaseOf = phaseOf;
  P.weekShop = weekShop;

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.OWNER_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO) {
    MO = Object.assign({}, MO);
    if (MO.PEOPLE) MO.PEOPLE = MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); });
    if (MO.DAYS) MO.DAYS = MO.DAYS.map(function (d) {
      var x = Object.assign({}, d);
      x.steps = d.steps.map(function (sp) {
        var y = Object.assign({}, sp), base = sp.text, tx = sp.texts; delete y.texts; delete y.text;
        Object.defineProperty(y, 'text', { enumerable: true, get: function () { var S = cur, id = S ? ST0[S.si].id : ''; return fillMenu((tx && S && (tx[id + '_' + (S.chef ? 'chef' : S.path || '')] || tx[id])) || base, S); } });
        return live(y);
      });
      return x;
    });
    ['ARCS', 'WEEKEND', 'SHOP'].forEach(function (k) { if (MO[k]) live(MO[k]); });
    if (MO.ARCS) MO.ARCS.forEach(function (a) { a.cond = noChef(a.cond); }); // 사본을 만들면 {menu} 읽기(getter)가 불러온 때 값으로 굳는다
    if (MO.WEEKEND) (function (WK) {
      var C2 = D.CHEF, work = WK.opts.map(function (o) { return o.id !== 'open' ? o : Object.assign({}, o, { name: C2.weekendWork.name, lines: C2.weekendWork.lines }); }), base = WK.opts, head = WK.head;
      MO.WEEKEND = Object.assign({}, WK);
      Object.defineProperty(MO.WEEKEND, 'head', { enumerable: true, get: function () { return cur && cur.chef ? C2.weekendHead : head; } });
      Object.defineProperty(MO.WEEKEND, 'opts', { enumerable: true, get: function () { return cur && cur.chef ? work : base; } });
    })(MO.WEEKEND);
    if (MO.WALLET) (function (W) { var note = W.note; MO.WALLET = Object.assign({}, W); Object.defineProperty(MO.WALLET, 'note', { enumerable: true, get: function () { return cur && cur.chef ? D.CHEF.wallet : note; } }); })(MO.WALLET);
  }
  P.MORE = MO;

  /* ---------- 판마다 달라지는 것(엔진 VARY·START_AXES·SITS) ---------- */
  P.VARY = { rate: 0.8, rate0: 0.85, days: 1, jitter: 2, dlgK: 1.1, keep: KEEP };
  P.T.startHead = T.startHead;
  P.START_AXES = D.STARTS.map(function (ax) {
    return { id: ax.id, name: ax.name, opts: ax.opts.map(function (o) {
      var fx = Object.assign({}, o.fx || {}); fx.coin = (fx.coin || 0) + (o.coin || 0);
      return { id: o.id, name: o.name, text: o.text, fx: fx, mod: o.mod || {} };
    }) };
  });
  P.SITS = [
    Object.assign({ cond: function (S) { return !!S.chef; } }, D.CHEF.sit),
    { id: 'cost', name: '재료값이 오른 해', text: '주재료와 식용유 값이 올랐습니다. 통장이 줄어든 채 시작하고 남는 돈이 걸린 선택의 손익이 커집니다.', start: { coin: -40 }, dlg: { coin: 1.2 } },
    { id: 'newApt', name: '새 단지가 들어선 해', text: '솔빛동에 새 아파트 단지가 입주했습니다. 주문과 리뷰가 늘어납니다.', mod: { rate: { lunch: 1.15, dinner: 1.15, review: 1.2 } } },
    { id: 'promo', name: '앱 할인 행사가 많은 해', text: '두 앱이 할인 행사를 자주 엽니다. 노출이 더 잘 오르고 라이더 인계가 늘어납니다.', mod: { rate: { pickup: 1.2 }, gainMul: { reach: 1.15 } } },
    { id: 'inspect', name: '위생 점검이 잦은 해', text: '구청이 배달 음식점 위생 점검을 늘렸습니다. 청소 일이 늘고 위생이 걸린 선택의 손익이 커집니다.', mod: { rate: { wash: 1.3 } }, dlg: { clean: 1.25 } },
    { id: 'rival', name: '같은 업종이 늘어난 해', text: '근처에 같은 업종 가게가 몇 곳 새로 열었습니다. 메뉴 일이 늘고 평점이 걸린 선택의 손익이 커집니다.', mod: { rate: { menu: 1.3 } }, dlg: { star: 1.2 } },
    { id: 'people', name: '일손 구하기 어려운 해', text: '알바 구하기가 어려워졌습니다. 근무표 일이 늘고 사람 사이를 쌓을 일이 많습니다.', mod: { rate: { staff: 1.4 }, gainMul: { bond: 1.1 } } }
  ];
  P.SITS.forEach(function (x) { if (!x.cond && x.id !== 'cost' && x.id !== 'people') x.cond = noChef(); }); // 재료값·일손은 남의 주방에서도 맞는 사정
  root.OWNER_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
