/* N년차 계정: 가입·로그인 창, 끝난 판 기록 올리기.
   서버는 account/ (https://nth-api.pages.dev). 엔진에는 main.js 의 고리 몇 줄만 있다(NTH_ACCT.ended, NTH_ACCT.endRow).
   비밀번호는 저장하지 않는다. 이 기기에는 토큰과 별명만 둔다(localStorage nth.token, nth.nick, nth.public).
   서버가 돌려주는 글(별명·칭호 등)은 모두 textContent 로 넣는다. */
(function (root) {
  'use strict';
  if (root.NTH_ACCT) return;
  var doc = root.document;
  var LOCAL = /^(127\.0\.0\.1|localhost)$/.test(root.location.hostname);
  var API = LOCAL ? (get('nth.api') || 'http://127.0.0.1:8793') : 'https://nth-api.pages.dev';
  var SRC = (doc.currentScript && doc.currentScript.src) || '';
  var SITE = SRC ? SRC.replace(/engine\/account\.js(\?.*)?$/, '') : '../';
  var BOARD = SITE + 'board/';
  var VER = 'v25';
  var RUNS_KEY = 'nth.acct.runs', RUNS_MAX = 40;

  // 별명 낱말. 서버 account/functions/_nickwords.js 와 같은 목록(바꿀 때 함께 고친다).
  var ADJ = ['느긋한', '용감한', '반짝이는', '씩씩한', '다정한', '조용한', '부지런한', '즐거운', '똑똑한', '푸른', '노란', '하얀', '빨간', '파란', '따뜻한', '시원한', '힘찬', '신나는', '차분한', '상냥한', '날쌘', '튼튼한', '포근한', '명랑한', '성실한', '꼼꼼한', '슬기로운', '재빠른', '든든한', '행복한', '맑은', '밝은', '동그란', '반가운', '멋진', '활발한', '침착한', '빛나는', '향긋한', '상쾌한', '너그러운', '친절한', '깔끔한', '산뜻한', '보송한', '말랑한', '폭신한', '늠름한'];
  var NOUN = ['수달', '고양이', '강아지', '토끼', '다람쥐', '거북', '펭귄', '고래', '돌고래', '부엉이', '참새', '판다', '앵무새', '사슴', '코알라', '햄스터', '오리', '백조', '기린', '코끼리', '사자', '호랑이', '너구리', '해달', '물개', '고슴도치', '나비', '꿀벌', '무당벌레', '반딧불이', '해바라기', '민들레', '소나무', '도토리', '구름', '무지개', '연필', '풍선', '자전거', '등대', '우체통', '감귤', '복숭아', '수박', '단풍잎', '별똥별', '눈사람', '종달새'];

  var M = { // 화면 글
    title: '계정', close: '닫기', signup: '가입', login: '로그인', nick: '별명', reroll: '다시 뽑기', pw: '비밀번호 (6자 이상)', pw2: '비밀번호 한 번 더',
    note: '이름이나 연락처는 받지 않습니다. 비밀번호를 잊으면 되찾을 수 없습니다.', doSignup: '가입하기', doLogin: '로그인',
    nickPh: '예: 느긋한 수달 27', mine: '내 기록 보기', pub: '내 기록 공개', on: '켜짐', off: '꺼짐', pubNote: '켜면 다른 사람도 별명과 결말 카드를 봅니다.',
    logout: '로그아웃', del: '계정 삭제', delHead: '계정과 올린 기록을 모두 지웁니다.', delPw: '비밀번호', delGo: '지우기', cancel: '그만두기',
    past: '이 기기 기록 {n}판 올리기', pastDone: '이 기기 기록을 올렸습니다.', busy: '잠시만요…',
    eNet: '연결이 안 됩니다. 잠시 뒤에 다시 해 주세요.', ePw: '비밀번호는 6자 이상입니다.', ePw2: '두 비밀번호가 다릅니다.', eNick: '별명을 적어 주세요.',
    endLocal: '이 판은 이 기기에만 남았습니다.', endBusy: '기록을 올리는 중입니다.', endOk: '내 기록에 올렸습니다.', endFail: '올리지 못했습니다. 다음에 다시 올립니다.',
    barLogin: '로그인 · 가입', barRec: '기록'
  };

  function get(k) { try { return root.localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null || v === undefined) root.localStorage.removeItem(k); else root.localStorage.setItem(k, v); } catch (e) {} }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function cut(s, n) { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) : s; }
  function int(v, lo, hi) { v = Math.round(Number(v) || 0); return Math.max(lo, Math.min(hi, v)); }
  function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function normNick(s) { return String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim(); }
  function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }

  /* ---------- 로그인 상태 ---------- */
  function me() { var t = get('nth.token'), n = get('nth.nick'); return t && n ? { token: t, nick: n, pub: get('nth.public') === '1' } : null; }
  function setMe(j) { if (!j) { set('nth.token', null); set('nth.nick', null); set('nth.public', null); } else { set('nth.token', j.token); set('nth.nick', j.nick); set('nth.public', j.public ? '1' : '0'); } changed(); }
  var subs = [];
  function changed() {
    subs.forEach(function (f) { try { f(me()); } catch (e) {} }); bars();
    var r = doc.querySelector('.nth-endrow'); if (r) r.outerHTML = endRow();
  }

  /* ---------- 서버 ---------- */
  function api(method, path, body, auth) {
    var h = {}, m = me();
    if (body !== undefined) h['Content-Type'] = 'application/json';
    if (auth && m) h.Authorization = 'Bearer ' + m.token;
    return root.fetch(API + '/api/' + path, { method: method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) })
      .then(function (r) {
        return r.json().catch(function () { return { ok: false, error: M.eNet }; }).then(function (j) {
          j = j || {}; j.status = r.status;
          if (r.status === 401 && auth && m && path !== 'account/delete') setMe(null); // 토큰이 끝났으면 로그아웃 상태로
          return j;
        });
      }, function () { return { ok: false, net: true, error: M.eNet, status: 0 }; });
  }

  /* ---------- 끝난 판 ---------- */
  function runs() { try { var a = JSON.parse(get(RUNS_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveRuns(a) {
    while (a.length > RUNS_MAX) { var i = a.findIndex(function (x) { return x.id; }); a.splice(i >= 0 ? i : 0, 1); } // 올린 것부터 오래된 순으로 뺀다
    set(RUNS_KEY, JSON.stringify(a));
  }
  // 대표 수치: 모드 묶음의 P.SCORE = {label, get(S)}. 없으면 성장 단계가 있는 자원 값.
  function score(P, S) {
    try { if (P.SCORE) return { v: Math.round(Number(P.SCORE.get(S)) || 0), label: cut(P.SCORE.label, 12) }; } catch (e) {}
    var r = (P.RES || []).filter(function (x) { return x.stages; })[0];
    return r ? { v: Math.round(S.res[r.id] || 0), label: cut(r.name, 12) } : { v: 0, label: '' };
  }
  function payload(P, S, x) {
    var C = root.FPCore, st = P.STAGES[S.si] || {}, gq = C.goalCount(P, S);
    var tc = P.TERMS && C.termCount ? C.termCount(P, S) : null, tb = tc && tc.all ? tc.n / tc.all : 0;
    var all = int(gq.all, 0, 20), ok = int(gq.ok, 0, all);
    var stars = gq.all ? Math.min(5, Math.round((gq.ok + tb) / gq.all * 5)) : 0; // main.js 결말 화면과 같은 셈
    var sc = score(P, S), sec = Math.round((S.playMs || 0) / 1000);
    var starts = ''; try { starts = (C.vStarts ? C.vStarts(P, S) : []).map(function (o) { return o.name; }).join(' · '); } catch (e) {}
    var opts = { played: ymd() };
    if (starts) opts.start = cut(starts, 80); // v34: 서버가 80자까지 받음(예전 30자에서 잘림)
    if (sec) opts.min = Math.max(1, Math.round(sec / 60));
    return {
      mode: P.id, path: cut(x.path, 30), opts: opts, years: int(S.endY || st.year || S.si + 1, 1, 45), stars: int(stars, 0, 5),
      endingTitle: cut(x.title, 60) || '끝', goalsOk: ok, goalsAll: all, score: sc.v, scoreLabel: sc.label,
      stats: { playSec: sec, rs: (S.rs || 0) % 1e9, rests: (S.rests || []).length, sick: S.sickTotal || 0 }, clientVer: VER
    };
  }
  var endSt = '';
  function endStatus(s) { endSt = s; var el = doc.getElementById('nthEndSt'); if (el) el.textContent = s; }
  function ended(P, S, x) {
    var a = runs(), m = me(), e = { k: (S.rs || 0) + '-' + Date.now(), p: payload(P, S, x), acc: m ? m.nick : null, id: null, at: Date.now() };
    a.push(e); saveRuns(a);
    if (!m) { endStatus(M.endLocal); return; }
    endStatus(M.endBusy);
    upload(e.k).then(function (okk) { endStatus(okk ? M.endOk : M.endFail); });
  }
  var flushing = null;
  function upload(k) {
    var e = runs().filter(function (x) { return x.k === k; })[0];
    if (!e || e.id) return Promise.resolve(!!e);
    return api('POST', 'run', e.p, true).then(function (j) {
      if (j.ok && j.id) { var a = runs(); a.forEach(function (x) { if (x.k === k) x.id = j.id; }); saveRuns(a); return true; }
      if (j.status === 400) { var b = runs(); b.forEach(function (x) { if (x.k === k) x.id = 'x'; }); saveRuns(b); } // 서버가 받지 않는 값이면 다시 보내지 않는다
      return false;
    });
  }
  // 이 계정으로 끝낸 판 가운데 못 올린 것을 다시 올린다
  function flush() {
    var m = me(); if (!m) return Promise.resolve(0);
    if (flushing) return flushing;
    var ks = runs().filter(function (x) { return x.acc === m.nick && !x.id; }).map(function (x) { return x.k; }), n = 0;
    flushing = ks.reduce(function (pr, k) { return pr.then(function () { return upload(k).then(function (o) { if (o) n++; }); }); }, Promise.resolve())
      .then(function () { flushing = null; return n; });
    return flushing;
  }
  function pastCount() { return runs().filter(function (x) { return !x.acc && !x.id; }).length; }
  function uploadPast() {
    var m = me(); if (!m) return Promise.resolve(0);
    var a = runs(); a.forEach(function (x) { if (!x.acc && !x.id) x.acc = m.nick; }); saveRuns(a);
    return flush();
  }

  /* ---------- 창 ---------- */
  var CSS = '' +
    '.nth-ov{position:fixed;inset:0;z-index:9000;background:rgba(10,12,20,.72);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}' +
    '.nth-box{width:100%;max-width:370px;max-height:100%;overflow:auto;box-sizing:border-box;padding:12px 14px 14px;font:17px/1.45 "Galmuri11",monospace;color:var(--text,#f1ecdd);background:var(--panel,#2b313a);border:2px solid #10141c;box-shadow:inset 2px 2px 0 var(--edge-hi,#6b7688),inset -2px -2px 0 var(--edge-lo,#16162a),4px 4px 0 rgba(10,10,20,.8);word-break:keep-all}' +
    '.nth-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.nth-hd b{font-size:20px;color:var(--amber,#f5b21a)}' +
    '.nth-box .btn{font:inherit;min-height:44px;padding:6px 12px;cursor:pointer}.nth-box .btn.sm{min-height:36px;padding:4px 10px;font-size:15px}' +
    '.nth-tabs{display:flex;gap:6px;margin-bottom:12px}.nth-tabs .btn{flex:1}.nth-tabs .btn.on{background:var(--amber,#f5b21a);color:var(--amber-ink,#3e2226)}' +
    '.nth-lb{display:block;font-size:15px;color:var(--dim,#a9b4c2);margin:8px 0 4px}' +
    '.nth-nick{font:22px/1.3 "Galmuri14",monospace;color:#fffbea;background:var(--panel2,#22262f);border:2px solid #10141c;padding:8px 10px;text-align:center}' +
    '.nth-row{display:flex;gap:6px;align-items:center;margin-top:6px}.nth-row>*{min-width:0}' +
    '.nth-box select,.nth-box input{font:17px "Galmuri11",monospace;color:var(--text,#f1ecdd);background:var(--panel2,#22262f);border:2px solid #10141c;box-shadow:inset 2px 2px 0 #10141c;min-height:42px;padding:4px 8px;box-sizing:border-box;width:100%;border-radius:0}' +
    '.nth-box select{flex:1}.nth-box input:focus,.nth-box select:focus{outline:2px solid var(--amber,#f5b21a)}' +
    '.nth-note{font-size:14px;color:var(--dim,#a9b4c2);margin:10px 0 0;line-height:1.5}' +
    '.nth-err{min-height:22px;font-size:15px;color:var(--bad,#ff6a4e);margin:8px 0 4px}.nth-ok{color:var(--good,#7dd35a)}' +
    '.nth-go{width:100%}.nth-sw{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0 2px}' +
    '.nth-sw .btn.on{background:var(--good,#7dd35a);color:#14301a}.nth-act{display:flex;gap:6px;margin-top:12px}.nth-act>*{flex:1;text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center}' +
    '.nth-endrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0 0;padding:6px 8px;background:var(--panel2,#22262f);font-size:var(--fs2,14px);color:var(--dim,#a9b4c2)}' +
    '.nth-endrow .btn{min-height:36px;padding:4px 10px;font-size:var(--fs2,14px);white-space:nowrap;text-decoration:none}' +
    '.nth-bar{display:flex;gap:8px;justify-content:center;margin:10px 0 0}.nth-bar .btn{font:15px "Galmuri14",monospace;min-height:36px;padding:4px 12px;text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}';
  function css() { if (doc.getElementById('nthCss')) return; var s = doc.createElement('style'); s.id = 'nthCss'; s.textContent = CSS; doc.head.appendChild(s); }
  function el(tag, cls, text, attrs) {
    var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text;
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e;
  }
  function btn(text, cls, fn) { var b = el('button', 'btn ' + (cls || 'dark'), text, { type: 'button' }); b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(b); }); return b; }

  var ov = null, view = 'signup', draft = null;
  function newDraft() { return { a: ADJ[rnd(ADJ.length)], n: NOUN[rnd(NOUN.length)], d: 10 + rnd(990) }; }
  function draftNick() { return draft.a + ' ' + draft.n + ' ' + draft.d; }
  function open(v) {
    css();
    if (!ov) {
      ov = el('div', 'nth-ov', null, { id: 'nthAcct', role: 'dialog', 'aria-modal': 'true' });
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); e.stopPropagation(); });
      doc.body.appendChild(ov);
    }
    view = v || (me() ? 'me' : 'signup');
    if (!draft) draft = newDraft();
    draw();
  }
  function close() { if (ov) { ov.remove(); ov = null; } }
  function draw() {
    if (!ov) return;
    ov.textContent = '';
    var box = el('div', 'nth-box'), hd = el('div', 'nth-hd');
    hd.appendChild(el('b', null, M.title)); hd.appendChild(btn(M.close, 'dark sm', close));
    box.appendChild(hd);
    if (me() && view !== 'delete') view = 'me';
    if (!me() && (view === 'me' || view === 'delete')) view = 'signup';
    (V[view] || V.signup)(box);
    ov.appendChild(box);
    var f = box.querySelector('input'); if (f && !('ontouchstart' in root)) f.focus();
  }
  function tabs(box) {
    var t = el('div', 'nth-tabs');
    t.appendChild(btn(M.signup, view === 'signup' ? 'on' : 'dark', function () { view = 'signup'; draw(); }));
    t.appendChild(btn(M.login, view === 'login' ? 'on' : 'dark', function () { view = 'login'; draw(); }));
    box.appendChild(t);
  }
  function pwInput(ph, auto) { return el('input', null, null, { type: 'password', autocomplete: auto, placeholder: ph, maxlength: '64' }); }
  function busy(b, on) { b.disabled = on; if (on) { b.dataset.t = b.textContent; b.textContent = M.busy; } else if (b.dataset.t) b.textContent = b.dataset.t; }
  var V = {
    signup: function (box) {
      tabs(box);
      box.appendChild(el('span', 'nth-lb', M.nick));
      var nk = el('div', 'nth-nick', draftNick(), { 'aria-live': 'polite' }); box.appendChild(nk);
      var row = el('div', 'nth-row'), sa = el('select', null, null, { 'aria-label': '꾸미는 말' }), sn = el('select', null, null, { 'aria-label': '이름' });
      ADJ.forEach(function (w) { var o = el('option', null, w); o.value = w; sa.appendChild(o); });
      NOUN.forEach(function (w) { var o = el('option', null, w); o.value = w; sn.appendChild(o); });
      sa.value = draft.a; sn.value = draft.n;
      function upd() { draft.a = sa.value; draft.n = sn.value; nk.textContent = draftNick(); }
      sa.addEventListener('change', upd); sn.addEventListener('change', upd);
      row.appendChild(sa); row.appendChild(sn);
      row.appendChild(btn(M.reroll, 'dark sm', function () { draft = newDraft(); sa.value = draft.a; sn.value = draft.n; upd(); }));
      box.appendChild(row);
      box.appendChild(el('span', 'nth-lb', M.pw));
      var p1 = pwInput('', 'new-password'); box.appendChild(p1);
      var p2 = pwInput(M.pw2, 'new-password'); p2.style.marginTop = '6px'; box.appendChild(p2);
      box.appendChild(el('p', 'nth-note', M.note));
      var err = el('div', 'nth-err', '', { role: 'alert' }); box.appendChild(err);
      var go = btn(M.doSignup, 'pri nth-go', function () {
        if (p1.value.length < 6) { err.textContent = M.ePw; return; }
        if (p1.value !== p2.value) { err.textContent = M.ePw2; return; }
        busy(go, true); err.textContent = '';
        api('POST', 'signup', { nick: draftNick(), password: p1.value }).then(function (j) {
          busy(go, false);
          if (!j.ok) { err.textContent = j.status === 409 ? '이미 있는 별명입니다. 다시 뽑아 주세요.' : (j.error || M.eNet); return; }
          p1.value = p2.value = ''; draft = null;
          setMe(j); view = 'me'; draw(); flush();
        });
      });
      box.appendChild(go);
    },
    login: function (box) {
      tabs(box);
      box.appendChild(el('span', 'nth-lb', M.nick));
      var ni = el('input', null, null, { type: 'text', autocomplete: 'username', placeholder: M.nickPh, maxlength: '24' }); box.appendChild(ni);
      box.appendChild(el('span', 'nth-lb', '비밀번호'));
      var p1 = pwInput('', 'current-password'); box.appendChild(p1);
      var err = el('div', 'nth-err', '', { role: 'alert' }); box.appendChild(err);
      var go = btn(M.doLogin, 'pri nth-go', function () {
        var n = normNick(ni.value);
        if (!n) { err.textContent = M.eNick; return; }
        if (!p1.value) { err.textContent = M.ePw; return; }
        busy(go, true); err.textContent = '';
        api('POST', 'login', { nick: n, password: p1.value }).then(function (j) {
          busy(go, false);
          if (!j.ok) { err.textContent = j.status === 401 ? '별명이나 비밀번호가 맞지 않습니다.' : (j.error || M.eNet); return; }
          p1.value = ''; setMe(j); view = 'me'; draw(); flush();
        });
      });
      p1.addEventListener('keydown', function (e) { if (e.key === 'Enter') go.click(); });
      box.appendChild(go);
    },
    me: function (box) {
      var m = me();
      box.appendChild(el('div', 'nth-nick', m.nick));
      var msg = el('div', 'nth-err', '', { role: 'status' });
      var pc = pastCount();
      if (pc) {
        var up = btn(fill(M.past, { n: pc }), 'dark nth-go', function () {
          busy(up, true);
          uploadPast().then(function () { var left = runs().filter(function (x) { return x.acc === m.nick && !x.id; }).length; busy(up, false); up.remove(); msg.className = left ? 'nth-err' : 'nth-err nth-ok'; msg.textContent = left ? M.endFail : M.pastDone; changed(); });
        });
        up.style.marginTop = '10px'; box.appendChild(up);
      }
      var sw = el('div', 'nth-sw'); sw.appendChild(el('span', null, M.pub));
      var tg = btn(m.pub ? M.on : M.off, m.pub ? 'on' : 'dark', function () {
        busy(tg, true);
        api('POST', 'account/public', { public: !me().pub }, true).then(function (j) {
          busy(tg, false);
          if (!j.ok) { msg.className = 'nth-err'; msg.textContent = j.error || M.eNet; return; }
          set('nth.public', j.public ? '1' : '0'); changed(); draw();
        });
      });
      tg.setAttribute('aria-pressed', m.pub ? 'true' : 'false'); tg.style.minWidth = '84px';
      sw.appendChild(tg); box.appendChild(sw);
      box.appendChild(el('p', 'nth-note', M.pubNote));
      box.appendChild(msg);
      var a = el('a', 'btn pri nth-go', M.mine, { href: BOARD }); a.style.cssText = 'display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:44px';
      box.appendChild(a);
      var act = el('div', 'nth-act');
      act.appendChild(btn(M.logout, 'dark', function () { api('POST', 'logout', {}, true); setMe(null); view = 'login'; draw(); }));
      act.appendChild(btn(M.del, 'dark', function () { view = 'delete'; draw(); }));
      box.appendChild(act);
      // 공개 상태는 서버 값으로 한 번 맞춘다
      if (!V._synced) { V._synced = 1; api('GET', 'me', undefined, true).then(function (j) { if (j.ok && me() && (j.public ? '1' : '0') !== get('nth.public')) { set('nth.public', j.public ? '1' : '0'); changed(); if (view === 'me') draw(); } }); }
    },
    delete: function (box) {
      box.appendChild(el('div', 'nth-nick', me().nick));
      box.appendChild(el('p', null, M.delHead));
      box.appendChild(el('span', 'nth-lb', M.delPw));
      var p1 = pwInput('', 'current-password'); box.appendChild(p1);
      var err = el('div', 'nth-err', '', { role: 'alert' }); box.appendChild(err);
      var act = el('div', 'nth-act');
      act.appendChild(btn(M.cancel, 'dark', function () { view = 'me'; draw(); }));
      var go = btn(M.delGo, 'pri', function () {
        if (!p1.value) { err.textContent = M.ePw; return; }
        busy(go, true);
        var nick = me().nick;
        api('POST', 'account/delete', { password: p1.value }, true).then(function (j) {
          busy(go, false);
          if (!j.ok) { err.textContent = j.status === 401 ? '비밀번호가 맞지 않습니다.' : (j.error || M.eNet); return; }
          saveRuns(runs().filter(function (x) { return x.acc !== nick; })); // 이 계정에 묶인 이 기기 기록도 뺀다
          setMe(null); view = 'signup'; draw();
        });
      });
      act.appendChild(go); box.appendChild(act);
    }
  };

  /* ---------- 결말 화면 한 줄, 첫 화면 단추 ---------- */
  function endRow() {
    var m = me();
    if (!endSt) endSt = m ? M.endBusy : M.endLocal;
    return '<div class="nth-endrow"><span id="nthEndSt">' + endSt.replace(/[<>&]/g, '') + '</span>' +
      (m ? '<a class="btn dark" href="' + BOARD + '">' + M.mine.replace(' 보기', '') + '</a>' : '<button class="btn dark" type="button" data-acct="open">' + M.barLogin + '</button>') + '</div>';
  }
  function bars() {
    var list = doc.querySelectorAll('[data-nth-bar]');
    Array.prototype.forEach.call(list, function (b) {
      var m = me(); b.textContent = ''; b.classList.add('nth-bar');
      b.appendChild(btn(m ? m.nick : M.barLogin, m ? 'dark' : 'pri', function () { open(); }));
      b.appendChild(el('a', 'btn dark', M.barRec, { href: BOARD }));
    });
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-acct]'); if (!t) return;
    e.preventDefault(); open(t.getAttribute('data-acct') === 'open' ? null : t.getAttribute('data-acct'));
  });
  function init() { css(); bars(); if (me()) flush(); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();

  root.NTH_ACCT = {
    API: API, BOARD: BOARD, SITE: SITE, ADJ: ADJ, NOUN: NOUN,
    me: me, api: api, open: open, close: close, onChange: function (f) { subs.push(f); },
    ended: ended, endRow: endRow, runs: runs, flush: flush, pastCount: pastCount, payload: payload
  };
})(typeof window !== 'undefined' ? window : globalThis);
