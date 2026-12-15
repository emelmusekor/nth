/* 배달원 「첫 콜」 장면: 소방 장면(firefighter/scene.js)의 짜임(작은 방 + 큰 방 + 바깥, 사람·생활·행사 날)에 방·바깥·사람을 배달로 바꿨다.
   오른쪽 위 = 일터(state.room: 'street' 솔빛로 골목 가게 넷과 솔빛공원 쉼터 | 'branch' 번개대행 솔빛지사 사무실 | 'shop' 마루치킨 픽업대 뒤 | 'garage' 이륜차 정비소),
   왼쪽 아래 = 사는 곳(state.home: 'one' 하람대 원룸촌 원룸 | 'fam' 부모님 집 내 방 | 'loan' 고지서가 쌓이는 원룸, 8년차 넘어 better 면 소파 있는 원룸).
   바깥 = 일터 오른쪽 마당 자리에 동네 배경(state.zone: alley 먹자골목 간판 줄 | campus 원룸 건물 바깥 계단 | hill 언덕 위 아파트와 비탈길 | market 시장 아치와 좌판)과 오토바이 주차 칸,
   차도·횡단보도·정류장·편의점·솔빛마을 아파트·물결시장·솔빛공원. 옆길 건너 가게 둘은 일터가 골목이 아닐 때 마루치킨·골목 끝 새 가게가 된다.
   이름은 모두 지어낸 것이다. 실존 배달 앱 로고·색 조합·프랜차이즈 간판·글자는 그리지 않는다. 앱 둘은 색으로만 가른다: 달리미 주황, 콜마루 보라.
   사고·넘어진 사람·다친 모습·신호 위반·인도 주행은 그리지 않는다. 오토바이는 차도와 주차 자리에만 있다.
   등급(state.grade) = 거치대 휴대폰 화면의 막대 0~5칸(70 이상이면 별), 손에 남은 콜(state.calls) = 휴대폰 위 빨간 점, 안전(state.safe) = 오토바이 상태(흠집·테이프 거울·바람 빠진 바퀴 / 반짝이는 차체).
   세계 단위 16 = 바닥 한 칸. 일터 X 0~104, Y 0~88(벽 48). 사는 곳 X 0~88, Y 156~228(벽 40). 보도 Y 92~108, 찻길 108~136, 보도 136~152. 땅 Z −8.
   밤(setNight): 방 안은 불이 켜진 그대로, 바깥과 골목 일터는 팔레트에서 한 칸씩 어둡게 하고 간판·가로등·전조등·휴대폰 화면은 밝게 남긴다. */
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
  /* 앱 색: 달리미 주황, 콜마루 보라(팔레트 안의 색) */
  var DAL = { hl: C.amb3, top: C.amb2, left: C.amb1, right: C.amb0, line: C.wood0 };
  var CMR = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night2, line: C.night0 };
  var ORG = { hl: C.amb3, top: C.amb2, left: C.red2, right: C.red1, line: C.red0 };

  var RW = 104, RD = 88, WH = 48, GZ = -8;
  var HY = 156, HW = 88, HD = 72, HWH = 40;
  var SA = 92, RO0 = 108, RO1 = 136, SB = 152;
  var CW0 = 116, CW1 = 132, CWX = 124;
  var SR0 = 206, SR1 = 232;               // 옆길(교차로)
  var YD0 = 112, YD1 = 200;               // 마당(동네 배경 + 오토바이 주차 칸)
  var WALK_A = 102, WALK_B = 145;
  var STOPX = -36;                         // 정류장
  var APT = { X: -172, Y: 6, w: 86, d: 74 }; // 솔빛마을 아파트
  var BB = { x0: -226, x1: 215, y0: -56, y1: 168 };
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
    if (s.isN) return s;
    if (s._nt) return s._nt;
    if (!NMH) { NMH = {}; Object.keys(NM).forEach(function (k) { NMH[ISO.hex(k)] = ISO.hex(NM[k]); }); }
    var d = new Uint32Array(s.d.length);
    for (var i = 0; i < d.length; i++) { var v = s.d[i]; d[i] = v ? (NMH[v] || v) : 0; }
    s._nt = { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut, isN: 1 };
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
  /* 기동대 버스: 큰 흰 버스, 파란 띠 둘, 글자 없음 */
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
  /* 한결시장 입구 아치: 두 기둥과 띠(글자 대신 무늬) */
  function archSpr(se, nt) {
    var P = new ISO.Painter(140);
    [0, 38].forEach(function (x) {
      P.box(x, 0, 0, 4, 4, 30, R.red, { paint: function (f, u, v) { if (f !== 'top' && v % 8 === 0) return C.amb2; return null; } });
    });
    P.box(-3, 0, 30, 48, 4, 9, R.amber, { paint: function (f, u, v) {
      if (f === 'top') return se === 'winter' ? C.white : null;
      if (f === 'left') {
        if (v === 0 || v === 8) return C.red1;
        if (v > 2 && v < 6 && u > 4 && u < 43) { var k = (u - 5) % 6; return k < 4 ? (nt ? C.amb3 : (k === 1 || k === 2 ? C.white : C.amb3)) : null; }
        if (v === 1 || v === 7) return (u % 4 === 0) ? C.red2 : null;
      }
      return null;
    } });
    P.box(14, 0, 39, 16, 4, 4, R.red, { paint: function (f, u, v) { return f === 'left' && v === 2 && u > 2 && u < 13 ? C.amb3 : null; } });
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
  /* 축 방향 상자 도우미: 'X' 는 뒤 벽(Y=0)에 붙어 앞면이 left, 'Y' 는 왼쪽 벽(X=0)에 붙어 앞면이 right.
     pf(면 'F'|'T'|'S', u, v): 앞면 u 는 벽을 따라, 윗면은 (벽 따라, 깊이) */
  function axBox(P, ax) {
    var Y = ax === 'Y';
    return function (x, y, z, w, d, h, ramp, pf) {
      var o = {};
      if (pf) o.paint = function (f, u, v) {
        if (f === (Y ? 'right' : 'left')) return pf('F', u, v);
        if (f === 'top') return Y ? pf('T', v, u) : pf('T', u, v);
        return pf('S', u, v);
      };
      if (Y) P.box(y, x, z, d, w, h, ramp, o); else P.box(x, y, z, w, d, h, ramp, o);
    };
  }
  function coneSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 1, R.dark); P.box(1, 1, 1, 3, 3, 6, R.red, { paint: function (f, u, v) { return f !== 'top' && (v === 3 || v === 4) ? C.white : null; } }); return P.sprite(); }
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
    // 뒤쪽(센터 쪽)
    if (Y < SA) {
      if (X >= SR0 && X < SR1 && Y > -120) {                   // 옆길
        c = asphalt(x, y);
        if ((X === 218 || X === 219) && ((Y >> 3) & 1)) c = C.amb2;
        if (X === SR0 || X === SR1 - 1) c = C.slate3;
        if (win && (X < SR0 + 3 || X > SR1 - 4) && hash(x, y) < 0.5) c = C.white;
        return c;
      }
      if (X >= YD0 && X < YD1 && Y > -34) {                    // 마당: 앞쪽은 오토바이 주차 칸
        if (X === YD1 - 1 || Y === -33) return C.slate2;
        c = ((X >> 4) + (Y >> 4)) & 1 ? C.slate4 : C.slate5;
        if (hash(x, y) < 0.04) c = C.slate3;
        if (Y >= 46 && Y < 90 && X >= 114 && X <= 186 && (X - 114) % 18 === 0) c = C.white;
        if (Y === 46 && X >= 114 && X <= 186) c = C.white;
        if (Y >= 88 && Y < 90 && X > 114 && X < 186) c = C.amb2;
        if (win && smooth(X, Y, 12) > 0.6) c = ((x + y) & 1) ? C.white : C.slate6;
        return c;
      }
      if (X >= -8 && X < YD0 && Y >= -10) return paver(X, Y, true); // 센터 둘레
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
    if (X > -8 && X < 150 && Y > 86 && Y < 110) best = Math.min(best, 150);   // 골목 앞 불빛
    if (X > 108 && X < 190 && Y > 44 && Y < 92) best = Math.min(best, 200);   // 주차 칸 둘레
    if (X > -4 && X < 106 && Y > -4 && Y < 90) best = Math.min(best, 160);    // 골목 일터 간판 불빛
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
  function treeSpr(big, se, v, cherry, nest) {
    var P = new ISO.Painter(160), sc = big ? 2 : 1, trunk = big ? 14 : 9;
    P.box(0, 0, 0, 3, 3, trunk, R.darkwood);
    var rows = se === 'winter' ? BARE : CANOPY, map;
    if (se === 'spring') map = (v % 2 && !cherry) ? { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 } : { k: C.red1, g: C.pink, G: C.pink, H: C.white };
    else if (se === 'fall') map = (cherry || v % 2) ? { k: C.amb0, g: C.amb2, G: C.amb3, H: C.white } : { k: C.amb0, g: C.amb1, G: C.amb2, H: C.amb3 };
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
    if (nest) { // 벌집: 가지에 매달린 회갈색 덩어리(여름엔 크게)
      var big2 = se === 'summer', nw = big2 ? 11 : 7, nh = big2 ? 15 : 10, nx = x0 + Math.floor(W * 0.62), ny = y0 + Math.floor(H * 0.5);
      for (var j = -2; j < nh; j++) for (var k = 0; k < nw; k++) {
        var dx = k - (nw - 1) / 2, dy = j - nh * 0.42, inside = j < 0 ? (k === (nw >> 1)) : (dx * dx / ((nw / 2) * (nw / 2)) + dy * dy / ((nh * 0.6) * (nh * 0.6)) <= 1);
        if (!inside) continue;
        var col = j < 0 ? C.wood1 : (j % 3 === 0 ? C.sand1 : (k < nw / 2 ? C.sand2 : C.sand1));
        if (j === nh - 1) col = C.night1;
        P.b.d[(ny + j) * P.b.w + nx + k] = ISO.hex(col);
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
  /* =====================================================================
     배달 소품: 오토바이(옆모습, 앞이 +X), 거치대 휴대폰, 가게 앞 차양·픽업 선반, 개업 화환, 배터리 교환함
     ===================================================================== */
  var USED = { hl: C.cream, top: C.sand3, left: C.sand2, right: C.sand1, line: C.wood0 };     // 색 바랜 낡은 차체
  var EVW = { hl: C.white, top: C.white, left: C.slate5, right: C.slate4, line: C.slate2 };    // 전기 스쿠터 흰 차체
  var SEATR = { hl: C.slate3, top: C.slate2, left: C.slate1, right: C.slate0, line: C.night0 };
  var JK = { hl: C.slate4, top: C.slate3, left: C.slate2, right: C.slate1, line: C.night0 };   // 바람막이
  /* o = {body, box(ramp|null), stripe, wear 0 반짝 1 보통 2 낡음, ev, rev(앞이 −X), rider{c, C, helm}, mount 0~2, seat, gloves, charger, lamp} */
  function motoS(o) {
    var L = 22, P = new ISO.Painter(96), rev = !!o.rev, body = o.body || R.red, wr = o.wear | 0;
    var XX = function (x, w) { return rev ? L - x - w : x; };
    var B = function (x, y, z, w, d, h, ramp, pf, opt) {
      var op = Object.assign({}, opt || {});
      if (pf) op.paint = function (f, u, v) { return pf(f, f === 'left' && rev ? w - 1 - u : u, v); };
      P.box(XX(x, w), y, z, w, d, h, ramp, op);
    };
    var front = rev ? 'left_' : 'right';  // 앞면(헤드라이트) 쪽 면 이름: 뒤집으면 보이지 않는다
    var wheel = function (cx, flat, wy) {
      var r = 3;
      for (var dz = -r - 1; dz <= r; dz++) for (var dx = -r - 1; dx <= r + 1; dx++) {
        var d2 = dx * dx + dz * dz, lim = r * r + 1;
        if (flat && dz <= -r + 1) lim = (r + 1) * (r + 1) + 1;
        if (d2 > lim || dz < -r - (flat ? 0 : 0)) continue;
        var zz = r + dz - (flat ? 1 : 0); if (zz < 0) continue;
        var c = d2 >= (r - 1) * (r - 1) || zz === 0 ? C.night0 : (d2 <= 1 ? C.slate2 : C.slate4);
        P.dot(XX(cx + dx, 1), wy === undefined ? 2 : wy, zz, c);
      }
    };
    wheel(4, wr === 2); wheel(17, false);
    if (!o.ev) { B(6, 1, 2, 8, 3, 3, R.dark); B(1, 4, 2, 7, 1, 1, MET, null, { noHL: true }); }
    else B(7, 1, 3, 7, 3, 2, R.blue);
    // 뒤 몸통(안장 아래)
    B(2, 0, 5, 11, 4, 6, body, function (f, u, v) {
      if (f === 'left') {
        if (v === 2 && u > 1 && u < 10) return o.stripe || body.right;
        if (wr === 0 && v === 4 && u % 4 === 1) return C.white;
        if (wr === 2 && ((u * 3 + v * 5) % 7 === 0)) return C.sand1;
      }
      return null;
    });
    // 발판·앞 덮개
    B(12, 0, 4, 4, 4, 2, body);
    B(15, 0, 4, 3, 4, 12, body, function (f, u, v) {
      if (f === 'left') {
        if (wr === 2 && v > 2 && v < 9 && (u + v) % 3 === 0) return C.sand1;      // 흠집
        if (wr === 2 && v === 6) return C.slate5;                               // 테이프
        if (wr === 0 && u === 0 && v > 3) return C.white;
        if (v === 9) return o.stripe || body.right;
      }
      if (f === front && v > 8 && v < 11 && u > 0 && u < 3) return o.lamp ? C.white : C.amb3;
      return null;
    });
    B(17, 1, 3, 2, 2, 2, body); // 앞 흙받기
    // 배달통(뒤 짐받이 위)
    if (o.box) B(0, -1, 12, 9, 6, 9, o.box, function (f, u, v) {
      if (f === 'left') { if (v === 4) return C.white; if (v === 8) return o.box.right; if (o.boxLine && v === 2) return o.boxLine; }
      if (f === 'top' && (v === 0 || v === 5)) return o.box.left;
      if (f === 'right' && v === 4) return C.white;
      return null;
    });
    else B(0, 0, 11, 4, 4, 1, MET, null, { noHL: true });
    // 안장(방석)
    B(3, 0, 11, 9, 4, 2, SEATR);
    if (o.seat) B(4, 0, 13, 7, 4, 1, R.amber, function (f, u, v) { return f === 'top' && (u + v) % 2 ? C.red2 : null; });
    // 탄 사람(지나가는 오토바이): 다리·몸·팔·헬멧
    if (o.rider) {
      var rd = o.rider, JR = { hl: rd.c, top: rd.c, left: rd.c, right: rd.C, line: C.night0 }, HR = rd.helm || WHITE;
      B(9, 0, 8, 4, 4, 5, R.night);
      B(8, 1, 13, 4, 3, 8, JR, function (f, u, v) { return f === 'left' && v === 4 && rd.line ? rd.line : null; });
      B(12, 1, 18, 4, 3, 2, JR);
      B(8, 1, 21, 4, 3, 4, HR, function (f, u, v) { return f === front && v > 0 && v < 3 ? C.night1 : (f === 'left' && v === 2 && u > 1 ? C.night1 : null); });
    }
    // 핸들·거울
    B(15, -1, 16, 2, 6, 1, R.dark, null, { noHL: true });
    B(15, -1, 17, 1, 1, 3, R.dark, null, { noHL: true }); B(15, 4, 17, 1, 1, 3, R.dark, null, { noHL: true });
    B(14, -2, 20, 2, 2, 2, MET, function (f) { return wr === 2 && f !== 'top' ? C.white : null; });
    B(14, 4, 20, 2, 2, 2, MET);
    if (wr === 2) { P.dot(XX(14, 1), -1, 21, C.sand2); P.dot(XX(15, 1), -2, 22, C.sand2); }
    if (o.gloves) { B(16, -2, 15, 2, 2, 2, R.dark); B(16, 4, 15, 2, 2, 2, R.dark); }
    if (o.mount) { B(16, 1, 17, 1, o.mount > 1 ? 2 : 1, o.mount > 1 ? 4 : 3, R.dark, null, { noHL: true }); if (o.mount > 1) B(15, 0, 20, 3, 4, 1, R.dark); }
    if (o.charger) B(13, 1, 16, 2, 2, 3, R.dark, function (f, u, v) { return f === 'left' && v === 2 ? C.leaf3 : null; });
    // 바퀴는 맨 앞에서 한 번 더(가까운 쪽)
    wheel(4, wr === 2, 4); wheel(17, false, 4);
    return P.sprite();
  }
  function heroBike(st, nt, lamp) {
    var ride = rideOf(st), sf = safeOf(st), wr = sf < 40 ? 2 : sf >= 70 ? 0 : 1, path = st && st.path;
    var boxR = !on(st, 'bag') ? null : path === 'branch' ? NAVY : path === 'shop' ? R.red : DAL;
    var body = ride === 'used' ? USED : ride === 'ev' ? EVW : DAL;
    if (ride === 'lease' && boxR && boxR !== DAL) body = boxR === NAVY ? R.blue : R.red;
    return motoS({ body: body, box: boxR, stripe: ride === 'ev' ? C.blue2 : ride === 'used' ? C.red1 : C.white, boxLine: on(st, 'twoApps') ? C.lilac : null, wear: ride === 'used' && wr === 0 ? 1 : wr, ev: ride === 'ev', mount: on(st, 'app') || hasDeco(st, 'mount') ? (hasDeco(st, 'mount') ? 2 : 1) : 0, seat: hasDeco(st, 'seat'), gloves: hasDeco(st, 'gloves'), charger: hasDeco(st, 'charger'), lamp: lamp });
  }
  /* 거치대 휴대폰(앞을 보는 판): 등급 막대 5칸, 70 이상이면 위에 별, 남은 콜 수만큼 빨간 점. case 는 앱 색 */
  function phoneSpr(bars, star, calls, fr, cs, mini) {
    var w = mini ? 7 : 8, h = mini ? 10 : 14, top = 8, W = w + 4, H = h + top, b = new ISO.Buf(W, H), x0 = 2, y0 = top;
    var cc = cs || C.amb1, c2 = cs === C.plum ? C.lilac : C.amb2;
    b.rect(x0, y0, w, h, C.night0);
    b.rect(x0 + 1, y0 + 1, w - 2, h - 2, cc);
    b.rect(x0 + 1, y0 + 1, w - 2, 1, c2);
    b.rect(x0 + 2, y0 + 2, w - 4, h - 4, C.night1);
    var sx = x0 + 2, sw = w - 4, n = mini ? 3 : 5, ch = 1, gap = 1;
    for (var i = 0; i < n; i++) {
      var yy = y0 + h - 3 - i * (ch + gap), k = mini ? Math.round(bars * 3 / 5) : bars, filled = i < k;
      var col = filled ? (star && i === n - 1 ? C.amb3 : (cs === C.plum ? C.lilac : C.amb2)) : C.night2;
      b.rect(sx, yy, sw, ch, col);
      if (filled && i === k - 1 && fr % 2 && !mini) b.rect(sx, yy, 1, ch, C.white);
    }
    if (star) { var sxx = x0 - 1, syy = 3, gl = fr % 2 ? C.white : C.amb3; b.px(sxx + 1, syy - 1, gl); b.rect(sxx, syy, 3, 1, gl); b.px(sxx + 1, syy + 1, gl); if (fr % 2) { b.px(sxx - 1, syy, C.amb3); b.px(sxx + 3, syy, C.amb3); } }
    for (var j = 0; j < Math.min(6, calls | 0); j++) {
      var dx = x0 + w - 1 - (j % 3) * 3, dy = 4 - Math.floor(j / 3) * 3, nw = j === (calls | 0) - 1 && fr % 2;
      b.rect(dx - 1, dy, 2, 2, nw ? C.white : C.red2); b.px(dx - 1, dy, nw ? C.red2 : C.pink); b.px(dx, dy + 2, C.red0); b.px(dx - 1, dy + 2, C.red0);
    }
    return { w: W, h: H, d: b.d, ax: (W >> 1), ay: H - 1 };
  }
  /* 가게 앞 차양(뒤 벽에 붙어 앞으로 내민 줄무늬 천) */
  function awnSpr(w, col, se) {
    var P = new ISO.Painter(PS(w, 8, 10));
    P.box(0, 0, 0, w, 7, 2, { hl: C.white, top: col, left: col, right: col, line: C.night0 }, { paint: function (f, u, v) {
      if (f === 'top') return se === 'winter' && v > 1 ? C.white : (((u >> 1) & 1) ? C.white : null);
      if (f === 'left') return ((u >> 1) & 1) ? C.white : null;
      return null;
    } });
    for (var x = 0; x < w; x += 2) P.dot(x, 7, 0, x % 4 ? C.white : col);
    return P.sprite();
  }
  /* 픽업 선반: 스테인리스 작은 선반, 위에 봉투 n 개(종이 봉투·검은 봉투) */
  function pickSpr(n, kind) {
    var P = new ISO.Painter(60);
    [[0, 0], [7, 0], [0, 4], [7, 4]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 8, MET, { noHL: true }); });
    P.box(0, 0, 3, 8, 5, 1, MET, { noHL: true }); P.box(0, 0, 8, 8, 5, 1, MET);
    for (var i = 0; i < n; i++) P.box(1 + i * 3, 1, 9, 3, 3, 4 + (i % 2), i % 2 ? R.dark : BOX, { paint: function (f, u, v) { return f === 'left' && v === 2 ? (kind === 1 ? C.red2 : C.white) : null; } });
    return P.sprite();
  }
  /* 개업 화환: 세 다리 받침에 둥근 꽃판(글자 띠 없음, 빨간·분홍 꽃) */
  function wreathSpr() {
    var P = new ISO.Painter(70);
    P.box(0, 2, 0, 1, 1, 16, R.wood, { noHL: true }); P.box(5, 2, 0, 1, 1, 16, R.wood, { noHL: true }); P.box(2, 0, 0, 1, 1, 14, R.wood, { noHL: true });
    var s = ISO.grid(['...kkkkk...', '.kkrRrprRkk.', 'kprRwRrRwrpk', 'krRrpRrRprRk', 'kRwrRrRrRwrk', 'kprRrRprRrpk', '.kkrRprRrkk.', '...kgGgk...', '....kGk.....', '...kgggk...'], { k: C.leaf0, r: C.red2, R: C.pink, p: C.amb3, w: C.white, g: C.leaf1, G: C.leaf2 });
    P.b.blit(s, P.ox - 4, P.oy - 32);
    return P.sprite();
  }
  /* 배터리 교환함: 칸 여섯, 칸마다 배터리 불빛(대부분 차 있음) */
  function swapSpr(fr) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 12, 7, 24, WHITE, { paint: function (f, u, v) {
      if (f === 'left') {
        if (v < 2) return C.slate3;
        if (v > 19) return v === 21 ? C.blue1 : C.blue2;
        var r = Math.floor((v - 3) / 6), c = Math.floor((u - 1) / 5), lu = (u - 1) % 5, lv = (v - 3) % 6;
        if (u < 1 || u > 10 || r > 2 || lu > 3 || lv > 4) return C.slate5;
        if (lv === 0 || lu === 0 || lu === 3) return C.slate3;
        var i = r * 2 + c, full = i !== 4, blink = i === (fr % 6);
        if (lv === 4) return full ? (blink ? C.white : C.leaf3) : C.red2;
        return full ? C.slate2 : C.night1;
      }
      return null;
    } });
    P.box(-1, -1, 24, 14, 9, 2, R.blue);
    return P.sprite();
  }
  /* 공구 상자(빨강, 두 칸) */
  function toolboxSpr() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 9, 5, 5, R.red, { paint: function (f, u, v) { return f === 'left' && v === 3 ? C.red0 : (f === 'left' && v === 1 && u === 4 ? C.slate5 : null); } });
    P.box(3, 2, 5, 3, 1, 2, R.dark, { noHL: true });
    P.box(10, 1, 0, 5, 1, 1, MET, { noHL: true }); P.box(11, 3, 0, 1, 1, 4, R.dark, { noHL: true });
    return P.sprite();
  }
  /* 점검표 판: 세운 받침에 집게판, 줄마다 확인 표시 */
  function checkBoardSpr() {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 3, 3, 1, R.dark); P.box(1, 1, 1, 1, 1, 12, MET, { noHL: true });
    P.box(-3, 1, 12, 8, 1, 10, PAPER, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (v === 9) return C.slate2;
      if (v % 2 === 1 && v < 8) { if (u === 1) return C.leaf2; if (u > 2 && u < 7) return C.slate4; }
      return null;
    } });
    return P.sprite();
  }
  /* 헬멧 하나(Y 쪽이 앞): 둥근 갓, 앞 가리개 */
  function helmetOn(P, x, y, z, col, shine) {
    var HR = { hl: shine ? C.white : col.hl, top: col.top, left: col.left, right: col.right, line: C.night0 };
    P.box(x, y, z, 6, 6, 4, HR, { paint: function (f, u, v) { if (f === 'left' && v === 1 && u > 0 && u < 5) return C.night1; if (shine && f === 'left' && v === 3 && u === 1) return C.white; return null; } });
    P.box(x + 1, y + 1, z + 4, 4, 4, 1, HR);
  }
  /* 헬멧 걸이(옷걸이 기둥): 바람막이, 위에 헬멧. fresh 가 참이면 새 헬멧(흰색), note 면 감사 쪽지 */
  function helmetHangSpr(fresh, note, rain, noHelm) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 7, 7, 1, R.dark);
    P.box(3, 3, 1, 1, 1, 26, R.dark, { noHL: true });
    P.box(0, 2, 25, 7, 3, 1, R.dark, { noHL: true });
    P.box(0, 2, 9, 7, 3, 15, rain ? R.blue : JK, { paint: function (f, u, v) { if (f === 'left' && v === 10 && !rain) return C.amb2; if (f === 'left' && u === 3 && v > 4) return rain ? C.blue3 : C.slate1; return null; } });
    if (!noHelm) helmetOn(P, 0, 1, 27, fresh ? WHITE : { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2 }, fresh);
    if (note) P.box(5, 5, 14, 2, 1, 3, { hl: C.white, top: C.pink, left: C.pink, right: C.red1, line: C.red1 }, { noHL: true });
    return P.sprite();
  }
  /* 접이식 침대: 낮은 철 틀, 얇은 요, 베개 */
  function foldBedSpr() {
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 20, 34, 2, MET, { noHL: true });
    [[0, 0], [18, 0], [0, 32], [18, 32], [0, 16], [18, 16]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 5, R.dark, { noHL: true }); });
    P.box(0, 0, 5, 20, 34, 2, PAPER);
    P.box(1, 12, 7, 18, 21, 2, R.amber, { paint: function (f, u, v) { return f === 'top' && (u + v) % 7 < 2 ? C.amb3 : null; } });
    P.box(3, 2, 7, 14, 7, 3, WHITE);
    return P.sprite();
  }
  /* 충전 중인 휴대폰: 바닥 받침 위, 불빛이 깜박임 */
  function chargePhoneSpr(fr) {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 5, 8, 1, R.dark, { paint: function (f, u, v) { return f === 'top' ? (u > 0 && u < 4 && v > 0 && v < 7 ? (fr % 2 ? C.blue2 : C.night1) : null) : null; } });
    P.box(5, 3, 0, 6, 1, 1, R.dark, { noHL: true }); P.dot(4, 7, 1, fr % 2 ? C.leaf3 : C.leaf1);
    return P.sprite();
  }
  /* 고지서 더미: n 장(0~3), 빨간 도장 */
  function billsSpr(n) {
    var P = new ISO.Painter(40);
    for (var i = 0; i < Math.max(1, n); i++) P.box(i % 2, (i * 2) % 3, i, 6, 8, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u > 3 && v < 2) return n ? C.red2 : C.slate4; if (v % 2 === 1 && u > 0 && u < 4) return C.slate4; return null; } });
    return P.sprite();
  }
  function envelopeSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 7, 5, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === v || u === 6 - v) return C.slate4; if (u === 6 && v === 4) return C.blue2; return v === 0 ? C.blue1 : null; } }); return P.sprite(); }
  function spikeSpr() { // 영수증 꽂이
    var P = new ISO.Painter(30);
    P.box(0, 0, 0, 4, 4, 1, R.dark); P.box(1, 1, 1, 1, 1, 7, MET, { noHL: true });
    [2, 4, 6].forEach(function (z, i) { P.box(-1 + (i % 2), 0, z, 5, 4, 1, PAPER, { paint: function (f, u, v) { return f === 'top' && v === 1 && u > 0 ? C.slate4 : null; } }); });
    return P.sprite();
  }
  /* 동네 지도 안내판(쉼터): 세운 판, 앞면(+Y)에 지도 */
  function mapBoardSpr(fn) {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 1, 1, 10, R.dark, { noHL: true }); P.box(17, 0, 0, 1, 1, 10, R.dark, { noHL: true });
    P.box(-1, 0, 10, 20, 2, 14, R.wood, { paint: function (f, u, v) { if (f === 'left' && u > 0 && u < 19 && v > 0 && v < 13) return fn(u - 1, v - 1, 18, 12); return null; } });
    P.box(-2, -1, 24, 22, 4, 2, R.darkwood);
    return P.sprite();
  }
  /* 가상 동네 지도(글자 없음): 길, 공원, 강, 우리 쉼터 핀 */
  function townMapFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    var y = H - 1 - v, rv = Math.floor(H * 0.8 - u * 0.25);
    if (y >= rv && y < rv + 2) return C.blue2;
    if (u === (W >> 1) || y === (H >> 1)) return C.amb3;
    if (u % 5 === 2 || y % 4 === 1) return C.white;
    if (Math.abs(u - (W >> 1) + 3) <= 1 && Math.abs(y - (H >> 1) - 2) <= 1) return C.red2;
    var h = hash(Math.floor(u / 5) * 3, Math.floor(y / 4) * 7);
    return h < 0.2 ? C.leaf2 : h > 0.85 ? C.pink : (h < 0.5 ? C.sand3 : C.cream);
  }
  /* 긴 의자(Y 방향) */
  function benchYSpr(len, se) {
    var P = new ISO.Painter(PS(8, len, 16));
    [2, len - 4].forEach(function (y) { P.box(1, y, 0, 4, 2, 5, R.dark); });
    P.box(0, 0, 5, 6, len, 2, se === 'winter' ? WHITE : R.wood, { paint: function (f, u, v) { return f === 'top' && v % 5 === 0 ? C.wood2 : null; } });
    P.box(-1, 0, 7, 2, len, 7, se === 'winter' ? WHITE : R.wood, { paint: function (f, u, v) { return f === 'right' && v === 3 ? C.wood2 : null; } });
    return P.sprite();
  }
  /* 둥근 쉼터 탁자와 장부 */
  function restTableSpr(cup) {
    var P = new ISO.Painter(60);
    P.box(4, 4, 0, 2, 2, 9, MET, { noHL: true }); P.box(2, 2, 0, 6, 6, 1, R.dark);
    P.box(0, 0, 9, 10, 10, 1, WHITE);
    P.box(2, 2, 10, 5, 4, 1, R.blue, { paint: function (f, u, v) { return f === 'top' && u === 2 ? C.white : null; } });
    if (cup) P.box(7, 6, 10, 2, 2, 3, CMR, { paint: function (f, u, v) { return f === 'left' && v === 1 ? C.white : null; } });
    return P.sprite();
  }
  /* 타이어 더미 */
  function tiresSpr(n) {
    var P = new ISO.Painter(60);
    for (var i = 0; i < n; i++) P.box(0, 0, i * 3, 9, 9, 3, R.dark, { paint: function (f, u, v) { if (f === 'top') { var d = Math.max(Math.abs(u - 4), Math.abs(v - 4)); return d < 2 ? C.slate1 : d < 3 ? C.slate3 : null; } return v === 1 ? C.slate3 : null; } });
    return P.sprite();
  }
  /* 정비 리프트(낮은 판) 위 오토바이 */
  function liftSpr(st) {
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 30, 10, 2, R.amber, { paint: function (f, u, v) { return f === 'left' && (u >> 1) % 2 ? C.night0 : null; } });
    P.box(4, 2, 2, 22, 6, 6, R.dark, { paint: function (f, u, v) { return f === 'left' && v % 2 ? C.slate2 : null; } });
    P.box(2, 1, 8, 26, 8, 2, R.amber);
    P.blit(motoS({ body: R.blue, box: null, wear: 1 }), 4, 3, 10);
    return P.sprite();
  }
  /* 튀김기: 스테인리스 몸통, 기름 통 둘(바구니 손잡이), 아래 불빛 */
  function fryerSpr(fr) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 18, 10, 12, MET, { paint: function (f, u, v) { if (f === 'left') { if (v === 3 && (u === 4 || u === 13)) return fr % 2 ? C.red2 : C.amb2; if (v === 8) return C.slate2; } return null; } });
    [1, 10].forEach(function (x) { P.box(x, 1, 12, 7, 7, 1, R.dark, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 6 && v > 0 && v < 6 ? ((u + v + fr) % 4 ? C.amb1 : C.amb2) : null; } }); P.box(x + 2, 4, 13, 3, 3, 2, MET, { noHL: true }); P.box(x + 3, 7, 13, 1, 4, 1, R.dark, { noHL: true }); });
    return P.sprite();
  }
  /* 포장대: 스테인리스 탁자 위 치킨 상자 더미, 무 통, 봉투 */
  function packTableSpr() {
    var P = new ISO.Painter(100);
    [[0, 0], [22, 0], [0, 10], [22, 10]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 10, MET, { noHL: true }); });
    P.box(0, 0, 4, 24, 12, 1, MET, { noHL: true });
    P.box(0, 0, 10, 24, 12, 2, MET);
    for (var i = 0; i < 3; i++) P.box(2, 2 + i, 12 + i * 3, 9, 7, 3, R.red, { paint: function (f, u, v) { return f === 'top' ? (u === 4 ? C.white : null) : (v === 1 ? C.white : null); } });
    P.box(14, 2, 12, 4, 4, 3, WHITE); P.box(14, 7, 12, 4, 4, 3, WHITE, { paint: function (f) { return f === 'top' ? C.amb3 : null; } });
    P.box(19, 3, 12, 4, 6, 6, BOX, { paint: function (f, u, v) { return f === 'left' && v === 4 ? C.red2 : null; } });
    return P.sprite();
  }
  /* 주문 태블릿(세운 판): 주문 줄 n, 새 줄은 깜박 */
  function tabletSpr(n, fr) {
    var P = new ISO.Painter(50);
    P.box(2, 2, 0, 3, 3, 1, R.dark); P.box(3, 3, 1, 1, 1, 4, R.dark, { noHL: true });
    P.box(0, 3, 5, 9, 1, 7, R.dark, { paint: function (f, u, v) {
      if (f !== 'left' || u === 0 || u === 8 || v === 0 || v === 6) return null;
      var r = 5 - v; if (r < 0) return C.blue1;
      if (r < n) return (r === n - 1 && fr % 2) ? C.white : (u < 3 ? C.amb2 : C.slate5);
      return C.night1;
    } });
    return P.sprite();
  }
  /* 배달 가방 걸이(왼쪽 벽에 붙음): 보온 가방 셋(주황·보라·빨강) */
  function bagHookSpr() {
    var P = new ISO.Painter(70);
    P.box(0, 0, 22, 2, 26, 2, R.darkwood);
    [[2, DAL], [11, CMR], [19, R.red]].forEach(function (b) { P.box(0, b[0], 26, 1, 1, 2, MET, { noHL: true }); P.box(0, b[0] - 2, 12, 5, 6, 12, b[1], { paint: function (f, u, v) { return f === 'right' && v === 5 ? C.white : null; } }); });
    return P.sprite();
  }
  /* 배터리·휴대폰 충전 선반(지사): 선반 칸마다 충전기와 불빛 */
  function chargeRackSpr(fr) {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 30, 6, 2, R.slate);
    P.box(0, 0, 10, 30, 6, 1, R.slate); P.box(0, 0, 0, 1, 6, 18, R.slate); P.box(29, 0, 0, 1, 6, 18, R.slate); P.box(0, 0, 18, 30, 6, 1, R.slate);
    for (var i = 0; i < 6; i++) {
      var x = 2 + i * 5, lit = (i + fr) % 7 !== 0;
      P.box(x, 1, 2, 3, 4, 6, i % 2 ? R.dark : R.blue, { paint: function (f, u, v) { return f === 'left' && v === 4 ? (lit ? C.leaf3 : C.red2) : null; } });
      P.box(x, 2, 11, 3, 2, 5, R.dark, { paint: function (f, u, v) { return f === 'left' && v > 0 && v < 4 ? (lit ? C.blue2 : C.night1) : null; } });
    }
    return P.sprite();
  }
  /* 헬멧 선반(왼쪽 벽, Y 방향): 두 칸에 색색 헬멧 */
  function helmetShelfY(len) {
    var P = new ISO.Painter(PS(9, len, 44));
    P.box(0, 0, 0, 2, len, 30, R.darkwood);
    [0, 13, 26].forEach(function (z) { P.box(0, 0, z, 9, len, 1, R.wood); });
    var cols = [DAL, CMR, NAVY, WHITE, R.red, DAL];
    for (var y = 1, i = 0; y < len - 6; y += 8, i++) { helmetOn(P, 2, y, 1, cols[i % cols.length], i === 3); helmetOn(P, 2, y + 2, 14, cols[(i + 3) % cols.length], false); }
    return P.sprite();
  }
  /* 큰 화면 판(벽에 거는 배차 모니터): 지도 무늬 위 오토바이 점이 움직인다 */
  function dispatchFn(fr, k) {
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate1;
      var gu = u - 2, gy = H - 1 - v - 2, iw = W - 4, ih = H - 4;
      for (var i = 0; i < 4; i++) {
        var t = ((fr + i * 5 + k * 3) % 20) / 20, px = Math.round((i % 2 ? t : 1 - t) * (iw - 2)), py = Math.round(((i * 0.23 + k * 0.17) % 1) * (ih - 2));
        if (Math.abs(gu - px) <= 0 && Math.abs(gy - py) <= 0) return i % 2 ? C.lilac : C.amb3;
      }
      if (gu % 6 === 2 || gy % 5 === 2) return C.slate2;
      if (Math.abs(gu - (iw >> 1)) < 1) return C.blue2;
      var h = hash(Math.floor(gu / 6) + k * 9, Math.floor(gy / 5));
      return h < 0.15 ? C.board2 : h > 0.88 ? C.red1 : C.night1;
    };
  }
  /* 라이더 이름 자석판: 칸마다 이름표 자석(글자 없음, 색 띠) n 개 */
  function magnetFn(n) {
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
      var y = H - 1 - v;
      if (y < 3) return y === 1 ? C.blue1 : C.slate5;
      var cw = Math.floor((W - 2) / 4), c = Math.floor((u - 1) / cw), lu = (u - 1) % cw, r = Math.floor((y - 3) / 3), ly = (y - 3) % 3;
      if (lu === cw - 1) return C.slate4;
      var i = r * 4 + c;
      if (i < n && ly < 2 && lu > 0 && lu < cw - 2) return lu < 2 ? [C.amb2, C.lilac, C.red2, C.blue2, C.leaf2][i % 5] : C.white;
      return C.white;
    };
  }
  /* 정비 공구 벽(구멍판): 렌치·드라이버 모양 */
  function pegFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var y = H - 1 - v, c = Math.floor((u - 2) / 5), lu = (u - 2) % 5;
    if (y > 2 && y < 12 && lu === 2 && c >= 0) return [C.slate4, C.red2, C.slate4, C.amb2, C.blue2, C.slate4][c % 6];
    if (y === 3 && lu > 0 && lu < 4 && c % 2 === 0) return C.slate5;
    if (y > 14 && y < H - 3 && (u * 3 + y) % 9 === 0) return C.slate3;
    if ((u + y) % 3 === 0 && u % 3 === 0) return C.sand1;
    return C.sand2;
  }
  /* 메뉴 사진판(글자 없음): 치킨 그림 칸 셋 */
  function menuFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    var y = H - 1 - v, c = Math.floor((u - 1) / 7), lu = (u - 1) % 7;
    if (lu === 6 || y < 2) return C.red1;
    var cx = lu - 3, cy = y - 5;
    if (cx * cx + cy * cy < 6) return (cx + cy) % 3 ? C.amb1 : C.amb2;
    if (y === 9 && lu > 0 && lu < 6) return C.white;
    return c === 1 ? C.red2 : C.night1;
  }
  /* 메모판(정산 메모): 노란 쪽지 셋 */
  function memoFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood2;
    var y = H - 1 - v;
    if (u > 1 && u < 6 && y > 1 && y < 6) return y === 5 ? C.amb2 : (y % 2 ? C.slate3 : C.amb3);
    if (u > 6 && u < 11 && y > 3 && y < 8) return y === 7 ? C.pink : (y % 2 ? C.slate3 : C.white);
    return C.sand2;
  }
  /* 무사고 배지 액자: 금색 별 */
  function badgeFn(u, v, W, H) {
    var cx = u - (W >> 1), cy = v - (H >> 1), d = Math.abs(cx) + Math.abs(cy);
    if (d <= 1 || (Math.abs(cx) <= 2 && cy === 0) || (Math.abs(cy) <= 2 && cx === 0)) return C.amb3;
    if (d === 2) return C.amb1;
    return C.blue1;
  }
  /* 물웅덩이·얼음(바닥에 깔림) */
  function puddleSpr(ice) {
    var rows = ['...kkkkkk.....', '.kkbbBbbbkk...', 'kbbBwbbbbbbkk.', 'kbbbbbbBbbbbbk', '.kkbbbbbbbbkk.', '...kkkkkkk....'];
    return ISO.grid(rows, ice ? { k: C.slate5, b: C.slate6, B: C.white, w: C.white } : { k: C.slate3, b: C.blue1, B: C.blue2, w: C.blue3 }, 7, 3);
  }
  function cicadaSpr() { return ISO.grid(['.kk.', 'kwwk', 'kgGk', 'kgGk', '.kk.'], { k: C.night0, w: C.slate5, g: C.leaf1, G: C.wood2 }, 2, 4); }
  function bottleSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 2, 2, 5, R.blue, { paint: function (f, u, v) { return f !== 'top' && v === 2 ? C.white : (f !== 'top' && v > 2 ? C.blue3 : null); } }); P.box(0, 0, 5, 2, 2, 1, WHITE); return P.sprite(); }
  /* 작은 간판판(내 정비소): 기둥 위 색판, 렌치 무늬 */
  function smallSignSpr(nt) {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 1, 1, 20, R.dark, { noHL: true });
    P.box(-5, 0, 20, 12, 2, 9, R.blue, { paint: function (f, u, v) { if (f !== 'left') return null; if (u === 0 || u === 11 || v === 0 || v === 8) return C.amb2; if ((u - 2 === v || (u === 9 && v > 4)) && v > 1 && v < 7) return nt ? C.amb3 : C.white; return null; } });
    return P.sprite();
  }
  /* 바깥 배치(세계 좌표, 땅 높이) */
  var WALLB = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
  var BRICK = { hl: C.pink, top: C.red2, left: C.red1, right: C.red0, line: C.night0 };
  var GREYB = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
  var CREAMB = { hl: C.white, top: C.sand3, left: C.cream, right: C.sand3, line: C.sand0 };
  var STONE = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var BUILD = [
    { id: 'conv', X: -82, Y: 48, k: -2500, lit: 1, o: { w: 42, d: 36, h: 28, ramp: WHITE, fl: 22, seed: 3, store: 'L', sign: C.blue1, awn: C.blue2, roofC: C.slate4, ac: 1 } },
    { id: 'apt5', X: APT.X, Y: APT.Y, k: -2510, o: { w: APT.w, d: APT.d, h: 112, ramp: CREAMB, fl: 16, seed: 5, apt: 1, tank: 1, ent: 37, roofC: C.slate3 } },
    { id: 'villaL', X: -268, Y: 22, k: -2520, o: { w: 80, d: 58, h: 52, ramp: BRICK, fl: 18, seed: 6, roofC: C.slate3 } },
    { id: 'bldgL', X: -362, Y: 28, k: -2530, o: { w: 84, d: 52, h: 66, ramp: GREYB, fl: 22, seed: 7, store: 'L', sign: C.blue1, awn: C.amb2 } },
    { id: 'villa2', X: -330, Y: 168, k: 7990, o: { w: 96, d: 64, h: 50, ramp: WALLB, fl: 25, seed: 14, roofC: C.slate3 } },
    { id: 'apt', X: 372, Y: 166, k: 10000 + 470 + 216 - 40, o: { w: 100, d: 50, h: 96, ramp: GREYB, fl: 16, seed: 16, apt: 1, tank: 1 } },
    { id: 'apt2', X: 214, Y: 290, k: 10000 + 470 + 40, o: { w: 90, d: 46, h: 80, ramp: CREAMB, fl: 16, seed: 17, apt: 1 } }
  ];
  /* 옆길 건너 가게 둘: 일터가 골목이 아니면 마루치킨(빨간 차양)·골목 끝 새 가게(분홍 차양) */
  var SHOPS_OUT = [
    { id: 'shopA', X: 242, Y: 18, k: -2490, o: { w: 62, d: 64, h: 40, ramp: CREAMB, fl: 22, seed: 8, store: 'L', roofC: C.slate3 } },
    { id: 'shopB', X: 318, Y: 30, k: -2480, o: { w: 76, d: 54, h: 44, ramp: CREAMB, fl: 22, seed: 9, store: 'L' } }
  ];
  var OUT1 = { X: 266, Y: 88 }, OUT2 = { X: 352, Y: 88 };
  function outShopLook(rk) {
    if (rk === 'street') return [{ sign: C.amb2, awn: C.blue2 }, { sign: C.blue1, awn: C.leaf2 }];
    if (rk === 'shop') return [{ sign: C.amb2, awn: C.blue2 }, { sign: C.pink, awn: C.pink }];
    return [{ sign: C.red2, awn: C.red2 }, { sign: C.pink, awn: C.pink }];
  }
  var YARD_TREES = [[-30, -30, 0], [66, -40, 1], [-200, -30, 1], [-300, -20, 0], [270, -30, 1], [360, -10, 0], [-150, 248, 1], [124, 250, 0], [-60, 250, 0], [-260, 252, 0], [-420, 180, 1], [-380, 260, 0], [520, 20, 1]];
  var MOUNTS = [{ id: 'mt1', x: -170, y: -34, v: 1 }, { id: 'mt2', x: 14, y: -54, v: 4 }, { id: 'mt3', x: 150, y: -22, v: 2 }];
  var STALLS = [[140, 168, 0], [140, 186, 1], [140, 204, 2], [178, 172, 3], [178, 190, 4]];
  var STALL_LOOK = [[R.red, [R.red, R.amber, R.green]], [R.blue, [R.green, R.amber, R.cream]], [R.amber, [R.red, R.blue, R.green]], [R.green, [R.amber, R.red, R.cream]], [R.red, [R.blue, R.cream, R.amber]]];

  /* ---------- 동네 배경(마당 뒤쪽) ---------- */
  /* 세로 간판: 기둥에 붙은 색판(글자 없음, 무늬만). 밤에 밝다 */
  function vSignSpr(col, col2, nt) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 1, 1, 12, R.dark, { noHL: true });
    P.box(-1, 0, 12, 3, 4, 20, { hl: C.white, top: col, left: col, right: col2, line: C.night0 }, { paint: function (f, u, v) {
      if (f === 'top') return null;
      if (v % 5 === 2) return nt ? C.white : C.cream;
      if (v % 5 === 3 && u % 2) return nt ? C.amb3 : col2;
      return null;
    } });
    return P.sprite();
  }
  /* 원룸 건물 바깥 계단: 층마다 꺾이는 철계단(+X 쪽 벽에 붙는다) */
  function stairSpr(fl, n) {
    var P = new ISO.Painter(180), RL = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.night0 };
    for (var i = 0; i < n; i++) {
      var z0 = i * fl, up = i % 2 === 0;
      for (var s = 0; s < 6; s++) P.box(0, up ? 4 + s * 4 : 28 - s * 4, z0 + Math.round(s * fl / 6), 6, 4, 1, RL, { noHL: true });
      P.box(0, up ? 28 : 0, z0 + fl - 1, 6, 6, 1, RL);
      P.box(5, 0, z0, 1, 34, 1, RL, { noHL: true });
      P.box(5, 0, z0 + fl - 1 + 4, 1, 34, 1, { hl: C.red2, top: C.red2, left: C.red1, right: C.red0, line: C.red0 }, { noHL: true });
    }
    P.box(5, 0, 0, 1, 1, fl * n + 4, RL, { noHL: true }); P.box(5, 33, 0, 1, 1, fl * n + 4, RL, { noHL: true });
    return P.sprite();
  }
  /* 언덕: 돌 옹벽과 그 위 풀 둔덕 */
  function hillSpr(se) {
    var P = new ISO.Painter(260), g = GR[se] || GR.summer;
    var GRN = { hl: g.light, top: g.base, left: g.dark, right: g.dark, line: C.night0 };
    P.box(0, 0, 0, 90, 40, 26, GRN, { paint: function (f, u, v) { if (f === 'top') return hash(u, v) < 0.08 ? g.dot : (hash(u + 3, v) < 0.2 ? g.light : null); return null; } });
    P.box(0, 40, 0, 90, 4, 16, STONE, { paint: function (f, u, v) { if (f === 'left') { var row = v >> 2, sh = (row % 2) * 3; if (v % 4 === 0 || (u + sh) % 7 === 0) return C.slate2; } if (f === 'top') return se === 'winter' ? C.white : g.base; return null; } });
    P.box(0, 44, 0, 90, 2, 6, STONE);
    return P.sprite();
  }
  /* 비탈길: −Y 쪽으로 올라가는 아스팔트(가운데 노란 줄), 오른쪽 난간 */
  function slopeSpr(se) {
    var P = new ISO.Painter(220), A = { hl: C.slate3, top: C.slate2, left: C.slate1, right: C.slate0, line: C.night0 };
    for (var i = 0; i < 12; i++) {
      var y = 44 - (i + 1) * 4, h = 2 + Math.round(i * 2.1);
      P.box(0, y, 0, 16, 4, h, A, { paint: function (f, u, v) { if (f === 'top') { if (u === 7 || u === 8) return (i % 2) ? C.amb2 : null; if (se === 'winter' && (u < 3 || u > 12)) return C.white; } if (f === 'left') return v % 4 === 0 ? C.slate2 : null; return null; } });
      P.box(16, y, h, 1, 4, 5, MET, { noHL: true });
    }
    return P.sprite();
  }
  /* 단지 문 기둥 둘과 위 띠(글자 없음) */
  function gateSpr(se) {
    var P = new ISO.Painter(120);
    [0, 24].forEach(function (x) { P.box(x, 0, 0, 4, 4, 22, STONE, { paint: function (f, u, v) { return v % 6 === 0 ? C.slate2 : null; } }); });
    P.box(-2, 0, 22, 32, 4, 4, CREAMB, { paint: function (f, u, v) { if (f === 'top' && se === 'winter') return C.white; if (f === 'left' && v === 1 && u > 4 && u < 27) return C.leaf1; return null; } });
    return P.sprite();
  }
  /* 동네별 배경. 반환 = apt 자리 */
  function zoneOf(st) { var z = st && st.zone; return z === 'campus' || z === 'hill' || z === 'market' ? z : 'alley'; }
  function zoneBack(o, st, Q, QL) {
    var z = zoneOf(st);
    if (z === 'alley') {
      Q('zA1', function (se, nt) { return bldgSpr({ w: 38, d: 30, h: 38, ramp: BRICK, fl: 19, seed: 31, store: 'L', sign: C.amb2, awn: C.red2, roofC: C.slate3 }, se, nt); }, 116, -46, -2470);
      Q('zA2', function (se, nt) { return bldgSpr({ w: 40, d: 30, h: 46, ramp: CREAMB, fl: 23, seed: 32, store: 'L', sign: C.lilac, awn: C.leaf2, ac: 1 }, se, nt); }, 160, -42, -2460);
      QL('zS1', function (se, nt) { return vSignSpr(C.red2, C.red1, nt); }, 152, -12, 152 - 12 + 4, [2, 1], { tap: CRITTERS.poke('bell', 'heart') });
      QL('zS2', function (se, nt) { return vSignSpr(C.amb2, C.amb1, nt); }, 198, -8, 198 - 8 + 4, [2, 1], { tap: CRITTERS.poke('bell', 'heart') });
      QL('zS3', function (se, nt) { return vSignSpr(C.lilac, C.plum, nt); }, 114, -12, 114 - 12 + 4, [2, 1]);
      [[132, 4], [140, 6], [170, 6]].forEach(function (p, i) { Q('zSt' + i, function () { return stoolSpr(i % 2 ? R.red : R.blue); }, p[0], p[1], p[0] + p[1] + 1, [2, 1]); });
      Q('zTb', function () { return tableSpr(10, 8, 9, R.red); }, 150, 6, 150 + 6 + 3, [5, 2]);
      return;
    }
    if (z === 'campus') {
      Q('zC1', function (se, nt) { return bldgSpr({ w: 54, d: 40, h: 72, ramp: BRICK, fl: 18, seed: 41, ent: 20, roofC: C.slate3, ac: 1 }, se, nt); }, 118, -52, -2470);
      Q('zC2', function () { return stairSpr(18, 4); }, 172, -48, 172 - 48 + 40, null, { tap: CRITTERS.poke('tap', 'sweat') });
      [[124, -6], [130, -6]].forEach(function (p, i) { Q('zBin' + i, binSpr, p[0], p[1], p[0] + p[1] + 2, [3, 1]); });
      [[184, 6], [190, 10]].forEach(function (p, i) { Q('zBk' + i, bikeSpr, p[0], p[1], p[0] + p[1] + 3, [6, 2], { tap: CRITTERS.poke('bell', 'ring') }); });
      Q('zMb', function () { return ISO.grid(['kkkkkk', 'kwwwwk', 'kwbbwk', 'kwwwwk', 'kkkkkk', '..kk..', '..kk..'], { k: C.night0, w: C.slate5, b: C.slate3 }, 3, 6); }, 164, -4, 164 - 4 + 2, [2, 1]);
      return;
    }
    if (z === 'hill') {
      Q('zH0', function (se) { return hillSpr(se); }, 112, -56, -2440);
      Q('zH1', function (se, nt) { return bldgSpr({ w: 46, d: 36, h: 104, ramp: CREAMB, fl: 16, seed: 51, apt: 1, tank: 1, roofC: C.slate3 }, se, nt); }, 118, -110, -2475);
      Q('zH2', function (se, nt) { return bldgSpr({ w: 40, d: 34, h: 92, ramp: GREYB, fl: 16, seed: 52, apt: 1 }, se, nt); }, 166, -104, -2474);
      Q('zH3', function (se) { return gateSpr(se); }, 140, -10, 140 - 10 + 4, null, { tap: CRITTERS.poke('bell', 'star') });
      Q('zH4', function (se) { return slopeSpr(se); }, 182, -6, 182 - 6 + 30, null, { tap: CRITTERS.poke('pop', 'sweat') });
      return;
    }
    Q('zM0', archSpr, 126, 8, 126 + 8 + 2, null, { tap: CRITTERS.poke('bell', 'heart') });
    [[124, -26, 1], [142, -28, 3], [160, -26, 0], [178, -24, 4]].forEach(function (s, i) { var lk = STALL_LOOK[s[2]]; Q('zMs' + i, function (se) { return stallSpr(lk[0], lk[1], se); }, s[0], s[1], s[0] + s[1] + 6, [8, 3], { tap: CRITTERS.poke('coin', 'heart') }); });
  }
  function aptSpot(st) {
    var z = zoneOf(st);
    if (z === 'campus') return { X: 146, Y: -8 };
    if (z === 'hill') return { X: 152, Y: 0 };
    return { X: APT.X + 43, Y: 88 };
  }
  function outside(o, st) {
    var Q = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: outer(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var QL = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: lit(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var rk = roomKind(st), z = zoneOf(st);
    MOUNTS.forEach(function (m) { if (z === 'hill' && m.id === 'mt3') return; Q(m.id, function (se) { return mountainSpr(se, m.v); }, (m.y - 8) + m.x / 2, (m.y - 8) - m.x / 2, -5000, null); });
    BUILD.forEach(function (b) { Q(b.id, function (se, nt) { return bldgSpr(b.o, se, nt); }, b.X, b.Y, b.k); });
    var lk = outShopLook(rk);
    SHOPS_OUT.forEach(function (b, i) { var oo = Object.assign({}, b.o, lk[i]); Q(b.id + lk[i].sign, function (se, nt) { return bldgSpr(oo, se, nt); }, b.X, b.Y, b.k); });
    zoneBack(o, st, Q, QL);
    YARD_TREES.forEach(function (t, i) { if (t[0] > 100 && t[0] < 210 && t[1] < 20) return; var behind = t[1] < SA && (t[0] < 0 || t[1] < 0) && t[0] < RW + 20; Q('treeY' + i, function (se) { return treeSpr(!!t[2], se, i); }, t[0], t[1], (behind ? -1500 : band(t[1])) + t[0] + t[1] + 3, t[2] ? [11, 4] : [7, 3]); });
    STREET_TREES.forEach(function (t, i) { Q('treeS' + i, function (se) { return treeSpr(i % 3 === 0, se, i + 1, true); }, t[0] - 1, t[1] - 1, band(t[1]) + t[0] + t[1] + 3, [8, 3], { tap: CRITTERS.poke('pop', seasonName() === 'summer' ? 'music' : 'leaf') }); });
    LAMPS.forEach(function (l, i) { Q('lamp' + i, lampSpr, l[0], l[1] - 5, band(l[1]) + l[0] + l[1] + 1, [3, 1]); });
    Q('busstop', busStopSpr, STOPX - 16, 92, 5000 + STOPX - 16 + 92 + 2, null, { tap: CRITTERS.poke('bell', 'ask') });
    var sg1 = Q('sig1', function () { return signalSpr(0, 1); }, 111, 97, 5000 + 111 + 97 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg1.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigA' + ph, function () { return signalSpr(ph, 1); }); };
    var sg2 = Q('sig2', function () { return signalSpr(0, -1); }, 138, 148, 5000 + 138 + 148 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg2.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigB' + ph, function () { return signalSpr(ph, -1); }); };
    Q('post', postboxSpr, -30, 86, -30 + 86 + 2, [3, 1], { tap: CRITTERS.poke('page', 'mail') });
    Q('bedApt', function (se) { return flowerBed(24, se); }, -170, 84, -2400, null);
    Q('bedApt2', function (se) { return flowerBed(24, se); }, -112, 84, -2399, null);
    Q('shrubA', function (se) { return shrubSpr(se, 1); }, 204, 86, 204 + 86, [7, 2]);
    // 물결시장 입구 아치와 좌판
    Q('arch', archSpr, 142, 156, 10000 + 142 + 156 + 2, null, { tap: CRITTERS.poke('bell', 'heart') });
    STALLS.forEach(function (s, i) { var lk2 = STALL_LOOK[s[2]]; Q('stall' + i, function (se) { return stallSpr(lk2[0], lk2[1], se); }, s[0], s[1], 10000 + s[0] + s[1] + 6, [8, 3], { tap: CRITTERS.poke('coin', 'heart') }); });
    // 앞쪽: 자판기, 주차된 차, 솔빛공원(큰 나무, 벤치, 꽃밭, 쉼터 그늘막)
    Q('vend', function (se, nt) { return vendSpr(nt); }, 206, 166, 10000 + 206 + 170, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('carP1', function (se, nt) { return carSpr(R.blue, nt); }, -204, 172, 10000 - 1900, [10, 4]);
    Q('carP2', function (se, nt) { return carSpr(WHITE, nt); }, -182, 206, 10000 - 1890, [10, 4]);
    Q('carP3', function (se, nt) { return carSpr(R.red, nt); }, -40, 248, 10000 - 40 + 248, [10, 4]);
    Q('parkTree', function (se) { return treeSpr(true, se, 3, false); }, -70, 196, 10000 - 70 + 196 + 3, [11, 4], { tap: CRITTERS.poke('pop', 'leaf') });
    Q('benchPk', function (se) { return benchYSpr(16, se); }, -50, 212, 10000 - 50 + 212 + 4, [6, 2], { tap: CRITTERS.poke('soft', 'heart') });
    Q('bedPk', function (se) { return flowerBed(30, se); }, -100, 160, 10000 - 100 + 160 + 1, null);
    Q('waterPk', waterSpr, -30, 204, 10000 - 30 + 204 + 6, [4, 2], { tap: CRITTERS.poke('soft', 'sweat') });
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
      { k: C.wood0, a: C.amb1, O: C.amb3, r: C.amb2 }, 6, 4);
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
  function nightLook(fn) { return function (pose, now) { var s = fn.call(this, pose, now); return DEF._night && outLike(this.X, this.Y) ? nightMap(s) : s; }; }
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
  function shutterFn(u, v, W, H) { // 올려 닫은 차고 셔터 문
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (v < 3) return C.red2;
    if (v > H - 8 && v < H - 3 && u > 2 && u < W - 3) return (u % 6 < 4) ? C.night2 : C.slate4;
    return (v % 3 === 0) ? C.slate3 : C.slate5;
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
     센터·수사팀·기동대·센터장실 물건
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
  function lunchSpr() { // 도시락 상자: 작은 탁자 위 종이 상자와 도시락 더미
    var P = new ISO.Painter(80);
    [[0, 0], [16, 0], [0, 8], [16, 8]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 9, R.dark, { noHL: true }); });
    P.box(0, 0, 9, 18, 10, 2, R.wood);
    P.box(1, 1, 11, 9, 8, 6, BOX, { paint: function (f, u, v) { if (f === 'top' && u === 4) return C.amb2; if (f === 'left' && v === 3 && u > 1 && u < 7) return C.red2; return null; } });
    for (var i = 0; i < 4; i++) P.box(11, 1 + (i % 2) * 4, 11 + Math.floor(i / 2) * 2, 6, 4, 2, WHITE, { paint: function (f, u, v) { return f === 'top' ? (i % 2 ? C.red2 : C.blue2) : (v === 1 ? C.slate5 : null); } });
    return P.sprite();
  }
  function cushionSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 2, 6, R.amber, { paint: function (f, u, v) { return f === 'left' && (v === 2 || v === 3) && u > 0 && u < 5 ? C.amb3 : null; } }); return P.sprite(); }
  /* 옷걸이에 걸린 근무복과 모자 */
  function coatRackSpr() {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 7, 7, 1, R.dark);
    P.box(3, 3, 1, 1, 1, 32, R.dark, { noHL: true });
    P.box(0, 2, 31, 7, 3, 1, R.dark, { noHL: true });
    P.box(0, 2, 14, 7, 3, 16, NAVY, { paint: function (f, u, v) { if (f === 'left' && v > 12 && u > 2 && u < 5) return C.white; if (f === 'left' && v === 10 && u === 2) return C.slate5; if (f === 'left' && v === 11 && u > 0 && u < 7) return C.amb2; if (f === 'left' && (v === 4) && u > 0 && u < 7) return C.night0; return null; } });
    P.box(1, 2, 32, 5, 4, 2, NAVY, { paint: function (f, u, v) { return f === 'left' && v === 0 ? C.night0 : (f === 'left' && u === 2 && v === 1 ? C.amb2 : null); } });
    return P.sprite();
  }
  function examBooksSpr(n) { // 승진 시험 책 더미
    var P = new ISO.Painter(40), cols = [R.red, R.blue, R.amber, R.green, R.plum];
    for (var i = 0; i < n; i++) P.box(i % 2, 0, i * 2, 7, 5, 2, cols[i % cols.length], { paint: function (f, u, v) { return f === 'left' && v === 1 && u > 0 && u < 6 ? C.white : null; } });
    return P.sprite();
  }
  /* =====================================================================
     「첫 콜」 전용: 사는 곳 + 일터(골목 → 지사 | 마루치킨 | 정비소)
     ===================================================================== */
  var ROOMS = ['street', 'branch', 'shop', 'garage'];
  function roomKind(st) { var r = st && st.room; return ROOMS.indexOf(r) >= 0 ? r : 'street'; }
  function homeKind(st) { var h = st && st.home; return h === 'fam' || h === 'loan' ? h : 'one'; }
  var YEARS = [1, 2, 3, 4, 6, 8, 10, 12, 15];
  function stageOf(st) { var s = st && st.stage; if (typeof s === 'number') return Math.max(0, Math.min(8, s)); var y = st && st.year || 1, k = 0; for (var i = 0; i < YEARS.length; i++) if (y >= YEARS[i]) k = i; return k; }
  function yearOf(st) { return st && st.year ? st.year : YEARS[stageOf(st)]; }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  function clampN(v, lo, hi) { v = v | 0; return v < lo ? lo : v > hi ? hi : v; }
  function num(st, k, d) { var v = st && st[k]; return typeof v === 'number' && !isNaN(v) ? v : d; }
  function rideOf(st) { var r = st && st.ride; return r === 'lease' || r === 'ev' ? r : 'used'; }
  function safeOf(st) { return Math.max(0, Math.min(100, num(st, 'safe', 55))); }
  function gradeOf(st) { return Math.max(0, Math.min(100, num(st, 'grade', 50))); }
  function barsOf(st) { return clampN(Math.floor(gradeOf(st) / 20 + 0.0001), 0, 5); }
  function wxOf(st) { var w = st && st.wx; return w === 'rain' || w === 'snow' || w === 'heat' ? w : ''; }
  function betterHome(st) { return homeKind(st) !== 'fam' && on(st, 'better') && yearOf(st) >= 8; }
  var FLOORB = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var FABRIC = { hl: C.slate5, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 };
  var PLUMB = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night2, line: C.night0 };
  /* 밤의 골목 일터: 간판·창 불빛만 밝게, 나머지는 한 칸 어둡게 */
  function dkc(c, nt) { return nt ? (NM[c] || c) : c; }
  function dkr(r, nt) { return nt ? { hl: dkc(r.hl, 1), top: dkc(r.top, 1), left: dkc(r.left, 1), right: dkc(r.right, 1), line: dkc(r.line, 1) } : r; }

  /* ---------- 화면 그림 ---------- */
  function scrOff(u, v) { return ((u - v + 30) % 7 === 0) ? C.night2 : C.night1; }
  function scrSheet(u, v, W, H) { if (v === H - 1) return C.blue1; if (u % 3 === 0 || v % 2 === 0) return C.slate5; return hash(u, v) < 0.18 ? C.blue3 : C.white; }
  function scrDoc(fr) {
    return function (u, v, W, H) { var r = H - 1 - v; if (r === 0) return C.blue1; if (r % 2 === 1) return C.white; var len = 2 + Math.floor(hash(r, fr) * (W - 3)); return u < len ? C.slate4 : C.white; };
  }
  function scrMap(fr) { return dispatchFn(fr, 1); }
  function scrFor(m, f) { if (m === 'doc') return scrDoc(f >> 2); if (m === 'sheet') return scrSheet; if (m === 'map') return scrMap(f); return scrOff; }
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

  /* ---------- 골목 가게 넷(뒤 벽): 마루치킨 · 온기찜닭 · 든든덮밥 · 골목 끝 새 가게 ---------- */
  var SHOPC = [[C.red2, C.red1], [C.amb2, C.amb1], [C.leaf2, C.leaf1], [C.pink, C.red1]];
  function facadeFn(st, nt) {
    var slips = on(st, 'waiting') ? 6 : 2, sg = stageOf(st), newBig = sg >= 2;
    return function (U, v) {
      var i = Math.floor(U / 26), su = U % 26, sc = SHOPC[i] || SHOPC[0];
      if (U < 0 || i > 3) return dkc(C.slate4, nt);
      if (v < 2) return dkc(C.slate2, nt);
      if (su === 0 || su === 25) return dkc(v > 30 ? C.slate4 : C.slate3, nt);
      if (v < 20) {
        var door = su >= 10 && su <= 15, win = (su >= 2 && su <= 8) || (su >= 17 && su <= 23);
        if (door) { if (su === 10 || su === 15 || v === 19) return dkc(C.slate2, nt); if (su === 14 && v === 9) return C.amb2; return nt ? (v > 10 ? C.amb3 : C.amb2) : ((su + v) % 6 === 0 ? C.white : C.blue2); }
        if (win) {
          if (v === 2 || v === 19 || su === 2 || su === 8 || su === 17 || su === 23) return dkc(C.slate2, nt);
          if (i === 3 && su >= 17 && v >= 14 && v <= 17) { var k = Math.floor((su - 18) / 1); if (su >= 18 && su <= 22 && (su - 18) < slips && (v === 17 || v === 16)) return v === 17 ? C.red2 : C.white; if (slips > 5 && su >= 18 && su <= 22 && v === 15) return (su % 2) ? C.white : C.cream; }
          if (v < 7) { if (i === 0) return su % 3 ? C.red1 : C.white; if (i === 1) return su % 4 < 2 ? C.wood2 : C.amb2; if (i === 2) return su % 3 ? C.white : C.leaf1; return su % 4 === 1 ? C.pink : C.cream; }
          if (nt) return (su + v) % 7 === 0 ? C.white : C.amb3;
          return ((su - v + 40) % 9 < 2) ? C.white : (v > 13 ? C.blue3 : C.blue2);
        }
        return dkc(v % 6 === 0 ? sc[1] : C.slate5, nt);
      }
      if (v < 23) return dkc(C.slate1, nt);
      if (v < 32) {
        if (i === 3 && !newBig && (su < 6 || su > 19)) return dkc(C.cream, nt);
        if (v === 23 || v === 31 || su === 1 || su === 24) return nt ? C.amb3 : sc[1];
        var cx = su - 12, cy = v - 27;
        if (i === 0) { if ((cx >= -3 && cx <= 1 && Math.abs(cy) <= 1) || (cx >= 2 && cx <= 3 && Math.abs(cy) <= 2 && cx * cx + cy * cy <= 9)) return C.white; }
        if (i === 1) { if (cy >= -2 && cy <= 1 && Math.abs(cx) <= 3) return cy === 1 ? C.wood1 : C.wood3; if (cy === 2 && (cx === -1 || cx === 1)) return C.white; }
        if (i === 2) { if (cy <= 0 && cy >= -2 && Math.abs(cx) <= 3 - (cy === -2 ? 1 : 0)) return C.white; if (cy === 1 && Math.abs(cx) <= 2) return C.cream; }
        if (i === 3) { if (Math.abs(cx) + Math.abs(cy) <= 2 && (cx === 0 || cy === 0)) return C.amb3; if (newBig && (su === 4 || su === 21) && v % 2) return C.amb3; }
        return nt ? (sc[0] === C.leaf2 ? C.leaf3 : sc[0]) : sc[0];
      }
      // 위층: 벽과 창
      var wall = i % 2 ? C.cream : C.sand3;
      if (v === 32) return dkc(C.slate3, nt);
      if (v > 35 && v < 44 && ((su > 3 && su < 11) || (su > 14 && su < 22))) {
        if (su === 4 || su === 10 || su === 15 || su === 21 || v === 36 || v === 43) return dkc(C.slate2, nt);
        if (nt) return hash(i * 2 + (su > 12 ? 1 : 0), 3) < 0.55 ? C.amb3 : C.night1;
        return v > 40 ? C.blue3 : C.blue2;
      }
      return dkc(v > 45 ? C.slate3 : wall, nt);
    };
  }
  /* ---------- 일터 바닥 ---------- */
  function roomFloor(kind, st, nt) {
    var boss = on(st, 'boss');
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return dkc(C.slate4, kind === 'street' && nt); if (u % 16 === 0) return dkc(f === 'left' ? C.slate2 : C.slate1, kind === 'street' && nt); return null; }
      var X = u - 4, Y = v - 4, h;
      if (X < 0 || Y < 0) return dkc(C.slate4, kind === 'street' && nt);
      h = hash(X, Y);
      if (kind === 'street') {
        var c;
        if (Y < 24) { c = (X & 7) === 0 || (Y & 7) === 0 ? C.slate3 : (((X >> 3) + (Y >> 3)) & 1 ? C.sand2 : C.sand3); if (Y === 22 || Y === 23) c = C.slate3; }
        else if (X < 42 && Y > 34) { c = Y % 4 === 0 ? C.wood2 : (((Y >> 2) + (X >> 4)) & 1 ? C.wood3 : C.wood4); if (X === 41) c = C.wood1; }
        else { c = h < 0.06 ? C.slate1 : h > 0.95 ? C.slate3 : C.slate2; if (Y < 46 && Y > 26 && X > 44 && (X - 46) % 24 === 0) c = C.white; if (Y > 48 && Y < 70 && X > 50 && (X - 52) % 34 === 0) c = C.white; if (Y === 86 || Y === 87) c = C.amb2; }
        return dkc(c, nt);
      }
      if (kind === 'branch') {
        if (boss) { if (X > 20 && X < 76 && Y > 34 && Y < 72) { if (X === 21 || X === 75 || Y === 35 || Y === 71) return C.amb2; return ((X + Y) % 8 < 2) ? C.red1 : C.red2; } var pk = Math.floor(X / 5); if (X % 5 === 0) return C.wood2; return (pk + (Y >> 4)) % 2 ? C.wood3 : C.wood4; }
        if (X % 12 === 0 || Y % 12 === 0) return C.slate4;
        return (((X / 12 | 0) + (Y / 12 | 0)) & 1) ? C.slate5 : C.slate6;
      }
      if (kind === 'shop') {
        if (Y > 60) return (((X >> 3) + (Y >> 3)) & 1) ? C.sand3 : C.cream;
        if ((X & 7) === 0 || (Y & 7) === 0) return C.slate4;
        return (((X >> 3) + (Y >> 3)) & 1) ? C.red2 : C.white;
      }
      // garage
      if (X >= 8 && X <= 44 && Y >= 28 && Y <= 46) { if (X === 8 || X === 44 || Y === 28 || Y === 46) return C.amb2; if ((X + Y) % 6 === 0 && (X === 9 || X === 43 || Y === 29 || Y === 45)) return C.night0; }
      if (smooth(X + 40, Y + 9, 7) > 0.72) return h < 0.5 ? C.night1 : C.slate1;
      return h < 0.05 ? C.slate2 : (((X >> 4) + (Y >> 4)) & 1 ? C.slate3 : C.slate4);
    };
  }
  /* ---------- 일터 벽 ---------- */
  function roomDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'branch') { A(90, 36, 7, 7, clockFn); if (on(st, 'boss')) A(4, 14, 30, 22, windowFn(se, nt, C.red1)); }
      else if (kind === 'shop') { A(6, 26, 24, 12, function (u, v, W, H) { if (u === 0 || u === W - 1 || v === 0) return C.slate2; return v % 3 === 0 ? C.slate3 : C.slate4; }); A(90, 38, 7, 7, clockFn); }
      else if (kind === 'garage') { A(4, 12, 56, 28, pegFn); A(92, 38, 7, 7, clockFn); }
    } else {
      if (kind === 'branch') A(30, 14, 30, 22, cityWinFn(se, nt));
      else if (kind === 'shop') A(50, 14, 30, 22, cityWinFn(se, nt));
      else if (kind === 'garage') A(30, 0, 46, 36, shutterFn);
    }
    return D;
  }
  function roomWallPaint(D, side, kind, st) {
    var boss = on(st, 'boss');
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u, L = side === 'L';
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (kind === 'branch') {
        if (boss) { if (v < 3) return C.wood0; if (v < 16) return v === 15 ? C.wood4 : (U % 12 === 0 ? C.wood0 : (L ? C.wood2 : C.wood3)); if (v === 16) return C.amb1; return L ? C.sand3 : C.cream; }
        if (v < 3) return C.slate2;
        if (v < 12) return v === 11 ? C.white : v === 10 ? C.amb2 : (L ? C.night2 : C.night3);
        return L ? C.slate5 : C.slate6;
      }
      if (kind === 'shop') {
        if (v < 3) return C.slate2;
        if (v < 14) return (U % 4 === 0 || v % 4 === 0) ? C.slate5 : C.white;
        if (v < 17) return boss ? (v === 15 ? C.blue2 : C.blue1) : (v === 15 ? C.red2 : C.red1);
        if (v > WH - 4) return C.slate4;
        return (U % 6 === 0 || v % 6 === 0) ? C.slate5 : (L ? C.slate6 : C.white);
      }
      if (v < 3) return C.slate1;
      if (v < 10) return v === 9 ? C.amb2 : (L ? C.slate3 : C.slate4);
      if (v % 8 === 0 || (U + (v >> 3) * 6) % 12 === 0) return L ? C.slate3 : C.slate4;
      return L ? C.slate4 : C.slate5;
    };
  }
  function roomShell(kind, st) {
    st = st || {};
    var P = new ISO.Painter(440), nt = !!DEF._night, se = seasonName();
    if (kind === 'street') {
      P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, dkr(FLOORB, nt), { paint: roomFloor(kind, st, nt), noHL: true });
      var fa = facadeFn(st, nt);
      P.box(-4, -4, 0, RW + 8, 4, WH, dkr({ hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 }, nt), { paint: function (f, u, v) { if (f === 'left') return fa(u - 4, v); if (f === 'top') return se === 'winter' ? dkc(C.white, nt) : null; return null; } });
      var g = GR[se] || GR.summer, HG = { hl: g.light, top: g.base, left: g.dark, right: g.dark, line: C.night0 };
      P.box(-4, 0, 0, 4, RD + 4, 9, dkr(STONE, nt), { paint: function (f, u, v) { return f !== 'top' && (v % 3 === 0 || (u + (v >> 2) * 3) % 6 === 0) ? dkc(C.slate2, nt) : null; } });
      P.box(-4, 0, 9, 4, RD + 4, 5, dkr(HG, nt), { paint: function (f, u, v) { if (se === 'winter' && f === 'top') return dkc(C.white, nt); if (se === 'spring' && hash(u, v) < 0.15) return dkc(C.pink, nt); if (se === 'fall' && hash(u, v) < 0.25) return dkc(C.amb2, nt); return null; } });
      return P.sprite();
    }
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(kind, st, false), noHL: true });
    var WR = kind === 'branch' && on(st, 'boss') ? { hl: C.white, top: C.cream, left: C.wood3, right: C.wood2, line: C.wood0 } : { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
    P.box(-4, -4, 0, RW + 8, 4, WH, WR, { paint: roomWallPaint(roomDecals('R', kind, st), 'R', kind, st) });
    P.box(-4, 0, 0, 4, RD + 4, WH, WR, { paint: roomWallPaint(roomDecals('L', kind, st), 'L', kind, st) });
    return P.sprite();
  }

  /* ---------- 사는 곳 바닥·벽 ---------- */
  function homeFloor(kind, better) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4;
      if (X < 0 || Y < 0) return C.slate4;
      if (X >= 72 && Y >= 46 && Y < 70) return (((X >> 2) + (Y >> 2)) & 1) ? C.slate5 : C.slate6;   // 현관
      if (X === 71 && Y >= 46 && Y < 70) return C.slate3;
      if (kind === 'fam') {
        if (X > 26 && X < 66 && Y > 26 && Y < 56) { if (X === 27 || X === 65 || Y === 27 || Y === 55) return C.blue1; return ((X + Y) % 6 < 3) ? C.blue3 : C.cream; }
        var pk = Math.floor(Y / 4); if (Y % 4 === 0 || (X + pk * 13) % 24 === 0) return C.wood2; return pk % 2 ? C.wood3 : C.wood4;
      }
      if (better && X > 30 && X < 66 && Y > 24 && Y < 56) { if (X === 31 || X === 65 || Y === 25 || Y === 55) return C.amb1; return ((X >> 2) + (Y >> 2)) % 2 ? C.amb2 : C.amb3; }
      if (!better && X > 30 && X < 60 && Y > 32 && Y < 54) { if (X === 31 || X === 59 || Y === 33 || Y === 53) return C.night1; return ((X >> 2) + (Y >> 2)) % 2 ? C.night2 : C.night3; }
      if (X % 10 === 0) return C.sand2;
      if (hash(X, Y) < 0.012) return C.sand1;
      return ((X / 10 | 0) % 2) ? C.sand3 : C.cream;
    };
  }
  function homeDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'fam') { A(3, 14, 26, 20, windowFn(se, nt, C.amb2)); A(76, 33, 7, 7, clockFn); }
      else { A(4, 16, 22, 18, windowFn(se, nt, kind === 'loan' ? C.slate3 : C.blue1)); A(76, 33, 7, 7, clockFn); }
    } else if (kind === 'fam') A(40, 0, 14, 30, function (u, v, W, H) { if (u === 0 || u === W - 1 || v === H - 1) return C.wood1; if (u === W - 3 && v === 14) return C.amb2; if (u === 1 || u === W - 2 || v === H - 2) return C.wood2; return (v % 8 === 0) ? C.wood2 : C.wood3; });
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
      if (kind === 'fam') { if ((U + (v >> 2)) % 6 === 0 && v % 4 === 1) return side === 'L' ? C.amb2 : C.sand2; return side === 'L' ? C.cream : C.white; }
      if (kind === 'loan' && v > 30 && (U * 7 + v * 3) % 23 === 0) return C.slate5;
      if (v < 10) return v === 9 ? C.white : (side === 'L' ? C.slate4 : C.slate5);
      return side === 'L' ? C.slate6 : C.white;
    };
  }
  function homeShell(kind, st) {
    var P = new ISO.Painter(420), WR = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
    P.box(-4, -4, GZ, HW + 8, HD + 8, -GZ, FLOORB, { paint: homeFloor(kind, betterHome(st)), noHL: true });
    P.box(-4, -4, 0, HW + 8, 4, HWH, WR, { paint: homeWallPaint(homeDecals('R', kind, st), 'R', kind) });
    P.box(-4, 0, 0, 4, HD + 4, HWH, WR, { paint: homeWallPaint(homeDecals('L', kind, st), 'L', kind) });
    return P.sprite();
  }
  /* ---------- 산 물건(DECO): 오토바이·사는 곳 ---------- */
  var DECO = {};
  ['helmet', 'gloves', 'raincoat', 'mount', 'seat', 'charger', 'boots'].forEach(function (k) { DECO[k] = { slot: 'bike' }; });
  ['fan', 'heater', 'plant', 'kettle', 'lamp', 'shelf'].forEach(function (k) { DECO[k] = { slot: 'home' }; });
  function rainBootsSpr() { var P = new ISO.Painter(40); [0, 4].forEach(function (y) { P.box(0, y, 0, 5, 3, 2, R.blue); P.box(0, y, 2, 3, 3, 6, R.blue, { paint: function (f, u, v) { return f === 'left' && v === 4 ? C.blue3 : null; } }); }); return P.sprite(); }
  function stoolSpr2(col) { var P = new ISO.Painter(40); P.box(1, 1, 0, 1, 1, 6, MET, { noHL: true }); P.box(3, 3, 0, 1, 1, 6, MET, { noHL: true }); P.box(0, 0, 6, 5, 5, 2, col); return P.sprite(); }
  function poleSpr(fr) { // 공용 충전기 기둥: 화면과 줄
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 5, 4, 20, WHITE, { paint: function (f, u, v) { if (f === 'left' && v > 12 && v < 18 && u > 0 && u < 4) return fr % 2 ? C.blue2 : C.blue3; if (f === 'left' && v === 8 && u === 2) return C.leaf3; return null; } });
    P.box(-1, -1, 20, 7, 6, 1, R.blue); P.box(5, 2, 4, 3, 1, 1, R.dark, { noHL: true });
    return P.sprite();
  }
  function counterSpr2(len, boss) { // 픽업 계산대: 크림 앞판에 띠(마루치킨 빨강, 내 가게는 파랑)
    var P = new ISO.Painter(PS(len, 8, 24)), band = boss ? R.blue : R.red;
    P.box(0, 0, 0, len, 7, 12, { hl: C.white, top: C.wood3, left: C.cream, right: C.sand3, line: C.wood0 }, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 7 || v === 8) return band.left; if (v === 9) return C.white; if (v === 0) return C.slate3; if (u % 13 === 0) return C.sand3; }
      if (f === 'right' && (v === 7 || v === 8)) return band.right;
      return null;
    } });
    P.box(-1, -1, 12, len + 2, 9, 1, R.wood);
    for (var i = 0; i < 3; i++) P.box(len - 24 + i * 5, 2, 13, 4, 4, 5 + (i % 2), i === 1 ? R.dark : BOX, { paint: function (f, u, v) { return f === 'left' && v === 2 ? (boss ? C.blue2 : C.red2) : null; } });
    return P.sprite();
  }
  function canopySpr(len, boss, se) { // 픽업창 차양
    var P = new ISO.Painter(PS(len, 8, 30)), col = boss ? C.blue1 : C.red2;
    [0, len - 1].forEach(function (x) { P.box(x, 6, 0, 1, 1, 26, MET, { noHL: true }); });
    P.box(0, 0, 26, len, 7, 2, { hl: C.white, top: col, left: col, right: col, line: C.night0 }, { paint: function (f, u, v) { if (f === 'top' && se === 'winter' && v > 1) return C.white; return ((u >> 1) & 1) ? C.white : null; } });
    return P.sprite();
  }
  function apronSpr(boss) { var P = new ISO.Painter(30), c = boss ? R.blue : R.red; P.box(0, 0, 0, 5, 1, 8, c, { paint: function (f, u, v) { return f === 'left' && (v === 6 || u === 0 || u === 4) ? C.white : null; } }); P.box(1, 0, 8, 3, 1, 2, c); return P.sprite(); }
  function slipsFn(n) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (y === 0) return C.slate3;
      var i = Math.floor((u - 1) / 3), lu = (u - 1) % 3;
      if (i < n && lu < 2 && y > 0 && y < H - 1 - (i % 2)) return y === 1 ? C.red2 : (y % 2 ? C.slate4 : C.white);
      return null;
    };
  }

  /* ---------- 방마다 자리·통로(rows, cc)·책상 ---------- */
  var LY = {
    street: { d: null, rows: [22, 46, 84], cc: 44, ev: [30, 84] },
    branch: { d: { ax: 12, ay: 46, L: 26, tone: 1 }, rows: [40, 70, 85], cc: 92, ev: [60, 78] },
    branchB: { d: { ax: 30, ay: 38, L: 40, tone: 2 }, rows: [30, 72, 85], cc: 92, ev: [60, 80] },
    shop: { d: null, rows: [20, 50, 64, 85], cc: 96, ev: [60, 84] },
    garage: { d: { ax: 66, ay: 40, L: 28, tone: 2 }, rows: [24, 54, 85], cc: 98, ev: [60, 80] }
  };
  function seatOf(d) { return { X: d.ax + 12, Y: d.ay + 17, Z: 5, pose: 'sit', flip: true }; }
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 98, Y: RD - 6 }, cout: { X: 98, Y: WALK_A } };
  /* 마당 주차 칸(일터가 골목이 아닐 때 내 오토바이) */
  var YB = { X: 122, Y: 66 };
  var SP = {
    phone: { X: 50, Y: 70, pose: 'front0', flip: false },
    bike: { X: 48, Y: 60, pose: 'front0', flip: false },
    shop1: { X: 13, Y: 18, pose: 'back0', flip: false },
    shop2: { X: 90, Y: 18, pose: 'back0', flip: true },
    apt: { X: APT.X + 43, Y: 88, pose: 'front0', flip: false },
    rest: { X: 7, Y: 63, Z: 5, pose: 'sitf', flip: false },
    desk: { X: 27, Y: 80, pose: 'back0', flip: true },
    fix: { X: 84, Y: 52, pose: 'front0', flip: true },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: 60, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 98, Y: RD - 6, pose: 'back0', flip: false },
    home_desk: { X: 16, Y: HY + 17, Z: 5, pose: 'sit', flip: true },
    event_a: { X: 30, Y: 84, pose: 'front0', flip: false },
    event_b: { X: 16, Y: 84, pose: 'front0', flip: true },
    event_c: { X: 176, Y: 34, pose: 'front0', flip: false },
    door: { X: 98, Y: RD - 6, pose: 'back0', flip: false }
  };
  function lyKey(st) { var rk = roomKind(st); return rk === 'branch' && on(st, 'boss') ? 'branchB' : rk; }
  function layout() { return LY[DEF._ly] || LY.street; }
  function setP(k, X, Y, pose, flip, Z) { var s = SP[k]; s.X = X; s.Y = Y; s.pose = pose; s.flip = flip; if (Z === undefined) delete s.Z; else s.Z = Z; }
  function setSpots(st) {
    var rk = roomKind(st), lk = lyKey(st), L = LY[lk];
    DEF._rk = rk; DEF._ly = lk;
    var ap = aptSpot(st); setP('apt', ap.X, ap.Y, 'front0', false);
    if (rk === 'street') {
      setP('phone', 50, 70, 'front0', false); setP('bike', 48, 60, 'front0', false); setP('fix', 84, 52, 'front0', true);
      setP('shop1', 13, 18, 'back0', false); setP('shop2', 90, 18, 'back0', true);
      setP('rest', 7, 63, 'sitf', false, 5); setP('desk', 27, 80, 'back0', true);
    } else {
      setP('phone', YB.X + 18, YB.Y + 9, 'front0', false); setP('bike', YB.X + 4, YB.Y + 9, 'front0', true);
      setP('shop2', OUT2.X, OUT2.Y, 'back0', true);
      setP('rest', -46, 220, 'sitf', false, GZ + 5);
      setP('shop1', OUT1.X, OUT1.Y, 'back0', false);
      if (rk === 'shop') { setP('shop1', 52, 62, 'front0', false); setP('desk', 76, 62, 'front0', true); setP('fix', YB.X + 10, YB.Y - 8, 'back0', false); }
      else if (rk === 'garage') { setP('fix', 30, 48, 'back0', false); Object.assign(SP.desk, seatOf(L.d)); delete SP.desk.Zx; }
      else { Object.assign(SP.desk, seatOf(L.d)); setP('fix', YB.X + 10, YB.Y - 8, 'back0', false); }
      if (rk !== 'shop' && rk !== 'garage') { /* 지사 */ }
    }
    if (rk !== 'shop' && rk !== 'street' && SP.desk.pose !== 'sit') Object.assign(SP.desk, seatOf(L.d));
    SP.event_a.X = L.ev[0]; SP.event_a.Y = L.ev[1]; SP.event_b.X = L.ev[0] - 14; SP.event_b.Y = L.ev[1];
    if (homeKind(st) === 'fam') { SP.home_desk.X = 46; SP.home_desk.Y = HY + 17; } else { SP.home_desk.X = 16; SP.home_desk.Y = HY + 17; }
  }

  /* ---------- 물건 목록 ---------- */
  function atDesk(host) { var h = host && host.hero; return !!(h && !h.target && Math.abs(h.X - SP.desk.X) < 2 && Math.abs(h.Y - SP.desk.Y) < 2); }
  function pk(st, id) { return st.fresh !== id; }
  function deskSet(st, A, K, id, d, mon, scr, chairKind) {
    var ax = d.ax, ay = d.ay, L = d.L, top = 14, kb = K(ax, ay, 18);
    A('d' + id, once('ddesk' + L + d.tone, function () { return devDesk(L, false, d.tone); }), ax, ay, 0, kb, { quiet: true });
    A('dc' + id, once('chairA' + chairKind, function () { return chairSpr2(chairKind, false); }), ax + 8, ay + 13, 0, K(ax + 8, ay + 13, 7), { quiet: true });
    A('dcB' + id, once('chairB' + chairKind, function () { return chairSpr2(chairKind, true); }), ax + 8, ay + 20, 0, K(ax + 8, ay + 20, 6), { quiet: true });
    var Q = function (qid, dx, dy, z, spr, extra) { return A(qid, spr, ax + dx, ay + dy, z === null ? top : z, kb + 0.1 + (dx + dy) * 0.01, extra); };
    if (mon) Q('m' + id, 4, 0, top, null, { quiet: true, sprite: function (now, host) { var m = scr(now, host), f = m === 'map' ? Math.floor(now / 500) % 6 : 0; return once('mon' + id + m + f, function () { return monSpr(9, 7, scrFor(m, f)); }); } });
    Q('k' + id, 5, 7, top, once('kb0', function () { return kbSpr(false, 0); }), { quiet: true });
    return Q;
  }
  function bikeKey(st) { return [rideOf(st), safeOf(st) < 40 ? 2 : safeOf(st) >= 70 ? 0 : 1, st.path || '', on(st, 'bag') ? 1 : 0, on(st, 'twoApps') ? 1 : 0, on(st, 'app') ? 1 : 0, hasDeco(st, 'mount') ? 1 : 0, hasDeco(st, 'seat') ? 1 : 0, hasDeco(st, 'gloves') ? 1 : 0, hasDeco(st, 'charger') ? 1 : 0].join('');
  }
  /* 내 오토바이와 거치대 휴대폰(X,Y = 오토바이 뒤끝), 점검표, 전기면 배터리 교환함 */
  function myBike(st, A, K, X, Y, Z, out) {
    var sf = safeOf(st), bk = bikeKey(st);
    A('mybike', null, X, Y, Z, K(X, Y, 14), { shadow: [12, 4, 0, 1], tap: CRITTERS.poke('honk', sf < 40 ? 'sweat' : 'star'), quiet: pk(st, 'mount') && pk(st, 'seat') && pk(st, 'gloves') && pk(st, 'charger'),
      sprite: function () { var nt = !!DEF._night; return once('bike' + bk + (nt ? 'N' : 'D') + (out ? 1 : 0), function () { var s = heroBike(st, nt, nt); return nt ? nightMap(s) : s; }); } });
    if (on(st, 'app')) {
      var bars = barsOf(st), star = gradeOf(st) >= 70, calls = clampN(st.calls, 0, 6);
      A('phone', null, X + 16, Y + 2, Z + (hasDeco(st, 'mount') ? 21 : 19), K(X + 16, Y + 2, 15), { lit: true, tap: CRITTERS.poke('bell', star ? 'star' : calls >= 4 ? 'bang' : 'phone'),
        sprite: function (now) { var f = Math.floor(now / 450) % 2; return once('ph' + bars + (star ? 1 : 0) + calls + f, function () { return phoneSpr(bars, star, calls, f, C.amb1); }); } });
      if (on(st, 'twoApps')) A('phone2', null, X + 22, Y - 2, Z + 17, K(X + 22, Y - 2, 15), { lit: true, tap: CRITTERS.poke('bell', 'phone'),
        sprite: function (now) { var f = Math.floor(now / 520) % 2, c2 = Math.max(0, calls - 2); return once('ph2' + bars + c2 + f, function () { return phoneSpr(Math.max(1, bars - 1), false, c2, f, C.plum, true); }); } });
    }
    if (on(st, 'check')) A('checkB', null, X + 28, Y + 6, Z, K(X + 28, Y + 6, 6), { shadow: [3, 1], tap: CRITTERS.poke('page', 'star'), sprite: function () { return outerCache('chkB' + (out || DEF._rk === 'street' ? 1 : 0), checkBoardSpr); } });
    if (rideOf(st) === 'ev') A('swap', null, out ? 188 : 92, out ? 44 : 26, Z, K(out ? 188 : 92, out ? 44 : 26, 24), { shadow: [7, 3], tap: CRITTERS.poke('bell', 'idea'), sprite: function (now) { var f = Math.floor(now / 600) % 6, nt = !!DEF._night; return once('swap' + f + (nt && out ? 1 : 0), function () { var s = swapSpr(f); return nt && out ? nightMap(s) : s; }); } });
  }
  var OB_LOOK = [[R.red, DAL], [WHITE, CMR], [R.dark, CMR], [R.blue, CMR]];
  function otherBike(A, K, id, X, Y, Z, i) {
    var lk = OB_LOOK[i % OB_LOOK.length];
    A(id, null, X, Y, Z, K(X, Y, 14), { quiet: true, shadow: [11, 4, 0, 1], tap: CRITTERS.poke('honk', 'dots'), sprite: function () { var nt = !!DEF._night; return once('ob' + i + (nt ? 'N' : 'D'), function () { var s = motoS({ body: lk[0], box: lk[1], stripe: C.white, wear: 1 }); return nt ? nightMap(s) : s; }); } });
  }
  function heroDesk(st, A, K, rk) {
    var L = layout(), d = L.d, top = 14; if (!d) return;
    var boss = on(st, 'boss'), lead = on(st, 'lead');
    var Q = deskSet(st, A, K, 'H', d, true, function (now, host) { return atDesk(host) ? (rk === 'branch' ? 'map' : (Math.floor(now / 2400) % 3 ? 'doc' : 'sheet')) : 'off'; }, rk === 'garage' ? 0 : 1);
    if (rk === 'branch' && (lead || boss)) Q('m2H', 15, 0, top, null, { quiet: true, sprite: function (now) { var f = Math.floor(now / 500) % 6; return once('mon2H' + f, function () { return monSpr(9, 7, scrFor('map', f)); }); } });
    if (rk === 'branch' && boss) { Q('clipH', d.L - 12, 2, top, once('clip3', function () { return clipStack(3); }), { tap: CRITTERS.poke('page', 'doc') }); Q('bindH', 26, 6, top, once('binder3', function () { return binderSpr(3); }), { tap: CRITTERS.poke('page', 'doc') }); }
    if (rk === 'branch' && on(st, 'app')) { var bars = barsOf(st); Q('dockH', 1, 5, top, null, { lit: true, sprite: function (now) { var f = Math.floor(now / 500) % 2; return once('phm' + bars + f, function () { return phoneSpr(bars, false, 0, f, C.amb1, true); }); } }); }
    if (rk === 'garage') { Q('ledgerG', 16, 6, top, once('notes', function () { return billsSpr(1); }), { tap: CRITTERS.poke('page', 'doc') }); if (on(st, 'books')) Q('booksG', 20, 1, top, once('exam5', function () { return examBooksSpr(5); }), { tap: CRITTERS.poke('page', 'book') }); }
    if (on(st, 'settle')) Q('settleH', d.L - 4, 8, top, once('note0', function () { return memoNoteSpr(true); }), { tap: CRITTERS.poke('page', 'idea') });
  }
  function memoNoteSpr(lines) { var P = new ISO.Painter(30); P.box(0, 0, 0, 5, 4, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === 0) return C.amb2; return lines && v % 2 === 1 && u > 1 && u < 4 ? C.slate3 : null; } }); return P.sprite(); }

  function bigRoom(rk, st, A, K) {
    var sg = stageOf(st), se = seasonName(), boss = on(st, 'boss'), lead = on(st, 'lead');
    if (rk === 'street') {
      // 가게 넷: 차양, 픽업 선반, 개업 화환
      for (var i = 0; i < 4; i++) {
        (function (i) {
          var x0 = i * 26 + 1;
          A('awn' + i, once('awn' + i + se, function () { return awnSpr(24, SHOPC[i][0], se); }), x0, 0, 20, K(x0, 0, 2), { quiet: true, tap: CRITTERS.poke('pop', i === 0 ? 'heart' : i === 1 ? 'sweat' : i === 3 ? 'star' : 'dots') });
          var n = i === 3 ? (on(st, 'waiting') ? 0 : 1) : i === 0 ? 2 : 1;
          A('pick' + i, once('pick' + n + (i === 0 ? 1 : 0), function () { return pickSpr(n, i === 0 ? 1 : 0); }), x0 + (i === 0 ? 2 : 16), 7, 0, K(x0 + 8, 7, 9), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('page', 'doc') });
        })(i);
      }
      if (sg === 0) A('wreath', once('wreath', wreathSpr), 100, 8, 0, K(100, 8, 12), { shadow: [4, 2], tap: CRITTERS.poke('pop', 'heart') });
      // 쉼터: 그늘막, 긴 의자, 탁자·의자, 정수기, 동네 지도판
      A('shadeR', once('shadeR' + se, function () { return shadeSpr(se); }), 24, 62, 0, K(24, 62, 26), { quiet: true, shadow: [16, 6], tap: CRITTERS.poke('pop', wxOf(st) === 'heat' ? 'sweat' : 'heart') });
      A('benchR', once('benchR' + se, function () { return benchYSpr(18, se); }), 3, 54, 0, K(3, 54, 6), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('rtable', once('rtable' + (on(st, 'cup') ? 1 : 0), function () { return restTableSpr(on(st, 'cup')); }), 22, 62, 0, K(22, 62, 10), { quiet: !on(st, 'cup'), tap: CRITTERS.poke('page', 'doc') });
      A('stool1', once('stoolB', function () { return stoolSpr2(R.blue); }), 34, 66, 0, K(34, 66, 4), { quiet: true });
      A('stool2', once('stoolR', function () { return stoolSpr2(R.red); }), 26, 76, 0, K(26, 76, 4), { quiet: true });
      A('waterR', once('water', waterSpr), 36, 80, 0, K(36, 80, 8), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('soft', 'sweat') });
      if (on(st, 'map')) A('mapB', once('mapB', function () { return mapBoardSpr(townMapFn); }), 6, 36, 0, K(6, 36, 12), { tap: CRITTERS.poke('page', 'idea') });
      if (sg >= 2) A('pole', null, 36, 22, 0, K(36, 22, 10), { quiet: true, shadow: [3, 1], tap: CRITTERS.poke('bell', 'idea'), sprite: function (now) { var f = Math.floor(now / 700) % 2; return once('pole' + f, function () { return poleSpr(f); }); } });
      if (sg >= 3) A('vendR', once('vendR', function () { return vendSpr(false); }), 0, 76, 0, K(0, 76, 8), { quiet: true, tap: CRITTERS.poke('coin', 'can') });
      // 주차 칸: 동료 오토바이, 내 오토바이, 공구 상자
      otherBike(A, K, 'ob0', 46, 30, 0, 0);
      if (sg >= 1) otherBike(A, K, 'ob1', 72, 30, 0, sg >= 4 ? 1 : 3);
      if (sg >= 2) otherBike(A, K, 'ob2', 74, 42, 0, 2);
      A('tools', once('toolbox', toolboxSpr), 94, 52, 0, K(94, 52, 4), { shadow: [5, 2], tap: CRITTERS.poke('tap', 'idea') });
      myBike(st, A, K, 56, 56, 0, false);
      return;
    }
    if (rk === 'branch') {
      A('crack', null, 4, 0, 0, K(4, 0, 18), { quiet: true, tap: CRITTERS.poke('bell', 'idea'), sprite: function (now) { var f = Math.floor(now / 600) % 7; return once('crack' + f, function () { return chargeRackSpr(f); }); } });
      A('hshelf', once('hshelf36', function () { return helmetShelfY(36); }), 0, 10, 0, K(0, 10, 30), { quiet: true, tap: CRITTERS.poke('tap', 'star') });
      A('waterB', once('water', waterSpr), 96, 6, 0, K(96, 6, 8), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('soft', 'sweat') });
      if (!boss) {
        var Qm = deskSet(st, A, K, 'M', { ax: 50, ay: 12, L: 34, tone: 1 }, true, function () { return 'map'; }, 1);
        Qm('m2M', 18, 0, 14, null, { quiet: true, sprite: function (now) { var f = (Math.floor(now / 500) + 3) % 6; return once('mon2M' + f, function () { return monSpr(9, 7, scrFor('map', f)); }); } });
        A('rbench', once('lb30', function () { return longBenchSpr(30); }), 60, 74, 0, K(60, 74, 7), { quiet: true });
      } else {
        A('sofa', once('sofa28', function () { return sofaSpr(28); }), 2, 50, 0, K(2, 50, 12), { quiet: true });
        A('lowT', once('lowT', function () { return lowTableSpr(10, 16); }), 18, 56, 0, K(18, 56, 6), { quiet: true });
        A('cbook', once('bkc24', function () { return bookCase(24, 28); }), 72, 0, 0, K(72, 0, 28), { tap: CRITTERS.poke('page', 'doc') });
        A('rpot', once('pot1', function () { return potSpr(true); }), 96, 56, 0, K(96, 56, 6), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
      }
      return;
    }
    if (rk === 'shop') {
      A('fryer', null, 4, 2, 0, K(4, 2, 12), { quiet: true, tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = Math.floor(now / 300) % 4; return once('fryer' + f, function () { return fryerSpr(f); }); } });
      A('pack', once('packT', packTableSpr), 34, 24, 0, K(34, 24, 18), { quiet: true, tap: CRITTERS.poke('page', 'heart') });
      A('bags', once('bagHook', bagHookSpr), 0, 30, 0, K(0, 30, 24), { quiet: true, tap: CRITTERS.poke('tap', 'star') });
      A('fridgeS', once('fridge', fridgeSpr), 88, 2, 0, K(88, 2, 14), { quiet: true });
      A('counter', once('cnt50' + (boss ? 1 : 0), function () { return counterSpr2(50, boss); }), 30, 70, 0, K(30, 70, 13), { quiet: true });
      A('canopy', once('canopy' + (boss ? 1 : 0) + se, function () { return canopySpr(56, boss, se); }), 27, 74, 0, K(27, 80, 30), { quiet: true, tap: CRITTERS.poke('pop', 'star') });
      var n = on(st, 'waiting') ? 5 : 2;
      A('tablet', null, 72, 70, 13, K(72, 70, 14), { lit: true, tap: CRITTERS.poke('bell', 'bang'), sprite: function (now) { var f = Math.floor(now / 500) % 2; return once('tab' + n + f, function () { return tabletSpr(n, f); }); } });
      if (boss) A('apron', once('apron1', function () { return apronSpr(true); }), 40, 77, 4, K(40, 77, 14), { tap: CRITTERS.poke('soft', 'heart') });
      A('sbox', once('boxes2', function () { return boxesSpr(2); }), 86, 30, 0, K(86, 30, 12), { quiet: true });
      return;
    }
    // garage
    A('lift', once('lift', function () { return liftSpr(st); }), 10, 30, 0, K(10, 30, 20), { quiet: true, shadow: [16, 5], tap: CRITTERS.poke('tap', 'idea') });
    A('tcart', once('toolbox', toolboxSpr), 48, 34, 0, K(48, 34, 4), { shadow: [5, 2], tap: CRITTERS.poke('tap', 'idea') });
    A('tire1', once('tires4', function () { return tiresSpr(4); }), 4, 4, 0, K(4, 4, 12), { quiet: true, tap: CRITTERS.poke('pop', 'dots') });
    A('tire2', once('tires2', function () { return tiresSpr(2); }), 16, 6, 0, K(16, 6, 6), { quiet: true });
    A('parts', once('boxes3', function () { return boxesSpr(3); }), 66, 4, 0, K(66, 4, 14), { quiet: true, tap: CRITTERS.poke('page', 'dots') });
    A('oilcan', once('oilcan', function () { var P = new ISO.Painter(30); P.box(0, 0, 0, 4, 4, 6, R.red, { paint: function (f, u, v) { return f === 'left' && v === 3 ? C.amb2 : null; } }); P.box(1, 1, 6, 2, 2, 2, R.dark); return P.sprite(); }), 88, 6, 0, K(88, 6, 6), { quiet: true });
    if (boss) {
      A('bike2G', once('bike2G', function () { return motoS({ body: R.red, box: null, wear: 0 }); }), 40, 62, 0, K(40, 62, 14), { quiet: true, shadow: [11, 4, 0, 1], tap: CRITTERS.poke('honk', 'star') });
      A('signG', null, 100, 86, 0, K(100, 86, 20), { shadow: [3, 1], tap: CRITTERS.poke('bell', 'star'), sprite: function () { return once('signG', function () { return smallSignSpr(false); }); } });
    } else if (sg >= 4) A('bikeL', once('bikeL', function () { return motoS({ body: WHITE, box: CMR, wear: 2 }); }), 40, 62, 0, K(40, 62, 14), { quiet: true, shadow: [11, 4, 0, 1], tap: CRITTERS.poke('honk', 'sweat') });
  }
  /* 마당: 일터가 골목이 아니면 내 오토바이와 동료 오토바이가 여기 */
  function yardStuff(rk, st, A, K) {
    var sg = stageOf(st);
    if (rk !== 'street') {
      myBike(st, A, K, YB.X, YB.Y, GZ, true);
      otherBike(A, K, 'yob0', 160, 66, GZ, 0);
      if (sg >= 4) otherBike(A, K, 'yob1', 160, 50, GZ, 1);
      if (rk === 'branch') otherBike(A, K, 'yob2', 124, 48, GZ, 3);
    } else {
      otherBike(A, K, 'yob0', 124, 66, GZ, 3);
      otherBike(A, K, 'yob1', 160, 60, GZ, 1);
    }
  }

  /* ---------- 벽 ---------- */
  function wallSet(st, o, rk) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y, Z: it.Z, key: -990 + u * 0.01, quiet: !st.fresh, tap: it.tap });
      return o[o.length - 1];
    };
    var sg = stageOf(st);
    if (rk === 'branch') {
      var n = Math.min(24, 6 + sg * 2);
      WI('magB', 'R', 4, 18, 36, 18, magnetFn(n), n).tap = CRITTERS.poke('tap', 'idea');
      [0, 1].forEach(function (k) {
        var u = k ? 74 : 46, frames = [0, 1, 2, 3].map(function (f) { return once('wiscr' + k + f, function () { return ISO.wallItem('scr' + k, 'R', u, 20, 24, 16, dispatchFn(f * 5, k)); }); });
        o.push({ id: 'scr' + k, spr: frames[0].spr, X: frames[0].X, Y: frames[0].Y, Z: frames[0].Z, key: -990 + u * 0.01, quiet: true, tap: CRITTERS.poke('bell', 'bang'), sprite: function (now) { return frames[Math.floor(now / 520) % 4].spr; } });
      });
    }
    if (rk === 'shop') {
      WI('menuS', 'R', 62, 24, 22, 12, menuFn).tap = CRITTERS.poke('pop', 'heart');
      var ns = on(st, 'waiting') ? 6 : 2;
      WI('slipS', 'R', 36, 22, 20, 8, slipsFn(ns), ns).tap = CRITTERS.poke('page', ns > 4 ? 'sweat' : 'doc');
    }
  }
  /* 사는 곳 벽 */
  function homeWall(st, o, kind) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + HY, Z: it.Z, key: 10000 - 990 + u * 0.01, quiet: !st.fresh, tap: it.tap });
      return o[o.length - 1];
    };
    var fam = kind === 'fam';
    if (fam) WI('famW', 'R', 56, 22, 12, 10, framedAt(familyFn), 'f').tap = CRITTERS.poke('soft', 'heart');
    if (on(st, 'map')) WI('mapW', 'R', fam ? 30 : 30, fam ? 14 : 14, 20, 14, framedAt(townMapFn), 'm').tap = CRITTERS.poke('page', 'idea');
    if (on(st, 'edu')) WI('eduW', 'R', fam ? 62 : 56, fam ? 8 : 24, 11, 9, framedAt(certFn), 'e' + (fam ? 1 : 0)).tap = CRITTERS.poke('bell', 'star');
    if (on(st, 'settle')) WI('memoW', 'L', 8, 18, 13, 10, memoFn, 'p').tap = CRITTERS.poke('page', 'idea');
    if (on(st, 'badge')) WI('badgeW', 'L', fam ? 24 : 26, 20, 9, 9, framedAt(badgeFn), 'b').tap = CRITTERS.poke('bell', 'star');
  }
  function homeStuff(st, A, K, kind) {
    var hy = HY, fam = kind === 'fam', better = betterHome(st), sf = safeOf(st);
    var dx = fam ? 30 : 4; // 책상 자리
    if (fam) {
      A('bed', once('bedf', function () { return bedSpr2('fam'); }), 0, hy + 2, 0, K(0, hy + 2, 28), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('pframe', null, dx + 20, hy + 3, 14, K(dx, hy, 18.5), { quiet: true, sprite: function () { return once('pfr', photoFrameSpr); }, tap: CRITTERS.poke('soft', 'heart') });
    } else {
      A('bed', once('fold', foldBedSpr), 0, hy + 30, 0, K(0, hy + 30, 26), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('fridge', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
      if (better) { A('sofaH', once('sofa24', function () { return sofaSpr(24); }), 46, hy + 26, 0, K(46, hy + 26, 12), { quiet: true, tap: CRITTERS.poke('soft', 'heart') }); }
    }
    A('hdesk', once('ddesk243', function () { return devDesk(24, false, 3); }), dx, hy, 0, K(dx, hy, 18), { quiet: true });
    A('hchair', once('chairA1', function () { return chairSpr2(1, false); }), dx + 8, hy + 13, 0, K(dx + 8, hy + 13, 7), { quiet: true });
    A('hchairB', once('chairB1', function () { return chairSpr2(1, true); }), dx + 8, hy + 20, 0, K(dx + 8, hy + 20, 6), { quiet: true });
    var D = function (id, x, y, spr, extra) { return A(id, spr, dx + x, hy + y, 14, K(dx, hy, 18.2) + x * 0.01, extra); };
    if (kind === 'loan') { var nb = clampN(st.bills, 0, 3); D('bills', 14, 2, once('bills' + nb, function () { return billsSpr(nb); }), { tap: CRITTERS.poke('page', nb >= 2 ? 'sweat' : 'doc') }); }
    if (on(st, 'ins')) D('insE', 2, 6, once('env', envelopeSpr), { tap: CRITTERS.poke('page', 'mail') });
    if (on(st, 'first')) D('spike', 18, 7, once('spike', spikeSpr), { tap: CRITTERS.poke('page', 'star') });
    if (on(st, 'books')) D('hbooks', 8, 1, once('exam5', function () { return examBooksSpr(5); }), { tap: CRITTERS.poke('page', 'book') });
    if (on(st, 'cup')) D('hcup', 12, 8, null, { tap: CRITTERS.poke('soft', 'heart'), sprite: function (now) { var f = Math.floor(now / 400) % 2; return once('mugB' + f, function () { return mugBigSpr(f); }); } });
    if (hasDeco(st, 'lamp')) D('d_lamp', 20, 1, null, { quiet: pk(st, 'lamp'), tap: CRITTERS.poke('tap', 'idea'), sprite: function () { return once('lampS', deskLampSpr); } });
    if (hasDeco(st, 'plant')) D('d_plant', 0, 1, once('plant2', function () { return plantSpr(2); }), { quiet: pk(st, 'plant'), tap: CRITTERS.poke('pop', 'leaf') });
    if (hasDeco(st, 'kettle')) { if (fam) D('d_kettle', 16, 8, once('kettle', kettleSpr), { quiet: pk(st, 'kettle'), tap: CRITTERS.poke('soft', 'heart') }); else A('d_kettle', once('kettle', kettleSpr), 78, hy + 4, 26, K(74, hy, 13.5), { quiet: pk(st, 'kettle'), tap: CRITTERS.poke('soft', 'heart') }); }
    // 헬멧 걸이(새 헬멧: 안전 70 이상이거나 새 헬멧을 샀을 때), 감사 쪽지
    var fresh = sf >= 70 || hasDeco(st, 'helmet');
    A('hang', once('hang' + (fresh ? 1 : 0) + (on(st, 'note') ? 1 : 0), function () { return helmetHangSpr(fresh, on(st, 'note'), false); }), fam ? 62 : 36, hy + 2, 0, K(fam ? 62 : 36, hy + 2, 30), { quiet: pk(st, 'helmet'), tap: CRITTERS.poke('tap', fresh ? 'star' : 'dots') });
    if (hasDeco(st, 'raincoat')) A('d_rain', once('hangR', function () { return helmetHangSpr(false, false, true, true); }), fam ? 72 : 46, hy + 2, 0, K(fam ? 72 : 46, hy + 2, 30), { quiet: pk(st, 'raincoat'), tap: CRITTERS.poke('soft', 'sweat') });
    // 충전 중인 휴대폰(앱을 깔기 전), 배달통을 아직 안 달았으면 상자
    if (!on(st, 'app')) A('cphone', null, fam ? 24 : 22, hy + 44, 0, K(22, hy + 44, 1), { tap: CRITTERS.poke('bell', 'phone'), sprite: function (now) { var f = Math.floor(now / 500) % 2; return once('cph' + f, function () { return chargePhoneSpr(f); }); } });
    if (!on(st, 'bag')) A('boxH', once('boxes1', function () { return boxesSpr(1); }), 56, hy + 48, 0, K(56, hy + 48, 8), { tap: CRITTERS.poke('pop', 'ask') });
    if (hasDeco(st, 'boots')) A('d_boots', once('rboots', rainBootsSpr), 76, hy + 60, 0, K(76, hy + 60, 5), { quiet: pk(st, 'boots'), tap: CRITTERS.poke('tap', 'star') });
    if (hasDeco(st, 'fan')) A('d_fan', null, fam ? 26 : 24, hy + 28, 0, K(24, hy + 28, 4), { quiet: pk(st, 'fan'), tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = Math.floor(now / 90) % 4; return once('fan' + f, function () { return fanSpr(f); }); } });
    if (hasDeco(st, 'heater')) A('d_heater', null, fam ? 26 : 24, hy + 54, 0, K(24, hy + 54, 10), { quiet: pk(st, 'heater'), shadow: [5, 2], tap: CRITTERS.poke('soft', 'sweat'), sprite: function (now) { var f = Math.floor(now / 380) % 2; return once('heat' + f, function () { return heaterSpr(f); }); } });
    if (hasDeco(st, 'shelf')) A('d_shelf', once('bkc18', function () { return bookCase(18, 26); }), fam ? 0 : 54, fam ? hy + 44 : hy, 0, K(fam ? 0 : 54, fam ? hy + 44 : hy, 26), { quiet: pk(st, 'shelf'), tap: CRITTERS.poke('page', 'book') });
  }

  function lightsOn() { return !!DEF._night; }
  function shellKey(st, rk) { return rk === 'street' ? [on(st, 'waiting') ? 1 : 0, stageOf(st) >= 2 ? 1 : 0].join('') : (on(st, 'boss') ? 'B' : '') + (on(st, 'waiting') ? 'W' : ''); }
  function objects(st) {
    st = st || {};
    var o = [], rk = roomKind(st), hk = homeKind(st), dress = DEF._dress, se = seasonName(), nt = !!DEF._night, wx = wxOf(st);
    setSpots(st); DEF._st = st; DEF._hk = hk;
    o.push({ id: 'room', spr: once('room' + rk + shellKey(st, rk) + se + (nt ? 1 : 0), function () { return roomShell(rk, st); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + hk + (betterHome(st) ? 'B' : '') + se + (nt ? 1 : 0), function () { return homeShell(hk, st); }), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o, st);
    var darkWork = rk === 'street' && nt;
    var A = function (id, spr, X, Y, Z, key, extra) {
      var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh };
      if (extra) Object.assign(it, extra);
      if (darkWork && !it.lit && regionOf(X, Y) === 'work') {
        if (it.spr) it.spr = nightMap(it.spr);
        if (it.sprite) { var f0 = it.sprite; it.sprite = function (now, host) { var s = f0.call(this, now, host); return nightMap(s); }; }
      }
      o.push(it); return it;
    };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    bigRoom(rk, st, A, K);
    heroDesk(st, A, K, rk);
    yardStuff(rk, st, A, K);
    homeStuff(st, A, K, hk);
    wallSet(st, o, rk);
    homeWall(st, o, hk);
    // 날씨·계절 바닥 소품
    var OA = function (id, X, Y, fn, sh, extra) { return A(id, null, X, Y, regionOf(X, Y) === 'out' ? GZ : 0, K(X, Y, 1), Object.assign({ quiet: true, shadow: sh, sprite: function () { return outerCache(id.replace(/\d+$/, ''), fn); } }, extra || {})); };
    if (wx === 'rain' || (se === 'summer' && wx !== 'heat')) [[66, 82], [-20, 100], [150, 100], [40, 144], [-90, 146], [176, 80], [10, 30]].forEach(function (p, i) { if (rk !== 'street' && regionOf(p[0], p[1]) === 'work') return; OA('pud' + i, p[0], p[1], function () { return puddleSpr(false); }, null, { key: K(p[0], p[1], -6), tap: CRITTERS.poke('pop', 'sweat') }); });
    if (wx === 'snow') [[66, 82], [-20, 100], [150, 100], [40, 144], [176, 80]].forEach(function (p, i) { if (rk !== 'street' && regionOf(p[0], p[1]) === 'work') return; OA('ice' + i, p[0], p[1], function () { return puddleSpr(true); }, null, { key: K(p[0], p[1], -6) }); });
    if (wx === 'heat' && rk === 'street') { A('bottle1', once('bottle', bottleSpr), 25, 64, 10, K(22, 62, 10.5), { tap: CRITTERS.poke('soft', 'heart') }); A('bottle2', once('bottle', bottleSpr), 28, 66, 10, K(22, 62, 10.6), { quiet: true }); A('icebox', once('waterBox', waterBoxSpr), 14, 66, 0, K(14, 66, 6), { quiet: true, shadow: [5, 2] }); }
    if (se === 'summer') [[STREET_TREES[5], 0], [STREET_TREES[12], 1]].forEach(function (p, i) { var t = p[0]; A('cicada' + i, null, t[0] + 1, t[1] - 1, GZ + 10, band(t[1]) + t[0] + t[1] + 3.5, { tap: CRITTERS.poke('pop', 'music'), sprite: function (now) { return outerCache('cicada', cicadaSpr); }, bob: function (now) { return Math.floor(now / 90) % 2 ? -1 : 0; } }); });
    if (se === 'winter') {
      OA('snow1', 186, 74, snowPileSpr, [4, 2], { tap: CRITTERS.poke('pop', 'heart') });
      OA('snow2', -60, 88, snowPileSpr, null); OA('snow3', -40, 232, snowPileSpr, null); OA('snow4', 110, 88, snowPileSpr, null);
      OA('salt1', 196, 82, saltSpr, [7, 2], { tap: CRITTERS.poke('pop', 'sweat') });
      OA('salt2', -12, 88, saltSpr, [7, 2]);
      OA('shovel', 182, 86, shovelSpr, [2, 1]);
    }
    if (se === 'fall') { OA('leafp1', 186, 74, leafPileSpr, null, { tap: CRITTERS.poke('pop', 'leaf', function (q, host) { if (host.puff) host.puff(q.X, q.Y); }) }); OA('leafp2', -64, 88, leafPileSpr, null); OA('leafp3', -90, 226, leafPileSpr, null); OA('broom', 196, 80, broomSpr, [2, 1]); }
    if (se === 'spring') { OA('gae1', 186, 82, function () { return shrubSpr('spring', 5); }, [7, 2], { tap: CRITTERS.poke('pop', 'leaf') }); OA('gae2', -66, 86, function () { return shrubSpr('spring', 9); }, [7, 2]); }
    if (dress) dressObjects(dress, st, A, K);
    return o;
  }

  /* ---------- 행사 날 물건 ---------- */
  function flowersSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 4, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 2 ? C.amb2 : null; } }); var s = ISO.grid(['.r.y.', 'rRrYy', '.gGg.', '..g..'], { r: C.red2, R: C.pink, y: C.amb2, Y: C.amb3, g: C.leaf1, G: C.leaf2 }); P.b.blit(s, P.ox - 2, P.oy - 9); return P.sprite(); }
  function watchTable() { var P = new ISO.Painter(70); [[0, 0], [14, 0], [0, 6], [14, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 9, R.dark, { noHL: true }); }); P.box(0, 0, 9, 16, 8, 2, R.wood); P.box(2, 2, 11, 4, 4, 1, PAPER); P.box(10, 3, 11, 2, 2, 1, R.red); return P.sprite(); }
  function dressObjects(dress, st, A, K) {
    if (dress === 'vest') { // 교통안전 교육 날: 마당에 고깔 코스와 강의 탁자
      [[150, 20], [162, 26], [174, 20], [186, 26], [198, 20]].forEach(function (p, i) { A('x_cone' + i, null, p[0], p[1], GZ, K(p[0], p[1], 1), { shadow: [3, 1], tap: CRITTERS.poke('pop', 'dots'), sprite: function () { return outerCache('cone', coneSpr); } }); });
      A('x_tbl', null, 140, 42, GZ, K(140, 42, 8), { shadow: [8, 2], sprite: function () { return outerCache('watchT', watchTable); } });
    } else if (dress === 'rain') { // 장마 행사: 비옷 나눔 탁자와 물병 상자
      A('x_tbl', once('watchT', watchTable), SP.event_a.X + 6, SP.event_a.Y - 10, 0, K(SP.event_a.X + 6, SP.event_a.Y - 10, 8), { shadow: [8, 2] });
      A('x_box', once('waterBox', waterBoxSpr), SP.event_a.X + 8, SP.event_a.Y - 8, 11, K(SP.event_a.X + 6, SP.event_a.Y - 10, 9), { tap: CRITTERS.poke('soft', 'heart') });
    } else if (dress === 'suit') { // 모임 발표·계약 날: 서류 탁자와 꽃
      A('x_tbl', once('watchT', watchTable), SP.event_a.X + 6, SP.event_a.Y - 10, 0, K(SP.event_a.X + 6, SP.event_a.Y - 10, 8), { shadow: [8, 2] });
      A('x_flw', once('flowers', flowersSpr), SP.event_a.X + 16, SP.event_a.Y - 8, 11, K(SP.event_a.X + 6, SP.event_a.Y - 10, 9), { tap: CRITTERS.poke('pop', 'heart') });
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 비·눈·아지랑이, 김, 꽃잎·은행잎, 밤 불빛, 전조등 ---------- */
  function screenRegion(host, x, y) { var wx = x - host.cx, wy = y - host.cy; var X = Math.floor((wx + 2 * wy) / 2), Y = Math.floor((2 * wy - wx) / 2); return regionOf(X, Y); }
  function over(b, host, now) {
    var i, X, Y, Z, p, st = host.state || {}, se = seasonName(), wx = wxOf(st), rk = roomKind(st), dress = DEF._dress, W = b.w, H = b.h;
    var indoor = function (x, y) { var r = screenRegion(host, x, y); return r === 'home' || (r === 'work' && rk !== 'street'); };
    // 김: 온기찜닭 굴뚝(골목), 튀김기(마루치킨)
    var steam = function (sx, sy, sz, n) { for (var k = 0; k < n; k++) { var t = ((now / 900) + k / n) % 1, q = host.screen(sx + Math.round(Math.sin(now / 400 + k) * 2), sy, sz + Math.round(t * 16)); if (t < 0.85) { b.px(q.x, q.y, t < 0.5 ? C.white : C.slate6); if (t < 0.4) b.px(q.x + 1, q.y, C.slate6); } } };
    if (rk === 'street') steam(40, 1, 48, 4);
    if (rk === 'shop') { steam(8, 6, 14, 3); steam(16, 6, 14, 3); }
    if (dress === 'suit') for (i = 0; i < 16; i++) { var ph = hash(i, 7); X = SP.event_a.X - 20 + Math.floor(hash(i, 3) * 40); Y = SP.event_a.Y - 26 + Math.floor(hash(i, 5) * 30); Z = 40 - ((now / 30 + ph * 400) % 40); p = host.screen(X, Y, Math.round(Z)); b.px(p.x, p.y, [C.red2, C.amb3, C.pink, C.blue3, C.leaf3][i % 5]); }
    if (se === 'spring' && !DEF._night) for (i = 0; i < 26; i++) {
      var tr = STREET_TREES[i % 10], ph2 = hash(i, 11);
      X = tr[0] - 8 + Math.floor(hash(i, 4) * 16) + Math.round(Math.sin(now / 500 + i) * 3); Y = tr[1] - 4 + Math.floor(hash(i, 9) * 10);
      p = host.screen(X, Y, GZ + Math.round(34 - ((now / 45 + ph2 * 600) % 34))); b.px(p.x, p.y, i % 3 ? C.pink : C.white);
    }
    if (se === 'fall') for (i = 0; i < 18; i++) {
      var tf = STREET_TREES[i % 10], ph3 = hash(i, 13);
      X = tf[0] - 8 + Math.floor(hash(i, 6) * 16) + Math.round(Math.sin(now / 600 + i) * 4); Y = tf[1] - 4 + Math.floor(hash(i, 2) * 10);
      p = host.screen(X, Y, GZ + Math.round(34 - ((now / 60 + ph3 * 600) % 34))); b.px(p.x, p.y, i % 2 ? C.amb3 : C.amb2); if (i % 3 === 0) b.px(p.x + 1, p.y, C.amb2);
    }
    // 날씨: 비(행사 날 비옷 포함), 눈, 아지랑이
    if (wx === 'rain' || dress === 'rain') for (i = 0; i < 90; i++) {
      var rx = Math.floor((hash(i, 1) * W + now * 0.06) % W), ry = Math.floor((hash(i, 2) * H + now * 0.32 + i * 7) % H);
      if (indoor(rx, ry + 3)) continue;
      b.px(rx, ry, C.blue3); b.px(rx - 1, ry + 1, C.slate5); b.px(rx - 1, ry + 2, C.blue3);
    }
    if (wx === 'snow') for (i = 0; i < 70; i++) {
      var sx2 = Math.floor((hash(i, 3) * W + Math.sin(now / 900 + i) * 6 + W) % W), sy2 = Math.floor((hash(i, 4) * H + now * 0.035 * (1 + hash(i, 5))) % H);
      if (indoor(sx2, sy2)) continue;
      b.px(sx2, sy2, C.white); if (i % 3 === 0) { b.px(sx2 + 1, sy2, C.white); b.px(sx2, sy2 + 1, C.slate6); }
    }
    if (wx === 'snow' || se === 'winter') for (i = 0; i < 10; i++) { if (Math.floor(now / 300 + i * 3) % 5) continue; p = host.screen(-30 + Math.floor(hash(i, 8) * 220), 96 + Math.floor(hash(i, 9) * 50), GZ); b.px(p.x, p.y, C.white); b.px(p.x - 1, p.y, C.blue3); b.px(p.x + 1, p.y, C.blue3); b.px(p.x, p.y - 1, C.blue3); }
    if (wx === 'heat' && !DEF._night) for (i = 0; i < 40; i++) {
      var hxw = -120 + Math.floor(hash(i, 6) * 340), hyw = RO0 + 2 + Math.floor(hash(i, 7) * 26), t2 = ((now / 1400) + hash(i, 8)) % 1;
      p = host.screen(hxw + Math.round(Math.sin(now / 200 + i) * 1.5), hyw, GZ + Math.round(t2 * 14));
      if (t2 < 0.7) b.px(p.x, p.y, (i + Math.floor(now / 150)) % 3 ? C.amb3 : C.white);
    }
    if (DEF._night) {
      LAMPS.forEach(function (l) { var q2 = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q2.x, q2.y, C.amb3); b.px(q2.x - 1, q2.y + 1, C.amb3); b.px(q2.x + 1, q2.y + 1, C.white); });
      var w2 = host.screen(HW / 2 - 18, HY + 2, 20); b.rect(w2.x, w2.y, 3, 2, C.amb3);
      var ph4 = Math.floor(now / 5200) % 2, sgp = host.screen(111, 97, GZ + 19); b.px(sgp.x + 1, sgp.y, ph4 ? C.leaf3 : C.red2);
      // 내 오토바이 전조등: 앞바닥에 빛
      var bk = rk === 'street' ? { X: 56, Y: 56, Z: 0 } : { X: YB.X, Y: YB.Y, Z: GZ };
      for (i = 0; i < 26; i++) { var fx = 22 + Math.floor(hash(i, 21) * 16), fy = Math.floor((hash(i, 22) - 0.5) * (4 + (fx - 22) * 0.7)) + 2; if ((i + Math.floor(now / 500)) % 4 === 0) continue; p = host.screen(bk.X + fx, bk.Y + fy, bk.Z); b.px(p.x, p.y, i % 3 ? C.amb3 : C.white); }
      var hl = host.screen(bk.X + 18, bk.Y + 2, bk.Z + 14); b.px(hl.x, hl.y, C.white); b.px(hl.x + 1, hl.y, C.amb3);
      // 먹자골목 줄 전구
      if (zoneOf(st) === 'alley') for (i = 0; i <= 24; i++) { var t3 = i / 24; p = host.screen(Math.round(116 + 82 * t3), Math.round(-14 + 4 * t3), GZ + 30 - Math.round(Math.sin(t3 * Math.PI) * 6)); b.px(p.x, p.y, C.night1); if (i % 2 === 0) b.px(p.x, p.y + 1, (i / 2 + Math.floor(now / 400)) % 3 ? C.amb3 : C.red2); }
    }
  }
  /* ---------- 사람 ---------- */
  /* 골목 일터는 지붕이 없으니 밤에는 바깥처럼 어둡게 */
  function outLike(X, Y) { var r = regionOf(X, Y); return r === 'out' || (r === 'work' && DEF._rk === 'street'); }
  var HFC = ['................', '.....kkkkkk.....', '....kcccccck....', '...kcccccccck...', '..kccccyycccCk..', '.kcccCccccccCCk.', '.kBBBBBBBBBBBBk.', '.khHssssssssHhk.', '.khHsessssesHhk.', '.khHsessssesHhk.', '.khHrssmmssrHhk.', '.kHhkSssssSkhHk.', '..kk.kkkkkk.kk..'];
  var HBC = ['................', '.....kkkkkk.....', '....kcccccck....', '...kcccccccck...', '..kccccccccCCk..', '.kcccCccccccCCk.', '.kcccccyycccCCk.', '.kBBBBBBBBBBBBk.', '.kHhhhhhhhhhHHk.', '.kHHhhhhhhhHHHk.', '.kHHHhhhhhHHHHk.', '..kHHHSssHHHk...', '...kkkkkkkkkk...'];
  function helmMap(c, C2, y, hair, Hair) { return { k: C.night0, c: c, C: C2, B: C.night1, h: hair || C.night2, H: Hair || C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: y }; }
  var HM_HERO = helmMap(C.white, C.slate4, C.amb2);
  var HM_MATE = helmMap(C.night2, C.night1, C.amb2, C.wood1, C.wood0);
  var HM_EUN = helmMap(C.lilac, C.plum, C.white);
  var HEADS = { helm: [HFC, HBC], hair: [HF, HB] };
  var UC = {};
  function blackShoes(s) {
    var d = new Uint32Array(s.d), bt = ISO.hex(C.wood1), nb = ISO.hex(C.night1);
    for (var i = (s.cut || 13) * s.w; i < d.length; i++) if (d[i] === bt) d[i] = nb;
    return { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
  }
  function unit(spec, pose) {
    var key = spec.id + pose; if (UC[key]) return UC[key];
    var rows = HEADS[spec.head || 'hair'], back = pose.indexOf('back') === 0 || pose === 'write', s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(spec.o, 'back0'), rows[1], spec.hm));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(spec.o, 'sit'), rows[0], spec.hm);
    else s = withHead(PEOPLE.adult(spec.o, pose), back ? rows[1] : rows[0], spec.hm);
    s = blackShoes(s);
    if (spec.glasses && !back) s = glasses(s);
    if (spec.small && pose !== 'sit' && pose !== 'sitf') s = shorten(s, spec.small);
    return (UC[key] = s);
  }
  function nightLook2(fn) { return function (pose, now) { var s = fn.call(this, pose, now); return DEF._night && outLike(this.X, this.Y) ? nightMap(s) : s; }; }
  function specLook(spec) { return nightLook2(function (p) { return unit(spec, p); }); }
  /* 바깥(골목 포함)에서는 헬멧, 안에서는 머리 */
  function helmLook(helm, hair) { return nightLook2(function (p) { var r = regionOf(this.X, this.Y), inn = r === 'home' || (r === 'work' && DEF._rk !== 'street'); return unit(inn ? hair : helm, p); }); }
  function hairMap(h, H) { return Object.assign({}, HMAP, { h: h, H: H }); }
  var JKU = { hair: C.night2, Hair: C.night0, cloth: C.slate2, Cloth: C.slate1, pants: C.night1, Pants: C.night0 };
  var RAINY = { hair: C.night2, Hair: C.night0, cloth: C.amb3, Cloth: C.amb2, pants: C.night1, Pants: C.night0 };
  var RAINB = { hair: C.night2, Hair: C.night0, cloth: C.blue2, Cloth: C.blue1, pants: C.night1, Pants: C.night0 };
  var SUITU = { hair: C.night2, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.night1, Pants: C.night0 };
  function heroSpecs(of, wx) {
    var o = of === 'rain' ? RAINB : of === 'suit' ? SUITU : (wx === 'rain' && of !== 'vest') ? RAINY : JKU, id = 'h' + (of || '') + (o === RAINY ? 'y' : '');
    return { helm: { id: id + 'H', o: o, head: of === 'suit' ? 'hair' : 'helm', hm: of === 'suit' ? HMAP : HM_HERO }, hair: { id: id + 'R', o: o, head: 'hair', hm: HMAP } };
  }
  function outfitFor() { var d = DEF._dress; return d && DRESS_IDS.indexOf(d) >= 0 ? d : null; }
  var DRESS_IDS = ['vest', 'rain', 'suit'];
  function mgrSpec(sg) {
    var gray = sg >= 8;
    return { id: 'mgr' + (gray ? 1 : 0), o: { hair: gray ? C.slate4 : C.night1, Hair: gray ? C.slate3 : C.night0, cloth: C.slate5, Cloth: C.slate4, pants: C.slate2, Pants: C.slate1 }, head: 'hair', hm: gray ? hairMap(C.slate4, C.slate3) : hairMap(C.night1, C.night0), glasses: gray };
  }
  var MATEO = { hair: C.wood1, Hair: C.wood0, cloth: C.night2, Cloth: C.night1, pants: C.slate2, Pants: C.slate1 };
  var SPEC_MATE = { id: 'mate', o: MATEO, head: 'helm', hm: HM_MATE };
  var SPEC_MATEI = { id: 'mateI', o: MATEO, head: 'hair', hm: hairMap(C.wood1, C.wood0) };
  var SPEC_JIN = { id: 'jin', o: { hair: C.slate3, Hair: C.slate2, cloth: C.white, Cloth: C.slate5, pants: C.slate2, Pants: C.slate1 }, head: 'hair', hm: hairMap(C.slate3, C.slate2) };
  var SPEC_JINC = { id: 'jinC', o: { hair: C.slate4, Hair: C.slate3, cloth: C.leaf2, Cloth: C.leaf1, pants: C.sand1, Pants: C.wood1 }, head: 'hair', hm: hairMap(C.slate4, C.slate3) };
  var SPEC_BOM = { id: 'bom', o: { hair: C.wood1, Hair: C.wood0, cloth: C.cream, Cloth: C.sand3, pants: C.blue1, Pants: C.blue0 }, head: 'hair', hm: hairMap(C.wood1, C.wood0), small: 3 };
  var EUNO = { hair: C.night1, Hair: C.night0, cloth: C.plum, Cloth: C.night2, pants: C.night1, Pants: C.night0 };
  var SPEC_EUN = { id: 'eun', o: EUNO, head: 'helm', hm: HM_EUN, small: 1 };
  var SPEC_EUNI = { id: 'eunI', o: EUNO, head: 'hair', hm: hairMap(C.night1, C.night0), small: 1 };
  var SPEC_KID = { id: 'kid', o: { hair: C.wood1, Hair: C.wood0, cloth: C.amb2, Cloth: C.amb1, pants: C.blue1, Pants: C.blue0 }, head: 'hair', hm: hairMap(C.wood1, C.wood0), small: 6 };
  var SPEC_KID2 = { id: 'kid2', o: { hair: C.night1, Hair: C.night0, cloth: C.red2, Cloth: C.red1, pants: C.slate2, Pants: C.slate1 }, head: 'hair', hm: hairMap(C.night1, C.night0), small: 6 };
  function civSpec(i, small) { var L = ADLOOK[i % ADLOOK.length]; return { id: 'civ' + i + '_' + (small | 0), o: { hair: L.hair, Hair: L.Hair, cloth: L.cloth, Cloth: L.Cloth, pants: i % 2 ? C.slate2 : C.blue1, Pants: i % 2 ? C.slate1 : C.blue0 }, head: 'hair', hm: hairMap(L.hair, L.Hair), small: small | 0 }; }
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
  function spotAt(X, Y) { for (var k in SP) if (Math.abs(SP[k].X - X) < 1 && Math.abs(SP[k].Y - Y) < 1 && k !== 'door') return k; return null; }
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

  /* 몸 위에 덧그리기: 조끼, 앞치마, 휴대폰, 물병 */
  function bodyPx(b, p, now, w) {
    var s = w.sprite(now); if (!s) return null;
    var pose = w.target ? (w.dir || 'front') : w.pose, top = p.y - s.ay, x0 = p.x - s.ax, fl = !!w.flip, nt = DEF._night && outLike(w.X, w.Y);
    return { front: pose.indexOf('front') === 0 || pose === 'sitf', back: pose.indexOf('back') === 0, sit: !w.target && (w.pose === 'sit' || w.pose === 'sitf'), s: s,
      px: function (c, r, col) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + r, nt ? (NM[col] || col) : col); } };
  }
  /* 바람막이: 흰 깃(V)을 덮고 가운데 지퍼 한 줄 */
  function zipOn(q, col, zip) {
    if (!q || !q.front) return;
    for (var vy = 13; vy < (q.sit ? 19 : 21); vy++) { q.px(6, vy, col); q.px(8, vy, col); q.px(9, vy, col); q.px(7, vy, vy === 13 ? col : zip); }
  }
  function vestOn(q, col, stripe) {
    if (!q || q.sit && !q.front) return;
    for (var vy = 13; vy < 20; vy++) for (var vx = 4; vx < 12; vx++) { if (q.front && vx > 6 && vx < 9 && vy < 16) continue; q.px(vx, vy, stripe && (vy === 16 || vy === 18) ? stripe : col); }
  }
  function apronOn(q, col) {
    if (!q || !q.front) return;
    for (var vy = 15; vy < (q.sit ? 20 : 24); vy++) for (var vx = 5; vx < 11; vx++) q.px(vx, vy, vy === 15 && (vx === 5 || vx === 10) ? C.white : col);
  }
  function phonesOn(q, two, now) {
    if (!q || !q.front || q.sit) return;
    var bl = Math.floor(now / 500) % 2;
    q.px(3, 19, C.night0); q.px(3, 20, bl ? C.blue3 : C.white); q.px(3, 21, C.night0);
    if (two) { q.px(12, 19, C.night0); q.px(12, 20, bl ? C.white : C.lilac); q.px(12, 21, C.night0); }
  }

  DEF.populate = function (host, o) {
    o = o || {};
    host._popO = o;
    var st = host.state || {}, rk = roomKind(st), dress = DEF._dress, sg = stageOf(st);
    setSpots(st); DEF._rk = rk;
    var keep = host.hero && host.actors && host.actors.indexOf(host.hero) >= 0 ? host.hero : null;
    host.actors = []; host.crew = [];
    var H = keep;
    if (!H) {
      var s0 = SP[o.at] || SP.phone;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.036, look: function (p) {
        var hs = heroSpecs(outfitFor(), wxOf(DEF._st || {})), r = regionOf(this.X, this.Y), inn = r === 'home' || (r === 'work' && DEF._rk !== 'street');
        var s = unit(inn ? hs.hair : hs.helm, p); return DEF._night && outLike(this.X, this.Y) ? nightMap(s) : s; } });
      H._speed0 = 0.036; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : 'phone');
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    var boss = on(st, 'boss'), stand = function (spec, X, Y, flip, role, look) {
      var a = mk({ X: X, Y: Y, pose: 'front0', speed: 0.028, look: look || specLook(spec) }); a.flip = !!flip; a.autoZ = true; a.Z = zAt(X, Y); if (role) a.role = role; host.actors.push(a); return a;
    };
    // 오 지사장: 남색 조끼, 휴대폰 둘
    var mp = rk === 'street' ? [100, 44, true] : rk === 'branch' ? (boss ? [14, 80, false] : [88, 38, true]) : [188, 40, true];
    var M = stand(mgrSpec(sg), mp[0], mp[1], mp[2], 'manager');
    M.after = function (b, p, now) { var q = bodyPx(b, p, now, M); vestOn(q, C.night1, null); phonesOn(q, true, now); };
    host.manager = M;
    // 도하: 주황 배달통, 6년차부터 지사 조끼, 10년차부터 팀장(헬멧 벗고 안에서)
    var lead = sg >= 6, tp = rk === 'street' ? [34, 40, false] : rk === 'branch' ? (lead ? [36, 34, false] : [36, 34, false]) : [170, 80, false];
    var T = stand(null, tp[0], tp[1], tp[2], 'mate', lead && rk === 'branch' ? specLook(SPEC_MATEI) : helmLook(SPEC_MATE, SPEC_MATEI));
    T.after = function (b, p, now) { var q = bodyPx(b, p, now, T); zipOn(q, C.night2, C.slate3); if (sg >= 4) vestOn(q, C.blue0, lead ? C.amb2 : null); else if (q && q.front) for (var k = 4; k < 12; k++) q.px(k, 17, k === 7 ? C.slate3 : C.amb2); };
    host.mate = T;
    // 진 사장: 마루치킨 앞치마와 물병, 12년차 뒤로는 편한 옷
    var casual = sg >= 7, jp = rk === 'street' ? [24, 12, false] : rk === 'shop' ? (boss ? [12, 50, false] : [14, 16, false]) : [OUT1.X - 6, OUT1.Y - 2, true];
    var Sn = stand(casual ? SPEC_JINC : SPEC_JIN, jp[0], jp[1], jp[2], 'senior');
    Sn.after = function (b, p, now) { var q = bodyPx(b, p, now, Sn); if (!casual) apronOn(q, C.red1); if (q && q.front && !q.sit) { q.px(12, 18, C.blue3); q.px(12, 19, C.blue2); q.px(12, 20, C.blue2); } };
    host.senior = Sn;
    // 새봄(1~4년차, 찜닭집 알바 앞치마) → 은재(6년차부터, 보라 배달통 시간제 기사)
    var Hm;
    if (sg <= 3) {
      var hp = rk === 'street' ? [44, 14, true] : rk === 'shop' ? [46, 40, true] : [300, 84, true];
      Hm = stand(SPEC_BOM, hp[0], hp[1], hp[2], 'student');
      Hm.after = function (b, p, now) { apronOn(bodyPx(b, p, now, Hm), C.amb1); };
    } else {
      var ep = rk === 'street' ? [86, 40, true] : rk === 'branch' ? [76, 82, true] : rk === 'garage' ? [52, 78, true] : [150, 82, false];
      Hm = stand(null, ep[0], ep[1], ep[2], 'student', helmLook(SPEC_EUN, SPEC_EUNI));
      Hm.after = function (b, p, now) { var q = bodyPx(b, p, now, Hm); zipOn(q, C.plum, C.lilac); };
    }
    host.student = Hm;
    host.passers = [];
    [[-520, WALK_A + 2, 440, 0, 0], [440, WALK_B + 3, -520, 3, 2], [-420, WALK_B - 1, 300, 7, 6]].forEach(function (pp, j) {
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: 0.022, look: specLook(civSpec(pp[3])) });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      host.actors.push(w); host.passers.push(w);
    });
    for (var ri = 0; ri < 3; ri++) {
      var kw = mk({ X: 470 + ri * 10, Y: WALK_B - 2 + (ri % 2) * 3, pose: 'front0', speed: 0.026, look: specLook(ri === 1 ? SPEC_KID2 : ri === 2 ? civSpec(2, 6) : SPEC_KID) });
      kw.Z = GZ; kw.from = 470 + ri * 10; kw.to = -560 + ri * 10; kw.autoZ = true; kw.wait = 6000 + ri * 180; kw.run = true;
      host.actors.push(kw); host.passers.push(kw);
    }
    host.bus = host.bus || { X: -560, Y: 110, mode: 'drive', t: 0, speed: 0.05, stopped: false };
    host.car = host.car || { X: 500, Y: 124, speed: 0.07, kind: 'taxi' };
    host.moto = host.moto || { X: -700, on: false, kind: 'motoP' };
    var BUS = { X: host.bus.X, Y: 110, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('cbus', function () { return cityBusSpr(R.green); }); } };
    var CAR = { X: host.car.X, Y: 124, Z: GZ, key: 0, vehicle: true, sprite: function () { var k = host.car.kind; return outerCache('car_' + k, function () { return k === 'taxi' ? taxiSpr(!!DEF._night) : k.indexOf('moto') === 0 ? roadMoto(k, true) : carSpr(k === 'c1' ? R.blue : k === 'c2' ? R.dark : WHITE, !!DEF._night); }); } };
    var MOTO = { X: host.moto.X, Y: 113, Z: GZ, key: 0, vehicle: true, hidden: true, sprite: function () { var k = host.moto.kind; return outerCache('mr_' + k, function () { return roadMoto(k, false); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null); MOTO.tap = CRITTERS.poke('honk', 'star');
    host.actors.push(BUS, CAR, MOTO); host._busO = BUS; host._carO = CAR; host._motoO = MOTO;
    dressPeople(host, dress, st);
    host._lpk = popKey(st);
  };
  /* 찻길을 달리는 배달 오토바이: 달리미 주황 / 콜마루 보라, 앞으로만 달린다 */
  function roadMoto(k, rev) {
    var P = k === 'motoP';
    return motoS({ body: P ? WHITE : R.red, box: P ? CMR : DAL, stripe: C.white, wear: 0, rev: rev, rider: { c: P ? C.plum : C.night2, C: C.night1, helm: P ? CMR : WHITE, line: C.amb2 }, lamp: !!DEF._night });
  }
  function dressPeople(host, dress, st) {
    host.extras = [];
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var per = function (X, Y, flip, look, after) { var w = add(mk({ X: X, Y: Y, pose: 'front0', speed: 0.03, look: look })); w.flip = flip; w.Z = zAt(X, Y); w.autoZ = true; if (after) w.after = after; return w; };
    var sg = stageOf(st);
    if (dress === 'vest') { // 교통안전 교육: 강사(형광 조끼)와 함께 듣는 기사들
      var tchr = per(190, 40, true, specLook(civSpec(5)));
      tchr.after = function (b, p, now) { vestOn(bodyPx(b, p, now, tchr), C.leaf3, C.white); };
      per(160, 44, false, helmLook(SPEC_MATE, SPEC_MATEI));
      if (sg >= 4) per(150, 38, false, helmLook(SPEC_EUN, SPEC_EUNI)); else per(150, 38, false, specLook(civSpec(3)));
    } else if (dress === 'rain') { // 장마철 비옷 나눔
      per(SP.event_a.X + 16, SP.event_a.Y + 2, true, specLook(mgrSpec(Math.min(sg, 7))));
      per(SP.event_a.X - 8, SP.event_a.Y + 2, false, helmLook(SPEC_MATE, SPEC_MATEI));
    } else if (dress === 'suit') { // 모임 발표·계약
      [[150, 66], [158, 70], [186, 70], [194, 64]].forEach(function (p, i) { per(p[0], p[1], i % 2 === 1, specLook(civSpec(i + 1))); });
      per(SP.event_a.X + 16, SP.event_a.Y + 2, true, specLook(SPEC_MATEI));
    }
  }
  function popKey(st) { return [roomKind(st), stageOf(st), DEF._dress || '', homeKind(st), on(st, 'boss') ? 1 : 0].join('|'); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 바람막이 주황 줄, 지사 조끼, 형광 조끼, 휴대폰 */
  function heroAfter(b, p, now, host, h) {
    var q = bodyPx(b, p, now, h); if (!q) return;
    var dress = DEF._dress, st = host.state || {}, wx = wxOf(st), k;
    if (dress !== 'suit') zipOn(q, dress === 'rain' ? C.blue2 : wx === 'rain' && dress !== 'vest' ? C.amb3 : C.slate2, dress === 'rain' ? C.blue3 : wx === 'rain' && dress !== 'vest' ? C.amb2 : C.slate4);
    if (!dress && wx !== 'rain') { if (st.path === 'branch') vestOn(q, C.blue0, C.amb2); else if (!q.sit || q.front) for (k = 4; k < 12; k++) q.px(k, 17, k === 7 ? C.slate4 : C.amb2); }
    if (dress === 'vest') vestOn(q, C.leaf3, C.white);
    if (dress === 'suit' && q.front) { for (k = 14; k < 20; k++) q.px(7, k, k === 14 ? C.white : C.blue1); q.px(8, 14, C.white); }
    if ((h._at === 'phone' || h._at === 'settle') && !h.target && Math.floor(now / 2400) % 2 === 0) phonesOn(q, false, now);
    if (h._at === 'desk' && !h.target && !dress && Math.floor(now / 3000) % 3 === 0 && q.front) { q.px(6, 18, C.white); q.px(7, 18, C.white); q.px(6, 19, C.slate4); q.px(7, 19, C.white); }
  }

  /* ---------- 장면 속 생활 ---------- */
  var WAIT = { phone: 5200, bike: 4600, shop1: 4600, shop2: 5200, apt: 4600, rest: 6500, desk: 7000, fix: 4600, road: 3600, home_door: 3600, home_desk: 5200, event_a: 6000, event_b: 4000, event_c: 5200 };
  function planOf(st) {
    var rk = roomKind(st);
    if (rk === 'street') return ['phone', 'shop1', 'bike', 'apt', 'phone', 'shop2', 'bike', 'road', 'rest', 'fix', 'desk', 'home_desk'];
    if (rk === 'branch') return ['desk', 'phone', 'desk', 'shop1', 'bike', 'apt', 'desk', 'fix', 'rest', 'home_desk'];
    if (rk === 'shop') return ['desk', 'shop1', 'desk', 'phone', 'bike', 'apt', 'shop1', 'rest', 'home_desk'];
    return ['fix', 'desk', 'fix', 'phone', 'bike', 'desk', 'shop2', 'rest', 'home_desk'];
  }
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq) return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'vest') step = h._at === 'event_c' ? 'bike' : 'event_c';
    else if (dress === 'rain' || dress === 'suit') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (on(st, 'waiting')) step = 'shop2';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function near(a, h, d) { return a && !a.hidden && Math.abs(a.X - h.X) + Math.abs(a.Y - h.Y) < (d || 60); }
  function afterArrive(host, h, key) {
    var st = host.state || {}, later = function (a, kind, ms) { if (a) setTimeout(function () { host.bubble(a, kind, 1300); }, ms || 700); };
    if (key === 'phone') host.bubble(h, clampN(st.calls, 0, 6) >= 4 ? 'bang' : 'phone', 1400);
    if (key === 'shop1') { host.bubble(h, 'ask', 1200); if (near(host.senior, h)) later(host.senior, 'heart'); }
    if (key === 'shop2') host.bubble(h, on(st, 'waiting') ? 'sweat' : 'dots', 1400);
    if (key === 'bike') host.bubble(h, safeOf(st) < 40 ? 'sweat' : 'idea', 1300);
    if (key === 'apt') host.bubble(h, Math.random() < 0.5 ? 'mail' : 'star', 1300);
    if (key === 'rest') host.bubble(h, wxOf(st) === 'heat' ? 'sweat' : 'sleepy', 1500);
    if (key === 'fix') host.bubble(h, Math.random() < 0.5 ? 'idea' : 'dots', 1300);
    if (key === 'desk' && Math.random() < 0.7) host.bubble(h, ['doc', 'dots', 'idea'][Math.floor(Math.random() * 3)], 1400);
    if (key === 'road' && near(host.mate, h, 90)) later(host.mate, 'laugh');
    if (key === 'home_desk') host.bubble(h, host._zz ? 'sleepy' : 'coin', 1500);
    if (key === 'event_a') host.bubble(h, 'star', 1300);
    if (key === 'event_c') { host.bubble(h, 'idea', 1200); (host.extras || []).slice(0, 2).forEach(function (e, i) { later(e, 'heart', 600 + i * 300); }); }
  }
  function goSpot(host, h, key, wait) {
    var sp = SP[key];
    h.go(sp.X, sp.Y, function () { arrive(h, key); h._until = performance.now() + wait; afterArrive(host, h, key); }, true);
  }
  function roomLife(host, now) {
    if (!host._nk || now > host._nk) {
      host._nk = now + 1800 + Math.random() * 2400;
      var ex = (host.extras || []).filter(function (e) { return !e.hidden; });
      if (ex.length && Math.random() < 0.6) { var e = ex[Math.floor(Math.random() * ex.length)]; host.bubble(e, DEF._dress === 'suit' ? 'heart' : DEF._dress === 'rain' ? 'sweat' : 'idea', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pick = [host.manager, host.mate, host.senior, host.student].filter(function (a) { return a && !a.hidden; });
      if (pick.length) {
        var a = pick[Math.floor(Math.random() * pick.length)];
        var kinds = a === host.manager ? ['phone', 'doc', 'ask'] : a === host.mate ? ['music', 'laugh', 'idea'] : a === host.senior ? ['heart', 'laugh', 'sweat'] : ['note', 'heart', 'phone'];
        host.bubble(a, kinds[Math.floor(Math.random() * kinds.length)], 1500);
      }
    }
  }
  var CARK = ['taxi', 'c0', 'motoO', 'c1', 'motoP', 'taxi', 'c2', 'motoO'];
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
    var car = host.car, sp = car.kind.indexOf('moto') === 0 ? 0.09 : car.speed;
    car.X -= sp * dt; if (car.X < -640) { car.X = 760 + Math.random() * 400; car.kind = CARK[Math.floor(Math.random() * CARK.length)]; }
    var Cc = host._carO; if (Cc) { Cc.X = Math.round(car.X); Cc.key = 5000 + Cc.X + 11 + 124 + 4; }
    // 버스가 없는 사이 오른쪽으로 달리는 배달 오토바이
    var m = host.moto;
    if (!m.on && bus.mode === 'gap' && Math.random() < 0.004 * dt / 16) { m.on = true; m.X = -640; m.kind = Math.random() < 0.5 ? 'motoP' : 'motoO'; }
    if (m.on) { m.X += 0.085 * dt; if (m.X > 760) m.on = false; }
    var Mo = host._motoO; if (Mo) { Mo.X = Math.round(m.X); Mo.hidden = !m.on; Mo.key = 5000 + Mo.X + 11 + 113 + 4; }
  }
  function passers(host, now, dt) {
    (host.passers || []).forEach(function (w) {
      if (w.target) return;
      if (w.wait > 0) return;
      if (Math.abs(w.X - w.to) < 2) { w.hidden = true; w.X = w.from; w.wait = w.run ? 16000 + Math.random() * 9000 : 2000 + Math.random() * 6000; return; }
      w.hidden = false; Walker.prototype.go.call(w, w.to, w.Y);
    });
  }
  /* 참새: 마당 뒤 새 둘은 참새 그림으로(엔진의 새는 비둘기 하나뿐) */
  var SPW = {
    peck0: ['.....kk.', '....kOOk', 'kk.kOOek', 'kOkOOooa', '.kOOoook', '..kkkkk.', '...s.s..'],
    peck1: ['........', '........', 'kk..kk..', 'kOkkOOk.', '.kOOoOOka', '..kkkkk.', '...s.s..'],
    fly0: ['k......k', 'Ok....kO', '.Ok..kO.', '..kOOk..', '...kk...'],
    fly1: ['........', 'kkk..kkk', '.OOkkOO.', '..kOOk..', '...kk...']
  };
  var SPWM = { k: C.wood0, O: C.wood2, o: C.sand2, e: C.night0, a: C.amb1, s: C.wood1 };
  function sparrows(host) {
    (host.actors || []).forEach(function (a) {
      if (a.crit !== 'bird' || a._spw || !a.area || a.area[0] !== SPW_AREA[0]) return;
      a._spw = true;
      a._spr0 = function (now) {
        if (this.mode === 'fly' || this.mode === 'back') { var g = Math.floor(now / 80) % 2; return CRITTERS.sprite('spf' + g, SPW['fly' + g], SPWM, 4, 3); }
        var p = ((now + this.ph) % 1200) < 200 ? 1 : 0; return CRITTERS.sprite('spp' + p, SPW['peck' + p], SPWM, 4, 6);
      };
    });
  }
  var DOG = {
    walk0: ['.........kk..', '.k......kOOk.', 'kOk.....kOOek', '.kOkkkkkOOOOk', '..kOOoooOOkk.', '..kOooooook..', '...k.k..k.k..'],
    walk1: ['.........kk..', '..k.....kOOk.', '.kOk....kOOek', '..kOkkkkOOOOk', '..kOOoooOOkk.', '..kOooooook..', '..k...kk...k.'],
    sit: ['...kk.....', '..kOOk....', '.kOOOek...', '.kOOOOk...', '..kOooOk..', '.kOoooOk..', 'kOkOoooOk.', 'k.kOooOk..', '..kkkkkk..'],
    sleep: ['.....kk..k.', '..kkkkOOkOk', '.kOoooOOOek', 'kOooooooOk.', 'kOOooooOOk.', '.kkkkkkkkk.']
  };
  var DOGM = { k: C.night0, o: C.cream, O: C.white, e: C.night0 };
  function dogs(host) {
    (host.actors || []).forEach(function (a) {
      if (a.crit !== 'cat' || a._dog || !a.area || a.area[0] !== DOG_AREA[0]) return;
      a._dog = true;
      a._spr0 = function (now) {
        if (this.mode === 'walk') { var f = Math.floor(now / 160) % 2; return CRITTERS.sprite('dgw' + f, DOG['walk' + f], DOGM, 7, 6); }
        if (this.mode === 'sleep') return CRITTERS.sprite('dgs', DOG.sleep, DOGM, 6, 5);
        return CRITTERS.sprite('dgt', DOG.sit, DOGM, 5, 8);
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
    sparrows(host);
    dogs(host);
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
    DEF._dress = id && DRESS_IDS.indexOf(id) >= 0 ? id : null;
    if (host) { host.sig = ''; host.setState(host.state); if (host.hero) { host.hero._until = 0; host.hero._ext = 0; } repop(host); }
  };
  DEF.onView = function (host) {
    if (tooSmall(host.W, host.H) && host.hero) {
      var t = camFor(host.W, host.H, { X: host.hero.X, Y: host.hero.Y, Z: host.hero.Z || 0 });
      if (t.cx !== host.cx || t.cy !== host.cy) { host.cx = t.cx; host.cy = t.cy; host.ground = new ISO.Buf(host.W, host.H); ground(host.ground, host.cx, host.cy); }
    }
  };
  function glovesSpr() { return ISO.grid(['.kk..kk.', 'kOOkkOOk', 'kOOkkOOk', 'kOakkaOk', 'kOOkkOOk', '.kkk.kkk'], { k: C.night0, O: C.night2, a: C.amb2 }, 4, 6); }
  function seatSprD() { var P = new ISO.Painter(40); P.box(0, 0, 0, 8, 5, 2, R.amber, { paint: function (f, u, v) { return f === 'top' && (u + v) % 2 ? C.red2 : null; } }); return P.sprite(); }
  function helmIcon() { var P = new ISO.Painter(40); helmetOn(P, 0, 0, 0, WHITE, true); return P.sprite(); }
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
      case 'helmet': put(helmIcon()); break;
      case 'gloves': put(glovesSpr()); break;
      case 'raincoat': put(helmetHangSpr(false, false, true, true)); break;
      case 'mount': put(phoneSpr(4, true, 0, 0, C.amb1, true)); break;
      case 'seat': put(seatSprD()); break;
      case 'charger': put(chargePhoneSpr(1)); break;
      case 'boots': put(rainBootsSpr()); break;
      case 'plant': put(plantSpr(2)); break;
      case 'kettle': put(kettleSpr()); break;
      case 'lamp': put(deskLampSpr()); break;
      case 'fan': put(fanSpr(1)); break;
      case 'heater': put(heaterSpr(1)); break;
      case 'shelf': put(bookCase(18, 26)); break;
      default: put(toolboxSpr());
    }
    return b.toCanvas();
  };

  var SPW_AREA = [156, -22, 196, 6], DOG_AREA = [190, 40, 206, 50];
  DEF.critters = function () {
    var walkKey = function (o) { return band(o.Y) + o.X + o.Y + 0.5; };
    return [
      { kind: 'cat', X: -96, Y: 86, Z: GZ, area: [-112, 83, -74, 90], color: 'gray', key: walkKey },
      { kind: 'cat', X: -40, Y: 214, Z: GZ, area: [-56, 208, -30, 222], color: 'amber', key: walkKey },
      { kind: 'cat', X: 60, Y: HY + 62, Z: 0, area: [46, HY + 56, 70, HY + 68], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: 196, Y: 44, Z: GZ, area: DOG_AREA.slice(), color: 'amber', key: walkKey }
    ].concat([[-10, 98], [-2, 100], [6, 97]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [-20, 94, 12, 106], key: walkKey }; }))
      .concat([[156, 142], [170, 144]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [146, 138, 192, 150], key: walkKey }; }))
      .concat([[168, -8], [184, -2]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: SPW_AREA.slice(), key: walkKey }; }));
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
  DEF.dressIds = DRESS_IDS.slice();
  DEF.roles = ['hero', 'student', 'manager', 'mate', 'senior'];
  DEF.parts = function () {
    var s0 = { stage: 3, bag: 1, app: 1, map: 1, check: 1 };
    return {
      '원룸': homeShell('one', {}), '가족 집': homeShell('fam', {}), '골목 일터': roomShell('street', s0), '지사 사무실': roomShell('branch', s0), '마루치킨 주방': roomShell('shop', s0), '정비소': roomShell('garage', s0),
      '중고 오토바이': motoS({ body: USED, box: DAL, wear: 2 }), '리스 오토바이': motoS({ body: DAL, box: DAL, stripe: C.white, wear: 0 }), '전기 오토바이': motoS({ body: EVW, box: DAL, ev: true, wear: 0 }),
      '콜마루 오토바이': roadMoto('motoP', false), '달리미 오토바이': roadMoto('motoO', false), '휴대폰(등급 5칸)': phoneSpr(5, true, 3, 0, C.amb1), '배터리 교환함': swapSpr(0),
      '픽업 선반': pickSpr(2, 1), '개업 화환': wreathSpr(), '공구 상자': toolboxSpr(), '점검표': checkBoardSpr(), '헬멧 걸이': helmetHangSpr(true, true, false), '접이식 침대': foldBedSpr(),
      '튀김기': fryerSpr(0), '포장대': packTableSpr(), '배달통 걸이': bagHookSpr(), '충전 선반': chargeRackSpr(3), '헬멧 선반': helmetShelfY(36), '정비 리프트': liftSpr({}),
      '시내버스': cityBusSpr(R.green), '택시': taxiSpr(false), '정류장': busStopSpr('summer', false), '신호등': signalSpr(0, 1), '시장 아치': archSpr('summer', false),
      '노점': stallSpr(R.red, [R.red, R.amber, R.green], 'summer'), '그늘막': shadeSpr('summer'), '염화칼슘': saltSpr(), '쉼터 긴 의자': benchYSpr(18, 'summer'), '동네 지도판': mapBoardSpr(townMapFn)
    };
  };
  root.RIDER_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
