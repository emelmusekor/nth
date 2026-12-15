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
  var VER = 'v34';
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
    barLogin: '로그인 · 가입', barRec: '기록',
    // v34: 연표·선택 통계·공유
    tl: '연표', tlNone: '연표가 없는 판입니다.', tlLoad: '불러오는 중…', year: '{y}년차', cross: '갈림길: {t}', goal: '목표 이룸: {t}', goalOnly: '목표 이룸', sick: '병가', rest: '쉬어 간 해', end: '결말: {t}',
    pct: '이 선택을 고른 사람 {n}%',
    share: '공유', send: '보내기', save: '그림 저장', copy: '주소 복사', saved: '그림을 저장했습니다.', copied: '주소를 복사했습니다.', savedCopied: '그림을 저장하고 주소를 복사했습니다.',
    copyFail: '주소: {u}', goals: '이룬 목표 {a} / {b}', made: '그림을 만드는 중…'
  };
  var HOME = 'https://emelmusekor.github.io/nth/', GAME = 'N년차';

  function get(k) { try { return root.localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null || v === undefined) root.localStorage.removeItem(k); else root.localStorage.setItem(k, v); } catch (e) {} }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function cut(s, n) { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) : s; }
  function ell(s, n) { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; } // v34: 연표 글은 잘린 자리에 말줄임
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
  var endSt = '', lastEnd = null;
  function endStatus(s) { endSt = s; var el = doc.getElementById('nthEndSt'); if (el) el.textContent = s; }
  function ended(P, S, x) {
    var p = payload(P, S, x);
    try { p.timeline = compose(P, S, p.endingTitle, p.years); } catch (er) {} // v34: 연표(없어도 기록은 그대로)
    var a = runs(), m = me(), e = { k: (S.rs || 0) + '-' + Date.now(), p: p, acc: m ? m.nick : null, id: null, at: Date.now() };
    a.push(e); saveRuns(a); lastEnd = e;
    flushVotes(true);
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
    '.nth-bar{display:flex;gap:8px;justify-content:center;margin:10px 0 0}.nth-bar .btn{font:15px "Galmuri14",monospace;min-height:36px;padding:4px 12px;text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}' +
    // v34: 결말의 연표·공유 단추, 연표 창, 공유 창, 고른 뒤 한 줄
    '.nth-endbtns{display:flex;gap:6px;margin:6px 0 0}.nth-endbtns .btn{flex:1;min-height:40px;font:15px "Galmuri14",monospace;cursor:pointer}' +
    '.nth-sub{margin:-4px 0 10px;font-size:14px;color:var(--dim,#a9b4c2)}' +
    '.nth-tl{display:flex;flex-direction:column;gap:2px}.nth-tlr{display:flex;gap:8px;padding:6px 6px;background:var(--panel2,#22262f);border-left:4px solid var(--line,#454e5e)}' +
    '.nth-tlr.end{border-left-color:var(--amber,#f5b21a);margin-top:4px}.nth-tly{flex:none;width:52px;font:14px/1.5 "Galmuri14",monospace;color:var(--amber,#f5b21a)}' +
    '.nth-tlr>div{flex:1;min-width:0}.nth-tlr p{margin:0;font-size:15px;line-height:1.45;overflow-wrap:anywhere}.nth-tlr p+p{margin-top:2px}' +
    '.nth-tl .k-x{color:var(--info,#8fc8f0)}.nth-tl .k-g{color:var(--good,#7dd35a)}.nth-tl .k-r{color:var(--bad,#ff6a4e)}.nth-tl .k-l{color:var(--dim,#a9b4c2);font-size:14px}.nth-tl .k-e{color:#fffbea;font-family:"Galmuri14",monospace}' +
    '.nth-card{display:block;width:100%;height:auto;image-rendering:pixelated;border:2px solid #10141c;margin:2px 0 4px}' +
    '.nth-act .btn{padding:6px 6px;font-size:15px}' +
    '#toast .nth-pct{font-size:13px;color:var(--dim,#a9b4c2);padding:2px 8px}';
  function css() { if (doc.getElementById('nthCss')) return; var s = doc.createElement('style'); s.id = 'nthCss'; s.textContent = CSS; doc.head.appendChild(s); }
  function el(tag, cls, text, attrs) {
    var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text;
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e;
  }
  function btn(text, cls, fn) { var b = el('button', 'btn ' + (cls || 'dark'), text, { type: 'button' }); b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(b); }); return b; }

  var ov = null, view = 'signup', draft = null;
  function newDraft() { return { a: ADJ[rnd(ADJ.length)], n: NOUN[rnd(NOUN.length)], d: 10 + rnd(990) }; }
  function draftNick() { return draft.a + ' ' + draft.n + ' ' + draft.d; }
  function ensureOv() {
    css();
    if (!ov) {
      ov = el('div', 'nth-ov', null, { id: 'nthAcct', role: 'dialog', 'aria-modal': 'true' });
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); e.stopPropagation(); });
      doc.body.appendChild(ov);
    }
  }
  function open(v) {
    ensureOv();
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

  /* ---------- v34: 인생 연표 ----------
     main.js answer() 가 고르기 전(pre)·뒤(post)에 부른다. 판 상태 S.tl 에 짧은 흔적만 쌓고(저장본에 같이 남음),
     결말에서 해마다 한두 줄로 묶는다(compose). 재료: 갈림길, 고른 창(제목·고른 것·깃발이 새로 생겼는지·결과 소식),
     해 끝의 목표, S.hist(쉰 해·병가·해 끝 요약 줄). 엔진의 난수·수치는 건드리지 않는다. */
  var TL_KIND = { dilemma: 'd', event: 'e', pathEvent: 'p', low: 'l', arc: 'a', day: 'y', custom: 'c' };
  var VOTE_KIND = { dilemma: 1, event: 1, pathEvent: 1, low: 1, arc: 1, day: 1 };
  var ID_OK = /^[A-Za-z0-9_.:\-]{1,40}$/;
  function txt(n) { return n ? String(n.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function labelOf(b) { // 선택지 단추의 바로 아래 글만(번호 "1.", 미리보기, "자동으로 고름" 표시는 빼고)
    if (!b) return '';
    return Array.prototype.filter.call(b.childNodes, function (x) { return x.nodeType === 3; }).map(function (x) { return x.nodeValue; }).join(' ').replace(/\s+/g, ' ').trim();
  }
  function voteKey(q, S) {
    if (!VOTE_KIND[q.kind] || q.id === undefined) return null;
    var id = String(q.id), k = q.kind === 'pathEvent' ? 'p:' + S.path + '.' + id : q.kind === 'day' ? 'y:' + id + '.' + (q.step || 0) : TL_KIND[q.kind] + ':' + id;
    return ID_OK.test(k) ? k : null;
  }
  function pre(P, S, q, a, auto) {
    if (!q || !S) return null;
    if (P && P.id) loadStats(P.id);
    var x = { k: q.kind, si: S.si, auto: !!auto, nf: Object.keys(S.flags || {}).length };
    if (q.kind === 'cross') { var p = P.CROSS && (P.CROSS.paths || []).filter(function (z) { return z.id === a; })[0]; x.t = p ? p.name : ''; return x; }
    if (q.kind === 'yearEnd') { try { var g = root.FPCore.goalNow(P, S); if (g && g.state === 'ok') x.g = g.text; } catch (e) {} return x; }
    if (!TL_KIND[q.kind] || typeof a !== 'number') return null;
    var d = doc.getElementById('dialog'), bs = d ? d.querySelectorAll('[data-choice]') : [];
    if (bs.length < 2) return null; // 고르는 창만(읽기 창은 빼고)
    x.t = txt(d.querySelector('.hd')); x.c = labelOf(d.querySelector('[data-choice="' + a + '"]'));
    var oi = a;
    if (q.kind !== 'custom' && q.kind !== 'day') try { var dd = root.FPCore.lookup(P, S, q), ch = dd && dd.choices && dd.choices[a]; if (ch && ch._i !== undefined) oi = ch._i; } catch (e) {}
    x.oi = oi; x.v = voteKey(q, S);
    return x;
  }
  function post(P, S, x, r) {
    if (!x || !S) return;
    var tl = S.tl = Array.isArray(S.tl) ? S.tl : [];
    if (x.k === 'yearEnd') { if (x.g) tl.push({ s: x.si, k: 'g', t: cut(x.g, 60) }); return; }
    if (x.k === 'cross') { if (x.t) tl.push({ s: x.si, k: 'x', t: cut(x.t, 40) }); return; }
    var e = { s: x.si, k: 'c', t: ell(x.t, 30), c: ell(x.c, 40) };
    if (Object.keys(S.flags || {}).length > x.nf) e.f = 1; // 이 선택이 흔적(깃발)을 남겼다
    if (x.auto) e.a = 1;
    var ln = r && r.lines && r.lines[0]; if (typeof ln === 'string' && ln) e.n = ell(ln, 36);
    tl.push(e);
    if (tl.length > 700) { var i = tl.findIndex(function (z) { return z.k === 'c' && !z.f; }); tl.splice(i >= 0 ? i : 0, 1); }
    if (!x.auto && x.v) { queueVote(P.id, x.v, x.oi); showPct(P.id, x.v, x.oi); }
  }
  // 결말에서 부른다. [{y, m, id, t}] (서버 규칙: 120줄, 80자, 연차 순서)
  function compose(P, S, title, years) {
    var out = [], tl = Array.isArray(S.tl) ? S.tl : [], hist = S.hist || [], T = P.T || {};
    var n = Math.min(S.si + 1, P.STAGES.length), cap = n * 3 + 1 <= 120 ? 3 : 2, prevY = 1;
    for (var i = 0; i < n; i++) {
      var st = P.STAGES[i] || {}, y = Math.max(prevY, Math.min(years, int(st.year || i + 1, 1, 60))), c = [];
      prevY = y;
      tl.forEach(function (e, j) {
        if (e.s !== i) return;
        if (e.k === 'x') c.push([0, j, 'x', fill(M.cross, { t: e.t })]);
        else if (e.k === 'g') c.push([2, j, 'g', fill(M.goal, { t: e.t })]);
        else if (e.k === 'c') c.push([e.f ? 1 : e.a ? 5 : 4, j, e.f ? 'f' : 'c', e.t + ' → ' + e.c + (e.f && e.n ? ' · ' + e.n : '')]);
      });
      var h = hist.filter(function (z) { return z.si === i; })[0];
      if (h) {
        if (h.goal === 'ok' && !c.some(function (z) { return z[2] === 'g'; })) c.push([2, 1e6, 'g', M.goalOnly]); // 옛 저장본: 목표 글 없이
        if (h.rest) c.push([3, 1e6 + 1, 'r', T.restYearMark || M.rest]);
        else if (h.sick) c.push([3, 1e6 + 2, 'r', T.sickCount || M.sick]);
        if (h.line) c.push([6, 1e6 + 3, 'l', String(h.line)]);
      }
      c.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      c.slice(0, cap).sort(function (a, b) { return a[1] - b[1]; }).forEach(function (z) { out.push({ y: y, m: 0, id: z[2], t: ell(z[3], 80) }); });
    }
    out = out.filter(function (z) { return z.t; }).slice(0, 119);
    out.push({ y: Math.max(prevY, int(years, 1, 60)), m: 0, id: 'e', t: ell(fill(M.end, { t: title }), 80) });
    return out;
  }

  /* ---------- v34: 선택 통계 ----------
     고른 뒤에만 "이 선택을 고른 사람 n%" 한 줄(표본 20 미만이면 안 보임). 보낼 것은 이 기기에 모아 두었다가
     30개가 차거나 판이 끝나거나 다음에 페이지를 열 때 한 번에 보낸다. 보내는 값: 모드·창 id·원래 선택지 번호뿐(로그인 토큰도 안 붙임). */
  var VQ = 'nth.votes', STAT = {}, statAsked = {}, vBusy = false, vFailAt = 0;
  function statMin() { var n = LOCAL ? parseInt(get('nth.statMin'), 10) : NaN; return n > 0 ? n : 20; } // 시험할 때만 로컬에서 낮춘다
  function loadStats(mode) {
    if (!mode || statAsked[mode]) return; statAsked[mode] = 1;
    api('GET', 'choices?mode=' + encodeURIComponent(mode)).then(function (j) { if (j && j.ok && j.items) STAT[mode] = j.items; });
  }
  function showPct(mode, key, oi) {
    var it = STAT[mode] && STAT[mode][key]; if (!it || !(it.total >= statMin())) return;
    var o = (it.opts || []).filter(function (z) { return z.opt === oi; })[0], pc = Math.round(((o ? o.n : 0) / it.total) * 100);
    setTimeout(function () {
      var box = doc.getElementById('toast'); if (!box) return;
      css(); var d = el('div', 'nth-pct', fill(M.pct, { n: pc })); box.appendChild(d);
      setTimeout(function () { d.remove(); }, 3600);
    }, 60);
  }
  function vq() { try { var o = JSON.parse(get(VQ) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function queueVote(mode, key, oi) {
    var q = vq(), a = q[mode] = Array.isArray(q[mode]) ? q[mode] : [];
    a.push([key, oi]); if (a.length > 200) a.splice(0, a.length - 200); // 서버가 오래 안 닿아도 끝없이 쌓이지 않게
    set(VQ, JSON.stringify(q));
    if (a.length >= 30) flushVotes();
  }
  function flushVotes(force) {
    if (vBusy || (!force && Date.now() - vFailAt < 120000)) return;
    var q = vq(), mode = Object.keys(q).filter(function (m) { return Array.isArray(q[m]) && q[m].length; })[0];
    if (!mode) return;
    var batch = q[mode].slice(0, 40); vBusy = true;
    api('POST', 'votes', { mode: mode, items: batch.map(function (z) { return { d: z[0], o: z[1] }; }) }).then(function (j) {
      vBusy = false;
      if (j.ok || j.status === 400 || j.status === 413) { // 받았거나, 다시 보내도 안 받을 값이면 뺀다
        var q2 = vq(); q2[mode] = (Array.isArray(q2[mode]) ? q2[mode] : []).slice(batch.length); if (!q2[mode].length) delete q2[mode];
        set(VQ, JSON.stringify(q2));
        if (force && Object.keys(q2).length) flushVotes(true);
      } else vFailAt = Date.now(); // 서버가 안 닿으면 2분 동안 다시 보내지 않는다(게임은 기다리지 않음)
    });
  }

  /* ---------- v34: 연표 창, 공유 ---------- */
  var JOB = null;
  function jobs() { // 직업 이름은 첫 화면 index.html 의 JOBS 에서 읽는다(기록 화면과 같은 방식)
    if (JOB) return JOB;
    JOB = root.fetch(SITE + 'index.html').then(function (r) { return r.text(); }).then(function (t) {
      var o = {}, re = /\{\s*id:\s*'([a-z0-9_]+)',\s*job:\s*'([^']+)'/g, m; while ((m = re.exec(t))) o[m[1]] = m[2]; return o;
    }).catch(function () { return {}; });
    return JOB;
  }
  function sheet(title, sub) {
    ensureOv(); ov.textContent = ''; var box = el('div', 'nth-box'); ov.appendChild(box);
    var hd = el('div', 'nth-hd'); hd.appendChild(el('b', null, title)); hd.appendChild(btn(M.close, 'dark sm', close)); box.appendChild(hd);
    if (sub) box.appendChild(el('p', 'nth-sub', sub));
    return box;
  }
  function cardOf(p, extra) { var c = { mode: p.mode, years: p.years, stars: p.stars, endingTitle: p.endingTitle, goalsOk: p.goalsOk, goalsAll: p.goalsAll, score: p.score, scoreLabel: p.scoreLabel, path: p.path }; if (extra) Object.keys(extra).forEach(function (k) { c[k] = extra[k]; }); return c; }
  // tl: 배열 또는 배열을 돌려주는 Promise
  function showTimeline(card, tl) {
    var box = sheet(M.tl, [card.job, fill(M.year, { y: card.years }), card.endingTitle].filter(Boolean).join(' · '));
    var list = el('div', 'nth-tl'); list.appendChild(el('p', 'nth-note', M.tlLoad)); box.appendChild(list);
    Promise.resolve(tl).then(function (a) {
      list.textContent = '';
      if (!Array.isArray(a) || !a.length) { list.appendChild(el('p', 'nth-note', M.tlNone)); return; }
      var last = null, row = null, body = null;
      a.forEach(function (e) {
        if (!e || !e.t) return;
        if (e.y !== last || e.id === 'e') { last = e.y; row = el('div', 'nth-tlr' + (e.id === 'e' ? ' end' : '')); row.appendChild(el('span', 'nth-tly', e.id === 'e' ? '' : fill(M.year, { y: e.y }))); body = el('div'); row.appendChild(body); list.appendChild(row); }
        body.appendChild(el('p', 'k-' + String(e.id || 'c').replace(/[^a-z]/g, ''), e.t));
      });
    }, function () { list.textContent = ''; list.appendChild(el('p', 'nth-note', M.eNet)); });
  }
  function imgP(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function fontP() { try { return Promise.all(['24px "Galmuri14"', '24px "Galmuri11"'].map(function (f) { return doc.fonts.load(f); })).catch(function () {}); } catch (e) { return Promise.resolve(); } }
  // 결과 카드 그림(720×720, 2배로 그린 도트 모양). 별명·날짜·기기 정보는 넣지 않는다.
  function drawCard(card) {
    return Promise.all([imgP(SITE + 'og.png'), imgP(SITE + card.mode + '/favicon.png'), fontP()]).then(function (r) {
      var og = r[0], ic = r[1], W = 720, cv = doc.createElement('canvas'); cv.width = W; cv.height = W;
      var g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
      g.fillStyle = '#2f5d27'; g.fillRect(0, 0, W, W);
      if (og) { g.drawImage(og, 0, 460, 360, 60, 0, 0, W, 120); g.drawImage(og, 700, 562, 360, 60, 0, W - 120, W, 120); } // 첫 화면 그림의 숲(카드가 없는 아래쪽)을 정수 2배로
      function bevel(x, y, w, h, fill, hi, lo) { g.fillStyle = '#10141c'; g.fillRect(x - 4, y - 4, w + 8, h + 8); g.fillStyle = 'rgba(10,10,20,.75)'; g.fillRect(x + 4, y + h + 4, w + 2, 6); g.fillRect(x + w + 4, y + 4, 6, h + 6); g.fillStyle = fill; g.fillRect(x, y, w, h); g.fillStyle = hi; g.fillRect(x, y, w, 4); g.fillRect(x, y, 4, h); g.fillStyle = lo; g.fillRect(x, y + h - 4, w, 4); g.fillRect(x + w - 4, y, 4, h); }
      function t(s, x, y, size, color, font, align) { g.font = size + 'px "' + (font || 'Galmuri14') + '", monospace'; g.fillStyle = '#10141c'; g.textAlign = align || 'left'; g.textBaseline = 'top'; g.fillText(s, x + 2, y + 2); g.fillStyle = color; g.fillText(s, x, y); }
      function wrap(s, max, size) { g.font = size + 'px "Galmuri14", monospace'; var out = [], cur = ''; String(s).split(' ').forEach(function (w) { var n = cur ? cur + ' ' + w : w; if (g.measureText(n).width > max && cur) { out.push(cur); cur = w; } else cur = n; }); if (cur) out.push(cur); return out; }
      // 제목 띠
      bevel(220, 34, 280, 64, '#22262f', '#454e5e', '#16162a'); t(GAME, W / 2, 46, 40, '#fffbea', 'Galmuri14', 'center');
      // 본문 판
      var X = 56, Y = 132, PW = W - 112, PH = 452; bevel(X, Y, PW, PH, '#2b313a', '#6b7688', '#16162a');
      g.fillStyle = '#2f6b3a'; g.fillRect(X + 28, Y + 28, 120, 120); g.fillStyle = '#10141c'; g.fillRect(X + 28, Y + 28, 120, 4); g.fillRect(X + 28, Y + 144, 120, 4); g.fillRect(X + 28, Y + 28, 4, 120); g.fillRect(X + 144, Y + 28, 4, 120);
      if (ic) g.drawImage(ic, X + 40, Y + 40, 96, 96);
      t(card.job || '', X + 172, Y + 36, 32, '#f5b21a');
      t(fill(M.year, { y: card.years }), X + 172, Y + 84, 48, '#fffbea');
      var ty = Y + 176; wrap(card.endingTitle || '', PW - 56, 32).slice(0, 3).forEach(function (l) { t(l, X + 28, ty, 32, '#fffbea'); ty += 44; });
      var sN = Math.max(0, Math.min(5, card.stars | 0)); g.font = '32px "Galmuri14", monospace';
      var sx = X + 28; for (var i = 0; i < 5; i++) { t('★', sx, ty + 6, 32, i < sN ? '#ffe27a' : '#4b5566'); sx += 38; }
      ty += 58;
      t(fill(M.goals, { a: card.goalsOk, b: card.goalsAll }), X + 28, ty, 28, '#f1ecdd', 'Galmuri11'); ty += 40;
      if (card.scoreLabel) { t(card.scoreLabel + ' ' + Math.round(Number(card.score) || 0).toLocaleString('ko-KR'), X + 28, ty, 28, '#f1ecdd', 'Galmuri11'); ty += 40; }
      if (card.path && ty < Y + PH - 40) t(cut(card.path, 22), X + 28, ty, 24, '#a9b4c2', 'Galmuri11');
      // 주소 띠
      bevel(110, W - 104, W - 220, 52, '#22262f', '#454e5e', '#16162a'); t(HOME.replace(/^https:\/\//, '').replace(/\/$/, ''), W / 2, W - 92, 24, '#8fc8f0', 'Galmuri11', 'center');
      return cv;
    });
  }
  function shareText(card) { return GAME + ' · ' + [card.job, fill(M.year, { y: card.years }), '「' + card.endingTitle + '」', fill(M.goals, { a: card.goalsOk, b: card.goalsAll })].filter(Boolean).join(' '); }
  function copyText(s) {
    if (root.navigator.clipboard && root.isSecureContext) return root.navigator.clipboard.writeText(s).then(function () { return true; }, function () { return legacyCopy(s); });
    return Promise.resolve(legacyCopy(s));
  }
  function legacyCopy(s) { try { var ta = el('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;left:-999px;top:0'; doc.body.appendChild(ta); ta.select(); var ok = doc.execCommand('copy'); ta.remove(); return !!ok; } catch (e) { return false; } }
  function saveBlob(blob, name) { var u = URL.createObjectURL(blob), a = el('a', null, null, { href: u, download: name }); doc.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }
  function shareCard(card) {
    var box = sheet(M.share, null), st = el('p', 'nth-note', M.made); box.appendChild(st);
    jobs().then(function (J) { if (!card.job) card.job = J[card.mode] || ''; return drawCard(card); }).then(function (cv) {
      cv.toBlob(function (blob) {
        if (!blob || !ov) return;
        st.remove();
        var im = el('img', 'nth-card', null, { alt: shareText(card), src: cv.toDataURL('image/png') }); box.appendChild(im);
        var msg = el('div', 'nth-err nth-ok', '', { role: 'status' });
        var name = 'nth-' + card.mode + '-' + card.years + '.png', file = null, text = shareText(card);
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
        var nav = root.navigator, can = !!(file && nav.share && nav.canShare && nav.canShare({ files: [file] }));
        var act = el('div', 'nth-act');
        if (can) act.appendChild(btn(M.send, 'pri', function () {
          nav.share({ files: [file], title: GAME, text: text + '\n' + HOME }).then(function () { msg.textContent = ''; }, function (e) { if (e && e.name === 'AbortError') return; saveBlob(blob, name); copyText(HOME).then(function (ok) { msg.textContent = ok ? M.savedCopied : M.saved + ' ' + fill(M.copyFail, { u: HOME }); }); });
        }));
        act.appendChild(btn(M.save, can ? 'dark' : 'pri', function () { saveBlob(blob, name); msg.textContent = M.saved; }));
        act.appendChild(btn(M.copy, 'dark', function () { copyText(text + '\n' + HOME).then(function (ok) { msg.textContent = ok ? M.copied : fill(M.copyFail, { u: HOME }); }); }));
        box.appendChild(act); box.appendChild(msg);
      }, 'image/png');
    }).catch(function () { st.textContent = M.eNet; });
  }
  // 결말 화면 단추 한 줄(연표·공유)
  function endBtns() { return '<div class="nth-endbtns"><button class="btn dark" type="button" data-nth="tl">' + M.tl + '</button><button class="btn dark" type="button" data-nth="share">' + M.share + '</button></div>'; }
  function withJob(card, fn) { jobs().then(function (J) { if (!card.job) card.job = J[card.mode] || ''; fn(card); }); }
  function openTimeline(card, tl) { withJob(card, function (c) { showTimeline(c, tl); }); }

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
    var n = e.target.closest && e.target.closest('[data-nth]');
    if (n && lastEnd) { // v34: 결말 화면의 연표·공유
      e.preventDefault(); e.stopPropagation();
      var card = cardOf(lastEnd.p);
      if (n.getAttribute('data-nth') === 'tl') openTimeline(card, lastEnd.p.timeline || []); else shareCard(card);
      return;
    }
    var t = e.target.closest && e.target.closest('[data-acct]'); if (!t) return;
    e.preventDefault(); open(t.getAttribute('data-acct') === 'open' ? null : t.getAttribute('data-acct'));
  });
  function init() { css(); bars(); if (me()) flush(); if (root.NTH_PACK && root.NTH_PACK.id) loadStats(root.NTH_PACK.id); setTimeout(function () { flushVotes(); }, 3000); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();

  root.NTH_ACCT = {
    API: API, BOARD: BOARD, SITE: SITE, ADJ: ADJ, NOUN: NOUN,
    me: me, api: api, open: open, close: close, onChange: function (f) { subs.push(f); },
    ended: ended, endRow: endRow, runs: runs, flush: flush, pastCount: pastCount, payload: payload,
    pre: pre, post: post, compose: compose, endBtns: endBtns, showTimeline: openTimeline, share: function (c) { shareCard(c); }, cardOf: cardOf, flushVotes: flushVotes
  };
})(typeof window !== 'undefined' ? window : globalThis);
