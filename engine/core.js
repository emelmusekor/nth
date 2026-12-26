/* N년차 공용 규칙 엔진. 화면(DOM)을 모르고, 낱말·숫자는 모두 모드 묶음(P)에서 읽는다. node 에서도 돈다.
   묶음의 모양은 engine/PACK.md 에 한 쪽으로 적어 두었다. */
(function (root) {
  'use strict';

  /* ---------- 작은 도구 ---------- */
  function rnd(S) {
    S.rs = (S.rs + 0x6D2B79F5) | 0;
    var t = S.rs;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function pick(S, a) { return a[Math.floor(rnd(S) * a.length)]; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rI(v) { return v < 0 ? -Math.round(-v) : Math.round(v); } // v18: 화면에 보이는 수치는 정수(−1.5 → −2)
  function intFx(P, fx) { if (!fx) return fx; var o = {}; Object.keys(fx).forEach(function (k) { var v = fx[k]; o[k] = (typeof v === 'number' && k !== 'coin' && isRes(P, k)) ? rI(v) : v; }); return o; } // v18: 선택지 수치를 보이는 대로 적용
  function find(arr, id) { for (var i = 0; arr && i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function hpId(P) { for (var i = 0; i < P.RES.length; i++) if (P.RES[i].hp) return P.RES[i].id; return 'hp'; }
  function lvRes(P) { for (var i = 0; i < P.RES.length; i++) if (P.RES[i].stages) return P.RES[i]; return null; }
  function isRes(P, k) { return !!find(P.RES, k); }

  var WPY = function (P) { return P.CAL.months.length * P.CAL.wpm; };
  function month(P, w) { return P.CAL.months[Math.floor(w / P.CAL.wpm)]; }
  function isVac(P, w) { return (P.CAL.vac || []).indexOf(month(P, w)) >= 0; }
  function shiftOf(P, S) {
    var sh = P.CAL.shift; if (!sh) return null;
    var k = sh.cycle[S.w % sh.cycle.length];
    var o = sh.weeks[k]; return { id: k, name: o.name, cost: o.cost, regen: o.regen, night: !!o.night || k === 'night' };
  }
  function semIdx(P, w) { var s = 0; P.CAL.sems.forEach(function (x, i) { if (w >= x.at) s = i; }); return s; }
  function level(P, S) {
    var r = lvRes(P); if (!r) return 1;
    var v = S.res[r.id], s = 1;
    for (var i = 0; i < r.stages.length; i++) if (v >= r.stages[i]) s = i + 1;
    return s;
  }
  function stageOf(P, S) { return P.STAGES[S.si]; }

  /* ---------- 효과 묶기: 노하우·카드·배정·갈림길·깃발 ---------- */
  function mods(P, S) {
    var list = [];
    S.know.forEach(function (id) { var k = find(P.KNOWHOW, id); if (k && k.mod) list.push(k.mod); });
    if (!S.sick) S.cards.forEach(function (id) { var c = find(P.CARDS, id); if (c && c.mod) list.push(c.mod); });
    (P.ASSIGN.groups || []).forEach(function (g) { var o = find(g.opts, S.assign[g.id]); if (o && o.mod) list.push(o.mod); });
    if (S.path && P.CROSS) { var p = find(P.CROSS.paths, S.path); if (p && p.mod) list.push(p.mod); }
    Object.keys(S.flags).forEach(function (f) { if (P.FLAGS && P.FLAGS[f]) list.push(P.FLAGS[f]); });
    if (P.MORE && S.deco) S.deco.forEach(function (id) { var x = find(P.MORE.SHOP, id); if (x && x.mod) list.push(x.mod); }); // 방에 들인 물건
    if (S.vary) { vStarts(P, S).forEach(function (o) { if (o.mod) list.push(o.mod); }); var vy = vSit(P, S); if (vy && vy.mod) list.push(vy.mod); } // v21: 시작 조건, 그 해의 사정
    var m = { slots: 0, rate: {}, cost: {}, regen: 0, vacRegen: 0, shiftRegen: {}, due: 0, risk: 1, gain: {}, gainMul: {}, goodBonus: {}, dueTask: {}, cardCost: {} };
    list.forEach(function (x) {
      Object.keys(x.rate || {}).forEach(function (k) { m.rate[k] = (m.rate[k] || 1) * x.rate[k]; });
      Object.keys(x.cost || {}).forEach(function (k) { m.cost[k] = (m.cost[k] || 1) * x.cost[k]; });
      Object.keys(x.gain || {}).forEach(function (k) { m.gain[k] = (m.gain[k] || 0) + x.gain[k]; });
      Object.keys(x.gainMul || {}).forEach(function (k) { m.gainMul[k] = (m.gainMul[k] || 1) * x.gainMul[k]; });
      Object.keys(x.shiftRegen || {}).forEach(function (k) { m.shiftRegen[k] = (m.shiftRegen[k] || 0) + x.shiftRegen[k]; });
      Object.keys(x.goodBonus || {}).forEach(function (k) { m.goodBonus[k] = x.goodBonus[k]; });
      Object.keys(x.cardCost || {}).forEach(function (k) { m.cardCost[k] = (m.cardCost[k] || 1) * x.cardCost[k]; });
      Object.keys(x.dueTask || {}).forEach(function (k) { m.dueTask[k] = (m.dueTask[k] || 0) + x.dueTask[k]; });
      m.slots += x.slots || 0;
      m.regen += x.regen || 0; m.vacRegen += x.vacRegen || 0; m.due += x.due || 0;
      if (x.risk) m.risk *= x.risk;
    });
    return m;
  }

  /* ---------- v21: 판마다 달라지는 것(변주) ----------
     P.VARY(없으면 기본값, false 면 끔) = { rate: 대표 해마다 보이는 딜레마 비율, min: 해마다 최소 수, people: 한 판에 나오는 사람 수,
       days: 행사 날 비율, jitter: 홀로 선 딜레마 주 흔들기(±주), keep: [늘 나오는 창 id], weekK: 한 주 길이 배율(새 판만),
       keepOut(v36): true 면 keep·prefer·첫 창은 비율 셈 밖에 두고 나머지 창에서 비율만큼 뽑음(keep 이 많은 해에 뽑히는 창이 0개가 되지 않게) }
     P.START_AXES = [{id, name, opts:[{id, name, text, fx, mod, prefer[], avoid[], unlock(끝낸 판 수)}]}] 시작 조건: 축마다 하나씩 판마다 뽑힘(직전 판 조합은 피함)
     P.SITS = [{id, name, text, mod, dlg{수치: 배율}, start{수치: +}, cond(S)}] 그 해의 사정(둘째 대표 해부터 해마다 하나)
     P.CAST = {역할: [{name, mul{수치: 배율}}]} 글의 {p:역할} 자리에 판마다 다른 사람(창에 cast: 역할)
     옛 저장본(S.vary 없음)은 예전 그대로 돈다. 계획은 S.vary 에 저장되어 이어 하면 같은 전개가 된다. */
  function V(P) { return P.VARY === false ? null : (P.VARY || {}); }
  function vKeyOf(kind, id) { return ({ dilemma: 'd', event: 'e', arc: 'a', day: 'y', pathEvent: 'p' }[kind] || kind) + ':' + id; }
  function vSets(x) { var o = []; function c(y) { if (!y) return; if (y.flag) o.push(y.flag); if (y.fx && y.fx.flag) o.push(y.fx.flag); (y.out || []).forEach(function (u) { if (u.flag) o.push(u.flag); if (u.fx && u.fx.flag) o.push(u.fx.flag); }); } c(x); (x.choices || []).forEach(c); (x.steps || []).forEach(function (s) { (s.choices || []).forEach(c); }); return o; }
  function vFns(d) { var o = []; if (typeof d.cond === 'function') o.push(d.cond); (d.alt || []).forEach(function (a) { if (typeof a.when === 'function') o.push(a.when); }); (d.choices || []).forEach(function (c) { if (typeof c.when === 'function') o.push(c.when); }); (d.steps || []).forEach(function (s) { (s.choices || []).forEach(function (c) { if (typeof c.when === 'function') o.push(c.when); }); }); return o; }
  /* 깃발 → 그 깃발을 놓을 수 있는 창 열쇠 목록(묶음마다 한 번) */
  function vSrc(P) {
    if (P._vsrc) return P._vsrc;
    var o = {}, M = P.MORE || {}, stg = {};
    function add(key, x) { if (x.stage !== undefined && x.stage !== null && x.stage !== 'never') stg[key] = sidx(P, x.stage); vSets(x).forEach(function (f) { (o[f] = o[f] || []).indexOf(key) < 0 && o[f].push(key); }); }
    P._vstg = stg;
    (P.DILEMMAS || []).forEach(function (d) { add('d:' + d.id, d); });
    (P.EVENTS || []).forEach(function (d) { add('e:' + d.id, d); });
    (M.ARCS || []).forEach(function (d) { add('a:' + d.id, d); });
    (M.DAYS || []).forEach(function (d) { add('y:' + d.id, d); });
    if (P.CROSS) P.CROSS.paths.forEach(function (p) { (p.events || []).forEach(function (d) { add('p:' + d.id, d); }); });
    P._vsrc = o; return o;
  }
  /* 지금 상태에서 창의 조건·글 바꾸기가 읽는 깃발(읽는 것을 기록하는 대리 객체로 한 번 돌려 봄) */
  function vReads(P, S, d) {
    var acc = {}, fns = vFns(d); if (!fns.length || typeof Proxy === 'undefined') return acc;
    var real = S.flags;
    S.flags = new Proxy(real, { get: function (t, k) { if (typeof k === 'string') acc[k] = 1; return t[k]; } });
    try { fns.forEach(function (fn) { try { fn(S); } catch (e) {} }); } finally { S.flags = real; }
    return acc;
  }
  /* 이 판에서 이 창을 낼지: 계획에서 빠졌거나, 읽는 깃발을 놓을 창이 모두 빠졌으면 내지 않는다(앞 창 없이 그 결과를 말하지 않게) */
  function vGate(P, S, key, d) {
    var v = S.vary; if (!v) return true;
    if (v.drop[key]) return false;
    var src = vSrc(P), rd = vReads(P, S, d), dead = v.dead || {}, stg = P._vstg || {};
    // 놓는 창이 이 판에서 빠졌거나(drop·dead), 그 해가 이미 지났는데 나오지 않았으면 "없음"
    function gone(k) { return v.drop[k] || dead[k] || (stg[k] !== undefined && stg[k] < S.si && !S.fired[k] && !S.fired[k + ':' + stg[k]]); }
    for (var f in rd) {
      var s = src[f]; if (!s || !s.length) continue;
      if (s.some(function (k) { return v.drop[k] || dead[k]; }) && s.every(gone)) { v.dead = dead; dead[key] = 1; return false; } // 빠진 창 때문에 앞뒤가 끊기는 경우만(예전 판에서도 생기던 경우는 그대로)
    }
    return true;
  }
  function vWeek(S, key, w) { var v = S.vary; return v && v.wk && v.wk[key] !== undefined ? v.wk[key] : w; }
  /* 시작 조건: P.START_AXES = [{id, name, opts:[{id, name, text, fx, mod, prefer[], avoid[], unlock}]}]. 축마다 하나씩 뽑힌 것 */
  function vStarts(P, S) { var v = S.vary, o = []; if (!v || !v.starts) return o; (P.START_AXES || []).forEach(function (ax) { var x = find(ax.opts, v.starts[ax.id]); if (x) o.push(x); }); return o; }
  function vStart(P, S) { return vStarts(P, S)[0] || null; }
  function vSit(P, S) { return S.vary && S.vary.sitNow ? find(P.SITS, S.vary.sitNow) : null; }
  function shuffleIn(S, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd(S) * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* 한 판의 계획: 어떤 딜레마·사람·행사 날이 빠지는지, 홀로 선 딜레마의 주 */
  function vPlan(P, S) {
    var Vc = V(P), v = S.vary; if (!Vc || !v) return;
    var keep = {}; (Vc.keep || []).forEach(function (id) { keep[id] = 1; });
    var prefer = {}, avoid = {};
    vStarts(P, S).forEach(function (st) { (st.prefer || []).forEach(function (id) { prefer[id] = 1; }); (st.avoid || []).forEach(function (id) { avoid[id] = 1; }); });
    var rate = Vc.rate === undefined ? 0.6 : Vc.rate, mn = Vc.min === undefined ? 2 : Vc.min, drop = {}, src = vSrc(P), setters = {};
    Object.keys(src).forEach(function (f) { src[f].forEach(function (k) { setters[k] = 1; }); });
    // 대표 해마다 딜레마(고르는 사건 포함)
    var by = {}, first = null;
    (P.DILEMMAS || []).forEach(function (d) { if (d.vfix || d.stage === undefined || d.stage === 'never' || sidx(P, d.stage) >= P.STAGES.length) return; (by[d.stage] = by[d.stage] || []).push({ k: 'd:' + d.id, id: d.id, d: d }); });
    (P.EVENTS || []).forEach(function (e) { if (!e.choices || e.stage === undefined) return; (by[e.stage] = by[e.stage] || []).push({ k: 'e:' + e.id, id: e.id, d: e }); });
    var s0 = (by[P.STAGES[0].id] || []).slice().sort(function (a, b) { return a.d.week - b.d.week; }); if (s0[0]) first = s0[0].k; // 첫 해 첫 딜레마(안내 중에 오는 것)는 늘 나온다
    Object.keys(by).forEach(function (sg) {
      var L = by[sg], n = L.length, fx = Vc.keepOut ? L.filter(function (x) { return keep[x.id] || prefer[x.id] || x.k === first; }).length : 0; // v36 keepOut: 늘 나오는 창은 비율 밖에 두고 나머지에서 비율만큼 뽑음
      var want = Math.min(n, fx + Math.max(mn, Math.round((n - fx) * (sg === P.STAGES[0].id && Vc.rate0 !== undefined ? Vc.rate0 : rate)))); // rate0: 첫 해만 다른 비율(손 뗀 판의 첫 해 길이를 지키려고)
      var cand = shuffleIn(S, L.filter(function (x) { return !keep[x.id] && !prefer[x.id] && x.k !== first; }));
      cand.forEach(function (x) { if (avoid[x.id]) { drop[x.k] = 1; n--; } });
      cand = cand.filter(function (x) { return !avoid[x.id]; });
      while (n > want && cand.length) { drop[cand.shift().k] = 1; n--; }
    });
    // 사람: 한 판에 나오는 사람 수
    var M = P.MORE || {}, PE = (M.PEOPLE || []).map(function (p) { return p.id; }), keepWho = {};
    (M.ARCS || []).forEach(function (a) { if (keep[a.id]) keepWho[a.who] = 1; });
    var np = Vc.people === undefined ? PE.length - 1 : Vc.people, pc = shuffleIn(S, PE.filter(function (id) { return !keepWho[id]; })), offP = [];
    while (PE.length - offP.length > np && pc.length) offP.push(pc.shift());
    (M.ARCS || []).forEach(function (a) { if (offP.indexOf(a.who) >= 0) drop['a:' + a.id] = 1; });
    // 행사 날
    var DY = (M.DAYS || []).filter(function (d) { return !keep[d.id]; }), dr = Vc.days === undefined ? 0.6 : Vc.days, nd = DY.length - Math.round(DY.length * dr);
    shuffleIn(S, DY.slice()).slice(0, Math.max(0, nd)).forEach(function (d) { drop['y:' + d.id] = 1; });
    // 홀로 선 딜레마(깃발을 놓지도 읽지도 않음)는 같은 반기 안에서 ±jitter 주 흔든다(첫 해 빼고)
    var J = Vc.jitter === undefined ? 2 : Vc.jitter, wk = {}, sems = P.CAL.sems, W = WPY(P);
    if (J > 0) (P.DILEMMAS || []).forEach(function (d) {
      var k = 'd:' + d.id; if (drop[k] || d.stage === P.STAGES[0].id || d.stage === 0 || setters[k] || vFns(d).length || typeof d.week !== 'number') return;
      var lo = 1, hi = W - 2; sems.forEach(function (x, i) { if (d.week >= x.at) { lo = Math.max(1, x.at + 1); hi = Math.min(W - 2, (sems[i + 1] ? sems[i + 1].at : W) - 2); } });
      var nw = clamp(d.week + Math.round((rnd(S) * 2 - 1) * J), lo, Math.max(lo, hi)); if (nw !== d.week) wk[k] = nw;
    });
    // 사람 끼우기: 역할마다 한 사람
    var cast = {}; Object.keys(P.CAST || {}).forEach(function (r) { var L = P.CAST[r]; if (L && L.length) cast[r] = Math.floor(rnd(S) * L.length); });
    v.drop = drop; v.wk = wk; v.offP = offP; v.cast = cast; v.planned = 1;
  }
  /* 그 해의 사정: 둘째 대표 해부터 해마다 하나. 한 판 안에서는 다 쓸 때까지 겹치지 않고, 바로 앞 해와는 늘 다르다 */
  function vYear(P, S) {
    var v = S.vary; if (!v) return; v.sitNow = null;
    var Vc = V(P) || {}; if (!P.SITS || !P.SITS.length || S.si < (Vc.sitFrom === undefined ? 1 : Vc.sitFrom)) return;
    v.sitUsed = v.sitUsed || [];
    var ok = P.SITS.filter(function (x) { return !x.cond || x.cond(S); }); if (!ok.length) return;
    var last = v.sitUsed[v.sitUsed.length - 1], fresh = ok.filter(function (x) { return v.sitUsed.indexOf(x.id) < 0; });
    if (!fresh.length) fresh = ok.filter(function (x) { return x.id !== last; });
    if (!fresh.length) fresh = ok;
    var x = fresh[Math.floor(rnd(S) * fresh.length)];
    v.sitNow = x.id; v.sitUsed.push(x.id); (v.sitLog = v.sitLog || {})[S.si] = x.id;
    if (x.start) Object.keys(x.start).forEach(function (r) { if (r === 'coin') S.coin = r1((S.coin || 0) + x.start[r]); else if (isRes(P, r)) S.res[r] = clampRes(P, r, S.res[r] + x.start[r]); });
    S.queue.unshift({ kind: 'note', head: (P.T.sitHead || '올해 사정') + ' · ' + x.name, text: x.text, sit: x.id });
    news(P, S, (P.T.sitHead || '올해 사정') + ' · ' + x.name, 'year');
  }
  /* 시작 조건 뽑기: 축마다 하나(끝낸 판 수 unlock 을 채운 것 가운데). 직전 판과 같은 조합은 다시 뽑는다.
     환경(node) 에서 o.force = {축: 조건} 이면 그것으로. 뽑은 뒤 이번 판 조건을 알려 주는 읽기 창을 맨 앞에 둔다. */
  function vDrawStarts(P, S, o) {
    var AX = P.START_AXES; if (!AX || !AX.length) return;
    var runs = S.vary.runs || 0, force = (o && o.force) || {}, last = o && o.last, pick, key, tries = 0;
    do {
      pick = {}; AX.forEach(function (ax) { var ok = ax.opts.filter(function (x) { return !x.unlock || runs >= x.unlock; }); var f = find(ok, force[ax.id]); pick[ax.id] = (f || ok[Math.floor(rnd(S) * ok.length)] || ax.opts[0]).id; });
      key = AX.map(function (ax) { return pick[ax.id]; }).join('.');
    } while (last && key === last && ++tries < 12);
    S.vary.starts = pick; S.vary.start = key;
    var rows = [];
    vStarts(P, S).forEach(function (x, i) { if (x.fx) applyFx(P, S, intFx(P, x.fx)); rows.push([AX[i].name, x.name, x.text || '']); });
    S.queue.unshift({ kind: 'note', head: P.T.startHead || '이번 판', text: '', rows: rows, origin: 1 });
    news(P, S, (P.T.startHead || '이번 판') + ' · ' + rows.map(function (r) { return r[1]; }).join(' · '), 'year');
  }
  /* {p:역할} 자리 채우기와 역할 사람의 손익 배율 */
  function vCastName(P, S, r) { var L = P.CAST && P.CAST[r], i = S && S.vary && S.vary.cast ? S.vary.cast[r] : undefined; return L && L.length ? L[i !== undefined && L[i] ? i : 0] : null; } // v24: 뽑힌 사람이 없으면(옛 저장본) 첫 사람
  function vFill(P, S, t) { if (!t || !P.CAST || String(t).indexOf('{p:') < 0) return t; return String(t).replace(/\{p:(\w+)\}/g, function (m0, r) { var c = vCastName(P, S, r); return c ? c.name : m0; }); }

  /* ---------- 상태 ---------- */
  function newGame(P, seed, o) {
    var S = {
      v: 2, pack: P.id, rs: (seed || (Date.now() & 0x7fffffff)) | 0, seed: seed || 0,
      si: 0, w: 0, res: {}, cnt: {}, tasks: [], tid: 0, tut: 0,
      cards: [], know: [], flags: {}, assign: {}, path: null,
      sick: 0, sickUsed: false, sickTotal: 0, rests: [], collapses: 0,
      fired: {}, queue: [], news: [], hist: [], yr: null, over: false, scene: {}, ended: false, later: [], used: {}
    };
    P.RES.forEach(function (r) { S.res[r.id] = r.start; });
    (P.CNT || []).forEach(function (c) { S.cnt[c.id] = c.start || 0; });
    fix(P, S);
    (P.ASSIGN.groups || []).forEach(function (g) { S.assign[g.id] = g.first || (g.opts[0] && g.opts[0].id); });
    if (V(P)) S.vary = { v: 1, seed: S.rs, runs: (o && o.runs) || 0, drop: {}, wk: {}, offP: [], cast: {} }; // v21: 새 판만(옛 저장본은 S.vary 가 없어 예전 그대로)
    if (P.hooks.start) P.hooks.start(S, api(P, S));
    yearOpen(P, S, true);
    if (S.vary) { vDrawStarts(P, S, o); vPlan(P, S); }
    return S;
  }
  /* 4차 상태: 지갑·물건·사진첩·주말 기록·사람 관계. 예전 저장에도 빈 값으로 채운다. */
  function fix(P, S) {
    if (typeof S.coin !== 'number') S.coin = 0;
    if (!S.deco) S.deco = []; if (!S.album) S.album = []; if (!S.track) S.track = {}; if (!S.rel) S.rel = {};
    if (!S.held) S.held = []; if (!S.arcLog) S.arcLog = {};
    return S;
  }
  function sidx(P, id) { for (var i = 0; i < P.STAGES.length; i++) if (P.STAGES[i].id === id) return i; return typeof id === 'number' ? id : 0; }
  /* 사진첩: 규칙 쪽은 밑 글과 날짜만 적고, 화면 쪽이 장면을 찍어 img 를 채운다(pend). */
  function photo(P, S, t, wide) {
    if (!t) return;
    S.album.push(wide ? { t: t, d: dateText(P, S), pend: 1, wide: 1 } : { t: t, d: dateText(P, S), pend: 1 });
    var withImg = S.album.filter(function (a) { return a.img || a.pend; });
    for (var i = 0; withImg.length > 24 && i < S.album.length; i++) if (S.album[i].img || S.album[i].pend) { delete S.album[i].img; delete S.album[i].pend; withImg.shift(); }
    S.albumNew = 1;
  }
  function shopList(P, S) {
    if (!P.MORE || !P.MORE.SHOP) return [];
    return P.MORE.SHOP.filter(function (x) { return sidx(P, x.fromStage || 0) <= S.si; });
  }
  function shopOpen(P, S) {
    if (S.si === 0 && S.tut < P.TUTORIAL.length) return false;
    return shopList(P, S).some(function (x) { return S.deco.indexOf(x.id) < 0 && x.price <= S.coin; });
  }
  function pushShop(P, S) { if (shopOpen(P, S) && quiet(P, S)) { S.defer = S.defer || []; if (!S.defer.some(function (q) { return q.kind === 'shop'; })) S.defer.push({ kind: 'shop' }); return; } if (shopOpen(P, S) && !S.queue.some(function (q) { return q.kind === 'shop'; })) S.queue.push({ kind: 'shop' }); }
  function buy(P, S, id) {
    var x = find(P.MORE && P.MORE.SHOP, id);
    if (!x || S.deco.indexOf(id) >= 0 || x.price > S.coin) return null;
    S.coin = r1(S.coin - x.price); S.deco.push(id);
    if (x.mod && x.mod.start) Object.keys(x.mod.start).forEach(function (r) { S.res[r] = clampRes(P, r, S.res[r] + x.mod.start[r]); });
    var pt = (P.MORE.PHOTO_TEXT && P.MORE.PHOTO_TEXT.deco) || '{name}';
    photo(P, S, pt.replace(/\{name\}\{(을|를|이|가|은|는|과|와|로|으로)\}/, function (m0, j) { return root.PACKKIT ? root.PACKKIT.josa(x.name, j) : x.name; }).replace('{name}', x.name));
    news(P, S, x.name, 'good');
    return x;
  }
  /* 쉬는 동안 오는 창(딜레마·시험·이야기 같은 것)은 돌아온 뒤로 미룬다 */
  var HOLD = ['dilemma', 'event', 'pathEvent', 'custom', 'low', 'arc', 'day', 'weekend', 'shop'];
  function hold(P, S) {
    if (!(S.sick > 0) || !S.queue.length) return;
    var keep = [];
    S.queue.forEach(function (q) { if (HOLD.indexOf(q.kind) >= 0 && !(q.kind === 'day' && q.step)) S.held.push(q); else keep.push(q); });
    S.queue = keep;
  }
  function yearOpen(P, S, first) {
    fix(P, S);
    S.calm = 0;
    S.w = 0; S.sickUsed = false; S.cards = []; S.cardsKey = null; S.later = []; S.openLines = [];
    S.yr = { good: 0, quick: 0, miss: 0, hpSum: 0, n: 0, gain: {}, cards: [], start: copy(S.res), cnt0: copy(S.cnt), goal: null, col: 0 };
    var m = mods(P, S);
    P.RES.forEach(function (r) {
      if (r.carry && !first) S.res[r.id] = r1(r.carry.base + (S.res[r.id] - r.carry.base) * r.carry.k);
    });
    S.know.forEach(function (id) { var k = find(P.KNOWHOW, id); if (k && k.mod && k.mod.start) Object.keys(k.mod.start).forEach(function (r) { S.res[r] = clampRes(P, r, S.res[r] + k.mod.start[r]); }); });
    if (!first && P.MORE) S.deco.forEach(function (id) { var x = find(P.MORE.SHOP, id); if (x && x.mod && x.mod.start) Object.keys(x.mod.start).forEach(function (r) { S.res[r] = clampRes(P, r, S.res[r] + x.mod.start[r]); }); });
    S.held = []; S.deferAt = 0; // 지난해에 못 낸 미룬 창은 새해 첫 주부터 이어서
    // 지갑: 한 해 몫을 반씩, 해 첫 주와 둘째 반기에 넣는다
    if (P.MORE && P.MORE.WALLET && P.MORE.WALLET.perYear) { S.yr.pay = Math.max(0, +P.MORE.WALLET.perYear(S, api(P, S)) || 0); S.coin = r1(S.coin + S.yr.pay / 2); S.yr.coinIn = S.yr.pay / 2; }
    if (P.hooks.yearOpen) P.hooks.yearOpen(S, api(P, S));
    if (S.vary) vYear(P, S); // v21: 그 해의 사정
    S.yr.start = copy(S.res);
    if (!first) goalFit(P, S);
    // 해 첫 주: 배정 고르기 → 학기 카드
    var st = P.STAGES[S.si];
    var groups = (P.ASSIGN.groups || []).filter(function (g) { return groupOpen(P, S, g); });
    if (groups.length) S.queue.push({ kind: 'assign' });
    if (P.CROSS && st.id === P.CROSS.stage && !S.path && !P.CROSS.week) S.queue.push({ kind: 'cross' });
    // 가게는 해 첫 주에 열지 않는다(해 초에 창이 줄줄이 뜨지 않게). 둘째 반기 첫 주에 연다
    if (cardsOpen(P, S, 0)) S.queue.push({ kind: 'cards', sem: 0 });
    news(P, S, st.name + ' · ' + (st.goal || ''), 'year');
  }
  function groupOpen(P, S, g) {
    if (g.cond && !g.cond(S)) return false;
    if (g.at) return g.at.indexOf(S.si) >= 0 || g.at.indexOf(P.STAGES[S.si].id) >= 0;
    return S.si >= (g.fromStage || 1);
  }
  function cardsOpen(P, S, sem) {
    if (S.si === 0 && P.UNLOCK.cardsFirstSem === false && sem === 0) return false;
    var cs = P.BAL.cardSems; // 9차: [[해 id, [학기 번호...]]] 그 해부터는 적힌 학기에만 노하우 창(뒤 해의 창 수 줄이기)
    if (cs && cs.length) { var only = null; cs.forEach(function (x) { if (sidx(P, x[0]) <= S.si) only = x[1]; }); if (only && only.indexOf(sem) < 0) return false; }
    return availableCards(P, S, sem).length > 0;
  }
  function slots(P, S) { return (P.BAL.slots || 3) + mods(P, S).slots; }
  function tutOn(P, S) { return S.si === 0 && S.tut < P.TUTORIAL.length; }
  function tutWeeks(P) {
    if (P.TUT_WEEKS) return P.TUT_WEEKS;
    var v = P.CAL.vac || [];
    for (var w = 0; w < WPY(P); w++) if (v.indexOf(month(P, w)) >= 0) return w;
    return (P.CAL.sems[1] || { at: 24 }).at;
  }
  function availableCards(P, S, sem) {
    if (sem === undefined) sem = semIdx(P, S.w);
    var st = P.STAGES[S.si];
    return P.CARDS.filter(function (c) {
      if ((c.fromStage || 0) > S.si) return false;
      if (c.untilStage !== undefined && S.si > c.untilStage) return false;
      if (c.sem !== undefined && c.sem !== sem) return false;
      if (c.need && !c.need(S, st)) return false;
      return true;
    });
  }
  function clampRes(P, id, v) { var r = find(P.RES, id); if (!r) return v; return clamp(v, r.min || 0, r.max || 1e9); }

  function news(P, S, t, c) {
    if (!t) return;
    var st = P.STAGES[S.si];
    S.news.unshift({ d: dateText(P, S), t: t, c: c || '' });
    if (S.news.length > 40) S.news.length = 40;
  }
  function dateText(P, S) {
    var st = P.STAGES[S.si], w = Math.min(S.w, WPY(P) - 1), m = month(P, w); // 해 끝 창에서는 마지막 주로 보인다
    return (P.T.yearFmt ? P.T.yearFmt(st, S) : st.name) + ' · ' + m + (P.T.monthWord || '월') + ' ' + (w % P.CAL.wpm + 1) + (P.T.weekWord || '주');
  }

  /* ---------- 효과 적용 ---------- */
  function applyFx(P, S, fx, silent, out) {
    out = out || [];
    if (!fx) return out;
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (k === 'spawn') { spawnList(P, S, [].concat(v)); return; }
      if (k === 'flag') { S.flags[v] = true; return; }
      if (typeof v !== 'number' || !v) return;
      if (k === 'coin') { S.coin = r1((S.coin || 0) + v); if (!P.coinMain) S.coin = Math.max(0, S.coin); else if (S.coin < 0 && S.yr) S.yr.minus = 1; out.push([k, v]); return; } // 통장 모드는 마이너스도 남는다
      if (isRes(P, k)) {
        var gm = mods(P, S).gainMul[k];
        if (v > 0 && gm) v = v * gm;
        S.res[k] = clampRes(P, k, S.res[k] + v);
      } else S.cnt[k] = r1((S.cnt[k] || 0) + v);
      out.push([k, v]);
    });
    if (P.hooks.afterFx) P.hooks.afterFx(S, fx, api(P, S));
    return out;
  }
  function spawn(P, S, type, title, big) {
    var t = P.TASKS[type]; if (!t) return;
    var m = mods(P, S);
    var due = P.BAL.taskDue + m.due + (m.dueTask[type] || 0);
    if (!title) {
      // 한 화면에 같은 제목이 둘 뜨지 않게
      var busy = S.tasks.map(function (x) { return x.title; });
      S.lastTitle = S.lastTitle || {};
      var free = t.titles.filter(function (x) { return busy.indexOf(x) < 0 && x !== S.lastTitle[type]; }); // 같은 종류에서 직전 제목은 다시 뽑지 않는다
      if (!free.length) return;
      title = pick(S, free);
    }
    if (S.lastTitle) S.lastTitle[type] = title;
    S.tasks.push({ id: ++S.tid, k: type, title: title, due: due, left: due, big: big ? 1 : 0 });
    if (S.dbg) { S.dbg.byW = S.dbg.byW || {}; S.dbg.byW[S.w] = (S.dbg.byW[S.w] || 0) + 1; }
  }
  /* 쓰러지면 손에 있던 일은 정리된다. 마감 지난 일은 신뢰를 깎고, 나머지는 동료가 맡되 신뢰가 조금 깎인다. 미뤄 둔 일도 사라진다. */
  function clearHand(P, S) {
    var hp = hpId(P);
    S.tasks.forEach(function (t) {
      var mf = copy(P.TASKS[t.k].miss || {}); delete mf[hp];
      Object.keys(mf).forEach(function (k) { if (typeof mf[k] === 'number') mf[k] = r1(mf[k] * (t.over ? 1 : 0.3)); });
      applyFx(P, S, mf);
    });
    S.tasks = [];
    S.later = (S.later || []).filter(function (x) { return !x.k; });
  }
  /* 한꺼번에 오는 일은 두 주 간격으로 나눠 온다. 화면에 이미 셋 이상이면 하나도 바로 오지 않는다. */
  function spawnList(P, S, list) {
    // 이번 주에 이미 하나 왔거나 화면에 셋 이상이면 뒤로 미룬다. 미룬 일끼리도 같은 주에 겹치지 않는다.
    list.forEach(function (k) {
      var at = Math.max(0, (S.calm || 0) - S.w);
      while (at < 12 && ((at === 0 && (S.tasks.length >= 3 || S.spw === S.w)) || S.later.some(function (x) { return x.k && x.at === S.w + at; }))) at++;
      if (!at) { spawn(P, S, k); S.spw = S.w; } else S.later.push({ at: S.w + at, k: k, big: 0 });
    });
  }
  /* 뒤에 오는 일: 빨리 넘긴 일의 뒤탈, 고른 선택의 늦은 대가 */
  function runLater(P, S) {
    var keep = [];
    (S.later || []).forEach(function (x) {
      if (x.at > S.w) { keep.push(x); return; }
      if (x.k && (S.tasks.length >= 3 || S.spw === S.w || S.w < (S.calm || 0))) { x.at = S.w + 1; keep.push(x); return; } // 화면이 차 있으면 한 주 뒤로
      if (x.k) { spawn(P, S, x.k, null, x.big !== 0); S.spw = S.w; }
      if (x.fx) applyFx(P, S, x.fx);
      if (x.flag) S.flags[x.flag] = true;
      if (x.news) news(P, S, x.news, 'bad');
    });
    S.later = keep;
  }
  /* 올해 목표 */
  function goalBase(P, S) { if (P.goalFor) return P.goalFor(S, P.STAGES[S.si].id) || null; return P.GOALS ? P.GOALS[P.STAGES[S.si].id] || null : null; } // v28: goalFor 로 판마다 다른 목표(옛 저장본은 옛 목표)
  /* 해가 시작될 때 이미 넘어 있는 목표는 그해에 할 것이 없으므로(첫 주에 저절로 이룸) 그 판의 지금 값에 맞춰 바꾼다. S.yr.gf = { b 원래 글, t 글, n 목표, end 해 끝 판정, r 볼 수치 }
     0~100 수치: 지금 값보다 조금 아래(5, 저절로 많이 내려가는 해는 BAL.goalKeep { 해 id: 폭 })를 지켜 해 넘기기 / 쌓이는 수치와 단계: 지난해에 오른 만큼에 맞춰 더(BAL.goalUp 까지, 기본 60) / 횟수: 하나 더. 묶음 hooks.goalFit(S, 목표, 지금 값)이 정할 수 있다. 하던 해(gf 없음)는 그대로 */
  function goalFit(P, S) {
    var g = goalBase(P, S); if (!g || g.atEnd || P.BAL.goalFit === false) return;
    var A = api(P, S), v = g.cur(S, A), t = g.text, x = null; if (typeof v !== 'number' || Math.round(v) < g.target) return;
    if (P.hooks.goalFit) x = P.hooks.goalFit(S, g, v);
    if (!x && !/만/.test(t)) {
      var lr = lvRes(P), hit = null, up = Math.max(8, Math.min(P.BAL.goalUp || 60, Math.round((S.lg || 20) * 0.9))), n;
      var num = function (k) { return t.replace(/\d[\d,]*(?!.*\d)/, function (o) { return o.indexOf(',') > 0 ? String(k).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(k); }); };
      P.RES.forEach(function (r) { if (hit || r.id === hpId(P)) return; var S2 = Object.assign({}, S, { res: Object.assign({}, S.res) }); S2.res[r.id] += 7; if (Math.abs(g.cur(S2, A) - v - 7) < 0.01) hit = r; });
      if (hit && !(lr && lr.id === hit.id) && (hit.max || 100) <= 100) { var kp = P.BAL.goalKeep; n = Math.round(v) - ((kp && (typeof kp === 'number' ? kp : kp[P.STAGES[S.si].id])) || 5); x = { t: num(n) + (P.T.goalKeep || ' 이상으로 해 넘기기'), n: n, end: 1 }; }
      else if (hit) { n = Math.round(v) + up; x = { t: num(n), n: n }; }
      else if (lr && v === level(P, S) && t.indexOf(P.T.stage || '단계') >= 0) { n = Math.round(S.res[lr.id]) + up; x = { t: lr.name + ' ' + n, n: n, r: lr.id }; }
      else if (v < 50 && num(0) !== t) { n = Math.round(v) + 1; x = { t: num(n), n: n }; }
    }
    if (x) { x.b = t; S.yr.gf = x; }
  }
  var _gf = null;
  function goalOf(P, S) {
    var g = goalBase(P, S), f = S.yr && S.yr.gf; if (!g || !f || g.text !== f.b) return g; // 해 중에 길이 바뀌어 목표가 달라지면 새 목표 그대로
    if (!_gf || _gf.f !== f || _gf.g !== g) { var o = {}; Object.keys(g).forEach(function (k) { o[k] = g[k]; }); o.text = f.t; o.target = f.n; o.atEnd = !!f.end; o.cur = f.r ? function (S1) { return S1.res[f.r]; } : g.cur; _gf = { f: f, g: g, o: o }; }
    return _gf.o;
  }
  function goalNow(P, S) { var g = goalOf(P, S); if (!g) return null; var A = api(P, S); return { text: g.text, cur: g.cur(S, A), target: g.target, state: S.yr.goal, at: goalAt(P, S, g), keep: !!(S.yr.gf && S.yr.gf.end && S.yr.gf.t === g.text) }; }
  // v38: 해 중에 넘은 목표는 넘은 달을 함께 보인다(해 끝 수치가 목표보다 낮아도 읽히게). 해 끝 판정 목표·옛 저장본은 빈 글
  function goalAt(P, S, g) { return S.yr.goal === 'ok' && !g.atEnd && typeof S.yr.goalW === 'number' ? month(P, Math.min(S.yr.goalW, WPY(P) - 1)) + (P.T.monthWord || '월') : ''; }
  function goalCheck(P, S) {
    var g = goalOf(P, S); if (!g || S.yr.goal || S.ended || tutOn(P, S) || S.yr.rest) return;
    if (g.atEnd && !S.yr.closed) return; // "해 넘기기" 목표는 해 끝에만 판정
    if (Math.round(g.cur(S, api(P, S))) < g.target) return; // 화면에 보이는 반올림 값으로 판정
    S.yr.goal = 'ok'; S.yr.goalW = S.w;
    var R = P.GOAL_REWARD || { hp: 12 }, hit = { text: g.text, fx: applyFx(P, S, R) };
    var pool = P.KNOWHOW.filter(function (k) { return S.know.indexOf(k.id) < 0; });
    if (pool.length && S.si < P.STAGES.length - 1) { var k = pool[Math.floor(rnd(S) * pool.length)]; S.know.push(k.id); hit.know = k.id; }
    S.goalHit = hit;
    news(P, S, S._gwT && P.T.goalByChoice ? String(P.T.goalByChoice).replace('{t}', S._gwT).replace('{g}', g.text) : (P.T.goalDone || '') + ' · ' + g.text, 'good'); // v28: 고른 창 때문에 넘었으면 그 창 이름을 적는다
    if (S._gwT) hit.by = S._gwT;
    if (!S.fired.firstPhoto && P.MORE && P.MORE.PHOTO_TEXT) { S.fired.firstPhoto = 1; photo(P, S, P.MORE.PHOTO_TEXT.first); }
  }

  /* ---------- 한 주 ---------- */
  function tick(P, S) {
    hold(P, S);
    if (S.queue.length || S.ended || tutOn(P, S)) return false;
    var hp = hpId(P), m = mods(P, S), B = P.BAL, w = S.w, vac = isVac(P, w), sh = shiftOf(P, S);
    var st = P.STAGES[S.si];
    if (!S.sick) { releaseDefer(P, S); if (S.queue.length) return false; }
    if (S.sick > 0) {
      S.sick--; S.res[hp] = clampRes(P, hp, S.res[hp] + (B.sickRegen || 10));
      // 쉬는 동안에도 마감은 지나갑니다. 체력은 들지 않고 신뢰가 깎입니다.
      var kept = [];
      S.tasks.forEach(function (t) {
        if (t.over) return;
        t.left--;
        if (t.left >= 0) { kept.push(t); return; }
        var mf = copy(P.TASKS[t.k].miss || {}); delete mf[hp];
        Object.keys(mf).forEach(function (k) { if (typeof mf[k] === 'number') mf[k] = r1(mf[k] * 0.6); });
        applyFx(P, S, mf); S.yr.miss++;
        news(P, S, t.title + ' · ' + (P.T.missed || P.T.taskMissed || ''), 'bad');
      });
      S.tasks = kept;
      if (P.hooks.everyWeek) P.hooks.everyWeek(S, api(P, S));
      if (!S.sick) { S.res[hp] = B.sickHp; S.calm = S.w + 3; news(P, S, P.T.backFromSick || '', 'good'); S.queue = S.queue.concat(S.held || []); S.held = []; } // 돌아온 뒤 두 주는 새 일이 오지 않는다
      return advance(P, S);
    }
    // 회복과 소모
    var regen = vac ? (B.vacRegen + m.vacRegen) : (B.regen + m.regen);
    if (sh) regen = sh.regen + (m.shiftRegen[sh.id] || 0) + m.regen;
    regen += (B.stageRegen || 0) * (level(P, S) - 1);
    if (vac && P.hooks.vacFactor) regen *= P.hooks.vacFactor(S);
    if ((B.overStress || B.overSteps) && S.tasks.some(function (t) { return t.over; })) regen *= 0.5; // 마감 지난 일이 있으면 쉬어도 덜 풀린다
    var cc = vac ? 0 : cardCost(P, S, S.cards);
    if (sh && cc > 0) cc *= Math.max(0.6, sh.cost);
    S.tasks.forEach(function (t) { t.flash = 0; });
    var stress = 0, overS = 0; S.tasks.forEach(function (t) { if (t.over) { var st = B.overSteps || [B.overStress || 0]; overS += st[Math.min(t.overW || 0, st.length - 1)]; t.overW = (t.overW || 0) + 1; return; } var age = t.due - t.left; stress += (B.pendingStress || 0) * (1 + Math.pow(age, B.agePow || 1) / 2); }); // 마감 지난 일은 처리할 때까지 매주 무겁다 // 오래 묵힌 일일수록 더 무겁다
    stress += B.overCap ? Math.min(B.overCap, overS) : overS; // v36: overCap 이 있으면 마감 지난 일들의 한 주 부담 합에 상한(여러 일이 한꺼번에 밀린 판만 덜 급하게)
    S.res[hp] = clampRes(P, hp, S.res[hp] + regen - cc - stress);
    if (S.dbg) { S.dbg.regen += regen; S.dbg.cc += cc; S.dbg.stress += stress; S.dbg.wk++; }
    // 카드와 길의 주마다 얻는 것
    if (!vac) {
      var g = {};
      S.cards.forEach(function (id) { var c = find(P.CARDS, id); if (c && c.gain) Object.keys(c.gain).forEach(function (k) { g[k] = (g[k] || 0) + c.gain[k]; }); });
      Object.keys(m.gain).forEach(function (k) { g[k] = (g[k] || 0) + m.gain[k]; });
      Object.keys(g).forEach(function (k) {
        var v = g[k]; if (isRes(P, k) && v > 0 && m.gainMul[k]) v *= m.gainMul[k];
        if (k === 'coin') S.coin = r1((S.coin || 0) + v); // 부업·빚 같은 주마다 드나드는 돈
        else if (isRes(P, k)) S.res[k] = clampRes(P, k, S.res[k] + v); else S.cnt[k] = r1((S.cnt[k] || 0) + v);
        S.yr.gain[k] = (S.yr.gain[k] || 0) + v;
      });
    }
    // 신뢰는 오래 두면 가운데로 조금씩 돌아온다(바닥이나 천장에 몇 해씩 붙지 않게)
    if (B.drift) { var drr = B.drift.rate; (B.drift.late || []).forEach(function (x) { if (sidx(P, x[0]) <= S.si) drr = x[1]; }); B.drift.ids.forEach(function (k) { S.res[k] = clampRes(P, k, S.res[k] + (B.drift.to - S.res[k]) * drr); }); } // drift.late [[대표 해, 비율]]: 뒤 해일수록 더 빨리 가운데로
    // 할 일 생김
    var busy = (B.monthBusy && B.monthBusy[month(P, w)]) || 1;
    if (S.si === 0) busy *= (B.firstBusy || 0.7); // 첫 해 둘째 반기는 천천히
    if (sh && sh.cost === 0) busy *= 0.3;
    var ps = {}, sum = 0;
    Object.keys(B.rates).forEach(function (k) {
      var p = B.rates[k] * busy * (m.rate[k] || 1) * (B.rateMul || 1);
      (B.low || []).forEach(function (l) { if (l.task === k && S.res[l.res] < l.below) p += l.add * (B.rateMul || 1); });
      ps[k] = p; sum += p;
    });
    // 한 주에 생기는 일의 기대값에 윗선을 둔다(바쁜 달은 조금 더). 사람이 읽고 누를 틈을 남긴다.
    var cap = (B.rateCap || 9) * Math.min(1.15, busy);
    var sc = sum > cap ? cap / sum : 1;
    if (S.tasks.filter(function (t) { return !t.over; }).length >= (B.pileAt || 99)) sc *= 0.4; // 이미 많이 쌓였으면 덜 온다(마감 지난 일은 세지 않음)
    Object.keys(ps).forEach(function (k) { if ((S.spw === S.w && B.rateCap) || S.w < (S.calm || 0)) return; if (rnd(S) < ps[k] * sc) { spawn(P, S, k); S.spw = S.w; if (S.dbg) S.dbg.spawn++; } });
    // 마감
    runLater(P, S);
    // 빨리 감기에서는 마감 주가 배속만큼 천천히 줄어 실제 시간(초)으로는 1×와 같은 여유가 있다(자동이 꺼져 있을 때. main.js 가 S.spdK 를 정함)
    var dec = 1 / Math.max(1, S.spdK || 1);
    S.tasks.forEach(function (t) { t.left = Math.round((t.left - dec) * 1000) / 1000; });
    var keep = [];
    S.tasks.forEach(function (t) {
      if (t.over) { if (t.left > -(B.overKeep || 8)) keep.push(t); return; }
      if (t.left < 0) {
        if (B.overStress || B.overSteps) { t.over = 1; t.overW = 0; t.flash = 1; keep.push(t); }
        var T = P.TASKS[t.k], mf = copy(T.miss || {});
        if (t.big) Object.keys(mf).forEach(function (k) { if (typeof mf[k] === 'number') mf[k] = r1(mf[k] * 1.5); });
        if (B.missMul && typeof mf[hp] === 'number') mf[hp] = r1(mf[hp] * B.missMul);
        applyFx(P, S, mf); S.yr.miss++; if (S.dbg) { S.dbg.miss += -(mf[hp] || 0); S.dbg.nmiss++; }
        news(P, S, t.title + ' · ' + (P.T.missed || P.T.taskMissed || ''), 'bad');
      } else keep.push(t);
    });
    S.tasks = keep;
    S.yr.hpSum += S.res[hp]; S.yr.n++;
    // 정해진 주의 일들
    fireWeek(P, S);
    lowCheck(P, S);
    if (P.hooks.week) P.hooks.week(S, api(P, S));
    if (P.hooks.everyWeek) P.hooks.everyWeek(S, api(P, S)); // 쉬는 주에도 도는 일(달마다 드나드는 돈 같은 것)
    goalCheck(P, S);
    if (!S.sick && S.res[hp] <= 0 && !S.queue.some(function (q) { return q.kind === 'collapse'; })) S.queue.unshift({ kind: 'collapse' });
    return advance(P, S);
  }
  function advance(P, S) {
    S.w++;
    var sems = P.CAL.sems;
    for (var i = 1; i < sems.length; i++) if (S.w === sems[i].at) semesterTurn(P, S, i);
    if (S.w >= WPY(P)) pushYearEnd(P, S);
    return true;
  }
  function pushYearEnd(P, S) {
    if (S.yr.closed) return;
    S.yr.closed = 1;
    goalCheck(P, S);
    if (goalOf(P, S) && S.yr.goal !== 'ok') S.yr.goal = 'fail';
    if (S.yr.rest && goalOf(P, S)) S.yr.goal = 'fail';
    if (P.hooks.semEnd) P.hooks.semEnd(S, P.CAL.sems.length - 1, api(P, S));
    if (P.hooks.yearClose) P.hooks.yearClose(S, api(P, S));
    S.queue.push({ kind: 'yearEnd' });
  }
  function semesterTurn(P, S, i) {
    if (P.hooks.semEnd) P.hooks.semEnd(S, i - 1, api(P, S));
    if (S.yr.pay && !S.yr['pay' + i]) { S.yr['pay' + i] = 1; S.coin = r1(S.coin + S.yr.pay / 2); }
    // 첫 해 둘째 반기 첫 주: 새 학기 일이 바로 둘 들어온다(손을 떼면 방학 뒤 곧 쌓이기 시작하게)
    if (!S.sick && S.si === 0 && i === 1 && S.tut >= P.TUTORIAL.length && !S.fired.sem2Tasks) {
      S.fired.sem2Tasks = 1;
      var rk = Object.keys(P.TASKS).sort(function (a, b) { return (P.BAL.rates[b] || 0) - (P.BAL.rates[a] || 0); }).slice(0, P.BAL.sem2Tasks || 2);
      spawnList(P, S, rk);
    }
    if (S.cardsKey === S.si + ':' + i) return; // 이 반기 카드는 이미 골랐음
    S.cards = [];
    if (S.si === 0 && S.tut < P.TUTORIAL.length) {
      // 안내를 다 못 했으면 남은 단계는 저절로 지나가고 체력이 듭니다
      var left = P.TUTORIAL.length - S.tut;
      S.res[hpId(P)] = clampRes(P, hpId(P), S.res[hpId(P)] - left * 3);
      while (S.tut < P.TUTORIAL.length) tutStep(P, S, true);
    }
    if (!S.sick && i > 0 && S.tut >= P.TUTORIAL.length && S.fired.firstSem) pushShop(P, S);
    if (!S.sick && cardsOpen(P, S, i)) S.queue.push({ kind: 'cards', sem: i, first: S.si === 0 && i === 1 && !S.fired.firstSem });
    if (S.si === 0 && i === 1) S.fired.firstSem = true;
  }
  /* 신뢰가 바닥에 닿으면 그 자체가 사건이 된다(한 해 한 번씩) */
  function lowCheck(P, S) {
    if (S.yr.rest) return;
    (P.LOW || []).forEach(function (l) {
      var v = l.res === 'coin' ? (S.coin || 0) : S.res[l.res];
      if (v >= l.below || S.yr['low:' + l.res] || (l.cond && !l.cond(S))) return; // v18: 묶음이 cond 로 끌 수 있다
      S.yr['low:' + l.res] = 1;
      S.queue.push({ kind: 'low', id: l.res });
    });
  }
  function weekMatch(P, S, x, key) {
    if ((key ? vWeek(S, key, x.week) : x.week) !== S.w) return false;
    if (x.stage !== undefined) return x.stage === P.STAGES[S.si].id || x.stage === S.si;
    return false;
  }
  function fireWeek(P, S) {
    var st = P.STAGES[S.si];
    (P.DILEMMAS || []).forEach(function (d) {
      if (!S.fired['d:' + d.id] && weekMatch(P, S, d, 'd:' + d.id) && (!d.cond || d.cond(S))) { S.fired['d:' + d.id] = 1; if (vGate(P, S, 'd:' + d.id, d)) S.queue.push({ kind: 'dilemma', id: d.id }); }
    });
    (P.EVENTS || []).forEach(function (e) {
      if (S.fired['e:' + e.id] || !weekMatch(P, S, e) || (e.cond && !e.cond(S))) return;
      S.fired['e:' + e.id] = 1;
      if (!vGate(P, S, 'e:' + e.id, e)) return; // v21: 이 판에서 빠진 창, 또는 앞 창이 빠져 말이 안 되는 소식
      if (e.choices) S.queue.push({ kind: 'event', id: e.id });
      else {
        var efx = applyFx(P, S, e.echo ? intFx(P, e.fx) : e.fx); if (e.spawn) spawnList(P, S, e.spawn); if (e.flag) S.flags[e.flag] = true; news(P, S, e.text, 'event');
        // echo: 앞 선택이 돌아오는 소식은 읽기 창으로 보인다(고를 것 없이 몇 초 뒤 넘어감)
        if (e.echo) S.queue.push({ kind: 'note', head: e.title || '', text: e.text + (efx.length ? ' (' + efx.map(function (x) { var o = {}; o[x[0]] = x[1]; return fxText(P, o); }).filter(Boolean).join(', ') + ')' : ''), echo: 1 });
      }
    });
    if (P.CROSS && st.id === P.CROSS.stage && !S.path && P.CROSS.week === S.w) S.queue.push({ kind: 'cross' });
    if (S.path && P.CROSS) {
      var p = find(P.CROSS.paths, S.path);
      (p.events || []).forEach(function (e) {
        if (S.fired['p:' + e.id] || !weekMatch(P, S, e)) return;
        S.fired['p:' + e.id] = 1; if (vGate(P, S, 'p:' + e.id, e)) S.queue.push({ kind: 'pathEvent', id: e.id });
      });
    }
    fireMore(P, S);
    (P.WARN_EVENTS || []).forEach(function (e) {
      if (e.week !== S.w) return;
      if (e.cond ? !e.cond(S) : S.assign[e.group] !== e.opt) return;
      if (e.stages && e.stages.indexOf(st.id) < 0) return;
      if (S.fired['w:' + e.id + ':' + S.si]) return;
      S.fired['w:' + e.id + ':' + S.si] = 1;
      if (e.p !== undefined && rnd(S) >= e.p) { if (e.okText) news(P, S, e.okText, 'good'); return; }
      applyFx(P, S, e.fx); spawnList(P, S, e.spawn || []);
      news(P, S, (P.T.warnTag ? P.T.warnTag + ' · ' : '') + e.text, 'warn');
      S.lastWarn = e.id;
    });
  }

  /* 4차: 사람 이야기, 주말 한 컷, 행사 날 */
  function moreMatch(P, S, x) {
    if (x.week !== S.w) return false;
    if (x.stage === undefined || x.stage === null) return true;
    return x.stage === P.STAGES[S.si].id || x.stage === S.si;
  }
  /* 안내 중에 온 주말·이야기·행사·가게·둘째 딜레마는 S.defer 에 두었다가 안내가 끝난 뒤 그해 남은 주에 나눠 낸다 */
  function put(S, q, P) { if (S._tutNow || (P && q.kind === 'weekend' && quiet(P, S))) (S.defer = S.defer || []).push(q); else S.queue.push(q); }
  var QUIET = 13; // 안내가 끝난 뒤 이만큼의 주(1×로 30초쯤)는 체력을 채워 주는 창(주말·가게)을 내지 않는다
  function quiet(P, S) { return S.si === 0 && S.fired.tutEndW !== undefined && S.w < S.fired.tutEndW + QUIET; }
  function releaseDefer(P, S) {
    var d = S.defer; if (!d || !d.length) return;
    if (S.w < (S.deferAt || 0)) return;
    var qi = 0; if (quiet(P, S)) { while (qi < d.length && (d[qi].kind === 'weekend' || d[qi].kind === 'shop')) qi++; if (qi >= d.length) return; }
    var q = d.splice(qi, 1)[0];
    if (!(q.kind === 'shop' && S.queue.some(function (x) { return x.kind === 'shop'; }))) S.queue.push(q);
    S.deferAt = S.w + Math.max(2, Math.floor((WPY(P) - S.w) / (d.length + 1)));
  }
  function fireMore(P, S) {
    var M = P.MORE; if (!M || S.yr.rest) return;
    (M.ARCS || []).forEach(function (a) {
      if (S.fired['a:' + a.id] || !moreMatch(P, S, a) || (a.cond && !a.cond(S))) return;
      S.fired['a:' + a.id] = 1; if (vGate(P, S, 'a:' + a.id, a)) put(S, { kind: 'arc', id: a.id });
    });
    (M.DAYS || []).forEach(function (d) {
      if (S.vary && S.vary.drop['y:' + d.id]) return; // v21: 이 판에 없는 행사 날
      if (S.fired['y:' + d.id + ':' + S.si] || !moreMatch(P, S, d) || (d.cond && !d.cond(S)) || (P.hooks.dayOk && !P.hooks.dayOk(S, d))) return;
      S.fired['y:' + d.id + ':' + S.si] = 1;
      if (!S._tutNow && dayAgain(P, S, d)) return; // 이미 겪은 같은 행사 날은 한 줄 소식으로 지나간다
      put(S, { kind: 'day', id: d.id, step: 0 });
    });
    var WK = M.WEEKEND;
    if (WK && (WK.weeks || []).indexOf(S.w) >= 0 && !S.fired['k:' + S.si + ':' + S.w]) {
      S.fired['k:' + S.si + ':' + S.w] = 1;
      var prev = S.lastWk || [], pool = WK.opts.map(function (o) { return o.id; }).filter(function (id) { return prev.indexOf(id) < 0; }), pickd = []; // 지난 주말에 나온 것은 빼고 고른다
      if (pool.length < 3) pool = WK.opts.map(function (o) { return o.id; });
      while (pickd.length < Math.min(3, pool.length)) { var i = Math.floor(rnd(S) * pool.length); pickd.push(pool.splice(i, 1)[0]); }
      S.lastWk = pickd.slice();
      put(S, { kind: 'weekend', opts: pickd }, P);
    }
  }
  /* ---------- 9차: 가벼운 창 ----------
     고를 것이 있어도 선택지 사이 손익 차이가 작고 뒤에 남는 것(깃발·나중 효과·할 일·관계)이 없는 창은 엔진이 고를 쪽을 정하고,
     화면은 읽기 창처럼 몇 초 뒤 넘긴다(그 사이 다른 것을 누르면 그것을 고른다).
     - 주말: 처음 한 번은 직접 고르고, 그 뒤로는 체력이 넉넉하면 가장 자주 고른 쪽, 모자라면 체력이 나은 쪽
     - 행사 날 걸음: 모든 선택지가 흔적 없고 기대 효과 차이가 LIGHT_SPAN 이하
     - 같은 글의 행사 날을 한 판에서 다시 만나면 창 없이 지난번 고른 대로 지나가고 한 줄 소식만 남는다(dayAgain)
     묶음에서 WEEKEND.light / 행사 날·걸음의 light: false 로 끈다. */
  var LIGHT_SPAN = 3;
  function traceless(c) { return !c.flag && !c.spawn && typeof c.rel !== 'number' && !c.lean && !(c.out || []).some(function (o) { return o.flag || o.delay || o.spawn; }); }
  function fxSpan(P, list) {
    var es = list.map(expFx), keys = {}, span = 0;
    es.forEach(function (e) { Object.keys(e).forEach(function (k) { keys[k] = 1; }); });
    Object.keys(keys).forEach(function (k) {
      var w = k === 'coin' ? 0.2 : isRes(P, k) ? 1 : 0; if (!w) return; // 통장 1만 원 = 0.2, 쌓이는 기록(위시리스트 같은 것)은 세지 않음
      var v = es.map(function (e) { return e[k] || 0; });
      span = Math.max(span, (Math.max.apply(0, v) - Math.min.apply(0, v)) * w);
    });
    return span;
  }
  function bestScore(P, S, list) { var best = 0, bs = -1e9; list.forEach(function (c, i) { if (c.off) return; var v = choiceScore(P, S, c); if (v > bs + 0.01) { bs = v; best = i; } }); return best; }
  function lightPick(P, S, q) {
    if (!q || S.ended || !P.MORE || tutOn(P, S)) return -1;
    if (q.kind === 'weekend') {
      var WK = P.MORE.WEEKEND; if (!WK || WK.light === false) return -1;
      var ch = lookup(P, S, q).choices, tr = S.track || {};
      if (!Object.keys(tr).length) return -1; // 첫 주말은 직접 고른다
      var hp = S.res[hpId(P)];
      if (hp < 50) return bestScore(P, S, ch.map(function (c) { return { fx: c.fx }; }));
      var fav = -1, fn = 0;
      ch.forEach(function (c, i) { var o = find(WK.opts, c.id), n = (o && tr[o.track]) || 0; if (n > fn) { fn = n; fav = i; } });
      return fav >= 0 ? fav : bestScore(P, S, ch.map(function (c) { return { fx: c.fx }; }));
    }
    if (q.kind === 'day') {
      var dy = find(P.MORE.DAYS, q.id); if (!dy || dy.light === false) return -1;
      var sp = dy.steps[q.step || 0]; if (!sp || sp.light === false || !sp.choices || sp.choices.length < 2) return -1;
      if (!sp.choices.every(traceless) || fxSpan(P, sp.choices) > LIGHT_SPAN) return -1;
      return bestScore(P, S, sp.choices);
    }
    return -1;
  }
  /* 가벼운 창이 넘어가는 시간(초): 제목과 고른 선택지만 읽는 데 드는 시간, 3~5초(main.js READ 와 같은 식) */
  function lightSec(P, S, q, i) {
    var d = lookup(P, S, q) || {}, c = (d.choices || [])[i] || {}, n = String((d.title || '') + (c.label || '')).replace(/\s+/g, '').length;
    return Math.max(3, Math.min(5, 2 + n * 0.08));
  }
  function daySig(d) { return d.name + '|' + ((d.steps[0] || {}).text || ''); }
  function dayAgain(P, S, d) {
    if (d.light === false) return false;
    var done = S.dayDone && S.dayDone[daySig(d)]; if (!done) return false;
    d.steps.forEach(function (sp, i) { var c = (sp.choices || [])[done[i] || 0]; if (c) resolveOut(P, S, c); });
    news(P, S, d.name + ' · ' + (d.news || ''), 'good');
    return true;
  }
  function relDelta(P, c) {
    if (typeof c.rel === 'number') return c.rel;
    var hp = hpId(P), fx = c.fx || {}, d = 0, sum = 0;
    Object.keys(fx).forEach(function (k) { if (k !== hp && k !== 'coin' && typeof fx[k] === 'number') sum += fx[k]; });
    if (c.flag) d++;
    if ((fx[hp] || 0) < 0) d++;
    if (sum < 0) d--;
    return clamp(d, -1, 2);
  }
  function person(P, id, S) { var p = find(P.MORE && P.MORE.PEOPLE, id); if (!p || !P.CAST || String(p.name).indexOf('{p:') < 0) return p; var o = {}; Object.keys(p).forEach(function (k) { o[k] = p[k]; }); o.name = vFill(P, S, p.name); o.line = vFill(P, S, p.line); return o; } // v24: 이름 자리({p:역할})는 그 판의 사람

  /* ---------- 카드 비용 ---------- */
  function cardCost(P, S, ids) {
    var B = P.BAL, pos = 0, neg = 0, n = 0, cm = mods(P, S).cardCost;
    ids.forEach(function (id) { var c = find(P.CARDS, id); if (!c) return; if (c.cost > 0) { pos += c.cost * (cm[id] || 1) * (B.cardMul || 1); n++; } else neg += c.cost; });
    var over = Math.max(0, n - B.overlapFrom + 1);
    return pos * (1 + B.overlapRate * over) + neg;
  }

  /* ---------- 손으로 하는 일 ---------- */
  function tutStep(P, S, auto) {
    var t = P.TUTORIAL[S.tut]; if (!t) return;
    var n = P.TUTORIAL.length, TW = tutWeeks(P), w0 = Math.floor(S.tut * TW / n), w1 = Math.floor((S.tut + 1) * TW / n);
    S.tut++;
    S.scene[t.scene || t.id] = 1;
    if (!auto) applyFx(P, S, P.BAL.tutFx || {});
    if (P.hooks.tut) P.hooks.tut(S, t, api(P, S));
    if (P.TERMS) learn(P, S, [t.name, t.what, t.why].join(' '));
    if (!auto && t.name) news(P, S, t.name + (P.T.tutDone ? ' · ' + P.T.tutDone : ''), '');
    // 누른 만큼 달력이 넘어갑니다. 안내 중에는 할 일이 쌓이지 않고 딜레마만 옵니다.
    if (!auto) for (var w = w0; w < w1; w++) {
      (P.DILEMMAS || []).forEach(function (d) {
        if (!S.fired['d:' + d.id] && weekMatch(P, S, d, 'd:' + d.id) && (!d.cond || d.cond(S))) {
          S.fired['d:' + d.id] = 1;
          if (!vGate(P, S, 'd:' + d.id, d)) return;
          if (!S.fired.tutDlg) { S.fired.tutDlg = 1; S.queue.push({ kind: 'dilemma', id: d.id }); } // 안내 중에는 첫 딜레마 하나만
          else (S.defer = S.defer || []).push({ kind: 'dilemma', id: d.id });
        }
      });
      S._tutNow = 1; fireMore(P, S); S._tutNow = 0;
      if (P.hooks.everyWeek) P.hooks.everyWeek(S, api(P, S));
      advance(P, S);
    }
    if (S.tut >= n && !S.fired.firstSem && S.si === 0) {
      S.fired.firstSem = true; S.fired.tutEndW = S.w;
      var si = Math.min(P.CAL.sems.length - 1, 1);
      if (shopOpen(P, S)) (S.defer = S.defer || []).push({ kind: 'shop' });
      if (S.defer && S.defer.length) S.deferAt = S.w + Math.max(2, Math.floor((WPY(P) - S.w) / (S.defer.length + 1)));
      if (cardsOpen(P, S, si)) S.queue.push({ kind: 'cards', sem: si, first: true });
      else S.queue.push({ kind: 'note', head: P.T.firstSemHead || P.T.firstHead, text: P.T.firstSemBody || P.T.firstBody, first: true });
    }
    return t;
  }
  function taskCost(P, S, t, mode) {
    var T = P.TASKS[t.k], m = mods(P, S), sh = shiftOf(P, S);
    var c = (T[mode].hp || 0) * (m.cost[t.k] || 1) * (m.cost.all || 1) * (t.big ? 1.5 : 1);
    if (sh) c *= Math.max(0.5, sh.cost);
    return rI(c); // v18: 단추에 보이는 값과 같게 정수
  }
  /* 9차: 올해 목표에 닿는 할 일. 목표 수치(자원)를 올리는 할 일이면 그 수치 id 목록, 아니면 빈 목록. 해마다 한 번 셈(S.yr.gk). */
  function goalKeys(P, S) {
    if (S.yr.gk && S.yr.gkSi === S.si) return S.yr.gk;
    var g = goalOf(P, S), out = [];
    if (g && g.cur) { var A = api(P, S), b; try { b = g.cur(S, A); } catch (e) { b = null; }
      if (b !== null) Object.keys(S.res).forEach(function (k) { if (k === hpId(P)) return; var S2 = {}; Object.keys(S).forEach(function (x) { S2[x] = S[x]; }); S2.res = {}; Object.keys(S.res).forEach(function (x) { S2.res[x] = S.res[x]; }); S2.res[k] += 30; try { if (g.cur(S2, A) > b) out.push(k); } catch (e) {} }); }
    S.yr.gk = out; S.yr.gkSi = S.si; return out;
  }
  function goalTask(P, S, t) { if (P.BAL.goalTask === false || !S.yr || S.yr.goal) return false; var T = P.TASKS[t.k], gk = goalKeys(P, S); return gk.some(function (k) { return T.good && typeof T.good[k] === 'number' && T.good[k] > 0; }); }
  /* 빨리 처리 위험 배율: 올해 목표에 닿는 일은 더 크게(goalTask.risk), 손에 일이 없을 때 대충 하면 더 크게(pileRisk.calm), 일이 몰렸을 때는 덜(pileRisk.busy) */
  function quickRisk(P, S, t) {
    var B = P.BAL, gt = B.goalTask || { good: 1.5, risk: 1.3 }, pr = B.pileRisk || { calm: 1.3, busy: 0.75 }, k = 1;
    if (goalTask(P, S, t)) k *= gt.risk || 1;
    if (B.pileRisk !== false) { var n = S.tasks.filter(function (x) { return x.id !== t.id && !x.over; }).length; if (n === 0) k *= pr.calm || 1; else if (n >= 2) k *= pr.busy || 1; }
    return k;
  }
  function doTask(P, S, id, mode) {
    var t = null, i;
    for (i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) { t = S.tasks[i]; break; }
    if (!t) return null;
    var qk = mode === 'quick' ? quickRisk(P, S, t) : 1, gt = goalTask(P, S, t); // 빼기 전에 셈(손에 남은 일 수)
    S.tasks.splice(i, 1);
    if (P.TERMS) learn(P, S, (t.title || '') + ' ' + (P.TASKS[t.k].name || ''));
    var T = P.TASKS[t.k], fx = copy(T[mode]), m = mods(P, S), res = [];
    var risk = fx.risk; delete fx.risk;
    if (t.over) { Object.keys(fx).forEach(function (k) { if (typeof fx[k] === 'number' && fx[k] > 0) delete fx[k]; }); risk = null; }
    fx.hp = taskCost(P, S, t, mode);
    if (hpId(P) !== 'hp') { fx[hpId(P)] = fx.hp; delete fx.hp; }
    if (mode === 'good' && gt) { var gm = (P.BAL.goalTask || {}).good || 1.5; goalKeys(P, S).forEach(function (k) { if (typeof fx[k] === 'number' && fx[k] > 0) fx[k] = r1(fx[k] * gm); }); } // 올해 목표에 닿는 일을 제대로 하면 목표 수치가 더 오른다
    if (mode === 'good' && m.goodBonus[t.k]) Object.keys(m.goodBonus[t.k]).forEach(function (k) { fx[k] = (fx[k] || 0) + m.goodBonus[t.k][k]; });
    res = applyFx(P, S, fx); if (S.dbg) { S.dbg.task += -(fx[hpId(P)] || 0); S.dbg.n++; if (t.big) S.dbg.big++; }
    S.yr[mode === 'good' ? 'good' : 'quick']++;
    var bad = null;
    if (risk && rnd(S) < risk.p * m.risk * qk) {
      var rf = copy(risk); delete rf.p; delete rf.news;
      var sp = rf.spawn; delete rf.spawn;
      applyFx(P, S, rf, false, res);
      S.later.push({ at: S.w + 2 + Math.floor(rnd(S) * 3), k: sp || t.k, news: P.T.lateTask || '' });
      bad = risk.news || (t.title + ' · ' + (P.T.riskHit || ''));
      news(P, S, bad, 'bad');
    }
    if (P.hooks.task) P.hooks.task(S, t, mode, api(P, S));
    if (mode === 'good' && t.big) applyFx(P, S, T.good && Object.keys(T.good).reduce(function (o, k) { if (k !== 'hp' && typeof T.good[k] === 'number' && T.good[k] > 0) o[k] = T.good[k] * 0.5; return o; }, {}), false, res);
    goalCheck(P, S);
    if (!S.sick && S.res[hpId(P)] <= 0 && !S.queue.some(function (q) { return q.kind === 'collapse'; })) S.queue.unshift({ kind: 'collapse' });
    return { fx: res, bad: bad, task: t };
  }

  /* ---------- 창(대기열) ---------- */
  /* 자동 진행: 이번 주에 대신 처리할 할 일 하나. 온 지 autoWait 주가 지난 일 가운데 마감이 가까운 것부터.
     체력이 autoGood 이상이면 제대로, autoQuick 이상이면 빨리, 그 아래면 손대지 않는다. 고르는 창은 사람 몫이다. */
  function autoPick(P, S) {
    if (!S.auto || S.queue.length || S.ended || S.sick || tutOn(P, S)) return null;
    var B = P.BAL, wait = B.autoWait === undefined ? 1 : B.autoWait, hp = S.res[hpId(P)];
    var mode = hp >= (B.autoGood || 50) ? 'good' : hp >= (B.autoQuick || 25) ? 'quick' : null;
    if (!mode) return null;
    var c = S.tasks.filter(function (t) { return t.over || t.due - t.left > wait; }).sort(function (a, b) { return a.left - b.left || a.id - b.id; })[0];
    return c ? { id: c.id, mode: mode } : null;
  }

  /* 용어 도감: P.TERMS = [{id, name, match?[], text}]. 창 글·할 일 이름에 낱말이 나오면 모인다.
     처음 모을 때마다 성장 수치(lvRes)가 BAL.termGain(기본 1)만큼 오른다. */
  function termsIn(P, str) {
    if (!P.TERMS || !str) return [];
    return P.TERMS.filter(function (t) { return [t.name].concat(t.match || []).some(function (m) { return str.indexOf(m) >= 0; }); }).map(function (t) { return t.id; });
  }
  function learn(P, S, str) {
    var got = [];
    termsIn(P, str).forEach(function (id) {
      S.terms = S.terms || {};
      if (S.terms[id]) return;
      S.terms[id] = 1; got.push(id);
      var lr = lvRes(P); if (lr) S.res[lr.id] += (P.BAL.termGain === undefined ? 1 : P.BAL.termGain);
    });
    if (got.length && P.T.termNews) news(P, S, P.T.termNews + ' · ' + got.map(function (id) { return find(P.TERMS, id).name; }).join(', '), 'info');
    return got;
  }
  function termCount(P, S) { return { n: Object.keys(S.terms || {}).length, all: (P.TERMS || []).length }; }
  /* 자동으로 고를 때: 지금 + 나중(확률 평균) 효과를 더해 점수를 매긴다. 체력이 낮을수록 체력을, 통장이 얇을수록 돈을 무겁게 본다. */
  function expFx(c) {
    var e = {};
    function add(fx, k) { Object.keys(fx || {}).forEach(function (x) { if (typeof fx[x] === 'number') e[x] = (e[x] || 0) + fx[x] * k; }); }
    add(c.fx, 1); (c.out || []).forEach(function (o) { add(o.fx, o.p || 0); });
    return e;
  }
  function choiceScore(P, S, c) {
    var e = expFx(c), hp = S.res[hpId(P)], s = 0, lr = lvRes(P);
    var wHp = hp < 35 ? 2.5 : hp < 60 ? 1.4 : 0.8, wCoin = P.coinMain ? ((S.coin || 0) < 15 ? 1.6 : 0.7) : 0.3;
    Object.keys(e).forEach(function (k) {
      if (k === hpId(P)) s += e[k] * wHp; else if (k === 'coin') s += e[k] * wCoin; else if (isRes(P, k)) s += e[k] * 0.3; // 체력·돈만 무겁게 본다(사람이 고르면 신뢰·성장까지 챙길 수 있다)
    });
    return s;
  }
  function autoAnswer(P, S, q) {
    var hp = S.res[hpId(P)], i, best, bs;
    if (q.kind === 'collapse') return S.sickUsed ? 'leave' : 'sick';
    if (q.kind === 'assign') return {};
    if (q.kind === 'cross') { var op = P.CROSS.paths.filter(function (p) { return !p.hidden && (!p.need || p.need.ok(S)); }); return (op[0] || P.CROSS.paths[0]).id; }
    if (q.kind === 'yearEnd') { var y = yearEndInfo(P, S); return y.offer[0] || null; }
    if (q.kind === 'shop') { // 두 달 지출(또는 30)을 남기고 가장 싼 것 하나
      var keep = P.fixedNow ? P.fixedNow(S) * 2 : 30, l = shopList(P, S).filter(function (x) { return S.deco.indexOf(x.id) < 0 && x.price <= (S.coin || 0) - keep; }).sort(function (a, b) { return a.price - b.price; });
      return l.length ? [l[0].id] : [];
    }
    if (q.kind === 'cards') { // 체력이 낮으면 쉼부터, 그다음 체력이 덜 드는 카드로 두 칸(BAL.autoCards)
      var av = availableCards(P, S, q.sem), rest = av.filter(function (c) { return c.rest; }), non = av.filter(function (c) { return !c.rest; }).sort(function (a, b) { return a.cost - b.cost; });
      var g = goalOf(P, S), gres = {};
      if (g && g.cur) { var base = g.cur(S); Object.keys(S.res).forEach(function (k) { var S2 = Object.assign({}, S, { res: Object.assign({}, S.res) }); S2.res[k] += 50; try { if (g.cur(S2) > base) gres[k] = 1; } catch (e) {} }); }
      var val = function (c) { var v = 0; Object.keys(c.gain || {}).forEach(function (k) { var x = c.gain[k]; if (x > 0) v += x * (gres[k] ? (P.BAL.autoGoalW || 3) : 1); }); return v / Math.max(0.3, c.cost); };
      if (P.BAL.autoGoalW !== 0) non.sort(function (a, b) { return val(b) - val(a) || a.cost - b.cost; }); // 올해 목표에 닿는 카드부터, 같으면 싼 것
      var pick = []; if (rest.length && hp < (P.BAL.autoRestBelow || 80)) pick.push(rest[0].id);
      while (pick.length < (P.BAL.autoCards || 2) && non.length) pick.push(non.shift().id);
      return pick;
    }
    if (q.kind === 'weekend') {
      var wk = lookup(P, S, q).choices; best = 0; bs = -1e9;
      for (i = 0; i < wk.length; i++) { var v = choiceScore(P, S, { fx: wk[i].fx }); if (v > bs) { bs = v; best = i; } }
      return best;
    }
    if (q.kind === 'custom') { var cu = P.hooks.custom && P.hooks.custom[q.id]; return cu && cu.auto ? cu.auto(S, q.data) : 0; } // 묶음이 무난한 쪽을 알려 줄 수 있다
    if (q.kind === 'note') return 0;
    var d = lookup(P, S, q); if (!d || !d.choices) return 0;
    best = 0; bs = -1e9;
    for (i = 0; i < d.choices.length; i++) { if (d.choices[i].off) continue; var sc = choiceScore(P, S, d.choices[i]); if (sc > bs + 0.01) { bs = sc; best = i; } }
    return best;
  }
  function head(S) { return S.queue[0] || null; }
  /* 9차: 딜레마 모양 창(딜레마·사건·갈림길 뒤 사건·사람 이야기·면담)을 지금 상태에 맞춰 꾸민다.
     - 선택지 when(S): 거짓이면 그 선택지는 보이지 않는다(앞 선택이 남긴 깃발로 열리는 선택지)
     - 창 alt: [{when(S), text?, title?}] 처음 맞는 것의 글로 바꾼다(앞 선택이 글에 묻어남)
     - BAL.dlgMul / BAL.dlgHp: 대표 해에 따라 체력 밖 수치 손익 배율, 체력 손실 배율. 숫자 또는 [[대표 해 id, 배율], ...]
     화면 미리보기·자동 고르기·적용이 모두 이 값을 쓴다. */
  var DLG_K = ['dilemma', 'event', 'pathEvent', 'arc', 'low'];
  function stageVal(P, S, v) {
    if (typeof v === 'number') return v; if (!v || !v.length) return 1;
    var out = 1; v.forEach(function (x) { if (sidx(P, x[0]) <= S.si) out = x[1]; }); return out;
  }
  /* v18: 한 주 길이 배율. BAL.weekK 가 숫자면 그대로, [[단계 id, 배율], …] 이면 그 단계부터. 없으면 1(전과 같음). 화면(main.js)과 sim 이 함께 쓴다 */
  function weekK(P, S) {
    var v = P.BAL && P.BAL.weekK, k = !v ? 1 : S ? stageVal(P, S, v) : (typeof v === 'number' ? v : 1);
    var Vc = V(P); if (S && S.vary && Vc && Vc.weekK) k *= stageVal(P, S, Vc.weekK); // v21: 딜레마를 덜 보는 새 판은 한 주를 조금 길게(옛 저장본은 그대로)
    return k;
  }
  function scaleFx(P, fx, mul, hm) {
    if (!fx) return fx; var hp = hpId(P), o = {};
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (typeof v === 'number' && k === hp && v < 0) v = rI(v * hm);
      else if (typeof v === 'number' && k !== hp && isRes(P, k)) v = rI(v * mul);
      o[k] = v;
    });
    return o;
  }
  function dress(P, S, q, d) {
    if (!d || !d.choices || DLG_K.indexOf(q.kind) < 0) return d;
    var alt = (d.alt || []).filter(function (a) { return !a.when || a.when(S); })[0];
    var mul = stageVal(P, S, P.BAL.dlgMul) * (S.vary && V(P) && V(P).dlgK ? V(P).dlgK : 1), hm = stageVal(P, S, P.BAL.dlgHp); // v21: 딜레마를 덜 보는 새 판은 한 창의 손익을 조금 크게(dlgK)
    var sy = vSit(P, S), sd = sy && sy.dlg ? Object.assign({}, sy.dlg) : null; vStarts(P, S).forEach(function (x) { if (x.dlg) { sd = sd || {}; Object.keys(x.dlg).forEach(function (k) { sd[k] = (sd[k] || 1) * x.dlg[k]; }); } }); var cm = d.cast ? (vCastName(P, S, d.cast) || {}).mul : null; // v21: 그 해의 사정·끼운 사람이 손익을 바꾼다
    if (cm) { sd = sd ? Object.assign({}, sd) : {}; Object.keys(cm).forEach(function (k) { sd[k] = (sd[k] || 1) * cm[k]; }); }
    var cast = P.CAST && /\{p:/.test(String(d.text || '') + (d.title || '') + (d.tag || '') + d.choices.map(function (c) { return c.label + (c.note || '') + (c.out || []).map(function (u) { return u.news || ''; }).join(''); }).join(''));
    if (!alt && mul === 1 && hm === 1 && !sd && !cast && !d.choices.some(function (c) { return c.when; })) return d;
    var o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; });
    if (alt) { if (alt.text) o.text = alt.text; if (alt.title) o.title = alt.title; }
    if (cast) { o.text = vFill(P, S, o.text); o.title = vFill(P, S, o.title); o.tag = vFill(P, S, o.tag); }
    function sit(fx) { if (!sd || !fx) return fx; var r = {}; Object.keys(fx).forEach(function (k) { var v = fx[k]; r[k] = typeof v === 'number' && sd[k] && isRes(P, k) ? rI(v * sd[k]) : v; }); return r; }
    o.choices = d.choices.map(function (c, i) { return [c, i]; }).filter(function (ci) { return !ci[0].when || ci[0].when(S); }).map(function (ci) {
      var c = ci[0];
      var x = {}; Object.keys(c).forEach(function (k) { x[k] = c[k]; }); x._i = ci[1]; // v24: 원래 번호(결말 글이 읽음)
      if (mul === 1 && hm === 1 && !sd && !cast) return x;
      if (cast) { x.label = vFill(P, S, c.label); if (c.note) x.note = vFill(P, S, c.note); }
      x.fx = sit(scaleFx(P, c.fx, mul, hm));
      if (c.out) x.out = c.out.map(function (u) { var y = {}; Object.keys(u).forEach(function (k) { y[k] = u[k]; }); y.fx = sit(scaleFx(P, u.fx, mul, hm)); if (cast && u.news) y.news = vFill(P, S, u.news); return y; });
      return x;
    });
    return o;
  }
  /* 9차: 성향. 딜레마 모양 창에서 고른 선택지가 어느 쪽인지 센다(결말의 둘째 축).
     선택지 lean 이 있으면 그것, 없으면 같은 창의 다른 선택지와 견주어 가장 앞서는 쪽:
     self(체력·돈을 아낌) / people(신뢰) / craft(성장 수치·쌓이는 기록). rule 같은 것은 묶음이 lean 으로 단다.
     P.LEAN.axes{수치 id: 쪽} 로 묶음이 수치의 쪽을 바꿀 수 있다. */
  function LEAN(P) { return P.LEAN || (P.MORE && P.MORE.LEAN) || null; }
  function leanAxis(P, k) {
    var ax = LEAN(P) && LEAN(P).axes; if (ax && ax[k]) return ax[k];
    if (k === hpId(P) || k === 'coin') return 'self';
    var lr = lvRes(P); if (lr && k === lr.id) return 'craft';
    return isRes(P, k) ? 'people' : 'craft';
  }
  function leansOf(P, list) {
    var vals = list.map(function (c) {
      var e = expFx(c), v = { self: 0, people: 0, craft: 0 };
      Object.keys(e).forEach(function (k) { var a = leanAxis(P, k); if (v[a] === undefined) v[a] = 0; v[a] += e[k] * (k === 'coin' ? 0.2 : 1); });
      return v;
    });
    var axes = {}; vals.forEach(function (v) { Object.keys(v).forEach(function (a) { axes[a] = 1; }); });
    return list.map(function (c, i) {
      if (c.lean) return c.lean;
      var best = null, bm = 0;
      Object.keys(axes).forEach(function (a) {
        var col = vals.map(function (v) { return v[a] || 0; }), mx = Math.max.apply(0, col), mn = Math.min.apply(0, col);
        if (mx - mn < 1 || col[i] < mx) return; // 이 쪽에서 가장 앞서는 선택지만
        var others = col.filter(function (x, j) { return j !== i; }), m = (col[i] - Math.max.apply(0, others)) / (mx - mn); // 다음으로 나은 것과의 차이(비율)
        if (m > bm) { bm = m; best = a; }
      });
      return best;
    });
  }
  function leanCount(P, S, d, a) {
    if (!LEAN(P) || !d || !d.choices || d.choices.length < 2) return;
    var ls = leansOf(P, d.choices), kinds = {};
    ls.forEach(function (l) { if (l) kinds[l] = 1; });
    if (Object.keys(kinds).length < 2) return; // 고를 쪽이 하나뿐인 창은 세지 않는다
    S.lean = S.lean || {}; S.leanN = S.leanN || {};
    Object.keys(kinds).forEach(function (l) { S.leanN[l] = (S.leanN[l] || 0) + 1; });
    var my = ls[a || 0]; if (my) { S.lean[my] = (S.lean[my] || 0) + 1; S.yr.lean = S.yr.lean || {}; S.yr.lean[my] = (S.yr.lean[my] || 0) + 1; }
  }
  /* 가장 많이 고른 쪽: 그쪽을 고를 수 있었던 창 가운데 고른 비율이 가장 높은 쪽(4번 넘게 만난 쪽만). 0.45 아래면 'even'(두루) */
  function leanTop(P, S) {
    var L = S.lean || {}, N = S.leanN || {}, best = 'even', br = (LEAN(P) && LEAN(P).evenBelow) || 0.45;
    Object.keys(N).forEach(function (l) { if (N[l] < 4) return; var r = (L[l] || 0) / N[l]; if (r > br) { br = r; best = l; } });
    return best;
  }
  /* 결말 칭호: 성향 앞말 + 묶음의 칭호 */
  function endTitle(P, S) {
    var t = P.hooks.title ? P.hooks.title(S) : '', pre = leanPre(P, S, t);
    return pre ? pre + ' · ' + t : t;
  }
  /* v18: 성향 앞말. 칭호와 뜻이 부딪치거나 겹치는 조합은 묶음이 LEAN.fix['성향|칭호'] 로 따로 준다('' 면 앞말 없음) */
  function leanPre(P, S, t) {
    var Lx = LEAN(P), k = leanTop(P, S), L = Lx && Lx[k]; if (!L) return '';
    if (Lx.fix && Object.prototype.hasOwnProperty.call(Lx.fix, k + '|' + t)) return Lx.fix[k + '|' + t];
    return L.pre || '';
  }
  /* 결말 화면: 성향 앞말과 한 줄 */
  function leanEnd(P, S) { var L = LEAN(P) && LEAN(P)[leanTop(P, S)]; return L ? { pre: leanPre(P, S, P.hooks.title ? P.hooks.title(S) : ''), line: L.line || '' } : null; }
  /* 해 끝 줄: 올해 가장 많이 고른 쪽 */
  function leanYear(P, S) {
    var Lx = LEAN(P), y = S.yr && S.yr.lean; if (!Lx || !y) return null;
    var k = Object.keys(y).sort(function (a, b) { return y[b] - y[a]; })[0]; if (!k || !Lx[k]) return null;
    return [Lx.row || '', Lx[k].name || k];
  }
  function lookup(P, S, q) { return dress(P, S, q, lookup0(P, S, q)); }
  function lookup0(P, S, q) {
    if (q.kind === 'dilemma') return find(P.DILEMMAS, q.id);
    if (q.kind === 'event') return find(P.EVENTS, q.id);
    if (q.kind === 'pathEvent') return find(find(P.CROSS.paths, S.path).events, q.id);
    if (q.kind === 'custom') return P.hooks.custom[q.id].view(S, q.data, api(P, S));
    if (q.kind === 'low') return find((P.LOW || []).map(function (l) { l.id = l.res; return l; }), q.id);
    if (q.kind === 'note') return { title: q.head, text: q.text, rows: q.rows, choices: [{ label: P.T.ok || '', fx: {} }] };
    if (q.kind === 'arc') return find(P.MORE.ARCS, q.id);
    if (q.kind === 'day') { var dy = find(P.MORE.DAYS, q.id), sp = dy.steps[q.step || 0]; return { title: dy.name, tag: dy.name, text: sp.text, choices: sp.choices, day: dy, step: q.step || 0, last: (q.step || 0) >= dy.steps.length - 1 }; }
    if (q.kind === 'weekend') { var WK = P.MORE.WEEKEND; return { title: WK.head, choices: q.opts.map(function (id) { var o = find(WK.opts, id); return { label: o.name, fx: o.fx, icon: o.icon, id: o.id }; }) }; }
    return null;
  }
  function resolveOut(P, S, c) {
    var lines = [], res = [];
    applyFx(P, S, intFx(P, c.fx), false, res);
    if (c.flag) S.flags[c.flag] = true;
    if (c.spawn) spawnList(P, S, c.spawn);
    if (c.out) {
      var r = rnd(S), acc = 0, o = c.out[c.out.length - 1];
      for (var i = 0; i < c.out.length; i++) { acc += c.out[i].p; if (r < acc) { o = c.out[i]; break; } }
      if (o.delay) { S.later.push({ at: S.w + o.delay, fx: intFx(P, o.fx), flag: o.flag, news: o.news }); }
      else {
        applyFx(P, S, intFx(P, o.fx), false, res);
        if (o.flag) S.flags[o.flag] = true;
        if (o.spawn) spawnList(P, S, o.spawn);
        if (o.news) lines.push(o.news);
      }
    }
    return { fx: res, lines: lines };
  }
  /* v24: 고른 선택지(원래 번호)를 창 열쇠로 적어 둔다. 결말 글·갈라지는 줄기가 읽는다(S.chose['d:id']) */
  function noteChose(S, q, c, a) { if (q.id === undefined) return; S.chose = S.chose || {}; S.chose[vKeyOf(q.kind, q.id)] = c && c._i !== undefined ? c._i : (a || 0); }
  /* 대기열 맨 앞 창에 답한다. a 는 창마다 다르다(고른 번호, 카드 목록, 배정 묶음 등). */
  function answer(P, S, a) {
    var q = S.queue.shift(); if (!q) return null;
    var gq = GW_K.indexOf(q.kind) >= 0 && S.yr && !S.yr.goal ? goalOf(P, S) : null, g0 = null, gT = ''; S._gwT = ''; // v28: 고른 창이 올해 목표 수치를 얼마나 움직였는지
    if (gq) { try { g0 = gq.cur(S, api(P, S)); gT = ((lookup(P, S, q) || {}).title) || ''; } catch (e) { g0 = null; } }
    if (q.id !== undefined && ['dilemma', 'event', 'pathEvent', 'arc', 'low', 'custom'].indexOf(q.kind) >= 0) { S.seenN = S.seenN || {}; S.seenN[q.kind + ':' + q.id] = (S.seenN[q.kind + ':' + q.id] || 0) + 1; } // v18: 같은 창에 답한 횟수(묶음이 두 번째부터 글을 바꿀 때)
    var A = api(P, S), r = { fx: [], lines: [] };
    if (q.kind === 'dilemma' || q.kind === 'event' || q.kind === 'pathEvent' || q.kind === 'low') {
      var d = lookup(P, S, q), c = (d.choices || [{ fx: d.fx, out: d.out }])[a || 0]; noteChose(S, q, c, a);
      if (P.TERMS) learn(P, S, [d.title, d.text, d.tag].concat((d.choices || []).map(function (x) { return x.label; })).join(' '));
      if (d.title && q.kind !== 'event') news(P, S, d.title, 'event');
      if (d.choices) leanCount(P, S, d, a);
      r = resolveOut(P, S, c);
      r.lines.forEach(function (l) { news(P, S, l, 'event'); });
      if (P.hooks.dilemmaDone) P.hooks.dilemmaDone(S, d, a, A);
    } else if (q.kind === 'arc') {
      var ar = lookup(P, S, q), ac = ar.choices[a || 0]; noteChose(S, q, ac, a);
      if (P.TERMS) learn(P, S, [ar.title, ar.text].concat(ar.choices.map(function (x) { return x.label; })).join(' '));
      news(P, S, ar.title, 'event');
      leanCount(P, S, ar, a);
      r = resolveOut(P, S, ac);
      r.lines.forEach(function (l) { news(P, S, l, 'event'); });
      if (ac.note) news(P, S, ac.note, 'info');
      var who = ar.who, before = S.rel[who] === undefined ? 2 : S.rel[who];
      S.rel[who] = clamp(before + relDelta(P, ac), 0, 5);
      (S.arcLog[who] = S.arcLog[who] || []).push(ac.label);
      r.rel = { who: who, from: before, to: S.rel[who] };
      if (ar.photo) photo(P, S, vFill(P, S, ar.photo));
    } else if (q.kind === 'day') {
      var dv = lookup(P, S, q), dc = dv.choices[a || 0];
      if (P.TERMS) learn(P, S, dv.text + ' ' + dv.choices.map(function (x) { return x.label; }).join(' '));
      r = resolveOut(P, S, dc);
      r.lines.forEach(function (l) { news(P, S, l, 'event'); });
      var sg = daySig(dv.day); S.dayDone = S.dayDone || {}; (S.dayDone[sg] = S.dayDone[sg] || [])[dv.step] = a || 0; // 같은 행사 날을 다시 만나면 이대로
      if (!dv.last) S.queue.unshift({ kind: 'day', id: q.id, step: dv.step + 1 });
      else { news(P, S, dv.day.news, 'good'); photo(P, S, dv.day.photo, true); r.dayEnd = dv.day.id; }
    } else if (q.kind === 'weekend') {
      var WK = P.MORE.WEEKEND, wo = find(WK.opts, q.opts[a || 0]);
      r = { fx: applyFx(P, S, intFx(P, wo.fx)), lines: [] };
      S.track[wo.track] = (S.track[wo.track] || 0) + 1;
      var ln = wo.lines && wo.lines.length ? wo.lines[Math.floor(rnd(S) * wo.lines.length)] : wo.name;
      news(P, S, ln, 'info'); r.lines = [ln]; r.bubble = wo.bubble; r.weekend = wo.id;
    } else if (q.kind === 'shop') {
      (a || []).forEach(function (id) { buy(P, S, id); });
    } else if (q.kind === 'note') {
      r = { fx: [], lines: [] };
    } else if (q.kind === 'custom') {
      r = P.hooks.custom[q.id].choose(S, q.data, a, A) || r;
    } else if (q.kind === 'cards') {
      var ok = availableCards(P, S, q.sem).map(function (c) { return c.id; });
      S.cards = (a || []).filter(function (id) { return ok.indexOf(id) >= 0; }).slice(0, slots(P, S));
      S.cardsKey = S.si + ':' + q.sem;
      S.yr.cards = S.yr.cards.concat(S.cards);
    } else if (q.kind === 'assign') {
      Object.keys(a || {}).forEach(function (g) { S.assign[g] = a[g]; });
      (P.ASSIGN.groups || []).forEach(function (g) { var o = find(g.opts, S.assign[g.id]); if (o && o.gain && groupOpen(P, S, g)) applyFx(P, S, o.gain); });
    } else if (q.kind === 'cross') {
      var p = find(P.CROSS.paths, a);
      if (!p || p.hidden || (p.need && !p.need.ok(S))) { p = P.CROSS.paths.filter(function (x) { return !x.hidden && (!x.need || x.need.ok(S)); })[0] || P.CROSS.paths[0]; a = p.id; } // 아무 길도 안 열렸으면 첫 길
      S.path = a;
      news(P, S, p.name, 'year');
      if (p.onPick) applyFx(P, S, p.onPick);
      if (P.hooks.cross) P.hooks.cross(S, p, A);
    } else if (q.kind === 'collapse' && S.sick > 0) {
      // 쉬는 중에 남아 있던 쓰러짐 창은 아무 일 없이 닫는다
    } else if (q.kind === 'collapse') {
      S.collapses++; S.yr.col++;
      S.res[hpId(P)] = 0;
      clearHand(P, S);
      if (a === 'sick' && !S.sickUsed) {
        S.sickUsed = true; S.sickTotal++; S.sick = P.BAL.sickWeeks; S.cards = [];
        if (P.BAL.sickCoin) applyFx(P, S, { coin: P.BAL.sickCoin }); // 대신 맡아 줄 사람에게 드는 돈
        news(P, S, P.T.sickNews || '', 'bad');
      } else {
        S.rests.push(S.si); S.res[hpId(P)] = P.BAL.leaveHp; S.cards = []; S.tasks = []; S.later = [];
        S.calm = S.w + 2;
        if (S.yr.rest !== true) S.yr.rest = P.BAL.leaveTo === 'sem' ? 'sem' : true;
        news(P, S, P.T.leaveNews || '', 'bad');
        if (P.BAL.leaveTo === 'sem') {
          var nx = P.CAL.sems.filter(function (s) { return s.at > S.w; })[0];
          if (P.hooks.leaveWeeks) P.hooks.leaveWeeks(S, S.w, nx ? nx.at : WPY(P), A);
          S.w = nx ? nx.at : WPY(P); S.calm = S.w + 2;
          S.restSem = (S.restSem || 0) + 1;
          if (nx) { S.queue = S.queue.filter(function (x) { return x.kind !== 'cards'; }); if (cardsOpen(P, S, P.CAL.sems.indexOf(nx))) S.queue.push({ kind: 'cards', sem: P.CAL.sems.indexOf(nx) }); }
          else pushYearEnd(P, S);
        } else {
          if (P.hooks.leaveWeeks) P.hooks.leaveWeeks(S, S.w, WPY(P), A);
          S.yr.rest = true; S.w = WPY(P);
          S.queue = S.queue.filter(function (x) { return x.kind !== 'dilemma' && x.kind !== 'cards'; });
          pushYearEnd(P, S);
        }
      }
    } else if (q.kind === 'yearEnd') {
      // a = 고른 노하우 id
      if (a && S.know.indexOf(a) < 0) S.know.push(a);
      S.hist.push({ si: S.si, rest: S.yr.rest === true, restSem: S.yr.rest === 'sem', line: yearLine(P, S), sick: S.sickUsed, goal: S.yr.goal, col: S.yr.col });
      // S.endNow: 묶음이 그해 끝에 결말을 낸다(장교 모드의 이른 전역)
      if (S.si >= P.STAGES.length - 1 || S.endNow) { S.ended = true; S.queue.unshift({ kind: 'ending' }); if (P.hooks.ending) P.hooks.ending(S, A); }
      else S.queue.unshift({ kind: 'skip', from: S.si, to: S.si + 1 });
    } else if (q.kind === 'skip') {
      var lr1 = lvRes(P); S.lg = lr1 && S.yr.start ? S.res[lr1.id] - S.yr.start[lr1.id] : 0; // 지난해에 오른 만큼(goalFit)
      var lines = skipYears(P, S, q.from, q.to);
      S.si = q.to; S.tasks = []; S.sick = 0;
      yearOpen(P, S, false);
      r.lines = lines.concat(S.openLines || []);
    } else if (q.kind === 'ending') {
      S.queue.unshift(q); // 결말은 닫히지 않는다
    }
    if (g0 !== null && S.yr && goalOf(P, S) === gq) { var g1 = null; try { g1 = gq.cur(S, api(P, S)); } catch (e) {} if (typeof g1 === 'number' && Math.abs(g1 - g0) >= 0.5) { var gw = S.yr.gw = S.yr.gw || { n: 0, by: {} }; gw.n = r1(gw.n + g1 - g0); gw.by[gT] = r1((gw.by[gT] || 0) + g1 - g0); if (g1 > g0) S._gwT = gT; } }
    goalCheck(P, S); S._gwT = '';
    hold(P, S);
    if (!S.sick && S.res[hpId(P)] <= 0 && q.kind !== 'collapse' && q.kind !== 'skip' && !S.ended && !S.queue.some(function (x) { return x.kind === 'collapse'; })) S.queue.unshift({ kind: 'collapse' });
    return r;
  }

  /* v28: 해 끝 화면의 목표 줄 아래 한 줄. 고른 창이 올해 목표 수치를 얼마나 움직였는지(묶음 hooks.goalWhy 가 있으면 그것) */
  var GW_K = ['dilemma', 'event', 'pathEvent', 'low', 'arc', 'custom', 'day'];
  function goalWhy(P, S, g) {
    var gw = S.yr.gw || { n: 0, by: {} }, up = gw.n >= 0, ks = Object.keys(gw.by).filter(function (k) { return k && (up ? gw.by[k] >= 0.5 : gw.by[k] <= -0.5); }).sort(function (a, b) { return up ? gw.by[b] - gw.by[a] : gw.by[a] - gw.by[b]; }); // 합과 같은 쪽으로 가장 크게 움직인 창
    var info = { ok: S.yr.goal === 'ok', n: gw.n, top: ks.slice(0, 2).map(function (k) { return [k, gw.by[k]]; }), goal: g };
    if (P.hooks.goalWhy) return P.hooks.goalWhy(S, info) || '';
    return '';
  }
  function yearLine(P, S) { return P.hooks.yearLine ? P.hooks.yearLine(S) : ''; }

  /* ---------- 해 마침 정보(화면이 읽음) ---------- */
  function yearEndInfo(P, S) {
    var A = api(P, S);
    var rows = P.hooks.yearRows ? P.hooks.yearRows(S, A) : [];
    var letter = S.yr.rest === true ? (P.hooks.restLetter ? P.hooks.restLetter(S, A) : '') : P.hooks.letter ? P.hooks.letter(S, A) : '';
    var lastY = S.si >= P.STAGES.length - 1 || !!S.endNow;
    if (lastY) S.yr.offer = [];
    if (!S.yr.offer) {
      var pool = P.KNOWHOW.filter(function (k) { return S.know.indexOf(k.id) < 0; }), offer = [];
      while (pool.length && offer.length < 3) offer.push(pool.splice(Math.floor(rnd(S) * pool.length), 1)[0].id);
      S.yr.offer = offer;
    }
    S.yr.offer = S.yr.offer.filter(function (id) { return S.know.indexOf(id) < 0; });
    var g = goalOf(P, S), ly = leanYear(P, S); if (ly && ly[0]) rows = rows.concat([ly]);
    return { rows: rows, letter: letter, offer: S.yr.offer, last: lastY, goal: g ? { text: g.text, ok: S.yr.goal === 'ok', at: goalAt(P, S, g), why: goalWhy(P, S, g) } : null };
  }

  /* ---------- 대표 해 사이 세월 ---------- */
  function skipInfo(P, S, from, to) {
    var a = P.STAGES[from], b = P.STAGES[to];
    var gap = (b.year !== undefined && a.year !== undefined) ? (b.year - a.year - 1) : 0;
    return { from: a, to: b, gap: gap, text: (P.SKIP && P.SKIP(a, b)) || '' };
  }
  function skipYears(P, S, from, to) {
    var info = skipInfo(P, S, from, to), n = info.gap, lines = [];
    var lr = lvRes(P);
    if (n > 0) {
      // 직전 해의 습관으로 쌓이는 양을 셈
      var y = S.yr, tot = y.good + y.quick + y.miss || 1;
      var care = (y.good + 0.5 * y.quick) / tot;            // 제대로 한 비율
      var rest = y.rest || y.cards.indexOf((find(P.CARDS, 'rest') || {}).id) >= 0;
      if (lr) {
        var lv0 = level(P, S), yr0 = y.rest === true ? 0 : (S.res[lr.id] - y.start[lr.id]);
        var yearGain = Math.max(2, Math.min(yr0 * 0.35, P.BAL.skipCap || 14) + 3 * care);
        S.res[lr.id] = clampRes(P, lr.id, S.res[lr.id] + yearGain * n);
        var lv1 = level(P, S);
        lines.push([lr.name, lv1 > lv0 ? lv0 + (P.T.stage || '') + (P.T.from || '에서 ') + lv1 + (P.T.stage || '') + (P.T.to || '로') : lv1 + (P.T.stage || '')]);
      }
      if (P.hooks.skip) P.hooks.skip(S, n, info, lines, { care: care, rest: rest, avgHp: y.n ? y.hpSum / y.n : 50 }, api(P, S));
    } else if (P.hooks.skip) P.hooks.skip(S, 0, info, lines, {}, api(P, S));
    var hp = hpId(P);
    S.res[hp] = clampRes(P, hp, Math.max(S.res[hp], P.BAL.yearHp || 75));
    S.skipLines = lines;
    return lines;
  }

  /* ---------- 미리보기 문구 ---------- */
  function resName(P, k) { var r = find(P.RES, k); if (r) return r.name; var c = find(P.CNT || [], k); if (c) return c.name; if (k === 'coin' && P.MORE && P.MORE.WALLET) return P.MORE.WALLET.name || ''; return (P.T.names && P.T.names[k]) || ''; }
  function fxText(P, fx, sep) {
    if (!fx) return '';
    function sh(k) { var v = fx[k]; return (k !== 'coin' && isRes(P, k)) ? rI(v) : r1(v); } // v18: 수치(체력·신뢰 등)는 정수, 쌓이는 점수·통장은 소수 한 자리
    return Object.keys(fx).filter(function (k) { return typeof fx[k] === 'number' && sh(k) && resName(P, k); }).map(function (k) {
      var v = sh(k); return resName(P, k) + ' ' + (v > 0 ? '+' : '−') + Math.abs(v) + (k === 'coin' && P.MORE && P.MORE.WALLET ? P.MORE.WALLET.unit || '' : '');
    }).join(sep || ' · ');
  }
  /* 선택지 아래 한 줄: 지금 받는 것 · 나중에 올 수 있는 것(확률). 같은 자원이 한 묶음 안에서 겹치지 않는다. */
  function choicePreview(P, c) {
    var parts = [];
    var a = fxText(P, c.fx, ', '); if (a) parts.push(a);
    if (c.out) {
      var now = [], later = [];
      c.out.slice().sort(function (x, y) { return y.p - x.p; }).forEach(function (x) {
        var t = fxText(P, x.fx, ', '); if (!t) return;
        var s = (x.p < 1 ? Math.round(x.p * 100) + '% ' : '') + t;
        (x.delay ? later : now).push(s);
      });
      if (now.length) parts.push(now.join(' / '));
      if (later.length) parts.push((P.T.laterWord || '나중에') + ' ' + later.join(' / '));
    }
    if (!parts.length && P.T.nothing) parts.push(P.T.nothing);
    if (c.note) parts.push(c.note);
    return parts.filter(Boolean).join(' · ');
  }

  /* v32: 화면에 보일 지금 길. 묶음 hooks.pathShown(S) 가 숨은 길(paths[].hidden: 갈림길 창에 안 나오는 길) id 를 돌려주면 그 길, 아니면 S.path */
  function pathOf(P, S) {
    if (!P.CROSS || !S || !S.path) return null;
    var id = P.hooks && P.hooks.pathShown ? P.hooks.pathShown(S) : null;
    return (id && find(P.CROSS.paths, id)) || find(P.CROSS.paths, S.path);
  }

  /* ---------- 지난 기록용 ---------- */
  function summary(P, S) {
    var title = P.hooks.title ? P.hooks.title(S) : '';
    return { mode: P.id, title: title, path: S.path, rests: S.rests.length, sick: S.sickTotal, at: Date.now(), goals: goalCount(P, S) };
  }

  function goalCount(P, S) {
    var ok = S.hist.filter(function (h) { return h.goal === 'ok'; }).length, all = P.GOALS ? P.STAGES.filter(function (st) { return P.GOALS[st.id]; }).length : 0;
    return { ok: ok, all: all };
  }
  function api(P, S) {
    return {
      rnd: function () { return rnd(S); }, pick: function (a) { return pick(S, a); },
      news: function (t, c) { news(P, S, t, c); }, fx: function (fx) { return applyFx(P, S, fx); },
      spawn: function (k) { spawnList(P, S, [k]); }, queue: function (q, front) { if (front) S.queue.unshift(q); else S.queue.push(q); },
      level: function () { return level(P, S); }, month: function () { return month(P, S.w); }, stage: function () { return P.STAGES[S.si]; },
      later: function (x) { S.later.push(x); }, goals: function () { return goalCount(P, S); }, tutOn: function () { return tutOn(P, S); },
      shift: function () { return shiftOf(P, S); }, vac: function () { return isVac(P, S.w); }, mods: function () { return mods(P, S); },
      clamp: clamp, r1: r1, find: find, P: P, S: S
    };
  }

  var FPCore = {
    newGame: newGame, tick: tick, answer: answer, head: head, lookup: lookup, doTask: doTask, autoPick: autoPick, autoAnswer: autoAnswer, tutStep: tutStep,
    termsIn: termsIn, learn: learn, termCount: termCount,
    taskCost: taskCost, cardCost: cardCost, availableCards: availableCards, mods: mods, level: level, month: month,
    isVac: isVac, shiftOf: shiftOf, semIdx: semIdx, dateText: dateText, fxText: fxText, choicePreview: choicePreview,
    yearEndInfo: yearEndInfo, skipInfo: skipInfo, summary: summary, api: api, hpId: hpId, lvRes: lvRes, find: find,
    WPY: WPY, r1: r1, clamp: clamp, rnd: rnd, groupOpen: groupOpen, stageOf: stageOf, resName: resName,
    slots: slots, tutOn: tutOn, goalNow: goalNow, goalCount: goalCount, goalCheck: goalCheck,
    fix: fix, buy: buy, shopList: shopList, photo: photo, hold: hold, sidx: sidx, person: person,
    vSit: vSit, vFill: vFill, castName: vCastName, vStart: vStart, vStarts: vStarts, vSrc: vSrc, vReads: vReads, vPlan: vPlan,
    lightPick: lightPick, lightSec: lightSec, weekK: weekK, rI: rI, intFx: intFx, leanPre: leanPre, leansOf: leansOf, leanTop: leanTop, endTitle: endTitle, leanEnd: leanEnd, goalTask: goalTask, quickRisk: quickRisk, pathOf: pathOf
  };
  root.FPCore = FPCore;
  if (typeof module !== 'undefined' && module.exports) module.exports = FPCore;
})(typeof window !== 'undefined' ? window : globalThis);
