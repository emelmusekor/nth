/* 모드 묶음을 엔진 모양으로 맞추는 공용 도구. 낱말은 다루지 않고 키와 모양만 바꾼다. */
(function (root) {
  'use strict';
  var K = {};
  /* 연차(year)로 적힌 것을 대표 해 id 로. 그 해가 대표 해에 없으면 null */
  K.stageByYear = function (STAGES, y) { for (var i = 0; i < STAGES.length; i++) if (STAGES[i].year === y) return STAGES[i].id; return null; };
  /* 연차 기준 from → 처음 열리는 대표 해 번호 */
  K.fromYear = function (STAGES, y) { for (var i = 0; i < STAGES.length; i++) if ((STAGES[i].year || 0) >= y) return i; return STAGES.length; };
  K.stageIndex = function (STAGES, id) { for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return i; return -1; };
  /* 데이터의 주(1부터)를 엔진의 주(0부터)로 */
  K.w0 = function (w) { return Math.max(0, (w || 1) - 1); };
  /* 딜레마·사건: year 나 stage 가 적힌 것 → stage id 와 0부터 세는 week */
  K.timed = function (STAGES, list) {
    var out = [];
    (list || []).forEach(function (d) {
      var x = Object.assign({}, d);
      if (x.stage === undefined && x.year !== undefined) x.stage = K.stageByYear(STAGES, x.year);
      else if (typeof x.stage === 'number') x.stage = K.stageByYear(STAGES, x.stage);
      if (x.stage === null) return; // 대표 해가 아닌 해의 일은 건너뜀
      x.week = K.w0(x.week);
      out.push(x);
    });
    return out;
  };
  /* 예고 사건: when:{그룹키: 옵션, week} → {group, opt, week} 또는 cond */
  K.warn = function (list, groupKeys, extra) {
    return (list || []).map(function (e) {
      var x = Object.assign({}, e), w = e.when || {};
      x.week = K.w0(w.week);
      groupKeys.forEach(function (g) { if (w[g] !== undefined) { x.group = g; x.opt = w[g]; } });
      if (extra) { var c = extra(w); if (c) x.cond = c; }
      return x;
    });
  };
  /* 편지 한 줄: list = [{text, ok(S)}]. 지금 상태에 맞는 줄 가운데 아직 안 쓴 것만 고르고, 다 쓰면 다시 돌립니다. */
  K.letter = function (S, A, list, key) {
    key = key || 'letter';
    S.used = S.used || {}; var used = S.used[key] = S.used[key] || [];
    var fit = list.filter(function (x) { return !x.ok || x.ok(S); });
    if (!fit.length) return '';
    var fresh = fit.filter(function (x) { return used.indexOf(x.text) < 0; });
    if (!fresh.length) { fit.forEach(function (x) { var i = used.indexOf(x.text); if (i >= 0) used.splice(i, 1); }); fresh = fit; }
    var x = fresh[Math.floor(A.rnd() * fresh.length)];
    used.push(x.text);
    return x.text;
  };
  /* 게임 화면에 쓰지 않는 해명 문장을 걸러 냅니다(도감에는 그대로 둠) */
  var NOPE = /확인하지 못|확인되지 않|공개된 자료가 적|정하지 않습니다|얻는 것과 (잃는|놓치는|치르는) 것|게임 속 점수 기준|게임 속 점수 계산/;
  K.clean = function (t) {
    if (!t) return t;
    var parts = String(t).split(/(?<=\.)\s+/);
    return parts.filter(function (x) { return !NOPE.test(x); }).join(' ');
  };
  /* 을/를 */
  /* 받침에 맞는 조사: K.josa('학위 뒤 1년', '으로') → '학위 뒤 1년으로'. 숫자로 끝나면 읽는 소리로 판단 */
  var NUMJ = { '0': 1, '1': 8, '2': 0, '3': 1, '4': 0, '5': 0, '6': 1, '7': 8, '8': 8, '9': 0 }; // 0 없음, 1 있음, 8 ㄹ
  function jong(w) {
    w = String(w).replace(/[\s)\]'"」』.]+$/, '');
    var ch = w.charAt(w.length - 1), c = w.charCodeAt(w.length - 1);
    if (c >= 0xAC00 && c <= 0xD7A3) { var j = (c - 0xAC00) % 28; return j === 0 ? 0 : j === 8 ? 8 : 1; }
    if (/[0-9]/.test(ch)) return NUMJ[ch];
    return 0;
  }
  K.jong = jong;
  K.josa = function (w, j) {
    var t = jong(w), pair = { '을': ['을', '를'], '를': ['을', '를'], '이': ['이', '가'], '가': ['이', '가'], '은': ['은', '는'], '는': ['은', '는'], '과': ['과', '와'], '와': ['과', '와'], '으로': ['으로', '로'], '로': ['으로', '로'], '이다': ['이다', '다'] }[j];
    if (!pair) return w + j;
    if (pair[0] === '으로') return w + (t === 1 ? '으로' : '로');
    return w + (t ? pair[0] : pair[1]);
  };
  K.eul = function (w) { var c = String(w).charCodeAt(String(w).length - 1); if (c < 0xAC00 || c > 0xD7A3) return /[0-9]$/.test(w) ? (/[136780]$/.test(w) ? '을' : '를') : '를'; return (c - 0xAC00) % 28 ? '을' : '를'; };
  /* 세 모드가 같이 쓰는 화면 낱말(모드 data 의 T 가 같은 키를 가지면 그쪽이 이김) */
  K.T = {
    tutDone: '마쳤습니다', goalHead: '올해 목표', goalOk: '이룸', goalFail: '못 이룸', goalDone: '올해 목표를 이루었습니다', goalByChoice: '「{t}」에서 고른 것으로 올해 목표를 이루었습니다 · {g}', goalBonus: '노하우 한 장을 더 얻었습니다',
    lateTask: '빨리 넘긴 일이 더 큰 일이 되어 돌아왔습니다.', laterWord: '나중에', bigTag: '다시 온 일',
    goodHint: '체력이 더 들고 신뢰나 실력이 오릅니다.', quickHint: '체력이 덜 들지만 오르는 것이 없고, 가끔 더 큰 일이 되어 돌아옵니다.',
    from: '에서 ', to: '로', slots: '칸', locked: '잠김', needNow: '지금', grade: '등급', goalsSum: '이룬 목표', yearWord: '해'
  };
  /* v24: 결말 글 조립. bits = [{id, g: 묶음, when(S), text: 글 또는 fn(S)}], o = {order: [묶음...], quota: {묶음: 수}, fill(t)}.
     묶음마다 조건이 맞는 글 가운데 판 씨앗으로 섞어 quota 개를 고른다(같은 판은 늘 같은 글). 돌려주는 것: [{g, id, text}] */
  K.endBits = function (S, bits, o) {
    o = o || {}; var seed = String((S.vary && S.vary.seed) || S.seed || S.rs || 0), out = [];
    function h(id) { var x = 2166136261, t = seed + ':' + id; for (var i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = (x * 16777619) >>> 0; } return x; }
    (o.order || []).forEach(function (g) {
      var ok = bits.filter(function (b) { if (b.g !== g) return false; try { return !b.when || !!b.when(S); } catch (e) { return false; } });
      ok.sort(function (a, b) { return (b.pri || 0) - (a.pri || 0) || h(a.id) - h(b.id); });
      ok.slice(0, (o.quota && o.quota[g]) || 1).forEach(function (b) { var t = typeof b.text === 'function' ? b.text(S) : b.text; if (t) out.push({ g: g, id: b.id, text: o.fill ? o.fill(t) : t }); });
    });
    return out;
  };
  /* v24: 올해 사정 두 개를 한 문장으로("…해와 …해가 있었습니다.") */
  K.sitLine = function (P, S) {
    var lg = (S.vary && S.vary.sitLog) || {}, nm = [];
    Object.keys(lg).forEach(function (k) { (P.SITS || []).forEach(function (x) { if (x.id === lg[k] && nm.indexOf(x.name) < 0) nm.push(x.name); }); });
    if (nm.length < 2) return '';
    var sd = (S.vary.seed || 0) >>> 0, a = nm[sd % nm.length], rest = nm.filter(function (x) { return x !== a; }), b = rest[(sd >>> 4) % rest.length];
    return K.josa(a, '과') + ' ' + K.josa(b, '이') + ' 있었습니다.';
  };
  /* v24: 결말 글 짜기. o = {bits, path(길 결말 글: 첫 문장만 씀), fill(t), who0(사람 조각이 없을 때 한 줄), q{start,choice,stem,person}}
     문단 셋: [시작 조건 · 길] [큰 선택 · 줄기] [사람 · 올해 사정]. 문단은 \n 으로 나뉜다 */
  K.endCompose = function (P, S, o) {
    var q = Object.assign({ start: 1, choice: 1, stem: 1, person: 1 }, o.q || {});
    var b = K.endBits(S, o.bits || [], { order: ['start', 'choice', 'stem', 'person'], quota: q, fill: o.fill });
    function of(g) { return b.filter(function (x) { return x.g === g; }).map(function (x) { return x.text; }); }
    var p1 = o.path ? String(o.path).split(/(?<=[다요]\.)\s+/)[0] : '';
    var who = of('person'); if (!who.length && o.who0) who = [o.who0];
    return [of('start').concat([p1]), of('choice').concat(of('stem')), who.concat([K.sitLine(P, S)])]
      .map(function (p) { return p.filter(Boolean).join(' '); }).filter(Boolean).join('\n');
  };
  /* 큰돈 읽기: 1억(10000만)부터 '1억 4305만 원'으로 적는다. n = 만 원 수, u = 단위 글(만 원) */
  K.won = function (n, u) {
    var a = Math.abs(Math.round(n)); if (a < 10000) return n + u;
    return (n < 0 ? '−' : '') + Math.floor(a / 10000) + '억' + (a % 10000 ? ' ' + a % 10000 + '만' : '') + (/원$/.test(u) ? ' 원' : '');
  };
  K.slotKnow = function (id, name, text) { return { id: id, name: name, icon: 'flag', text: text, mod: { slots: 1 } }; };
  /* v28: 해 끝 화면 목표 줄 아래 한 줄(엔진 hooks.goalWhy 에서 부름). info = 엔진 goalWhy 정보, M = { 수치키: [이름, 단위] }, 목표 객체에 key(수치키)가 있어야 함.
     고른 창이 움직인 몫이 작으면(작음 = small, 기본 0.5) "일로 채웠습니다" / "모자란 …" 만 */
  K.GW = { ok: '고른 창으로 {m} {n}', okTop: '고른 창으로 {m} {n} · 가장 큰 것 「{t}」 {d}', okNone: '고른 창과 상관없이 일로 채웠습니다',
    fail: '모자란 {m} {gap}', failSome: '모자란 {m} {gap} · 고른 창으로 {n}', failTop: '모자란 {m} {gap} · 고른 창으로 {n}, 가장 큰 것 「{t}」 {d}' };
  K.goalWhy = function (S, info, M, small) {
    var g = info.goal, k = g && g.key, mu = k && M[k]; if (!mu) return '';
    var com = function (v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
    var sg = function (v) { v = Math.round(v); return (v >= 0 ? '+' : '−') + com(Math.abs(v)) + mu[1]; };
    var top = info.top[0], o = { m: mu[0], n: sg(info.n), t: top ? top[0] : '', d: top ? sg(top[1]) : '' };
    var big = Math.abs(info.n) >= (small || 0.5), f = function (t) { return t.replace(/\{(\w+)\}/g, function (x, y) { return o[y] !== undefined ? o[y] : x; }); };
    if (info.ok) return f(big ? (top ? K.GW.okTop : K.GW.ok) : K.GW.okNone);
    var cur = 0; try { cur = g.cur(S); } catch (e) {}
    o.gap = com(Math.max(1, Math.round(g.target - cur))) + mu[1];
    return f(big ? (top ? K.GW.failTop : K.GW.failSome) : K.GW.fail);
  };
  root.PACKKIT = K;
  if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
