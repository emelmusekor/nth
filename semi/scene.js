/* 반도체 「첫 웨이퍼」 장면: 경찰 장면(police/scene.js)의 짜임(사는 곳 + 일터 + 바깥, 사람·생활·행사 날)을 그대로 쓰고 방·바깥·사람을 반도체 회사로 바꿨다.
   오른쪽 위 = 일터(state.room: 'bay' 클린룸 베이 | 'eqroom' 장비 뒤편 서비스 구역 | 'office' 공정 엔지니어 사무실 | 'vendor' 장비 회사 서비스 사무소 | 'lead' 회의실 겸 리더 자리),
   왼쪽 아래 = 사는 곳(state.home: 'one' 회사 근처 원룸 | 'fam' 가족과 사는 집, 늘 있음).
   바깥 = 팹 건물(창 없는 큰 흰 건물), 정문과 출입 게이트, 통근 버스 정류장, 주차장(회사 차), 편의점, 나무 길.
   회사·제품 이름은 없다. 실존 회사 로고·상표·글자, 실존 장비 모양은 그리지 않는다(장비는 흰·회색 상자와 작은 모니터, 신호등 경광 램프).
   세계 단위 16 = 바닥 한 칸(화면 32×16). 일터 X 0~104, Y 0~88(벽 48). 사는 곳 X 0~88, Y 156~228(벽 40).
   보도 Y 92~108, 찻길 108~136, 보도 136~152. 땅 Z −8. 회사 마당은 일터 오른쪽(X 112~200, Y −34~91), 옆길 X 206~232.
   깊이: Y<92 는 0대, Y<152 는 5000대, 그 밖은 10000대에 X+Y 를 더한다.
   밤(setNight): 방 안(클린룸 포함)은 늘 밝은 그대로, 바깥만 팔레트에서 한 칸씩 어둡게 하고 가로등·정문·편의점·정류장 둘레는 낮 색으로 남긴다. 팹 건물의 작은 불빛은 밤에도 켜져 있다. */
(function (root) {
  'use strict';
  var C = PAL.C, R = PAL.R;
  var TL = { t0: C.blue0, t1: C.night2, t2: C.blue1 };
  var TEAL = { hl: C.blue2, top: TL.t2, left: TL.t1, right: TL.t0, line: C.night0 };
  var MET = { hl: C.white, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var WHITE = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };
  var PAPER = { hl: C.white, top: C.white, left: C.cream, right: C.sand3, line: C.slate3 };
  var BOX = R.sand;
  var STEEL = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.night0 };
  var NAVY = { hl: C.night3, top: C.night2, left: C.night1, right: C.night0, line: '#0c0c18' };
  var TOOLW = { hl: C.white, top: C.slate6, left: C.slate5, right: C.slate4, line: C.slate2 };
  var TOOLG = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var FOUPW = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };

  var RW = 104, RD = 88, WH = 48, GZ = -8;
  var HY = 156, HW = 88, HD = 72, HWH = 40;
  var SA = 92, RO0 = 108, RO1 = 136, SB = 152;
  var CW0 = 116, CW1 = 132, CWX = 124;
  var SR0 = 206, SR1 = 232;               // 옆길
  var YD0 = 112, YD1 = 200;               // 회사 마당
  var WALK_A = 102, WALK_B = 145;
  var STOPX = -36;                         // 통근 버스 정류장
  var APT = { X: -172, Y: 6, w: 86, d: 74 }; // 사원 아파트
  var BB = { x0: -226, x1: 215, y0: -56, y1: 168 };
  /* 회사 차(흰 승합차, X 방향으로 길게): 초록 띠, 지붕 짐칸. 글자 없음 */
  function vanSpr() {
    var P = new ISO.Painter(100);
    [[3, 0], [3, 10], [18, 0], [18, 10]].forEach(function (p) { P.box(p[0], p[1], 0, 4, 1, 4, R.dark); });
    P.box(0, 0, 2, 25, 11, 11, WHITE, { paint: function (f, u, v) {
      if (f === 'left') {
        if (v === 4 || v === 5) return u > 0 && u < 24 ? C.leaf1 : null;
        if (v === 3 && u > 1 && u < 23) return C.leaf2;
        if (v > 6 && v < 11 && u > 15 && u < 23) return v === 10 ? C.slate4 : C.blue3;
        if (u === 12 && v > 5) return C.slate4;
        if (u === 0 && v === 4) return C.red2;
      }
      if (f === 'right') {
        if (v > 6 && v < 11 && u > 1 && u < 9) return C.blue3;
        if (v === 4 && (u === 1 || u === 9)) return C.amb3;
        if (v === 3 || v === 4) return C.leaf1;
      }
      if (f === 'top' && (v === 0 || v === 10) && u > 1 && u < 24) return C.slate6;
      return null;
    } });
    P.box(3, 2, 13, 17, 7, 1, MET, { noHL: true });
    P.box(3, 2, 14, 1, 1, 2, MET, { noHL: true }); P.box(18, 2, 14, 1, 1, 2, MET, { noHL: true });
    return P.sprite();
  }
  /* 정문 출입 게이트: 경비실, 차단봉, 기둥(글자 없음) */
  function gateSpr(nt) {
    var P = new ISO.Painter(110);
    P.box(24, 0, 0, 12, 10, 3, R.dark);
    P.box(24, 0, 3, 12, 10, 14, WHITE, { paint: function (f, u, v) {
      if (f === 'left') { if (v > 5 && v < 12 && u > 1 && u < 10) return nt ? C.amb3 : (v === 11 ? C.slate4 : C.blue3); if (v === 4) return C.slate4; if (v === 2) return C.leaf1; }
      if (f === 'right' && v > 6 && v < 12 && u > 2 && u < 8) return nt ? C.amb3 : C.blue3;
      return null;
    } });
    P.box(22, -2, 17, 16, 14, 2, R.green);
    P.box(19, 3, 0, 4, 4, 11, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 8 ? C.leaf3 : null; } });
    P.box(0, 4, 9, 19, 2, 2, WHITE, { paint: function (f, u, v) { return (f === 'left' || f === 'top') && ((u >> 2) & 1) ? C.red2 : null; } });
    P.box(-1, 3, 0, 3, 4, 8, R.dark);
    return P.sprite();
  }
  /* 나무 길 입구: 나무 기둥 둘과 덩굴 지붕 */
  function archSpr(se, nt) {
    var P = new ISO.Painter(130);
    [0, 38].forEach(function (x) { P.box(x, 0, 0, 4, 4, 26, R.wood, { paint: function (f, u, v) { return f !== 'top' && v % 8 === 0 ? C.wood1 : null; } }); });
    P.box(-3, 0, 26, 48, 4, 3, R.wood);
    P.box(-1, -1, 29, 44, 6, 3, R.green, { paint: function (f, u, v) {
      if (se === 'winter') return f === 'top' ? C.white : null;
      var h = hash(u * 3 + (f === 'top' ? 7 : 0), v + 5);
      if (f !== 'left' && f !== 'top') return null;
      return h < 0.18 ? (se === 'spring' ? C.pink : se === 'fall' ? C.amb2 : C.leaf3) : null;
    } });
    return P.sprite();
  }
  /* 팹 건물: 창 없는 큰 흰 건물. 배관·환기구·굴뚝, 외벽의 작은 상태 불빛(밤에도 켜짐: amb3·mint 는 밤 색 바꾸기에서 그대로 남는다) */
  function fabSpr(se, nt) {
    var W = 78, D = 32, H = 46, P = new ISO.Painter(PS(W + 8, D + 8, H + 30));
    var M = { hl: C.white, top: C.slate5, left: C.slate6, right: C.slate5, line: C.slate3 };
    P.box(0, 0, 0, W, D, H, M, { paint: function (f, u, v) {
      if (f === 'top') return se === 'winter' ? C.white : (u % 12 === 0 || v % 12 === 0 ? C.slate4 : null);
      if (v < 3) return C.slate4;
      if (v === 12 || v === 13) return f === 'left' ? C.blue2 : C.blue1;
      if (v === 30) return C.slate4;
      if (f === 'left') {
        if (v === 36 && u % 6 === 3) return (u / 6 | 0) % 3 === 0 ? C.amb3 : C.mint;
        if (v === 22 && u % 9 === 4 && u > 2) return (u / 9 | 0) % 4 === 0 ? C.amb3 : null;
        if (u > 50 && u < 66 && v > 15 && v < 28) return v % 2 ? C.slate3 : C.slate5;
        if (u > 8 && u < 20 && v > 2 && v < 15) return u === 14 ? C.slate3 : C.slate4;
        if (u === 8 || u === 20) return v < 15 ? C.slate2 : null;
      } else if (v === 36 && u % 7 === 3) return C.mint;
      if (u % 13 === 0) return f === 'left' ? C.slate5 : C.slate4;
      return null;
    } });
    var roof = { hl: C.white, top: se === 'winter' ? C.white : C.slate5, left: C.slate5, right: C.slate4, line: C.slate3 };
    P.box(4, 6, H, 36, 12, 9, roof, { paint: function (f, u, v) { return f === 'left' && v > 2 && v < 7 && u % 3 === 0 ? C.slate3 : null; } });
    P.box(46, 8, H, 14, 10, 5, roof);
    P.box(2, 20, H, 40, 3, 3, MET);
    [[62, 6], [70, 6]].forEach(function (p, i) {
      P.box(p[0], p[1], H, 5, 5, 22 - i * 4, MET, { paint: function (f, u, v) { return f !== 'top' && (v % 8 < 3) ? C.red2 : null; } });
    });
    P.box(0, D, 20, W, 2, 2, R.amber);
    P.box(0, D, 24, W, 2, 2, R.blue);
    [10, 36, 60].forEach(function (x) { P.box(x, D, 0, 2, 2, 26, MET, { noHL: true }); });
    return P.sprite();
  }
  function hash(x, y) { var h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function smooth(x, y, s) {
    var gx = Math.floor(x / s), gy = Math.floor(y / s), fx = x / s - gx, fy = y / s - gy;
    var a = hash(gx, gy), b = hash(gx + 1, gy), c = hash(gx, gy + 1), d = hash(gx + 1, gy + 1);
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }
  function band(Y) { return Y < SA ? 0 : Y < SB ? 5000 : 10000; }
  function PS(w, d, h) { return Math.ceil(Math.max(2 * Math.max(w, d) + 24, (w + d) / 0.6 + 24, (h + 30) / 0.7 + 8)); }
  var DEF = {};
  /* ---------- 밤 색: 팔레트 안에서 한 칸씩 어둡게 ---------- */
  var NM = {};
  [[C.white, C.slate4], [C.cream, C.slate3], [C.slate6, C.slate4], [C.slate5, C.slate3], [C.slate4, C.slate2], [C.slate3, C.slate1], [C.slate2, C.slate1], [C.slate1, C.slate0], [C.slate0, C.night0],
    [C.wood4, C.wood2], [C.wood3, C.wood1], [C.wood2, C.wood1], [C.wood1, C.wood0], [C.wood0, C.night0],
    [C.leaf3, C.leaf1], [C.leaf2, C.leaf0], [C.leaf1, C.leaf0], [C.leaf0, C.night0],
    [C.sand3, C.sand1], [C.sand2, C.sand0], [C.sand1, C.wood1], [C.sand0, C.wood0],
    [C.red2, C.red1], [C.red1, C.red0], [C.red0, C.night0], [C.pink, C.red1],
    [C.amb3, C.amb3], [C.amb2, C.amb1], [C.amb1, C.amb0], [C.amb0, C.wood0],
    [C.blue3, C.blue1], [C.blue2, C.night2], [C.blue1, C.blue0], [C.blue0, C.night0],
    [C.skin2, C.skin1], [C.skin1, C.skin0], [C.skin0, C.wood0],
    [C.plum, C.night1], [C.lilac, C.plum], [C.night3, C.night2], [C.night2, C.night1], [C.night1, C.night0],
    [C.board3, C.board1], [C.board2, C.board1], [C.board1, C.board0], [C.board0, C.night0], [C.mint, C.mint]
  ].forEach(function (p) { NM[p[0]] = p[1]; });
  var NMH = null;
  function nightMap(s) {
    if (!s) return s;
    if (s._nt) return s._nt;
    if (!NMH) { NMH = {}; Object.keys(NM).forEach(function (k) { NMH[ISO.hex(k)] = ISO.hex(NM[k]); }); }
    var d = new Uint32Array(s.d.length);
    for (var i = 0; i < d.length; i++) { var v = s.d[i]; d[i] = v ? (NMH[v] || v) : 0; }
    s._nt = { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
    return s._nt;
  }

  var SC = {};
  function once(key, fn) { return SC[key] || (SC[key] = fn()); }
  function seasonName() { return DEF._season || 'summer'; }
  /* 바깥 그림: 계절·밤마다 따로 만든다 */
  function outer(key, fn) {
    var se = seasonName(), nt = !!DEF._night, k = key + '|' + se + (nt ? 'N' : 'D');
    if (!SC[k]) { var s = fn(se, nt); SC[k] = nt ? nightMap(s) : s; }
    return SC[k];
  }
  /* 밤에도 불이 켜진 채 남는 그림(간판·가게 앞): 어둡게 하지 않는다 */
  function lit(key, fn) {
    var se = seasonName(), nt = !!DEF._night, k = 'L' + key + '|' + se + (nt ? 'N' : 'D');
    return SC[k] || (SC[k] = fn(se, nt));
  }

  var GR = {
    spring: { base: C.leaf2, dark: C.leaf1, light: C.leaf3, dot: C.pink, dot2: C.white },
    summer: { base: C.leaf1, dark: C.leaf0, light: C.leaf2, dot: C.leaf3, dot2: C.leaf2 },
    fall: { base: C.leaf1, dark: C.leaf0, light: C.amb2, dot: C.red2, dot2: C.amb1 },
    winter: { base: C.white, dark: C.slate5, light: C.slate6, dot: C.slate5, dot2: C.slate6 }
  };

  /* =====================================================================
     바깥 소품: 순찰차·기동대 버스·시내버스·택시·배달 오토바이·정류장·신호등·시장 아치·노점·그늘막·간판
     ===================================================================== */
  /* 시내버스(오른쪽으로 달린다) */
  function cityBusSpr(col) {
    var P = new ISO.Painter(140), K = col || R.green;
    [[6, 0], [6, 11], [34, 0], [34, 11]].forEach(function (p) { P.box(p[0], p[1], 0, 5, 1, 5, R.dark); });
    P.box(0, 0, 3, 46, 12, 16, K, { paint: function (f, u, v) {
      if (f === 'top') return u % 9 === 0 ? K.left : C.white;
      if (f === 'left') { if (v > 7 && v < 14 && u > 1 && u < 44) return (u % 6 === 0) ? K.right : (v === 13 ? C.blue2 : C.blue3); if (v === 2) return C.white; if (u > 38 && u < 43 && v < 14) return C.slate2; }
      if (f === 'right') { if (v > 6 && v < 14 && u > 1 && u < 11) return C.blue3; if (v === 2 && (u === 1 || u === 10)) return C.amb3; if (v > 13 && u > 2 && u < 9) return C.amb2; }
      return null;
    } });
    return P.sprite();
  }
  function carSpr(col, nt) {
    var P = new ISO.Painter(80);
    [[3, 0], [3, 8], [15, 0], [15, 8]].forEach(function (p) { P.box(p[0], p[1], 0, 3, 1, 3, R.dark); });
    P.box(0, 0, 2, 22, 9, 5, col, { paint: function (f, u, v) { if (f === 'right' && v === 2 && (u === 1 || u === 7)) return nt ? C.white : C.amb3; if (f === 'left' && u === 0 && v === 2) return C.red2; return null; } });
    P.box(5, 1, 7, 11, 7, 4, col, { paint: function (f, u, v) { if (f !== 'top' && v < 3 && u > 0) return nt ? C.night1 : (u % 5 === 0 ? col.left : C.blue3); return null; } });
    return P.sprite();
  }
  function taxiSpr(nt) { // 택시: 호박색 차체, 지붕 표시등
    var P = new ISO.Painter(80), A = R.amber;
    [[3, 0], [3, 8], [15, 0], [15, 8]].forEach(function (p) { P.box(p[0], p[1], 0, 3, 1, 3, R.dark); });
    P.box(0, 0, 2, 22, 9, 5, A, { paint: function (f, u, v) { if (f === 'left' && v === 1) return C.white; if (f === 'right' && v === 2 && (u === 1 || u === 7)) return nt ? C.white : C.amb3; return null; } });
    P.box(5, 1, 7, 11, 7, 4, A, { paint: function (f, u, v) { if (f !== 'top' && v < 3 && u > 0) return nt ? C.night1 : (u % 5 === 0 ? A.left : C.blue3); return null; } });
    P.box(9, 3, 11, 4, 3, 2, WHITE, { paint: function (f) { return f !== 'top' ? C.amb3 : null; } });
    return P.sprite();
  }
  function motoSpr() { // 배달 오토바이: 빨간 몸통, 뒤 배달 상자, 흰 헬멧 쓴 사람
    var P = new ISO.Painter(60);
    P.box(0, 2, 0, 3, 1, 3, R.dark); P.box(11, 2, 0, 3, 1, 3, R.dark);
    P.box(1, 1, 2, 12, 3, 3, R.red);
    P.box(0, 0, 5, 6, 5, 6, R.amber, { paint: function (f, u, v) { return f === 'left' && v === 3 ? C.white : null; } });
    P.box(6, 1, 5, 3, 3, 6, R.dark);
    P.box(6, 1, 11, 3, 3, 3, WHITE, { paint: function (f, u, v) { return f === 'right' && v === 1 ? C.night1 : null; } });
    P.box(11, 2, 5, 1, 1, 4, R.dark, { noHL: true });
    return P.sprite();
  }
  /* 정류장: 지붕, 뒤 유리판, 의자, 옆 광고판, 노선 표지 */
  function busStopSpr(se, nt) {
    var P = new ISO.Painter(120);
    P.box(0, 0, 0, 28, 1, 18, WHITE, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (u === 0 || u === 27 || v === 17 || v === 0) return C.slate3;
      if (u === 14) return C.slate4;
      return ((u + v) % 9 === 0) ? C.white : (v > 12 ? C.blue3 : C.slate6);
    } });
    P.box(1, 1, 0, 22, 4, 5, R.wood, { paint: function (f, u, v) { return f === 'top' && u % 5 === 0 ? C.wood2 : null; } });
    [[0, 5], [27, 5]].forEach(function (p) { P.box(p[0], p[1], 0, 1, 1, 20, MET, { noHL: true }); });
    P.box(-2, -1, 20, 32, 8, 2, NAVY, { paint: function (f, u, v) { if (f === 'top') return se === 'winter' ? C.white : (u % 8 === 0 ? C.night1 : null); if (f === 'left') return C.blue1; return null; } });
    P.box(28, 0, 0, 2, 7, 17, R.dark, { paint: function (f, u, v) { if (f === 'right' && u > 0 && u < 6 && v > 2 && v < 15) return nt ? C.amb3 : (v > 9 ? C.amb2 : v > 5 ? C.pink : C.blue2); return null; } });
    P.box(34, 3, 0, 1, 1, 26, MET, { noHL: true });
    P.box(33, 1, 21, 3, 5, 6, R.blue, { paint: function (f, u, v) { return f === 'right' && v > 1 && v < 4 && u > 0 && u < 4 ? C.white : null; } });
    return P.sprite();
  }
  /* 신호등: 기둥, 찻길 위로 뻗은 팔 끝 가로 신호, 보행 신호. ph 0 = 차 초록·사람 빨강, 1 = 차 빨강·사람 초록 */
  function signalSpr(ph, dir) {
    var P = new ISO.Painter(100), s = dir || 1;
    P.box(-1, -1, 0, 3, 3, 2, R.dark);
    P.box(0, 0, 2, 1, 1, 34, R.dark, { noHL: true });
    var y0 = s > 0 ? 1 : -14;
    P.box(0, y0, 34, 1, 14, 1, R.dark, { noHL: true });
    var hy = s > 0 ? 9 : -14;
    P.box(-1, hy, 30, 3, 8, 4, R.dark, { paint: function (f, u, v) {
      if (f !== 'right' || v < 1 || v > 2) return null;
      if (u === 1 || u === 2) return ph === 1 ? C.red2 : C.slate1;
      if (u === 4) return C.slate1;
      if (u === 6) return ph === 0 ? C.mint : C.slate1;
      return null;
    } });
    P.box(1, -1, 16, 2, 3, 8, R.dark, { paint: function (f, u, v) {
      if (f !== 'right' && f !== 'left') return null;
      if (v > 4 && v < 7) return ph === 0 ? C.red2 : C.slate1;
      if (v > 1 && v < 4) return ph === 1 ? C.mint : C.slate1;
      return null;
    } });
    return P.sprite();
  }
  /* 노점: 진열대, 줄무늬 차양, 물건 */
  function stallSpr(awn, goods, se) {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 12, 14, 9, R.wood, { paint: function (f, u, v) { return f !== 'top' && v === 6 ? C.wood1 : null; } });
    for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) P.box(1 + j * 4, 1 + i * 3, 9, 3, 2, 2, goods[(i + j) % goods.length]);
    [[0, 0], [11, 0], [0, 13], [11, 13]].forEach(function (p) { P.box(p[0], p[1], 9, 1, 1, 12, MET, { noHL: true }); });
    P.box(-2, -2, 21, 16, 18, 2, awn, { paint: function (f, u, v) { if (f === 'top') return se === 'winter' ? C.white : (((v >> 1) & 1) ? C.white : null); return ((u >> 1) & 1) ? C.white : null; } });
    return P.sprite();
  }
  function shadeSpr(se) { // 횡단보도 그늘막: 접는 큰 파라솔
    var P = new ISO.Painter(110), G = { hl: C.leaf3, top: C.leaf2, left: C.leaf1, right: C.leaf0, line: C.night0 };
    P.box(-2, -2, 0, 5, 5, 2, R.dark);
    P.box(0, 0, 2, 1, 1, 24, MET, { noHL: true });
    P.box(-12, -12, 24, 25, 25, 2, G, { paint: function (f, u, v) { if (f === 'top') return ((u >> 2) + (v >> 2)) & 1 ? C.white : null; return ((u >> 2) & 1) ? C.white : null; } });
    P.box(-6, -6, 26, 13, 13, 2, G);
    P.box(-1, -1, 28, 3, 3, 2, WHITE);
    return P.sprite();
  }
  function waterBoxSpr() { // 그늘막 아래 얼음물 상자
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 9, 6, 6, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 3 && u > 1 && u < 8 ? C.blue2 : null; } });
    for (var i = 0; i < 3; i++) P.box(1 + i * 3, 1, 6, 2, 2, 4, R.blue, { paint: function (f, u, v) { return f === 'top' ? C.white : (v === 2 ? C.blue3 : null); } });
    return P.sprite();
  }
  function saltSpr() { // 염화칼슘 포대 더미와 제설함
    var P = new ISO.Painter(70);
    P.box(0, 8, 0, 12, 10, 10, R.amber, { paint: function (f, u, v) { if (f === 'top') return C.amb3; if (f === 'left' && v === 6 && u > 2 && u < 10) return C.night1; return null; } });
    var bag = function (x, y, z) { P.box(x, y, z, 9, 6, 3, WHITE, { paint: function (f, u, v) { if (f === 'top' && u > 2 && u < 6) return C.blue2; if (f === 'left' && v === 1 && u > 2 && u < 6) return C.blue1; return null; } }); };
    bag(0, 0, 0); bag(1, 1, 3); bag(0, 0, 6);
    return P.sprite();
  }
  function bannerSpr() { // 연말연시 특별 치안 현수막 자리: 글자 없는 띠
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 1, 1, 30, MET, { noHL: true }); P.box(36, 0, 0, 1, 1, 30, MET, { noHL: true });
    P.box(1, 0, 18, 35, 1, 10, R.blue, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (v === 0 || v === 9) return C.amb2;
      if (v > 2 && v < 7 && u > 3 && u < 31) return (u % 5 === 0) ? C.blue1 : C.white;
      return C.blue1;
    } });
    return P.sprite();
  }
  function schoolSignSpr() { // 통학로 순찰 표지판: 노란 판에 아이 둘 그림
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 1, 1, 24, MET, { noHL: true });
    P.box(-4, 0, 22, 9, 1, 9, R.amber, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (u === 0 || u === 8 || v === 0 || v === 8) return C.leaf1;
      if ((u === 3 || u === 6) && v === 6) return C.night0;
      if ((u === 3 || u === 6) && v > 2 && v < 6) return C.night1;
      if (v === 2 && (u === 2 || u === 4 || u === 5 || u === 7)) return C.night1;
      return C.amb3;
    } });
    return P.sprite();
  }
  function coneSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 1, R.dark); P.box(1, 1, 1, 3, 3, 6, R.red, { paint: function (f, u, v) { return f !== 'top' && (v === 3 || v === 4) ? C.white : null; } }); return P.sprite(); }
  function lineBarSpr() { // 질서 유지 바리케이드: 노랑·검정 줄 판(글자 없음)
    var P = new ISO.Painter(70);
    [0, 16].forEach(function (x) { P.box(x, 0, 0, 2, 4, 1, R.dark); P.box(x, 1, 1, 1, 1, 10, R.dark, { noHL: true }); });
    P.box(0, 1, 7, 18, 1, 4, R.amber, { paint: function (f, u, v) { return f === 'left' && ((u + v) % 6 < 3) ? C.night0 : null; } });
    return P.sprite();
  }
  function coolerSpr() { var P = new ISO.Painter(50); P.box(0, 0, 0, 7, 6, 7, R.blue, { paint: function (f, u, v) { return f === 'left' && v === 3 && u > 1 && u < 6 ? C.white : null; } }); P.box(0, 0, 7, 7, 6, 1, WHITE); return P.sprite(); }
  function shrubSpr(se, v) {
    var rows = ['.....kkkkk.......', '...kkGGHGGkk.kk..', '..kGGHHGGgGGkGGk.', '.kGgGGGGgGGgGHGGk', 'kGGGgGGGGGgGGGgGk', 'kgGGGgGGgGGGgGggk', '.kggGGggGGgggGgk.', '..kkggggggggkkk..'];
    var map = se === 'spring' ? { k: C.amb0, g: C.leaf1, G: C.leaf2, H: C.amb3 } : se === 'fall' ? { k: C.amb0, g: C.amb1, G: C.amb2, H: C.red2 } : se === 'winter' ? { k: C.wood1, g: C.slate5, G: C.white, H: C.white } : { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 };
    var s = ISO.grid(rows, map, 8, 7);
    if (se === 'spring') for (var i = 0; i < s.d.length; i++) if (s.d[i] === ISO.hex(C.leaf2) && hash(i + v, v) < 0.42) s.d[i] = ISO.hex(C.amb3); else if (s.d[i] === ISO.hex(C.leaf1) && hash(i, v) < 0.25) s.d[i] = ISO.hex(C.amb2);
    return s;
  }
  function snowPileSpr() { return ISO.grid(['....kkkk.....', '..kkwwwwkk...', '.kwwwwwwwwk..', 'kwwwWwwwwwwk.', 'kwwwwwwwwwwwk', '.kkkkkkkkkkk.'], { k: C.slate4, w: C.white, W: C.slate6 }, 6, 5); }
  function shovelSpr() { return ISO.grid(['.......k', '......kn', '.....kn.', '....kn..', '...kn...', '..knn...', '.kAAAk..', 'kAAAAAk.', 'kkkkkkk.'], { k: C.night0, n: C.wood3, A: C.blue2 }, 3, 8); }
  function broomSpr() { return ISO.grid(['......k', '.....kn', '....kn.', '...kn..', '..knk..', '.kyyyk.', 'kyYyYyk', 'kkkkkkk'], { k: C.wood0, n: C.wood3, y: C.amb2, Y: C.amb1 }, 3, 7); }
  function mountainSpr(se, v) {
    var w = 300, h = 80, b = new ISO.Buf(w, h), pal = se === 'winter' ? [C.slate5, C.slate4, C.white] : se === 'fall' ? [C.wood2, C.wood1, C.amb2] : se === 'spring' ? [C.board2, C.board1, C.leaf2] : [C.board2, C.board1, C.board3];
    var top = function (x) { return h - 1 - (20 + 16 * Math.sin(x * 0.022 + v) + 10 * Math.sin(x * 0.061 + v * 2.3) + 6 * Math.sin(x * 0.15 + v)); };
    for (var x = 0; x < w; x++) {
      var t = Math.max(2, Math.floor(top(x))), lt = top(x + 2) < top(x - 2);
      for (var y = t; y < h; y++) {
        var d = y - t, c = lt ? pal[0] : pal[1];
        if (d < 2) c = pal[2];
        else if (se !== 'winter' && hash(x >> 1, y >> 1) < 0.1) c = lt ? pal[2] : pal[0];
        if (se === 'winter' && d < 7 + 4 * Math.sin(x * 0.3)) c = lt ? C.white : C.slate6;
        if (y >= h - 8 && hash(x, y + 5) < (y - (h - 9)) / 8) continue;
        b.px(x, y, c);
      }
    }
    return { w: w, h: h, d: b.d, ax: w >> 1, ay: h - 1 };
  }
  var STREET_TREES = [[-380, 96], [-300, 96], [-232, 96], [-162, 96], [-96, 96], [156, 96], [186, 96], [262, 96], [340, 96], [420, 96],
    [-340, 141], [-260, 141], [-180, 141], [-104, 141], [-30, 141], [204, 141], [284, 141], [364, 141]];
  var LAMPS = [[-340, 96], [-196, 96], [-120, 96], [-4, 96], [198, 96], [300, 96], [-300, 140], [-140, 140], [110, 140], [244, 140], [404, 140]];
  function grassAt(X, Y, x, y, g) {
    var sm = smooth(X + 900, Y + 900, 30);
    var c = sm < 0.3 || (sm < 0.34 && ((x + y) & 1)) ? g.dark : g.base;
    var cx = Math.floor(x / 10), cy = Math.floor(y / 8), hc = hash(cx, cy), lx = x - cx * 10, ly = y - cy * 8;
    var ox = 2 + Math.floor(hc * 6), oy = 2 + Math.floor(hash(cy, cx) * 4), dx = lx - ox, dy = ly - oy;
    if (hc < 0.55) {
      if ((dx === 1 && dy === 0) || (dx === 1 && dy === 1)) c = g.light;
      else if ((dx === 0 && dy === 1) || (dx === 0 && dy === 2) || (dx === 1 && dy === 2)) c = g.dark;
    } else if (hc > 0.93 && dx === 0 && dy === 0) c = g.dot;
    else if (hc > 0.88 && hc <= 0.93 && dx === 0 && dy === 0) c = g.dot2;
    var h = hash(x, y);
    if (g === GR.fall && sm > 0.7 && h < 0.3) c = ((x + y) & 1) ? C.amb1 : C.sand1;
    return c;
  }
  function paver(X, Y, alt) {
    var bx = X >> 3, by = Y >> 3;
    if ((X & 7) === 0 || (Y & 7) === 0) return C.slate3;
    if (alt) return ((bx + by) & 1) ? C.sand2 : C.sand3;
    return ((bx + by) & 1) ? C.slate4 : C.slate5;
  }
  function asphalt(x, y) { var hs = hash(x, y); return hs < 0.06 ? C.slate1 : hs > 0.97 ? C.slate3 : C.slate2; }
  function groundAt(X, Y, x, y, se) {
    var g = GR[se] || GR.summer, win = se === 'winter', c;
    // 찻길
    if (Y >= RO0 && Y < RO1) {
      var hs = hash(x, y);
      c = asphalt(x, y);
      if (Y === RO0 || Y === RO1 - 1) c = C.slate3;
      if (Y === RO0 + 2 || Y === RO1 - 3) c = C.slate5;
      if ((Y === 121 || Y === 122) && ((X >> 3) & 3) < 2 && (X < CW0 - 6 || X > CW1 + 5)) c = C.amb2;
      if (X >= CW0 && X < CW1 && Y > RO0 + 3 && Y < RO1 - 4) c = (((X - CW0) >> 2) & 1) ? c : C.slate6;
      if ((X === CW0 - 4 && Y > 122 && Y < RO1 - 3) || (X === CW1 + 3 && Y > RO0 + 2 && Y < 121)) c = C.slate6; // 정지선
      if (win && (Y < RO0 + 4 || Y > RO1 - 5) && hs < 0.5) c = hs < 0.25 ? C.white : C.slate5;
      return c;
    }
    // 보도(옆길 건널목 포함)
    if ((Y >= SA && Y < RO0) || (Y >= RO1 && Y < SB)) {
      if (Y < RO0 && X >= SR0 && X < SR1) { c = asphalt(x, y); if (Y > SA + 1 && Y < RO0 - 2 && (((Y - SA) >> 2) & 1) === 0 && X > SR0 + 1 && X < SR1 - 2) c = C.slate6; return c; }
      if (Y === RO0 - 1 || Y === RO1) return C.slate3;   // 경계석
      if (Y === RO0 - 2 || Y === RO1 + 1) return C.slate5;
      for (var i = 0; i < STREET_TREES.length; i++) {
        var t = STREET_TREES[i];
        if (Math.abs(X - t[0]) < 5 && Math.abs(Y - t[1]) < 4) return (Math.abs(X - t[0]) === 4 || Math.abs(Y - t[1]) === 3) ? C.slate2 : (win ? C.white : (hash(X, Y) < 0.5 ? C.wood1 : C.wood2));
      }
      if (X >= CW0 - 2 && X < CW1 + 2 && ((Y >= RO0 - 6 && Y < RO0 - 2) || (Y > RO1 + 1 && Y <= RO1 + 5))) return ((X + Y) & 1) ? C.amb2 : C.amb1; // 점자 블록
      c = paver(X, Y, Y < RO0);
      if (win && smooth(X, Y, 14) > 0.55) c = ((x + y) & 1) ? C.white : C.slate6;
      return c;
    }
    // 뒤쪽(지구대 쪽)
    if (Y < SA) {
      if (X >= SR0 && X < SR1 && Y > -120) {                   // 옆길
        c = asphalt(x, y);
        if ((X === 218 || X === 219) && ((Y >> 3) & 1)) c = C.amb2;
        if (X === SR0 || X === SR1 - 1) c = C.slate3;
        if (win && (X < SR0 + 3 || X > SR1 - 4) && hash(x, y) < 0.5) c = C.white;
        return c;
      }
      if (X >= YD0 && X < YD1 && Y > -34) {                    // 지구대 마당
        if (X === YD1 - 1 || Y === -33) return C.slate2;
        c = ((X >> 4) + (Y >> 4)) & 1 ? C.slate4 : C.slate5;
        if (hash(x, y) < 0.04) c = C.slate3;
        // 주차 칸(흰 선)
        if ((X === 114 || X === 146) && Y >= 50 && Y < 90) c = C.white;
        if ((Y === 50 || Y === 70) && X >= 114 && X <= 146) c = C.white;
        // 훈련 자리(노란 테두리와 가운데 원)
        if (X >= 154 && X <= 196 && Y >= -24 && Y <= 40) {
          if (X === 154 || X === 196 || Y === -24 || Y === 40) c = C.amb2;
          var dx = X - 175, dy = Y - 8, d = dx * dx + dy * dy; if (d > 90 && d < 120) c = C.amb2;
        }
        if (win && smooth(X, Y, 12) > 0.6) c = ((x + y) & 1) ? C.white : C.slate6;
        return c;
      }
      if (X >= -8 && X < YD0 && Y >= -10) return paver(X, Y, true); // 지구대 둘레
      if (X < -8 && Y > 20) { c = paver(X, Y, true); if (win && hash(X >> 2, Y >> 2) < 0.4) c = C.white; return c; } // 가게·아파트 앞
      if (X > SR1 && Y > 30) return paver(X, Y, false);
      return grassAt(X, Y, x, y, g);
    }
    // 앞쪽(사는 곳 쪽)
    if (X >= -8 && X <= HW + 16 && Y >= SB && Y <= HY + HD + 8) return paver(X, Y, false);
    if (X > HW + 16 && X < 200 && Y >= SB && Y < 236) return paver(X, Y, X > 136 && X < 196); // 시장 골목
    if (Y >= 244 && Y < 262) {                                  // 골목
      c = hash(x, y) < 0.05 ? C.slate1 : C.slate2;
      if (Y === 244 || Y === 261) c = C.slate3;
      if (win && hash(x, y) < 0.4) c = C.slate5;
      return c;
    }
    if (X >= -214 && X < -106 && Y >= SB + 4 && Y < 240) {     // 주차장
      c = C.slate3;
      if (((X + 214) % 22 === 0) && Y > 162 && Y < 232) c = C.slate5;
      if (Y === 197) c = C.slate5;
      if (win && hash(x, y) < 0.3) c = C.white;
      return c;
    }
    return grassAt(X, Y, x, y, g);
  }
  function lampLight(X, Y) {
    var best = 9999;
    for (var i = 0; i < LAMPS.length; i++) { var dx = X - LAMPS[i][0], dy = Y - LAMPS[i][1]; var d = dx * dx + dy * dy * 1.4; if (d < best) best = d; }
    if (X > -8 && X < 150 && Y > 86 && Y < 110) best = Math.min(best, 150);   // 지구대 앞 불빛
    if (X > 108 && X < 152 && Y > 50 && Y < 92) best = Math.min(best, 180);   // 순찰차 둘레
    if (X > -86 && X < -34 && Y > 82 && Y < 108) best = Math.min(best, 100);  // 편의점 앞
    if (X > -58 && X < -14 && Y > 90 && Y < 108) best = Math.min(best, 100);  // 정류장
    if (X > -144 && X < -112 && Y > 78 && Y < 98) best = Math.min(best, 120); // 아파트 입구
    if (X > 138 && X < 192 && Y > 150 && Y < 214) best = Math.min(best, 150); // 시장
    if (X > 108 && X < 140 && Y > 92 && Y < 152) best = Math.min(best, 230);  // 건널목
    if (X > 88 && X < 110 && Y > 200 && Y < 230) best = Math.min(best, 150);  // 집 문 앞
    return best;
  }
  function ground(b, cx, cy) {
    var se = seasonName(), nt = !!DEF._night;
    for (var y = 0; y < b.h; y++) for (var x = 0; x < b.w; x++) {
      var wx = x - cx, wy = y - cy + GZ;
      var X = Math.floor((wx + 2 * wy) / 2), Y = Math.floor((2 * wy - wx) / 2);
      var c = groundAt(X, Y, x, y, se);
      if ((Y > RD + 4 && Y < RD + 9 && X > -4 && X < RW + 8) ||
        (X > HW + 4 && X < HW + 10 && Y > HY - 4 && Y < HY + HD + 8) || (Y > HY + HD + 4 && Y < HY + HD + 9 && X > -4 && X < HW + 8)) {
        if ((x + y) & 1 || Y > RD + 4) c = NM[c] || c;
      }
      if (nt) {
        var l = lampLight(X, Y);
        if (l > 330 || (l > 200 && ((x + y) & 1))) c = NM[c] || c;
      }
      b.px(x, y, c);
    }
  }
  var CANOPY = ['......kkkk......', '....kkGGGGkk....', '...kGGHGGgGGk...', '..kGHHGGGGgGGk..', '.kGGHGGGGGgGgGk.', '.kGGGGGgGGGGgGk.', 'kGgGGGGGGGgGGgGk', 'kGGGgGGGGGGGgGgk', 'kgGGGGgGGGgGGGgk', '.kgGGgGGGGGgGgk.', '.kggGGGgGgGggk..', '..kkgggggggkk...', '....kkkkkkk.....'];
  var BARE = ['...k....k...k...', '.k.k..k.k..k..k.', '..kk.k..kk.k.k..', '...kk.k.k.kk.k..', '.k..kkk.kkk..k..', '..k..kkkkk..k...', '...kk.kkk.kk....', '......kkk.......', '.......k........'];
  /* cherry 가 참이면 봄에 늘 벚꽃(가로수) */
  function treeSpr(big, se, v, cherry) {
    var P = new ISO.Painter(160), sc = big ? 2 : 1, trunk = big ? 14 : 9;
    P.box(0, 0, 0, 3, 3, trunk, R.darkwood);
    var rows = se === 'winter' ? BARE : CANOPY, map;
    if (se === 'spring') map = (v % 2 && !cherry) ? { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 } : { k: C.red1, g: C.pink, G: C.pink, H: C.white };
    else if (se === 'fall') map = v % 2 ? { k: C.amb0, g: C.amb1, G: C.amb2, H: C.amb3 } : { k: C.red0, g: C.red1, G: C.red2, H: C.amb2 };
    else if (se === 'winter') map = { k: C.wood1 };
    else map = { k: C.night1, g: C.leaf0, G: C.leaf1, H: C.leaf2 };
    var s = ISO.grid(rows, map), top = trunk - (se === 'winter' ? 1 : 2), W = s.w * sc, H = s.h * sc;
    var x0 = P.ox - (W >> 1) + 1, y0 = P.oy - top - H;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var c = s.d[Math.floor(y / sc) * s.w + Math.floor(x / sc)]; if (!c) continue;
      if (se === 'spring' && c === ISO.hex(C.pink) && hash(x + v, y) < 0.12) c = ISO.hex(C.white);
      P.b.d[(y0 + y) * P.b.w + x0 + x] = c;
    }
    if (se === 'winter') {
      for (var yy = 1; yy < H; yy++) for (var xx = 0; xx < W; xx++) {
        var i = (y0 + yy) * P.b.w + x0 + xx;
        if (P.b.d[i] && !P.b.d[i - P.b.w] && hash(xx + v * 3, yy) < 0.55) P.b.d[i - P.b.w] = ISO.hex(C.white);
      }
    }
    return P.sprite();
  }
  function lampSpr(se, nt) {
    var P = new ISO.Painter(90);
    P.box(-1, -1, 0, 3, 3, 3, R.dark);
    P.box(0, 0, 3, 1, 1, 34, R.dark, { noHL: true });
    P.box(0, 0, 36, 1, 7, 1, R.dark, { noHL: true });
    P.box(-1, 5, 34, 3, 4, 2, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 0 ? (nt ? C.amb3 : C.cream) : null; } });
    if (se === 'winter') P.box(-1, 5, 36, 3, 4, 1, WHITE);
    return P.sprite();
  }
  function fenceSpr(len, se) {
    var P = new ISO.Painter(PS(len, 4, 20)), G = { hl: C.leaf3, top: C.leaf2, left: C.leaf1, right: C.leaf0, line: C.night0 };
    for (var i = 0; i <= len; i += 8) P.box(i, 0, 0, 1, 1, 14, G, { noHL: true });
    P.box(0, 0, 13, len + 1, 1, 1, G, { noHL: true }); P.box(0, 0, 6, len + 1, 1, 1, G, { noHL: true });
    for (var j = 0; j < len; j += 2) P.box(j, 0, 7, 1, 1, 6, { hl: C.leaf2, top: C.leaf2, left: C.leaf1, right: C.leaf1, line: C.leaf1 }, { noHL: true, noLine: true });
    if (se === 'winter') P.box(0, 0, 14, len + 1, 1, 1, WHITE, { noHL: true });
    return P.sprite();
  }
  function postboxSpr() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 6, 6, 10, R.red, { paint: function (f, u, v) { if (f === 'left' && v === 7 && u > 0 && u < 5) return C.night0; if (f === 'left' && v === 3 && u > 1 && u < 4) return C.white; return null; } });
    P.box(0, 0, 10, 6, 6, 1, R.red);
    return P.sprite();
  }
  function binSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 8, MET, { paint: function (f, u, v) { return f !== 'top' && v === 6 ? C.leaf2 : null; } }); return P.sprite(); }
  function benchSpr(se) {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 1, 1, 5, R.dark); P.box(0, 12, 0, 1, 1, 5, R.dark);
    P.box(-2, -1, 5, 5, 15, 2, se === 'winter' ? WHITE : R.wood);
    return P.sprite();
  }
  function flowerBed(len, se) {
    var P = new ISO.Painter(PS(len, 8, 10));
    P.box(0, 0, 0, len, 7, 3, R.slate, { paint: function (f, u, v) {
      if (f === 'top' && u > 0 && v > 0 && u < len - 1 && v < 6) {
        if (se === 'winter') return hash(u, v) < 0.3 ? C.slate5 : C.white;
        var h = hash(u * 3 + len, v * 5);
        if (h < 0.14) return se === 'fall' ? [C.amb2, C.red2, C.amb3][Math.floor(h * 21) % 3] : [C.red2, C.amb3, C.pink, C.white, C.lilac][Math.floor(h * 35) % 5];
        return h < 0.6 ? (se === 'fall' ? C.leaf0 : C.leaf1) : C.leaf2;
      }
      return null;
    } });
    return P.sprite();
  }
  function vendSpr(nt) {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 7, 6, 18, R.red, { paint: function (f, u, v) {
      if (f === 'left' && u > 0 && u < 6) { if (v > 9 && v < 16) return (u + v) % 2 ? (nt ? C.amb3 : C.white) : [C.blue2, C.leaf2, C.amb2, C.pink][(u + (v >> 1)) % 4]; if (v === 5) return C.night0; }
      return null;
    } });
    return P.sprite();
  }
  /* 큰 숫자(5칸×7칸): 아파트 동 번호 */
  var DIGIT5 = ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'];
  function bldgSpr(o, se, nt) {
    var P = new ISO.Painter(PS(o.w, o.d, o.h + 20)), fl = o.fl || 18, ramp = o.ramp;
    P.box(0, 0, 0, o.w, o.d, o.h, ramp, { paint: function (f, u, v) {
      if (f === 'top') {
        if (u < 2 || v < 2 || u >= o.w - 2 || v >= o.d - 2) return se === 'winter' ? C.slate6 : ramp.left;
        if (se === 'winter') return hash(u, v) < 0.08 ? C.slate6 : C.white;
        return hash(u + o.seed, v) < 0.05 ? C.slate3 : (o.roofC || C.slate4);
      }
      var L = f === 'left', len = L ? o.w : o.d;
      if (v < 2) return C.slate2;
      // 동 번호(앞면 위쪽, 두 배 크기)
      if (L && o.num) { var nu = u - (o.w - 16), nv = (o.h - 6) - v; if (nu >= 0 && nu < 10 && nv >= 0 && nv < 14) { var ch = DIGIT5[nv >> 1].charAt(nu >> 1); if (ch === '#') return nt ? C.amb3 : C.blue1; } }
      // 아파트 입구(앞면 가운데): 유리문
      if (L && o.ent !== undefined && u >= o.ent && u < o.ent + 12 && v < 14) { if (u === o.ent || u === o.ent + 11 || v === 13) return C.slate2; if (u === o.ent + 6) return C.slate3; return nt ? C.amb3 : ((u + v) % 7 === 0 ? C.white : C.blue3); }
      var fi = Math.floor(v / fl), fv = v % fl;
      if (fi === 0 && o.store === (L ? 'L' : 'R')) {
        if (fv >= fl - 4) { if (fv > fl - 4 && fv < fl - 1 && u > 3 && u < len - 4 && ((u >> 1) % 3) && ((u * 7 + fv) % 5)) return C.cream; return o.sign || C.red2; }
        if (fv === fl - 5) return C.slate2;
        if (u < 2 || u >= len - 2) return null;
        var dx = Math.floor(len * 0.42);
        if (u >= dx && u < dx + 6) return fv < fl - 6 ? (nt ? C.amb3 : (u === dx + 3 ? C.slate2 : C.blue1)) : C.slate2;
        if (fv < 3) return C.slate3;
        if (nt) return fv % 4 === 0 ? C.amb2 : C.amb3;
        if (fv > 4 && fv < 9 && (u % 4 === 1)) return [C.red2, C.amb2, C.leaf2, C.blue2][(u >> 2) % 4];
        return (u - fv + 99) % 9 < 2 ? C.white : (fv > 8 ? C.blue3 : C.blue2);
      }
      if (fv === 0 && fi > 0) return L ? ramp.top : ramp.right;
      var cu = u % 10;
      if (fv >= 5 && fv < fl - 3 && cu >= 3 && cu < 8 && u > 2 && u < len - 3) {
        if (o.apt && fv === 6) return C.slate5;
        if (nt) { var on2 = hash(Math.floor(u / 10) + o.seed * 7 + (L ? 0 : 50), fi + o.seed) < 0.55; return on2 ? (fv >= fl - 5 ? C.amb2 : C.amb3) : C.night1; }
        if (fv === 5) return C.slate3;
        return (cu + fv) % 6 === 0 ? C.white : (fv > (fl >> 1) + 1 ? C.blue3 : C.blue2);
      }
      if (o.sideSign && !L && fv > 4 && u >= o.d - 5 && u < o.d - 2 && fi >= 1) return fi % 2 ? o.sideSign : C.cream;
      return null;
    } });
    if (o.store === 'L') P.box(2, o.d, fl - 7, o.w - 4, 4, 2, ramp, { paint: function (f, u) { return ((u >> 1) & 1) ? C.white : (o.awn || C.red2); } });
    if (o.store === 'R') P.box(o.w, 2, fl - 7, 4, o.d - 4, 2, ramp, { paint: function (f, u, v) { return (((f === 'top' ? v : u) >> 1) & 1) ? C.white : (o.awn || C.red2); } });
    if (o.ent !== undefined) P.box(o.ent - 3, o.d, 14, 18, 6, 2, MET, { paint: function (f) { return f === 'top' && se === 'winter' ? C.white : null; } });
    if (o.tank) P.box(4, 4, o.h, 8, 8, 7, se === 'winter' ? WHITE : MET, { paint: function (f, u, v) { return f !== 'top' && v === 4 ? C.slate3 : null; } });
    if (o.ac) P.box(o.w - 12, 3, o.h, 6, 5, 4, MET);
    if (o.h > 34 && !o.flatRoof) {
      var sx = 6 + Math.floor(hash(o.seed, 1) * Math.max(1, o.w - 26)), sy = Math.max(2, o.d - 14);
      P.box(sx, sy, o.h, 12, 9, 9, o.ramp, { paint: function (f, u, v) { if (f === 'top') return se === 'winter' ? C.white : C.slate3; if (f === 'left' && u > 3 && u < 8 && v < 7) return v === 6 ? C.slate2 : (nt ? C.amb3 : C.slate1); return null; } });
      for (var ai = 0; ai < 2 + (o.w > 90 ? 2 : 0); ai++) P.box(4 + ai * 12 + Math.floor(hash(o.seed, ai) * 6), 2 + (ai % 2) * 6, o.h, 6, 4, 4, MET, { paint: function (f, u, v) { return f === 'left' && v === 2 && u > 0 && u < 5 ? C.slate2 : null; } });
    }
    return P.sprite();
  }

  /* 바깥 배치(세계 좌표, 땅 높이) */
  var WALLB = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
  var BRICK = { hl: C.pink, top: C.red2, left: C.red1, right: C.red0, line: C.night0 };
  var GREYB = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
  var CREAMB = { hl: C.white, top: C.sand3, left: C.cream, right: C.sand3, line: C.sand0 };
  var BUILD = [
    // 뒤쪽 왼편: 편의점, 누리아파트 5동, 빌라들
    { id: 'conv', X: -82, Y: 48, k: -2500, lit: 1, o: { w: 42, d: 36, h: 28, ramp: WHITE, fl: 22, seed: 3, store: 'L', sign: C.leaf1, awn: C.blue2, roofC: C.slate4, ac: 1 } },
    { id: 'apt5', X: APT.X, Y: APT.Y, k: -2510, o: { w: APT.w, d: APT.d, h: 112, ramp: CREAMB, fl: 16, seed: 5, apt: 1, tank: 1, ent: 37, roofC: C.slate3 } },
    { id: 'villaL', X: -268, Y: 22, k: -2520, o: { w: 80, d: 58, h: 52, ramp: BRICK, fl: 18, seed: 6, roofC: C.slate3 } },
    { id: 'bldgL', X: -362, Y: 28, k: -2530, o: { w: 84, d: 52, h: 66, ramp: GREYB, fl: 22, seed: 7, store: 'L', sign: C.blue1, awn: C.amb2 } },
    // 뒤쪽 오른편(옆길 건너): 사무 건물, 은행
    { id: 'office', X: 242, Y: 18, k: -2490, o: { w: 62, d: 64, h: 78, ramp: GREYB, fl: 20, seed: 8, ac: 1 } },
    { id: 'bank', X: 318, Y: 30, k: -2480, o: { w: 76, d: 54, h: 44, ramp: CREAMB, fl: 22, seed: 9, store: 'L', sign: C.blue1, awn: C.blue2 } },
    // 앞쪽: 빌라, 아파트
    { id: 'villa', X: -100, Y: 168, k: 8000, o: { w: 76, d: 62, h: 44, ramp: CREAMB, fl: 22, seed: 13, roofC: C.red1, tank: 1 } },
    { id: 'villa2', X: -330, Y: 168, k: 7990, o: { w: 96, d: 64, h: 50, ramp: WALLB, fl: 25, seed: 14, roofC: C.slate3 } },
    { id: 'apt', X: 372, Y: 166, k: 10000 + 470 + 216 - 40, o: { w: 100, d: 50, h: 96, ramp: GREYB, fl: 16, seed: 16, apt: 1, tank: 1 } },
    { id: 'apt2', X: 214, Y: 290, k: 10000 + 470 + 40, o: { w: 90, d: 46, h: 80, ramp: CREAMB, fl: 16, seed: 17, apt: 1 } }
  ];
  var YARD_TREES = [[-30, -30, 0], [66, -40, 1], [-200, -30, 1], [-300, -20, 0], [270, -30, 1], [360, -10, 0], [-150, 248, 1], [124, 250, 0], [-60, 250, 0], [-260, 252, 0], [-420, 180, 1], [-380, 260, 0], [520, 20, 1]];
  var MOUNTS = [{ id: 'mt1', x: -170, y: -34, v: 1 }, { id: 'mt2', x: 14, y: -54, v: 4 }, { id: 'mt3', x: 150, y: -22, v: 2 }];
  var STALLS = [[140, 168, 0], [140, 186, 1], [140, 204, 2], [178, 172, 3], [178, 190, 4]];
  var STALL_LOOK = [[R.red, [R.red, R.amber, R.green]], [R.blue, [R.green, R.amber, R.cream]], [R.amber, [R.red, R.blue, R.green]], [R.green, [R.amber, R.red, R.cream]], [R.red, [R.blue, R.cream, R.amber]]];
  function outside(o, st) {
    var Q = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: outer(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var QL = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: lit(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    MOUNTS.forEach(function (m) { Q(m.id, function (se) { return mountainSpr(se, m.v); }, (m.y - 8) + m.x / 2, (m.y - 8) - m.x / 2, -5000, null); });
    BUILD.forEach(function (b) { Q(b.id, function (se, nt) { return bldgSpr(b.o, se, nt); }, b.X, b.Y, b.k); });
    YARD_TREES.forEach(function (t, i) { var behind = t[1] < SA && (t[0] < 0 || t[1] < 0) && t[0] < RW + 20; Q('treeY' + i, function (se) { return treeSpr(!!t[2], se, i); }, t[0], t[1], (behind ? -1500 : band(t[1])) + t[0] + t[1] + 3, t[2] ? [11, 4] : [7, 3]); });
    STREET_TREES.forEach(function (t, i) { Q('treeS' + i, function (se) { return treeSpr(i % 3 === 0, se, i + 1, true); }, t[0] - 1, t[1] - 1, band(t[1]) + t[0] + t[1] + 3, [8, 3]); });
    LAMPS.forEach(function (l, i) { Q('lamp' + i, lampSpr, l[0], l[1] - 5, band(l[1]) + l[0] + l[1] + 1, [3, 1]); });
    // 통근 버스 정류장
    Q('busstop', busStopSpr, STOPX - 16, 92, 5000 + STOPX - 16 + 92 + 2, null, { tap: CRITTERS.poke('bell', 'ask') });
    // 정문 출입 게이트(밤에도 밝다)
    QL('gate', function (se, nt) { return gateSpr(nt); }, 160, 84, 160 + 84 + 4, [3, 1], { tap: CRITTERS.poke('bell', 'star') });
    // 신호등 둘
    var sg1 = Q('sig1', function () { return signalSpr(0, 1); }, 111, 97, 5000 + 111 + 97 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg1.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigA' + ph, function () { return signalSpr(ph, 1); }); };
    var sg2 = Q('sig2', function () { return signalSpr(0, -1); }, 138, 148, 5000 + 138 + 148 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg2.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigB' + ph, function () { return signalSpr(ph, -1); }); };
    // 팹 건물: 마당 뒤쪽에 우뚝
    Q('fab', fabSpr, 112, -66, -2300, null, { tap: CRITTERS.poke('pop', 'dots') });
    Q('benchY', benchSpr, 192, 50, 192 + 50 + 4, [6, 2]);
    Q('binY', function () { return binSpr(); }, 196, 70, 196 + 70 + 2, [3, 1]);
    [[160, 28], [170, 28], [180, 28]].forEach(function (p, i) { Q('coneT' + i, coneSpr, p[0], p[1], p[0] + p[1] + 1, [3, 1], { tap: CRITTERS.poke('pop', 'dots') }); });
    Q('hedgeY', function (se) { return fenceSpr(40, se); }, 112, -34, -34 + 112 + 1, null);
    Q('shrub1', function (se) { return shrubSpr(se, 1); }, -14, 90, 5000 - 14 + 90, [7, 2]);
    Q('bedA', function (se) { return flowerBed(28, se); }, 24, 90, 4990, null);
    Q('post', postboxSpr, -30, 86, -30 + 86 + 2, [3, 1], { tap: CRITTERS.poke('page', 'mail') });
    Q('bedApt', function (se) { return flowerBed(24, se); }, -170, 84, -2400, null);
    Q('bedApt2', function (se) { return flowerBed(24, se); }, -112, 84, -2399, null);
    // 나무 길 입구와 간식 수레
    Q('arch', archSpr, 142, 156, 10000 + 142 + 156 + 2, null, { tap: CRITTERS.poke('bell', 'heart') });
    STALLS.forEach(function (s, i) { var lk = STALL_LOOK[s[2]]; Q('stall' + i, function (se) { return stallSpr(lk[0], lk[1], se); }, s[0], s[1], 10000 + s[0] + s[1] + 6, [8, 3], { tap: CRITTERS.poke('coin', 'heart') }); });
    Q('benchH', benchSpr, 112, 232, 10000 + 112 + 232 + 4, [6, 2]);
    Q('vend', function (se, nt) { return vendSpr(nt); }, 206, 166, 10000 + 206 + 170, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('carP1', function (se, nt) { return carSpr(R.blue, nt); }, -204, 172, 10000 - 1900, [10, 4]);
    Q('carP2', function (se, nt) { return carSpr(WHITE, nt); }, -182, 206, 10000 - 1890, [10, 4]);
    Q('carP3', function (se, nt) { return carSpr(R.red, nt); }, -40, 248, 10000 - 40 + 248, [10, 4]);
  }
  function windowFn(se, nt, curtain) {
    var sky = nt ? C.night1 : C.blue3, sky2 = nt ? C.night2 : C.blue2;
    var tr = se === 'spring' ? C.pink : se === 'fall' ? C.amb2 : se === 'winter' ? C.white : C.leaf2;
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      if (u === 1 || v === H - 2) return C.white;
      if (u === W - 2 || v === 1) return C.slate4;
      if (curtain && (u < 4 || u > W - 5)) return (u + v) % 3 ? curtain : C.cream;
      var mid = W >> 1; if (u === mid) return C.slate3;
      if (v === 2) return C.white; // 창틀 아래
      var gu = u - 2, gv = v - 3;
      if (nt && hash(u, v) < 0.03) return C.white;
      if (((gu - gv + 40) % 13 < 2) && gv > 4) return nt ? C.night2 : C.white;
      if (gv < 3) return hash(u, v) < 0.5 ? (se === 'winter' ? C.slate6 : C.leaf1) : (se === 'winter' ? C.white : C.leaf2);
      if (gv < 6 && (u % 9) > 2) return tr;
      return gv > H - 10 ? sky : sky2;
    };
  }
  function clockFn(u, v, W, H) {
    var dx = u - 3, dy = v - 3, d = dx * dx + dy * dy;
    if (d > 12) return null; if (d > 7) return C.night1;
    if ((dx === 0 && dy >= 0 && dy < 3) || (dy === 0 && dx > 0 && dx < 2)) return C.night0;
    return C.white;
  }
  function seatSpr(col, back) {
    var P = new ISO.Painter(60);
    if (back) { P.box(0, 1, 6, 1, 1, 9, MET, { noHL: true }); P.box(0, 6, 6, 1, 1, 9, MET, { noHL: true }); P.box(0, 0, 10, 2, 8, 6, col); }
    else { [[0, 0], [6, 0], [0, 7], [6, 7]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 6, MET, { noHL: true }); }); P.box(0, 0, 6, 7, 8, 2, col); }
    return P.sprite();
  }
  function cabinetSpr(len, tier) {
    var P = new ISO.Painter(PS(len, 8, 20));
    var ramp = tier === 1 ? WHITE : R.wood;
    P.box(0, 0, 0, len, 8, 10, ramp, { paint: function (f, u, v) { if (f === 'left') { if (u % 12 === 0) return ramp.right; if (v === 6 && u % 12 === 6) return C.slate3; } return null; } });
    for (var i = 0; i < len - 8; i += 9) {
      var c = [R.blue, R.red, R.green, R.amber, R.plum][(i / 9) % 5];
      if ((i / 9) % 3 === 1) P.box(i + 2, 2, 10, 3, 3, 4, c); else P.box(i + 2, 1, 10, 5, 5, 2 + (i % 3), c);
    }
    return P.sprite();
  }
  function potSpr(big) {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 6, 6, 6, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 4 ? C.amb1 : null; } });
    var s = ISO.grid(big ? ['...k..k....', '..kGk.kGk..', '.kgGkkGgk..', 'k.kgGGgk.k.', 'kGk.kgGk.kG', 'kgGkkGgGkGk', '.kgGgGHgGk.', '..kgGgGgk..', '...kkkkk...'] : ['.k.k..k.', 'kgkgkkgk', 'kGgHggGk', '.kgGGgk.', '..kkkk..'], { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 });
    P.b.blit(s, P.ox - (s.w >> 1) + 1, P.oy - 7 - s.h + 2);
    return P.sprite();
  }
  function bedSpr() {
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 22, 36, 5, R.wood);
    P.box(1, 1, 5, 20, 34, 3, PAPER);
    P.box(1, 13, 8, 20, 22, 2, R.blue, { paint: function (f, u, v) { if (f === 'top') return ((u + v) % 6 < 2) ? C.blue3 : (v === 0 ? C.blue3 : null); return null; } });
    P.box(4, 2, 8, 14, 7, 3, WHITE);
    P.box(-1, -1, 0, 24, 2, 12, R.wood);
    return P.sprite();
  }
  function fridgeSpr() {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 14, 11, 20, WHITE, { paint: function (f, u, v) { if (f === 'left') { if (v === 13) return C.slate5; if (u === 11 && (v === 9 || v === 16)) return C.slate3; if (u === 4 && v === 17) return C.red2; if (u === 7 && v === 15) return C.amb2; if (u === 3 && v === 10) return C.leaf2; } return null; } });
    P.box(1, 1, 20, 12, 9, 6, R.dark, { paint: function (f, u, v) { if (f === 'left' && u > 1 && u < 8 && v > 0 && v < 5) return C.night1; if (f === 'left' && u === 10 && v === 3) return C.mint; return null; } });
    P.box(3, 3, 26, 4, 4, 3, R.red, { paint: function (f, u, v) { return f === 'top' ? C.red1 : null; } }); // 주전자
    return P.sprite();
  }

  function waterSpr() {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 8, 8, 16, WHITE, { paint: function (f, u, v) { if (f === 'right' && v === 10 && (u === 2 || u === 5)) return u === 2 ? C.red2 : C.blue2; if (f === 'right' && v > 4 && v < 8 && u > 1 && u < 7) return C.slate4; return null; } });
    P.box(1, 1, 16, 6, 6, 7, R.blue, { paint: function (f, u, v) { return f !== 'top' && (v + u) % 4 === 0 ? C.blue3 : null; } });
    return P.sprite();
  }
  function bikeSpr() {
    return ISO.grid(['............kk...', '..kkkk......kk...', '...kk......k.....', '...krrrrrrrk.....', '..krk....krk.....', '.kkkkk..kkkkk....', 'kwk.rkkkk.kwk.k..', 'kwskkk...kwskk...', 'kwwk.....kwwk....', '.kk.......kk.....'],
      { k: C.night0, r: C.red2, w: C.slate5, s: C.slate3 }, 8, 9);
  }
  function leafPileSpr() {
    return ISO.grid(['....kkkk.....', '..kkarOrakk..', '.karOaraOrak.', 'kaOraOarOraOk', '.kkkkkkkkkkk.'],
      { k: C.wood0, a: C.amb1, O: C.amb2, r: C.red2 }, 6, 4);
  }
  function plantSpr(size) {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 4, 4, 4, R.amber, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.amb3 : null; } });
    var rows = size > 1 ? ['.k.k.k.', 'kGkgkGk', 'kgGHGgk', '.kGgGk.', 'kgGkGgk', '.kgGgk.', '..kgk..'] : size > 0 ? ['.k.k.', 'kGkGk', 'kgHgk', '.kgk.'] : ['.k.', 'kGk', '.k.'];
    var s = ISO.grid(rows, { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 });
    P.b.blit(s, P.ox - (s.w >> 1) + 1, P.oy - 5 - s.h + 1);
    return P.sprite();
  }
  function outerCache(k, fn) { var key = k + (DEF._night ? 'N' : 'D'); if (!SC[key]) { var s = fn(); SC[key] = DEF._night ? nightMap(s) : s; } return SC[key]; }
  function flagLine(b, host, a, z0, now) {
    var cols = [C.red2, C.amb2, C.blue2, C.leaf2, C.white, C.pink], n = 0;
    for (var t = 0; t <= 1.0001; t += 0.02) {
      var X = a[0] + (a[2] - a[0]) * t, Y = a[1] + (a[3] - a[1]) * t, Z = z0 - Math.sin(t * Math.PI) * 7;
      var p = host.screen(Math.round(X), Math.round(Y), Math.round(Z));
      b.px(p.x, p.y, C.night1);
      if (n % 3 === 0 && t > 0.02 && t < 0.98) {
        var c = cols[(n / 3) % cols.length], sw = Math.floor(now / 300 + n) % 2;
        b.px(p.x, p.y + 1, c); b.px(p.x + 1, p.y + 1, c); b.px(p.x, p.y + 2, c); b.px(p.x + 1, p.y + 2 + sw, c); b.px(p.x, p.y + 3, c);
      }
      n++;
    }
  }
  function panelRight(W, opt) {
    var sc = (opt && (opt.maxScale || opt.minScale)) || 2, css = W * sc;
    if (css < 720) return 0;
    var ui = css >= 2400 ? 2 : css >= 1600 ? 1.5 : 1;
    return Math.ceil(540 * ui / sc);
  }
  function tooSmall(W, H) { return W < (BB.x1 - BB.x0) + 8 || H < (BB.y1 - BB.y0) + 8; }
  function camFor(W, H, pt) {
    var cx = Math.round(W / 2 - (pt.X - pt.Y)), cy = Math.round(H * 0.62 - ((pt.X + pt.Y) / 2 + (pt.Z || 0) - 8));
    var a = W - 6 - BB.x1, bmax = 6 - BB.x0; cx = Math.max(Math.min(a, bmax), Math.min(Math.max(a, bmax), cx));
    var c = H - 6 - BB.y1, d = 6 - BB.y0; cy = Math.max(Math.min(c, d), Math.min(Math.max(c, d), cy));
    return { cx: cx, cy: cy };
  }
  function place(W, H, opt) {
    if (tooSmall(W, H)) return camFor(W, H, DEF._focusPt || SP.desk);
    var pr = panelRight(W, opt), bw = BB.x1 - BB.x0, bh = BB.y1 - BB.y0, free = W - pr, cx, cy;
    if (free >= bw + 12) cx = Math.round(pr + (free - bw) / 2 - BB.x0);
    else cx = W - 6 - BB.x1;
    if (cx + BB.x0 < pr) cy = H - 20 - BB.y1;
    else cy = Math.round((H - bh) / 2 - BB.y0 + Math.min(16, Math.max(0, (H - bh) / 5)));
    return { cx: cx, cy: cy };
  }
  /* 작은 화면: 주인공이 있는 쪽으로 시점이 천천히 옮겨 간다 */
  function follow(host) {
    if (!tooSmall(host.W, host.H)) { host._cam = null; return; }
    var h = host.hero; if (!h) return;
    DEF._focusPt = { X: h.X, Y: h.Y, Z: h.Z || 0 };
    var t = camFor(host.W, host.H, DEF._focusPt);
    var sx = host.cx + h.X - h.Y, sy = host.cy + (h.X + h.Y) / 2;
    var out = sx < host.W * 0.28 || sx > host.W * 0.72 || sy < host.H * 0.3 || sy > host.H * 0.86;
    if (!host._camMove && !out) return;
    var dx = t.cx - host.cx, dy = t.cy - host.cy;
    if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) { host._camMove = false; return; }
    host._camMove = true;
    var st = function (d) { return d === 0 ? 0 : (d > 0 ? 1 : -1) * Math.max(1, Math.round(Math.abs(d) / 9)); };
    host.cx += st(dx); host.cy += st(dy);
    host.ground = new ISO.Buf(host.W, host.H); ground(host.ground, host.cx, host.cy);
    host.viewGen = (host.viewGen || 0) + 1;
  }
  var HF = ['................', '.....kkkkkk.....', '....khhhhhhk....', '...khhhhhhhhk...', '..khhhhhhhhyHk..', '.khhHhhhhhhyyHk.', '.khHssshhsssHhk.', '.khHssssssssHhk.', '.khHsessssesHhk.', '.khHsessssesHhk.', '.khHrssmmssrHhk.', '.kHhkSssssSkhHk.', '..kk.kkkkkk.kk..'];
  var HB = ['................', '.....kkkkkk.....', '....khhhhhhk....', '...khhhhhhhhk...', '..khhhhhhhhyHk..', '.khhHhhhhhhyyHk.', '.khhhhhhhhhhhHk.', '.khHhhhhhhhhHHk.', '.khHhhhhhhhhHHk.', '.kHHhhhhhhhHHHk.', '.kHHHhhhhhHHHHk.', '..kHHHSssHHHk...', '...kkkkkkkkkk...'];
  var HMAP = { k: C.night0, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.amb2 };
  function withHead(body, rows, map) {
    var h = ISO.grid(rows, map || HMAP), s = { w: body.w, h: body.h, d: new Uint32Array(body.d), ax: body.ax, ay: body.ay, cut: body.cut };
    for (var y = 0; y < 13 && y < s.h; y++) for (var x = 0; x < s.w; x++) s.d[y * s.w + x] = h.d[y * h.w + x] || 0;
    return s;
  }
  function sitCrop(spr) {
    var keep = (spr.cut || 13) + 8, w = spr.w, s = { w: w, h: keep + 1, d: new Uint32Array(w * (keep + 1)), ax: spr.ax, ay: keep, cut: spr.cut };
    s.d.set(spr.d.subarray(0, keep * w));
    var line = ISO.hex(C.night0);
    for (var x = 0; x < w; x++) if (s.d[(keep - 1) * w + x]) s.d[keep * w + x] = line;
    return s;
  }
  var ADLOOK = [
    { hair: C.wood1, Hair: C.wood0, cloth: C.blue2, Cloth: C.blue1 }, { hair: C.night2, Hair: C.night0, cloth: C.cream, Cloth: C.sand2 },
    { hair: C.slate2, Hair: C.slate1, cloth: C.leaf2, Cloth: C.leaf1 }, { hair: C.wood2, Hair: C.wood1, cloth: C.lilac, Cloth: C.plum },
    { hair: C.night2, Hair: C.night1, cloth: C.amb2, Cloth: C.amb1 }, { hair: C.wood1, Hair: C.wood0, cloth: C.slate4, Cloth: C.slate3 },
    { hair: C.slate4, Hair: C.slate3, cloth: C.pink, Cloth: C.red1 }, { hair: C.night1, Hair: C.night0, cloth: TL.t2, Cloth: TL.t1 }
  ];
  function bandKey() { this.key = band(this.Y) + this.X + this.Y + (this.keyBias === undefined ? 0.5 : this.keyBias); }
  function mk(o) {
    var w = new Walker(o);
    w.updKey = bandKey; if (o.Z !== undefined) w.Z = o.Z; w.updKey();
    return w;
  }
  /* 바깥에 있으면 밤색으로 */
  function nightLook(fn) { return function (pose, now) { var s = fn.call(this, pose, now); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; }; }
  function adultLook(o) { return nightLook(function (p) { return PEOPLE.adult(o, p === 'sit' ? 'sit' : p); }); }
  /* ---------- 책상과 의자 ---------- */
  function devDesk(L, stand, tone) {
    var P = new ISO.Painter(PS(L, 12, 34)), top = tone === 1 ? WHITE : tone === 2 ? R.darkwood : R.wood, hz = stand ? 18 : 12;
    if (stand) {
      [1, L - 4].forEach(function (x) { P.box(x - 1, 0, 0, 5, 12, 1, R.dark); P.box(x, 5, 1, 3, 2, hz - 1, MET); });
      P.box(L - 8, 11, hz - 3, 4, 1, 3, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 1 && u > 0 && u < 3 ? (u === 1 ? C.mint : C.amb3) : null; } });
    } else {
      [[0, 0], [L - 1, 0], [0, 11], [L - 1, 11]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, hz, MET, { noHL: true }); });
      P.box(L - 8, 1, 4, 7, 10, 8, top, { paint: function (f, u, v) { return f === 'left' && (v === 4 || v === 1) && u > 1 && u < 5 ? C.slate3 : null; } });
    }
    P.box(0, 0, hz, L, 12, 2, top);
    return P.sprite();
  }
  function chairSpr2(kind, back) {
    var P = new ISO.Painter(60);
    if (kind === 'ergo') {
      if (back) {
        P.box(3, 0, 6, 1, 1, 5, MET, { noHL: true });
        P.box(-1, 0, 10, 9, 2, 11, R.dark, { paint: function (f, u, v) { if (f === 'left' && u > 0 && u < 8 && v > 1 && v < 10) return v === 3 ? C.red2 : ((u + v) % 2 ? C.slate2 : C.slate1); return null; } });
        P.box(1, 0, 21, 5, 2, 3, R.dark);
      } else {
        P.box(-1, 3, 0, 10, 1, 1, R.dark); P.box(3, -1, 0, 1, 9, 1, R.dark);
        P.box(3, 3, 1, 2, 2, 5, MET, { noHL: true });
        P.box(0, 0, 6, 8, 7, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && (u + v) % 3 === 0 ? C.slate2 : null; } });
        P.box(-1, 2, 8, 1, 4, 3, R.dark); P.box(8, 2, 8, 1, 4, 3, R.dark);
      }
      return P.sprite();
    }
    var col = kind === 0 ? R.red : kind === 1 ? R.dark : TEAL;
    if (back) { P.box(0, 0, 6, 1, 1, 6, MET, { noHL: true }); P.box(-1, 0, 11, 9, 2, 7, col); }
    else { P.box(3, 3, 0, 2, 2, 6, MET, { noHL: true }); P.box(0, 0, 6, 8, 7, 2, col); }
    return P.sprite();
  }
  /* 칸막이 책상(사람은 +X 쪽에 앉아 −X 쪽 화면을 본다) */
  function officeDesk(part, scr, top) {
    var P = new ISO.Painter(110), T = top || WHITE;
    if (part) {
      P.box(-3, -2, 0, 2, 17, 18, FABRIC, { paint: function (f, u, v) { return f === 'right' && v === 15 ? C.slate3 : null; } });
      P.box(-1, -2, 0, 14, 2, 15, FABRIC, { paint: function (f, u, v) { if (f === 'left' && v > 9 && v < 13 && u > 2 && u < 6) return [C.amb3, C.pink, C.white][u % 3]; return f === 'left' && v === 13 ? C.slate3 : null; } });
    }
    [[0, 0], [9, 0], [0, 13], [9, 13]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 11, MET, { noHL: true }); });
    P.box(0, 0, 11, 10, 14, 2, T);
    monitorOn(P, 1, 3, 13, 9, 7, 'X', scr);
    P.box(5, 4, 13, 2, 6, 1, R.slate);
    P.box(5, 11, 13, 4, 2, 1, PAPER);
    return P.sprite();
  }
  function mgrDesk() { // 박 과장 자리: 사람은 −X 쪽에 앉아 +X 쪽을 본다(화면 뒤가 보임)
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 10, 18, 11, R.darkwood, { paint: function (f, u, v) { return f === 'right' && (v === 3 || v === 7) && u > 2 && u < 15 ? C.wood2 : null; } });
    P.box(-1, -1, 11, 12, 20, 2, R.wood);
    P.box(2, 4, 13, 1, 9, 8, R.dark, { paint: function (f, u, v) { return f === 'right' && v === 6 && u === 4 ? C.slate3 : null; } });
    P.box(6, 13, 13, 4, 4, 3, PAPER); P.box(6, 13, 16, 4, 4, 1, PAPER);
    P.box(7, 2, 13, 2, 2, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.red2 : null; } });
    return P.sprite();
  }
  function copierSpr() {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 14, 11, 12, WHITE, { paint: function (f, u, v) { if (f === 'left' && (v === 4 || v === 8) && u > 1) return C.slate5; if (f === 'left' && v === 6 && u === 2) return C.slate3; return null; } });
    P.box(0, 0, 12, 14, 11, 4, R.slate, { paint: function (f, u, v) { if (f === 'top' && u > 8 && v < 4) return u === 10 && v === 1 ? C.mint : C.night2; return null; } });
    P.box(1, 1, 16, 10, 8, 1, MET);
    P.box(3, 11, 9, 8, 3, 1, PAPER);
    return P.sprite();
  }

  function meetTable() {
    var P = new ISO.Painter(110);
    P.box(10, 4, 0, 4, 4, 11, MET, { noHL: true }); P.box(6, 2, 0, 12, 8, 1, R.dark);
    P.box(0, 0, 11, 24, 12, 2, R.wood, { paint: function (f, u, v) { if (f === 'top' && ((u < 2 && (v < 2 || v > 9)) || (u > 21 && (v < 2 || v > 9)))) return null; return null; } });
    P.box(4, 3, 13, 5, 4, 1, PAPER); P.box(14, 6, 13, 3, 3, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.red2 : null; } });
    P.box(18, 2, 13, 4, 3, 1, R.dark, { paint: function (f) { return f === 'top' ? C.blue2 : null; } });
    return P.sprite();
  }
  function stoolSpr(col) { var P = new ISO.Painter(40); P.box(1, 1, 0, 1, 1, 6, MET, { noHL: true }); P.box(0, 0, 6, 4, 4, 2, col); return P.sprite(); }
  function coffeeSpr() {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 14, 8, 11, R.wood, { paint: function (f, u, v) { return f === 'left' && v === 5 && u % 7 === 3 ? C.wood4 : null; } });
    P.box(-1, -1, 11, 16, 10, 1, WHITE);
    P.box(2, 1, 12, 5, 5, 8, R.dark, { paint: function (f, u, v) { if (f === 'left' && v > 1 && v < 5 && u > 0 && u < 4) return v === 2 ? C.white : C.slate1; if (f === 'left' && v === 6 && u === 3) return C.red2; return null; } });
    [9, 11].forEach(function (x, i) { P.box(x, 3, 12, 2, 2, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? (i ? C.amb2 : TL.t2) : null; } }); });
    return P.sprite();
  }



  function beanSpr(col) { var P = new ISO.Painter(50), c = col || PLUMB; P.box(0, 0, 0, 10, 9, 4, c); P.box(1, 6, 4, 8, 3, 4, c); return P.sprite(); }

  function boxesSpr(n) {
    var P = new ISO.Painter(90), tape = [C.sand1, C.amb2, C.red2];
    var put = function (x, y, z, w, d, h, i) { P.box(x, y, z, w, d, h, BOX, { paint: function (f, u, v) { if (f === 'top' && u === (w >> 1)) return tape[i % 3]; if (f === 'left' && u === (w >> 1)) return C.sand1; return null; } }); };
    put(0, 0, 0, 12, 10, 8, 0); if (n > 1) put(1, 11, 0, 11, 9, 7, 1); if (n > 2) put(1, 1, 8, 10, 8, 6, 2);
    return P.sprite();
  }
  function trophySpr() {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 4, 4, 2, R.dark); P.box(1, 1, 2, 2, 2, 2, R.amber, { noHL: true });
    P.box(0, 0, 4, 4, 4, 4, R.amber, { paint: function (f, u, v) { return f === 'left' && v === 2 && u === 1 ? C.white : null; } });
    P.dot(-1, 2, 6, C.amb1); P.dot(4, 2, 6, C.amb1);
    return P.sprite();
  }
  /* 책상 위 작은 물건 */

  function kbSpr(mech, fr) {
    var P = new ISO.Painter(40), cols = [C.red2, C.amb2, C.mint, C.blue2, C.lilac];
    P.box(0, 0, 0, 9, 3, 1, mech ? R.dark : R.slate, { paint: function (f, u, v) {
      if (f === 'top') { if (!mech) return (u + v) % 2 ? C.slate5 : null; return (u + v) % 2 ? C.slate4 : (u === 1 && v === 1 ? C.red2 : null); }
      if (f === 'left' && mech) return cols[(u + fr) % cols.length];
      return null;
    } });
    return P.sprite();
  }
  function noteSpr(lines) { var P = new ISO.Painter(30); P.box(0, 0, 0, 5, 4, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === 0) return C.red2; return lines && v % 2 === 1 && u > 1 && u < 4 + (v > 1 ? 0 : 1) ? (v === 1 ? C.amb1 : C.slate3) : null; } }); P.box(1, 1, 1, 1, 3, 1, R.blue, { noHL: true }); return P.sprite(); }




  function pcSpr(fr) {
    var P = new ISO.Painter(50), cols = [C.lilac, C.blue2, C.mint, C.amb2];
    P.box(0, 0, 0, 5, 9, 14, R.dark, { paint: function (f, u, v) { if (f === 'left' && u === 1 && v > 1 && v < 13) return cols[(v + fr) % 4]; if (f === 'left' && u === 3 && v === 11) return C.white; if (f === 'right' && v > 3 && v < 11 && u > 1 && u < 7) return (u + v) % 2 ? C.slate1 : cols[fr % 4]; return null; } });
    return P.sprite();
  }

  function calFn(u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2; if (v >= H - 3) return C.red2; if (v < H - 4 && u % 2 === 1 && v % 2 === 1) return (u + v) % 6 === 0 ? C.red1 : C.slate3; return C.white; }
  function chartFn(u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2; if (v === H - 2) return C.blue1; var c = Math.floor((u - 2) / 3), hh = [4, 6, 5, 8, 7, 10][c % 6]; if (u > 1 && (u - 2) % 3 < 2 && v > 1 && v < 2 + hh && c < 6) return c === 5 ? C.amb2 : C.blue2; return C.white; }


  function ghostFn(u, v, W, H) { return (u === 0 || v === 0 || u === W - 1 || v === H - 1) ? C.slate4 : C.white; }
  function blindsFn(se, nt, sign) {
    var w = windowFn(se, nt);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      if (v > H - 9 && v < H - 1) return (H - 1 - v) % 2 === 0 ? C.slate5 : C.white;
      if (v === H - 9) return C.slate4;
      if (sign && u > 4 && u < 15 && v > 2 && v < 13) {
        if (u === 5 || u === 14 || v === 3 || v === 12) return C.slate4;
        if (v === 6 && u > 6 && u < 13) return C.red2;
        if (v === 9 && u > 6 && u < 12 && u % 2) return C.night2;
        return C.white;
      }
      return w(u, v, W, H);
    };
  }
  function glassFn(se, nt) {
    var w = windowFn(se, nt);
    return function (u, v, W, H) { if (u % 10 === 0 || v === 0 || v === H - 1) return C.slate3; if (v === 1) return C.slate5; return w(u, v, W, H); };
  }




  function glasses(s) {
    if (s._gl) return s._gl;
    var d = new Uint32Array(s.d), w = s.w, k = ISO.hex(C.slate1), put = function (x, y) { if (y >= 0 && y < s.h) d[y * w + x] = k; };
    [4, 5, 6, 9, 10, 11].forEach(function (x) { put(x, 7); put(x, 10); });
    [4, 6, 9, 11].forEach(function (x) { put(x, 8); put(x, 9); });
    put(7, 8); put(8, 8);
    return (s._gl = { w: w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut });
  }
  function shorten(s, n) {
    var key = '_sh' + n; if (s[key]) return s[key];
    var cut = 22, h = s.h - n, d = new Uint32Array(s.w * h);
    d.set(s.d.subarray(0, cut * s.w)); d.set(s.d.subarray((cut + n) * s.w), cut * s.w);
    return (s[key] = { w: s.w, h: h, d: d, ax: s.ax, ay: s.ay - n, cut: s.cut });
  }

  /* =====================================================================
     「첫 웨이퍼」 전용: 사는 곳(늘 있음) + 일터(클린룸 베이 | 장비 뒤편 서비스 구역 | 공정 사무실 | 장비 회사 서비스 사무소 | 회의실 겸 리더 자리)
     ===================================================================== */
  var ROOMS = ['bay', 'eqroom', 'office', 'vendor', 'lead'];
  function roomKind(st) { var r = st && st.room; return ROOMS.indexOf(r) >= 0 ? r : 'bay'; }
  function jobOf(st) { var j = st && st.job; return j === 'eq' || j === 'pe' || j === 'cs' ? j : 'op'; }
  function homeKind(st) { return st && st.home === 'fam' ? 'fam' : 'one'; }
  function kidsOf(st) { var k = st && st.kids | 0; return k > 2 ? 2 : k < 0 ? 0 : k; }
  var YEARS = [1, 2, 4, 6, 9, 12, 16, 20, 25];
  function stageOf(st) { var s = st && st.stage; if (typeof s === 'number') return Math.max(0, Math.min(8, s)); var y = st && st.year || 1, k = 0; for (var i = 0; i < YEARS.length; i++) if (y >= YEARS[i]) k = i; return k; }
  function yearOf(st) { return st && st.year ? st.year : YEARS[stageOf(st)]; }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  function clampN(v, lo, hi) { v = v | 0; return v < lo ? lo : v > hi ? hi : v; }
  var FLOORB = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var FABRIC = { hl: C.slate5, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 };
  var PLUMB = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night2, line: C.night0 };

  /* ---------- 화면 그림: fn(u 오른쪽, v 위쪽, W, H) ---------- */
  function scrOff(u, v) { return ((u - v + 30) % 7 === 0) ? C.night2 : C.night1; }
  function scrSheet(u, v, W, H) { if (v === H - 1) return C.blue1; if (u % 3 === 0 || v % 2 === 0) return C.slate5; return hash(u, v) < 0.18 ? C.blue3 : C.white; }
  function scrDoc(fr) {
    return function (u, v, W, H) { var r = H - 1 - v; if (r === 0) return C.blue1; if (r % 2 === 1) return C.white; var len = 2 + Math.floor(hash(r, fr) * (W - 3)); return u < len ? C.slate4 : C.white; };
  }
  /* 신고 목록 화면: 맨 위 남색 띠, 신고 수만큼 줄(새 줄은 깜박임). 세부 글자는 없다 */
  function scrCalls(n, fr) {
    return function (u, v, W, H) {
      var r = H - 1 - v;
      if (r === 0) return u < 3 ? C.red2 : C.blue1;
      var i = r - 1;
      if (i < n) {
        var newest = i === n - 1;
        if (u < 2) return newest ? (fr % 2 ? C.red2 : C.amb3) : C.amb2;
        if (u === 2) return C.night1;
        var len = 4 + Math.floor(hash(i, 7) * (W - 5));
        return u < len ? (newest && fr % 2 ? C.white : C.slate4) : C.night1;
      }
      return ((u + r) % 5 === 0) ? C.night2 : C.night1;
    };
  }
  function scrFor(m, f) { if (m === 'doc') return scrDoc(f >> 2); if (m === 'sheet') return scrSheet; return scrOff; }
  function monitorOn(P, x, y, z, w, h, axis, scr) {
    var face = axis === 'Y' ? 'left' : 'right', c = (w >> 1);
    var paint = function (f, u, v) {
      if (f !== face || u === 0 || v === 0 || u === w - 1 || v === h - 1) return null;
      return scr(axis === 'Y' ? u - 1 : (w - 2) - u, v - 1, w - 2, h - 2);
    };
    if (axis === 'Y') { P.box(x + c - 1, y, z, 3, 2, 1, R.dark); P.box(x + c, y, z + 1, 1, 1, 2, R.dark, { noHL: true }); P.box(x, y, z + 3, w, 1, h, R.dark, { paint: paint }); }
    else { P.box(x, y + c - 1, z, 2, 3, 1, R.dark); P.box(x, y + c, z + 1, 1, 1, 2, R.dark, { noHL: true }); P.box(x, y, z + 3, 1, w, h, R.dark, { paint: paint }); }
  }
  function monSpr(w, h, scr) { var P = new ISO.Painter(70); monitorOn(P, 0, 0, 0, w, h, 'Y', scr); return P.sprite(); }

  /* ---------- 벽 그림 ---------- */
  function cityWinFn(se, nt) { // 창밖 = 동네 건물들
    var w = windowFn(se, nt);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1 || u === 1 || v === H - 2 || u === W - 2 || v === 1) return u % 15 === 0 && u > 1 && u < W - 2 ? C.slate3 : w(u, v, W, H);
      if (u % 15 === 0) return C.slate3;
      var gu = u - 2, gv = v - 3, b = Math.floor(gu / 9), bh = 6 + Math.floor(hash(b, 3) * 11);
      if (gv < bh && gv >= 0) {
        if (gu % 9 === 0 || gv === bh - 1) return nt ? C.night0 : C.slate4;
        if (gu % 3 === 1 && gv % 3 === 1 && gv > 1) return nt ? (hash(gu, gv) < 0.5 ? C.amb3 : C.night1) : C.blue3;
        return nt ? C.night2 : (b % 2 ? C.sand3 : C.slate5);
      }
      if (gv < 2) return se === 'winter' ? C.white : nt ? C.board0 : C.leaf1;
      return nt ? (hash(u, v) < 0.03 ? C.white : C.night1) : (v > H - 7 ? C.blue3 : C.blue2);
    };
  }
  function busWinFn(se, nt) { // 기동대 대기실 창밖 = 마당의 흰 버스
    var w = windowFn(se, nt);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1 || u === 1 || v === H - 2 || u === W - 2 || v === 1) return w(u, v, W, H);
      var gu = u - 2, gv = v - 2;
      if (gv < 3) return se === 'winter' ? C.white : nt ? C.slate1 : C.slate4;
      if (gv < 14 && gu > 1 && gu < W - 6) {
        if (gv === 3) return C.night0;
        if (gv === 5 || gv === 6) return C.blue1;
        if (gv > 8 && gv < 12 && gu % 5 !== 0) return nt ? C.amb3 : C.night2;
        return nt ? C.slate4 : C.white;
      }
      return nt ? (hash(u, v) < 0.03 ? C.white : C.night1) : (v > H - 6 ? C.blue3 : C.blue2);
    };
  }
  function lobbyWinFn(u, v, W, H) { // 지구대장실 유리창 너머 = 1층 접수대(유리 칸막이, 사람 머리 둘)
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
    if (u === (W >> 1)) return C.slate3;
    var gu = u - 2, gv = v - 2;
    if (gv < 4) return ((gu >> 2) & 1) ? C.slate5 : C.slate6;                      // 바닥
    if (gv < 9) { if (gv === 8) return C.wood4; return gv === 4 ? C.wood1 : C.wood3; } // 접수대
    if (gv < 14 && gu % 6 === 0) return C.slate4;                                    // 칸막이 틀
    var head = function (cx) { var dx = gu - cx, dy = gv - 12; return dx * dx + dy * dy < 5; };
    if (head(8)) return gv > 12 ? C.night1 : C.skin2;
    if (gv > 8 && gv < 11 && gu > 5 && gu < 11) return C.night2;
    if (head(W - 12)) return gv > 12 ? C.wood1 : C.skin2;
    if (gv > 8 && gv < 11 && gu > W - 15 && gu < W - 9) return C.amb2;
    if (gv > 14 && gv < H - 6 && gu > 3 && gu < 16) return ((gu >> 2) & 1) ? C.amb2 : C.night2; // 먼 벽의 근무표
    return gv < 14 ? C.blue3 : C.cream;
  }
  function doorFn(u, v, W, H) { // 조사실 문: 닫힌 문, 작은 창, 손잡이, 위 등(꺼짐)
    if (u === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (v >= H - 4) { if (u > (W >> 1) - 2 && u < (W >> 1) + 2 && v === H - 3) return C.red1; return C.slate4; }
    if (u === 1 || u === W - 2 || v === H - 5) return C.slate3;
    if (u > 4 && u < W - 5 && v > H - 12 && v < H - 7) return v === H - 11 ? C.slate2 : C.night2;
    if (u === W - 4 && v > 12 && v < 16) return C.amb2;
    return (u + v) % 9 === 0 ? C.slate5 : C.slate6;
  }
  function whiteFn(u, v, W, H) { // 사건 정리 칠판: 글자 없이 칸과 색 자석만
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
    var gu = u - 2, gv = v - 2;
    if (gu % 6 === 0 || gv % 5 === 0) return C.slate4;
    var cx = Math.floor(gu / 6), cy = Math.floor(gv / 5), h = hash(cx * 3 + 1, cy * 7 + 2);
    if (h < 0.4 && gu % 6 > 1 && gu % 6 < 5 && gv % 5 > 1 && gv % 5 < 4) return [C.leaf2, C.red2, C.blue2, C.amb2, C.leaf2][Math.floor(h * 12) % 5];
    return C.white;
  }
  function handoverFn(u, v, W, H) { // 인수인계 메모 칠판: 노란·분홍 쪽지와 줄
    var y = H - 1 - v;
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    if (u > 1 && u < 7 && y > 1 && y < 6) return y === 2 ? C.amb2 : (u + y) % 3 === 0 ? C.amb1 : C.amb3;
    if (u > W - 7 && u < W - 2 && y > 3 && y < 8) return (u + y) % 3 === 0 ? C.red1 : C.pink;
    if (y % 2 === 0 && y > 6 && u > 1 && u < W - 2 - (y % 4)) return C.slate4;
    if (y === 3 && u > 8 && u < W - 8) return C.blue2;
    return C.white;
  }
  function letterFn(u, v, W, H) { // 감사 편지 게시판: 코르크판에 편지 셋
    var y = H - 1 - v;
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var L = [[2, 2, 6, 5, C.pink], [8, 1, 5, 6, C.blue2], [3, 8, 6, 4, C.amb2]];
    for (var i = 0; i < L.length; i++) {
      var l = L[i];
      if (u >= l[0] && u < l[0] + l[2] && y >= l[1] && y < l[1] + l[3]) {
        if (u === l[0] + (l[2] >> 1) && y === l[1]) return C.red2;
        if (i === 0 && y === l[1] + 2 && (u === l[0] + 2 || u === l[0] + 3)) return C.red2;
        return (y - l[1]) % 2 === 1 && u > l[0] && u < l[0] + l[2] - 1 && i !== 0 ? l[4] : C.white;
      }
    }
    return (u * 3 + y) % 5 === 0 ? C.sand1 : C.sand2;
  }
  function keyBoxFn(u, v, W, H) { // 열쇠함: 열린 철제 함, 고리마다 열쇠와 색 꼬리표
    var y = H - 1 - v;
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (y === 1) return C.slate3;
    if (y > 2 && y < H - 2 && (u % 3 === 1)) {
      var k = Math.floor(u / 3) + (y > 6 ? 5 : 0);
      if (y === 3 || y === 7) return C.slate1;
      if (y === 4 || y === 8) return C.amb2;
      if (y === 5 || y === 9) return [C.blue2, C.red2, C.leaf2, C.amb3, C.white][k % 5];
    }
    return C.slate5;
  }
  function certFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.amb2;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.blue1;
    if (u > 2 && u < W - 3 && (v === 3 || v === 4) && u % 4 !== 0) return C.slate4;
    var dx = u - (W >> 1), dy = v - 2; if (dx * dx + dy * dy < 2) return C.amb2;
    return C.white;
  }
  function framedAt(fn) { return ISO.framedFn(fn, C.wood1, C.cream); }
  function familyFn(u, v, W, H) {
    var x = u, y = H - 1 - v;
    var head = function (cx, cy, c) { return Math.abs(x - cx) <= 1 && Math.abs(y - cy) <= 1 && !(Math.abs(x - cx) === 1 && Math.abs(y - cy) === 1) ? c : null; };
    var c = head(3, 3, C.skin2) || head(7, 3, C.skin2) || head(5, 5, C.skin2); if (c) return c;
    if (y > 4 && y < 8 && (x === 3 || x === 7)) return x === 3 ? C.night2 : C.pink;
    if (y > 6 && x === 5) return C.amb2;
    return y > 7 ? C.leaf2 : C.blue3;
  }
  function crayonFn(u, v, W, H) {
    var y = H - 1 - v;
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.cream;
    if (u > 1 && u < 6 && y > 3 && y < 7) return y === 4 ? C.red2 : C.amb3;
    if (y === 3 && u > 0 && u < 7 && u % 2) return C.red1;
    var dx = u - (W - 3), dy = y - 2; if (dx * dx + dy * dy < 3) return C.amb2;
    return y > H - 3 ? C.leaf2 : C.white;
  }
  function heightFn(u, v, W, H) { if (u === 0 || u === W - 1) return C.wood2; if (v % 3 === 0 && u < W - 2) return C.slate3; if (u === 1 && v % 3 === 0) return C.red2; return C.cream; }
  function schedFn(u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate4; if (v === H - 2 && u > 0) return C.red1; if (v % 3 === 0 && u > 1 && u < W - 2) return u % 5 === 0 ? C.blue2 : C.slate3; return C.white; }

  /* ---------- 새 벽 그림 ---------- */
  function airDoorFn(u, v, W, H) { // 에어샤워 문: 유리창, 위 초록 불, 아래 노랑·검정 줄
    if (u === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (v < 3) return ((u + v) >> 1) & 1 ? C.amb2 : C.night0;
    if (u === 1 || u === W - 2) return C.slate4;
    if (v === H - 3 && u > 5 && u < W - 6) return C.mint;
    if (v === H - 4 && u > 4 && u < W - 5) return C.slate3;
    if (u > 3 && u < W - 4 && v > 12 && v < H - 7) { if (u === (W >> 1)) return C.slate4; return ((u - v + 40) % 7 < 2) ? C.white : C.blue3; }
    if (v === 9 && (u === 4 || u === W - 5)) return C.slate2;
    return (u + v) % 11 === 0 ? C.slate5 : C.slate6;
  }
  function fabWinFn(se, nt) { // 사무실 창밖: 팹 건물(창 없는 큰 흰 벽, 띠와 배관, 작은 불빛)
    var w = windowFn(se, nt);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1 || u === 1 || v === H - 2 || u === W - 2 || v === 1) return w(u, v, W, H);
      var gu = u - 2, gv = v - 2;
      if (gv < 2) return se === 'winter' ? C.white : C.leaf1;
      if (gv < H - 8 && gu > 2 && gu < W - 7) {
        if (gv === 2 + 3 || gv === 2 + 4) return C.blue2;
        if (gv === H - 11 && gu % 5 === 1) return (gu / 5 | 0) % 2 ? C.mint : C.amb3;
        if (gu === W - 8) return C.slate4;
        if (gv > 6 && gv < H - 14 && gu % 9 > 6) return C.slate4;
        return nt ? C.slate4 : C.white;
      }
      if (gu > W - 9 && gu < W - 5 && gv < H - 4) return gv % 4 < 2 ? C.red2 : C.white;   // 굴뚝
      return nt ? (hash(u, v) < 0.03 ? C.white : C.night1) : (v > H - 7 ? C.blue3 : C.blue2);
    };
  }
  function pipeFn(u, v, W, H) { // 천장 배관: 파랑 물관, 노랑 가스관, 마디
    if (u % 18 === 0) return C.slate2;
    if (v < 2) return v === 0 ? C.blue1 : C.blue2;
    if (v === 2) return C.slate3;
    if (v > 2 && v < 5) return v === 3 ? C.amb1 : C.amb2;
    return null;
  }
  function safetyFn(u, v, W, H) { // 안전 수칙 판: 노란 판, 검은 테두리, 경고 삼각, 글자 대신 줄
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    var y = H - 1 - v;
    if (y > 1 && y < 7) { var half = 5 - y; if (Math.abs(u - (W >> 1)) <= half && Math.abs(u - (W >> 1)) >= half - 1 || y === 6 && Math.abs(u - (W >> 1)) < 5) return C.night0; if (Math.abs(u - (W >> 1)) < half) return C.amb3; }
    if (y > 8 && y % 2 === 0 && u > 1 && u < W - 2 - (y % 4)) return C.night2;
    return C.amb2;
  }
  function stopFn(n) { // 정지 자석 판: 빨간 자석 n개
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
      var gu = u - 2, gy = H - 1 - v - 2;
      if (gy === 0 && gu < W - 4) return C.night2;                      // 윗띠
      var cw = Math.floor((W - 4) / 3), cx = Math.floor(gu / cw), lu = gu % cw, cy = Math.floor((gy - 2) / 3), ly = (gy - 2) % 3;
      if (gy >= 2 && cx < 3 && cy < 2 && lu > 0 && lu < 4 && ly < 2) {
        var idx = cy * 3 + cx;
        if (idx < n) return lu === 1 && ly === 0 ? C.pink : (lu === 3 || ly === 1 ? C.red1 : C.red2);
        return lu < 3 && ly < 2 ? C.slate4 : null;
      }
      return C.white;
    };
  }
  function pmCalFn(m) { // PM 달력: 칸 달력, 끝낸 칸(파랑)·잡힌 칸(노랑), 이번 칸 표시
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
      if (y < 4) return (u === 6 || u === W - 7) && y < 2 ? C.white : C.blue1;
      var gu = u - 2, gy = y - 4, cw = 4, col = Math.floor(gu / cw), row = Math.floor(gy / 3);
      if (gu % cw === cw - 1 || gy % 3 === 2) return C.slate4;
      if (col > 5 || row > 4) return C.white;
      var cur = col === m.cc && row === m.cr;
      if (cur) return m.duty ? C.red2 : C.amb3;
      var h = hash(col * 7 + 1, row * 5 + 3);
      return h < 0.33 ? C.blue2 : h < 0.5 ? C.amb2 : C.white;
    };
  }
  function condFn(m) { // 조건 표 화이트보드: 칸과 색 칩(글자 없음), 첫 칸은 초록
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
      var gu = u - 2, gy = y - 2, cw = 7, ch = 5;
      if (gy < 3) return gu % cw === 0 ? C.slate4 : (gu % cw < 5 ? C.blue1 : C.blue2);   // 윗줄: 조건 이름 띠
      if (gu % cw === 0 || (gy - 3) % ch === 0) return C.slate4;
      var cx = Math.floor(gu / cw), cy = Math.floor((gy - 3) / ch), lu = gu % cw, ly = (gy - 3) % ch;
      if (cx > 5 || cy > 2) return C.white;
      if (cx === 0 && cy === 0 && m.first) return lu > 0 && lu < 6 && ly > 0 ? (ly === 1 ? C.mint : C.leaf2) : C.white;
      var h = hash(cx * 3 + 4, cy * 7 + 2);
      if (h < 0.55 && lu > 1 && lu < 5 && ly > 1 && ly < 4) return [C.blue2, C.amb2, C.lilac, C.slate4][Math.floor(h * 8) % 4];
      return C.white;
    };
  }
  function bigScreenFn(u, v, W, H) { // 회의실 큰 화면: 어두운 바탕에 막대와 선 그래프
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate2;
    var gu = u - 2, gy = v - 2, iw = W - 4;
    if (gy === 0) return C.slate3;
    if (gu % 8 === 0) return C.night2;
    var bar = Math.floor(gu / 4), bh = 4 + Math.floor(hash(bar, 9) * 8);
    if (gu < iw >> 1 && gu % 4 < 3 && gy < bh) return C.blue2;
    var ly = 8 + Math.round(Math.sin(gu * 0.4) * 3) + (gu >> 3);
    if (gu >= iw >> 1 && Math.abs(gy - ly) < 1) return C.mint;
    if (gu >= iw >> 1 && gy === ((ly - 4 + (gu % 5) / 3) | 0)) return C.amb2;
    return C.night1;
  }
  function trendFn(fr) { // 모니터 안 추세 그래프(초록 선, 노란 선)
    return function (u, v, W, H) {
      if (v === H - 1) return C.blue1;
      if (v === 0) return C.slate3;
      if (u % 4 === 0 && v % 3 === 0) return C.night2;
      var l1 = 2 + Math.round(Math.sin((u + fr) * 0.7) * 1.2) + (H >> 2), l2 = (H >> 1) + Math.round(Math.cos(u * 0.5) * 1.1);
      if (v === l1) return C.mint;
      if (v === l2) return C.amb3;
      return C.night1;
    };
  }
  function scatterFn(fr) { // 모니터 안 점 그래프(산포): 대각선 둘레 점과 떨어진 점
    return function (u, v, W, H) {
      if (v === H - 1) return C.blue1;
      if (u === 0 || v === 0) return C.slate3;
      var h = hash(u * 5 + fr, v * 3 + 1), dg = Math.abs(v - (u * (H - 3)) / W);
      if (h < 0.22 && dg < 1.6) return C.blue3;
      if (h > 0.97) return C.red2;
      return C.night1;
    };
  }
  function toolScrFn(u, v, W, H) { // 장비 앞 작은 모니터: 초록 선
    if (v === H - 1) return C.blue1;
    var l = 3 + ((u * 5) % 3 === 0 ? 1 : 0);
    return v === l ? C.mint : (u % 3 === 0 && v % 2 === 0 ? C.night2 : C.night1);
  }

  /* ---------- 조 근무표 판(bay): 가로 네 칸(주간·오후·야간·휴무), 이름 자석. 이번 칸은 노란 테두리 ---------- */
  var SHIFTS = ['day', 'eve', 'night', 'rest'];
  var SH_COL = [C.amb2, C.plum, C.night2, C.leaf2], SH_HI = [C.amb3, C.lilac, C.blue2, C.leaf3];
  function rosterSpec(st, kind) {
    var sh = SHIFTS.indexOf(st && st.shift); if (sh < 0) sh = 0;
    var lead = kind === 'lead' && on(st, 'lead');
    var w = lead ? 52 : kind === 'lead' ? 38 : 42, h = lead ? 30 : 26;
    return { sh: sh, lead: lead, w: w, h: h, key: [sh, lead ? 1 : 0, w].join('_') };
  }
  function rosterFn(m) {
    var nameW = m.lead ? 11 : 0, cnt = [3, 3, 2, 2];
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
      var gu = u - 2, gy = y - 2, iw = W - 4, ih = H - 4;
      var cw = Math.floor((iw - nameW) / 4), k = gu < nameW ? -1 : Math.floor((gu - nameW) / cw), lu = (gu - nameW) - k * cw;
      if (k > 3) { k = 3; lu = cw - 1; }
      if (k < 0) {
        if (gy < 4) return C.night1;
        var rh = Math.floor((ih - 5) / 5), ri = Math.floor((gy - 5) / rh), ly = (gy - 5) % rh;
        if (gy === 4 || ri > 4) return C.white;
        if (ly === rh - 1) return C.slate5;
        if (gu === 0 || gu === nameW - 1) return C.slate5;
        if (ly > 0 && gu > 1 && gu < 3 + (ri * 3) % 5) return ri === 0 ? C.blue1 : C.slate3;
        return ri === 0 ? C.blue3 : C.white;
      }
      var cur = k === m.sh;
      if (cur && (lu === 0 || lu === cw - 1 || gy === 0 || gy === ih - 1)) return C.amb2;
      if (cur && (lu === 1 || lu === cw - 2 || gy === 1 || gy === ih - 2)) return C.amb3;
      if (lu === cw - 1) return C.slate4;
      if (gy < 4) return gy === 3 ? C.slate5 : (cur ? SH_HI[k] : SH_COL[k]);
      var body = gy - 5;
      if (body < 0) return C.white;
      if (m.lead) {
        var rh2 = Math.floor((ih - 5) / 5), r2 = Math.floor(body / rh2), l2 = body % rh2;
        if (r2 > 4) return C.white;
        if (l2 === rh2 - 1) return C.slate5;
        var col = (r2 === 0) ? m.sh : (m.sh + r2 + (r2 > 2 ? 1 : 0)) % 4;
        if (col === k && l2 > 0 && lu > 1 && lu < cw - 2) { if (lu < 4) return r2 === 0 ? C.red2 : SH_COL[k]; return r2 === 0 ? C.pink : C.white; }
        return C.white;
      }
      var mi = Math.floor(body / 4), ly2 = body % 4, n = cnt[k] + (cur ? 1 : 0);
      if (mi < n && ly2 < 3 && lu > 0 && lu < cw - 2) {
        var me = cur && mi === 0;
        if (lu < 3) return me ? C.red2 : SH_COL[k];
        return me ? C.pink : (ly2 === 1 && lu > 3 && lu < cw - 3 ? C.slate5 : C.white);
      }
      return C.white;
    };
  }
  /* ---------- 고객사 지도 판(vendor·lead cs): 가상 동네 블록(글자 없음), 빨간 핀 = 다운타임 ---------- */
  var PINS = [[0.2, 0.25], [0.62, 0.2], [0.4, 0.48], [0.78, 0.52], [0.22, 0.74], [0.6, 0.78]];
  function mapSpec(st, big) {
    var n = clampN(st && st.down, 0, 6);
    return { pins: n, w: big ? 42 : 34, h: big ? 30 : 26, key: n + '_' + (big ? 1 : 0) };
  }
  function mapFn(m) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
      var gu = u - 2, gy = y - 2, iw = W - 4, ih = H - 4;
      for (var i = 0; i < m.pins; i++) {
        var px = Math.round(PINS[i][0] * (iw - 4)) + 1, py = Math.round(PINS[i][1] * (ih - 5)) + 1;
        if (gu >= px && gu < px + 3 && gy >= py && gy < py + 3) return gu === px && gy === py ? C.pink : (gu === px + 2 && gy === py + 2 ? C.red1 : C.red2);
        if (gu === px + 1 && gy === py + 3) return C.night0;
      }
      var rv = Math.floor(ih * 0.86 - gu * 0.18);
      if (gy >= rv && gy < rv + 3) return C.blue2;
      if (gu === (iw >> 1) || gu === (iw >> 1) + 1) return C.amb3;
      if (gu % 7 === 3 || gy % 6 === 2) return C.white;
      var bx = Math.floor((gu + 4) / 7), by = Math.floor((gy + 4) / 6), h = hash(bx * 5 + 2, by * 3 + 1);
      if (h < 0.2) return C.leaf2;                          // 고객사 공장 블록(초록 칸)
      if (h > 0.84) return C.lilac;
      return h < 0.5 ? C.sand3 : C.cream;
    };
  }

  /* ---------- 일터 바닥·벽 ---------- */
  function roomFloor(kind) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4, h;
      if (X < 0 || Y < 0) return C.slate4;
      h = hash(X, Y);
      if (kind === 'bay') {
        if (X < 14 && Y >= 40 && Y < 66) { if (X === 13 || Y === 40 || Y === 65) return C.night0; return (((X + Y) >> 2) & 1) ? C.amb2 : C.night1; }
        if (X >= 88 && X < 104 && Y >= 72 && Y < 88) return (X + Y) % 4 < 2 ? C.blue2 : C.blue3;
        if (X % 8 === 0 || Y % 8 === 0) return C.slate4;
        if (X % 8 === 4 && Y % 8 === 4) return C.slate3;
        return (((X >> 3) + (Y >> 3)) & 1) ? C.slate6 : C.white;
      }
      if (kind === 'eqroom') {
        if (((Y === 34 || Y === 35) && X >= 2 && X <= 54) || ((X === 54 || X === 55) && Y >= 2 && Y <= 35)) return (((X + Y) >> 2) & 1) ? C.amb2 : C.night0;
        if (X % 16 === 0 || Y % 16 === 0) return C.slate2;
        if (h < 0.05) return C.slate3;
        return (((X >> 4) + (Y >> 4)) & 1) ? C.slate3 : C.slate4;
      }
      if (kind === 'office') {
        if (X % 16 === 0 || Y % 16 === 0) return C.slate3;
        if (h < 0.06) return C.slate5;
        return (((X >> 4) + (Y >> 4)) & 1) ? C.slate4 : C.slate3;
      }
      if (kind === 'vendor') {
        if (X >= 78 && Y >= 66 && Y < 88 && X < 104) return ((((X >> 2) + (Y >> 2)) & 1)) ? C.amb2 : C.night0;
        if (X % 16 === 0 || Y % 16 === 0) return C.slate2;
        if (h < 0.05) return C.slate3;
        return (((X >> 4) + (Y >> 4)) & 1) ? C.slate5 : C.slate4;
      }
      if (X > 18 && X < 86 && Y > 16 && Y < 60) {
        var e = X === 19 || X === 85 || Y === 17 || Y === 59; if (e) return C.amb2;
        if (X === 21 || X === 83 || Y === 19 || Y === 57) return C.blue1;
        return ((X + Y) % 10 < 2) ? C.night3 : C.night2;
      }
      var pk = Math.floor(X / 5); if (X % 5 === 0) return C.wood2; return (pk + (Y >> 4)) % 2 ? C.wood3 : C.wood4;
    };
  }
  function roomDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'bay') A(94, 36, 7, 7, clockFn);
      else if (kind === 'eqroom') { A(2, 40, 100, 5, pipeFn); A(96, 28, 7, 7, clockFn); }
      else if (kind === 'office') A(96, 36, 7, 7, clockFn);
      else if (kind === 'vendor') { A(64, 14, 24, 22, windowFn(se, nt)); A(94, 38, 7, 7, clockFn); }
      else A(96, 36, 7, 7, clockFn);
    } else {
      if (kind === 'bay') { if (on(st, 'gown')) A(44, 2, 18, 34, airDoorFn); A(70, 34, 7, 7, clockFn); }
      else if (kind === 'office') A(6, 16, 30, 22, fabWinFn(se, nt));
      else if (kind === 'lead') A(8, 14, 24, 24, fabWinFn(se, nt));
      else if (kind === 'vendor') A(66, 34, 7, 7, clockFn);
    }
    return D;
  }
  function roomWallPaint(D, side, kind) {
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u, L = side === 'L';
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (kind === 'bay') {
        if (v < 3) return C.slate3;
        if (v < 7) return v === 6 ? C.white : C.leaf1;
        if (v > WH - 4) return C.blue2;
        if (U % 12 === 0) return L ? C.slate5 : C.slate4;
        return L ? C.slate6 : C.white;
      }
      if (kind === 'eqroom') {
        if (v < 3) return C.slate1;
        if (v < 13) return v === 12 ? C.slate5 : (L ? C.slate3 : C.slate4);
        if (v === 13) return ((U >> 2) & 1) ? C.amb2 : C.night0;
        if (U % 14 === 0) return L ? C.slate5 : C.slate4;
        return L ? C.slate6 : C.white;
      }
      if (kind === 'office') {
        if (v < 3) return C.slate3;
        if (v < 5) return C.slate4;
        if (v > WH - 4) return C.slate4;
        return L ? C.sand3 : C.cream;
      }
      if (kind === 'vendor') {
        if (v < 3) return C.slate1;
        if (U % 4 === 0 || (U % 4 === 1 && v % 2 === 0)) return L ? C.slate3 : C.slate4;
        return L ? C.slate4 : C.slate5;
      }
      if (v < 3) return C.wood0;
      if (v < 16) return v === 15 ? C.wood4 : (U % 12 === 0 ? C.wood0 : (L ? C.wood2 : C.wood3));
      if (v === 16) return C.blue1;
      if (v > WH - 4) return C.wood2;
      return L ? C.sand3 : C.cream;
    };
  }
  function roomShell(kind, st) {
    var P = new ISO.Painter(440);
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(kind), noHL: true });
    var WR = kind === 'bay' || kind === 'eqroom' ? { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate2 } : kind === 'lead' ? { hl: C.white, top: C.cream, left: C.wood3, right: C.wood2, line: C.wood0 } : { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
    P.box(-4, -4, 0, RW + 8, 4, WH, WR, { paint: roomWallPaint(roomDecals('R', kind, st), 'R', kind) });
    P.box(-4, 0, 0, 4, RD + 4, WH, WR, { paint: roomWallPaint(roomDecals('L', kind, st), 'L', kind) });
    return P.sprite();
  }
  /* ---------- 사는 곳 바닥·벽 ---------- */
  function homeFloor(kind) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4;
      if (X < 0 || Y < 0) return C.slate4;
      if (X >= 72 && Y >= 46 && Y < 70) return (((X >> 2) + (Y >> 2)) & 1) ? C.slate5 : C.slate6;   // 현관
      if (X === 71 && Y >= 46 && Y < 70) return C.slate3;
      if (kind === 'fam') {
        if (X > 22 && X < 70 && Y > 24 && Y < 60) { if (X === 23 || X === 69 || Y === 25 || Y === 59) return C.red1; return ((X + Y) % 6 < 3) ? C.pink : C.cream; }
        var pk = Math.floor(Y / 4); if (Y % 4 === 0 || (X + pk * 13) % 24 === 0) return C.wood2; return pk % 2 ? C.wood3 : C.wood4;
      }
      if (X > 30 && X < 62 && Y > 30 && Y < 56) { if (X === 31 || X === 61 || Y === 31 || Y === 55) return C.night1; return ((X >> 2) + (Y >> 2)) % 2 ? C.night2 : C.night3; }
      if (X % 10 === 0) return C.sand2;
      if (hash(X, Y) < 0.012) return C.sand1;
      return ((X / 10 | 0) % 2) ? C.sand3 : C.cream;
    };
  }
  function blackoutFn(u, v, W, H) { // 암막 커튼: 창을 다 덮은 어두운 천, 주름, 밑단 줄
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    if (v === H - 2) return C.slate3;
    return (u % 4 === 1) ? C.night3 : (u % 4 === 3 ? C.night1 : C.night2);
  }
  function homeDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    var op = jobOf(st) === 'op', full = hasDeco(st, 'blind');
    if (side === 'R') {
      if (kind === 'fam') { A(3, 14, 28, 20, full ? blackoutFn : windowFn(se, nt, op ? C.night2 : C.pink)); A(76, 33, 7, 7, clockFn); }
      else { A(4, 16, 22, 18, full ? blackoutFn : windowFn(se, nt, op ? C.night2 : C.blue1)); A(76, 33, 7, 7, clockFn); A(60, 18, 12, 15, schedFn); }
    }
    return D;
  }
  function homeWallPaint(D, side, kind) {
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u;
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (v < 2) return C.white; if (v === 2) return C.slate4;
      if (v > HWH - 3) return side === 'L' ? C.sand2 : C.sand3;
      if (kind === 'fam') { if ((U + (v >> 2)) % 6 === 0 && v % 4 === 1) return side === 'L' ? C.pink : C.sand2; return side === 'L' ? C.cream : C.white; }
      if (v < 10) return v === 9 ? C.white : (side === 'L' ? C.slate4 : C.slate5);
      return side === 'L' ? C.slate6 : C.white;
    };
  }
  function homeShell(kind, st) {
    var P = new ISO.Painter(420), WR = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
    P.box(-4, -4, GZ, HW + 8, HD + 8, -GZ, FLOORB, { paint: homeFloor(kind), noHL: true });
    P.box(-4, -4, 0, HW + 8, 4, HWH, WR, { paint: homeWallPaint(homeDecals('R', kind, st), 'R', kind) });
    P.box(-4, 0, 0, 4, HD + 4, HWH, WR, { paint: homeWallPaint(homeDecals('L', kind, st), 'L', kind) });
    return P.sprite();
  }
  var CABR = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
  var DARKW = { hl: C.wood3, top: C.wood2, left: C.wood1, right: C.wood0, line: C.night0 };
  var LEATH = { hl: C.wood3, top: C.wood2, left: C.wood1, right: C.wood0, line: C.night0 };
  function fileCab(len, h) { // 서류함: 올리브색 철제, 서랍 셋
    var P = new ISO.Painter(PS(len, 8, h + 10)), n = 14;
    P.box(0, 0, 0, len, 8, h, CABR, { paint: function (f, u, v) {
      if (f === 'top') return u % 14 === 0 ? C.slate2 : null;
      if (f === 'left') {
        if (u % n === 0 || v === 0) return C.slate2;
        var row = Math.floor(v / (h / 3));
        if (v % Math.floor(h / 3) === 0) return C.slate2;
        if (u % n > 4 && u % n < 9 && v % Math.floor(h / 3) === Math.floor(h / 6)) return C.slate5;
      }
      return null;
    } });
    return P.sprite();
  }
  function milLocker(len) { // 관물대: 키 큰 올리브색 사물함, 문마다 통풍 칸과 손잡이
    var P = new ISO.Painter(PS(len, 8, 46)), n = 10;
    P.box(0, 0, 0, len, 8, 36, CABR, { paint: function (f, u, v) {
      if (f === 'top') return u % n === 0 ? C.slate2 : null;
      if (f === 'left') {
        if (u % n === 0 || v === 0 || v === 35) return C.slate2;
        if (u % n > 2 && u % n < 8 && v > 26 && v < 33 && v % 2 === 0) return C.slate2;
        if (u % n === 7 && v > 14 && v < 20) return C.amb2;
        if (v > 5 && v < 7) return C.slate2;
      }
      return null;
    } });
    return P.sprite();
  }
  function helmetSprite(P, x, y, z) { // 철모 하나: 둥근 올리브 갓과 테두리
    P.box(x, y, z, 6, 6, 1, R.dark);
    P.box(x + 1, y + 1, z + 1, 4, 4, 3, TEAL, { paint: function (f, u, v) { return f === 'top' ? TL.t2 : (u + v) % 3 === 0 ? C.slate2 : null; } });
  }
  function helmetShelf(len) { // 철모 선반(벽 쪽 Y 방향): 위 칸 철모, 아래 칸 전투화와 조끼
    var P = new ISO.Painter(PS(8, len, 50));
    P.box(0, 0, 4, 2, len, 28, R.darkwood);
    [10, 21].forEach(function (z) { P.box(0, 0, z, 8, len, 1, R.wood); });
    P.box(0, 0, 0, 2, 2, 4, R.darkwood); P.box(0, len - 2, 0, 2, 2, 4, R.darkwood);
    for (var y = 2; y < len - 6; y += 8) { helmetSprite(P, 1, y, 22); }
    for (var y2 = 2; y2 < len - 8; y2 += 10) P.box(2, y2, 11, 5, 8, 6, R.sand, { paint: function (f, u, v) { return f !== 'top' && v > 1 && v < 4 ? C.sand0 : null; } });
    for (var y3 = 3; y3 < len - 6; y3 += 9) P.box(2, y3, 5, 4, 3, 4, R.dark);
    return P.sprite();
  }
  function tableSpr(w, d, h, top) { // 탁자
    var P = new ISO.Painter(PS(w, d, h + 8)), t = top || R.wood;
    [[0, 0], [w - 2, 0], [0, d - 2], [w - 2, d - 2]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, h - 2, R.dark, { noHL: true }); });
    P.box(0, 0, h - 2, w, d, 2, t);
    return P.sprite();
  }
  function lowTableSpr(w, d) { // 낮은 탁자 위에 서류와 머그
    var P = new ISO.Painter(PS(w, d, 14)), h = 6;
    [[1, 1], [w - 3, 1], [1, d - 3], [w - 3, d - 3]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, h - 1, R.dark, { noHL: true }); });
    P.box(0, 0, h - 1, w, d, 2, R.wood);
    P.box(2, 2, h + 1, 4, 5, 1, PAPER);
    P.box(w - 6, d - 5, h + 1, 3, 3, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.red2 : null; } });
    return P.sprite();
  }
  function chairO(dir, col) { // 면담 의자: 등받이가 dir(n 위쪽 Y−, s Y+, w X−, e X+)쪽에 있다
    var P = new ISO.Painter(70);
    [[0, 0], [6, 0], [0, 6], [6, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 5, R.dark, { noHL: true }); });
    var back = function () {
      if (dir === 'n') P.box(0, -1, 5, 8, 2, 9, col); else if (dir === 's') P.box(0, 7, 5, 8, 2, 9, col);
      else if (dir === 'w') P.box(-1, 0, 5, 2, 8, 9, col); else P.box(7, 0, 5, 2, 8, 9, col);
    };
    if (dir === 'n' || dir === 'w') back();
    P.box(0, 0, 5, 8, 8, 2, col, { paint: function (f, u, v) { return f === 'top' && (u === 0 || v === 0 || u === 7 || v === 7) ? col.left : null; } });
    if (dir === 's' || dir === 'e') back();
    return P.sprite();
  }
  function sofaSpr(len) { // 손님 소파: Y 방향으로 길게, 등받이가 −X 쪽
    var P = new ISO.Painter(PS(14, len, 24));
    P.box(0, 0, 0, 2, 2, 3, R.dark, { noHL: true }); P.box(0, len - 2, 0, 2, 2, 3, R.dark, { noHL: true }); P.box(11, 0, 0, 2, 2, 3, R.dark, { noHL: true }); P.box(11, len - 2, 0, 2, 2, 3, R.dark, { noHL: true });
    P.box(0, 0, 3, 3, len, 13, LEATH, { paint: function (f, u, v) { return f === 'right' && v === 8 ? C.wood0 : null; } });
    P.box(3, 3, 3, 10, len - 6, 6, LEATH, { paint: function (f, u, v) { return f === 'top' && (v % Math.floor((len - 6) / 3) === 0) ? C.wood1 : null; } });
    P.box(3, 0, 3, 10, 3, 9, LEATH); P.box(3, len - 3, 3, 10, 3, 9, LEATH);
    return P.sprite();
  }
  function stoveSpr(fr) { // 난로: 검은 몸통, 불구멍, 천장으로 오르는 연통
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 8, 8, 12, R.dark, { paint: function (f, u, v) { if (f === 'left' && u > 1 && u < 6 && v > 2 && v < 6) return fr % 2 ? C.amb3 : C.amb2; if (f === 'right' && u > 1 && u < 6 && v > 6 && v < 9) return C.slate3; return null; } });
    P.box(-1, -1, 12, 10, 10, 1, R.dark);
    P.box(3, 3, 13, 2, 2, 24, MET, { noHL: true });
    P.box(3, 0, 37, 2, 5, 2, MET, { noHL: true });
    P.box(0, 10, 0, 8, 4, 3, R.wood); // 땔감 받침
    return P.sprite();
  }
  function heaterSpr(fr) { // 작은 전기 난로
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 9, 5, 10, R.dark, { paint: function (f, u, v) { if (f === 'left' && u > 0 && u < 8 && v > 1 && v < 8) return (u + v) % 2 ? C.slate2 : (fr % 2 ? C.red2 : C.amb2); return null; } });
    P.box(0, 0, 10, 9, 5, 1, R.red);
    return P.sprite();
  }
  function cotSpr() { // 간이침대: 나무 틀, 올리브 담요, 베개
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 12, 30, 4, R.wood);
    P.box(1, 1, 4, 10, 28, 2, TEAL, { paint: function (f, u, v) { return f === 'top' && v > 6 && (u + v) % 5 === 0 ? TL.t0 : null; } });
    P.box(2, 2, 6, 8, 6, 2, WHITE);
    P.box(1, 12, 6, 10, 16, 1, TEAL, { paint: function (f, u, v) { return f === 'top' && (v === 0 || v === 15) ? TL.t0 : null; } });
    return P.sprite();
  }
  function bedSpr2(kind) { // 숙소 침대: 간부 숙소는 올리브 담요를 각 잡아 개고, 관사는 푸른 이불
    var P = new ISO.Painter(110), mil = kind === 'one';
    P.box(0, 0, 0, 22, 36, 5, R.wood);
    P.box(1, 1, 5, 20, 34, 3, PAPER);
    P.box(1, 13, 8, 20, 22, 2, mil ? TEAL : R.blue, { paint: function (f, u, v) { if (f === 'top') return mil ? (v === 0 || v === 21 || u === 0 || u === 19 ? TL.t0 : ((u + v) % 6 < 1 ? TL.t2 : null)) : (((u + v) % 6 < 2) ? C.blue3 : (v === 0 ? C.blue3 : null)); return null; } });
    P.box(4, 2, 8, 14, 7, 3, WHITE);
    P.box(-1, -1, 0, 24, 2, 12, R.wood);
    return P.sprite();
  }
  function deskLampSpr(nt) {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 3, 3, 1, R.dark);
    P.box(1, 1, 1, 1, 1, 7, MET, { noHL: true });
    P.box(-1, 0, 8, 4, 2, 2, R.amber, { paint: function (f) { return f === 'left' ? C.amb3 : null; } });
    return P.sprite();
  }
  function fanSpr(fr) { // 책상 선풍기: 돌아가는 날개
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 5, 4, 1, R.dark); P.box(2, 1, 1, 1, 1, 4, R.dark, { noHL: true });
    var g = [['..kkk..', '.k.w.k.', 'kw.w.wk', 'k.www.k', 'kw.w.wk', '.k.w.k.', '..kkk..'], ['..kkk..', '.kw..k.', 'k.w.w.k', 'kwwwwwk', 'k.w.w.k', '.k..wk.', '..kkk..'], ['..kkk..', '.k..wk.', 'kww..wk', 'k.www.k', 'kw..wwk', '.kw..k.', '..kkk..'], ['..kkk..', '.kw.wk.', 'k.w..wk', 'kw.w.wk', 'kw..w.k', '.k.wwk.', '..kkk..']][fr % 4];
    P.b.blit(ISO.grid(g, { k: C.slate2, w: C.slate5 }), P.ox - 3, P.oy - 14);
    return P.sprite();
  }
  function kettleSpr() {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 4, 4, 1, R.dark);
    P.box(0, 0, 1, 4, 4, 5, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 2 ? C.slate4 : null; } });
    P.box(1, 1, 6, 2, 2, 1, R.slate); P.box(4, 1, 3, 2, 2, 1, R.slate);
    P.dot(3, 4, 5, C.red2);
    return P.sprite();
  }
  function mugBigSpr(frame) {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 4, 4, 6, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.amb2 : f === 'left' && u === 2 && v === 4 ? C.red2 : null; } });
    P.box(0, 0, 6, 4, 4, 1, MET);
    P.dot(1 + frame, 1, 9, C.white); P.dot(2, 1 + frame, 11, C.slate6);
    return P.sprite();
  }
  function radioCharger(n) { // 무전기 충전대: 검은 받침과 세워 둔 무전기(깃은 올리브, 불빛 하나)
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 9, 5, 2, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 1 && u === 7 ? C.mint : null; } });
    [1, 5].forEach(function (x, i) { if (i < n) { P.box(x, 1, 2, 3, 3, 7, TEAL, { paint: function (f, u, v) { return f === 'left' && v === 5 && u === 1 ? C.slate5 : null; } }); P.box(x + 2, 1, 9, 1, 1, 3, R.dark, { noHL: true }); } });
    return P.sprite();
  }
  function binderSpr(n) { // 교육 계획 파일철: 색 등짝
    var P = new ISO.Painter(40), cols = [R.blue, TEAL, R.red];
    for (var i = 0; i < n; i++) P.box(0, i * 2, 0, 6, 2, 3 + (i % 2), cols[i % 3], { paint: function (f, u, v) { return f === 'left' && v === 1 && u > 0 && u < 5 ? C.white : null; } });
    return P.sprite();
  }
  function namePlate() { var P = new ISO.Painter(30); P.box(0, 0, 0, 2, 7, 3, WHITE, { paint: function (f, u, v) { return f === 'right' && v === 1 && u > 0 && u < 6 ? C.amb2 : null; } }); return P.sprite(); }
  function clipStack(n) { // 결재판 더미
    var P = new ISO.Painter(50);
    for (var i = 0; i < n; i++) P.box(0, 0, i * 3, 7, 9, 3, i % 2 ? R.wood : DARKW, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 6 && v > 1 && v < 8 ? C.white : null; } });
    P.box(2, -1, n * 3, 3, 1, 1, MET);
    return P.sprite();
  }
  function postcardSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 4, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === 4 && v < 2) return C.red2; if (u === 5 && v < 2) return C.red1; return v === 3 && u > 0 && u < 4 ? C.blue2 : null; } }); return P.sprite(); }
  function photoFrameSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 1, 5, R.wood, { paint: function (f, u, v) { if (f === 'left' && u > 0 && u < 5 && v > 0 && v < 4) return (u + v) % 3 === 0 ? C.pink : v > 2 ? C.blue2 : C.skin2; return null; } }); return P.sprite(); }
  function ticketSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 3, 1, PAPER, { paint: function (f, u, v) { return f === 'top' ? (u === 2 ? C.red2 : v === 0 ? C.blue2 : null) : null; } }); return P.sprite(); }
  function bookCase(len, h) { // 책장: 교범·전술 서적(올리브, 남색, 갈색, 붉은 등짝)
    var P = new ISO.Painter(PS(len, 8, h + 8)), cols = [TL.t1, C.night2, C.wood2, C.red1, C.slate3, TL.t2, C.blue1];
    P.box(0, 0, 0, len, 8, h, R.darkwood, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (u === 0 || u === len - 1 || v === 0) return C.wood0;
      var rh = Math.floor(h / 3), r = v % rh;
      if (r === 0) return C.wood1;
      if (r > 1 && r < rh - 1) { var bi = Math.floor(u / 2); return hash(bi + (Math.floor(v / rh)) * 7, len) < 0.16 ? C.wood0 : cols[Math.floor(hash(bi, Math.floor(v / rh) + len) * 7)]; }
      return null;
    } });
    return P.sprite();
  }
  function duffelSpr() { // 짐 가방(더플백)
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 16, 8, 8, TEAL, { paint: function (f, u, v) { if (f === 'left') { if (u === 3 || u === 12) return TL.t0; if (v === 7) return C.slate3; if (u > 5 && u < 11 && v === 4) return C.slate5; } if (f === 'top' && v === 4) return TL.t0; return null; } });
    P.box(4, 3, 8, 8, 2, 1, R.dark);
    return P.sprite();
  }
  function suitcaseSpr2() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 10, 4, 12, R.blue, { paint: function (f, u, v) { return f === 'left' && (v === 3 || v === 8) ? C.blue3 : null; } });
    P.box(3, 1, 12, 4, 1, 2, R.dark);
    return P.sprite();
  }
  function bootsSpr(shine) { // 전투화 한 켤레
    var P = new ISO.Painter(40);
    [0, 4].forEach(function (y) {
      P.box(0, y, 0, 6, 3, 2, R.dark);
      P.box(0, y, 2, 3, 3, 4, R.dark, { paint: function (f, u, v) { return shine && f === 'left' && v === 2 && u === 1 ? C.white : null; } });
      P.box(3, y, 2, 3, 3, 1, R.dark, { paint: function (f) { return shine && f === 'top' ? C.slate3 : null; } });
    });
    return P.sprite();
  }
  function ironBoard() { // 다리미판과 다리미
    var P = new ISO.Painter(70);
    P.box(2, 1, 0, 1, 1, 10, MET, { noHL: true }); P.box(10, 1, 0, 1, 1, 10, MET, { noHL: true }); P.box(2, 4, 0, 1, 1, 10, MET, { noHL: true }); P.box(10, 4, 0, 1, 1, 10, MET, { noHL: true });
    P.box(0, 0, 10, 14, 6, 1, R.blue, { paint: function (f, u, v) { return f === 'top' && u > 1 && u < 12 && (u + v) % 4 === 0 ? C.blue3 : null; } });
    P.box(9, 1, 11, 4, 3, 2, WHITE); P.dot(10, 2, 14, C.red2);
    return P.sprite();
  }
  function mat2Spr() { // 운동 매트와 덤벨
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 22, 10, 1, TEAL, { paint: function (f, u, v) { return f === 'top' && (u === 0 || v === 0 || u === 21 || v === 9) ? TL.t0 : null; } });
    P.box(3, 2, 1, 2, 5, 2, R.dark); P.box(5, 4, 1, 4, 1, 1, MET, { noHL: true }); P.box(9, 2, 1, 2, 5, 2, R.dark);
    return P.sprite();
  }
  function backpackSpr2(col) { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 3, 6, col, { paint: function (f, u, v) { return f === 'left' && v === 2 && u > 0 && u < 4 ? C.amb2 : null; } }); P.box(1, -1, 1, 3, 1, 3, col); return P.sprite(); }
  function blocksSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 3, 3, 3, R.red); P.box(4, 1, 0, 3, 3, 3, R.blue); P.box(1, 1, 3, 3, 3, 3, R.amber); return P.sprite(); }
  function toyCarSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 7, 3, 2, R.amber); P.box(2, 0, 2, 3, 3, 2, R.amber, { paint: function (f) { return f !== 'top' ? C.blue3 : null; } }); P.dot(1, 3, 0, C.night0); P.dot(5, 3, 0, C.night0); return P.sprite(); }
  function bearSpr() { return ISO.grid(['.kk.kk.', 'kwwkwwk', 'kwkwkwk', '.kwwwk.', 'kwwwwwk', 'kwwwwwk', '.kk.kk.'], { k: C.wood1, w: C.wood3 }, 3, 6); }
  function dinTable() { // 식탁
    var P = new ISO.Painter(90);
    [[1, 1], [19, 1], [1, 11], [19, 11]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 11, R.dark, { noHL: true }); });
    P.box(0, 0, 11, 22, 14, 2, R.wood, { paint: function (f, u, v) { return f === 'top' && u > 8 && u < 14 && v > 4 && v < 10 ? C.cream : null; } });
    P.box(9, 5, 13, 4, 4, 2, R.green); // 과일 접시
    return P.sprite();
  }
  function dinChair(back) { var P = new ISO.Painter(50); P.box(0, 0, 0, 6, 6, 5, R.wood, { paint: function (f, u, v) { return f === 'top' && (u === 0 || v === 0 || u === 5 || v === 5) ? C.wood2 : null; } }); if (back) P.box(0, 6, 5, 6, 1, 7, R.wood); return P.sprite(); }
  function rugFn(c1, c2) { return function (u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return c2; if (u === 2 || v === 2 || u === W - 3 || v === H - 3) return c1; return ((u + v) % 4 === 0) ? c1 : c2; }; }


  /* =====================================================================
     지구대·수사팀·기동대·지구대장실 물건
     ===================================================================== */
  /* 접수대: X 방향으로 길고, 앞(+Y)은 크림색 판에 파란 띠. 위에 낮은 유리 칸막이(기둥·윗살·빛 몇 점만, 비쳐 보인다) */
  function counterSpr(len, glassFrom) {
    var P = new ISO.Painter(PS(len, 8, 24));
    P.box(0, 0, 0, len, 7, 11, { hl: C.white, top: C.wood3, left: C.cream, right: C.sand3, line: C.wood0 }, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 6 || v === 7) return C.blue1; if (v === 8) return C.white; if (v === 0) return C.slate3; if (u % 13 === 0) return C.sand3; }
      if (f === 'right' && (v === 6 || v === 7)) return C.blue0;
      return null;
    } });
    P.box(-1, -1, 11, len + 2, 9, 1, R.wood);
    var g0 = glassFrom || 0;
    for (var x = g0; x <= len - 1; x += 12) P.box(x, 2, 12, 1, 1, 8, MET, { noHL: true });
    P.box(g0, 2, 20, len - g0, 1, 1, MET, { noHL: true });
    for (var i = g0 + 2; i < len - 2; i += 5) { P.dot(i, 2, 18, C.blue3); P.dot(i + 1, 2, 17, C.blue3); P.dot(i + 2, 2, 16, C.white); }
    P.box(g0 + 16, 2, 12, 6, 1, 2, MET, { noHL: true }); // 서류 넣는 틈
    return P.sprite();
  }
  function callMonSpr(n, fr) { var P = new ISO.Painter(60); monitorOn(P, 0, 0, 0, 14, 10, 'Y', scrCalls(n, fr)); return P.sprite(); }
  /* 민원인 의자 줄: 파란 플라스틱 의자 n개가 한 다리에(등받이는 +Y 쪽) */
  function seatRowSpr(n) {
    var P = new ISO.Painter(PS(n * 8, 8, 20)), L = n * 8 - 1;
    P.box(1, 2, 0, 2, 2, 4, R.dark); P.box(L - 3, 2, 0, 2, 2, 4, R.dark);
    P.box(0, 2, 4, L, 2, 1, R.dark);
    for (var i = 0; i < n; i++) {
      P.box(i * 8, 0, 5, 7, 6, 2, R.blue, { paint: function (f, u, v) { return f === 'top' && (u + v) % 4 === 0 ? C.blue3 : null; } });
      P.box(i * 8, 6, 5, 7, 1, 9, R.blue, { paint: function (f, u, v) { return f === 'left' && v === 7 ? C.blue3 : null; } });
    }
    return P.sprite();
  }
  /* 보호조치 의자와 담요 */
  function careSpr() {
    var P = new ISO.Painter(60);
    [[1, 1], [7, 1], [1, 7], [7, 7]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 5, R.dark, { noHL: true }); });
    P.box(-1, 0, 5, 2, 9, 11, R.blue);
    P.box(0, 0, 5, 9, 9, 2, R.blue);
    P.box(1, 1, 7, 7, 8, 3, R.amber, { paint: function (f, u, v) { if (f === 'top') return (u + v) % 4 < 2 ? C.amb3 : null; if (f === 'left' && v === 1) return C.red2; return null; } });
    P.box(1, 8, 1, 7, 1, 7, R.amber, { paint: function (f, u, v) { return f === 'left' && v % 3 === 1 ? C.red2 : null; } });
    P.box(11, 4, 0, 3, 3, 4, WHITE, { paint: function (f, u, v) { return f === 'top' ? C.blue2 : null; } });
    return P.sprite();
  }
  /* 무전기 충전 선반(왼쪽 벽에 붙는다, 앞면 +X): 두 칸에 무전기 줄, 칸마다 초록 불 */
  function radioRackSpr(n) {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 2, 16, 22, R.slate);
    P.box(0, 0, 0, 8, 1, 22, R.slate); P.box(0, 15, 0, 8, 1, 22, R.slate);
    [0, 8, 16].forEach(function (z) { P.box(0, 0, z, 8, 16, 1, R.slate, { paint: function (f, u, v) { return f === 'right' && z > 0 ? C.slate5 : null; } }); });
    var k = 0;
    [1, 9].forEach(function (z) {
      for (var y = 2; y < 14; y += 4) {
        if (k++ >= n) continue;
        P.box(3, y, z, 3, 3, 6, TEAL, { paint: function (f, u, v) { if (f === 'right' && v === 4 && u === 1) return C.mint; if (f === 'right' && v === 2) return C.slate3; return null; } });
        P.box(4, y + 1, z + 6, 1, 1, 2, R.dark, { noHL: true });
      }
    });
    return P.sprite();
  }
  /* 후배 이름표가 붙은 서류함 */
  function juniorCabSpr() {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 9, 8, 15, CABR, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 5 || v === 10) return C.slate2; if (v === 12 && u > 1 && u < 7) return u < 3 ? C.amb2 : C.white; if ((v === 3 || v === 8) && u > 3 && u < 6) return C.slate2; }
      return null;
    } });
    P.box(1, 1, 15, 6, 5, 3, R.amber, { paint: function (f, u, v) { return f === 'left' && v === 1 ? C.white : null; } });
    return P.sprite();
  }
  /* 사건 기록 묶음 더미: n권(0~10), 맨 위에 빨간 끈 */
  function caseStackSpr(n) {
    var P = new ISO.Painter(60), cols = [R.sand, R.amber, R.cream];
    if (n <= 0) { P.box(0, 0, 0, 8, 10, 1, R.dark); return P.sprite(); }
    for (var i = 0; i < n; i++) {
      var dx = (i % 3 === 1) ? 1 : 0, dy = (i % 4 === 2) ? 1 : 0;
      P.box(dx, dy, i * 2, 8, 10, 2, cols[i % 3], { paint: function (f, u, v) { if (f !== 'top' && v === 1 && u > 0) return C.white; return null; } });
    }
    P.box(3, 0, n * 2, 2, 10, 1, R.red, { noHL: true });
    return P.sprite();
  }
  function monBackSpr() { var P = new ISO.Painter(40); P.box(3, 0, 0, 3, 2, 1, R.dark); P.box(4, 0, 1, 1, 1, 2, R.dark, { noHL: true }); P.box(0, 0, 3, 9, 1, 7, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 5 && u === 7 ? C.mint : null; } }); return P.sprite(); }
  function cabsYSpr(len, h) { // 왼쪽 벽에 붙는 서류 보관함(앞면 +X)
    var P = new ISO.Painter(PS(8, len, h + 10));
    P.box(0, 0, 0, 8, len, h, CABR, { paint: function (f, u, v) {
      if (f === 'right') { if (u % 11 === 0 || v === 0) return C.slate2; var t = Math.floor(h / 4); if (v % t === 0) return C.slate2; if (u % 11 > 3 && u % 11 < 8 && v % t === (t >> 1)) return C.slate5; if (u % 11 === 2 && v % t === t - 2) return C.white; }
      if (f === 'top') return u % 11 === 0 ? C.slate3 : null;
      return null;
    } });
    return P.sprite();
  }
  function lockerYSpr(len) { // 기동대 사물함(왼쪽 벽, 앞면 +X)
    var P = new ISO.Painter(PS(8, len, 44));
    P.box(0, 0, 0, 8, len, 32, { hl: C.white, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 }, { paint: function (f, u, v) {
      if (f === 'right') { if (u % 9 === 0 || v === 0 || v === 31) return C.night1; if (u % 9 > 2 && u % 9 < 7 && v > 24 && v < 29 && v % 2 === 0) return C.night1; if (u % 9 === 7 && v > 13 && v < 18) return C.slate5; if (u % 9 > 2 && u % 9 < 7 && v === 21) return C.white; }
      return null;
    } });
    return P.sprite();
  }
  function longBenchSpr(len) { // 등받이 없는 긴 의자
    var P = new ISO.Painter(PS(len, 8, 14));
    [2, len - 4].forEach(function (x) { P.box(x, 1, 0, 2, 4, 5, R.dark); });
    P.box(0, 0, 5, len, 6, 2, R.wood, { paint: function (f, u, v) { return f === 'top' && u % 10 === 0 ? C.wood2 : null; } });
    return P.sprite();
  }
  /* 보호 장비 선반(뒤 벽): 위 칸 헬멧, 가운데 칸 접은 조끼, 앞에 세운 방패(투명 판을 단순한 덩어리로). 무기는 없다 */
  function gearShelfSpr(len) {
    var P = new ISO.Painter(PS(len, 12, 40));
    P.box(0, 0, 0, len, 2, 30, R.slate);
    [0, 12, 24].forEach(function (z) { P.box(0, 0, z, len, 9, 1, R.slate); });
    for (var x = 0; x <= len - 2; x += Math.floor((len - 2) / 3)) P.box(x, 0, 0, 2, 9, 30, R.slate);
    for (var hx = 3; hx < len - 6; hx += 9) {
      P.box(hx, 2, 25, 7, 6, 3, NAVY);
      P.box(hx + 1, 3, 28, 5, 4, 2, NAVY, { paint: function (f) { return f === 'top' ? C.night3 : null; } });
      P.box(hx, 7, 25, 7, 1, 2, { hl: C.white, top: C.blue3, left: C.blue3, right: C.blue2, line: C.slate3 });
    }
    for (var vx = 3; vx < len - 8; vx += 10) P.box(vx, 2, 13, 8, 6, 3, { hl: C.white, top: C.leaf3, left: C.leaf2, right: C.leaf1, line: C.night0 }, { paint: function (f, u, v) { return (f === 'top' && u % 4 === 1) || (f === 'left' && v === 1) ? C.white : null; } });
    var SH = { hl: C.white, top: C.slate6, left: C.slate5, right: C.slate4, line: C.slate2 };
    for (var sx = 2; sx < len - 8; sx += 11) P.box(sx, 10, 0, 9, 1, 20, SH, { paint: function (f, u, v) { if (f === 'left') { if (v === 15 || v === 16) return C.blue2; if (u > 2 && u < 6 && v > 10 && v < 14) return C.slate3; if (u === 0 || u === 8 || v === 19) return C.slate3; } return null; } });
    return P.sprite();
  }
  function lunchSpr() { // 도시락 상자: 작은 탁자 위 종이 상자와 도시락 더미
    var P = new ISO.Painter(80);
    [[0, 0], [16, 0], [0, 8], [16, 8]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 9, R.dark, { noHL: true }); });
    P.box(0, 0, 9, 18, 10, 2, R.wood);
    P.box(1, 1, 11, 9, 8, 6, BOX, { paint: function (f, u, v) { if (f === 'top' && u === 4) return C.amb2; if (f === 'left' && v === 3 && u > 1 && u < 7) return C.red2; return null; } });
    for (var i = 0; i < 4; i++) P.box(11, 1 + (i % 2) * 4, 11 + Math.floor(i / 2) * 2, 6, 4, 2, WHITE, { paint: function (f, u, v) { return f === 'top' ? (i % 2 ? C.red2 : C.blue2) : (v === 1 ? C.slate5 : null); } });
    return P.sprite();
  }
  function cushionSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 2, 6, R.amber, { paint: function (f, u, v) { return f === 'left' && (v === 2 || v === 3) && u > 0 && u < 5 ? C.amb3 : null; } }); return P.sprite(); }
  function radioLightSpr(n, fr) { // 책상 위 무전기: 남은 신고 수만큼 불(맨 위는 깜박임)
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 5, 3, 10, TEAL, { paint: function (f, u, v) {
      if (f === 'left' && (u === 1 || u === 2) && v > 1 && v < 2 + n) { var top = v === 1 + n; return top && fr % 2 ? C.amb3 : C.red2; }
      if (f === 'left' && u === 3 && v === 8) return C.mint;
      return null;
    } });
    P.box(1, 1, 10, 1, 1, 4, R.dark, { noHL: true });
    return P.sprite();
  }
  /* 옷걸이에 걸린 근무복과 모자 */
  function coatRackSpr() {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 7, 7, 1, R.dark);
    P.box(3, 3, 1, 1, 1, 32, R.dark, { noHL: true });
    P.box(0, 2, 31, 7, 3, 1, R.dark, { noHL: true });
    P.box(0, 2, 14, 7, 3, 16, NAVY, { paint: function (f, u, v) { if (f === 'left' && v > 12 && u > 2 && u < 5) return C.white; if (f === 'left' && v === 10 && u === 2) return C.slate5; if (f === 'left' && (v === 4) && u > 0 && u < 7) return C.night0; return null; } });
    P.box(1, 2, 32, 5, 4, 2, NAVY, { paint: function (f, u, v) { return f === 'left' && v === 0 ? C.night0 : (f === 'left' && u === 2 && v === 1 ? C.amb2 : null); } });
    return P.sprite();
  }
  function examBooksSpr(n) { // 승진 시험 책 더미
    var P = new ISO.Painter(40), cols = [R.red, R.blue, R.amber, R.green, R.plum];
    for (var i = 0; i < n; i++) P.box(i % 2, 0, i * 2, 7, 5, 2, cols[i % cols.length], { paint: function (f, u, v) { return f === 'left' && v === 1 && u > 0 && u < 6 ? C.white : null; } });
    return P.sprite();
  }
  function cribSpr() { // 아기 침대: 흰 살, 분홍 매트, 모빌
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 14, 20, 4, WHITE);
    P.box(1, 1, 4, 12, 18, 2, R.red, { paint: function (f) { return f === 'top' ? C.pink : null; } });
    [[0, 0], [13, 0], [0, 19], [13, 19]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 14, WHITE, { noHL: true }); });
    P.box(0, 19, 6, 14, 1, 8, WHITE, { paint: function (f, u, v) { return f === 'left' && u % 3 !== 0 && v < 7 ? null : null; } });
    P.box(13, 0, 6, 1, 20, 8, WHITE, { paint: function (f, u, v) { return f === 'right' && u % 3 !== 0 && v < 7 ? C.pink : null; } });
    P.box(0, 19, 13, 14, 1, 1, WHITE);
    P.box(6, 8, 18, 1, 1, 6, R.dark, { noHL: true });
    P.box(4, 7, 16, 2, 2, 2, R.amber); P.box(8, 9, 16, 2, 2, 2, R.blue);
    return P.sprite();
  }
  /* =====================================================================
     반도체 일터 물건
     ===================================================================== */
  var FOUPR = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };
  function foupBox(P, x, y, z, w, d, h, face) { // 웨이퍼 용기(FOUP): 흰 상자, 파란 창 띠, 윗면 손잡이
    P.box(x, y, z, w, d, h, FOUPR, { paint: function (f, u, v) {
      if (f === face && v > 1 && v < h - 2 && u > 0 && u < (face === 'left' ? w : d) - 1) return v === 2 || v === 3 ? C.blue3 : null;
      if (f === 'top' && u > 1 && u < w - 2 && v === d >> 1) return C.blue2;
      return null;
    } });
  }
  /* 설비(베이): 흰 몸통, 점검창, 로드포트 위 웨이퍼 용기, 앞 작은 모니터. k 0~2 는 윗부분이 다르다. 앞면 = +Y */
  function toolSpr(k) {
    var W = 24, D = 16, P = new ISO.Painter(PS(W, D + 4, 46));
    P.box(0, 0, 0, W, D, 3, R.dark);
    P.box(0, 0, 3, W, D, 19, TOOLW, { paint: function (f, u, v) {
      if (f === 'left') {
        if (u === 0 || u === W - 1) return C.slate4;
        if (u > 11 && u < 22 && v > 12 && v < 18) return C.night1;
        if (u > 11 && u < 22 && v === 12) return C.slate3;
        if (u > 2 && u < 9 && v > 5 && v < 9) return C.slate3;
        if (v === 10) return C.slate4;
        if (v === 0) return C.slate3;
      }
      if (f === 'right' && v > 5 && v < 17 && u % 4 === 1) return C.slate4;
      if (f === 'top' && (u === 0 || v === 0)) return C.slate5;
      return null;
    } });
    if (k === 0) P.box(5, 2, 22, 14, 11, 6, TOOLW, { paint: function (f, u, v) { return f === 'left' && v > 1 && v < 5 && u % 3 === 1 ? C.slate4 : null; } });
    else if (k === 1) { P.box(3, 2, 22, 8, 10, 5, TOOLW); P.box(13, 2, 22, 8, 10, 8, TOOLG, { paint: function (f, u, v) { return f === 'top' && (u + v) % 3 === 0 ? C.slate3 : null; } }); }
    else { P.box(2, 1, 22, 20, 13, 4, TOOLG, { paint: function (f, u, v) { return f === 'top' && u % 4 === 0 ? C.slate3 : null; } }); P.box(8, 4, 26, 8, 6, 3, TOOLW); }
    P.box(2, D, 9, 8, 4, 1, STEEL);
    foupBox(P, 3, D, 10, 6, 3, 6, 'left');
    P.box(13, D, 9, 9, 2, 8, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 8 && v > 0 && v < 7 ? toolScrFn(u - 1, v - 1, 7, 6) : null; } });
    return P.sprite();
  }
  /* 신호등 모양 경광 램프. s: 'off'(전부 꺼짐) 'g' 초록 'y' 노랑 'r' 빨강. fr 깜박임 */
  var LAMPR = {
    g1: { hl: C.white, top: C.mint, left: C.leaf3, right: C.leaf2, line: C.night0 }, g0: { hl: C.leaf1, top: C.leaf1, left: C.leaf0, right: C.leaf0, line: C.night0 },
    y1: { hl: C.white, top: C.amb3, left: C.amb2, right: C.amb1, line: C.night0 }, y0: { hl: C.amb0, top: C.amb0, left: C.wood0, right: C.wood0, line: C.night0 },
    r1: { hl: C.pink, top: C.red2, left: C.red2, right: C.red1, line: C.night0 }, r0: { hl: C.red0, top: C.red0, left: C.night1, right: C.night0, line: C.night0 }
  };
  function beaconSpr(s, fr) {
    var P = new ISO.Painter(40);
    P.box(1, 1, 0, 1, 1, 3, R.dark, { noHL: true });
    P.box(0, 0, 3, 3, 3, 3, LAMPR[s === 'g' ? 'g1' : 'g0']);
    P.box(0, 0, 6, 3, 3, 3, LAMPR[s === 'y' ? 'y1' : 'y0']);
    P.box(0, 0, 9, 3, 3, 3, LAMPR[s === 'r' && fr % 2 === 0 ? 'r1' : 'r0']);
    return P.sprite();
  }
  /* 웨이퍼 용기 선반(왼쪽 벽, 앞면 +X): 세 칸에 용기 줄 */
  function foupRackY(len) {
    var P = new ISO.Painter(PS(8, len, 40));
    [0, len - 1].forEach(function (y) { P.box(0, y, 0, 8, 1, 32, STEEL, { noHL: true }); });
    [0, 11, 22, 32].forEach(function (z) { P.box(0, 0, z, 8, len, 1, STEEL); });
    for (var t = 0; t < 3; t++) for (var i = 2; i < len - 6; i += 7) foupBox(P, 1, i, t * 11 + 1, 6, 5, 8, 'right');
    return P.sprite();
  }
  /* 방진복 사물함(뒷벽 따라 X 방향): 열린 칸에 흰 방진복 */
  function gownLocker(len) {
    var P = new ISO.Painter(PS(len, 8, 44)), n = Math.floor(len / 9);
    P.box(0, 0, 0, len, 8, 36, { hl: C.white, top: C.slate4, left: C.slate5, right: C.slate4, line: C.slate2 }, { paint: function (f, u, v) {
      if (f === 'top') return u % 9 === 0 ? C.slate3 : null;
      if (f !== 'left') return null;
      var cu = u % 9, di = Math.floor(u / 9);
      if (cu === 0 || v === 0 || v === 35) return C.slate3;
      if (di < n && di % 3 === 1 && cu > 0 && cu < 8 && v > 2 && v < 33) {
        if (cu > 1 && cu < 7 && v > 4 && v < 30) return v > 24 ? C.slate4 : (cu === 4 ? C.slate5 : C.white);
        return C.night1;
      }
      if (cu > 2 && cu < 7 && v > 26 && v < 32 && v % 2 === 0) return C.slate3;
      if (cu === 7 && v > 14 && v < 19) return C.amb2;
      return null;
    } });
    return P.sprite();
  }
  /* 장비 뒤편(서비스 구역): 뒷면 덮개가 열려 속의 배관·밸브·배선이 보이는 큰 장비. 앞면(+Y)이 열린 뒷면 */
  function serviceToolSpr() {
    var W = 44, D = 24, H = 32, P = new ISO.Painter(PS(W + 4, D + 4, 70));
    P.box(0, 0, 0, W, D, 3, R.dark);
    P.box(0, 0, 3, W, D, H, TOOLW, { paint: function (f, u, v) {
      if (f === 'left') {
        if (u > 3 && u < W - 4 && v > 3 && v < H - 3) {
          var pu = (u - 5) % 7;
          if (pu === 0 && v > 4) return (u / 7 | 0) % 2 ? C.blue2 : C.slate4;
          if (pu === 1 && v > 4) return C.slate2;
          if (v === 20 && u % 7 < 3) return C.slate4;
          if (v === 12 && pu === 0) return C.red2;
          if (v === 24 && pu === 4) return C.amb2;
          if ((u * 3 + v) % 17 === 0) return C.leaf2;
          return C.night1;
        }
        if (u === 0 || u === W - 1 || v === 0 || v === H - 1) return C.slate3;
        return null;
      }
      if (f === 'right' && v === 12) return C.slate4;
      if (f === 'top' && u % 8 === 0) return C.slate4;
      return null;
    } });
    P.box(8, D + 1, 0, 14, 2, 18, TOOLW, { paint: function (f, u, v) { return f === 'left' && (u === 0 || v === 0 || u === 13 || (v === 9 && u > 2 && u < 11)) ? C.slate4 : null; } });
    P.box(4, 3, 3 + H, 18, 14, 8, TOOLG, { paint: function (f, u, v) { return f === 'top' && (u + v) % 4 === 0 ? C.slate3 : null; } });
    P.box(28, 5, 3 + H, 10, 10, 5, TOOLW);
    return P.sprite();
  }
  function smallToolSpr() { // 작은 둘째 장비(앞면 +Y)
    var W = 20, D = 14, P = new ISO.Painter(PS(W, D + 4, 40));
    P.box(0, 0, 0, W, D, 3, R.dark);
    P.box(0, 0, 3, W, D, 15, TOOLW, { paint: function (f, u, v) {
      if (f === 'left') { if (u === 0 || u === W - 1 || v === 0) return C.slate4; if (u > 3 && u < 16 && v > 6 && v < 13) return C.night1; if (v === 14) return C.slate4; }
      if (f === 'top' && u % 5 === 0) return C.slate5;
      return null;
    } });
    P.box(3, 2, 18, 9, 8, 4, TOOLG);
    P.box(14, D, 7, 5, 2, 7, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 4 && v > 0 && v < 6 ? toolScrFn(u - 1, v - 1, 3, 5) : null; } });
    return P.sprite();
  }
  /* 미룬 PM 꼬리표: 노란 종이 n장이 장비 앞 갈고리에 걸린다 */
  function tagsSpr(n) {
    var P = new ISO.Painter(70);
    for (var i = 0; i < n; i++) {
      var x = 2 + i * 6, z = (i % 2) ? 6 : 17;
      P.box(x + 1, 0, z + 5, 1, 1, 3, R.dark, { noHL: true });
      P.box(x, 0, z, 4, 1, 5, R.amber, { paint: function (f, u, v) { if (f !== 'left') return null; if (v === 4) return C.red2; if (v === 2 && u > 0 && u < 3) return C.amb1; return null; } });
    }
    return P.sprite();
  }
  function toolCartSpr() { // 공구 카트: 빨간 서랍 몸통, 위 판, 손잡이
    var P = new ISO.Painter(60);
    [[1, 1], [9, 1], [1, 6], [9, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 2, R.dark); });
    P.box(0, 0, 2, 12, 8, 11, R.red, { paint: function (f, u, v) {
      if (f === 'left') { if (v % 4 === 3) return C.red0; if (v % 4 === 1 && u > 3 && u < 8) return C.slate5; }
      return null;
    } });
    P.box(-1, -1, 13, 14, 10, 1, MET);
    P.box(1, 1, 14, 3, 3, 2, R.dark); P.box(6, 2, 14, 4, 2, 1, R.amber);
    P.box(11, 8, 13, 1, 1, 6, R.dark, { noHL: true }); P.box(0, 8, 13, 1, 1, 6, R.dark, { noHL: true });
    return P.sprite();
  }
  /* 부품 선반(왼쪽 벽, 앞면 +X): 골판지 상자·색 상자가 칸마다 */
  function partsShelfY(len, h) {
    var P = new ISO.Painter(PS(8, len, h + 10)), tiers = Math.floor(h / 10);
    P.box(0, 0, 0, 8, len, h, STEEL, { paint: function (f, u, v) {
      if (f === 'right') {
        var tier = Math.floor(v / 10), r = v % 10, ci = Math.floor(u / 9), cu = u % 9;
        if (v === h - 1 || r === 0) return C.slate3;
        if (cu === 0) return C.slate3;
        if (tier >= tiers) return null;
        if (hash(ci, tier + 3) < 0.82) {
          if (r < 8 && cu > 0 && cu < 8) { if (r === 4 && cu > 2 && cu < 6) return C.white; return [C.sand2, C.amb2, C.blue2, C.sand3, C.leaf2][Math.floor(hash(ci + 5, tier) * 5)]; }
        }
        return C.night1;
      }
      if (f === 'top') return u % 9 === 0 ? C.slate3 : null;
      return null;
    } });
    return P.sprite();
  }
  function evalRackSpr(n) { // 평가 로트 선반(앞면 +Y): 칸마다 용기 두 개, n개가 차 있다
    var P = new ISO.Painter(PS(20, 8, 34));
    [0, 19].forEach(function (x) { P.box(x, 0, 0, 1, 8, 30, STEEL, { noHL: true }); });
    [0, 10, 20, 29].forEach(function (z) { P.box(0, 0, z, 20, 8, 1, STEEL); });
    for (var i = 0; i < 6; i++) if (i < n) foupBox(P, 2 + (i % 2) * 9, 1, 1 + Math.floor(i / 2) * 10, 7, 6, 8, 'left');
    return P.sprite();
  }
  function consoleSpr() { // 해석 단말: 서서 쓰는 책상과 큰 화면 둘(점 그래프)
    var P = new ISO.Painter(110);
    P.box(1, 1, 0, 2, 2, 12, MET, { noHL: true }); P.box(17, 1, 0, 2, 2, 12, MET, { noHL: true });
    P.box(0, 0, 12, 20, 10, 2, WHITE);
    monitorOn(P, 1, 3, 14, 9, 8, 'Y', function (u, v, W, H) { return scatterFn(0)(u, v, W, H); });
    monitorOn(P, 10, 3, 14, 9, 8, 'Y', trendFn(2));
    P.box(7, 7, 14, 7, 2, 1, R.slate);
    return P.sprite();
  }
  function chestSpr() { // 서비스 공구 상자: 바퀴 달린 빨간 서랍장, 위에 열린 공구
    var P = new ISO.Painter(PS(30, 12, 40));
    [[1, 1], [24, 1], [1, 7], [24, 7]].forEach(function (l) { P.box(l[0], l[1], 0, 3, 3, 2, R.dark); });
    P.box(0, 0, 2, 28, 10, 20, R.red, { paint: function (f, u, v) {
      if (f === 'left') { if (v % 5 === 4) return C.red0; if (v % 5 === 2 && u % 14 > 4 && u % 14 < 9) return C.slate5; if (u === 0 || u === 27) return C.red1; }
      if (f === 'right' && v % 5 === 4) return C.red0;
      return null;
    } });
    P.box(-1, -1, 22, 30, 12, 2, R.dark);
    P.box(3, 2, 24, 10, 6, 2, STEEL); P.box(16, 3, 24, 8, 4, 3, R.amber); P.box(4, 3, 26, 6, 2, 1, MET);
    return P.sprite();
  }
  function hardCaseSpr() { // 검은 하드 케이스 둘(고객사에 들고 가는 측정 장비)
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 14, 8, 8, R.dark, { paint: function (f, u, v) { if (f === 'left') { if (v === 4) return C.slate2; if ((u === 3 || u === 10) && v > 2 && v < 6) return C.slate5; } return null; } });
    P.box(2, 1, 8, 10, 6, 6, R.dark, { paint: function (f, u, v) { if (f === 'left' && (u === 2 || u === 7) && v > 1 && v < 4) return C.amb2; return null; } });
    return P.sprite();
  }
  function confTableSpr() { // 긴 회의 탁자: 탁자 위에 서류, 머그, 노트북
    var P = new ISO.Painter(140);
    [[2, 2], [44, 2], [2, 14], [44, 14]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 11, R.dark, { noHL: true }); });
    P.box(0, 0, 11, 48, 18, 2, R.wood, { paint: function (f, u, v) { return f === 'top' && (u === 0 || v === 0 || u === 47 || v === 17) ? C.wood2 : null; } });
    P.box(6, 4, 13, 5, 4, 1, PAPER); P.box(15, 10, 13, 5, 4, 1, PAPER); P.box(32, 3, 13, 5, 4, 1, PAPER);
    P.box(24, 8, 13, 3, 3, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.red2 : null; } });
    P.box(38, 9, 13, 6, 5, 1, R.slate); P.box(38, 9, 14, 6, 1, 4, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 5 && v > 0 && v < 3 ? C.blue2 : null; } });
    return P.sprite();
  }
  function laptopSpr(open) { // 노트북(화면이 +Y 쪽을 본다)
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 7, 5, 1, R.slate, { paint: function (f, u, v) { return f === 'top' && (u + v) % 2 && v > 1 ? C.slate4 : null; } });
    P.box(0, 0, 1, 7, 1, 5, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 6 && v > 0 && v < 4 ? (open ? trendFn(1)(u - 1, v - 1, 5, 3) : C.night1) : null; } });
    return P.sprite();
  }
  function phoneGlowSpr(fr) { // 책상 위 휴대폰: 대기 호출이 오면 깜박
    var P = new ISO.Painter(30);
    P.box(0, 0, 0, 3, 5, 1, R.dark, { paint: function (f, u, v) { return f === 'top' ? (fr % 2 ? C.mint : C.leaf3) : null; } });
    return P.sprite();
  }
  function badgeSpr() { // 출입증: 목걸이 줄과 카드
    var P = new ISO.Painter(30);
    P.box(0, 0, 0, 5, 7, 1, WHITE, { paint: function (f, u, v) { if (f !== 'top') return null; if (v === 0) return C.blue1; if (u === 1 && v > 1 && v < 4) return C.skin2; return v === 5 && u > 0 && u < 4 ? C.slate4 : null; } });
    P.box(1, 7, 0, 1, 4, 1, R.blue, { noHL: true });
    return P.sprite();
  }
  function sneakerSpr() { // 편한 운동화 한 켤레
    var P = new ISO.Painter(40);
    [0, 4].forEach(function (y) {
      P.box(0, y, 0, 7, 3, 2, WHITE);
      P.box(0, y, 2, 4, 3, 3, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 1 ? C.blue2 : null; } });
      P.box(4, y, 2, 3, 3, 1, R.blue);
    });
    return P.sprite();
  }
  function bedFold() { // 접이식 침대: 금속 틀, 얇은 매트리스, 돌돌 만 베개
    var P = new ISO.Painter(110);
    [[0, 0], [20, 0], [0, 34], [20, 34]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 7, MET, { noHL: true }); });
    P.box(0, 0, 5, 22, 36, 2, MET);
    P.box(1, 1, 7, 20, 34, 3, WHITE, { paint: function (f, u, v) { return f === 'top' && v % 6 === 0 ? C.slate5 : null; } });
    P.box(1, 12, 10, 20, 23, 2, R.blue, { paint: function (f, u, v) { return f === 'top' ? ((u + v) % 6 < 2 ? C.blue3 : v === 0 ? C.blue3 : null) : null; } });
    P.box(3, 2, 10, 15, 6, 3, WHITE);
    P.box(-1, -1, 0, 24, 2, 12, MET);
    return P.sprite();
  }
  function lanyardRackSpr() { // 출입증 목걸이 걸이: 기둥에 작업 점퍼와 목걸이 출입증
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 7, 7, 1, R.dark);
    P.box(3, 3, 1, 1, 1, 32, R.dark, { noHL: true });
    P.box(0, 2, 31, 7, 3, 1, R.dark, { noHL: true });
    P.box(0, 2, 14, 7, 3, 16, R.blue, { paint: function (f, u, v) { if (f === 'left' && v > 12 && u > 2 && u < 5) return C.white; if (f === 'left' && v === 4 && u > 0 && u < 7) return C.blue1; return null; } });
    P.box(0, 5, 20, 2, 1, 10, R.blue, { noHL: true });
    P.box(5, 1, 17, 3, 1, 5, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 4 ? C.blue1 : (f === 'left' && v === 2 && u === 1 ? C.amb2 : null); } });
    P.box(6, 2, 22, 1, 1, 9, R.blue, { noHL: true });
    return P.sprite();
  }
  function bigBagSpr() { // 출장 가방: 큰 바퀴 가방, 꼬리표
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 18, 9, 13, R.dark, { paint: function (f, u, v) { if (f === 'left') { if (v === 6) return C.slate2; if (u > 3 && u < 8 && v > 8 && v < 12) return C.amb2; if (u === 14 && v > 2 && v < 5) return C.slate4; } return null; } });
    P.box(7, 3, 13, 4, 1, 4, R.dark, { noHL: true });
    P.box(2, 9, 0, 3, 1, 2, R.dark); P.box(13, 9, 0, 3, 1, 2, R.dark);
    return P.sprite();
  }
  function meetChair(dir) { return chairO(dir, { hl: C.slate5, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 }); }
  function lampPoleSpr() { return deskLampSpr(); }
  function bookCaseY(len, h) { // 왼쪽 벽 책장(앞면 +X)
    var P = new ISO.Painter(PS(8, len, h + 8)), cols = [C.blue1, C.night2, C.wood2, C.red1, C.slate3, C.leaf1, C.amb1];
    P.box(0, 0, 0, 8, len, h, R.darkwood, { paint: function (f, u, v) {
      if (f !== 'right') return null;
      if (u === 0 || u === len - 1 || v === 0) return C.wood0;
      var rh = Math.floor(h / 3), r = v % rh;
      if (r === 0) return C.wood1;
      if (r > 1 && r < rh - 1) { var bi = Math.floor(u / 2); return hash(bi + (Math.floor(v / rh)) * 7, len) < 0.16 ? C.wood0 : cols[Math.floor(hash(bi, Math.floor(v / rh) + len) * 7)]; }
      return null;
    } });
    return P.sprite();
  }
  function railSpr() { // 천장 레일(운반 장치가 달려 다니는 길)
    var P = new ISO.Painter(PS(100, 4, 8));
    P.box(0, 0, 0, 100, 2, 2, { hl: C.white, top: C.slate6, left: C.slate5, right: C.slate4, line: C.slate2 });
    [6, 36, 66, 94].forEach(function (x) { P.box(x, 0, 2, 2, 2, 3, MET, { noHL: true }); });
    return P.sprite();
  }

  /* ---------- 산 물건(DECO): 일터 책상·일터 바닥·사는 곳 ---------- */
  var DECO = {};
  ['plant', 'mug', 'kettle', 'lamp', 'fan', 'cushion'].forEach(function (k) { DECO[k] = { slot: 'desk' }; });
  ['heater', 'coffee'].forEach(function (k) { DECO[k] = { slot: 'work' }; });
  ['shoes', 'bike', 'mat', 'frame', 'shelf', 'blind', 'bag'].forEach(function (k) { DECO[k] = { slot: 'home' }; });

  /* ---------- 방마다 자리·통로(rows, cc)·책상 ---------- */
  var LY = {
    bay: { d: { ax: 68, ay: 56, L: 26, tone: 1 }, rows: [50, 84], cc: 64, tool: [28, 46, 'back0', true], tool2: [58, 46, 'back0', true], rack: [11, 30, 'back0', false], board: [73, 14, 'back0', true], meet: [22, 70, 'front0', false], door: [11, 54, 'back0', false], ev: [48, 70] },
    eqroom: { d: { ax: 54, ay: 50, L: 34, tone: 3 }, rows: [44, 84], cc: 46, tool: [22, 42, 'back0', true], tool2: [90, 26, 'back0', true], rack: [11, 56, 'back0', false], board: [65, 20, 'back0', true], meet: [88, 66, 'front0', true], door: [98, 82, 'back0', false], ev: [78, 34] },
    office: { d: { ax: 50, ay: 44, L: 26, tone: 1 }, rows: [40, 84], cc: 44, tool: [92, 24, 'back0', true], tool2: [82, 24, 'back0', true], rack: [92, 58, 'back0', true], board: [42, 8, 'back0', true], meet: [96, 40, 'front0', true], door: [98, 82, 'back0', false], ev: [86, 68] },
    vendor: { d: { ax: 62, ay: 42, L: 26, tone: 3 }, rows: [30, 84], cc: 52, tool: [20, 24, 'back0', true], tool2: [52, 24, 'back0', true], rack: [34, 24, 'back0', true], board: [11, 44, 'back0', false], meet: [90, 70, 'front0', true], door: [98, 82, 'back0', false], ev: [40, 58] },
    lead: { d: { ax: 66, ay: 52, L: 26, tone: 2 }, rows: [20, 84], cc: 14, tool: [10, 32, 'back0', false], tool2: [48, 18, 'back0', true], rack: [88, 14, 'back0', true], board: [10, 62, 'back0', false], meet: [18, 36, 'front0', true], door: [98, 82, 'back0', false], ev: [90, 40] }
  };
  function seatOf(d) { return { X: d.ax + 12, Y: d.ay + 17, Z: 5, pose: 'sit', flip: true }; }
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 98, Y: RD - 6 }, cout: { X: 98, Y: WALK_A } };
  var CAR1 = { X: 117, Y: 75 }, CAR2 = { X: 117, Y: 55 };
  var SP = {
    desk: Object.assign({}, seatOf(LY.bay.d)),
    tool: { X: 28, Y: 46, pose: 'back0', flip: true },
    tool2: { X: 58, Y: 46, pose: 'back0', flip: true },
    rack: { X: 11, Y: 30, pose: 'back0', flip: false },
    board: { X: 73, Y: 14, pose: 'back0', flip: true },
    meet: { X: 22, Y: 70, pose: 'front0', flip: false },
    door: { X: 98, Y: RD - 6, pose: 'back0', flip: false },
    car: { X: STOPX, Y: 100, pose: 'front0', flip: false },
    cross_spot: { X: 124, Y: 104, pose: 'front0', flip: true },
    train_spot: { X: 176, Y: 12, pose: 'front0', flip: true },
    train_spot2: { X: 168, Y: 40, pose: 'front0', flip: false },
    home_phone: { X: 14, Y: HY + 44, Z: 7, pose: 'sitf', flip: false },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: 60, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 98, Y: RD - 6, pose: 'back0', flip: false },
    event_a: { X: 72, Y: 52, pose: 'front0', flip: false },
    event_b: { X: 58, Y: 52, pose: 'front0', flip: true },
    event_c: { X: 146, Y: 100, pose: 'front0', flip: true }
  };
  var SPK = ['tool', 'tool2', 'rack', 'board', 'meet', 'door'];
  function layout() { return LY[DEF._rk] || LY.bay; }
  function setSpots(st) {
    var rk = roomKind(st), L = LY[rk];
    DEF._rk = rk;
    Object.assign(SP.desk, seatOf(L.d));
    SPK.forEach(function (k) { var a = L[k]; SP[k].X = a[0]; SP[k].Y = a[1]; SP[k].pose = a[2]; SP[k].flip = a[3]; });
    SP.event_a.X = L.ev[0]; SP.event_a.Y = L.ev[1]; SP.event_b.X = L.ev[0] - 14; SP.event_b.Y = L.ev[1];
    if (rk === 'vendor') { SP.car.X = 142; SP.car.Y = 74; SP.car.flip = true; } else { SP.car.X = STOPX; SP.car.Y = 100; SP.car.flip = false; }
    if (homeKind(st) === 'fam') { SP.home_phone.X = 12; SP.home_phone.Y = HY + 24; } else { SP.home_phone.X = 14; SP.home_phone.Y = HY + 44; }
  }

  /* ---------- 물건 목록 ---------- */
  function atDesk(host) { var h = host && host.hero; return !!(h && !h.target && Math.abs(h.X - SP.desk.X) < 2 && Math.abs(h.Y - SP.desk.Y) < 2); }
  function pk(st, id) { return st.fresh !== id; }
  function scrOf(m, n, f) {
    if (m === 'doc') return scrDoc(0);
    if (m === 'sheet') return scrSheet;
    if (m === 'trend') return trendFn(f);
    if (m === 'scatter') return scatterFn(0);
    if (m === 'calls') return scrCalls(n, f);
    return scrOff;
  }
  /* 책상 한 벌: 책상, 의자, 모니터, 키보드. 반환 Q(id, dx, dy, z, spr, extra) 는 책상 위 작은 물건. scr(now, host) 는 모니터 그림 이름 */
  function deskSet(st, A, K, id, d, mon, scr, chairKind) {
    var ax = d.ax, ay = d.ay, L = d.L, top = 14, kb = K(ax, ay, 18), n = clampN(st.calls, 0, 6);
    A('d' + id, once('ddesk' + L + d.tone, function () { return devDesk(L, false, d.tone); }), ax, ay, 0, kb, { quiet: true });
    A('dc' + id, once('chairA' + chairKind, function () { return chairSpr2(chairKind, false); }), ax + 8, ay + 13, 0, K(ax + 8, ay + 13, 7), { quiet: true });
    A('dcB' + id, once('chairB' + chairKind, function () { return chairSpr2(chairKind, true); }), ax + 8, ay + 20, 0, K(ax + 8, ay + 20, 6), { quiet: true });
    var Q = function (qid, dx, dy, z, spr, extra) { return A(qid, spr, ax + dx, ay + dy, z === null ? top : z, kb + 0.1 + (dx + dy) * 0.01, extra); };
    if (mon) Q('m' + id, 4, 0, top, null, { quiet: true, sprite: function (now, host) { var m = scr(now, host), f = Math.floor(now / 450) % 2; return once('mon' + id + m + n + (m === 'calls' || m === 'trend' ? f : ''), function () { return monSpr(9, 7, scrOf(m, n, f)); }); } });
    Q('k' + id, 5, 7, top, once('kb0', function () { return kbSpr(false, 0); }), { quiet: true });
    return Q;
  }
  /* 둘레 사람 책상(앉는 사람 없이 모니터만 켜 둔다) */
  function plainDesk(st, A, K, id, d, kind) {
    return deskSet(st, A, K, id, d, true, function () { return kind; }, 1);
  }
  function heroDesk(st, A, K, rk) {
    var L = LY[rk], d = L.d, top = 14, job = jobOf(st), sg = stageOf(st), calls = clampN(st.calls, 0, 6), fr = function (now, ms) { return Math.floor(now / (ms || 450)) % 2; };
    var ck = sg >= 5 ? 'ergo' : (rk === 'lead' ? 0 : 1);
    var kind = job === 'eq' ? 'trend' : job === 'pe' ? 'scatter' : (rk === 'bay' ? 'sheet' : 'doc');
    var showCalls = calls > 0 && (rk === 'office' || rk === 'vendor' || rk === 'lead');
    var Q = deskSet(st, A, K, 'H', d, true, function (now, host) {
      if (!on(st, 'desk')) return 'off';
      if (showCalls) return 'calls';
      return atDesk(host) && Math.floor(now / 2400) % 3 === 0 ? 'doc' : kind;
    }, ck);
    if (rk === 'eqroom' || sg >= 4) Q('m2H', 15, 0, top, null, { quiet: true, sprite: function (now, host) { var m = on(st, 'desk') ? (job === 'eq' ? 'scatter' : 'trend') : 'off', f = fr(now); return once('mon2H' + m + f, function () { return monSpr(9, 7, scrOf(m, 0, f)); }); } });
    if (on(st, 'badge')) { Q('plate', 2, 8, top, once('plate', namePlate), { tap: CRITTERS.poke('page', 'star') }); Q('badgeD', d.L - 12, 9, top, once('badgeS', badgeSpr), { tap: CRITTERS.poke('page', 'star') }); }
    if (on(st, 'log')) Q('binder', 16, 1, top, once('binder3', function () { return binderSpr(3); }), { tap: CRITTERS.poke('page', 'doc') });
    if (on(st, 'tool') && (job === 'pe' || job === 'cs') && rk !== 'lead') Q('lapH', d.L - 9, 1, top, once('lapO', function () { return laptopSpr(true); }), { tap: CRITTERS.poke('tap', 'dots') });
    if (job === 'cs' && st.shift === 'oncall') Q('phoneH', d.L - 6, 8, top, null, { tap: CRITTERS.poke('tap', 'phone'), sprite: function (now) { var f = fr(now, 380); return once('phg' + f, function () { return phoneGlowSpr(f); }); } });
    if (sg >= 7) Q('frameD', d.L - 4, 4, top, once('pfr', photoFrameSpr), { quiet: true, tap: CRITTERS.poke('soft', 'heart') });
    if (on(st, 'trophy')) Q('trophyD', d.L - 3, 1, top, once('trophy', trophySpr), { tap: CRITTERS.poke('bell', 'star') });
    if (hasDeco(st, 'plant')) { var ps = Math.min(2, Math.floor(sg / 3)); Q('d_plant', 0, 7, top, once('plant' + ps, function () { return plantSpr(ps); }), { quiet: pk(st, 'plant'), tap: CRITTERS.poke('pop', 'leaf') }); }
    if (hasDeco(st, 'mug')) Q('d_mug', d.L - 3, 9, top, null, { quiet: pk(st, 'mug'), tap: CRITTERS.poke('soft', 'heart'), sprite: function (now) { var f = Math.floor(now / 400) % 2; return once('mugB' + f, function () { return mugBigSpr(f); }); } });
    if (hasDeco(st, 'kettle')) Q('d_kettle', d.L - 10, 8, top, once('kettle', kettleSpr), { quiet: pk(st, 'kettle'), tap: CRITTERS.poke('soft', 'heart') });
    if (hasDeco(st, 'lamp')) Q('d_lamp', 2, 1, top, null, { quiet: pk(st, 'lamp'), tap: CRITTERS.poke('tap', 'idea'), sprite: function () { return once('lampS', deskLampSpr); } });
    if (hasDeco(st, 'fan')) Q('d_fan', d.L - 14, 9, top, null, { quiet: pk(st, 'fan'), tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = Math.floor(now / 90) % 4; return once('fan' + f, function () { return fanSpr(f); }); } });
    if (hasDeco(st, 'cushion')) A('d_cushion', once('cushion', cushionSpr), d.ax + 9, d.ay + 20, 6, K(d.ax + 8, d.ay + 20, 6.5), { quiet: pk(st, 'cushion'), tap: CRITTERS.poke('soft', 'heart') });
  }
  /* 경광 램프 상태: n 대 가운데 노랑·빨강은 calls 에서, 나머지는 first 가 지나면 초록, 아니면 꺼짐 */
  function lampSeq(n, calls, first) {
    var reds = clampN(calls - n, 0, n), yel = clampN(Math.min(calls, n) - reds, 0, n), out = [];
    for (var i = 0; i < n; i++) out.push(i < reds ? 'r' : i < reds + yel ? 'y' : first ? 'g' : 'off');
    return out;
  }
  function beaconAt(st, A, K, id, X, Y, Z, state) {
    A(id, null, X, Y, Z, K(X, Y, Z + 8), { quiet: true, tap: CRITTERS.poke('bell', 'bang'), sprite: function (now) { var f = Math.floor(now / 520) % 2; return once('bc' + state + f, function () { return beaconSpr(state, f); }); } });
  }
  /* 일터마다 방의 짜임 */
  function bigRoom(rk, st, A, K) {
    var sg = stageOf(st), calls = clampN(st.calls, 0, 6), first = on(st, 'first'), job = jobOf(st);
    if (rk === 'bay') {
      A('rail', once('rail', railSpr), 4, 8, 44, K(4, 8, 60), { quiet: true });
      var ts = lampSeq(3, calls, first);
      [16, 46, 76].forEach(function (ax, i) {
        A('tool' + i, once('toolS' + i, function () { return toolSpr(i); }), ax, 22, 0, K(ax, 22, 18), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
        beaconAt(st, A, K, 'bcn' + i, ax + 20, 24, 28, ts[i]);
      });
      if (on(st, 'tool')) A('tagT', once('plate', namePlate), 21, 38, 4, K(21, 38, 9), { tap: CRITTERS.poke('page', 'star') });
      A('rackF', once('foupY36', function () { return foupRackY(36); }), 0, 4, 0, K(0, 4, 32), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      if (on(st, 'gown')) A('lockers', once('gownL', function () { return gownLocker(36); }), 10, 0, 0, K(10, 0, 36), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      var Qm = plainDesk(st, A, K, 'M', { ax: 34, ay: 56, L: 26, tone: 1 }, 'sheet');
      Qm('binderM', 15, 1, 14, once('binder2', function () { return binderSpr(2); }), { quiet: true });
      if (on(st, 'senior')) A('junior', once('junior', juniorCabSpr), 92, 66, 0, K(92, 66, 15), { tap: CRITTERS.poke('page', 'star') });
      if (on(st, 'books')) A('books', once('bkc14', function () { return bookCaseY(24, 26); }), 0, 62, 0, K(0, 62, 26), { tap: CRITTERS.poke('page', 'book') });
      return;
    }
    if (rk === 'eqroom') {
      var ts2 = lampSeq(2, calls, first);
      A('big', once('svcTool', serviceToolSpr), 4, 4, 0, K(4, 4, 34), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      beaconAt(st, A, K, 'bcnA', 42, 6, 38, ts2[0]);
      var pm = clampN(st.pmDebt, 0, 6);
      if (pm > 0) A('pmTags', once('tags' + pm, function () { return tagsSpr(pm); }), 6, 29, 3, K(6, 29, 24), { tap: CRITTERS.poke('page', 'bang') });
      if (on(st, 'tool')) A('tagT', once('plate', namePlate), 40, 28, 3, K(40, 28, 9), { tap: CRITTERS.poke('page', 'star') });
      A('small', once('smallTool', smallToolSpr), 80, 6, 0, K(80, 6, 22), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      beaconAt(st, A, K, 'bcnB', 96, 8, 22, ts2[1]);
      A('cart', once('toolCart', toolCartSpr), 40, 34, 0, K(40, 34, 14), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      A('parts', once('partsY32', function () { return partsShelfY(32, 30); }), 0, 40, 0, K(0, 40, 30), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      if (on(st, 'gown')) A('lockers', once('gownL', function () { return gownLocker(27); }), 58, 0, 0, K(58, 0, 36), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      if (on(st, 'senior')) A('junior', once('junior', juniorCabSpr), 94, 44, 0, K(94, 44, 15), { tap: CRITTERS.poke('page', 'star') });
      if (on(st, 'books')) A('books', once('bkc18', function () { return bookCase(18, 30); }), 86, 66, 0, K(86, 66, 30), { tap: CRITTERS.poke('page', 'book') });
      return;
    }
    if (rk === 'office') {
      plainDesk(st, A, K, 'A', { ax: 12, ay: 14, L: 26, tone: 1 }, 'scatter');
      plainDesk(st, A, K, 'B', { ax: 46, ay: 14, L: 26, tone: 1 }, 'scatter');
      plainDesk(st, A, K, 'C', { ax: 12, ay: 44, L: 26, tone: 1 }, 'trend');
      A('console', once('console', consoleSpr), 80, 6, 0, K(80, 6, 26), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      A('evalR', once('evalR' + clampN(st.evals, 0, 6), function () { return evalRackSpr(clampN(st.evals, 0, 6)); }), 82, 44, 0, K(82, 44, 30), { quiet: !st.fresh, tap: CRITTERS.poke('tap', 'dots') });
      A('water', once('water', waterSpr), 96, 62, 0, K(96, 62, 8), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('soft', 'sweat') });
      if (on(st, 'senior')) A('junior', once('junior', juniorCabSpr), 94, 28, 0, K(94, 28, 15), { tap: CRITTERS.poke('page', 'star') });
      if (on(st, 'books')) A('books', once('bkc18', function () { return bookCaseY(24, 28); }), 0, 62, 0, K(0, 62, 28), { tap: CRITTERS.poke('page', 'book') });
      return;
    }
    if (rk === 'vendor') {
      A('chest', once('chest', chestSpr), 6, 6, 0, K(6, 6, 24), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      A('boxes1', once('boxes3', function () { return boxesSpr(3); }), 46, 8, 0, K(46, 8, 14), { quiet: true, tap: CRITTERS.poke('pop', 'heart') });
      A('boxes2', once('boxes2', function () { return boxesSpr(2); }), 38, 10, 0, K(38, 10, 8), { quiet: true });
      A('cases', once('hardCase', hardCaseSpr), 14, 62, 0, K(14, 62, 14), { tap: CRITTERS.poke('tap', 'dots') });
      if (on(st, 'tool')) A('tagT', once('plate', namePlate), 18, 16, 20, K(18, 16, 22), { tap: CRITTERS.poke('page', 'star') });
      A('water', once('water', waterSpr), 96, 30, 0, K(96, 30, 8), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('soft', 'sweat') });
      if (st.shift === 'trip') A('tripBag', once('bigBag', bigBagSpr), 88, 74, 0, K(88, 74, 13), { tap: CRITTERS.poke('pop', 'bang'), shadow: [8, 2] });
      if (on(st, 'senior')) A('junior', once('junior', juniorCabSpr), 90, 56, 0, K(90, 56, 15), { tap: CRITTERS.poke('page', 'star') });
      if (on(st, 'books')) A('books', once('bkc18', function () { return bookCase(18, 28); }), 66, 0, 0, K(66, 0, 28), { tap: CRITTERS.poke('page', 'book') });
      return;
    }
    // lead: 긴 회의 탁자, 의자, 서류함
    A('ctable', once('conf', confTableSpr), 24, 26, 0, K(24, 26, 14), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
    [30, 42, 54].forEach(function (x, i) { A('mch' + i, once('mchS', function () { return meetChair('s'); }), x, 46, 0, K(x, 46, 10), { quiet: true }); });
    [30, 42, 54].forEach(function (x, i) { A('mchN' + i, once('mchN', function () { return meetChair('n'); }), x, 20, 0, K(x, 20, 10), { quiet: true }); });
    A('cabL', once('cabs26', function () { return fileCab(26, 22); }), 76, 0, 0, K(76, 0, 22), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
    A('water', once('water', waterSpr), 96, 36, 0, K(96, 36, 8), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('soft', 'sweat') });
    if (on(st, 'books')) A('books', once('bkc18', function () { return bookCase(18, 28); }), 2, 0, 0, K(2, 0, 28), { tap: CRITTERS.poke('page', 'book') });
  }
  /* 난로(heater), 커피 메이커(coffee) */
  function workExtras(rk, st, A, K) {
    var hp = { bay: [96, 34], eqroom: [92, 52], office: [96, 74], vendor: [74, 76], lead: [96, 56] }[rk];
    if (hasDeco(st, 'heater')) A('d_heater', null, hp[0], hp[1], 0, K(hp[0], hp[1], 10), { quiet: pk(st, 'heater'), shadow: [5, 2], tap: CRITTERS.poke('soft', 'sweat'), sprite: function (now) { var f = Math.floor(now / 380) % 2; return once('heat' + f, function () { return heaterSpr(f); }); } });
    var cp = { bay: [48, 78], eqroom: [70, 70], office: [60, 76], vendor: [30, 76], lead: [40, 74] }[rk];
    if (hasDeco(st, 'coffee')) A('d_coffee', once('coffee', coffeeSpr), cp[0], cp[1], 0, K(cp[0], cp[1], 12), { quiet: pk(st, 'coffee'), shadow: [8, 2], tap: CRITTERS.poke('soft', 'heart') });
  }

  /* 벽에 거는 것: 판(근무표·PM 달력·조건 표·지도), 정지 자석 판, 안전 수칙, 인수인계 칠판, 감사 카드, 수료 액자, 회의실 큰 화면 */
  var WALLPOS = {
    bay: { board: ['R', 52, 12], stop: ['L', 2, 33], safety: ['L', 74, 16], hand: ['L', 20, 33], letter: ['R', 14, 37], cert: ['R', 32, 37] },
    eqroom: { board: ['R', 52, 14], stop: ['R', 8, 14], safety: ['L', 44, 20], hand: ['L', 50, 34], letter: ['L', 74, 30], cert: ['R', 24, 14] },
    office: { board: ['R', 22, 24], stop: ['R', 86, 20], safety: ['R', 6, 22], hand: ['L', 44, 24], letter: ['L', 62, 24], cert: ['L', 74, 28] },
    vendor: { board: ['L', 20, 14], stop: ['R', 4, 22], safety: ['R', 92, 14], hand: ['L', 54, 28], letter: ['L', 66, 24], cert: ['R', 40, 26] },
    lead: { board: ['L', 40, 14], stop: ['R', 70, 16], safety: ['R', 4, 24], hand: ['L', 66, 16], letter: ['L', 78, 26], cert: ['R', 86, 24], prop: ['L', 4, 12], screen: ['R', 24, 14] }
  };
  function wallSet(st, o, rk) {
    var WI = function (id, side, u, v, w, h, fn, c1, c2) {
      var ck = c2 !== undefined ? c2 : c1;
      var it = once('wi' + id + (ck === undefined ? '' : ck) + side + u + '_' + v, function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y, Z: it.Z, key: -990 + u * 0.01, quiet: !st.fresh, tap: it.tap });
      return o[o.length - 1];
    };
    var W = WALLPOS[rk], p, job = jobOf(st), sh = st.shift, n;
    p = W.board;
    if (rk === 'bay' || (rk === 'lead' && job === 'op' && false)) { var m = rosterSpec(st, rk); var rb = WI('board', p[0], p[1], p[2], m.w, m.h, rosterFn(m), false, m.key + rk); rb.tap = CRITTERS.poke('tap', 'idea'); }
    else if (rk === 'eqroom') { var cc = { day: [1, 1], duty: [3, 2] }[sh] || [1, 1]; var pb = WI('board', p[0], p[1], p[2], 26, 22, pmCalFn({ cc: cc[0], cr: cc[1], duty: sh === 'duty' }), 'pm' + sh); pb.tap = CRITTERS.poke('tap', 'idea'); }
    else if (rk === 'office') { var fb = WI('board', p[0], p[1], p[2], 44, 20, condFn({ first: on(st, 'first') }), 'cond' + (on(st, 'first') ? 1 : 0)); fb.tap = CRITTERS.poke('tap', 'idea'); }
    else if (rk === 'vendor') { var mp = mapSpec(st, false); var mb = WI('board', p[0], p[1], p[2], mp.w, mp.h, mapFn(mp), false, mp.key + 'v'); mb.tap = CRITTERS.poke('tap', mp.pins ? 'bang' : 'star'); }
    else { // lead: 이끄는 길에서도 직군에 따라 벽 소품 하나가 다르다(op 근무표, eq PM 달력, pe 조건 표, cs 지도), 팀원 칸 큰 판은 board
      var tm = rosterSpec(st, 'lead'); tm.lead = true; tm.w = 52; tm.h = 30; tm.key = tm.sh + '_L';
      var lb = WI('board', p[0], p[1], p[2], tm.w, tm.h, rosterFn(tm), false, 'tm' + tm.sh + rk); lb.tap = CRITTERS.poke('tap', 'idea');
      var q = W.prop;
      if (job === 'op') WI('prop', q[0], q[1], q[2], 30, 22, rosterFn(rosterSpec(st, 'bay')), false, 'pr' + (st.shift || ''));
      else if (job === 'eq') WI('prop', q[0], q[1], q[2], 26, 22, pmCalFn({ cc: 2, cr: 1, duty: false }), 'pr');
      else if (job === 'pe') WI('prop', q[0], q[1], q[2], 36, 20, condFn({ first: true }), 'pr');
      else { var mp2 = mapSpec(st, false); WI('prop', q[0], q[1], q[2], 34, 26, mapFn(mp2), false, 'pr' + mp2.key); }
      WI('screenW', W.screen[0], W.screen[1], W.screen[2], 44, 24, bigScreenFn, false, 'bs');
    }
    // 정지 자석 판: 모든 일터에서 보인다
    n = clampN(st.stops, 0, 6); p = W.stop;
    var sb = WI('stopB', p[0], p[1], p[2], 15, 11, stopFn(n), 'st' + n); sb.tap = CRITTERS.poke('bell', n ? 'bang' : 'star');
    if (on(st, 'safety')) { p = W.safety; WI('safetyW', p[0], p[1], p[2], 14, 12, safetyFn, 'sf'); }
    if (on(st, 'hand')) { p = W.hand; WI('hand', p[0], p[1], p[2], 20, 14, handoverFn, 'h' + rk); }
    if (on(st, 'letter')) { p = W.letter; WI('letter', p[0], p[1], p[2], 14, 12, letterFn, 'l' + rk); }
    if (on(st, 'cert')) { p = W.cert; WI('certW', p[0], p[1], p[2], 11, 9, framedAt(certFn), 'c' + rk); }
  }
  /* 사는 곳 벽 */
  function homeWall(st, o, kind, k) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck) + side + u + '_' + v, function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + HY, Z: it.Z, key: 10000 - 990 + u * 0.01, quiet: !st.fresh });
    };
    if (kind === 'fam') WI('famW', 'R', 56, 22, 12, 10, framedAt(familyFn), 'f');
    if (kind === 'fam' && k >= 1 && stageOf(st) >= 5) WI('kidW', 'L', 20, 16, 9, 8, framedAt(crayonFn), 'c');
    if (kind === 'fam' && k >= 1 && stageOf(st) >= 5) WI('htW', 'L', 36, 12, 6, 20, heightFn, 'h');
    if (kind === 'one' && hasDeco(st, 'frame')) WI('famW1', 'R', 34, 22, 12, 10, framedAt(familyFn), 'f1');
  }
  function homeStuff(st, A, K, kind, k) {
    var hy = HY, sg = stageOf(st);
    if (kind === 'fam') {
      A('bed', once('bedf', function () { return bedSpr2('fam'); }), 0, hy + 2, 0, K(0, hy + 2, 28), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('fridge', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
      A('din', once('din', dinTable), 34, hy + 30, 0, K(34, hy + 30, 13), { quiet: true });
      [[30, 28], [30, 42], [48, 28], [48, 42]].forEach(function (p, i) { A('dch' + i, once('dch' + (i < 2 ? 0 : 1), function () { return dinChair(i % 2 === 0); }), p[0], hy + p[1], 0, K(p[0], hy + p[1], 5), { quiet: true }); });
      A('cab', once('cabs30h', function () { return fileCab(30, 12); }), 40, hy, 0, K(40, hy, 12), { quiet: true });
      A('coat', once('lanyardR', lanyardRackSpr), 26, hy + 2, 0, K(26, hy + 2, 30), { quiet: true, tap: CRITTERS.poke('tap', 'star') });
      if (k >= 1) {
        if (sg < 5) { A('crib', once('crib', cribSpr), 56, hy + 46, 0, K(56, hy + 46, 14), { tap: CRITTERS.poke('soft', 'heart') }); A('bear', null, 44, hy + 58, 0, K(44, hy + 58, 3), { sprite: function () { return once('bear', bearSpr); }, tap: CRITTERS.poke('pop', 'heart') }); }
        else { A('bag1', once('bpk_r', function () { return backpackSpr2(R.red); }), 72, hy + 52, 0, K(72, hy + 52, 6), { tap: CRITTERS.poke('pop', 'star') }); A('blocks', once('blocks', blocksSpr), 52, hy + 56, 0, K(52, hy + 56, 3), { tap: CRITTERS.poke('pop', 'laugh') }); A('bear', null, 20, hy + 50, 0, K(20, hy + 50, 3), { sprite: function () { return once('bear', bearSpr); }, tap: CRITTERS.poke('pop', 'heart') }); }
      }
      if (k >= 2) {
        if (sg < 5) A('blocks2', once('blocks', blocksSpr), 30, hy + 58, 0, K(30, hy + 58, 3), { tap: CRITTERS.poke('pop', 'laugh') });
        else { A('bag2', once('bpk_b', function () { return backpackSpr2(R.blue); }), 78, hy + 56, 0, K(78, hy + 56, 6), { tap: CRITTERS.poke('pop', 'star') }); A('tcar', once('tcar', toyCarSpr), 62, hy + 60, 0, K(62, hy + 60, 2), { tap: CRITTERS.poke('honk', 'laugh') }); }
      }
    } else {
      A('bed', once('bedo', bedFold), 0, hy + 28, 0, K(0, hy + 28, 28), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('hdesk', once('ddesk243', function () { return devDesk(24, false, 3); }), 4, hy, 0, K(4, hy, 18), { quiet: true });
      A('hbooks', once('exam5', function () { return examBooksSpr(5); }), 6, hy + 2, 14, K(4, hy, 18.2), { quiet: true, tap: CRITTERS.poke('page', 'book') });
      A('hlap', once('lapC', function () { return laptopSpr(false); }), 13, hy + 4, 14, K(4, hy, 18.25), { quiet: true });
      A('hlamp', null, 22, hy + 2, 14, K(4, hy, 18.3), { quiet: true, sprite: function () { return once('lampS', deskLampSpr); } });
      A('hchair', once('chairA1', function () { return chairSpr2(1, false); }), 12, hy + 13, 0, K(12, hy + 13, 7), { quiet: true });
      A('hchairB', once('chairB1', function () { return chairSpr2(1, true); }), 12, hy + 20, 0, K(12, hy + 20, 6), { quiet: true });
      A('coat', once('lanyardR', lanyardRackSpr), 36, hy + 2, 0, K(36, hy + 2, 30), { quiet: true, tap: CRITTERS.poke('tap', 'star') });
      A('fridge', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
      A('shoes0', once('sneaker0', sneakerSpr), 70, hy + 52, 0, K(70, hy + 52, 5), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
    }
    if (hasDeco(st, 'shoes')) A('d_shoes', once('sneakerS', sneakerSpr), 62, hy + 58, 0, K(62, hy + 58, 5), { quiet: pk(st, 'shoes'), tap: CRITTERS.poke('tap', 'star') });
    if (hasDeco(st, 'mat')) A('d_mat', once('mat2', mat2Spr), kind === 'fam' ? 4 : 36, kind === 'fam' ? hy + 44 : hy + 34, 0, K(kind === 'fam' ? 4 : 36, kind === 'fam' ? hy + 44 : hy + 34, 1), { quiet: pk(st, 'mat'), tap: CRITTERS.poke('pop', 'sweat') });
    if (hasDeco(st, 'shelf')) { var sx = kind === 'fam' ? 72 : 50; A('d_shelf', once('bkc16', function () { return bookCase(kind === 'fam' ? 14 : 20, 26); }), kind === 'fam' ? 58 : 50, kind === 'fam' ? hy + 30 : hy, 0, K(sx, hy, 26), { quiet: pk(st, 'shelf'), tap: CRITTERS.poke('page', 'book') }); }
    if (hasDeco(st, 'frame') && kind === 'one') A('d_frame', null, 16, hy + 6, 14, K(4, hy, 18.5), { quiet: pk(st, 'frame'), sprite: function () { return once('pfr', photoFrameSpr); }, tap: CRITTERS.poke('soft', 'heart') });
    if (hasDeco(st, 'bag')) A('d_bag', once('bigBag', bigBagSpr), 58, hy + 60, 0, K(58, hy + 60, 13), { quiet: pk(st, 'bag'), shadow: [8, 2], tap: CRITTERS.poke('pop', 'bang') });
  }

  /* 마당 차: vendor 는 회사 차(승합차)가 문 밖에, 팀장·리더 쪽은 한 대 */
  function carCount(st, rk) {
    if (rk === 'vendor') return stageOf(st) >= 4 ? 2 : 1;
    if (rk === 'lead') return 1;
    if (rk === 'eqroom') return on(st, 'tool') ? 1 : 0;
    return 0;
  }
  function objects(st) {
    st = st || {};
    var o = [], rk = roomKind(st), hk = homeKind(st), kids = kidsOf(st), dress = DEF._dress, se = seasonName(), nt = !!DEF._night, op = jobOf(st) === 'op';
    setSpots(st); DEF._rk = rk; DEF._hk = hk; DEF._job = jobOf(st);
    var dk = (dress || '') + '|' + se + '|' + (nt ? 1 : 0) + '|' + (on(st, 'gown') ? 1 : 0);
    o.push({ id: 'room', spr: once('room' + rk + dk, function () { return roomShell(rk, st); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + hk + se + (nt ? 1 : 0) + (op ? 1 : 0) + (hasDeco(st, 'blind') ? 1 : 0), function () { return homeShell(hk, st); }), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o, st);
    var A = function (id, spr, X, Y, Z, key, extra) { var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    bigRoom(rk, st, A, K);
    heroDesk(st, A, K, rk);
    workExtras(rk, st, A, K);
    homeStuff(st, A, K, hk, kids);
    wallSet(st, o, rk);
    homeWall(st, o, hk, kids);
    var nc = carCount(st, rk);
    DEF._cars = [];
    [CAR1, CAR2].slice(0, nc).forEach(function (cp, i) {
      DEF._cars.push(cp);
      A('van' + i, null, cp.X, cp.Y, GZ, K(cp.X, cp.Y, 12), { quiet: !st.fresh, shadow: [13, 4, 0, 1], tap: CRITTERS.poke('honk', 'star'), sprite: function () { return outerCache('van', vanSpr); } });
    });
    // 출퇴근 자전거(사는 곳 앞)
    if (hasDeco(st, 'bike')) A('d_bike', null, 96, 162, GZ, 10000 + 96 + 162 + 8, { quiet: pk(st, 'bike'), shadow: [6, 2], sprite: function () { return outerCache('bikeS', bikeSpr); }, tap: CRITTERS.poke('bell', 'ring') });
    // 계절 소품
    if (se === 'winter') {
      A('snow1', null, 180, 62, GZ, K(180, 62, 3), { quiet: true, shadow: [4, 2], sprite: function () { return outerCache('snowp', snowPileSpr); }, tap: CRITTERS.poke('pop', 'heart') });
      A('snow2', null, 150, -14, GZ, K(150, -14, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('snow3', null, -60, 88, GZ, K(-60, 88, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('salt', null, 192, 62, GZ, K(192, 62, 6), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('salt', saltSpr); }, tap: CRITTERS.poke('pop', 'sweat') });
      A('shovel', null, 186, 66, GZ, K(186, 66, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('shov', shovelSpr); } });
    }
    if (se === 'fall') { A('leafp', null, 180, 62, GZ, K(180, 62, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); }, tap: CRITTERS.poke('pop', 'leaf', function (q, host) { if (host.puff) host.puff(q.X, q.Y); }) }); A('leafp2', null, -64, 88, GZ, K(-64, 88, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); } }); A('broom', null, 192, 64, GZ, K(192, 64, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('broom', broomSpr); } }); }
    if (se === 'summer') { A('shade', null, 104, 146, GZ, K(104, 146, 22), { quiet: true, shadow: [16, 6], sprite: function () { return outerCache('shade', function () { return shadeSpr('summer'); }); }, tap: CRITTERS.poke('pop', 'sweat') }); A('waterB', null, 112, 141, GZ, K(112, 141, 5), { quiet: true, shadow: [5, 2], sprite: function () { return outerCache('waterB', waterBoxSpr); }, tap: CRITTERS.poke('soft', 'heart') }); }
    if (se === 'spring') { A('gae1', null, 176, 64, GZ, K(176, 64, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp', function () { return shrubSpr('spring', 5); }); }, tap: CRITTERS.poke('pop', 'leaf') }); A('gae2', null, -66, 86, GZ, K(-66, 86, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp2', function () { return shrubSpr('spring', 9); }); } }); }
    if (dress) dressObjects(dress, st, A, K);
    return o;
  }

  /* ---------- 행사 날 물건 ---------- */
  function flowersSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 4, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 2 ? C.amb2 : null; } }); var s = ISO.grid(['.r.y.', 'rRrYy', '.gGg.', '..g..'], { r: C.red2, R: C.pink, y: C.amb2, Y: C.amb3, g: C.leaf1, G: C.leaf2 }); P.b.blit(s, P.ox - 2, P.oy - 9); return P.sprite(); }
  function watchTable() { var P = new ISO.Painter(70); [[0, 0], [14, 0], [0, 6], [14, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 9, R.dark, { noHL: true }); }); P.box(0, 0, 9, 16, 8, 2, R.wood); P.box(2, 2, 11, 4, 4, 1, PAPER); P.box(10, 3, 11, 2, 2, 1, R.red); return P.sprite(); }
  function dressObjects(dress, st, A, K) {
    if (dress === 'suit') {
      A('x_tbl', once('watchT', watchTable), SP.event_a.X + 8, SP.event_a.Y - 8, 0, K(SP.event_a.X + 8, SP.event_a.Y - 8, 8), { shadow: [8, 2] });
      A('x_flw', once('flowers', flowersSpr), SP.event_a.X + 10, SP.event_a.Y - 6, 11, K(SP.event_a.X + 8, SP.event_a.Y - 8, 9), { tap: CRITTERS.poke('pop', 'heart') });
    } else if (dress === 'pt') {
      A('x_tbl', null, 172, 44, GZ, K(172, 44, 8), { shadow: [8, 2], sprite: function () { return outerCache('watchT', watchTable); } });
      [[160, -10], [170, -10], [180, -10]].forEach(function (p, i) { A('x_cone' + i, null, p[0], p[1], GZ, K(p[0], p[1], 1), { shadow: [3, 1], sprite: function () { return outerCache('cone', coneSpr); } }); });
    } else if (dress === 'vest') {
      [[154, 93], [174, 93]].forEach(function (p, i) { A('x_bar' + i, null, p[0], p[1], GZ, K(p[0], p[1], 6), { shadow: [9, 2], sprite: function () { return outerCache('lbar', lineBarSpr); }, tap: CRITTERS.poke('bell', 'bang') }); });
      [[136, 106], [142, 106]].forEach(function (p, i) { A('x_vcone' + i, null, p[0], p[1], GZ, K(p[0], p[1], 1), { shadow: [3, 1], sprite: function () { return outerCache('cone', coneSpr); } }); });
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 꽃가루·벚꽃잎, 천장 레일을 달려 가는 운반 장치, 밤 불빛 ---------- */
  function over(b, host, now) {
    var dress = DEF._dress, i, X, Y, Z, p, st = host.state || {};
    if (dress === 'suit') {
      for (i = 0; i < 20; i++) {
        var ph = hash(i, 7); X = SP.event_a.X - 30 + Math.floor(hash(i, 3) * 50); Y = SP.event_a.Y - 30 + Math.floor(hash(i, 5) * 40);
        Z = 46 - ((now / 30 + ph * 400) % 46);
        p = host.screen(X + Math.round(Math.sin(now / 300 + i) * 2), Y, Math.round(Z));
        b.px(p.x, p.y, [C.red2, C.amb3, C.pink, C.blue3, C.leaf3][i % 5]);
      }
    }
    if (seasonName() === 'spring' && !DEF._night) {
      for (i = 0; i < 26; i++) {
        var t = STREET_TREES[i % 10], ph2 = hash(i, 11);
        X = t[0] - 8 + Math.floor(hash(i, 4) * 16) + Math.round(Math.sin(now / 500 + i) * 3); Y = t[1] - 4 + Math.floor(hash(i, 9) * 10);
        Z = 34 - ((now / 45 + ph2 * 600) % 34);
        p = host.screen(X, Y, GZ + Math.round(Z));
        b.px(p.x, p.y, i % 3 ? C.pink : C.white);
      }
    }
    if (roomKind(st) === 'bay') { // 운반 장치(OHT): 레일을 따라 흰 상자가 웨이퍼 용기를 달고 간다
      var ox = Math.round(((now / 50) % 130) - 14);
      if (ox > 6 && ox < 98) {
        var q = host.screen(ox, 9, 44), carry = Math.floor(now / 7000) % 2 === 0;
        b.rect(q.x - 4, q.y - 1, 9, 4, C.white); b.rect(q.x - 4, q.y + 2, 9, 1, C.slate4); b.px(q.x - 4, q.y - 1, C.slate4); b.px(q.x + 4, q.y - 1, C.slate4); b.px(q.x, q.y, C.mint);
        b.px(q.x - 2, q.y + 3, C.slate3); b.px(q.x + 2, q.y + 3, C.slate3);
        if (carry) { b.rect(q.x - 3, q.y + 4, 7, 5, C.white); b.rect(q.x - 3, q.y + 5, 7, 2, C.blue3); b.px(q.x - 3, q.y + 8, C.slate4); b.px(q.x + 3, q.y + 8, C.slate4); }
      }
    }
    if (DEF._night) {
      LAMPS.forEach(function (l) { var q2 = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q2.x, q2.y, C.amb3); b.px(q2.x - 1, q2.y + 1, C.amb3); b.px(q2.x + 1, q2.y + 1, C.white); });
      var sg = host.screen(164, 88, GZ + 22); b.px(sg.x, sg.y, C.mint); b.px(sg.x - 1, sg.y + 1, C.mint); b.px(sg.x + 1, sg.y + 1, C.white);
      var w2 = host.screen(HW / 2 - 18, HY + 2, 20); b.rect(w2.x, w2.y, 3, 2, C.amb3);
      var ph4 = Math.floor(now / 5200) % 2, sgp = host.screen(111, 97, GZ + 19); b.px(sgp.x + 1, sgp.y, ph4 ? C.mint : C.red2);
    }
  }
  /* ---------- 사람 ---------- */
  // 방진복 두건: 눈만 보인다. b 줄은 사람마다 다른 색의 두건 띠(누가 누군지 구별)
  var HFH = ['................', '.....kkkkkk.....', '....kwwwwwwk....', '...kwwwwwwwwk...', '..kbbbbbbbbbbk..', '.kwwwwwwwwwwwwk.', '.kwWwwwwwwwwWwk.', '.kwWssssssssWwk.', '.kwWsesssseSWwk.', '.kwWsesssseSWwk.', '.kwWwwwwwwwwWwk.', '.kWwkwwwwwwkwWk.', '..kk.kkkkkk.kk..'];
  var HBH = ['................', '.....kkkkkk.....', '....kwwwwwwk....', '...kwwwwwwwwk...', '..kbbbbbbbbbbk..', '.kwwwwwwwwwwwwk.', '.kwWwwwwwwwwWwk.', '.kwWwwwwwwwwWwk.', '.kwWwwwwwwwwWwk.', '.kWWwwwwwwwwWWk.', '.kWWWwwwwwwWWWk.', '..kWWwwwwwwWWk..', '...kkkkkkkkkk...'];
  function hoodMap(band) { return { k: C.slate2, w: C.white, W: C.slate5, b: band, s: C.skin2, S: C.skin1, e: C.night0 }; }
  var HEADS = { hair: [HF, HB], hood: [HFH, HBH] };
  var UC = {};
  /* 몸 아래쪽: 신발 색을 바꾸고, 방진복이면 장갑(푸른 니트릴)과 흰 덧신 */
  function footwear(s, spec) {
    var d = new Uint32Array(s.d), bt = ISO.hex(C.wood1), nb = ISO.hex(spec.boot || C.night1), s1 = ISO.hex(C.skin2), s2 = ISO.hex(C.skin1), g1 = ISO.hex(C.blue3), g2 = ISO.hex(C.blue2);
    for (var i = (s.cut || 13) * s.w; i < d.length; i++) {
      if (d[i] === bt) d[i] = nb;
      else if (spec.gown && d[i] === s1) d[i] = g1;
      else if (spec.gown && d[i] === s2) d[i] = g2;
    }
    return { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
  }
  /* spec = {id, o, head 'hair'|'hood', hm, glasses, small, gown, boot} */
  function unit(spec, pose) {
    var key = spec.id + pose; if (UC[key]) return UC[key];
    var rows = HEADS[spec.head || 'hair'], back = pose.indexOf('back') === 0 || pose === 'write', s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(spec.o, 'back0'), rows[1], spec.hm));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(spec.o, 'sit'), rows[0], spec.hm);
    else s = withHead(PEOPLE.adult(spec.o, pose), back ? rows[1] : rows[0], spec.hm);
    s = footwear(s, spec);
    if (spec.glasses && !back && !spec.gown) s = glasses(s);
    if (spec.small && pose !== 'sit' && pose !== 'sitf') s = shorten(s, spec.small);
    return (UC[key] = s);
  }
  function specLook(spec) { return nightLook(function (p) { return unit(spec, p); }); }
  function hairMap(h, H) { return Object.assign({}, HMAP, { h: h, H: H }); }
  var GOWNO = { hair: C.wood1, Hair: C.wood0, cloth: C.white, Cloth: C.slate5, pants: C.white, Pants: C.slate5 };
  function gownSpec(id, band, extra) { return Object.assign({ id: 'gw' + id, o: GOWNO, head: 'hood', hm: hoodMap(band), gown: true, boot: C.slate3 }, extra || {}); }
  function clothSpec(id, hair, Hair, cloth, Cloth, pants, Pants, extra) { return Object.assign({ id: id, o: { hair: hair, Hair: Hair, cloth: cloth, Cloth: Cloth, pants: pants, Pants: Pants }, head: 'hair', hm: hairMap(hair, Hair) }, extra || {}); }
  var BANDS = [C.slate4, C.lilac, C.blue2, C.pink, C.leaf3, C.amb3];
  function civSpec(i, small) { var L = ADLOOK[i % ADLOOK.length]; return { id: 'civ' + i + '_' + (small | 0), o: { hair: L.hair, Hair: L.Hair, cloth: L.cloth, Cloth: L.Cloth, pants: i % 2 ? C.slate2 : C.blue1, Pants: i % 2 ? C.slate1 : C.blue0 }, head: 'hair', hm: hairMap(L.hair, L.Hair), small: small | 0 }; }
  function jacketSpec(i) { var L = ADLOOK[i % ADLOOK.length]; return clothSpec('jk' + i, L.hair, L.Hair, C.blue2, C.blue1, C.slate2, C.slate1); }
  function shirtSpec(i) { var L = ADLOOK[i % ADLOOK.length]; return clothSpec('sh' + i, L.hair, L.Hair, i % 2 ? C.white : C.blue3, i % 2 ? C.slate5 : C.blue2, i % 3 ? C.slate2 : C.night2, i % 3 ? C.slate1 : C.night1); }
  function workSpec(i) { var L = ADLOOK[i % ADLOOK.length]; return clothSpec('wk' + i, L.hair, L.Hair, C.slate5, C.slate4, C.slate4, C.slate3); }
  function crewSpec(kind, i) { return kind === 'gown' ? gownSpec('c' + i, BANDS[i % BANDS.length]) : kind === 'jacket' ? jacketSpec(i) : kind === 'work' ? workSpec(i) : shirtSpec(i); }
  /* 그 자리가 어느 옷을 입는 곳인가 */
  function kindAt(rk, X, Y) {
    if (regionOf(X, Y) !== 'work') return 'casual';
    if (rk === 'bay') return 'gown';
    if (rk === 'eqroom') return ((X < 62 && Y < 48) || (X >= 76 && Y < 34)) ? 'gown' : 'work';
    if (rk === 'vendor') return 'jacket';
    return 'shirt';
  }
  var SPEC = {
    gown: gownSpec('hero', C.red2),
    shirt: clothSpec('hShirt', C.night2, C.night0, C.red2, C.red1, C.night2, C.night1),
    work: clothSpec('hWork', C.night2, C.night0, C.slate4, C.slate3, C.slate3, C.slate2),
    jacket: clothSpec('hJacket', C.night2, C.night0, C.amb2, C.amb1, C.slate2, C.slate1),
    suit: clothSpec('hSuit', C.night2, C.night0, C.night1, C.night0, C.night1, C.night0),
    pt: clothSpec('hPt', C.night2, C.night0, C.blue1, C.blue0, C.night1, C.night0)
  };
  function heroSpecAt(h) {
    var d = DEF._dress; if (d === 'suit' || d === 'pt') return SPEC[d];
    var rk = DEF._rk || 'bay', k = kindAt(rk, h.X, h.Y);
    return k === 'casual' ? SPEC.shirt : SPEC[k];
  }
  function heroSpr(h, pose) { return unit(heroSpecAt(h), pose); }
  function mgrSpec(sg, kind) {
    if (sg >= 8 || kind === 'casual') return clothSpec('mgrC', C.slate4, C.slate3, C.wood2, C.wood1, C.slate2, C.slate1, { glasses: true });
    if (kind === 'gown') return gownSpec('mgr', C.leaf2);
    if (kind === 'jacket') return clothSpec('mgrJ', C.slate3, C.slate2, C.blue2, C.blue1, C.slate2, C.slate1, { glasses: true });
    if (kind === 'work') return clothSpec('mgrW', C.slate3, C.slate2, C.slate5, C.slate4, C.slate4, C.slate3, { glasses: true });
    return clothSpec('mgrS', C.slate3, C.slate2, C.sand3, C.sand2, C.slate2, C.slate1, { glasses: true });
  }
  function mateSpec(kind, quit) {
    if (quit || kind === 'casual') return clothSpec('mateC', C.wood1, C.wood0, C.leaf2, C.leaf1, C.slate2, C.slate1);
    if (kind === 'gown') return gownSpec('mate', C.blue2);
    if (kind === 'jacket') return clothSpec('mateJ', C.wood1, C.wood0, C.blue2, C.blue1, C.slate2, C.slate1);
    if (kind === 'work') return clothSpec('mateW', C.wood1, C.wood0, C.slate5, C.slate4, C.slate4, C.slate3);
    return clothSpec('mateS', C.wood1, C.wood0, C.leaf3, C.leaf2, C.night2, C.night1);
  }
  function stuSpec(kind) {
    if (kind === 'gown') return gownSpec('stu', C.amb3);
    if (kind === 'jacket') return clothSpec('stuJ', C.night1, C.night0, C.blue2, C.blue1, C.night2, C.night1);
    if (kind === 'work') return clothSpec('stuW', C.night1, C.night0, C.slate5, C.slate4, C.slate4, C.slate3);
    return clothSpec('stuS', C.night1, C.night0, C.slate6, C.slate5, C.night2, C.night1);
  }
  var SPEC_SENIOR_CS = clothSpec('senCS', C.slate4, C.slate3, C.slate5, C.slate4, C.slate4, C.slate3);      // 고객사 설비 엔지니어(작업복)
  var SPEC_SENIOR_VD = clothSpec('senVD', C.slate4, C.slate3, C.leaf2, C.leaf1, C.slate2, C.slate1);       // 장비 회사 점퍼
  var SPEC_KID = clothSpec('kid', C.wood1, C.wood0, C.amb2, C.amb1, C.blue1, C.blue0, { small: 6 });
  var SPEC_KID2 = clothSpec('kid2', C.night1, C.night0, C.red2, C.red1, C.slate2, C.slate1, { small: 6 });
  function inRect(X, Y, x0, y0, w, d) { return X >= x0 - 2 && X <= x0 + w + 2 && Y >= y0 - 2 && Y <= y0 + d + 2; }
  function regionOf(X, Y) { return inRect(X, Y, 0, HY, HW, HD) ? 'home' : inRect(X, Y, 0, 0, RW, RD) ? 'work' : 'out'; }
  function zAt(X, Y) { return regionOf(X, Y) === 'out' ? GZ : 0; }

  /* 길찾기: 방 안은 통로 줄(rows)과 세로 통로(cc)로, 방 사이는 문과 건널목으로 */
  function inRoom(ax, ay, X, Y) {
    var L = layout(), rows = L.rows;
    var rowFor = function (y) { for (var i = 0; i < rows.length; i++) if (rows[i] >= y + 3) return rows[i]; return rows[rows.length - 1]; };
    if (Math.abs(ay - Y) + Math.abs(ax - X) < 12) return [[X, Y]];
    var ra = rowFor(ay), rb = rowFor(Y), p = [];
    if (Math.abs(ay - ra) > 1) p.push([ax, ra]);
    if (ra !== rb) p.push([L.cc, ra], [L.cc, rb]);
    p.push([X, rb], [X, Y]);
    return p;
  }
  var AH = HY + 24;
  function route(a, X, Y) {
    var ra = regionOf(a.X, a.Y), rb = regionOf(X, Y), pts = [];
    if (ra === rb && ra === 'work') return inRoom(a.X, a.Y, X, Y);
    if (ra === rb && ra === 'home') {
      if (Math.abs(a.Y - Y) + Math.abs(a.X - X) < 12) return [[X, Y]];
      return [[a.X, AH], [X, AH], [X, Y]];
    }
    if (ra === 'out' && rb === 'out' && a.Y < SA && Y < SA && a.X > YD0 - 4 && X > YD0 - 4) return [[X, Y]];
    var sideOf = function (r, y) { return r === 'home' ? 'B' : r === 'work' ? 'A' : (y > 122 ? 'B' : 'A'); };
    var s0 = sideOf(ra, a.Y), s1 = sideOf(rb, Y), wy = function (s) { return s === 'B' ? WALK_B : WALK_A; };
    if (ra === 'home') { if (a.Y < AH + 4) pts.push([a.X, AH], [WP.hin.X, AH]); pts.push([WP.hin.X, WP.hin.Y], [WP.hout.X, WP.hout.Y], [WP.hout.X, WALK_B]); }
    else if (ra === 'work') { inRoom(a.X, a.Y, WP.cin.X, WP.cin.Y).forEach(function (q) { pts.push(q); }); pts.push([WP.cout.X, WP.cout.Y]); }
    else pts.push([a.X, wy(s0)]);
    if (s0 !== s1) pts.push([CWX, wy(s0)], [CWX, wy(s1)]);
    if (rb === 'home') { pts.push([WP.hout.X, WALK_B], [WP.hout.X, WP.hout.Y], [WP.hin.X, WP.hin.Y]); if (Y < AH + 4) pts.push([WP.hin.X, AH], [X, AH]); }
    else if (rb === 'work') { pts.push([WP.cout.X, WP.cout.Y], [WP.cin.X, WP.cin.Y]); inRoom(WP.cin.X, WP.cin.Y, X, Y).forEach(function (q) { pts.push(q); }); return pts; }
    else pts.push([X, wy(s1)]);
    pts.push([X, Y]);
    return pts;
  }
  function spotAt(X, Y) { for (var k in SP) if (Math.abs(SP[k].X - X) < 1 && Math.abs(SP[k].Y - Y) < 1 && !(k === 'door' && SP.door.X === SP.work_door.X && SP.door.Y === SP.work_door.Y)) return k; return null; }
  function arrive(h, key) {
    var sp = SP[key]; if (!sp) return;
    h._at = key;
    h.pose = sp.pose; h.flip = sp.flip; if (sp.Z !== undefined) { h.Z = sp.Z; h._zLock = true; } else { h.Z = zAt(h.X, h.Y); h._zLock = false; }
    h.updKey();
  }
  function routedGo(h) {
    var base = Walker.prototype.go;
    h.go = function (X, Y, cb, internal) {
      if (!internal) { h._ext = performance.now(); h._seq = null; h.speed = h._speed0; }
      h._at = null; h._zLock = false;
      var pts = route(h, X, Y), i = 0, me = this;
      h._trip = regionOf(h.X, h.Y) !== regionOf(X, Y);
      var next = function () {
        if (i >= pts.length) {
          h._trip = false;
          var k = spotAt(X, Y);
          if (cb) cb(h);
          if (k && (!internal || (h._ext && !h.target))) arrive(h, k);
          return;
        }
        var p = pts[i++]; base.call(me, p[0], p[1], next);
      };
      next();
    };
  }
  function seated(host, look, X, Y, i, role, flip, pose, Z) {
    var k = mk({ X: X, Y: Y, pose: pose || 'sit', speed: 0.03, look: look, Z: Z === undefined ? 4 : Z });
    k.flip = !!flip; k.role = role || null;
    k.bob = function (now) { return ((Math.floor(now / 240) + i * 7) % 19 === 0) ? -1 : 0; };
    k.tap = function (me, h2) { h2.bubble(me, ['dots', 'doc', 'phone', 'idea'][Math.floor(Math.random() * 4)], 1200); SFX.play('pop'); };
    host.actors.push(k); host.crew.push(k);
    return k;
  }
  function backSit(spec) { var c = null; return nightLook(function () { return c || (c = unit(spec, 'sit')); }); }
  function frontSit(spec) { var c = null; return nightLook(function () { return c || (c = unit(spec, 'sitf')); }); }
  /* 방마다 사람 자리: [X, Y, 자세, 거울] — 자세 'sit' 뒷모습 앉기, 'sitf' 마주 보고 앉기, 'front0' 서 있기 */
  var CAST = {
    bay: { mgr: [43, 47, 'front0', false], mate: [96, 47, 'front0', true], stu: [24, 68, 'front0', true], crew: [[46, 73, 'sit', true]] },
    eqroom: { mgr: [72, 32, 'front0', true], mate: [34, 48, 'front0', false], stu: [92, 46, 'front0', false], crew: [[26, 75, 'sit', true]] },
    office: { mgr: [30, 40, 'front0', false], mate: [24, 31, 'sit', true], stu: [24, 61, 'sit', true], crew: [[58, 31, 'sit', true]] },
    vendor: { mgr: [76, 32, 'front0', true], mate: [40, 34, 'front0', false], stu: [60, 66, 'front0', true], crew: [] },
    lead: { mgr: [88, 26, 'front0', true], mate: [34, 24, 'sitf', false], stu: [22, 62, 'front0', true], crew: [[34, 49, 'sit', true], [46, 49, 'sit', true], [58, 49, 'sit', true], [46, 24, 'sitf', true]] }
  };
  function placed(host, X, Y, pose, flip, look, role, extra) {
    var sitting = pose === 'sit' || pose === 'sitf';
    var w = mk({ X: X, Y: Y, pose: pose, speed: 0.03, look: sitting ? (pose === 'sit' ? backSitSpec(look) : frontSitSpec(look)) : specLook(look), Z: sitting ? 5 : zAt(X, Y) });
    w.flip = !!flip; w.autoZ = !sitting; w.role = role || null;
    if (sitting) {
      w.bob = function (now) { return ((Math.floor(now / 240) + X) % 19 === 0) ? -1 : 0; };
      w.tap = function (me, h2) { h2.bubble(me, ['dots', 'doc', 'phone', 'idea'][Math.floor(Math.random() * 4)], 1200); SFX.play('pop'); };
    }
    if (extra) Object.assign(w, extra);
    host.actors.push(w);
    return w;
  }
  function backSitSpec(spec) { var c = null; return nightLook(function () { return c || (c = unit(spec, 'sit')); }); }
  function frontSitSpec(spec) { var c = null; return nightLook(function () { return c || (c = unit(spec, 'sitf')); }); }

  DEF.populate = function (host, o) {
    o = o || {};
    host._popO = o;
    var st = host.state || {}, rk = roomKind(st), dress = DEF._dress, sg = stageOf(st), job = jobOf(st), cast = CAST[rk];
    setSpots(st); DEF._rk = rk;
    var keep = host.hero && host.actors && host.actors.indexOf(host.hero) >= 0 ? host.hero : null;
    host.actors = []; host.crew = [];
    var H = keep;
    if (!H) {
      var s0 = SP[o.at] || SP.desk;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.034, look: function (p) { var s = heroSpr(this, p); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; } });
      H._speed0 = 0.034; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : 'desk');
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    var quit = on(st, 'mateQuit');
    // 둘레 사람들(앉아 있거나 서 있는)
    cast.crew.forEach(function (c, i) { var w = placed(host, c[0], c[1], c[2], c[3], crewSpec(kindAt(rk, c[0], c[1]), i + 1), null); host.crew.push(w); });
    // 한 선배: 25년차에는 퇴직해 사복으로 들른다
    var m = sg >= 8 ? [-24, 101, 'front0', false] : cast.mgr;
    var M = placed(host, m[0], m[1], m[2], m[3], mgrSpec(sg, kindAt(rk, m[0], m[1])), 'manager');
    host.manager = M;
    // 서(입사 동기): 회사를 떠난 뒤에는 사복 손님
    var t = quit ? [STOPX + 12, 101, 'front0', true] : cast.mate;
    var T = placed(host, t[0], t[1], t[2], t[3], mateSpec(kindAt(rk, t[0], t[1]), quit), 'mate');
    host.mate = T;
    // 문 책임: cs 면 고객사 설비 엔지니어, 아니면 장비 회사 CS 엔지니어. 정문 앞에서 기다린다
    var Sn = placed(host, 150, 98, 'front0', true, job === 'cs' ? SPEC_SENIOR_CS : SPEC_SENIOR_VD, 'senior');
    host.senior = Sn;
    // 진: 1~6년차에는 사내 교육 동기 신입·실습생, 9년차부터 후배
    var s = cast.stu, Hm = placed(host, s[0], s[1], s[2], s[3], stuSpec(kindAt(rk, s[0], s[1])), 'student');
    host.student = Hm;
    // 지나가는 사람: 사복 직원 둘, 작업복 협력사 직원, 버스를 놓칠세라 뛰는 직원 셋
    host.passers = [];
    [[-520, WALK_A + 2, 440, shirtSpec(0)], [440, WALK_B + 3, -520, workSpec(3)], [-420, WALK_B - 1, 300, civSpec(7, 0)]].forEach(function (pp, j) {
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: 0.022, look: specLook(pp[3]) });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      host.actors.push(w); host.passers.push(w);
    });
    for (var ri = 0; ri < 3; ri++) {
      var kw = mk({ X: 470 + ri * 10, Y: WALK_B - 2 + (ri % 2) * 3, pose: 'front0', speed: 0.026, look: specLook(ri === 1 ? civSpec(4, 0) : ri === 2 ? workSpec(5) : shirtSpec(2)) });
      kw.Z = GZ; kw.from = 470 + ri * 10; kw.to = -560 + ri * 10; kw.autoZ = true; kw.wait = 6000 + ri * 180; kw.run = true;
      host.actors.push(kw); host.passers.push(kw);
    }
    // 통근 버스·차·배달 오토바이
    host.bus = host.bus || { X: -560, Y: 110, mode: 'drive', t: 0, speed: 0.05, stopped: false };
    host.car = host.car || { X: 500, Y: 124, speed: 0.07, kind: 'taxi' };
    var BUS = { X: host.bus.X, Y: 110, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('cbus', function () { return cityBusSpr(R.green); }); } };
    var CAR = { X: host.car.X, Y: 124, Z: GZ, key: 0, vehicle: true, sprite: function () { var k = host.car.kind; return outerCache('car_' + k, function () { return k === 'taxi' ? taxiSpr(!!DEF._night) : k === 'moto' ? motoSpr() : k === 'van' ? vanSpr() : carSpr(k === 'c1' ? R.blue : k === 'c2' ? R.dark : WHITE, !!DEF._night); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null);
    host.actors.push(BUS, CAR); host._busO = BUS; host._carO = CAR;
    dressPeople(host, dress, st);
    host._lpk = popKey(st);
  };
  function dressPeople(host, dress, st) {
    host.extras = [];
    var rk = roomKind(st);
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var per = function (X, Y, flip, spec, pose) { var w = add(mk({ X: X, Y: Y, pose: pose || 'front0', speed: 0.03, look: specLook(spec) })); w.flip = flip; w.Z = zAt(X, Y); w.autoZ = true; return w; };
    var sg = stageOf(st);
    if (dress === 'suit') {
      var mx = SP.event_a.X + 16, my = SP.event_a.Y + 4;
      per(mx, my, true, mgrSpec(Math.min(sg, 7), 'shirt'));
      per(mx - 6, my + 12, true, mateSpec('shirt', false));
    } else if (dress === 'pt') {
      var PTS = clothSpec('ptO', C.wood1, C.wood0, C.slate5, C.slate4, C.blue1, C.blue0);
      [[160, 4], [186, 18], [158, 22]].forEach(function (p, i) { per(p[0], p[1], i % 2 === 0, i === 1 ? SPEC.pt : PTS); });
      per(178, 52, true, mateSpec('casual', false));
    } else if (dress === 'vest') {
      [[150, 104], [158, 105], [166, 103], [174, 105], [182, 104]].forEach(function (p, i) { per(p[0], p[1], i % 2 === 1, civSpec(i + 2, 0)); });
      per(132, 104, false, mateSpec('casual', false));
    }
  }
  function popKey(st) { return [roomKind(st), stageOf(st), DEF._dress || '', homeKind(st), on(st, 'mateQuit') ? 1 : 0, jobOf(st)].join('|'); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 출입증 목걸이(숙련 색), 형광 조끼, 체육복 줄, 정장 넥타이 */
  var LVCOL = [C.slate4, C.leaf2, C.blue2, C.amb2, C.lilac, C.red2];
  function heroAfter(b, p, now, host, h) {
    var r = regionOf(h.X, h.Y), nt = DEF._night && r === 'out', col = function (c) { return nt ? (NM[c] || c) : c; };
    var s = h.sprite(now); if (!s) return;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!h.flip, dress = DEF._dress, st = host.state || {};
    var px = function (c, rr, cc) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + rr, col(cc)); };
    var pose = h.target ? (h.dir || 'front') : h.pose, front = pose.indexOf('front') === 0 || pose === 'sitf', sit = !h.target && (h.pose === 'sit' || h.pose === 'sitf'), k;
    if (dress === 'vest' && !sit) {
      for (var vy = 13; vy < 21; vy++) for (var vx = 3; vx < 13; vx++) { var cur = s.d[(vy) * s.w + (fl ? s.w - 1 - vx : vx)]; if (!cur || cur === ISO.hex(C.night0)) continue; if (front && vx > 6 && vx < 9 && vy < 15) continue; px(vx, vy, (vy === 16 || vy === 18) ? C.white : (vx + vy) % 5 === 0 ? C.leaf2 : C.leaf3); }
    }
    if (front && dress !== 'pt') {
      var lv = LVCOL[clampN((st.level || 1) - 1, 0, 5)];
      px(7, 14, C.blue1); px(8, 14, C.blue1); px(7, 15, C.white); px(8, 15, C.white); px(7, 16, C.white); px(8, 16, C.white); px(7, 15, lv); px(8, 15, lv);   // 목걸이 출입증, 위 줄이 숙련 색
    }
    if (dress === 'suit' && front) { for (k = 14; k < 20; k++) px(7, k, k === 14 ? C.white : C.night0); px(8, 14, C.white); [15, 17, 19].forEach(function (rr) { px(5, rr, C.amb2); px(10, rr, C.amb2); }); px(7, 15, C.red2); px(7, 16, C.red2); px(7, 17, C.red1); }
    if (dress === 'pt' && front) { for (k = 13; k < 21; k++) { px(3, k, C.white); px(12, k, C.white); } }
    if (dress === 'vest' && !sit) {
      var on2 = Math.floor(now / 260) % 2, sx = fl ? 2 : 13;
      for (k = 0; k < 7; k++) px(sx, 12 + k, k < 5 ? (on2 ? C.red2 : C.amb2) : C.night0);
      if (on2) { px(sx - 1, 12, C.pink); px(sx + 1, 12, C.pink); }
    }
    if (h._at === 'desk' && !h.target && !dress && Math.floor(now / 3000) % 3 === 0) { var yx = p.x + (fl ? 3 : -6), yy = top + 8; b.rect(yx, yy, 4, 5, C.white); b.px(yx + 1, yy + 1, C.slate3); b.px(yx + 1, yy + 3, C.slate3); }
    if ((h._at === 'cross_spot' || h._at === 'car') && !h.target && Math.floor(now / 2600) % 2 === 0 && r === 'out') { px(12, 11, C.night0); px(12, 12, C.night0); px(12, 13, C.slate2); px(12, 10, C.night0); }
    if (h._at === 'home_phone' && !h.target && h.pose === 'sitf') {
      var bl = Math.floor(now / 400) % 2;
      px(7, 15, C.night0); px(8, 15, C.night0); px(7, 16, bl ? C.blue3 : C.mint); px(8, 16, C.blue3); px(7, 17, C.night0); px(8, 17, C.night0);
    }
  }

  /* ---------- 장면 속 생활 ---------- */
  var WAIT = { desk: 7000, tool: 5600, tool2: 5200, rack: 4600, board: 4200, meet: 5200, door: 4200, car: 4600, cross_spot: 5200, train_spot: 5200, train_spot2: 4200, home_phone: 4600, event_a: 6000, event_b: 4000, event_c: 5200 };
  function planOf(st) {
    var rk = roomKind(st), pl;
    if (rk === 'bay') pl = ['desk', 'tool', 'tool2', 'board', 'desk', 'rack', 'door', 'desk', 'car', 'home_phone'];
    else if (rk === 'eqroom') pl = ['desk', 'tool', 'rack', 'tool2', 'desk', 'board', 'desk', 'car', 'home_phone'];
    else if (rk === 'office') pl = ['desk', 'board', 'desk', 'tool', 'rack', 'desk', 'tool2', 'car', 'home_phone'];
    else if (rk === 'vendor') pl = ['desk', 'tool', 'rack', 'tool2', 'desk', 'board', 'car', 'desk', 'home_phone'];
    else pl = ['desk', 'meet', 'board', 'desk', 'tool2', 'meet', 'desk', 'tool', 'home_phone'];
    if (st && (st.shift === 'night' || st.shift === 'eve' || st.shift === 'oncall')) pl = pl.concat(['cross_spot', 'car']);
    return pl;
  }
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq) return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'suit') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (dress === 'pt') step = h._at === 'train_spot' ? 'train_spot2' : 'train_spot';
    else if (dress === 'vest') step = h._at === 'event_c' ? 'cross_spot' : 'event_c';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function near(a, h, d) { return a && !a.hidden && Math.abs(a.X - h.X) + Math.abs(a.Y - h.Y) < (d || 60); }
  function afterArrive(host, h, key) {
    var later = function (a, kind, ms) { if (a) setTimeout(function () { host.bubble(a, kind, 1300); }, ms || 700); };
    if (key === 'desk' && Math.random() < 0.7) host.bubble(h, ['doc', 'dots', 'idea'][Math.floor(Math.random() * 3)], 1400);
    if (key === 'board') host.bubble(h, Math.random() < 0.5 ? 'ask' : 'idea', 1300);
    if (key === 'tool' || key === 'tool2') { host.bubble(h, Math.random() < 0.5 ? 'dots' : 'ask', 1300); var cz = (host.crew || []).filter(function (k) { return near(k, h, 50); })[0]; later(cz, 'ask'); }
    if (key === 'rack') host.bubble(h, 'doc', 1300);
    if (key === 'meet') { host.bubble(h, 'ask', 1300); later(host.mate, 'idea'); }
    if (key === 'door') host.bubble(h, 'dots', 1200);
    if (key === 'car') { host.bubble(h, 'bang', 1200); if (near(host.mate, h)) later(host.mate, 'star'); }
    if (key === 'cross_spot') host.bubble(h, Math.random() < 0.5 ? 'bang' : 'ask', 1300);
    if (key === 'train_spot' || key === 'train_spot2') host.bubble(h, 'sweat', 1300);
    if (key === 'home_phone') host.bubble(h, host._zz ? 'sleepy' : 'phone', 1500);
    if (key === 'event_a') host.bubble(h, 'star', 1300);
    if (key === 'event_c') { host.bubble(h, 'bang', 1200); (host.extras || []).slice(0, 2).forEach(function (e, i) { later(e, 'heart', 600 + i * 300); }); }
  }
  function goSpot(host, h, key, wait) {
    var sp = SP[key];
    h.go(sp.X, sp.Y, function () { arrive(h, key); h._until = performance.now() + wait; afterArrive(host, h, key); }, true);
  }
  function roomLife(host, now) {
    if (!host._nk || now > host._nk) {
      host._nk = now + 1800 + Math.random() * 2400;
      var ks = (host.crew || []).filter(function (k) { return !k.hidden; });
      if (ks.length) { var k = ks[Math.floor(Math.random() * ks.length)]; host.bubble(k, ['dots', 'doc', 'idea', 'phone'][Math.floor(Math.random() * 4)], 1400); }
      var ex = (host.extras || []).filter(function (e) { return !e.hidden; });
      if (ex.length && Math.random() < 0.6) { var e = ex[Math.floor(Math.random() * ex.length)]; host.bubble(e, DEF._dress === 'suit' ? 'heart' : DEF._dress === 'pt' ? 'sweat' : 'bang', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pick = [host.manager, host.mate, host.senior, host.student].filter(function (a) { return a && !a.hidden; });
      if (pick.length) {
        var a = pick[Math.floor(Math.random() * pick.length)];
        var kinds = a === host.manager ? ['doc', 'phone', 'ask'] : a === host.mate ? ['music', 'laugh', 'idea'] : a === host.senior ? ['heart', 'laugh', 'star'] : ['note', 'heart', 'sweat'];
        host.bubble(a, kinds[Math.floor(Math.random() * kinds.length)], 1500);
      }
    }
  }
  var CARK = ['taxi', 'c0', 'c1', 'moto', 'taxi', 'c2'];
  function vehicles(host, now, dt) {
    var bus = host.bus;
    if (bus.mode === 'drive') {
      var before = bus.X;
      bus.X += bus.speed * dt;
      if (!bus.stopped && before + 23 < STOPX && bus.X + 23 >= STOPX) { bus.mode = 'stop'; bus.t = now + 2600; bus.stopped = true; }
      if (bus.X > 820) { bus.mode = 'gap'; bus.t = now + 4000 + Math.random() * 6000; }
    }
    else if (bus.mode === 'stop') { if (now > bus.t) bus.mode = 'drive'; }
    else if (bus.mode === 'gap') { if (now > bus.t) { bus.mode = 'drive'; bus.X = -600; bus.stopped = false; } }
    var B = host._busO; if (B) { B.X = Math.round(bus.X); B.hidden = bus.mode === 'gap'; B.key = 5000 + B.X + 23 + 110 + 6; }
    var car = host.car, sp = car.kind === 'moto' ? 0.1 : car.speed;
    car.X -= sp * dt; if (car.X < -640) { car.X = 760 + Math.random() * 400; car.kind = CARK[Math.floor(Math.random() * CARK.length)]; }
    var Cc = host._carO; if (Cc) { Cc.X = Math.round(car.X); Cc.key = 5000 + Cc.X + 11 + 124 + 4; }
  }
  function passers(host, now, dt) {
    (host.passers || []).forEach(function (w) {
      if (w.target) return;
      if (w.wait > 0) return;
      if (Math.abs(w.X - w.to) < 2) { w.hidden = true; w.X = w.from; w.wait = w.run ? 16000 + Math.random() * 9000 : 2000 + Math.random() * 6000; return; }
      w.hidden = false; Walker.prototype.go.call(w, w.to, w.Y);
    });
  }
  /* 까치: 마당 훈련 자리의 새 둘은 까치 그림으로 바꾼다(엔진의 새는 비둘기 하나뿐) */
  var MAG = {
    peck0: ['......kk..', '.....kKKka', 'kkk.kKKk..', 'kKKkKwwKk.', '.kkKwwwwk.', '...kkkkk..', '....s.s...'],
    peck1: ['..........', '..........', 'kkk..kk...', 'kKKkkKKk..', '.kkKwwKKka', '...kkkkk..', '....s.s...'],
    fly0: ['k........k', 'Kk......kK', '.Kk.ww.kK.', '..kKwwKk..', '...kkkk...'],
    fly1: ['..........', 'kkk....kkk', '.KKkwwkKK.', '..kKwwKk..', '...kkkk...']
  };
  var MAGM = { k: C.night0, K: C.night1, w: C.white, a: C.slate2, s: C.slate2 };
  function magpies(host) {
    (host.actors || []).forEach(function (a) {
      if (a.crit !== 'bird' || a._mag || !a.area || a.area[0] !== MAG_AREA[0]) return;
      a._mag = true;
      a._spr0 = function (now) {
        if (this.mode === 'fly' || this.mode === 'back') { var g = Math.floor(now / 90) % 2; return CRITTERS.sprite('mgf' + g, MAG['fly' + g], MAGM, 5, 3); }
        var p = ((now + this.ph) % 1400) < 220 ? 1 : 0; return CRITTERS.sprite('mgp' + p, MAG['peck' + p], MAGM, 5, 6);
      };
    });
  }
  DEF.life = function (host, now, dt) {
    if (!host.bus) return;
    var st = host.state || {};
    if (host._lpk !== undefined && host._lpk !== popKey(st)) repop(host);
    (host.actors || []).forEach(function (a) {
      if (a.wait > 0 && !a.target) a.wait -= dt;
      if (a.step && a.walker) a.step(dt);
      if (a.autoZ && !a._zLock && !(a.pose === 'sit' && !a.target)) a.Z = zAt(a.X, a.Y);
      if (a.walker) a.updKey();
    });
    var h = host.hero;
    if (h && h.target) h._zLock = false;
    heroBrain(host, now);
    vehicles(host, now, dt);
    passers(host, now, dt);
    roomLife(host, now);
    magpies(host);
    if (host.W) follow(host);
  };

  /* ---------- 밖에서 부르는 것 ---------- */
  DEF.setNight = function (on2, host) {
    DEF._night = !!on2;
    if (host) { host.night = false; host.ground = new ISO.Buf(host.W, host.H); ground(host.ground, host.cx, host.cy); host.sig = ''; host.setState(host.state); }
  };
  DEF.setSeason = function (name, host) {
    DEF._season = name && GR[name] ? name : null;
    if (host) { host.ground = new ISO.Buf(host.W, host.H); ground(host.ground, host.cx, host.cy); host.sig = ''; host.setState(host.state); }
  };
  DEF.setDress = function (id, host) {
    DEF._dress = id && ['suit','pt','vest'].indexOf(id) >= 0 ? id : null;
    if (host) { host.sig = ''; host.setState(host.state); if (host.hero) { host.hero._until = 0; host.hero._ext = 0; } repop(host); }
  };
  DEF.onView = function (host) {
    if (tooSmall(host.W, host.H) && host.hero) {
      var t = camFor(host.W, host.H, { X: host.hero.X, Y: host.hero.Y, Z: host.hero.Z || 0 });
      if (t.cx !== host.cx || t.cy !== host.cy) { host.cx = t.cx; host.cy = t.cy; host.ground = new ISO.Buf(host.W, host.H); ground(host.ground, host.cx, host.cy); }
    }
  };
  DEF.decoIcon = function (id) {
    var b = new ISO.Buf(24, 24);
    var put = function (s) {
      if (!s) return;
      if (s.w <= 11 && s.h <= 11) {
        var x1 = (24 - s.w * 2) >> 1, y1 = (24 - s.h * 2) >> 1;
        for (var yy = 0; yy < s.h * 2; yy++) for (var xx = 0; xx < s.w * 2; xx++) { var cc = s.d[(yy >> 1) * s.w + (xx >> 1)]; if (cc) b.d[(y1 + yy) * 24 + x1 + xx] = cc; }
        return;
      }
      var k = (s.w > 22 || s.h > 22) ? 2 : 1, w = Math.ceil(s.w / k), h = Math.ceil(s.h / k), x0 = (24 - w) >> 1, y0 = (24 - h) >> 1;
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var c = 0;
        for (var j = 0; j < k && !c; j++) for (var i = 0; i < k && !c; i++) { var sx = x * k + i, sy = y * k + j; if (sx < s.w && sy < s.h) c = s.d[sy * s.w + sx]; }
        if (c) b.d[(y0 + y) * 24 + x0 + x] = c;
      }
    };
    switch (id) {
      case 'plant': put(plantSpr(2)); break;
      case 'mug': put(mugBigSpr(0)); break;
      case 'kettle': put(kettleSpr()); break;
      case 'lamp': put(deskLampSpr()); break;
      case 'fan': put(fanSpr(1)); break;
      case 'heater': put(heaterSpr(1)); break;
      case 'cushion': put(cushionSpr()); break;
      case 'shoes': put(sneakerSpr()); break;
      case 'bike': put(bikeSpr()); break;
      case 'coffee': put(coffeeSpr()); break;
      case 'mat': put(mat2Spr()); break;
      case 'frame': put(photoFrameSpr()); break;
      case 'shelf': put(bookCase(18, 26)); break;
      case 'blind': put(blindIconSpr()); break;
      case 'bag': put(bigBagSpr()); break;
      default: put(binderSpr(3));
    }
    return b.toCanvas();
  };
  function blindIconSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 10, 2, 12, R.dark, { paint: function (f, u, v) { return f === 'left' && v % 3 === 0 ? C.night3 : null; } }); return P.sprite(); }

  var MAG_AREA = [156, -22, 196, 6];
  DEF.critters = function () {
    var walkKey = function (o) { return band(o.Y) + o.X + o.Y + 0.5; };
    return [
      { kind: 'cat', X: -96, Y: 86, Z: GZ, area: [-112, 83, -74, 90], color: 'gray', key: walkKey },
      { kind: 'cat', X: 164, Y: 196, Z: GZ, area: [158, 180, 172, 214], color: 'amber', key: walkKey },
      { kind: 'cat', X: 60, Y: HY + 62, Z: 0, area: [46, HY + 56, 70, HY + 68], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } }
    ].concat([[-10, 98], [-2, 100], [6, 97]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [-20, 94, 12, 106], key: walkKey }; }))
      .concat([[156, 142], [170, 144]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [146, 138, 192, 150], key: walkKey }; }))
      .concat([[168, -8], [184, -2]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: MAG_AREA.slice(), key: walkKey }; }));
  };
  DEF.size = { w: 200, h: 180 };
  DEF.place = place;
  DEF.panLimit = function () { return 0; };
  DEF.ground = ground; DEF.objects = objects; DEF.signature = signature; DEF.over = over;
  DEF.room = { W: RW, D: HY + HD, GZ: GZ };
  DEF.door = { X: 98, Y: RD + 2, outY: 12 };
  DEF.spots = SP;
  Object.keys(SP).forEach(function (k) { DEF[k] = SP[k]; });
  DEF.DECO = DECO;
  DEF.dressIds = ['suit', 'pt', 'vest'];
  DEF.roles = ['hero', 'student', 'manager', 'mate', 'senior'];
  DEF.parts = function () {
    var o = {};
    ROOMS.forEach(function (k) { o['일터 ' + k] = roomShell(k, {}); });
    o['원룸'] = homeShell('one'); o['가족 집'] = homeShell('fam');
    o['설비'] = toolSpr(0); o['설비 둘째'] = toolSpr(1); o['서비스 구역 장비'] = serviceToolSpr(); o['작은 장비'] = smallToolSpr();
    o['경광 램프 초록'] = beaconSpr('g', 0); o['경광 램프 노랑'] = beaconSpr('y', 0); o['경광 램프 빨강'] = beaconSpr('r', 0);
    o['웨이퍼 용기 선반'] = foupRackY(36); o['방진복 사물함'] = gownLocker(36); o['PM 꼬리표'] = tagsSpr(4); o['공구 카트'] = toolCartSpr();
    o['부품 선반'] = partsShelfY(32, 30); o['평가 로트 선반'] = evalRackSpr(4); o['해석 단말'] = consoleSpr(); o['서비스 공구 상자'] = chestSpr();
    o['하드 케이스'] = hardCaseSpr(); o['회의 탁자'] = confTableSpr(); o['노트북'] = laptopSpr(true); o['출입증'] = badgeSpr(); o['접이식 침대'] = bedFold();
    o['출입증 걸이'] = lanyardRackSpr(); o['출장 가방'] = bigBagSpr(); o['통근 승합차'] = vanSpr(); o['경비실'] = gateSpr(false); o['나무길 아치'] = archSpr('summer', false); o['공장'] = fabSpr('summer', false);
    return o;
  };
  root.SEMI_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
