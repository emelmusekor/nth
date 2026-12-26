/* 첫 영상 묶음: youtuber/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·more.js 에만 있다.
   이 모드만의 것
   - 시작할 때 주 분야 하나(S.field)를 고른다. 분야가 할 일 제목·체력·제작비·조회·수입을 바꾼다(깃발 f_분야 로 mod).
   - 촬영·기획·편집을 제대로 하면 다음 영상 진척(S.prog)이 오르고, 분야의 need 를 넘으면 영상이 올라간다. 영상을 올려야만 조회·구독자·시청 시간이 는다.
     지난 영상 조회는 최근 10주 안에 올린 영상이 있을 때만 붙는다.
   - 구독자 1,000명과 최근 48주 시청 4,000시간을 채우면 수익 창출을 신청하고, 4주 뒤 승인(재사용 콘텐츠가 있으면 거절 딜레마).
   - 2년차부터 해마다 두 번 다른 분야 창(custom hop): 잡탕(직접 올림)·합방·준비. 잡탕이 안 나오면 실패 창(custom flop).
   - 통장(S.coin)이 핵심 자원: 달마다 월급 + 채널 수입 − 생활비, 영상마다 제작비. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.YOUTUBER_DATA || (isNode && require('./data.js'));
  var ENV = (isNode && process.env) || {};
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T, {
    goalGood: '제대로 마친 일 {n}건',
    keepTrust: '시청자가 채널을 믿는 정도', keepChara: '분야가 바뀌어도 알아보는 진행자의 색',
    shopNote: '달마다 생활비 {f}만 원 · 지난달 채널 수입 {s}만 원',
    minusYears: '통장이 바닥난 해', yearVideos: '올해 올린 영상', yearSubs: '올해 늘어난 구독자',
    backJob: '본업은 {y}년차에 그만두었다가 다시 다녔습니다.'
  });
  var B = Object.assign({}, D.BAL), ST = D.STAGES, PAY = D.PAY, FD = D.FIELDS, FO = D.FIELD_ORDER, HOP = D.HOP, END = D.END;
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function J(w, j) { return K.josa(w, j).slice(String(w).length); }
  /* {title}{을} 처럼 붙은 조사, 「{title}」{을} 처럼 닫는 괄호를 사이에 둔 조사를 모두 값에 맞춘다 */
  function fill(t, o) { return String(t).replace(/\{(\w+)\}([」』"')\]]*)\{([^{}\s]{1,2})\}/g, function (m, k, q, j) { return o[k] === undefined ? m : o[k] + q + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function num(n) { n = Math.round(n); return n >= 10000 ? (Math.round(n / 1000) / 10 + '만').replace('.0만', '만') : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function numFull(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------- 지금 분야: 처음 화면·할 일 제목·안내 글이 읽는다 ---------- */
  var cur = null;
  var curS = null;
  function bind(S) { if (S && S.field) cur = S.field; if (S && S.res) curS = S; return S; }
  function fid(S) { return (S && S.field) || cur || 'travel'; }
  function fld(S) { return FD[fid(S)]; }

  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k])), base = t.titles; delete t.titles;
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { var f = cur && FD[cur]; return (f && f.titles[k]) || base; } });
    TASKS[k] = t;
  });
  var TUT = D.TUTORIAL.map(function (t) {
    var x = Object.assign({}, t), w0 = t.what;
    Object.defineProperty(x, 'what', { enumerable: true, get: function () { var f = FD[cur || 'travel']; return (f.tut && f.tut[t.id]) || w0; } });
    return x;
  });

  var cards = D.CARDS.map(function (c) { var x = Object.assign({}, c); x.fromStage = K.fromYear(ST, c.from || 1); return x; });
  var NEED_NOW = { subs: function (S) { return numFull(S.res.subs) + '명'; }, coin: function (S) { return K.won(Math.round(S.coin || 0), T.bankUnit); } };
  var NEED_OK = { subs: function (S, v) { return S.res.subs >= v; }, coin: function (S, v) { return (S.coin || 0) >= v; } };
  function need(n) {
    if (!n) return null;
    var keys = Object.keys(n).filter(function (k) { return NEED_OK[k]; });
    return { text: n.text, now: function (S) { return keys.map(function (k) { return NEED_NOW[k](S); }).join(' · '); }, ok: function (S) { return keys.every(function (k) { return NEED_OK[k](S, n[k]); }); } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p), m = p.mod || {}, mod = { rate: {}, gainMul: {}, cost: {} };
    if (m.skillRate) mod.gainMul.skill = m.skillRate;
    if (m.charaRate) mod.gainMul.chara = m.charaRate;
    if (m.paper) mod.rate.paper = m.paper;
    if (m.editCost) mod.cost.edit = m.editCost;
    x.mod = mod; x.viewMul = m.viewMul || 1; x.adMul = m.adMul || 1; x.sponMul = m.sponMul || 1; x.needMul = m.needMul || 1; x.fixedAdd = m.fixedAdd || 0;
    if (m.onPick) x.onPick = m.onPick;
    x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain;
    x.need = need(p.need);
    x.events = K.timed(ST, p.events).map(function (e) { e.title = e.title || p.name; return e; });
    return x;
  });
  function optMod(o) { return { rate: o.mod || {}, gain: o.gainMod || {}, cost: o.cost || {}, regen: o.regen || 0 }; }
  function opts(list) { return list.map(function (o) { var x = Object.assign({}, o); x.mod = optMod(o); return x; }); }
  var FLAGS = Object.assign({}, D.FLAGS, { shortsFirst: { rate: { shorts: 1.6 } }, longFirst: { gain: { skill: 0.05 } }, honest: { gain: { trust: 0.03 } }, sweet: { gain: { trust: -0.03 } } });
  FO.forEach(function (id) { FLAGS['f_' + id] = { cost: FD[id].mod.cost || {}, rate: FD[id].mod.rate || {} }; });
  /* 해마다 정해진 주가 없는 딜레마(year 99)는 조건이 되면 pack 이 부른다 */
  var DLG = K.timed(ST, D.DILEMMAS).concat(D.DILEMMAS.filter(function (d) { return d.year === 99; }).map(function (d) { var x = Object.assign({}, d); x.stage = 'never'; x.week = -1; delete x.year; return x; }));
  DLG.forEach(function (d) { if (d.cond === undefined) delete d.cond; });

  var P = {
    id: 'youtuber', save: 'jobtycoon.youtuber', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: D.SEASON.vac, sems: [{ at: 0 }, { at: 24 }] },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'trust', name: T.trust, icon: 'heart', max: 100, start: 50, carry: { base: B.trustBase, k: 1 - B.trustCarry } },
      { id: 'chara', name: T.chara, icon: 'kid', max: 100, start: 30, carry: { base: B.charaBase, k: 1 - B.charaCarry } },
      { id: 'net', name: T.net, icon: 'team', max: 100, start: 8 },
      { id: 'subs', name: T.subs, icon: 'star', max: 1e8, start: 0, fmt: function (v) { return num(v); } }
    ],
    CNT: [{ id: 'videos', name: T.videos, icon: 'focus', start: 0, unit: '편' }, { id: 'subs2', name: T.subs2, icon: 'star', start: 0, unit: '명' }],
    STAGES: ST.map(function (st) { // 수익 창출을 일찍 받은 판은 3년차 이름·글이 다름(on)
      var x = Object.assign({}, st); if (!st.on) return x;
      ['name', 'goal'].forEach(function (k) { Object.defineProperty(x, k, { enumerable: true, get: function () { return curS && curS.ypp && (!curS.yppY || curS.yppY < st.year) ? st.on[k] : st[k]; } }); });
      return x;
    }),
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      regen: B.regen, vacRegen: B.vacRegen, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress * 1.2, rates: (function () { var r = {}; Object.keys(B.rates).forEach(function (k) { r[k] = B.rates[k] * 0.8; }); return r; })(), monthBusy: B.monthBusy,
      overlapFrom: 4, overlapRate: 0.15,
      sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, sickCoin: D.COLLAPSE.sickCoin, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 1.4,
      rateMul: 0.45, rateCap: 0.3, pileAt: 2, termGain: 1, overStress: 0, overSteps: [3, 7, 14, 25], autoWait: 1, autoGood: 70, autoCards: 1, autoGoalW: 1.5, drift: { ids: ['trust'], to: 60, rate: 0.03 },
      missMul: 1.35, cardMul: 1.05, slots: 3, tutFx: { hp: -3, skill: 2 },
      low: [{ res: 'trust', below: B.lowTrustAt, task: 'reply', add: B.lowRate }]
    },
    TASKS: TASKS,
    TUTORIAL: TUT,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'job', label: T.jobLabel, opts: opts(D.JOBS), first: D.ASSIGN_META.job.first, fromStage: K.fromYear(ST, D.ASSIGN_META.job.from), now: T.jobNow },
      { id: 'style', label: T.styleLabel, opts: opts(D.STYLES), first: D.ASSIGN_META.style.first, fromStage: K.fromYear(ST, D.ASSIGN_META.style.from), now: T.styleNow }
    ] },
    FLAGS: FLAGS,
    WARN_EVENTS: K.warn(D.WARN_EVENTS, ['job', 'style']),
    DILEMMAS: DLG,
    EVENTS: K.timed(ST, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST, D.FORK.year), week: 4, head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: D.LOW,
    coinMain: true,
    hooks: {}
  };

  /* ---------- 작은 셈 ---------- */
  function absW(S) { return S.si * 48 + S.w; }
  function stageKey(tab, S) { var id = ST[S.si].id; if (tab[id] !== undefined) return tab[id]; var best = null; ST.forEach(function (st, i) { if (i <= S.si && tab[st.id] !== undefined) best = tab[st.id]; }); return best || 0; }
  function curPath(S) { return S.path && find(paths, S.path); }
  function jobOf(S) { return find(D.JOBS, (S.assign || {}).job) || D.JOBS[0]; }
  function styleOf(S) { return S.si >= K.fromYear(ST, D.ASSIGN_META.style.from) ? find(D.STYLES, (S.assign || {}).style) || D.STYLES[0] : null; }
  function viewMul(S) { var p = curPath(S), st = styleOf(S); return jobOf(S).viewMul * (st ? st.viewMul : 1) * (p ? p.viewMul : 1) || 1; }
  function needNow(S) { var p = curPath(S); return r1(fld(S).need * (p ? p.needMul : 1)); }
  function salary(S) { return r1(stageKey(PAY.salary, S) * jobOf(S).salMul); }
  function fixed(S) { var p = curPath(S); return r1(stageKey(PAY.fixed, S) + (p ? p.fixedAdd : 0) - (jobOf(S).fixedCut || 0)); }
  function hours12(S) { var now = absW(S); S.hw = (S.hw || []).filter(function (x) { return now - x[0] < 48; }); return S.hw.reduce(function (a, x) { return a + x[1]; }, 0); }
  function addHours(S, h) { h *= (B.hoursMul || 1); S.hw = S.hw || []; var now = absW(S), last = S.hw[S.hw.length - 1]; if (last && last[0] === now) last[1] += h; else S.hw.push([now, h]); }
  function strikeOn(S) { return S.strikeTo && absW(S) < S.strikeTo; }
  function trustK(S) { return 0.55 + S.res.trust / 100 * 0.9; }
  function sponsored(S) { return S.res.subs >= B.sponsorFrom && S.res.trust >= 50; }
  function cost(S) { var F = fld(S), c = F.cost; if (F.inc.kind === 'sponsorTrip' && sponsored(S)) c *= 0.5; return r1(c); }
  function lastUpOk(S) { return S.lastUp !== undefined && absW(S) - S.lastUp <= 10; }
  function rnd(A) { return A.rnd(); }

  /* 한 편 조회: 분야 기준 × 제작력 단계 × 신뢰 × 구독자 × 썸네일 × 본업·운영·길 × 흐림 × 운 */
  function growK(S) { return 1 + Math.pow(Math.max(0, S.res.subs), B.views.pow) / B.views.subsK; } // 구독자가 많을수록 새 영상이 더 보인다
  function views(S, F, A, base) {
    var m = (base || F.base) * (1 + (lv(S) - 1) * B.views.lv) * trustK(S) * growK(S);
    if (S.thumbAt !== undefined && absW(S) - S.thumbAt <= B.views.thumbWeeks) m *= B.views.thumb;
    if (S.flags.bigPortion) m *= 1.2;
    if (S.flags.bait) m *= 1.1;
    m *= viewMul(S) * (1 - Math.min(0.5, (S.mix || 0) / 200));
    m *= 0.8 + rnd(A) * 0.4;
    S.hit = 0;
    if (rnd(A) < B.views.hit + (lv(S) - 1) * 0.01) { S.hit = 1; m *= B.views.hitMul[0] + rnd(A) * (B.views.hitMul[1] - B.views.hitMul[0]); } // 가끔 한 편이 크게 뜬다
    return Math.max(10, Math.round(m));
  }
  function upload(S, A) {
    var F = fld(S), v = views(S, F, A), s = Math.round(v * F.sub * trustK(S) * (B.subMul || 1)), c = cost(S);
    S.cnt.videos++; S.yv = (S.yv || 0) + 1; S.res.subs += s; S.lastUp = absW(S);
    addHours(S, v * F.watch / 60 * (S.hit ? (B.hitWatch || 1) : 1)); S.mv = (S.mv || 0) + v; // 크게 뜬 영상은 지나가다 본 사람이 많아 한 사람이 보는 시간이 짧다
    S.yr.subs = (S.yr.subs || 0) + s; S.yr.views = (S.yr.views || 0) + v;
    S.mix = Math.max(0, (S.mix || 0) - 1.5);
    S.thumbAt = undefined;
    if (c) A.fx({ coin: -c });
    var ttl = S.lastShoot && S.lastShoot !== S.lastVid ? S.lastShoot : A.pick(F.titles.shoot.filter(function (x) { return x !== S.lastVid; })); S.lastVid = ttl;
    A.news((S.hit ? T.hitLine + ' ' : '') + fill(T.upload, { title: ttl, v: numFull(v), s: '+' + numFull(s) }) + (c ? ' ' + fill(T.costLine, { c: c }) : ''), 'good');
    S.upPop = '+' + numFull(s);
  }
  function shortsDone(S, A, mode) {
    var F = fld(S), v = Math.round(F.base * 2.5 * (1 + (lv(S) - 1) * 0.2) * (1 + Math.sqrt(Math.max(0, S.res.subs)) / 40) * (0.5 + rnd(A)) * (mode === 'good' ? 1 : 0.5));
    var s = Math.round(v * F.sub * 0.12);
    S.res.subs += s; S.yr.subs = (S.yr.subs || 0) + s; S.mv = (S.mv || 0) + v * 0.08; // 쇼츠는 시청 시간에 들지 않고 광고 몫도 작다
    A.news(fill(T.shortsLine, { v: numFull(v), s: '+' + numFull(s) }), 'info');
  }

  /* ---------- 통장: 월급 + 채널 수입 − 생활비 ---------- */
  function channelInc(S, quiet) {
    var F = fld(S), p = curPath(S), inc = 0;
    if (S.ypp) {
      var own = F.own; if (F.inc.kind === 'music' && S.flags.ownSong) own = Math.min(1, own + 0.4);
      var ad = (S.mv || 0) / 1000 * F.rpm * own * (p ? p.adMul : 1); if (S.flags.bigPortion) ad *= 0.6;
      inc += ad;
    }
    var k = F.inc.kind, subs = Math.max(0, S.res.subs), tk = S.res.trust / 60;
    if (k === 'kit' && S.flags.kit) inc += subs / 1000 * 1.2 * tk;
    if (k === 'music' && S.flags.release) inc += 3 + subs / 1000 * 0.8;
    if (k === 'coach' && S.coachOn) inc += subs / 1000 * 1.5 * tk;
    if (S.cards.indexOf('live') >= 0 && !S.sick) inc += Math.pow(subs / 1000, 0.9) * (k === 'live' ? 1.6 : 0.5) * tk;
    S.mv = 0;
    return r1(Math.max(0, inc));
  }
  function payday(S, A, m, quiet) {
    var sal = salary(S), inc = channelInc(S, quiet), fx = fixed(S);
    if (S.unpaid > 0 && sal) { S.unpaid--; sal = r1(sal * 0.3); if (!quiet) A.news(T.unpaidLine, 'warn'); }
    A.fx({ coin: r1(sal + inc - fx) });
    S.yr.in = r1((S.yr.in || 0) + sal + inc); S.yr.out = r1((S.yr.out || 0) + fx); S.yr.inc = r1((S.yr.inc || 0) + inc);
    S.incSum = r1((S.incSum || 0) + inc); S.lastInc = inc;
    if (!quiet) {
      S.coinPops = [r1(sal + inc), -fx];
      if (sal + inc < fx) A.news(T.bankLowLine, 'warn');
      else A.news(fill(sal ? T.bankLine : T.bankLineNoSal, { m: m, sal: sal, inc: inc, fixed: fx }), 'info');
    }
  }
  P.fixedNow = fixed;

  /* ---------- 분야 고르기·다른 분야 창 ---------- */
  function setField(S, id) {
    S.field = id; cur = id; S.flags['f_' + id] = true; S.fam = S.fam || {};
    FO.forEach(function (x) { if (S.fam[x] === undefined) S.fam[x] = 0; });
  }
  function hopP(S, t) {
    var st = styleOf(S), adj = st ? HOP.styleAdj[st.id] : 0;
    var sc = S.res.chara * 0.45 + (S.fam[t] || 0) * 0.45 + (lv(S) - 1) * 4 + adj - 18;
    return Math.round(Math.max(0.08, Math.min(0.92, sc / 40)) * 100) / 100;
  }
  function collabP(S) { return Math.round(Math.max(0.1, Math.min(0.92, 0.12 + S.res.net / 100 * 0.7 + Math.min(S.res.subs, 20000) / 20000 * 0.3)) * 100) / 100; }
  function hopGain(S, t, k) { var TF = FD[t]; return Math.max(20, Math.round(TF.base * (1 + (lv(S) - 1) * B.views.lv) * growK(S) * 0.8 * TF.sub * (k || 1))); }
  function hopLoss(S) { return Math.round(Math.max(0, S.res.subs) * 0.012 + 10); }
  function hopCost(t, k) { return Math.max(1, Math.round(FD[t].cost * k)); }
  function isSub(S) { var st = styleOf(S); return !!(st && st.id === 'sub'); }
  function mixAdd(S, ok) { var st = styleOf(S), a = HOP.mixAdd[st ? st.id : 'focus']; if (S.res.chara >= 55) a *= 0.5; return r1(a * (ok ? 0.5 : 1)); }
  /* 그 분야를 지난번에 어떻게 했는지(S.hopLast[분야]): 'ok' 자리 잡음, 'no' 안 나옴, 'collab' 합방, 'prep' 공부만 */
  function hopState(S, t) {
    var last = (S.hopLast || {})[t];
    if (last === 'collab') return 'collab';
    if (S.res.subs >= 10000 && !last) return 'ask';
    return last || 'new';
  }
  function hopView(S, d) {
    var t = d.t, TF = FD[t], st = hopState(S, t), sub = isSub(S), g = hopGain(S, t), l = hopLoss(S);
    var pc = Math.min(0.92, collabP(S) + (HOP.collabBonus[st] || 0)), p = hopP(S, t);
    var o = { t: TF.name, partner: TF.partner, hook: d.hook, f: Math.round(S.fam[t] || 0), s: numFull(S.res.subs) };
    var txt = { new: HOP.text, prep: o.f >= 30 ? HOP.textPrep2 : HOP.textPrep, no: HOP.textNo, ok: HOP.textOk, collab: HOP.textCollab, ask: HOP.textAsk }[st] || HOP.text;
    var hn = (S.hopSeen || {})[t] || 0, arr = st === 'ok' ? HOP.textOkN : st === 'collab' ? HOP.textCollabN : null;
    if (arr && hn >= 2) txt = arr[(hn - 2) % arr.length];
    o.n = hn + 1;
    var okFx = sub ? { subs2: Math.round(g * 0.7) } : { subs: g, chara: 2 }, noFx = sub ? { subs2: 5 } : { subs: -l };
    return { title: fill(HOP.head, o), tag: '다른 분야', text: fill(txt, o), pc: pc, choices: [
      { label: sub ? HOP.jamSub : HOP.jam, fx: { hp: sub ? -5 : -3, coin: -hopCost(t, 0.8) }, out: [{ p: p, fx: okFx }, { p: Math.round((1 - p) * 100) / 100, fx: noFx }], note: fill(HOP.jamNote, { c: Math.round(S.res.chara), t: TF.name, f: o.f }) },
      { label: fill(st === 'collab' || st === 'ask' ? HOP.collabYes : HOP.collab, o), fx: { hp: -2, coin: -hopCost(t, 0.4) }, out: [{ p: pc, fx: { subs: Math.round(g * 1.6 + S.res.subs * 0.04), net: 4 } }, { p: Math.round((1 - pc) * 100) / 100, fx: { net: 1 } }], note: fill(HOP.collabNote, { n: Math.round(S.res.net), s: numFull(S.res.subs) }) },
      { label: fill(HOP.prep, o), fx: { hp: -2, skill: 1 }, note: fill(HOP.prepNote, o) }
    ] };
  }
  function roll(A, p) { return A.rnd() < p; }
  function hopChoose(S, d, a, A) {
    var v = hopView(S, d), c = v.choices[a || 0], t = d.t, TF = FD[t], o = { t: TF.name, partner: TF.partner }, res = [], lines = [];
    S.hopLast = S.hopLast || {}; S.hopUp = S.hopUp || {}; S.hopSeen = S.hopSeen || {}; S.hopSeen[t] = (S.hopSeen[t] || 0) + 1;
    A.fx(c.fx).forEach(function (x) { res.push(x); });
    if (a === 0 || a === undefined) {
      var title = fill((S.hopUp[t] || 0) > 0 ? HOP.flopTitle2 : HOP.flopTitle, o);
      S.cnt.videos++; S.yv = (S.yv || 0) + 1; S.hopUp[t] = (S.hopUp[t] || 0) + 1;
      if (roll(A, c.out[0].p)) {
        A.fx(c.out[0].fx).forEach(function (x) { res.push(x); });
        S.fam[t] = (S.fam[t] || 0) + 8; S.mix = (S.mix || 0) + mixAdd(S, true); S.hopOk = (S.hopOk || 0) + 1; S.hopLast[t] = 'ok';
        var vv = Math.round(hopGain(S, t) / TF.sub); addHours(S, vv * TF.watch / 60 * 0.6); S.mv = (S.mv || 0) + vv;
        lines.push(fill(HOP.okNews, { title: title, t: TF.name }));
      } else {
        A.fx(c.out[1].fx).forEach(function (x) { res.push(x); });
        var ma = mixAdd(S, false); S.fam[t] = (S.fam[t] || 0) + 6; S.mix = (S.mix || 0) + ma; S.hopNo = (S.hopNo || 0) + 1; S.hopLast[t] = 'no';
        A.queue({ kind: 'custom', id: 'flop', data: { t: t, title: title, n: isSub(S) ? 0 : hopLoss(S), mix: ma, k: S.hopNo } }, true);
      }
    } else if (a === 1) {
      if (roll(A, c.out[0].p)) {
        A.fx(c.out[0].fx).forEach(function (x) { res.push(x); });
        S.fam[t] = (S.fam[t] || 0) + 6; S.collabs = (S.collabs || 0) + 1; S.res.chara = Math.min(100, S.res.chara + 1); S.hopLast[t] = 'collab';
        if (!S.scandalAt && A.rnd() < (S.fam[t] >= 20 ? 0.15 : 0.25)) S.scandalAt = absW(S) + 10 + Math.floor(A.rnd() * 8);
        lines.push(fill(HOP.collabNews, o));
      } else { A.fx(c.out[1].fx).forEach(function (x) { res.push(x); }); if (S.hopLast[t] === 'collab') S.hopLast[t] = 'ok'; lines.push(fill(HOP.noNews, o)); }
    } else {
      S.fam[t] = (S.fam[t] || 0) + 12; if (!S.hopLast[t]) S.hopLast[t] = 'prep'; S.hopPr = (S.hopPr || 0) + 1; lines.push(fill(HOP.prepNews[(S.hopPr - 1) % HOP.prepNews.length], o));
    }
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  /* 안 나온 영상: 내리면 흐림이 줄고 신뢰가 조금 오르지만 회복할 길이 없다 / 두면 30%로 조금 돌아오지만 흐림이 남고 나머지는 신뢰가 깎인다 /
     다시 찍으면 체력·돈이 들고, 한 번 안 나온 분야라 성공률은 처음 셈의 retryK 배, 안 나오면 더 많이 빠지고 흐림이 쌓인다 */
  function flopView(S, d) {
    var TF = FD[d.t], o = { t: TF.name, title: d.title, n: numFull(d.n || 0), k: d.k || 1, f: Math.round(S.fam[d.t] || 0) }, p = Math.round(hopP(S, d.t) * HOP.retryK * 100) / 100, g = hopGain(S, d.t), sub = isSub(S);
    return { title: HOP.flopHead, tag: '다른 분야', text: fill((d.k || 1) >= 2 && HOP.flopTextN ? HOP.flopTextN : HOP.flopText, o), choices: [
      { label: HOP.flopDel, fx: { trust: 1 }, note: HOP.flopDelNote },
      { label: HOP.flopKeep, fx: {}, out: [{ p: 0.3, fx: sub ? { subs2: Math.round(g * 0.4) } : { subs: Math.round(g * 0.4) } }, { p: 0.7, fx: { trust: -1 } }], note: HOP.flopKeepNote },
      { label: HOP.flopRetry, fx: { hp: -6, coin: -hopCost(d.t, 1) }, out: [{ p: p, fx: sub ? { subs2: Math.round(g * 0.8) } : { subs: Math.round(g * 1.1), chara: 2 } }, { p: Math.round((1 - p) * 100) / 100, fx: sub ? { hp: -2 } : { subs: -Math.round(hopLoss(S) * 1.5) } }], note: fill(HOP.flopRetryNote, o) }
    ] };
  }
  function flopChoose(S, d, a, A) {
    var v = flopView(S, d), c = v.choices[a || 0], res = [], lines = [], TF = FD[d.t];
    S.hopLast = S.hopLast || {}; S.hopUp = S.hopUp || {};
    A.fx(c.fx).forEach(function (x) { res.push(x); });
    if (a === 0 || a === undefined) S.mix = Math.max(0, (S.mix || 0) - (d.mix || 0) / 2);
    else if (a === 1) { if (roll(A, 0.3)) A.fx(c.out[0].fx).forEach(function (x) { res.push(x); }); else A.fx(c.out[1].fx).forEach(function (x) { res.push(x); }); }
    else {
      S.cnt.videos++; S.yv = (S.yv || 0) + 1; S.fam[d.t] = (S.fam[d.t] || 0) + 6; S.hopUp[d.t] = (S.hopUp[d.t] || 0) + 1;
      if (roll(A, c.out[0].p)) { A.fx(c.out[0].fx).forEach(function (x) { res.push(x); }); S.mix = (S.mix || 0) + mixAdd(S, true); S.hopOk = (S.hopOk || 0) + 1; S.hopNo = Math.max(0, (S.hopNo || 0) - 1); S.hopLast[d.t] = 'ok'; lines.push(fill(HOP.retryOk, { t: TF.name })); }
      else { A.fx(c.out[1].fx).forEach(function (x) { res.push(x); }); S.mix = (S.mix || 0) + mixAdd(S, false); lines.push(fill(HOP.retryNo, { t: TF.name })); }
    }
    lines.forEach(function (l) { A.news(l, 'event'); });
    return { fx: res, lines: lines };
  }
  function fieldView() {
    return { title: '무엇을 찍을까요', tag: '주 분야', text: '다른 분야 영상은 2년차부터 찍을 수 있습니다.',
      choices: FO.map(function (id) { return { label: FD[id].name, fx: {}, note: FD[id].pick }; }) };
  }
  var H = P.hooks;
  H.custom = {
    field: { view: function () { return fieldView(); }, choose: function (S, d, a, A) { setField(S, FO[a || 0]); A.news(FD[S.field].name + ' 채널을 열었습니다.', 'year'); return { fx: [], lines: [] }; }, auto: function () { return 0; } },
    hop: { view: function (S, d) { bind(S); return hopView(S, d); }, choose: hopChoose,
      auto: function (S, d) { return hopP(S, d.t) >= 0.6 ? 0 : hopView(S, d).pc >= 0.55 && S.res.hp >= 40 ? 1 : 2; } },
    flop: { view: function (S, d) { return flopView(S, d); }, choose: flopChoose, auto: function () { return 0; } }
  };

  /* ---------- 흐름 ---------- */
  H.start = function (S, A) {
    S.gv = 2; // v28: 새 판은 새 목표(GOALS2)
    S.coin = PAY.start || 0; S.fam = {}; S.mix = 0; S.prog = 0; S.hw = []; S.mv = 0; S.incSum = 0;
    var ef = ENV.YT_FIELD;
    if (ef && FD[ef]) setField(S, ef);
    else S.queue.unshift({ kind: 'custom', id: 'field', data: {} });
  };
  H.yearOpen = function (S) {
    bind(S);
    S.yr.in = 0; S.yr.out = 0; S.yr.inc = 0; S.yr.subs = 0; S.yr.views = 0; S.yr.minCoin = S.coin; S.yv = 0;
    if (S.flags.camLoan && S.camLoanSi !== undefined && S.si > S.camLoanSi) delete S.flags.camLoan; // 할부는 1년
    if (S.si > 0) {
      S.openLines.push([T.subs, numFull(S.res.subs) + '명'], [T.trust, Math.round(S.res.trust) + ' · ' + (S.tShift ? fill(D.TSHIFT.base, { v: Math.round(60 + S.tShift) }) : T.keepTrust)]);
      if (!S.ypp) S.openLines.push([T.yppHead, fill(T.yppLine, { s: numFull(S.res.subs), h: numFull(hours12(S)) })]);
    }
  };
  H.tut = function (S, t, A) {
    bind(S);
    if (t.id === 'upload') { S.cnt.videos = 1; S.yv = 1; S.res.subs += 3; S.lastUp = absW(S); addHours(S, 4); S.lastShoot = fld(S).titles.shoot[0]; }
    if (S.tut >= P.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good');
  };
  H.everyWeek = function (S, A) {
    if (S.tShift) S.res.trust = Math.max(0, Math.min(100, S.res.trust + P.BAL.drift.rate * S.tShift)); // v28: 신뢰 기본값(60 + tShift)으로 돌아옴
    if (S.w % P.CAL.wpm !== P.CAL.wpm - 1) return;
    payday(S, A, A.month());
  };
  H.leaveWeeks = function (S, from, to, A) {
    S.unpaid = (S.unpaid || 0) + Math.ceil((to - from) / P.CAL.wpm);
    for (var w = from; w < to; w++) if (w % P.CAL.wpm === P.CAL.wpm - 1) payday(S, A, D.MONTHS[Math.floor(w / P.CAL.wpm)], true);
  };
  /* 손으로 한 일만 영상을 만든다 */
  H.task = function (S, t, mode, A) {
    bind(S);
    S.fired['done:' + t.k] = 1;
    var pr = B.prog[t.k];
    if (pr) { S.prog = (S.prog || 0) + pr * (mode === 'good' ? 1 : 0.5); if (t.k === 'shoot') S.lastShoot = t.title; }
    if (t.k === 'thumb' && mode === 'good') S.thumbAt = absW(S);
    if (t.k === 'shorts') shortsDone(S, A, mode);
    if (t.k === 'paper' && mode === 'good' && sponsored(S)) { // 협찬 연락이 돈이 되는 것은 구독자와 신뢰가 쌓인 뒤
      var F = fld(S), p = curPath(S), sp = { sponsorFood: 22, sponsorTrip: 18 }[F.inc.kind] || 12;
      A.fx({ coin: Math.round(sp * (1 + S.res.subs / 30000) * (S.res.trust / 60) * (p ? p.sponMul : 1)) });
    }
    var n = needNow(S);
    while (S.prog >= n) { S.prog = r1(S.prog - n); upload(S, A); }
  };
  H.afterFx = function (S) { if (S.yr && S.coin < (S.yr.minCoin === undefined ? 1e9 : S.yr.minCoin)) S.yr.minCoin = S.coin; if (S.res && S.res.subs < 0) S.res.subs = 0; };
  H.week = function (S, A) {
    bind(S);
    var p = curPath(S), F = fld(S);
    if ((S.collapses || 0) > (S.colSeen || 0)) { S.unpaid = (S.unpaid || 0) + (S.collapses - (S.colSeen || 0)) * 2; S.colSeen = S.collapses; }
    if (S.assign.job === 'full' && !S.quitY) S.quitY = ST[S.si].year;
    // 지난 영상 조회: 최근 10주 안에 올린 영상이 있을 때만
    if (S.si >= 0 && lastUpOk(S) && !A.vac()) {
      var tv = Math.round((S.cnt.videos || 0) * B.tail * (1 + (lv(S) - 1) * 0.3) * trustK(S) * (1 + (growK(S) - 1) / 4) * (1 - Math.min(0.5, (S.mix || 0) / 200)));
      addHours(S, tv * F.watch / 60 * 0.7); S.mv = (S.mv || 0) + tv;
      var ts = Math.round(tv * F.sub * 0.25 * (B.subMul || 1)); S.res.subs += ts; S.yr.subs = (S.yr.subs || 0) + ts; S.yr.views = (S.yr.views || 0) + tv;
      S.quietSaid = 0;
    } else if (S.lastUp !== undefined && !S.quietSaid && absW(S) - S.lastUp > 10 && !S.sick) { S.quietSaid = 1; A.news(T.quietNews, 'warn'); }
    // 채널 성격이 흐려지면 구독 취소
    if ((S.mix || 0) > B.mixChurn && S.res.subs > 50) {
      var ch = Math.round(S.res.subs * (S.mix - B.mixChurn) / 4000); S.res.subs -= ch; S.yr.subs = (S.yr.subs || 0) - ch;
      if (ch > 0 && (!S.churnSaid || absW(S) - S.churnSaid >= 12)) { S.churnSaid = absW(S); A.news(fill(T.churnNews, { n: numFull(ch * 4) }), 'bad'); }
    }
    S.mix = Math.max(0, (S.mix || 0) - 0.04);
    if (S.cards.indexOf('explore') >= 0 && !S.sick) FO.forEach(function (x) { if (x !== S.field) S.fam[x] = (S.fam[x] || 0) + 0.4; });
    // 수익 창출
    if (!S.ypp && !S.yppPend && S.res.subs >= B.yppSubs && hours12(S) >= B.yppHours) {
      if (strikeOn(S)) { if (!S.strikeSaid) { S.strikeSaid = 1; A.news(T.strikeLine, 'warn'); } }
      else { S.yppPend = absW(S) + B.yppWait; A.queue({ kind: 'note', head: T.yppApplyHead, text: T.yppApply }); }
    }
    if (S.yppPend && absW(S) >= S.yppPend) {
      S.yppPend = 0;
      if (S.flags.reused) A.queue({ kind: 'dilemma', id: 'yppReject' });
      else { S.ypp = true; S.yppY = ST[S.si].year; A.queue({ kind: 'note', head: T.yppOkHead, text: T.yppOk }); }
    }
    if (F.inc.kind === 'coach' && !S.coachOn && S.res.subs >= 3000 && S.res.trust >= 55) { S.coachOn = 1; A.news('온라인 코칭을 열었습니다. 첫 달에 열한 명이 신청했습니다.', 'good'); }
    // 다른 분야 창: 해마다 두 번
    if (S.si >= K.fromYear(ST, HOP.from) && HOP.weeks.some(function (w) { return K.w0(w) === S.w; }) && !S.fired['hop:' + S.si + ':' + S.w]) {
      S.fired['hop:' + S.si + ':' + S.w] = 1;
      var hn = S.hopN || 0, L = F.pairs.length, pr = F.pairs[(hn + Math.floor(hn / L)) % L]; S.hopN = hn + 1; // 한 바퀴 돌 때마다 한 칸씩 밀어 해마다 다른 짝이 오게
      A.queue({ kind: 'custom', id: 'hop', data: { t: pr.t, hook: pr.hook } });
    }
    if (S.cards.indexOf('live') >= 0 && !S.sick) S.liveUsed = 1;
    // 지친 해(3년차부터, 체력 40 아래)에만 한 번 오는 번아웃
    if (!S.fired['d:burnout'] && ST[S.si].year >= 3 && S.res.hp < 40 && !S.sick && !S.queue.length) { S.fired['d:burnout'] = 1; A.queue({ kind: 'dilemma', id: 'burnout' }); }
    if (S.scandalAt && absW(S) >= S.scandalAt && !S.sick) { S.scandalAt = 0; A.queue({ kind: 'dilemma', id: 'collabScandal' }); }
    if (S.assign.job !== 'full' && S.yr.col >= 2 && !S.yr.boss && !S.sick) { S.yr.boss = 1; A.queue({ kind: 'dilemma', id: 'bossTalk' }); }
  };
  /* v28: 구독자를 얻고 신뢰를 깎는 선택(숫자 앞세움)은 시청자 신뢰 기본값을 낮추고, 구독자를 내주고 신뢰를 지키는 선택은 올린다(새 판만) */
  function tKind(c) { if (!c) return 0; var e = {}; [c.fx].concat((c.out || []).map(function (o) { return o.fx; })).forEach(function (f, i) { var p = i ? (c.out[i - 1].p || 0) : 1; Object.keys(f || {}).forEach(function (k) { if (typeof f[k] === 'number') e[k] = (e[k] || 0) + f[k] * p; }); });
    if ((e.subs || 0) >= 50 && (e.trust || 0) <= -1.5) return -1; if ((e.trust || 0) >= 1 && (e.subs || 0) <= -30) return 1; return 0; }
  DLG.concat(K.timed(ST, D.EVENTS || [])).forEach(function (d) { (d.choices || []).forEach(function (c) { var k = c._tk === undefined ? tKind(c) : 0; c._tk = k; if (k) c.note = (c.note ? c.note + ' · ' : '') + (k < 0 ? D.TSHIFT.noteDown : D.TSHIFT.noteUp); }); });
  paths.forEach(function (p) { (p.events || []).forEach(function (d) { (d.choices || []).forEach(function (c) { var k = c._tk === undefined ? tKind(c) : 0; c._tk = k; if (k) c.note = (c.note ? c.note + ' · ' : '') + (k < 0 ? D.TSHIFT.noteDown : D.TSHIFT.noteUp); }); }); });
  H.dilemmaDone = function (S, d, a, A) {
    if (S.gv && d.choices) { var tk = tKind(d.choices[a || 0]); if (tk) { var v0 = S.tShift || 0; S.tShift = Math.max(-6, Math.min(6, v0 + (tk < 0 ? -2 : 2))); if (S.tShift !== v0) A.news(fill(tk < 0 ? D.TSHIFT.down : D.TSHIFT.up, { v: Math.round(60 + S.tShift) }), tk < 0 ? 'bad' : 'good'); } }
    if (d.id === 'strike') { if (a === 1 && S.flags.strike2 && S.news[0] && /풀렸/.test(S.news[0].t)) S.strikeTo = 0; else S.strikeTo = absW(S) + (a === 1 ? 26 : a === 2 ? 18 : 13); S.flags.struck = true; }
    if (d.id === 'yppReject') { delete S.flags.reused; S.yppPend = absW(S) + (a === 0 ? 5 : 9); }
    if (d.id === 'equipLoan' && a === 0) S.camLoanSi = S.si;
    if (d.id === 'firstFace' && a === 0) S.scene.face = 1;
  };
  H.yearClose = function (S) { if (S.yr.minus || S.yr.minCoin < 0) S.minusYears = (S.minusYears || 0) + 1; };
  /* 건너뛴 해(6→8, 8→10, 10→12 사이의 한 해)에만: 바로 앞 대표 해에 늘어난 만큼보다 조금 덜(그해 손을 놓았으면 늘지 않음).
     이어진 해(1→2 …) 사이에는 엔진이 n=0 으로 부르므로 아무것도 더하지 않는다. */
  H.skip = function (S, n, info, lines, habit, A) {
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    var gain = Math.max(0, Math.round((S.yr.subs || 0) * B.skipSubs * n)), net = Math.round(((S.yr.in || 0) - (S.yr.out || 0)) * B.skipCoin * n);
    S.res.subs += gain; S.cnt.videos += Math.round((S.yv || 0) * B.skipSubs * n); S.coin = r1(S.coin + net);
    if (S.ypp) S.incSum = r1((S.incSum || 0) + (S.yr.inc || 0) * B.skipCoin * n);
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    lines.push([T.subs, '+' + numFull(gain) + '명'], [T.bank, (net >= 0 ? '+' : '') + K.won(net, T.bankUnit)]);
  };

  /* ---------- 편지 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  Object.keys(D.LETTERS).forEach(function (grp) {
    var g = D.LETTERS[grp];
    ['high', 'mid', 'low'].forEach(function (band) {
      (g[band] || []).forEach(function (t) {
        LET.push({ text: t, ok: function (S) { var v = grp === 'chara' ? S.res.chara : grp === 'peer' ? S.res.net + 40 : S.res.trust, b = v >= 62 ? 'high' : v >= 40 ? 'mid' : 'low'; return b === band; } });
      });
    });
  });
  Object.keys(D.LETTER_TAGS || {}).forEach(function (tag) {
    (D.LETTER_TAGS[tag] || []).forEach(function (t) {
      LET.push({ text: t, ok: function (S) {
        if (tag === 'tired') return tired(S);
        if (tag === 'poor') return (S.yr.minCoin || 0) < 50 && (S.path === 'mcn' || /\{p:mate\}/.test(t));
        if (tag === 'late') return ST[S.si].year >= 10;
        if (tag === 'many') return S.res.subs >= 50000 && S.path !== 'solo';
        return true;
      } });
    });
  });
  H.letter = function (S, A) { var t = K.letter(S, A, LET); return { head: T.letter, text: C0 && t ? C0.vFill(P, S, t) : t }; };
  H.yearRows = function (S) {
    // 휴대폰 한 화면에 노하우 세 장까지 들어가게 네 줄만(지금 구독자 수는 위 띠에 있음)
    var up = S.yr.start && S.yr.start.subs !== undefined ? Math.round(S.res.subs - S.yr.start.subs) : Math.round(S.yr.subs || 0); // 고른 창으로 늘어난 몫까지
    return [[T.yearSubs, (up >= 0 ? '+' : '') + numFull(up) + '명'], [T.yearVideos, (S.yr.rest === true ? 0 : S.yv || 0) + '편'], [T.yearInc, K.won(r1(S.yr.inc || 0), T.bankUnit)], [T.yearBank, K.won(r1(S.coin), T.bankUnit)]];
  };
  H.yearLine = function (S) {
    var p = curPath(S), st = styleOf(S), j = jobOf(S);
    return S.yr.rest === true ? T.restYearMark : [fld(S).name, S.si >= 1 && j.name, st && st.name, p && p.name].filter(Boolean).join(' · ');
  };
  function tt(k, S) { return fill(D.TITLES[k] || '', { f: fld(S).name, n: num(S.res.subs) + '명' }); }
  H.title = function (S) {
    if (!S.ypp) return tt('none', S);
    if (S.rests.length >= 3) return tt('rest', S);
    var st = styleOf(S);
    if (st && st.id === 'mix' && (S.hopOk || 0) >= 3) return tt('mix', S);
    if (st && st.id === 'sub' && (S.cnt.subs2 || 0) >= 3000) return tt('sub', S);
    if (S.res.subs >= 100000) return tt('big', S);
    if (S.res.trust >= 75) return tt('trust', S);
    var p = curPath(S); if (p) return tt(p.id, S);
    return tt('even', S);
  };
  H.endInfo = function (S) {
    var p = curPath(S), st = styleOf(S), L = [], F = fld(S), o = { f: F.name, n: numFull(S.res.subs) };
    var lead = fill(S.ypp ? END.lead : END.leadNone, o);
    if (st && st.id !== 'focus') L.push(fill(END[st.id], { n: numFull(S.cnt.subs2 || 0) })); // v24: 늘 같은 줄(한 분야만·본업 끝까지·다른 분야 한 번도 안 올림)은 뺌
    if ((S.hopOk || 0) + (S.hopNo || 0)) L.push(fill(END.hops, { ok: S.hopOk || 0, no: S.hopNo || 0 }));
    if (S.collabs) L.push(fill(END.collabs, { n: S.collabs }));
    if (S.assign.job === 'full' && S.quitY) L.push(fill(END.quit, { y: S.quitY })); else if (S.quitY) L.push(fill(T.backJob, { y: S.quitY }));
    if (S.minusYears >= 3) L.push(END.coinLow); // 통장이 바닥난 적 없다는 줄은 사람 조각이 없을 때의 한 줄(who0)로
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(END.restN.replace('{n}', S.rests.length));
    // v24: 결말 글 = 시작 조건 + 분야·구독자(첫 문장)와 길 + 그 판의 큰 선택·줄기 + 사람
    var tx = K.endCompose(P, S, { bits: D.END_BITS || [], path: lead, fill: function (t) { return C0 ? C0.vFill(P, S, t) : t; }, who0: S.minusYears ? '' : END.coinHigh }).split('\n').filter(Boolean);
    if (!tx.length) tx = ['']; if (p && p.ending) tx[0] = (tx[0] + ' ' + p.ending).trim();
    return { head: T.endHead, text: tx.join('\n'), lines: L.slice(0, 3),
      rows: [[T.subs, numFull(S.res.subs) + '명'], [T.videos, (S.cnt.videos || 0) + '편'], [T.incSum, K.won(Math.round(S.incSum || 0), T.bankUnit)], [T.bank, K.won(Math.round(S.coin), T.bankUnit)]]
        .concat(S.cnt.subs2 ? [[T.subs2, numFull(S.cnt.subs2) + '명']] : []).concat([[T.minusYears, (S.minusYears || 0) + '번'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']]) };
  };
  P.actorsShown = function (S) { return { mate: !!(S.si > 0) }; };
  H.top = function () { return ['hp', 'subs', 'trust', 'chara']; };
  H.growth = function (S) {
    bind(S);
    var fam = FO.filter(function (x) { return x !== S.field && (S.fam || {})[x] >= 1; }).map(function (x) { return FD[x].name + ' ' + Math.round(S.fam[x]); }).join(', ');
    return [[T.vidProg, fill(T.vidProgLine, { d: r1(S.prog || 0), n: needNow(S) })], [T.subs, numFull(S.res.subs) + '명'], [T.hours, numFull(hours12(S)) + T.hoursUnit],
      [T.yppHead, S.ypp ? T.yppOn : S.yppPend ? '심사 중' : T.yppOff], [T.skill, lv(S) + T.stage], [T.net, Math.round(S.res.net) + ''], [T.mixLine, Math.round(S.mix || 0) + '']]
      .concat(fam ? [[T.famHead, fam]] : []).concat(S.cnt.subs2 ? [[T.subs2, numFull(S.cnt.subs2) + '명']] : [])
      .concat([[T.videos, (S.cnt.videos || 0) + '편'], [T.incSum, K.won(Math.round(S.incSum || 0), T.bankUnit)], [T.minusYears, (S.minusYears || 0) + '번']]);
  };
  H.shopNote = function (S) { return fill(T.shopNote, { f: Math.round(fixed(S)), s: Math.round(S.lastInc || 0) }); };
  H.fill = function (t, S) { return String(t).replace(/\{f\}/g, fld(S).name); }; // 이야기·행사 글의 {f} = 주 분야 이름
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, subs = (S.res && S.res.subs) || 0;
    sc.field = fid(S); sc.stage = S.si; sc.year = ST[S.si].year; sc.level = S.res && S.res.skill !== undefined ? lv(S) : 1;
    sc.tier = S.si >= 5 ? 2 : S.si >= 2 ? 1 : 0; // 방 한구석 → 작업실(3년차부터) → 스튜디오(6년차부터)
    sc.job = (S.assign || {}).job || 'work'; sc.subs = subs; sc.videos = cn.videos || 0; sc.ypp = !!S.ypp;
    sc.style = (S.assign || {}).style || ''; if (S.path) sc.path = S.path;
    D.SCENE.forEach(function (o) {
      var w = o.when; if (!w) return;
      if ((w.task && (S.fired || {})['done:' + w.task]) || (w.videos && (cn.videos || 0) >= w.videos) || (w.subs && subs >= w.subs) ||
        (w.card && (S.cards || []).indexOf(w.card) >= 0) || (w.flag && (S.flags || {})[w.flag])) sc[o.id] = 1;
    });
    return sc;
  };
  H.dayOk = function (S, d) {
    if (S.res.subs < (d.minSubs || 0)) return false; if (d.needYpp && !S.ypp) return false; if (d.field && d.field !== S.field) return false;
    if (d.once && Object.keys(S.fired).some(function (k) { return k.indexOf('y:' + d.once + '_') === 0; })) return false; // 한 번만 오는 날
    return true;
  };

  /* ---------- 올해 목표 ---------- */
  function goalFrom(g) {
    var c;
    if (g.kind === 'res') c = function (S) { return S.res[g.id]; };
    else if (g.kind === 'stage') c = lv;
    else if (g.kind === 'coin') c = function (S) { return S.coin || 0; };
    else if (g.kind === 'good') c = function (S) { return S.yr.good; };
    else if (g.kind === 'cnt') c = function (S) { return S.res[g.id] !== undefined ? S.res[g.id] : S.cnt[g.id] || 0; };
    else if (g.kind === 'ypp') c = function (S) { return S.ypp ? 1 : 0; };
    else if (g.kind === 'yv') c = function (S) { return S.yv || 0; };
    else c = function () { return 0; };
    return { text: g.text, cur: c, target: g.target, atEnd: g.kind === 'coin' };
  }
  var GOAL_FIX = (function () { try { return JSON.parse(ENV.YT_GOALS || 'null'); } catch (e) { return null; } })() || {};
  P.GOALS = {}; Object.keys(D.GOALS).forEach(function (k) {
    var g = Object.assign({}, D.GOALS[k]), t = GOAL_FIX[k];
    if (t && typeof t === 'object') g = Object.assign(g, t); // sim 조정용(node 환경 변수만)
    else if (t !== undefined && t !== g.target) { g.text = g.text.replace(String(g.target), String(t)); g.target = t; }
    P.GOALS[k] = goalFrom(g);
  });
  /* v28: 새 판(S.gv 2)은 GOALS2. 구독자 목표는 분야 배율, 8년차는 고른 길에 따라. 옛 저장본(S.gv 없음)은 위 P.GOALS */
  var G2C = {};
  function subsText(n) { return '구독자 ' + (n >= 10000 ? num(n) + ' 명' : numFull(n) + '명'); }
  P.goalFor = function (S, id) {
    if (!S || !S.gv || !D.GOALS2) return P.GOALS[id] || null;
    var g = D.GOALS2[id]; if (!g) return null;
    var pk = '';
    if (!g.kind) { pk = S.path && g[S.path] ? S.path : 'solo'; g = g[pk]; }
    var f = fid(S), key = id + '|' + f + '|' + pk;
    if (G2C[key]) return G2C[key];
    var x = Object.assign({}, g);
    if (x.kind === 'cnt' && x.id === 'subs') {
      var k = (D.GOAL_K[f] || [1, 1])[['y1', 'y2'].indexOf(id) >= 0 ? 0 : 1], r = x.round || 100;
      x.target = Math.max(r, Math.round(x.target * k / r) * r); x.text = subsText(x.target);
    }
    var fo = D.GOAL_F && D.GOAL_F[f] && D.GOAL_F[f][id]; // v36: 분야마다 따로 정한 목표(혼자 하는 길·길 없는 해만)
    if (fo !== undefined && (!pk || pk === 'solo') && (x.kind === 'res' || (x.kind === 'cnt' && x.id === 'subs'))) {
      x.target = fo; x.text = x.kind === 'res' ? x.text.replace(/\d+$/, String(fo)) : subsText(fo);
    }
    var o = goalFrom(x); o.key = x.kind === 'yv' ? 'yv' : x.kind === 'ypp' ? '' : x.id;
    G2C[key] = o; return o;
  };
  /* 해가 시작될 때 이미 넘은 구독자 목표와 이미 받은 수익 창출은 지금 구독자의 1.3배로(엔진 goalFit) */
  H.goalFit = function (S, g, v) {
    var ypp = g.key === '' && g.text.indexOf(T.yppOkHead) >= 0; if (g.key !== 'subs' && !ypp) return null;
    var s = ypp ? S.res.subs : v, r = s < 3000 ? 100 : s < 20000 ? 500 : 1000, n = Math.ceil(s * 1.3 / r) * r; return { t: subsText(n), n: n, r: ypp ? 'subs' : undefined };
  };
  /* v28: 해 끝 화면 목표 줄 아래 한 줄(엔진 goalWhy) */
  H.goalWhy = function (S, info) {
    var W = D.GOAL_WHY, g = info.goal, k = g && g.key; if (!W || !k) return '';
    var m = W.names[k] || '', u = k === 'subs' ? '명' : k === 'yv' ? '편' : '', sg = function (v) { v = Math.round(v); return (v >= 0 ? '+' : '−') + numFull(Math.abs(v)) + u; };
    var top = info.top[0], o = { m: m, n: sg(info.n), t: top ? top[0] : '', d: top ? sg(top[1]) : '' };
    var big = Math.abs(info.n) >= (k === 'subs' ? 1 : 0.5);
    if (info.ok) return fill(big ? (top ? W.okTop : W.ok) : W.okNone, o);
    var cur = 0; try { cur = g.cur(S); } catch (e) {}
    o.gap = numFull(Math.max(1, Math.round(g.target - cur))) + u;
    return fill(big ? (top ? W.failTop : W.failSome) : W.fail, o);
  };
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  /* 할 일마다 주인공이 걸어갈 자리 */
  P.SPOT = { plan: 'plan_desk', shoot: 'shoot_spot', edit: 'edit_desk', thumb: 'edit_desk', reply: 'phone_spot', shorts: 'shoot_spot', paper: 'plan_desk',
    topic: 'plan_desk', gear: 'shoot_spot', shoot2: 'shoot_spot', upload: 'edit_desk', comment: 'phone_spot', stats: 'edit_desk' };
  /* sim·결말 확인용: 첫 고비(수익 창출)를 넘었는가 */
  P.milestone = function (S) { return !!S.ypp; };
  P.fieldIds = FO;

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  var MO = root.YOUTUBER_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO && MO.PEOPLE) MO = Object.assign({}, MO, { PEOPLE: MO.PEOPLE.map(function (p) { return Object.assign({}, p, { role: ROLE[p.role] || p.role }); }) });
  if (MO && MO.SHOP_ALL) { var SA = MO.SHOP_ALL; Object.defineProperty(MO, 'SHOP', { enumerable: true, configurable: true, get: function () { return SA.filter(function (x) { return !x.field || x.field === cur; }); } }); }
  P.MORE = MO;
  // v21: 판마다 달라지는 것(엔진 VARY). 분야 고르기 앞에 시작 형편을 고른다
  P.VARY = { rate: 0.35, rate0: 1, min: 1, people: 2, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y1', 0.98], ['y2', 1.06]],
    keep: ['firstFace', 'shortsLong', 'sponsorMark'] };
  T.startHead = '이번 판';
  // 시작 조건: 분야는 직접 고르고, 그 위에 축마다 하나씩 뽑힘(직전 판과 같은 조합은 피함)
  P.START_AXES = [
    { id: 'gear', name: '장비', opts: [
      { id: 'phone', name: '휴대폰 하나', text: '장비를 사지 않아 통장에 여유가 있지만 촬영이 더 힘듭니다.', fx: { coin: 40 }, mod: { cost: { shoot: 1.15 } } },
      { id: 'cam', name: '취미로 쓰던 카메라', text: '편집이 덜 힘들고 제작력을 갖고 시작합니다. 통장은 얇습니다.', fx: { skill: 6, coin: -30 }, mod: { cost: { edit: 0.9 } }, prefer: ['equipLoan'] },
      { id: 'studio', name: '같이 쓰는 작업실', text: '촬영과 편집이 덜 힘들지만 작업실 비용이 나가 통장이 얇습니다.', fx: { coin: -20 }, mod: { cost: { shoot: 0.9, edit: 0.95 } } }
    ] },
    { id: 'near', name: '곁에 있는 사람', opts: [
      { id: 'friend', name: '영상 하는 친구', text: '모임이 덜 힘들고 인맥을 갖고 시작합니다. 시청자 신뢰는 조금 낮습니다.', fx: { net: 10, trust: -4 }, mod: { cardCost: { meetup: 0.6 } }, prefer: ['subswap'] },
      { id: 'family', name: '응원하는 가족', text: '가족이 영상을 알려 첫 구독자가 조금 있습니다. 체력이 조금 빨리 돌아옵니다.', fx: { subs: 30 }, mod: { regen: 0.15 } },
      { id: 'alone', name: '혼자', text: '댓글 일이 더 힘들지만 시청자 신뢰가 걸린 선택의 손익이 커집니다.', mod: { cost: { reply: 1.2 } }, dlg: { trust: 1.25 }, prefer: ['hateCmt'] }
    ] },
    { id: 'past', name: '전에 하던 일', opts: [
      { id: 'office', name: '사무 일', text: '협찬·정산 서류가 덜 힘듭니다. 사업자등록과 세금 고민이 꼭 옵니다.', mod: { cost: { paper: 0.6 } }, prefer: ['bizReg', 'taxMay'] },
      { id: 'design', name: '디자인 일', text: '썸네일 일이 덜 힘들고 자주 옵니다. 캐릭터는 낮게 시작합니다.', fx: { chara: -5 }, mod: { cost: { thumb: 0.6 }, rate: { thumb: 1.2 } }, prefer: ['thumbBait'] },
      { id: 'talk', name: '말하는 일', unlock: 1, text: '캐릭터를 갖고 시작하지만 편집은 처음이라 더 힘듭니다.', fx: { chara: 12 }, mod: { cost: { edit: 1.2 } }, prefer: ['firstFace'] }
    ] }
  ];
  P.SITS = [
    { id: 'shortsBoom', name: '짧은 영상이 뜨는 해', text: '짧은 영상이 많이 보이는 해입니다. 쇼츠 일이 자주 오고, 캐릭터가 걸린 선택의 손익이 커집니다.', mod: { rate: { shorts: 1.6 } }, dlg: { chara: 1.3 } },
    { id: 'adSeason', name: '협찬이 많은 해', text: '광고 예산이 늘어 협찬 연락이 잦습니다. 협찬·정산 일이 자주 오고, 시청자 신뢰가 걸린 선택의 손익이 커집니다.', mod: { rate: { paper: 1.5 } }, dlg: { trust: 1.3 } },
    { id: 'algo', name: '추천 방식이 바뀐 해', text: '영상이 추천되는 방식이 바뀌었습니다. 썸네일과 제목을 자주 다시 만지게 되고 기획이 더 힘듭니다.', mod: { rate: { thumb: 1.5 }, cost: { plan: 1.15 } } },
    { id: 'cheapGear', name: '중고 장비가 싸게 풀린 해', text: '쓸 만한 중고 장비를 싸게 구했습니다. 올해는 촬영이 덜 힘듭니다.', mod: { cost: { shoot: 0.85 } } },
    { id: 'crowd', name: '같은 분야 채널이 늘어난 해', text: '같은 분야 채널이 많이 생겼습니다. 편집에 더 공을 들여야 하고, 인맥이 걸린 선택의 손익이 커집니다.', mod: { cost: { edit: 1.15 } }, dlg: { net: 1.3 } },
    { id: 'meetups', name: '크리에이터 모임이 잦은 해', text: '근처에서 크리에이터 모임이 자주 열립니다. 모임 카드가 덜 힘들고 인맥이 더 오릅니다.', mod: { cardCost: { meetup: 0.5 }, gainMul: { net: 1.3 } } }
  ];
  P.SCORE = { label: '구독자', get: function (S) { return Math.round(S.res.subs || 0); } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  // v24: 판마다 바뀌는 사람 이름({p:역할}, 후보는 끝 글자를 맞춰 조사가 늘 맞음), 갈래 기록
  P.CAST = {
    manager: [{ name: '박 과장' }, { name: '유 과장' }, { name: '홍 과장' }, { name: '송 과장' }],
    mate: [{ name: '남 PD' }, { name: '민 PD' }, { name: '도 PD' }, { name: '길 PD' }],
    agency: [{ name: '한 매니저' }, { name: '오 매니저' }, { name: '신 매니저' }, { name: '류 매니저' }],
    student: [{ name: '새벽두시' }, { name: '새벽세시' }, { name: '한밤두시' }, { name: '한밤세시' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  root.YOUTUBER_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
