/* 첫 웨이퍼 묶음: semi/data.js·dilemmas.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js·dilemmas.js·more.js 에만 있다.
   이 모드만의 것
   - 시작할 때 직군 하나(S.job: op 오퍼레이터, eq 설비 엔지니어, pe 공정 엔지니어, cs 장비 회사 CS)를 고른다.
     직군이 근무 주기(CAL.shift), 생기는 일과 확률(BAL.rates), 일 카드 제목, 안내 글, 수치 이름, 목표, 딜레마를 바꾼다.
     엔진이 읽는 값은 모두 getter 이고, 지금 판(cur)은 bind(S) 로 정한다.
   - 세울까 넘길까: 선택지 pass 는 S.passes 에 남고 해마다 40주 품질 점검에서 정한 확률로 드러난다(품질 −6, 신뢰 −3).
     12년차부터 점검에서 드러난 일이 네 건이면 그해 끝에 결말(accident, 20년차부터). 선택지 stop 은 점검 때 품질 +2 로 돌아온다.
   - 직군 장치: 오퍼레이터 설비 알람을 빨리 넘기면 넘긴 일로 남음(한 해 두 건까지) / 설비 정기 점검을 빨리 넘기면 미룬 점검이 쌓이고
     주마다 (미룬 점검 × 1.2%) 확률로 장비 정지 / 공정 평가 로트는 제대로 하면 8~14주 뒤 결과, 빨리 하면 6주 뒤 35% 뒤집힘 /
     CS 고객 호출을 빨리 넘기거나 놓치면 고객 다운타임이 쌓인다.
   - 「두 일」 창(1·4·12년차, 직군마다 글 셋), 「라인이 섰다」 창(2·4·6·12·16·20년차, 직군·단계마다 글 둘씩, 같은 글은 한 번).
   - 9년차 갈림길에서 옮기는 길을 고르면 직군이 바뀐다(S.job0 에 처음 직군).
   - 결말 S.endKind: master | lead | move | stay | quit(4년차부터) | accident(20년차부터) | burn(6년차부터)
   - 성향은 엔진 LEAN(딜레마 모양 창)과 이 파일의 leanC(직접 만든 창)가 같은 S.lean·S.leanN 에 센다.
   깃발을 읽는 곳: dilemmas.js EVENTS(cond)·딜레마 alt·cond, more.js 이야기 alt·when, 아래 FLAGS·sceneState·endInfo. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.SEMI_DATA || (isNode && require('./data.js'));
  if (isNode && !D.DILEMMAS) require('./dilemmas.js');
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var ENV = (isNode && typeof process !== 'undefined' && process.env) || {};
  var B = Object.assign({}, D.BAL), ST0 = D.STAGES, END = D.END, JOBS = D.JOBS, JO = D.JOB_ORDER, DU = D.DUAL, BL = D.BLAME;
  var T = Object.assign({}, K.T, D.T, {
    soloOk: '혼자 맡아도 된다는 평가를 받았습니다.', soloLate: '교육을 몇 달 더 받고 혼자 맡기로 했습니다.',
    seoQuit: '입사 동기 서가 다른 회사로 옮겼다는 소식을 들었습니다.'
  });
  function find(a, id) { for (var i = 0; a && i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function J(w, j) { // v23: 영문 끝(PM 등)은 읽는 소리로(엠·엔은 받침, 엘·알은 ㄹ)
    var m = /([A-Za-z])[\s)\]'"」』.]*$/.exec(String(w));
    if (m) { var c = m[1].toUpperCase(), stub = /[MN]/.test(c) ? '밤' : /[LR]/.test(c) ? '일' : '가'; return K.josa(stub, j).slice(1); }
    return K.josa(w, j).slice(String(w).length);
  }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}([」』"')\]]*)\{([^{}\s]{1,2})\}/g, function (m, k, q, j) { return o[k] === undefined ? m : o[k] + q + J(o[k], j); }).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function yearOf(S) { return ST0[S.si].year; }
  function yrN(S, k) { return Math.round((S.cnt[k] || 0) - ((S.yr && S.yr.cnt0 && S.yr.cnt0[k]) || 0)); }

  /* ---------- 지금 판 ---------- */
  var cur = null;
  function bind(S) { if (S && S.res) cur = S; return S; }
  function jobOf(S) { S = S || cur; return (S && S.job) || 'op'; }
  function jb(S) { return JOBS[jobOf(S)]; }
  function tierOf(S) { return S && S.si >= 6 ? 2 : S && S.si >= 3 ? 1 : 0; }
  function isLead(S) { return !!S && S.path === 'lead' && S.si >= 6; }
  function names(S) { var j = jb(S); return { team: j.teamName, out: j.outName, job: j.name }; }

  function stName(i) {
    var S = cur;
    if (S && S.nameAt && S.nameAt[i] && i < S.si) return S.nameAt[i];
    if (!S || !S.job) return i === 0 ? '첫 출근' : JOBS.op.short;
    if (isLead(S) && i >= 6) return D.ENDT.lead[S.job0 || S.job];
    return JOBS[S.job].short;
  }
  var STAGES = ST0.map(function (st, i) {
    var x = {}; Object.keys(st).forEach(function (k) { x[k] = st[k]; });
    Object.defineProperty(x, 'name', { enumerable: true, get: function () { return stName(i); } });
    return x;
  });

  /* 일 카드: 제목은 직군·연차마다(9년차부터 뒤 목록) */
  var TASKS = {};
  Object.keys(D.TASKS).forEach(function (k) {
    var t = JSON.parse(JSON.stringify(D.TASKS[k]));
    Object.defineProperty(t, 'titles', { enumerable: true, get: function () { var L = D.TITLES[k]; return L[cur && cur.si >= 4 ? 1 : 0]; } });
    // v23: 오퍼레이터 휴무 주(근무 비용 0 → 엔진이 0.5배)에 빨리 체력이 깎이는 비율 때문에 '빨리 체력 −0' 으로 보이지 않게 작은 빨리 값은 휴무 주에 두 배로 둔다
    if (t.quick && typeof t.quick.hp === 'number' && t.quick.hp > -2) (function (q, base) {
      Object.defineProperty(q, 'hp', { enumerable: true, get: function () { var S = cur; if (S && S.res && S.job) { var c = D.SHIFT[S.job].cycle, wk = D.SHIFT[S.job].weeks[c[((S.w || 0) % c.length + c.length) % c.length]]; if (wk && wk.cost === 0) return base * 2; } return base; } });
    })(t.quick, t.quick.hp);
    TASKS[k] = t;
  });
  var TUT = D.TUTORIAL_IDS.map(function (t) {
    var x = Object.assign({}, t);
    Object.defineProperty(x, 'what', { enumerable: true, get: function () { return D.TUT_BY_JOB[jobOf()][t.id][0]; } });
    Object.defineProperty(x, 'why', { enumerable: true, get: function () { return D.TUT_BY_JOB[jobOf()][t.id][1]; } });
    return x;
  });

  var cards = D.CARDS.map(function (c) {
    var x = Object.assign({}, c); x.fromStage = K.fromYear(ST0, c.from || 1);
    if (c.job) { var jj = c.job; x.need = function (S) { return S.job === jj; }; }
    delete x.job; return x;
  });

  /* ---------- 선택지 손질: 넘긴 선택은 "나중에 p% 품질 −6, 신뢰 −3", 멈춘 선택은 "나중에 품질 +2" 로 보이게(실제 셈은 품질 점검에서 한 번) ---------- */
  function passOut(p) { return [{ p: p, delay: 999, fx: { safe: B.passSafe, team: B.passTeam } }, { p: Math.round((1 - p) * 100) / 100, delay: 999, fx: {} }]; }
  function prep(c) {
    var x = Object.assign({}, c);
    if (c.pass) x.out = passOut(c.pass.p);
    if (c.stop && !(c.stopFx && !Object.keys(c.stopFx).length)) x.out = (x.out || []).concat([{ p: 1, delay: 999, fx: c.stopFx || { safe: B.stopSafe } }]); // v23: stopFx 로 점검 때 돌아오는 것을 바꿈({} 이면 없음)
    return x;
  }
  /* v23: 체력을 아끼는 선택은 그해 목표 수치를 내려놓는 쪽(D.GOAL_REST) */
  /* v36: 새 판(S.gv)은 D.GOAL_REST2(새 목표 수치), 옛 저장본은 D.GOAL_REST. 판마다 달라서 fx 를 읽을 때 고른다 */
  function restK(G, st, job) {
    var g = G && G[st]; if (!g) return null;
    var k = typeof g === 'object' ? (g.k || g[job]) : g; return k ? { k: k, amt: (typeof g === 'object' && g.amt) || G.amt } : null;
  }
  function addRest(fx, r) { if (!r || !(fx.hp >= 1)) return fx; var y = Object.assign({}, fx), v = fx[r.k] || 0; y[r.k] = v < 0 ? Math.min(v, r.amt) : v + r.amt; return y; }
  function restCost(st, job, ch) {
    if (!ch || !((D.GOAL_REST || {})[st] || (D.GOAL_REST2 || {})[st])) return ch;
    return ch.map(function (c) {
      if (!c.fx || !(c.fx.hp >= 1)) return c;
      var base = c.fx, old = addRest(base, restK(D.GOAL_REST, st, job)), byJob = {}, y = Object.assign({}, c); delete y.fx;
      Object.defineProperty(y, 'fx', { enumerable: true, get: function () {
        var S = cur; if (S && !S.gv) return old;
        var jb = job || (S ? jobOf(S) : ''); return byJob[jb] || (byJob[jb] = addRest(base, restK(D.GOAL_REST2, st, jb)));
      } });
      return y;
    });
  }
  function prepD(d) {
    var x = Object.assign({}, d); if (d.choices) x.choices = restCost(d.stage, d.job, d.choices.map(prep));
    if (d.job) { var jj = d.job, c0 = d.cond; x.cond = function (S) { return S.job === jj && (!c0 || c0(S)); }; }
    return x;
  }
  var DLG = K.timed(ST0, D.DILEMMAS.filter(function (d) { return d.year !== 99; })).map(prepD)
    .concat(D.DILEMMAS.filter(function (d) { return d.year === 99; }).map(function (d) { var x = prepD(d); x.stage = 'never'; x.week = -1; delete x.year; return x; }));

  /* ---------- 갈림길 ---------- */
  function need(p) {
    var n = p.need; if (!n) return null;
    if (n.lv) return { text: n.text, now: function (S) { return lv(S) + T.stage; }, ok: function (S) { return lv(S) >= n.lv; } };
    if (n.team) return { text: n.text, now: function (S) { return Math.round(S.res.team) + ''; }, ok: function (S) { return S.res.team >= n.team; } };
    return { text: n.text, now: function (S) { return Math.round(S.cnt.edu || 0) + '건'; }, ok: function (S) { return (S.cnt.edu || 0) >= n.edu; } };
  }
  var paths = D.FORK.paths.map(function (p) {
    var x = { id: p.id, icon: p.icon }, m = p.mod || {};
    x.mod = { gainMul: m.gainMul || {}, gain: {}, rate: {}, regen: m.regen || 0 };
    Object.defineProperty(x, 'name', { enumerable: true, get: function () { var S = cur; return p.names[(S && S.job0) || jobOf(S)]; } });
    Object.defineProperty(x, 'gainText', { enumerable: true, get: function () { var S = cur; return p.gain[(S && S.job0) || jobOf(S)]; } });
    x.eff = p.eff; x.risk = p.risk; x.need = need(p); x.events = [];
    return x;
  });

  var FLAGS = Object.assign({}, D.FLAGS, { y_moved: { rate: { edu: 3 } } });

  /* 바닥 면담: 단계 글 가운데 아직 안 쓴 것부터 */
  function lowText(l, S) {
    var L = (l.textsBy && l.textsBy[jobOf(S)]) || l.texts; // v23: 직군마다 다른 면담 글
    var used = (S && S.lowUsed) || [], t0 = tierOf(S), order = [t0, (t0 + 1) % 3, (t0 + 2) % 3];
    for (var i = 0; i < order.length; i++) if (used.indexOf(L[order[i]]) < 0) return L[order[i]];
    return L[t0];
  }
  var LOW = D.LOW.map(function (l) {
    var x = Object.assign({}, l); delete x.texts; delete x.textsBy; delete x.titleBy;
    if (l.titleBy) Object.defineProperty(x, 'title', { enumerable: true, get: function () { return l.titleBy[jobOf()] || l.title; } });
    Object.defineProperty(x, 'text', { enumerable: true, get: function () { var S = cur; if (S && S.queue && S.queue[0] && S.queue[0].kind === 'low' && S.queue[0].t) return S.queue[0].t; return lowText(l, S); } });
    return x;
  });

  /* 근무 주기: 엔진이 주마다 읽는다(직군마다 다름) */
  var CAL = { months: D.MONTHS, wpm: B.weeksPerMonth || 4, vac: [], sems: [{ at: 0 }, { at: 24 }] };
  Object.defineProperty(CAL, 'shift', { enumerable: true, get: function () { return D.SHIFT[jobOf()]; } });
  function shiftAt(S, w) { var c = D.SHIFT[jobOf(S)].cycle; return c[((w % c.length) + c.length) % c.length]; }

  var BAL = {
    goalKeep: { y12: 7, y16: 8, y25: 9 },
    regen: 2.0, vacRegen: 2.0, stageRegen: B.stageRegen, taskDue: 6,
    pendingStress: B.pendingStress, monthBusy: B.monthBusy,
    sickWeeks: D.COLLAPSE.sickWeeks || 3, sickHp: B.sickHp, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'sem', yearHp: 75, firstBusy: 0.95,
    rateMul: 1.0, rateCap: 0.62, pileAt: 2, termGain: 1, overStress: 0, overSteps: [2, 5, 11, 19], overCap: 19, autoWait: 1, autoGood: 78, autoCards: 1, autoGoalW: 1, // v18: 자동이 올해 목표 카드만 골라 손으로 한 판보다 목표를 더 이루던 것(공정 엔지니어)을 줄임
    drift: { ids: ['safe', 'team', 'out'], to: 55, rate: 0.02, late: [['y16', 0.03]] },
    missMul: 1.35, cardMul: 1.0, overlapFrom: 4, overlapRate: 0.15, slots: 3, tutFx: { hp: -1, skill: 2 }, low: []
  };
  Object.defineProperty(BAL, 'rates', { enumerable: true, get: function () { return D.JOB_TASKS[jobOf()]; } });

  var Tp = Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } });
  Object.defineProperty(Tp, 'collapseBody', { enumerable: true, get: function () { var L = D.COLLAPSE_TEXT[jobOf()]; return L[Math.min(L.length - 1, (cur && cur.collapses) || 0)]; } });

  function resDef(id, icon, start, nameKey, extra) {
    var r = { id: id, icon: icon, max: 100, start: start };
    Object.defineProperty(r, 'name', { enumerable: true, get: function () { return nameKey ? jb()[nameKey] : T[id]; } });
    if (extra) Object.keys(extra).forEach(function (k) { r[k] = extra[k]; });
    return r;
  }

  var P = {
    id: 'semi', save: 'jobtycoon.semi', T: Tp,
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: CAL,
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      resDef('out', 'chart', 50, 'outName', { carry: { base: B.outBase, k: 1 - B.outCarry } }),
      resDef('safe', 'check', 50),
      resDef('team', 'team', 50, 'teamName')
    ],
    CNT: [{ id: 'edu', name: T.edu, icon: 'cap', start: 0, unit: '건' }, { id: 'imp', name: T.imp, icon: 'star', start: 0, unit: '건' },
      { id: 'chk', name: T.chk, icon: 'check', start: 0, unit: '건' }, { id: 'eng', name: T.eng, icon: 'book', start: 0, unit: '' },
      { id: 'down', name: T.down, icon: 'bell', start: 0, unit: '시간' }, { id: 'stop', name: T.stop, icon: 'flag', start: 0, unit: '번' }],
    STAGES: STAGES,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text[jobOf()] : ''; },
    BAL: BAL,
    TASKS: TASKS,
    TUTORIAL: TUT, TUT_WEEKS: 4,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [] },
    FLAGS: FLAGS,
    DILEMMAS: DLG,
    EVENTS: K.timed(ST0, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST0, D.FORK.year), week: K.w0(D.FORK.week), head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { return Object.assign({}, k); }).concat([K.slotKnow('plan4', '반기 계획표', '반기 카드를 네 가지까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    TERMS: D.TERMS,
    LOW: LOW,
    LEAN: D.LEAN,
    hooks: {}
  };
  var H = P.hooks, FORK_SI = K.fromYear(ST0, D.FORK.year);
  P.night = function (S) { if (!S || !S.res) return false; var k = shiftAt(S, S.w || 0); return !!D.SHIFT[jobOf(S)].weeks[k].night; };

  /* ---------- 성향: 직접 만든 창에서 고른 것을 엔진과 같은 그릇에 센다 ---------- */
  function leanC(S, list, i) {
    var kinds = {}; list.forEach(function (c) { if (c.lean) kinds[c.lean] = 1; });
    if (Object.keys(kinds).length < 2) return;
    S.lean = S.lean || {}; S.leanN = S.leanN || {};
    Object.keys(kinds).forEach(function (l) { S.leanN[l] = (S.leanN[l] || 0) + 1; });
    var my = list[i] && list[i].lean; if (my) { S.lean[my] = (S.lean[my] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[my] = (S.yr.lean[my] || 0) + 1; }
  }
  function topLean(S) {
    var L = S.lean || {}, N = S.leanN || {}, best = 'even', br = D.LEAN.evenBelow || 0.45;
    Object.keys(N).forEach(function (l) { if (N[l] < 4) return; var r = (L[l] || 0) / N[l]; if (r > br) { br = r; best = l; } });
    return best;
  }

  /* ---------- 넘긴 일·멈춘 일 ---------- */
  function addPass(S, what, p) { S.passes.push({ what: what, p: p, si: S.si, w: S.w }); S.yr.pass = (S.yr.pass || 0) + 1; }
  function addStop(S, A, fx) {
    A.fx({ stop: 1 }); S.stopN = (S.stopN || 0) + 1;
    if (fx) { S.stopPaid = (S.stopPaid || 0) + 1; if (Object.keys(fx).length) (S.stopQ = S.stopQ || []).push(fx); } // 기본(품질 +2)이 아닌 세움
  }
  function addDown(S, A, h) { A.fx({ down: h }); A.news(fill(T.downAdd, { h: h }), 'bad'); }

  /* ---------- 손에 있는 일 ---------- */
  function getTask(S, id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks[i]; return null; }
  function pullTask(S, id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks.splice(i, 1)[0]; return null; }
  function taskFx(S, A, t, mode) {
    var src = D.TASKS[t.k][mode], fx = JSON.parse(JSON.stringify(src)); delete fx.risk;
    var m = A.mods(), sh = A.shift(), c = (src.hp || 0) * (m.cost[t.k] || 1) * (m.cost.all || 1) * (sh ? Math.max(0.5, sh.cost) : 1);
    fx.hp = c < 0 ? -Math.max(1, Math.round(-c)) : Math.round(c); // v23: −0 으로 보이지 않게
    Object.keys(fx).forEach(function (k) { if (k !== 'hp' && typeof fx[k] === 'number') fx[k] = Math.round(fx[k]); });
    return fx;
  }
  /* 일 하나를 마쳤을 때 직군 장치 */
  function onTask(S, A, t, mode) {
    if (t.k === 'alarm' && mode === 'quick' && (S.yr.passT || 0) < 2) { S.yr.passT = (S.yr.passT || 0) + 1; addPass(S, '설비 알람을 빨리 넘긴', 0.15); }
    if (t.k === 'pm') { if (mode === 'quick') S.pmDebt = (S.pmDebt || 0) + 1; else S.pmDebt = Math.max(0, (S.pmDebt || 0) - 1); }
    if (t.k === 'split') {
      var at = mode === 'good' ? S.w + B.evalMin + Math.floor(A.rnd() * (B.evalMax - B.evalMin + 1)) : S.w + 6;
      S.ev.push({ at: Math.min(46, at), quick: mode === 'quick' ? 1 : 0 });
    }
    if (t.k === 'call' && mode === 'quick') addDown(S, A, B.downQuick);
  }

  /* ---------- 직군 고르기 ---------- */
  function setJob(S, id) {
    S.job = id; S.job0 = null; cur = S;
    S.nameAt = S.nameAt || {}; delete S.nameAt[0];
  }
  function jobView() {
    return { title: '어느 자리로 들어갈까요', tag: '직군', text: '자리마다 근무 방식과 맡는 일이 다릅니다.',
      choices: JO.map(function (id) { return { label: JOBS[id].name, fx: {}, note: JOBS[id].pick }; }) };
  }

  /* ---------- 「두 일」 창 ---------- */
  var DUAL_SI = [0, 2, 5];
  function sumFx(x, y) { var r = {}; [x, y].forEach(function (f) { Object.keys(f).forEach(function (k) { if (typeof f[k] === 'number') r[k] = (r[k] || 0) + f[k]; }); }); return r; }
  function dualView(S, d, A) {
    var j = DU[d.j] || DU[jobOf(S)], a = getTask(S, d.a) || { k: d.ak, title: d.at }, b = getTask(S, d.b) || { k: d.bk, title: d.bt }, o = { a: a.title, b: b.title };
    var ga = taskFx(S, A, a, 'good'), gb = taskFx(S, A, b, 'good'), qa = taskFx(S, A, a, 'quick'), qb = taskFx(S, A, b, 'quick');
    var ch = [
      { label: fill(DU.first, o), fx: ga, note: '나머지 하나 마감 1주 당겨짐', lean: 'line', act: 'a' },
      { label: fill(DU.second, o), fx: gb, note: '나머지 하나 마감 1주 당겨짐', lean: 'safe', act: 'b' },
      { label: j.help, fx: sumFx(ga, { team: -3 }), note: j.helpNote, lean: 'team', act: 'help' },
      { label: j.split, fx: sumFx(qa, qb), out: passOut(0.3), lean: 'self', act: 'split' }
    ];
    return { title: j.head, tag: j.tag, text: fill(j.text[d.i || 0], o), choices: ch };
  }
  function dualChoose(S, d, a, A) {
    var v = dualView(S, d, A), c = v.choices[a || 0] || v.choices[0], j = DU[d.j] || DU[jobOf(S)];
    leanC(S, v.choices, a || 0);
    var res = A.fx(c.fx), ta = getTask(S, d.a), tb = getTask(S, d.b);
    if (c.act === 'a') { pullTask(S, d.a); if (tb) tb.left -= 1; S.yr.good++; if (ta) onTask(S, A, ta, 'good'); }
    else if (c.act === 'b') { pullTask(S, d.b); if (ta) ta.left -= 1; S.yr.good++; if (tb) onTask(S, A, tb, 'good'); }
    else if (c.act === 'help') { pullTask(S, d.a); pullTask(S, d.b); S.yr.good++; if (ta) onTask(S, A, ta, 'good'); }
    else if (c.act === 'split') {
      [ta, tb].forEach(function (t) { if (!t) return; pullTask(S, t.id); S.yr.quick++; onTask(S, A, t, 'quick'); });
      addPass(S, j.splitPass, 0.3);
    }
    return { fx: res, lines: [] };
  }
  function tryDual(S, A) {
    if (DUAL_SI.indexOf(S.si) < 0 || S.yr.dual || S.w < 6) return false;
    var j = jobOf(S), keys = DU[j].keys;
    var ts = S.tasks.filter(function (t) { return !t.over && keys.indexOf(t.k) >= 0; }).sort(function (a, b) { return a.left - b.left; });
    if (ts.length < 2) return false;
    S.dualN = S.dualN || {}; var i = S.dualN[j] || 0;
    if (i >= DU[j].text.length) return false; // 같은 글로 두 번 오지 않게
    S.yr.dual = 1; S.dualN[j] = i + 1;
    A.queue({ kind: 'custom', id: 'dual', data: { j: j, a: ts[0].id, b: ts[1].id, ak: ts[0].k, bk: ts[1].k, at: ts[0].title, bt: ts[1].title, i: i } });
    return true;
  }

  /* ---------- 「라인이 섰다」 창 ---------- */
  var BLAME_SI = [1, 2, 3, 5, 6, 7];
  var REPORT = { op: 'log', eq: 'hist', pe: 'rep', cs: 'srep' };
  function blameView(S, d) {
    var L = BL.labels, JC = BL.choices && BL.choices[d.j];
    if (JC) return { title: BL.head, tag: BL.tag, text: BL.text[d.j][d.t][d.i], choices: JC.map(function (c) {
      var x = Object.assign({}, c);
      if (c.passP) x.out = passOut(c.passP);
      return x;
    }) };
    var ch = [
      { label: L.own, fx: { safe: 2, team: 2, out: -3 }, lean: 'safe', act: 'own' },
      { label: L.dig, fx: { hp: -5, out: -2, skill: 2 }, out: [{ p: 0.6, delay: 4, fx: { safe: 3 }, news: BL.news.digOk }, { p: 0.4, delay: 4, fx: {} }], lean: 'learn', act: 'dig' },
      { label: L.pass, fx: { out: 3, team: -2 }, out: passOut(0.4), lean: 'line', act: 'pass' },
      { label: L.up, fx: { hp: -2, team: 1 }, note: BL.notes.up, lean: 'team', act: 'up' }
    ];
    return { title: BL.head, tag: BL.tag, text: BL.text[d.j][d.t][d.i], choices: ch };
  }
  function blameChoose(S, d, a, A) {
    var v = blameView(S, d), c = v.choices[a || 0] || v.choices[0];
    leanC(S, v.choices, a || 0);
    var res = A.fx(c.fx);
    if (c.out && c.act !== 'pass') { // 나중 효과: 확률대로 하나
      var r = A.rnd(), acc = 0, o = c.out[c.out.length - 1];
      for (var k = 0; k < c.out.length; k++) { acc += c.out[k].p; if (r < acc) { o = c.out[k]; break; } }
      if (o && Object.keys(o.fx || {}).length) A.later({ at: S.w + (o.delay || 4), fx: o.fx, news: o.news });
    }
    if (c.act === 'pass') addPass(S, '라인 정지 원인을 다른 쪽으로 정리한', c.passP || 0.4);
    if (c.pm) S.pmDebt = Math.max(0, (S.pmDebt || 0) + c.pm);
    if (c.evalAdd) S.ev.push({ at: Math.min(46, S.w + B.evalMin + Math.floor(A.rnd() * (B.evalMax - B.evalMin + 1))), quick: 0 });
    if (c.down) addDown(S, A, c.down);
    if (c.act === 'up') A.spawn(c.spawn || REPORT[jobOf(S)]);
    A.news(BL.news[c.act], 'event');
    return { fx: res, lines: [] };
  }
  function tryBlame(S, A) {
    if (BLAME_SI.indexOf(S.si) < 0 || S.yr.blame || S.w < (S.yr.blameW || 99)) return false;
    var j = jobOf(S), t = tierOf(S), key = j + t; S.blameN = S.blameN || {};
    var i = S.blameN[key] || 0; if (i >= BL.text[j][t].length) { S.yr.blame = 1; return false; }
    S.yr.blame = 1; S.blameN[key] = i + 1;
    A.queue({ kind: 'custom', id: 'blame', data: { j: j, t: t, i: i } });
    return true;
  }

  H.custom = {
    job: { view: function () { return jobView(); },
      choose: function (S, d, a, A) { setJob(S, JO[a || 0] || 'op'); A.news(JOBS[S.job].intro, 'year'); return { fx: [], lines: [] }; },
      auto: function () { var i = JO.indexOf(ENV.SEMI_JOB); return i >= 0 ? i : 0; } },
    dual: { view: function (S, d, A) { bind(S); return dualView(S, d, A); }, choose: dualChoose, auto: function (S) { return S.res.hp >= 55 ? 0 : 3; } },
    blame: { view: function (S, d) { bind(S); return blameView(S, d); }, choose: blameChoose, auto: function (S) { return S.res.hp >= 50 ? 0 : 3; } }
  };

  /* ---------- 결말 ---------- */
  function setEnd(S, k) { if (S.endKind) return; S.endKind = k; S.endY = yearOf(S); S.endNow = 1; }
  function endKindOf(S) {
    if (S.endKind) return S.endKind;
    if (S.path === 'move') return 'move';
    if (S.path === 'deep') return lv(S) >= 5 ? 'master' : 'stay';
    if (S.path === 'lead') return S.res.team >= 55 ? 'lead' : 'stay';
    return 'stay';
  }

  /* ---------- 품질 점검 ---------- */
  function audit(S, A) {
    var lines = [];
    S.passes.forEach(function (c) {
      if (c.done || (c.si === S.si && c.w >= S.w)) return;
      c.done = 1;
      if (A.rnd() < c.p) {
        S.found = (S.found || 0) + 1; if (yearOf(S) >= B.lateFrom) S.foundLate = (S.foundLate || 0) + 1;
        A.fx({ safe: B.passSafe, team: B.passTeam }); lines.push(fill(T.auditFound, { what: c.what }));
      }
    });
    var st = (S.stopN || 0) - (S.stopPaid || 0);
    var q = S.stopQ || [], qs = {}; q.forEach(function (f) { Object.keys(f).forEach(function (k) { qs[k] = (qs[k] || 0) + f[k]; }); }); S.stopQ = [];
    if (st > 0) { S.stopPaid = S.stopN; qs.safe = (qs.safe || 0) + B.stopSafe * st; }
    if (Object.keys(qs).length) { A.fx(qs); lines.push(T.auditStop); }
    if (lines.length) A.queue({ kind: 'note', head: T.auditHead, text: lines.slice(0, 3).join(' ') + (lines.length > 3 ? ' 그 밖에도 ' + (lines.length - 3) + '건이 더 지적되었습니다.' : '') });
    else A.news(T.auditClean, 'info');
  }

  /* ---------- 흐름 ---------- */
  H.start = function (S, A) {
    S.gv = 2; // v28: 새 목표
    S.lean = {}; S.leanN = {}; S.passes = []; S.found = 0; S.foundLate = 0; S.stopN = 0; S.stopPaid = 0;
    S.nameAt = {}; S.home = 'one'; S.pmDebt = 0; S.ev = []; S.job = null; S.job0 = null;
    bind(S);
    if (ENV.SEMI_JOB && JOBS[ENV.SEMI_JOB]) setJob(S, ENV.SEMI_JOB);
    else S.queue.unshift({ kind: 'custom', id: 'job', data: {} });
  };
  H.yearOpen = function (S, A) {
    bind(S);
    Object.keys(S.flags).forEach(function (f) { if (/^y_|^st\d$|^w_|^calm$/.test(f)) delete S.flags[f]; });
    var y = yearOf(S), ph = y <= 2 ? 0 : y <= 6 ? 1 : y <= 12 ? 2 : y <= 20 ? 3 : 4;
    S.flags['st' + ph] = true;
    if (S.si === 0) S.flags.calm = true;
    if (S.job) S.nameAt[S.si] = stName(S.si);
    S.yr.dual = 0; S.yr.blame = 0; S.yr.blameW = 12 + Math.floor(A.rnd() * 22); S.yr.passT = 0; S.yr.pass = 0; S.yr.evals = 0; S.yr.downs = 0;
    S.ev = [];
    if (S.si > 0) S.openLines.push([T.jobNow, jb(S).name]);
    if (S.si > FORK_SI && !S.path) A.queue({ kind: 'cross' });
  };
  H.tut = function (S, t, A) { if (S.tut >= P.TUTORIAL.length && D.TUTORIAL_DONE) A.news(D.TUTORIAL_DONE, 'good'); };
  H.task = function (S, t, mode, A) { bind(S); onTask(S, A, t, mode); };
  H.week = function (S, A) {
    bind(S);
    S.lowUsed = S.lowUsed || []; S.queue.forEach(function (q) { if (q.kind === 'low' && !q.t) { q.t = lowText(D.LOW.filter(function (l) { return l.res === q.id; })[0], S); S.lowUsed.push(q.t); } });
    var y = yearOf(S), j = jobOf(S);
    // 다음 주 근무에 따라 오는 일이 달라진다
    var nx = shiftAt(S, S.w + 1), wk = D.SHIFT[j].weeks[nx];
    delete S.flags.w_night; delete S.flags.w_trip; delete S.flags.w_flex;
    if (wk.night) S.flags.w_night = true; else if (nx === 'trip') S.flags.w_trip = true; else if (nx === 'flex') S.flags.w_flex = true;
    if (S.flags.calm && S.w >= 4 + 13) delete S.flags.calm;
    if (S.si === 0 && B.eduWeeks.indexOf(S.w) >= 0) A.spawn('edu'); // 1년차 교육 일정
    // 설비: 미룬 정기 점검이 장비 정지로
    if (j === 'eq' && S.pmDebt > 0 && !S.sick && A.rnd() < S.pmDebt * B.pmBreak) {
      S.pmDebt = Math.max(0, S.pmDebt - 2); S.yr.downs = (S.yr.downs || 0) + 1; A.spawn('down'); A.news(T.pmNews, 'bad');
    }
    // 공정: 평가 결과
    var keep = [];
    (S.ev || []).forEach(function (e) {
      if (e.at > S.w) { keep.push(e); return; }
      S.yr.evals = (S.yr.evals || 0) + 1;
      if (e.quick && A.rnd() < B.flipP) { A.fx({ out: -3 }); A.spawn('cond'); A.news(T.evalFlip, 'bad'); }
      else { A.fx(e.quick ? { out: 2 } : { safe: 2, out: 2, skill: 1 }); A.news(T.evalOk, 'good'); }
    });
    S.ev = keep;
    // CS: 놓친 고객 호출
    S.tasks.forEach(function (t) { if (t.over && t.k === 'call' && !t.dq) { t.dq = 1; addDown(S, A, B.downMiss); } });
    // 동기 서의 이직 소식(6년차 30주, 서 이야기가 읽음)
    if (y === 6 && S.w === K.w0(30) && !S.fired.seo) { S.fired.seo = 1; if (A.rnd() < 0.4) { S.flags.seoQuit = true; A.news(T.seoQuit, 'info'); } }
    var free = !S.queue.length && !S.sick && !A.tutOn();
    if (free && !S.path && S.si === FORK_SI && S.w > P.CROSS.week) { A.queue({ kind: 'cross' }); free = false; } // 쉬는 동안 갈림길 주가 지나갔으면
    if (free && tryDual(S, A)) free = false;
    if (free && tryBlame(S, A)) free = false;
    if (free && y >= 6 && !S.fired['d:x_body'] && S.w >= 5 && (S.collapses || 0) >= 2) { S.fired['d:x_body'] = 1; A.queue({ kind: 'dilemma', id: 'x_body' }); }
    if (y >= B.auditFrom && S.w === K.w0(B.auditWeek)) audit(S, A);
  };
  H.dilemmaDone = function (S, d, a, A) {
    var c = d.choices && d.choices[a || 0]; if (!c) return;
    if (c.pass) addPass(S, c.pass.what, c.pass.p);
    if (c.stop) addStop(S, A, c.stopFx);
    if (c.home) S.home = c.home;
    if (c.flag && /^y_/.test(c.flag)) S.flags['was_' + c.flag.slice(2)] = true;
    if (c.end) setEnd(S, c.end);
  };
  H.cross = function (S, p, A) {
    if (p.id !== 'move') return;
    S.job0 = S.job; S.job = D.MOVE_TO[S.job] || 'eq'; S.pmDebt = 0; S.ev = []; S.flags.y_moved = true;
    S.nameAt[S.si] = stName(S.si);
    A.news(fill(T.moveNews, { job: JOBS[S.job].name }), 'year');
  };
  H.yearClose = function (S, A) {
    var y = yearOf(S);
    if (S.si === 0) { S.soloOk = S.yr.goal === 'ok'; A.news(S.soloOk ? T.soloOk : T.soloLate, S.soloOk ? 'good' : 'info'); }
    if (S.res.team >= 70) S.flags.thanks = true;
    if ((S.foundLate || 0) >= B.foundEnd && y >= B.endFrom) { S.endKind = null; setEnd(S, 'accident'); }
    if (S.si >= STAGES.length - 1 && !S.endKind) S.endKind = endKindOf(S);
  };
  H.skip = function (S, n, info, lines, habit, A) {
    if (!n) return;
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (s && s.fx && s.fx.skill) S.res.skill += Math.round(s.fx.skill * (0.3 + (habit.care || 0.5) * 0.9));
    var pay = P.MORE && P.MORE.WALLET ? Math.round(P.MORE.WALLET.perYear(S) * B.skipCoin * n) : 0;
    if (pay) S.coin = Math.round((S.coin || 0) + pay);
    ['edu', 'imp', 'chk'].forEach(function (k) { S.cnt[k] = Math.round((S.cnt[k] || 0) + yrN(S, k) * 0.8 * n); });
  };

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  function letOk(x, S) { var y = yearOf(S); return !(x.y && (y < x.y[0] || y > x.y[1])) && !(x.j && [].concat(x.j).indexOf(S.job) < 0); }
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
        if (tag === 'pass') return (S.yr.pass || 0) >= 2;
        return true;
      } });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  function jobRow(S) {
    var j = jobOf(S);
    if (j === 'op') return [T.chk, yrN(S, 'chk') + '건'];
    if (j === 'eq') return [T.pmDebt, (S.pmDebt || 0) + '건'];
    if (j === 'pe') return [T.evalWait, (S.ev || []).length + '건'];
    return [T.downNow, yrN(S, 'down') + '시간'];
  }
  H.yearRows = function (S) {
    return [[T.jobNow, jb(S).name], [T.yearDone, (S.yr.good || 0) + '건'], [T.yearStop, yrN(S, 'stop') + '번'], [T.yearPass, (S.yr.pass || 0) + '건'], jobRow(S)];
  };
  H.yearLine = function (S) {
    if (S.yr.rest === true) return T.restYearMark;
    var p = S.path && find(paths, S.path);
    return [jb(S).name, p && p.name].filter(Boolean).join(' · ');
  };
  function endJob(S) { return { job: jb(S).name, job0: S.job0 ? JOBS[S.job0].name : jb(S).name, y: S.endY || yearOf(S), n: S.found || 0 }; }
  H.title = function (S) {
    var k = endKindOf(S), t = D.ENDT[k];
    if (t && typeof t === 'object') t = t[S.job0 || jobOf(S)];
    return fill(t || '', endJob(S));
  };
  H.endInfo = function (S) {
    var k = endKindOf(S), o = endJob(S), e = END[k];
    if (e && typeof e === 'object') e = e[(k === 'quit' || k === 'burn') ? jobOf(S) : (S.job0 || jobOf(S))]; // v23: 일찍 끝난 판은 그때 직군의 글
    var L = [], sn = S.stopN || 0, pn = (S.passes || []).length;
    if (S.flags && S.flags.lastStop) L.push(END.lastStop);
    L.push(sn ? fill(END.stopN, { n: sn }) : END.stop0);
    if (pn) L.push(fill(END.passN, { n: pn }));
    if (S.rests.length === 1) L.push(END.rest1); else if (S.rests.length >= 2) L.push(fill(END.restN, { n: S.rests.length }));
    /* v24: 결말 글 = 길 결말 첫 문장 + 그 판에서 있었던 일(시작 조건·큰 선택·줄기·사람·올해 사정). 조각은 dilemmas.js D.END_BITS */
    var C1 = C0 || root.FPCore;
    return { head: T.endHead, text: K.endCompose(P, S, { bits: D.END_BITS || [], path: fill(e || '', o), fill: function (t) { return C1 ? C1.vFill(P, S, t) : t; }, who0: '' }), lines: L.slice(0, 2),
      rows: [[T.jobNow, jb(S).name + (S.job0 ? ' (' + T.jobFirst + ' ' + JOBS[S.job0].name + ')' : '')], [T.stop, sn + '번'], [T.passN, pn + '건'], [T.foundN, (S.found || 0) + '건'],
        [T.edu, Math.round(S.cnt.edu || 0) + '건'], [T.imp, Math.round(S.cnt.imp || 0) + '건'], [T.restYears, S.rests.length + ''], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'out', 'safe', 'team']; };
  H.growth = function (S) {
    bind(S);
    var p = S.path && find(paths, S.path);
    var rows = [[T.jobNow, jb(S).name + (p ? ' · ' + p.name : '')], [T.skill, lv(S) + T.stage], [T.edu, Math.round(S.cnt.edu || 0) + '건']];
    if ((S.cnt.imp || 0) >= 1) rows.push([T.imp, Math.round(S.cnt.imp) + '건']);
    if (jobOf(S) === 'cs' && (S.cnt.eng || 0) >= 1) rows.push([T.eng, Math.round(S.cnt.eng) + '']);
    rows.push(jobRow(S), [T.stop, Math.round(S.cnt.stop || 0) + '번'], [T.passN, (S.passes || []).length + '건']);
    if (S.found) rows.push([T.foundN, S.found + '건']);
    return rows;
  };
  H.sceneState = function (S) {
    bind(S);
    var sc = Object.assign({}, S.scene), cn = S.cnt || {}, y = S.res ? yearOf(S) : 1, j = jobOf(S);
    sc.job = j; sc.stage = S.si || 0; sc.year = y; sc.level = S.res && S.res.skill !== undefined ? lv(S) : 1;
    if (S.path) sc.path = S.path;
    sc.room = isLead(S) ? 'lead' : { op: 'bay', eq: 'eqroom', pe: 'office', cs: 'vendor' }[j];
    sc.home = S.home === 'fam' ? 'fam' : 'one';
    sc.kids = sc.home === 'fam' ? (y >= 12 ? 2 : y >= 6 ? 1 : 0) : 0;
    sc.lead = isLead(S) ? 1 : 0; sc.senior = S.si >= 4 ? 1 : 0;
    sc.shift = S.res ? shiftAt(S, S.w || 0) : D.SHIFT[j].cycle[0];
    sc.calls = Math.min(6, (S.tasks || []).length);
    sc.stops = Math.min(6, Math.round(cn.stop || 0));
    sc.pmDebt = Math.min(6, S.pmDebt || 0);
    sc.evals = Math.min(6, (S.ev || []).length);
    sc.down = Math.min(6, Math.ceil((S.yr ? yrN(S, 'down') : 0) / 3));
    sc.mateQuit = S.flags && S.flags.seoQuit ? 1 : 0;
    D.SCENE.forEach(function (o) {
      var wh = o.when; if (!wh) return;
      if ((wh.edu && (cn.edu || 0) >= wh.edu) || (wh.imp && (cn.imp || 0) >= wh.imp) || (wh.lv && sc.level >= wh.lv) || (wh.flag && (S.flags || {})[wh.flag])) sc[o.id] = 1;
    });
    return sc;
  };

  /* ---------- 올해 목표 ---------- */
  function gOf(id, S, src) {
    var g = (src || D.GOALS)[id], x = g[jobOf(S)] || g.all || g[(S && S.path) || 'deep'] || g.deep;
    return Object.assign({}, x, { text: fill(x.text, names(S)) });
  }
  function gCur(g, S) {
    if (g.kind === 'res') return S.res[g.id];
    if (g.kind === 'lv') return lv(S);
    if (g.kind === 'solo') return S.res.safe >= 40 ? (S.cnt.edu || 0) : Math.min(g.target - 1, S.cnt.edu || 0);
    if (g.kind === 'yr') return yrN(S, g.id);
    if (g.kind === 'cnt') return Math.floor(S.cnt[g.id] || 0);
    if (g.kind === 'debt') return (S.pmDebt || 0) <= g.max ? 1 : 0;
    if (g.kind === 'evals') return S.yr.evals || 0;
    if (g.kind === 'max') return (g.id === 'down' ? yrN(S, 'down') : (S.yr.downs || 0)) <= g.max ? 1 : 0;
    return 0;
  }
  P.GOALS = {};
  Object.keys(D.GOALS).forEach(function (id) {
    P.GOALS[id] = {
      get text() { return gOf(id, cur).text; }, get target() { return gOf(id, cur).target; },
      get atEnd() { var k = gOf(id, cur).kind; return k === 'debt' || k === 'max'; },
      cur: function (S) { bind(S); return gCur(gOf(id, S), S); }
    };
  });
  /* v28: 새 판은 D.GOALS2(있는 해만), 옛 저장본은 위 P.GOALS */
  var G2C = {};
  P.goalFor = function (S, id) {
    bind(S);
    if (!S || !S.gv || !(D.GOALS2 || {})[id]) return P.GOALS[id] || null;
    var ck = id + '|' + jobOf(S) + '|' + (S.path || ''); if (G2C[ck]) return G2C[ck];
    var x = gOf(id, S, D.GOALS2);
    return (G2C[ck] = { text: x.text, target: x.target, key: x.id, cur: function (S2) { return S2.res[x.id]; } });
  };
  H.goalWhy = function (S, info) { var N = names(S); return K.goalWhy(S, info, { safe: ['품질', ''], team: [N.team || '신뢰', ''], skill: [T.skill, ''], out: [N.out || '성과', ''] }); };
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.SPOT = { lot: 'tool', check: 'tool2', alarm: 'tool', defect: 'tool2', log: 'desk', trouble: 'tool', pm: 'tool2', part: 'rack', vend: 'meet', hist: 'desk', preq: 'meet', down: 'tool',
    res: 'desk', split: 'rack', meet: 'meet', cond: 'desk', ana: 'door', rep: 'board', call: 'tool', cpm: 'tool2', srep: 'desk', stock: 'rack', hq: 'desk', inst: 'car', edu: 'board', teach: 'meet',
    badge: 'door', gown: 'door', desk: 'desk', tool: 'tool', first: 'tool', log2: 'desk', safety: 'board', hand: 'board' };
  /* sim·결말 확인용: 첫 고비(1년차 목표를 이뤄 혼자 맡게 됨)를 넘었는가 */
  P.milestone = function (S) { return !!S.soloOk; };
  P.endKind = endKindOf;
  P.leanOf = topLean;
  P.jobOf = function (S) { return S.job0 || S.job; };

  var ROLE = { manager: 'manager', peer: 'mate', agency: 'senior', learner: 'student' };
  function moonLine(S) {
    return jobOf(S) === 'cs' ? '고객사 설비 엔지니어. 장비를 쓰는 쪽에서 장비 회사 CS 엔지니어인 나와 일합니다.' : '장비 회사 CS 엔지니어. 장비를 만든 쪽에서 우리 설비를 같이 봅니다.';
  }
  function jinLine(S) {
    var y = S && S.si !== undefined ? ST0[S.si].year : 1;
    return y < 9 ? '1~6년차에는 사내 교육에서 만난 실습생·신입입니다.' : '사내 교육에서 만난 뒤 9년차부터 내 후배로 같이 일합니다.';
  }
  var MO = root.SEMI_MORE || (isNode && (function () { try { return require('./more.js'); } catch (e) { return null; } })()) || null;
  if (MO) {
    MO = Object.assign({}, MO);
    if (MO.SHOP) MO.SHOP = MO.SHOP.map(function (x) { // v23: 근무가 다른 직군에는 쓸모없는 물건(jobs)은 그 직군 가게에 내지 않는다(엔진은 fromStage 숫자가 지금 해보다 크면 숨김)
      var y = Object.assign({}, x); delete y.jobs; if (!x.jobs) return y; var f0 = x.fromStage;
      Object.defineProperty(y, 'fromStage', { enumerable: true, get: function () { return cur && cur.job && x.jobs.indexOf(cur.job) < 0 ? 99 : f0; } });
      return y;
    });
    if (MO.ARCS) MO.ARCS = MO.ARCS.map(function (d) { return Object.assign({}, d, { choices: restCost(d.stage, null, d.choices) }); });
    if (MO.PEOPLE) MO.PEOPLE = MO.PEOPLE.map(function (p) {
      var x = Object.assign({}, p, { role: ROLE[p.role] || p.role });
      if (p.id === 'moon') Object.defineProperty(x, 'line', { enumerable: true, get: function () { return moonLine(cur); } }); // v24: 문 책임 소개는 그 판의 직군에 맞춤
      if (p.id === 'jin') Object.defineProperty(x, 'line', { enumerable: true, get: function () { return jinLine(cur); } });
      return x;
    });
    if (MO.DAYS) MO.DAYS = MO.DAYS.map(function (d) {
      var x = Object.assign({}, d);
      x.steps = d.steps.map(function (sp) {
        var y = Object.assign({}, sp), base = sp.text, tx = sp.texts; delete y.texts; delete y.text;
        Object.defineProperty(y, 'text', { enumerable: true, get: function () { return (tx && cur && tx[ST0[cur.si].id]) || base; } });
        return y;
      });
      return x;
    });
  }
  P.MORE = MO;
  // v21: 판마다 달라지는 것(엔진 VARY). keep 은 pack 코드나 창 밖에서 쓰는 딜레마라 늘 나온다
  P.VARY = { rate: 0.45, rate0: 0.7, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y1', 0.98], ['y2', 1.25]], keep: ['x_dataAsk', 'x_junior', 'x_promoExam'] }; // 갈라지는 줄기의 시작 창
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '입사 경로', opts: [
      { id: 'grad', name: '대학원 졸업 입사', text: '숙련을 갖고 시작하지만 조원과는 낯설어 조 신뢰가 낮습니다.', fx: { skill: 8, team: -5 }, prefer: ['x_studyNight', 'x_dataAsk'] },
      { id: 'tech', name: '현장 실습 출신', text: '손이 빨라 생산이 높게 시작합니다. 새 지식은 더디게 오릅니다.', fx: { out: 6 }, mod: { gainMul: { skill: 0.9 } }, prefer: ['x_glove', 'x_checkup'] },
      { id: 'other', name: '다른 업계 경력', text: '조 신뢰가 높게 시작하고 일지가 덜 힘듭니다. 품질은 낮게 시작합니다.', fx: { team: 5, safe: -5 }, mod: { cost: { log: 0.85 } }, prefer: ['x_offer4', 'x_junior'], unlock: 1 }
    ] },
    { id: 'life', name: '사는 곳과 몸', opts: [
      { id: 'near', name: '회사 근처에 삶', text: '체력이 조금 빨리 돌아옵니다. 일지·실적 입력이 더 자주 옵니다.', mod: { regen: 0.15, rate: { log: 1.15 } }, prefer: ['x_overtime', 'x_safetyEdu'] },
      { id: 'far', name: '먼 곳에서 통근', text: '체력 회복이 느립니다. 통근 중 공부로 숙련이 더 오릅니다.', mod: { regen: -0.15, gainMul: { skill: 1.1 } }, prefer: ['x_home', 'x_studyNight'] },
      { id: 'night', name: '야간 체질', text: '잠 규칙을 싸게 지킵니다. 알람 대응이 더 자주 옵니다.', mod: { regen: 0.1, cardCost: { sleep: 0.5 }, rate: { alarm: 1.2 } }, prefer: ['x_checkup', 'x_overtime'] }
    ] },
    { id: 'mate', name: '함께하는 사람들', opts: [
      { id: 'kind', name: '잘 가르쳐 주는 선배', text: '숙련과 조 신뢰가 높게 시작합니다. 생산은 덜 오릅니다.', fx: { skill: 6, team: 4 }, mod: { gainMul: { out: 0.9 } }, prefer: ['x_junior', 'x_mentorAsk'] },
      { id: 'strict', name: '엄격한 품질 담당', text: '품질이 높게 시작하지만 품질 시험이 더 자주 오고 체력 회복이 느립니다.', fx: { safe: 8 }, mod: { rate: { check: 1.2 }, regen: -0.1 }, prefer: ['x_ppe', 'x_audit'] },
      { id: 'lone', name: '조원이 적은 조', text: '생산이 높게 시작하지만 조 신뢰가 낮고, 조 신뢰가 걸린 선택의 손익이 커집니다.', fx: { out: 6, team: -4 }, mod: { rate: { lot: 1.15 } }, dlg: { team: 1.25 }, prefer: ['x_overtime', 'x_juniorQuit'] }
    ] }
  ];
  P.SITS = [
    { id: 'stable', name: '라인이 안정된 해', text: '설비 알람이 줄고 체력이 조금 빨리 돌아옵니다.', mod: { rate: { alarm: 0.85 }, regen: 0.1 } },
    { id: 'support', name: '교육 지원이 늘어난 해', text: '사내 교육 비용이 줄고 숙련이 더 오릅니다.', mod: { cardCost: { study: 0.8 }, gainMul: { skill: 1.15 } } },
    { id: 'rush', name: '주문이 몰린 해', text: '로트 운영이 늘고 체력 회복이 느립니다. 생산이 걸린 선택의 손익이 커집니다.', mod: { rate: { lot: 1.25 }, regen: -0.1 }, dlg: { out: 1.3 } },
    { id: 'short', name: '인원이 빠진 해', text: '알람 대응과 일지가 늘고 조 신뢰가 낮아집니다.', mod: { rate: { alarm: 1.15, log: 1.15 } }, start: { team: -4 } },
    { id: 'audit', name: '감사가 많은 해', text: '품질 시험과 일지가 늘지만 품질이 더 잘 오릅니다.', mod: { rate: { check: 1.3, log: 1.2 }, gainMul: { safe: 1.2 } } },
    { id: 'newproc', name: '새 공정을 들인 해', text: '교육이 자주 와 숙련이 더 오르지만 품질이 걸린 선택의 손익이 커집니다.', mod: { rate: { edu: 1.3 }, gainMul: { skill: 1.2 } }, dlg: { safe: 1.3 } }
  ];
  P.SCORE = { label: '라인을 세운 횟수', get: function (S) { return S.stopN || 0; } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  // v24: 판마다 바뀌는 사람 이름({p:역할}), 갈래 기록
  P.CAST = {
    boss: [{ name: '곽 부장님' }, { name: '추 부장님' }, { name: '도 부장님' }, { name: '마 부장님' }],
    qa: [{ name: '표 수석' }, { name: '인 수석' }, { name: '채 수석' }],
    peer: [{ name: '소 선임' }, { name: '구 선임' }, { name: '변 선임' }, { name: '남 선임' }],
    hr: [{ name: '방 담당님' }, { name: '석 담당님' }, { name: '편 담당님' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  root.SEMI_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
