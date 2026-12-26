/* 첫 촬영 묶음: tem/data.js 의 문구를 엔진 모양(engine/PACK.md)으로 엮는다. 문구는 data.js 에만 있다. */
(function (root) {
  'use strict';
  var isNode = typeof module !== 'undefined' && module.exports;
  var D = root.TEM_DATA || (isNode && require('./data.js'));
  var K = root.PACKKIT || (isNode && require('../engine/packkit.js'));
  var C0 = root.FPCore || (isNode && require('../engine/core.js'));
  var T = Object.assign({}, K.T, D.T, {
    semBody: '고른 만큼 이번 반기 주마다 체력이 더 듭니다. 세 장까지 고를 수 있습니다.',
    sickNote: '3주 쉬고 체력 50으로 돌아옵니다. 그사이 마감이 지난 일은 신뢰를 깎습니다. 한 해에 한 번만 쓸 수 있습니다.',
    leaveNote: '남은 한 해를 쉬고 체력을 채워 돌아옵니다. 올해 목표와 경력이 그대로 멈춥니다.',
    goalGood: '제대로 마친 일 {n}건', goalCert: '자격 시험 하나 합격', examNext: '시험을 준비할 차례입니다.', examLv: '자격을 따며 숙련이 크게 올랐습니다',
    keepReq: '같은 부서들과 이어 가는 평판', keepCrew: '같은 조와 이어 가는 사이',
    endReqHigh: '의뢰 부서들은 마지막 해에도 이름을 대고 시료를 맡겼습니다.', endReqLow: '마지막 몇 해는 다시 찍어 달라는 요청이 잦았습니다.',
    endRest1: '한 해는 일을 쉬어 가며 몸을 돌봤습니다.', endRestN: '일을 {n}번 쉬어 가며 여기까지 왔습니다.',
    endGoalsHigh: '해마다 세운 목표를 거의 다 이루었습니다.', endGoalsLow: '해마다 세운 목표는 자주 다음 해로 밀렸습니다.'
  }), B = Object.assign({}, D.BAL, { stages: [0, 40, 110, 220, 370, 560] }), ST = D.STAGES;
  function lv(S) { var v = S.res.skill, s = 1; B.stages.forEach(function (x, i) { if (v >= x) s = i + 1; }); return s; }
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }

  var KMOD = {
    handline: { cost: { handover: 0.7 } }, eyethick: { rate: { redo: 0.75 } }, focusfirst: { rate: { remeasure: 0.75 } },
    beamrest: { risk: 0.5 }, nap: { shiftRegen: { night: 0.8 } }, askthree: { start: { req: 5 } }, hearcolumn: { cost: { maint: 0.7 } },
    offplan: { shiftRegen: { off: 3 } }, crewchat: { due: 1 }, nametag: { rate: { redo: 0.9 } }, checkcard: { cost: { safety: 0.7 } },
    lunch: { gain: { crew: 0.2 } }
  };
  var CMOD = { sport: { shiftRegen: { night: 0.5 } }, mentor: { rate: { safety: 1.1 } } };
  var FLAGS = { studyLag: {}, sleepFixed: { shiftRegen: { night: 0.5 } }, lecturer: { gain: { crew: 0.1 } }, gaNote: {}, skipMaint: {}, cutLine: {},
    practice: { rate: { redo: 0.9 } }, boardUp: { rate: { handover: 0.9 } }, napHabit: { regen: 0.1 }, edgeEye: { rate: { redo: 0.92 } } };

  var cards = D.CARDS.map(function (c) {
    var x = Object.assign({}, c);
    x.fromStage = K.fromYear(ST, c.from || 1);
    if (CMOD[c.id]) x.mod = CMOD[c.id];
    return x;
  });
  var NEED = {
    craft: { text: T.skill + ' 4' + T.stage + ' · ' + T.certs + ' 2', now: function (S) { return lv(S) + T.stage + ' · ' + (S.certs || []).length; }, ok: function (S) { return lv(S) >= 4 && (S.certs || []).length >= 2; } },
    lead: { text: T.crew + ' 60', now: function (S) { return Math.round(S.res.crew) + ''; }, ok: function (S) { return S.res.crew >= 60; } },
    degree: { text: T.degree, now: function (S) { return D.DEGREES[S.cnt.deg || 0]; }, ok: function (S) { return !!(S.flags.enrolled || S.flags.inhouse) && (S.cnt.edu || 0) >= 20; } }
  };
  var paths = D.FORK.paths.map(function (p) {
    var x = Object.assign({}, p), m = p.mod || {}, mod = { rate: {}, gainMul: {} };
    if (m.skillRate) mod.gainMul.skill = m.skillRate;
    if (m.crewRate) mod.gainMul.crew = m.crewRate;
    if (m.eduRate) mod.gainMul.edu = m.eduRate;
    ['urgent', 'redo', 'maint', 'handover', 'remeasure', 'safety'].forEach(function (k) { if (m[k]) mod.rate[k] = m[k]; });
    x.mod = mod; x.eff = K.clean(p.eff); x.risk = K.clean(p.risk); x.gainText = K.clean(p.gain); delete x.gain; delete x.real;
    if (NEED[p.id]) x.need = NEED[p.id];
    x.events = K.timed(ST, p.events).map(function (e) { e.title = e.title || p.name; return e; });
    return x;
  });
  function stageYear(S) { return ST[S.si].year; }

  var P = {
    id: 'tem', save: 'jobtycoon.tem', T: Object.assign({}, T, { yearFmt: function (st) { return st.year + T.year; } }),
    TITLE: { title: T.title, sub: T.sub, question: T.question },
    CAL: { months: D.MONTHS, wpm: 4, vac: [], sems: [{ at: 0 }, { at: 24 }], shift: D.SHIFT },
    RES: [
      { id: 'hp', name: T.hp, icon: 'hp', max: 100, start: 100, hp: true },
      { id: 'skill', name: T.skill, icon: 'skill', max: 999, start: 0, stages: B.stages },
      { id: 'req', name: T.req, icon: 'doc', max: 100, start: 50 },
      { id: 'crew', name: T.crew, icon: 'team', max: 100, start: 50 }
    ],
    CNT: [{ id: 'shots', name: T.shots, icon: 'check', start: 0, unit: '점' }, { id: 'certs', name: T.certs, icon: 'cert', start: 0 }, { id: 'edu', name: T.edu, start: 0 }],
    STAGES: ST,
    SKIP: function (a, b) { var s = D.SKIPS.filter(function (x) { return x.from === a.year && x.to === b.year; })[0]; return s ? s.text : ''; },
    BAL: {
      goalKeep: { y3: 10, y10: 10, y15: 8, y20: 6 }, goalUp: 40,
      weekMs: B.weekMs, regen: 2.4, vacRegen: 0, stageRegen: B.stageRegen, taskDue: 6,
      pendingStress: B.pendingStress * 1.5, rates: (function () { var r = {}; Object.keys(B.rates).forEach(function (k) { r[k] = B.rates[k] * 0.8; }); return r; })(), monthBusy: B.monthBusy, overlapFrom: 4, overlapRate: 0.15,
      sickWeeks: 3, sickHp: 50, sickRegen: 14, leaveHp: B.leaveHp, leaveTo: 'year', yearHp: 75, firstBusy: 1.4,
      rateMul: 0.45, rateCap: 0.3, termGain: 1, pileAt: 2, overStress: 0, overSteps: [4, 8, 14, 22], autoWait: 3, autoGood: 70, autoRestBelow: 95, autoCards: 1, drift: { ids: ['req', 'crew'], to: 60, rate: 0.03 },
      missMul: 1.5, cardMul: 1.05, slots: 3, tutFx: { hp: -3, skill: 2 },
      low: [{ res: 'req', below: B.lowReqAt, task: 'redo', add: B.lowReqRate }, { res: 'crew', below: B.lowCrewAt, task: 'handover', add: B.lowReqRate }]
    },
    TASKS: D.TASKS,
    TUTORIAL: D.TUTORIAL,
    CARDS: cards,
    UNLOCK: { cardsFirstSem: false },
    ASSIGN: { groups: [
      { id: 'role', label: T.role, opts: D.ROLES.map(function (o) { var x = Object.assign({}, o); x.mod = { rate: o.mod || {} }; return x; }), first: 'prep', fromStage: 1, now: T.roleNow },
      { id: 'crew', label: T.crewLabel, opts: D.CREWS.map(function (o) { var x = Object.assign({}, o); x.mod = { rate: o.mod || {} }; return x; }), first: 'fast', fromStage: 1, now: T.crewNow }
    ] },
    FLAGS: FLAGS,
    WARN_EVENTS: K.warn(D.WARN_EVENTS, ['role', 'crew']),
    TERMS: D.TERMS,
    DILEMMAS: K.timed(ST, D.DILEMMAS),
    EVENTS: K.timed(ST, D.EVENTS),
    CROSS: { stage: K.stageByYear(ST, D.FORK.year), week: 4, head: T.forkHead, body: T.forkBody, paths: paths },
    KNOWHOW: D.KNOWHOW.map(function (k) { var x = Object.assign({}, k); x.mod = KMOD[k.id] || {}; return x; }).concat([K.slotKnow('plan4', '반기 계획표', '반기 카드를 네 장까지 고를 수 있습니다.')]),
    BOOK: D.BOOK,
    hooks: {}
  };

  P.DILEMMAS.forEach(function (d) { if (d.id === 'classclash') d.cond = function (S) { return !!(S.flags.enrolled || S.flags.inhouse) && !S.flags.pauseSchool; }; });
  function setChoice(id, i, c) { P.DILEMMAS.forEach(function (d) { if (d.id === id) d.choices[i] = c; }); }
  setChoice('phone', 0, { label: '찍는다', fx: { skill: 2, hp: 3 },
    out: [{ p: 0.6, fx: {}, news: '사진을 볼 때마다 그날 조건이 떠올라 다음 촬영에 도움이 되었습니다.' }, { p: 0.4, delay: 10, fx: { hp: -15, crew: -10, req: -8 }, news: '보안 점검에서 휴대폰 속 사진이 드러나 경위서를 썼습니다.', flag: 'securityWarn' }] });
  setChoice('dropped', 2, { label: '조용히 덮는다', fx: { crew: 4, hp: 2 },
    out: [{ p: 0.5, fx: {}, news: '아무 일 없이 지나갔습니다. 후배가 조금 더 가까워졌습니다.' }, { p: 0.5, delay: 6, fx: { req: -10, crew: -8 }, news: '시료가 없어졌다는 문의가 들어와 그날 일을 처음부터 설명해야 했습니다.' }] });
  var CERTW = [0, 1, 2].map(function (i) { var c = null; return function () {
    if (c) return c; var C = PAL.C;
    c = ISO.wallItem('w_cert' + i, 'R', 102 - i * 12, 30, 10, 9, ISO.framedFn(function (u, v, w, h) {
      if (v === 2 && u > 0 && u < w - 1) return C.slate4; if (v === 4 && u > 0 && u < w - 2) return C.slate4; if (u === w - 2 && v === h - 2) return C.amb2; return C.white; }, C.slate2, null));
    return c; }; });
  var H = P.hooks;
  H.start = function (S) { S.gv = 2; S.certs = []; S.yrShots = 0; }; // v28 gv: 새 목표
  H.yearOpen = function (S) {
    S.yrShots = 0; S.examTried = {};
    if (S.si > 0) S.openLines.push([T.req, Math.round(S.res.req) + ' · ' + T.keepReq], [T.crew, Math.round(S.res.crew) + ' · ' + T.keepCrew]);
    if (S.path === 'move' && !S.moved) { S.moved = 1; }
  };
  H.tut = function (S, t, A) { if (t.id === 'report') { S.cnt.shots++; S.yrShots++; } };
  H.task = function (S, t, mode, A) {
    if (t.k === 'urgent' || t.k === 'remeasure') {
      var mul = 1; if (S.path === 'lead') mul = 0.6;
      if (A.rnd() < mul) { S.cnt.shots++; S.yrShots++; }
    }
  };
  /* 자격 시험: 응시 요건을 채운 다음 단계 자격 하나 */
  function nextCert(S) {
    for (var i = 0; i < D.CERTS.length; i++) { var c = D.CERTS[i]; if (S.certs.indexOf(c.id) < 0) return c; }
    return null;
  }
  function passP(S, c) {
    var p = c.pass.base + c.pass.skill * S.res.skill;
    if (S.cards.indexOf('certstudy') >= 0) p += find(D.CARDS, 'certstudy').certBonus || 0.2;
    if (S.flags.studyLag) p -= 0.08;
    return Math.max(0.05, Math.min(0.92, p));
  }
  H.week = function (S, A) {
    var y = stageYear(S), c = nextCert(S);
    var lg = c && S.examLog && S.examLog[c.id];
    /* 두 번 연달아 건너뛴 시험은 그해 두 번째 접수(가을)에만 묻는다 */
    var quiet = lg && lg.skipRun >= 2 && c.exams.length > 1 && K.w0(c.exams[0]) === S.w;
    if (c && !quiet && c.exams.some(function (w) { return K.w0(w) === S.w; }) && (y - 1) >= c.needYears && !S.examTried[c.id + S.w]) {
      S.examTried[c.id + S.w] = 1;
      A.queue({ kind: 'custom', id: 'exam', data: { cert: c.id } });
    }
    if (S.cards.indexOf('night') >= 0 && S.cnt.edu >= 40 * (S.cnt.deg || 0) + 40 && (S.cnt.deg || 0) < D.DEGREES.length - 1) {
      S.cnt.deg = (S.cnt.deg || 0) + 1; A.news(T.degree + ' · ' + D.DEGREES[S.cnt.deg], 'good');
    }
  };
  H.custom = {
    exam: {
      view: function (S, data) {
        var c = find(D.CERTS, data.cert), lg = (S.examLog && S.examLog[data.cert]) || {}, k = (lg.go || 0) + (lg.skip || 0), tx = c.need;
        if (k === 1) tx = lg.last === 'fail' ? '지난 시험에서는 떨어졌습니다. 이번 접수 기간에 다시 응시할 수 있습니다.' : lg.last === 'pass' ? tx : '이번 접수 기간에도 시험이 열립니다. 지난번에는 건너뛰었습니다.';
        else if (k > 1) tx = '접수 안내가 다시 왔습니다. 지금까지 ' + (lg.go || 0) + '번 응시했고 ' + (lg.skip || 0) + '번 건너뛰었습니다.' + (lg.last === 'fail' ? ' 바로 앞 시험은 불합격이었습니다.' : '');
        return { title: T.examHead, tag: c.name, text: tx, real: c.real || D.CERT_REAL,
          choices: [{ label: T.examGo, fx: { hp: -4 }, note: T.examGoNote.replace('{p}', Math.round(passP(S, c) * 100)) }, { label: T.examSkip, fx: {}, note: T.examSkipNote }] };
      },
      choose: function (S, data, a, A) {
        var c = find(D.CERTS, data.cert);
        S.examLog = S.examLog || {}; var lg = S.examLog[c.id] = S.examLog[c.id] || { go: 0, skip: 0, skipRun: 0 };
        if (a === 1) { lg.skip++; lg.skipRun++; lg.last = 'skip'; return { fx: [], lines: [] }; }
        lg.go++; lg.skipRun = 0;
        A.fx({ hp: -4 });
        if (A.rnd() < passP(S, c)) {
          lg.last = 'pass';
          S.certs.push(c.id); S.cnt.certs = S.certs.length; A.fx(c.gives); A.fx({ skill: 14 }); A.news(c.name + ' · ' + T.examPass, 'good');
          S.scene.certframe = 1;
          var nx = nextCert(S);
          A.queue({ kind: 'note', head: c.name + ' · ' + T.examPass, text: T.examLv + '.' + (nx ? ' ' + nx.name + ' ' + T.examNext : '') }, true);
          return { fx: [], lines: [] };
        }
        lg.last = 'fail';
        A.news(c.name + ' · ' + T.examFail, 'bad');
        A.queue({ kind: 'note', head: c.name, text: T.examFail }, true);
        return { fx: [], lines: [] };
      }
    }
  };
  H.yearClose = function (S, A) {
    if (S.yr.rest) return;
    var r = B.shotsPerYear, lv = A.level(), base = r[0] + (r[1] - r[0]) * Math.min(1, (lv - 1) / 5);
    if (S.path === 'lead') base *= 0.6;
    var add = Math.round(base);
    S.cnt.shots += add; S.yrShots += add;
  };
  function tired(S) { return S.yr.col > 0 || S.sickUsed || (S.yr.n && S.yr.hpSum / S.yr.n < 55); }
  var LET = [];
  Object.keys(D.LETTERS).forEach(function (grp) {
    ['high', 'mid', 'low'].forEach(function (band) {
      (D.LETTERS[grp][band] || []).forEach(function (t) {
        LET.push({ text: t, ok: function (S) {
          var k = grp === 'req' ? S.res.req : S.res.crew, b = k >= 62 ? 'high' : k >= 40 ? 'mid' : 'low';
          if (b !== band) return false;
          if (grp === 'junior' && stageYear(S) < 4) return false;
          if (/얼굴이 많이 상했|일을 줄여/.test(t)) return tired(S);
          if (/바쁘셔서/.test(t)) return S.yr.cards.length >= 2 || stageYear(S) >= 10;
          return true;
        } });
      });
    });
  });
  H.letter = function (S, A) { return { head: T.letter, text: K.letter(S, A, LET) }; };
  H.yearRows = function (S) {
    return [[T.skill, lv(S) + T.stage], [T.shotsYear, (S.yr.rest ? 0 : S.yrShots) + '점'], [T.shotsSum, S.cnt.shots + '점'], [T.certs, S.certs.length ? S.certs.map(function (id) { return find(D.CERTS, id).name; }).join(' · ') : T.none], [T.degree, D.DEGREES[S.cnt.deg || 0]]];
  };
  H.yearLine = function (S) {
    var r = find(D.ROLES, S.assign.role), c = find(D.CREWS, S.assign.crew);
    return S.yr.rest ? T.restYearMark : [r && r.name, c && c.name].filter(Boolean).join(' · ');
  };
  H.skip = function (S, n, info, lines, habit, A) {
    var s = D.SKIPS.filter(function (x) { return x.from === info.from.year && x.to === info.to.year; })[0];
    if (!s) return;
    S.cnt.shots += s.shots || 0;
    lines.length = 0;
    var l0 = lv(S), sk = Math.round((s.fx.skill || 0) * (0.3 + habit.care * 0.9));
    S.res.skill += sk;
    var l1 = lv(S);
    lines.push([T.skill, l1 > l0 ? l0 + T.stage + T.from + l1 + T.stage + T.to : l1 + T.stage], [T.shotsSum, '+' + (s.shots || 0) + '점']);
    // 그사이 자격 시험: 요건을 채운 것은 한 번씩 볼 기회
    var c = nextCert(S);
    if (c && (info.to.year - 1) >= c.needYears && A.rnd() < passP(S, c) + 0.2) {
      S.certs.push(c.id); S.cnt.certs = S.certs.length; S.scene.certframe = 1; S.res.skill += 14; lines.push([T.certs, c.name]);
    }
  };
  function pathEnd(S) { var p = S.path && find(paths, S.path); return p ? { title: D.TITLES[p.id] || '', text: p.ending } : null; }
  H.title = function (S) {
    if (S.rests.length >= 3) return D.TITLES.rest;
    var pe = pathEnd(S); if (pe && pe.title) return pe.title;
    var TT = D.TITLES;
    if (S.rests.length >= 2) return TT.rest; if (S.certs.length >= 3) return TT.cert; if (S.res.req >= 70) return TT.req; if (S.res.crew >= 70) return TT.crew; if (S.res.skill >= 200) return TT.skill; return TT.even;
  };
  /* v24: 결말 글 = 길 결말 첫 문장(뼈대) + 그 판에서 있었던 일(시작 조건·큰 선택·줄기·사람·올해 사정). 조각은 data.js D.END_BITS */
  function endText(S, pe) {
    var C1 = C0 || root.FPCore;
    return K.endCompose(P, S, { bits: D.END_BITS || [], path: pe ? pe.text : '', fill: function (t) { return C1 ? C1.vFill(P, S, t) : t; },
      who0: S.res.req >= 65 ? T.endReqHigh : '' });
  }
  H.endInfo = function (S) {
    var pe = pathEnd(S);
    var L = [], g = S.hist.filter(function (h) { return h.goal === 'ok'; }).length, n = S.hist.length;
    if (S.res.req < 35) L.push(T.endReqLow); // v24: 높을 때 줄은 결말 글 사람 자리로 옮김
    if (S.rests.length === 1) L.push(T.endRest1); else if (S.rests.length >= 2) L.push(T.endRestN.replace('{n}', S.rests.length));
    if (g >= n * 0.7) L.push(T.endGoalsHigh); else if (g < n * 0.35) L.push(T.endGoalsLow);
    return { head: T.endHead, text: endText(S, pe), lines: L.slice(0, 2),
      rows: [[T.shotsSum, S.cnt.shots + '점'], [T.certs, S.certs.length + ''], [T.degree, D.DEGREES[S.cnt.deg || 0]], [T.restYears, S.rests.length + ''], [T.sickCount, S.sickTotal + '번'], [T.knowOwned, S.know.length + '장']] };
  };
  H.top = function () { return ['hp', 'skill', 'req', 'crew', 'shots']; };
  H.growth = function (S) {
    return [[T.shotsSum, S.cnt.shots + '점'], [T.certs, S.certs.length ? S.certs.map(function (id) { return find(D.CERTS, id).name; }).join(' · ') : T.none], [T.degree, D.DEGREES[S.cnt.deg || 0]], [T.edu, Math.round(S.cnt.edu || 0) + '']];
  };
  H.sceneState = function (S) {
    var sc = Object.assign({}, S.scene), y = stageYear(S);
    var lv = 1, v = S.res.skill; B.stages.forEach(function (x, i) { if (v >= x) lv = i + 1; });
    sc.stage = lv; sc.year = y;
    if (S.fired['e:firstNight']) sc.restchair = 1; if (S.cnt.shots >= 40) sc.shelf = 1; if (S.fired['e:junior']) sc.juniorDesk = 1;
    if (y >= 5) sc.teamboard = 1; if (y >= 7) sc.scope2 = 1; if (S.fired['e:autoMetro']) sc.autoMetro = 1; if (S.flags.lecturer) sc.lecturewall = 1;
    if (S.path === 'craft' && y >= 25) sc.plaque = 1;
    if (S.yr && S.yr.good + S.yr.quick > 0) sc.logboard = 1;
    // 벽걸이(엔진 ISO.wallItem): 둘째 자격증부터 액자를 하나씩 더
    var n = (S.certs || []).length; if (n >= 2) sc.wall = CERTW.slice(0, n - 1).map(function (f) { return f(); });
    return sc;
  };
  function gl(text, cur, target) { return { text: text, cur: cur, target: target }; }
  function good(S) { return S.yr.good; }
  /* 신뢰가 바닥에 닿으면 오는 면담(한 해 한 번씩) */
  P.LOW = [
    { res: 'req', below: 20, title: '의뢰 부서의 항의 메일',
      text: '의뢰 부서 파트장이 분석 일정이 계속 밀린다고 메일을 보냈습니다. 그룹장님도 참조로 들어가 있습니다.',
      choices: [{ label: '밀린 시료를 야간에 몰아서 찍는다', fx: { hp: -8, req: 20 } }, { label: '일정표를 공유하고 우선순위를 다시 정한다', fx: { crew: -3, req: 14 }, lean: 'rule' }] },
    { res: 'crew', below: 20, title: '조원들과의 면담',
      text: '조장님이 조원들과 한번 이야기해 보라고 합니다. 인수인계가 자꾸 빠진다는 말이 나왔습니다.',
      choices: [{ label: '퇴근 뒤 조원들과 밥을 먹으며 이야기한다', fx: { hp: -5, coin: -2, crew: 18 } }, { label: '인수인계 양식을 같이 고친다', fx: { req: -3, crew: 12 }, lean: 'rule' }] }
  ];
  P.GOALS = {
    y1: gl(T.req + ' 75', function (S) { return S.res.req; }, 75),
    y2: gl(T.skill + ' 122', function (S) { return S.res.skill; }, 122),
    y3: gl(T.crew + ' 75', function (S) { return S.res.crew; }, 75),
    y4: gl(T.goalGood.replace('{n}', 15), good, 15),
    y5: gl(T.goalCert, function (S) { return (S.certs || []).length - (S.yr.cnt0.certs || 0); }, 1),
    y7: gl(T.skill + ' 357', function (S) { return S.res.skill; }, 357),
    y10: gl(T.req + ' 81', function (S) { return S.res.req; }, 81),
    y15: gl(T.goalGood.replace('{n}', 15), good, 15),
    y20: gl(T.crew + ' 93', function (S) { return S.res.crew; }, 93),
    y25: gl(T.req + ' 80', function (S) { return S.res.req; }, 80)
  };
  /* v28: 새 판(S.gv 2)은 4년차·15년차의 "제대로 마친 일"(고르는 창과 무관) 대신 고르는 창이 가르는 숙련도·의뢰 신뢰. 옛 저장본은 위 목표 */
  var GK = { y1: 'req', y2: 'skill', y3: 'crew', y7: 'skill', y10: 'req', y20: 'crew', y25: 'req' }, G2 = {};
  Object.keys(P.GOALS).forEach(function (k) { G2[k] = Object.assign({}, P.GOALS[k], { key: GK[k] || '' }); });
  G2.y4 = Object.assign(gl(T.skill + ' 215', function (S) { return S.res.skill; }, 215), { key: 'skill' });
  /* v36: 새 판의 1~3년차 문턱을 조금 낮춤(서툰 사람 목표 수). 옛 저장본은 위 P.GOALS */
  G2.y1 = Object.assign(gl(T.req + ' 72', function (S) { return S.res.req; }, 72), { key: 'req' });
  G2.y2 = Object.assign(gl(T.skill + ' 115', function (S) { return S.res.skill; }, 115), { key: 'skill' });
  G2.y3 = Object.assign(gl(T.crew + ' 73', function (S) { return S.res.crew; }, 73), { key: 'crew' });
  G2.y15 = Object.assign(gl(T.req + ' 82', function (S) { return S.res.req; }, 82), { key: 'req' });
  P.goalFor = function (S, id) { return (S && S.gv ? G2[id] : P.GOALS[id]) || null; };
  H.goalWhy = function (S, info) { return K.goalWhy(S, info, { req: [T.req, ''], skill: [T.skill, ''], crew: [T.crew, ''] }); };
  P.yearTitle = function (st) { return st.year + T.year; };
  P.yearLabel = function (y) { return y + T.year; };
  P.actorsShown = function (S) { return { requester: S.tasks.some(function (t) { return t.k === 'urgent' || t.k === 'remeasure'; }) }; };
  P.night = function (S) { var sh = S && P.CAL.shift.cycle[S.w % 4]; return sh === 'night'; };

  // 4차: 지갑·가게·사람·주말·행사 날·사진첩(내용은 TEM_MORE, 없으면 꺼짐)
  P.MORE = root.TEM_MORE || null;
  // 9차: 딜레마 손익 배율(체력 밖 수치 ×dlgMul, 체력 손실 ×dlgHp), 뒤 해일수록 신뢰가 가운데로 빨리 돌아옴. 목표 문턱은 v13 측정으로 맞춤
  P.BAL.dlgMul = 2.4; P.BAL.dlgHp = [[P.STAGES[4].id, 1.4]];
  if (P.BAL.drift) P.BAL.drift.late = [[P.STAGES[Math.floor(P.STAGES.length / 2)].id, 0.05]];
  // v21: 판마다 달라지는 것(엔진 VARY). keep 은 pack 코드나 창 밖에서 쓰는 딜레마라 늘 나온다
  P.VARY = { rate: 0.45, rate0: 0.7, days: 0.5, jitter: 2, dlgK: 1.2, weekK: [['y2', 1.2]], keep: ['dropped', 'phone', 'classclash', 'junior', 'maintday', 'expect', 'eds'] };
  P.T.startHead = '이번 판';
  P.START_AXES = [
    { id: 'way', name: '입사한 길', opts: [
      { id: 'special', name: '특성화고 졸업 입사', text: '기초가 있어 시편 다시 깎기가 줄지만 조원과는 서먹합니다.', fx: { skill: 2, crew: -5 }, mod: { rate: { redo: 0.85 } }, prefer: ['thick', 'eds'] },
      { id: 'general', name: '일반고 졸업 입사', text: '처음이라 시편이 자주 틀어집니다. 대신 체력이 조금 빨리 돌아옵니다.', mod: { regen: 0.1, rate: { redo: 1.15 } }, prefer: ['expect', 'admit'] },
      { id: 'moved', name: '다른 회사를 거쳐 온', text: '의뢰 부서와는 익숙해 급한 의뢰가 가볍지만 숙련은 처음부터입니다.', fx: { req: 5 }, mod: { cost: { urgent: 0.85 }, gainMul: { skill: 0.99 } }, prefer: ['handgap', 'queue'] }
    ] },
    { id: 'life', name: '사는 곳', opts: [
      { id: 'dorm', name: '회사 기숙사', text: '쉬기 편하고 조원과 가깝습니다. 인수인계 일지가 더 자주 옵니다.', fx: { crew: 4 }, mod: { regen: 0.15, rate: { handover: 1.2 } }, prefer: ['handgap', 'phone'] },
      { id: 'home', name: '부모님 집에서 출퇴근', text: '야간 수업 부담이 적지만 출퇴근이 길어 체력이 천천히 돌아옵니다.', mod: { regen: -0.15, cardCost: { night: 0.9 } }, prefer: ['sleep', 'offsub'] },
      { id: 'study', name: '진학을 준비하는 중', text: '야간 수업 카드가 싸지만 체력이 천천히 돌아오고 숙련 관련 손익이 커집니다.', mod: { regen: -0.15, cardCost: { night: 0.8 } }, dlg: { skill: 1.2 }, prefer: ['nightclass', 'admit'] }
    ] },
    { id: 'mate', name: '처음 맡은 사수', opts: [
      { id: 'strict', name: '깐깐한 사수', text: '숙련을 조금 갖고 시작하지만 조원과는 어색합니다. 시편 다시 깎기가 늘어납니다.', fx: { skill: 1, crew: -5 }, mod: { rate: { redo: 1.15 } }, prefer: ['thick', 'hole'] },
      { id: 'kind', name: '마음 편한 사수', text: '조원 신뢰가 오르지만 숙련이 조금 천천히 오릅니다.', fx: { crew: 6 }, mod: { gainMul: { skill: 0.98 } }, avoid: ['dropped'], prefer: ['engineer', 'expect'] },
      { id: 'shift', name: '조장이 자주 바뀌는 조', text: '인수인계 일지가 가볍지만 자주 오고, 조원 관련 선택의 손익이 커집니다.', mod: { rate: { handover: 1.25 }, cost: { handover: 0.8 } }, dlg: { crew: 1.2 }, prefer: ['leader', 'handgap'], unlock: 1 }
    ] }
  ];
  P.SITS = [
    { id: 'fewreq', name: '의뢰가 적은 해', text: '급한 의뢰가 덜 옵니다. 대신 조금 한가해 숙련이 천천히 오릅니다.', mod: { rate: { urgent: 0.8 }, gainMul: { skill: 0.95 } } },
    { id: 'newgear', name: '장비가 새로 정비된 해', text: '장비 소모품이 넉넉합니다. 점검이 가볍고 숙련이 조금 더 오릅니다.', mod: { cost: { maint: 0.85 }, gainMul: { skill: 1.1 } } },
    { id: 'rush', name: '급한 의뢰가 몰린 해', text: '의뢰가 한꺼번에 들어옵니다. 급한 의뢰가 자주 오고 의뢰 부서 신뢰가 걸린 선택의 손익이 커집니다.', mod: { rate: { urgent: 1.3 } }, dlg: { req: 1.3 } },
    { id: 'stops', name: '장비가 자주 서는 해', text: '장비 고장이 잦습니다. 장비 점검이 자주 오고 체력도 더 듭니다.', mod: { rate: { maint: 1.3 }, cost: { maint: 1.1 } } },
    { id: 'audits', name: '안전 점검이 잦은 해', text: '안전 교육이 자주 있습니다. 힘들지만 조원 신뢰가 조금 더 오릅니다.', mod: { rate: { safety: 1.3 }, gainMul: { crew: 1.1 } } },
    { id: 'rookies', name: '신입이 많이 들어온 해', text: '신입이 늘어 조원 신뢰가 조금 오른 채 시작하지만 인수인계 일지가 더 자주 옵니다.', start: { crew: 4 }, mod: { rate: { handover: 1.2 } } }
  ];
  P.SCORE = { label: '찍은 시료', get: function (S) { return S.cnt.shots || 0; } }; // v25 계정 기록의 대표 수치(순위: 이룬 목표 수 다음)
  // v24: 판마다 바뀌는 사람 이름({p:역할}), 갈래 기록
  P.CAST = {
    leader: [{ name: '한 조장님' }, { name: '노 조장님' }, { name: '안 조장님' }],
    senior: [{ name: '윤 선배' }, { name: '허 선배' }, { name: '서 선배' }],
    eng: [{ name: '이 책임님' }, { name: '최 책임님' }, { name: '한 책임님' }],
    junior: [{ name: '정 사원' }, { name: '류 사원' }, { name: '송 사원' }],
    req: [{ name: '박 대리' }, { name: '신 대리' }, { name: '구 대리' }],
    mate: [{ name: '강 사원' }, { name: '오 사원' }, { name: '남 사원' }]
  };
  P.BRANCHES = D.BRANCHES || null;
  root.TEM_PACK = P;
  if (isNode) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
