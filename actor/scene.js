/* 배우 「첫 대사」 장면: 소방 장면(firefighter/scene.js)의 짜임(작은 방 + 큰 방 + 바깥, 사람·생활·행사 날)에 방·바깥·사람을 배우 이야기로 바꿨다.
   오른쪽 위 = 일터(state.room: 'studio' 연습실 | 'set' 촬영장 | 'stage' 소극장 무대 | 'musical' 뮤지컬 연습실 | 'booth' 녹음실 | 'dressing' 분장실),
   왼쪽 아래 = 사는 곳(state.home: 'rent' 월세방 | 'parents' 부모님 집).
   바깥 = 새솔동 골목: 카페(계산대), 정류장, 골목극장 입구와 포스터 담, 편의점, 언덕 계단. 지나가는 사람·배달 오토바이·버스·택시, 길고양이·비둘기·까치·카페 앞 강아지.
   상태(booked 달력 칠한 칸, range 프로필 사진 수·옷 색, scripts 대본 더미 높이)는 사는 곳 벽과 일터 코르크판 양쪽에 그린다.
   도시·극단·사람 이름은 모두 지어낸 것이다. 실존 방송사·영화사 로고와 실제 포스터는 그리지 않고, 글자는 그리지 않는다.
   세계 단위 16 = 바닥 한 칸(화면 32×16). 일터 X 0~104, Y 0~88(벽 48). 사는 곳 X 0~88, Y 156~228(벽 40).
   보도 Y 92~108, 찻길 108~136, 보도 136~152. 땅 Z −8. 극장 마당은 일터 오른쪽(X 112~200, Y −62~91), 옆길 X 206~232.
   깊이: Y<92 는 0대, Y<152 는 5000대, 그 밖은 10000대에 X+Y 를 더한다.
   밤(setNight): 방 안은 불이 켜진 그대로, 바깥만 팔레트에서 한 칸씩 어둡게 하고 가로등·극장·카페·편의점 둘레는 낮 색으로 남긴다. */
(function (root) {
  'use strict';
  var C = PAL.C, R = PAL.R;
  /* 소방 남색 세 톤(근무복·장비). 팔레트 안의 색만 쓴다 */
  var TL = { t0: C.blue0, t1: C.night2, t2: C.blue1 };
  var TEAL = { hl: C.blue2, top: TL.t2, left: TL.t1, right: TL.t0, line: C.night0 };
  var MET = { hl: C.white, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var WHITE = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };
  var PAPER = { hl: C.white, top: C.white, left: C.cream, right: C.sand3, line: C.slate3 };
  var NAVY = { hl: C.night3, top: C.night2, left: C.night1, right: C.night0, line: '#0c0c18' };

  var RW = 104, RD = 88, WH = 48, GZ = -8;
  var HY = 156, HW = 88, HD = 72, HWH = 40;
  var SA = 92, RO0 = 108, RO1 = 136, SB = 152;
  var CW0 = 116, CW1 = 132, CWX = 124;
  var SR0 = 206, SR1 = 232;               // 옆길(교차로)
  var YD0 = 112, YD1 = 200;               // 센터 마당
  var WALK_A = 102, WALK_B = 145;
  var STOPX = -36;                         // 정류장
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
  /* 순찰차(X 방향으로 길게): 흰 차체, 옆 파란 띠, 지붕 가운데 경광등(왼쪽 빨강·오른쪽 파랑). lt 0 꺼짐, 1 빨강, 2 파랑 */
  /* =====================================================================
     소방 소품: 펌프차·구급차·구조 공작차(차에 글자는 없다: 빨간 차체와 흰 띠)
     ===================================================================== */
  /* 지붕 경광등 한 줄(Y 방향): lt 0 꺼짐, 1 빨강 켜짐, 2 호박색 켜짐 */
  /* 구조 공작차: 높은 상자 몸통에 장비함 셔터 셋, 지붕 위 장비 */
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
  /* 센터 앞 표지 기둥: 남색 상자에 흰 띠(글자 없음), 위에 작은 빨강·파랑 등 */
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
  /* 노점: 진열대, 줄무늬 차양, 물건 */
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
  /* 축 방향 상자 도우미: 'X' 는 뒤 벽(Y=0)에 붙어 앞면이 left, 'Y' 는 왼쪽 벽(X=0)에 붙어 앞면이 right.
     pf(면 'F'|'T'|'S', u, v): 앞면 u 는 벽을 따라, 윗면은 (벽 따라, 깊이) */
  /* 방화복 걸이: 헬멧 선반, 걸린 방화복 상의·바지, 아래 방화화. mine 이면 첫 벌이 내 것(이름표와 초록 띠) */
  /* 공기호흡기 충전 선반: 칸 다섯(공기통), 위 램프 줄: 초록 g 개, 나머지 빨강. kind 'bag' 이면 구급 가방 선반 */
  /* 구조 장비 선반: 칸마다 덩어리 상자(주황·노랑·검정), 로프 사리, 사다리 */
  /* 호스 말이: lv 0 풀려 바닥에 길게 늘어짐, 1 반쯤 감김, 2 가지런히 감김 */
  /* 소화기 견본 줄: 칸 다섯 중 n 개에 빨간 소화기가 서 있고 나머지는 빈 자리 */
  /* 야외 소품 */
  /* 산불 조심 깃발: 긴 기둥에 주홍 깃발(글자 없음, 노란 줄) */
  /* 훈련 탑: 'hose' 호스 건조탑(호스가 걸림) / 'rope' 로프 훈련탑 */
  /* 출동 지령 패널: 왼쪽 스피커 격자, 오른쪽 램프 여섯(손에 남은 출동 수 n, 맨 끝은 깜박임), 아래 화면 줄 */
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
      if (X >= YD0 && X < YD1 && Y > -34) {                    // 센터 마당
        if (X === YD1 - 1 || Y === -33) return C.slate2;
        c = ((X >> 4) + (Y >> 4)) & 1 ? C.slate4 : C.slate5;
        if (hash(x, y) < 0.04) c = C.slate3;
        // 주차 칸(흰 선)
        if ((X === 114 || X === 146) && Y >= 50 && Y < 90) c = C.white;
        if ((Y === 50 || Y === 70) && X >= 114 && X <= 146) c = C.white;
        // 극장 앞마당: 모래빛 포장
        if (X >= 134 && X <= 198 && Y >= -28 && Y <= 24) { c = (((X >> 3) + (Y >> 3)) & 1) ? C.sand2 : C.sand3; if (hash(x, y) < 0.05) c = C.sand1; if (Y === 24 || X === 134) c = C.sand1; }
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
    if (X > -8 && X < 150 && Y > 86 && Y < 110) best = Math.min(best, 150);
    if (X > 132 && X < 196 && Y > -30 && Y < 22) best = Math.min(best, 110);   // 극장 앞
    if (X > 108 && X < 152 && Y > 50 && Y < 92) best = Math.min(best, 180);
    if (X > -86 && X < -34 && Y > 82 && Y < 108) best = Math.min(best, 100);  // 편의점 앞
    if (X > -58 && X < -14 && Y > 90 && Y < 108) best = Math.min(best, 100);  // 정류장
    if (X > -176 && X < -84 && Y > 74 && Y < 100) best = Math.min(best, 100); // 카페 앞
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
  /* =====================================================================
     배우 장면: 바깥 소품(촬영 차량·골목극장·카페·간판·포스터 벽) — 글자와 실존 로고는 없다
     ===================================================================== */
  var VEL = { hl: C.pink, top: C.red2, left: C.red1, right: C.red0, line: C.night0 };
  var BLACK = { hl: C.slate3, top: C.slate2, left: C.slate1, right: C.night1, line: C.night0 };
  var SHIRT = [C.red2, C.blue2, C.leaf2, C.amb2, C.lilac, C.pink];
  var SHIRT_D = [C.red1, C.blue1, C.leaf1, C.amb1, C.plum, C.red1];
  /* 포스터: 색 덩어리와 사람 실루엣, 아래 줄무늬(글자 없음) */
  var POST = [[C.blue2, C.white, C.night1], [C.amb2, C.night1, C.red2], [C.red1, C.cream, C.amb3], [C.leaf1, C.white, C.leaf3], [C.plum, C.amb3, C.lilac], [C.slate4, C.night1, C.white]];
  function posterFn(i) {
    var p = POST[i % POST.length];
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.cream;
      var y = H - 1 - v, cx = W >> 1;
      if (v <= 3) return (v === 2 && u > 2 && u < W - 3 && u % 5 !== 4) ? p[1] : p[2];
      if (y <= 3) return (y === 2 && u > 2 && u < W - 3 && u % 3 !== 2) ? p[1] : p[0];
      var v0 = Math.floor(H * 0.55), dx = u - cx + (W % 2 ? 0 : 0.5), dy = v - v0;
      if (dx * dx + dy * dy <= 6.5) return p[1];
      if (v < v0 - 2 && Math.abs(u - cx) <= 2 + (v0 - 2 - v) * 0.45) return p[1];
      return ((u + v) % 9 === 0) ? p[2] : p[0];
    };
  }
  function vanSpr(nt) { // 촬영 차량: 흰 승합차(글자 없음). 앞(운전석)이 +X
    var P = new ISO.Painter(100);
    [[5, 0], [5, 10], [19, 0], [19, 10]].forEach(function (p) { P.box(p[0], p[1], 0, 4, 1, 4, R.dark); });
    P.box(0, 0, 2, 27, 11, 9, { hl: C.white, top: C.slate5, left: C.cream, right: C.slate4, line: C.night1 }, { paint: function (f, u, v) {
      if (f === 'left' && v < 4) return v === 3 ? C.white : C.blue1;
      if (f === 'right' && v < 4 && !(v === 1 && (u === 1 || u === 9))) return C.blue0;
      if (f === 'left') {
        if (v > 4 && v < 8 && ((u > 17 && u < 25) || (u > 2 && u < 8))) return nt ? C.night1 : C.blue3;
        if (v === 1) return C.slate4;
        if (u === 15 || u === 11) return C.slate4;
        if (v === 3 && u > 12 && u < 15) return C.slate3;
        if (u === 26 && v > 0 && v < 4) return C.amb2;
      }
      if (f === 'right') { if (v > 4 && v < 8 && u > 1 && u < 9) return nt ? C.night1 : C.blue3; if (v === 1 && (u === 1 || u === 9)) return nt ? C.white : C.amb3; if (v === 2 && u > 2 && u < 8) return C.slate3; }
      if (f === 'top' && u > 3 && u < 24 && v > 1 && v < 9 && (u % 7 === 3)) return C.slate5;
      return null;
    } });
    P.box(4, 2, 11, 15, 7, 2, R.dark, { noHL: true });
    P.box(8, 3, 13, 6, 5, 4, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 2 && u > 0 && u < 5 ? C.blue2 : null; } });
    return P.sprite();
  }
  function signMaskSpr(nt) { // 극단 입간판: 남색 판에 웃는 탈과 우는 탈(글자 없음)
    var P = new ISO.Painter(90);
    var HM = ['.yyy.', 'yeyey', 'yyyyy', 'eyyye', '.eee.', '..y..'], SM = ['.rrr.', 'rerer', 'rrrrr', '.eee.', 'e...e', '..r..'];
    P.box(-1, -1, 0, 4, 4, 2, R.dark);
    P.box(0, 0, 2, 2, 2, 20, MET, { noHL: true });
    P.box(-5, -1, 20, 14, 3, 14, NAVY, { paint: function (f, u, v) {
      if (f === 'top') return nt ? C.amb3 : C.amb2;
      if (f !== 'left') return null;
      if (u === 0 || u === 13 || v === 0 || v === 13) return nt ? C.amb3 : C.amb2;
      var row = 9 - v;
      if (row >= 0 && row < 6) {
        var a = u - 2, b = u - 8, ch = null;
        if (a >= 0 && a < 5) ch = HM[row].charAt(a); else if (b >= 0 && b < 5) ch = SM[row].charAt(b);
        if (ch === 'y') return C.amb3; if (ch === 'r') return C.pink; if (ch === 'e') return C.night0;
      }
      if (v === 11 && u > 2 && u < 11) return nt ? C.white : C.slate5;
      return null;
    } });
    return P.sprite();
  }
  /* 골목극장: 붉은 벽돌, 가운데 큰 문, 문 위 전구 차양, 양옆 포스터 */
  function theaterSpr(se, nt) {
    var W = 76, D = 40, H = 42, P = new ISO.Painter(PS(W, D, H + 24));
    P.box(0, 0, 0, W, D, H, BRICK, { paint: function (f, u, v) {
      if (f === 'top') return se === 'winter' ? C.white : (u < 2 || v < 2 || u >= W - 2 || v >= D - 2) ? C.red0 : (hash(u >> 1, v >> 1) < 0.1 ? C.slate2 : C.slate3);
      var L = f === 'left';
      if (v < 2) return C.slate2;
      if (v >= H - 5) return v === H - 1 ? C.red0 : (v === H - 2 ? C.sand2 : (v === H - 3 ? C.sand3 : C.sand1));
      if (L) {
        if (u >= 32 && u < 46 && v < 22) { // 두 짝 문
          if (u === 32 || u === 45 || v === 21) return C.wood0;
          if (u === 39 || u === 38) return C.wood0;
          if (v > 11 && v < 19 && u % 6 > 0 && u % 6 < 5) return nt ? C.amb3 : C.red2;
          if (u === 36 && v === 9 || u === 41 && v === 9) return C.amb2;
          return nt ? C.red1 : C.wood2;
        }
        var pi = u >= 7 && u < 23 ? 0 : u >= 55 && u < 71 ? 1 : -1;
        if (pi >= 0 && v >= 8 && v < 32) {
          var pu = u - (pi ? 55 : 7), pv = v - 8;
          if (pu === 0 || pu === 15 || pv === 0 || pv === 23) return C.wood1;
          return posterFn(pi ? 3 : 0)(pu - 1, pv - 1, 14, 22) || C.cream;
        }
        if (v > 28 && v < 34 && u > 25 && u < 53) return null;
      } else {
        if (u > 8 && u < 18 && v > 10 && v < 26) return (u === 9 || u === 17 || v === 11 || v === 25) ? C.sand2 : (nt ? C.amb3 : C.blue3);
        if (u > 22 && u < 32 && v > 10 && v < 26) return (u === 23 || u === 31 || v === 11 || v === 25) ? C.sand2 : (nt ? C.amb3 : C.blue3);
      }
      return (hash(u + (L ? 0 : 91), v) < 0.1) ? C.red0 : ((v % 4 === 0 || (u + (v >> 2) * 3) % 8 === 0) ? C.red0 : null);
    } });
    P.box(25, D, 23, 26, 9, 3, R.cream, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 1) return (u % 3 === 1) ? (nt ? C.white : C.amb3) : C.amb1; return v === 0 ? C.amb2 : C.cream; }
      if (f === 'top') return (v === 8 && u % 3 === 1) ? (nt ? C.white : C.amb3) : (se === 'winter' ? C.white : null);
      return null;
    } });
    P.box(25, D + 8, 0, 1, 1, 23, MET, { noHL: true }); P.box(50, D + 8, 0, 1, 1, 23, MET, { noHL: true });
    P.box(4, 4, H, 10, 8, 6, R.slate, { paint: function (f, u, v) { return f === 'top' && se === 'winter' ? C.white : null; } });
    return P.sprite();
  }
  /* 카페 카운터(길가 테이크아웃 바): 나무 앞판, 흰 상판, 커피 머신, 컵들 */
  function cafeBarSpr(se) {
    var P = new ISO.Painter(PS(42, 12, 36));
    P.box(0, 0, 0, 40, 9, 11, R.wood, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 0) return C.wood1; if (v === 9) return C.wood4; if (u % 10 === 0) return C.wood1; if (v > 2 && v < 8 && u % 10 > 1 && u % 10 < 9 && (v === 3 || v === 7)) return C.wood2; }
      return null;
    } });
    P.box(-1, -1, 11, 42, 11, 2, WHITE, { paint: function (f, u, v) { return f === 'top' && se === 'winter' ? C.slate6 : null; } });
    P.box(4, 1, 13, 11, 6, 8, R.dark, { paint: function (f, u, v) { if (f === 'left') { if (v > 4 && v < 7 && u > 1 && u < 9) return C.slate4; if (v === 2 && (u === 2 || u === 5 || u === 8)) return u === 5 ? C.red2 : C.amb2; if (v === 3 && u > 0 && u < 10) return C.slate1; } if (f === 'top') return C.slate3; return null; } });
    P.box(6, 2, 21, 7, 4, 1, MET);
    [[20, C.red2], [24, C.white], [28, C.amb2]].forEach(function (c) { P.box(c[0], 3, 13, 3, 3, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? c[1] : null; } }); });
    P.box(33, 2, 13, 5, 4, 3, R.dark, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 4 && v > 0 && v < 3 ? C.mint : null; } });
    P.box(30, 5, 13, 2, 2, 5, R.green, { paint: function (f) { return f === 'top' ? C.leaf3 : null; } });
    return P.sprite();
  }
  function aboardSpr(se) { // 카페 입간판: 칠판에 분필 줄과 그림(글자 없음)
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 10, 2, 16, R.darkwood, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (u < 1 || u > 8 || v < 1 || v > 14) return C.wood2;
      if (v === 11 && u > 1 && u < 8) return C.white;
      if ((v === 8 || v === 6 || v === 4) && u > 1 && u < 8 - (v % 3)) return C.slate5;
      if (v === 12 && u === 6) return C.pink;
      if (u > 5 && u < 8 && v > 2 && v < 5) return C.amb3;
      return C.board1;
    } });
    return P.sprite();
  }
  /* 포스터 벽(골목 담): n 장이 붙는다. 가을에는 공연이 많아 늘어난다 */
  function posterWallSpr(n, se) {
    var P = new ISO.Painter(130);
    P.box(0, 0, 0, 44, 3, 24, R.slate, { paint: function (f, u, v) {
      if (f === 'top') return se === 'winter' ? C.white : null;
      if (f === 'left') {
        if (v < 2) return C.slate2;
        var k = Math.floor((u - 2) / 10), pu = (u - 2) % 10;
        if (u >= 2 && k < n && k < 4 && pu < 9 && v > 3 && v < 22) {
          if (pu === 0 || v === 4 || v === 21) return C.cream;
          return posterFn(k * 2 + 1)(pu - 1, v - 5, 8, 16) || C.cream;
        }
        if (u % 11 === 0) return C.slate3;
      }
      return null;
    } });
    return P.sprite();
  }
  function stoolOutSpr() { var P = new ISO.Painter(40); P.box(1, 1, 0, 1, 1, 7, MET, { noHL: true }); P.box(4, 1, 0, 1, 1, 7, MET, { noHL: true }); P.box(0, 0, 7, 6, 4, 2, R.red); return P.sprite(); }
  function umbTableSpr(se) { // 카페 앞 작은 탁자와 파라솔
    var P = new ISO.Painter(90);
    P.box(5, 5, 0, 1, 1, 9, MET, { noHL: true }); P.box(2, 2, 9, 7, 7, 1, WHITE);
    P.box(5, 5, 10, 1, 1, 18, MET, { noHL: true });
    if (se !== 'winter') P.box(-6, -6, 26, 19, 19, 2, R.red, { paint: function (f, u, v) { return f === 'top' ? (((u >> 2) + (v >> 2)) & 1 ? C.white : null) : (((u >> 2) & 1) ? C.white : null); } });
    P.box(3, 4, 10, 3, 3, 2, WHITE, { paint: function (f) { return f !== 'top' ? C.red2 : null; } });
    return P.sprite();
  }
  function carpetSpr() { // 행사 날 붉은 카펫과 줄 기둥
    var P = new ISO.Painter(120);
    P.box(0, 0, 0, 50, 14, 1, R.red, { paint: function (f, u, v) { return f === 'top' ? ((u === 0 || v === 0 || u === 49 || v === 13) ? C.amb2 : ((u >> 2) & 1 ? C.red2 : null)) : null; } });
    [0, 24, 48].forEach(function (x) { P.box(x, -3, 0, 2, 2, 8, R.dark, { noHL: true }); P.box(x, 15, 0, 2, 2, 8, R.dark, { noHL: true }); P.box(x - 1, -4, 8, 4, 4, 1, R.amber); P.box(x - 1, 14, 8, 4, 4, 1, R.amber); });
    P.box(0, -3, 6, 49, 1, 1, R.red, { noHL: true }); P.box(0, 16, 6, 49, 1, 1, R.red, { noHL: true });
    return P.sprite();
  }
  function photoBackdropSpr() { // 영화제 포토월: 색 덩어리 판(로고·글자 없음)
    var P = new ISO.Painter(120);
    P.box(0, 0, 0, 40, 2, 28, R.blue, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      var cu = Math.floor(u / 5), cv = Math.floor(v / 5);
      return [C.blue1, C.white, C.red2, C.amb2, C.blue2, C.lilac][(cu * 2 + cv * 3) % 6];
    } });
    P.box(-2, -1, 0, 3, 4, 2, R.dark); P.box(39, -1, 0, 3, 4, 2, R.dark);
    return P.sprite();
  }
  function flagTheaterSpr() { // 개막 날 깃발 줄 대신 서 있는 화환 스탠드
    var P = new ISO.Painter(60);
    P.box(2, 2, 0, 1, 1, 14, MET, { noHL: true }); P.box(7, 2, 0, 1, 1, 14, MET, { noHL: true });
    var s = ISO.grid(['..rr.yy.bb..', '.rRrryYybBb.', 'rRRrryYYbBBb', '.rRrryYybBb.', '..rr.yy.bb..'], { r: C.red2, R: C.pink, y: C.amb2, Y: C.amb3, b: C.blue2, B: C.blue3 });
    P.b.blit(s, P.ox - 5, P.oy - 24);
    return P.sprite();
  }
  /* =====================================================================
     일터·사는 곳 물건: 연습실·촬영장·무대·뮤지컬 연습실·녹음실·분장실, 원룸·부모님 집
     ===================================================================== */
  var FOLD = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.night0 };
  function standSpr(open) { // 보면대: 얇은 기둥과 기울인 받침, 펼친 대본
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 6, 6, 1, R.dark); P.box(2, 2, 1, 1, 1, 18, R.dark, { noHL: true });
    P.box(-3, 2, 19, 12, 2, 10, R.dark, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (open && u > 0 && u < 11 && v > 1 && v < 9) return (u === 5 || u === 6) ? C.slate4 : ((v % 2 === 0 && u > 1 && u < 10) ? C.slate4 : C.white);
      return v === 0 ? C.slate3 : null;
    } });
    return P.sprite();
  }
  function speakerSpr() { // 구석 스피커: 검은 상자, 큰 통과 작은 통
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 8, 7, 16, R.dark, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      var d1 = (u - 4) * (u - 4) + (v - 5) * (v - 5), d2 = (u - 4) * (u - 4) + (v - 12) * (v - 12);
      if (d1 < 8) return d1 < 3 ? C.slate1 : C.slate3;
      if (d2 < 4) return d2 < 1 ? C.slate1 : C.slate3;
      return null;
    } });
    return P.sprite();
  }
  function bottlesSpr() { // 물병 셋
    var P = new ISO.Painter(40);
    [[0, 0], [4, 1], [2, 5]].forEach(function (p, i) { P.box(p[0], p[1], 0, 3, 3, 6, WHITE, { paint: function (f, u, v) { return f !== 'top' ? (v === 5 ? C.blue1 : (v === 2 ? C.blue3 : null)) : C.blue2; } }); });
    return P.sprite();
  }
  function judgeTableSpr() { // 심사 책상: 서류, 이름표 셋(글자 없음)
    var P = new ISO.Painter(70);
    [[1, 1], [27, 1], [1, 8], [27, 8]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 9, R.dark, { noHL: true }); });
    P.box(0, 0, 9, 30, 11, 2, R.wood);
    [4, 12, 20].forEach(function (x, i) { P.box(x, 6, 11, 5, 1, 3, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 1 ? SHIRT[i + 1] : null; } }); P.box(x, 2, 11, 5, 3, 1, PAPER); });
    P.box(24, 3, 11, 4, 4, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.amb2 : null; } });
    return P.sprite();
  }
  function cameraSpr() { // 삼각대 위 영상 카메라(렌즈는 −Y 쪽, 뷰파인더 화면이 보인다)
    var P = new ISO.Painter(110);
    P.box(2, 2, 0, 1, 1, 18, MET, { noHL: true }); P.box(11, 2, 0, 1, 1, 18, MET, { noHL: true }); P.box(7, 11, 0, 1, 1, 18, MET, { noHL: true });
    P.box(3, 3, 17, 8, 8, 2, R.dark);
    P.box(2, 2, 19, 10, 14, 8, R.dark, { paint: function (f, u, v) {
      if (f === 'left') { if (u > 2 && u < 8 && v > 1 && v < 6) return (u + v) % 4 === 0 ? C.blue3 : C.blue1; if (u === 9 && v === 6) return C.red2; if (v === 7) return C.slate2; }
      if (f === 'right' && v === 5 && u % 4 === 1) return C.slate3;
      if (f === 'top' && u === 5) return C.slate3;
      return null;
    } });
    P.box(4, -3, 21, 6, 5, 5, BLACK, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 5 && v < 4 ? C.slate4 : null; } });
    P.box(5, 4, 27, 4, 8, 2, R.dark);
    return P.sprite();
  }
  function lightSpr(dir) { // 촬영 조명: 삼각 받침과 밝은 사각 판. dir 'e' = 판이 +X 쪽을 보고, 's' = +Y 쪽을 본다
    var P = new ISO.Painter(110);
    P.box(2, 2, 0, 1, 1, 4, MET, { noHL: true }); P.box(11, 2, 0, 1, 1, 4, MET, { noHL: true }); P.box(7, 11, 0, 1, 1, 4, MET, { noHL: true });
    P.box(6, 6, 4, 1, 1, 24, MET, { noHL: true });
    var glow = function (u, v, W, H) { return (u === 0 || v === 0 || u === W - 1 || v === H - 1) ? C.slate4 : ((u + v) % 5 === 0 ? C.amb3 : C.white); };
    if (dir === 'e') P.box(6, -1, 24, 3, 14, 14, R.dark, { paint: function (f, u, v) { return f === 'right' ? glow(u, v, 14, 14) : null; } });
    else P.box(-1, 6, 24, 14, 3, 14, R.dark, { paint: function (f, u, v) { return f === 'left' ? glow(u, v, 14, 14) : null; } });
    return P.sprite();
  }
  function slateSpr() { // 슬레이트: 검은 판과 흰 줄 막대(글자 없음)
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 10, 3, 3, R.wood);
    P.box(0, 0, 3, 10, 1, 8, R.dark, { paint: function (f, u, v) { return f === 'left' && v > 1 && v < 7 && u > 0 && u < 9 && (u === 4 || v === 4) ? C.white : null; } });
    P.box(0, -1, 11, 10, 2, 2, R.dark, { paint: function (f, u, v) { return f === 'left' ? (((u + v) >> 1) % 2 ? C.white : C.night0) : (f === 'top' ? (u % 3 === 0 ? C.white : null) : null); } });
    return P.sprite();
  }
  function scrShot(u, v, W, H) { // 모니터에 비친 장면: 하늘색 위, 초록 아래, 사람 실루엣
    var cx = W >> 1;
    if (Math.abs(u - cx) < 2 && v > 1 && v < 4) return C.skin2;
    if (Math.abs(u - cx) < 3 && v >= 0 && v <= 1) return C.night2;
    return v < 3 ? C.leaf1 : C.blue3;
  }
  function monitorCartSpr() { // 모니터 수레
    var P = new ISO.Painter(80);
    [[1, 1], [10, 1], [1, 7], [10, 7]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 2, R.dark); });
    P.box(0, 0, 2, 13, 9, 9, BLACK, { paint: function (f, u, v) { return f === 'left' && v === 6 && u > 1 && u < 11 ? C.slate3 : null; } });
    monitorOn(P, 1, 3, 11, 11, 8, 'Y', scrShot);
    return P.sprite();
  }
  function dirChairSpr(band, dir) { // 접이식 감독 의자: 나무 틀, 천 좌석, 등받이에 이름 색 띠
    var P = new ISO.Painter(70), cloth = { hl: C.cream, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood1 };
    [[0, 0], [7, 0], [0, 7], [7, 7]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 8, R.wood, { noHL: true }); });
    P.box(0, 0, 8, 8, 8, 2, R.wood, { paint: function (f) { return f === 'top' ? C.cream : null; } });
    var bk = function (x, y, w, d) { P.box(x, y, 10, w, d, 8, cloth, { paint: function (f, u, v) { return (f === 'left' || f === 'right') && v === 5 ? band : (v > 5 ? C.cream : null); } }); };
    if (dir === 'w') bk(-1, 0, 1, 8); else if (dir === 'e') bk(8, 0, 1, 8); else bk(0, -1, 8, 1);
    return P.sprite();
  }
  function stageSpr(nt) { // 무대 단: 나무 판, 앞 가장자리 전구, 가운데 표시
    var P = new ISO.Painter(220), W = STG.w, D = STG.d, Zh = STG.z;
    P.box(0, 0, 0, W, D, Zh, R.darkwood, { paint: function (f, u, v) {
      if (f === 'top') {
        if (u === 0 || v === 0 || u === W - 1 || v === D - 1) return C.wood4;
        for (var i = 0; i < 3; i++) { var px = 18 + i * 30, dx = (u - px) / 14, dy = (v - 26) / 11; if (dx * dx + dy * dy < 1) return (v % 5 === 0) ? C.wood3 : C.wood4; }
        if ((Math.abs(u - 48) < 3 && Math.abs(v - 26) < 1) || (Math.abs(v - 26) < 3 && Math.abs(u - 48) < 1)) return C.amb2;
        if (v % 6 === 0) return C.wood1;
        return ((u >> 4) + (v / 6 | 0)) % 2 ? C.wood2 : C.wood3;
      }
      if (f === 'left') { if (v === Zh - 1) return C.wood4; if (u % 8 === 4 && v === 2 && u > 6 && u < W - 6) return nt ? C.amb3 : C.amb1; return null; }
      return null;
    } });
    return P.sprite();
  }
  function rigSpr(nt) { // 조명 틀: 기둥 둘, 가로 관, 매단 무대 조명 넷
    var P = new ISO.Painter(160), L = 88;
    P.box(0, 0, 0, 2, 2, 42, MET, { noHL: true }); P.box(L, 0, 0, 2, 2, 42, MET, { noHL: true });
    P.box(0, 0, 40, L + 2, 2, 2, R.dark);
    [10, 30, 50, 70].forEach(function (x, i) {
      P.box(x, 0, 34, 6, 4, 6, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 5 && v < 3 ? (nt || i % 2 ? C.amb3 : C.amb2) : null; } });
      P.box(x + 2, 0, 40, 2, 2, 1, R.dark);
    });
    return P.sprite();
  }
  function audRowSpr(n) { // 객석 한 줄: 붉은 의자 n 개(등받이는 +Y 쪽)
    var P = new ISO.Painter(PS(n * 8, 8, 24)), L = n * 8;
    for (var i = 0; i < n; i++) {
      P.box(i * 8, 0, 0, 7, 6, 3, R.dark, { noHL: true });
      P.box(i * 8, 0, 3, 7, 6, 3, VEL, { paint: function (f, u, v) { return f === 'top' && (u === 3) ? C.red1 : null; } });
      P.box(i * 8, 6, 3, 7, 2, 11, VEL, { paint: function (f, u, v) { return f === 'left' && v === 9 ? C.pink : (f === 'left' && u === 3 ? C.red1 : null); } });
    }
    return P.sprite();
  }
  function trunkSpr() { // 소품 상자: 나무 궤짝, 쇠 모서리, 삐져나온 천
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 14, 9, 9, R.wood, { paint: function (f, u, v) { if (f === 'left') { if (u < 2 || u > 11 || v === 4) return C.slate3; if (u === 6 && v === 6) return C.amb2; } if (f === 'right' && (v === 4)) return C.slate3; return null; } });
    P.box(0, 0, 9, 14, 9, 2, R.darkwood, { paint: function (f, u, v) { return f === 'top' && (u < 2 || u > 11) ? C.slate3 : null; } });
    P.box(8, 2, 11, 4, 3, 5, R.red, { paint: function (f, u, v) { return f === 'top' ? C.pink : null; } });
    return P.sprite();
  }
  function stageChairSpr() { // 무대 위 의자 하나: 나무
    return chairO('n', { hl: C.wood4, top: C.wood3, left: C.wood2, right: C.wood1, line: C.wood0 });
  }
  function pianoSpr() { // 업라이트 피아노(왼쪽 벽에 붙는다, 건반이 +X 쪽)
    var P = new ISO.Painter(110), D = 30;
    P.box(0, 0, 0, 12, D, 22, R.darkwood, { paint: function (f, u, v) {
      if (f === 'right') {
        if (v > 8 && v < 12) { if (u < 2 || u > D - 3) return C.wood0; return (u % 3 === 0) ? C.night0 : C.white; }
        if (v === 12) return C.wood0;
        if (v > 12 && v < 20 && u > 3 && u < D - 4) return (u % 8 === 4) ? C.wood0 : C.wood1;
        if (v < 4 && (u === 8 || u === 22)) return C.amb2;
      }
      if (f === 'top') return (u < 3) ? C.wood2 : null;
      return null;
    } });
    P.box(0, 0, 22, 12, D, 2, R.darkwood);
    P.box(3, 8, 24, 1, 14, 6, PAPER);
    return P.sprite();
  }
  function stoolRSpr() { var P = new ISO.Painter(40); P.box(1, 1, 0, 1, 1, 6, MET, { noHL: true }); P.box(7, 1, 0, 1, 1, 6, MET, { noHL: true }); P.box(0, 0, 6, 9, 5, 2, VEL); return P.sprite(); }
  function barreSpr(len) { // 발레 바: 두 기둥과 나무 봉
    var P = new ISO.Painter(PS(len, 4, 24));
    [0, len >> 1, len - 1].forEach(function (x) { P.box(x, 0, 0, 1, 1, 14, MET, { noHL: true }); P.box(x - 1, -1, 0, 3, 3, 1, R.dark); });
    P.box(0, 0, 14, len, 1, 2, R.wood);
    return P.sprite();
  }
  function micStandSpr() { // 마이크 스탠드와 둥근 팝 필터
    var P = new ISO.Painter(70), ring = ISO.grid(['..kkkk..', '.kssssk.', 'kssSSssk', 'kssSSssk', '.kssssk.', '..kkkk..'], { k: C.night0, s: C.slate4, S: C.slate5 });
    P.box(-2, -2, 0, 5, 5, 1, R.dark); P.box(0, 0, 1, 1, 1, 22, R.dark, { noHL: true });
    P.box(0, 0, 22, 1, 3, 1, R.dark, { noHL: true });
    P.box(0, 3, 21, 2, 2, 4, MET, { paint: function (f) { return f === 'top' ? C.slate6 : null; } });
    P.b.blit(ring, P.ox - 3 - 3, P.oy + 2 - 20);
    return P.sprite();
  }
  function scrWave(u, v, W, H) { // 파형 줄: 어두운 바탕에 초록 줄
    var mid = H >> 1, amp = Math.round(Math.abs(Math.sin(u * 0.7)) * Math.max(0, 1 + Math.sin(u * 0.25) * 2 + 1.2));
    if (Math.abs(v - mid) <= amp && u > 0 && u < W - 1) return C.mint;
    return v === mid ? C.night3 : ((u + v) % 6 === 0 ? C.night2 : C.night1);
  }
  function consoleSpr() { // 녹음 조정석: 책상, 믹서 판, 모니터 둘(파형)
    var P = new ISO.Painter(110);
    [[1, 1], [31, 1], [1, 9], [31, 9]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 9, R.dark, { noHL: true }); });
    P.box(0, 0, 9, 34, 12, 2, R.darkwood);
    P.box(3, 4, 11, 22, 7, 2, BLACK, { paint: function (f, u, v) { if (f === 'top') { if (v > 4) return (u % 3 === 1) ? C.slate5 : C.slate1; if (v > 1) return u % 3 === 1 ? [C.red2, C.amb2, C.mint][(u / 3 | 0) % 3] : C.slate1; } return null; } });
    monitorOn(P, 1, 0, 11, 9, 7, 'Y', scrWave); monitorOn(P, 14, 0, 11, 9, 7, 'Y', scrWave);
    P.box(28, 3, 11, 5, 5, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 4 && v > 0 && v < 4 ? C.slate4 : null; } });
    return P.sprite();
  }
  function glassPaneSpr(axis, len) { // 녹음 부스 유리: 틀과 빛 줄만(속이 비친다)
    var P = new ISO.Painter(260), fn = function (u, v, W, H) {
      if (u === 0 || u === W - 1 || v === H - 1 || v === 0) return C.slate5;
      if (v === 3) return C.slate4;
      return ((u * 2 + v) % 17 < 2) ? C.blue3 : null;
    };
    if (axis === 'X') P.wall('R', 0, 0, 0, len, 30, fn); else P.wall('L', 0, 0, 0, len, 30, fn);
    return P.sprite();
  }
  function headphonesSpr() { return ISO.grid(['..kkkk..', '.k....k.', 'k......k', 'kA....Ak', 'kA....Ak', '.k....k.'], { k: C.night0, A: C.red2 }, 4, 5); }
  function vanityTableSpr(len) { // 분장 화장대: 나무 상판, 작은 병과 솔 통(얼굴은 없음)
    var P = new ISO.Painter(PS(len, 12, 24));
    P.box(0, 0, 0, 2, 11, 9, R.wood); P.box(len - 2, 0, 0, 2, 11, 9, R.wood);
    P.box(0, 0, 9, len, 11, 2, R.wood, { paint: function (f, u, v) { return f === 'left' && v === 0 ? C.wood1 : null; } });
    P.box(2, 1, 0, len - 4, 8, 3, R.darkwood);
    for (var x = 5; x < len - 8; x += 9) { var c = [C.pink, C.blue2, C.amb3, C.lilac][(x / 9 | 0) % 4]; P.box(x, 3, 11, 2, 2, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? c : null; } }); }
    P.box(4, 6, 11, 4, 3, 4, R.cream, { paint: function (f, u, v) { return f === 'top' ? C.red2 : null; } });
    return P.sprite();
  }
  function costumeRackSpr(len) { // 의상 걸이(왼쪽 벽에 붙는다, Y 방향): 봉과 걸린 옷들
    var P = new ISO.Painter(PS(8, len, 40)), cols = [R.red, R.blue, R.amber, R.plum, R.green];
    P.box(0, 0, 0, 1, 1, 30, MET, { noHL: true }); P.box(0, len - 1, 0, 1, 1, 30, MET, { noHL: true });
    P.box(-1, -1, 0, 4, 3, 1, R.dark); P.box(-1, len - 2, 0, 4, 3, 1, R.dark);
    P.box(0, 0, 29, 1, len, 1, MET, { noHL: true });
    var n = Math.floor((len - 4) / 6);
    for (var i = 0; i < n; i++) P.box(0, 3 + i * 6, 11, 3, 5, 18, cols[i % cols.length], { paint: function (f, u, v) { return f === 'right' && v === 12 ? C.white : (v > 14 && f === 'right' && u === 2 ? C.slate4 : null); } });
    return P.sprite();
  }
  function flowerTableSpr(n) { // 꽃 탁자: 낮은 탁자 위 꽃병 n 개(0~4)
    var P = new ISO.Painter(80);
    [[1, 1], [27, 1], [1, 9], [27, 9]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 7, R.dark, { noHL: true }); });
    P.box(0, 0, 7, 30, 12, 2, R.wood);
    var cols = [[C.red2, C.pink, C.amb2], [C.amb2, C.amb3, C.white], [C.blue2, C.blue3, C.pink], [C.pink, C.white, C.red2]];
    for (var i = 0; i < n; i++) {
      var x = 3 + i * 7, c = cols[i % 4];
      P.box(x, 4, 9, 3, 3, 4, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.blue2 : null; } });
      var s = ISO.grid(['.a.b.', 'abcba', '.bcb.', '..g..'], { a: c[0], b: c[1], c: c[2], g: C.leaf2 });
      P.b.blit(s, P.ox + (x - 5) - 2, P.oy + Math.floor((x + 4 + 5) / 2) - 13 - 4);
    }
    return P.sprite();
  }
  function scriptPileSpr(n) { // 대본 더미: 쪽수만큼 높이(0~6), 위 한 장은 비스듬히
    var P = new ISO.Painter(70);
    if (n <= 0) { P.box(0, 0, 0, 9, 11, 1, PAPER); return P.sprite(); }
    for (var i = 0; i < n; i++) {
      var dx = (i % 3 === 1) ? 1 : 0, dy = (i % 2 === 1) ? 1 : 0;
      P.box(dx, dy, i * 3, 9, 11, 3, PAPER, { paint: function (f, u, v) { if (f !== 'top' && v === 1) return C.slate4; if (f === 'left' && u < 2) return [C.red2, C.blue2, C.amb2, C.leaf2, C.lilac, C.pink][i % 6]; return null; } });
    }
    P.box(2, 1, n * 3, 5, 1, 1, R.red, { noHL: true });
    return P.sprite();
  }
  function laptopSpr(scr) { // 노트북: 키 판과 화면(화면은 +Y 쪽을 본다)
    var P = new ISO.Painter(50);
    P.box(0, 3, 0, 10, 6, 1, R.slate, { paint: function (f, u, v) { return f === 'top' ? ((u + v) % 2 ? C.slate5 : null) : null; } });
    P.box(0, 2, 1, 10, 1, 8, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 9 && v > 0 && v < 7 ? scr(u - 1, v - 1, 8, 6) : null; } });
    return P.sprite();
  }
  function foldBedSpr() { // 접이식 침대: 얇은 매트리스와 줄무늬 이불(X 방향으로 길다, 머리는 +X 쪽)
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 34, 22, 4, R.wood);
    P.box(1, 1, 4, 32, 20, 3, WHITE);
    P.box(1, 1, 7, 22, 20, 2, R.blue, { paint: function (f, u, v) { return f === 'top' ? ((u % 6 < 2) ? C.blue3 : (v === 0 ? C.blue3 : null)) : null; } });
    P.box(25, 3, 7, 7, 16, 3, WHITE, { paint: function (f) { return f === 'top' ? C.cream : null; } });
    P.box(-1, -1, 0, 2, 24, 9, R.wood);
    return P.sprite();
  }
  function smallFridgeSpr(bill) { // 작은 냉장고, 통장이 마이너스면 빨간 고지서 한 장
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 14, 11, 20, WHITE, { paint: function (f, u, v) {
      if (f === 'left') {
        if (v === 13) return C.slate5;
        if (u === 11 && (v === 8 || v === 16)) return C.slate3;
        if (bill) { if (u >= 2 && u < 8 && v >= 4 && v < 11) { if (u === 2 || u === 7 || v === 4 || v === 10) return C.red2; return (v === 6 || v === 8) && u < 6 ? C.slate3 : C.white; } }
        else { if (u === 4 && v === 17) return C.red2; if (u === 7 && v === 15) return C.amb2; if (u === 3 && v === 10) return C.leaf2; }
      }
      return null;
    } });
    P.box(1, 1, 20, 12, 9, 1, R.slate);
    P.box(3, 3, 21, 4, 4, 3, R.red, { paint: function (f) { return f === 'top' ? C.red1 : null; } });
    return P.sprite();
  }
  function dryRackSpr() { // 빨래 건조대: 가로 봉에 널린 옷(바지·후드·수건)
    var P = new ISO.Painter(70);
    [0, 22].forEach(function (x) { P.box(x, 1, 0, 1, 1, 16, MET, { noHL: true }); P.box(x, 7, 0, 1, 1, 16, MET, { noHL: true }); P.box(x, 1, 15, 1, 7, 1, MET, { noHL: true }); });
    [6, 13, 18].forEach(function (z) { P.box(0, 4, z - 3 > 8 ? 13 : 13, 23, 1, 1, MET, { noHL: true }); });
    P.box(2, 3, 7, 5, 3, 8, R.blue, { paint: function (f, u, v) { return f === 'left' && v === 0 ? C.blue1 : null; } });
    P.box(9, 3, 8, 5, 3, 7, R.cream, { paint: function (f, u, v) { return f === 'left' && v < 2 ? C.lilac : null; } });
    P.box(16, 3, 6, 4, 3, 9, R.red);
    return P.sprite();
  }
  function envelopeSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 8, 5, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === 6 && v < 2) return C.red2; if (u === v || u === 7 - v) return C.slate4; return null; } }); return P.sprite(); }
  function bankbookSpr(low) { var P = new ISO.Painter(30); P.box(0, 0, 0, 5, 7, 1, R.blue, { paint: function (f, u, v) { return f === 'top' ? (u === 1 ? C.white : (low && v === 1 ? C.red2 : null)) : null; } }); return P.sprite(); }
  function bagSpr() { // 현관 옆 어깨 가방: 청색 천, 열린 입구에 대본 끝
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 12, 6, 9, R.blue, { paint: function (f, u, v) { if (f === 'left') { if (u > 2 && u < 9 && v > 1 && v < 5) return C.blue1; if (v === 6) return C.blue3; } return null; } });
    P.box(1, 1, 9, 10, 4, 1, R.dark);
    P.box(2, 2, 10, 7, 2, 3, PAPER);
    P.box(1, 0, 9, 1, 1, 6, R.blue, { noHL: true }); P.box(10, 0, 9, 1, 1, 6, R.blue, { noHL: true });
    return P.sprite();
  }
  function alarmClockSpr() { // 탁상 시계(바늘이 있는 둥근 얼굴)
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 5, 3, 5, R.red, { paint: function (f, u, v) { if (f === 'left') { var dx = u - 2, dy = v - 2; if (dx * dx + dy * dy < 4) return (dx === 0 && dy > -1 && dy <= 1) || (dy === 0 && dx > 0) ? C.night0 : C.white; } return null; } });
    P.box(0, 1, 5, 1, 1, 1, R.amber); P.box(4, 1, 5, 1, 1, 1, R.amber);
    return P.sprite();
  }
  function cardHolderSpr() { // 소속사 명함꽂이: 작은 받침에 흰 명함, 색 띠
    var P = new ISO.Painter(30);
    P.box(0, 0, 0, 7, 4, 2, R.dark);
    P.box(1, 1, 2, 5, 1, 4, WHITE, { paint: function (f, u, v) { return f === 'left' && v < 2 ? C.amb2 : null; } });
    P.box(1, 2, 2, 5, 1, 3, PAPER);
    return P.sprite();
  }
  function attendanceSpr() { // 연기 학원 출석부: 칸 줄이 있는 판
    var P = new ISO.Painter(30);
    P.box(0, 0, 0, 7, 9, 1, R.wood, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === 0 || v === 0 || u === 6 || v === 8) return C.wood2; if (u === 3 || v % 2 === 0) return C.slate4; return C.white; } });
    P.box(2, -1, 1, 3, 1, 1, MET);
    return P.sprite();
  }
  function tumblerSpr() { // 텀블러: 긴 통, 뚜껑, 빨대
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 3, 3, 8, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.blue2 : (f === 'left' && v === 6 ? C.slate4 : null); } });
    P.box(0, 0, 8, 3, 3, 1, R.dark); P.box(1, 1, 9, 1, 1, 4, R.red, { noHL: true });
    return P.sprite();
  }
  function humidSpr(fr) { // 가습기: 흰 몸통과 김
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 6, 6, 7, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 3 && u === 3 ? C.blue2 : null; } });
    P.box(2, 2, 7, 2, 2, 1, R.slate);
    var s = ISO.grid([['.w.', 'w.w', '.w.'], ['w..', '.w.', 'w.w'], ['.w.', '..w', '.w.']][fr % 3], { w: C.slate6 });
    P.b.blit(s, P.ox - 1, P.oy - 14 - (fr % 3));
    return P.sprite();
  }
  function yogaSpr() { // 운동 매트: 둥글게 말지 않고 펴 둔 보라 매트
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 20, 8, 1, R.plum, { paint: function (f, u, v) { return f === 'top' && (u === 0 || v === 0 || u === 19 || v === 7) ? C.plum : null; } });
    P.box(1, 1, 1, 6, 6, 1, WHITE, { noHL: true });
    return P.sprite();
  }
  function floorMirrorSpr() { // 세워 둔 전신 거울
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 12, 3, 30, R.wood, { paint: function (f, u, v) { if (f !== 'left') return null; if (u > 0 && u < 11 && v > 1 && v < 29) return mirrorFn(false, 0)(u - 1, v - 2, 10, 27); return null; } });
    P.box(1, 3, 0, 1, 4, 1, R.wood); P.box(10, 3, 0, 1, 4, 1, R.wood);
    return P.sprite();
  }
  function miniSpeakerSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 7, R.dark, { paint: function (f, u, v) { if (f !== 'left') return null; var d = (u - 2) * (u - 2) + (v - 3) * (v - 3); return d < 4 ? (d < 1 ? C.slate1 : C.slate3) : null; } }); return P.sprite(); }
  function coatStandSpr() { // 겨울 외투 걸이
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 7, 7, 1, R.dark); P.box(3, 3, 1, 1, 1, 32, R.dark, { noHL: true });
    P.box(0, 2, 12, 7, 4, 20, R.plum, { paint: function (f, u, v) { if (f === 'left' && u === 3) return C.night1; if (f === 'left' && v === 14 && u > 0 && u < 7) return C.night1; if (f === 'left' && (v === 9 || v === 6) && u > 3 && u < 6) return C.amb2; return null; } });
    P.box(0, 2, 30, 7, 4, 2, R.plum);
    return P.sprite();
  }
  function stairsSpr(se) { // 언덕 계단: 뒤쪽(−Y)으로 오를수록 높아지는 열두 단과 양쪽 난간
    var N = 12, P = new ISO.Painter(PS(18, N * 4, 46)), win = se === 'winter';
    for (var i = 0; i < N; i++) {
      var h = (N - i) * 3 + 2;
      P.box(0, i * 4, 0, 18, 4, h, R.slate, { paint: function (f, u, v) { if (f === 'top') return win ? (v === 0 ? C.slate6 : C.white) : (v === 0 ? C.slate6 : C.slate5); return null; } });
    }
    [0, 18].forEach(function (x) { for (var j = 0; j < N; j += 2) P.box(x, j * 4 + 1, (N - j) * 3 + 2, 1, 1, 9, MET, { noHL: true }); P.box(x, 1, (N) * 3 + 11, 1, N * 4 - 4, 1, MET, { noHL: true, paint: function () { return C.slate5; } }); });
    return P.sprite();
  }
  var BUILD = [
    { id: 'conv', X: -82, Y: 48, k: -2500, lit: 1, o: { w: 42, d: 36, h: 28, ramp: WHITE, fl: 22, seed: 3, store: 'L', sign: C.leaf1, awn: C.blue2, roofC: C.slate4, ac: 1 } },
    { id: 'cafe', X: -172, Y: 14, k: -2510, lit: 1, o: { w: 84, d: 62, h: 38, ramp: CREAMB, fl: 22, seed: 5, store: 'L', sign: C.amb2, awn: C.red2, roofC: C.slate3 } },
    { id: 'villaL', X: -268, Y: 22, k: -2520, o: { w: 80, d: 58, h: 52, ramp: BRICK, fl: 18, seed: 6, roofC: C.slate3 } },
    { id: 'bldgL', X: -362, Y: 28, k: -2530, o: { w: 84, d: 52, h: 66, ramp: GREYB, fl: 22, seed: 7, store: 'L', sign: C.blue1, awn: C.amb2 } },
    { id: 'hard', X: 242, Y: 18, k: -2490, o: { w: 62, d: 64, h: 40, ramp: CREAMB, fl: 22, seed: 8, store: 'L', sign: C.amb2, awn: C.red2, roofC: C.slate3 } },
    { id: 'bank', X: 318, Y: 30, k: -2480, o: { w: 76, d: 54, h: 44, ramp: CREAMB, fl: 22, seed: 9, store: 'L', sign: C.blue1, awn: C.blue2 } },
    { id: 'villa2', X: -330, Y: 168, k: 7990, o: { w: 96, d: 64, h: 50, ramp: WALLB, fl: 25, seed: 14, roofC: C.slate3 } },
    { id: 'apt', X: 372, Y: 166, k: 10000 + 470 + 216 - 40, o: { w: 100, d: 50, h: 96, ramp: GREYB, fl: 16, seed: 16, apt: 1, tank: 1 } },
    { id: 'apt2', X: 214, Y: 290, k: 10000 + 470 + 40, o: { w: 90, d: 46, h: 80, ramp: CREAMB, fl: 16, seed: 17, apt: 1 } }
  ];
  var YARD_TREES = [[-30, -30, 0], [66, -40, 1], [-200, -30, 1], [-300, -20, 0], [270, -30, 1], [360, -10, 0], [-150, 248, 1], [124, 250, 0], [-60, 250, 0], [-260, 252, 0], [-420, 180, 1], [-380, 260, 0], [520, 20, 1]];
  var MOUNTS = [{ id: 'mt1', x: -170, y: -34, v: 1 }, { id: 'mt2', x: 14, y: -54, v: 4 }, { id: 'mt3', x: 150, y: -22, v: 2 }];
  function outside(o, st) {
    var Q = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: outer(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var QL = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: lit(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var sg = stageOf(st), se = seasonName(), booked = clampN(st.booked, 0, 8);
    MOUNTS.forEach(function (m) { Q(m.id, function (se2) { return mountainSpr(se2, m.v); }, (m.y - 8) + m.x / 2, (m.y - 8) - m.x / 2, -5000, null); });
    BUILD.forEach(function (b) { (b.lit ? QL : Q)(b.id, function (se2, nt) { return bldgSpr(b.o, se2, nt); }, b.X, b.Y, b.k); });
    YARD_TREES.forEach(function (t, i) { var behind = t[1] < SA && (t[0] < 0 || t[1] < 0) && t[0] < RW + 20; Q('treeY' + i, function (se2) { return treeSpr(!!t[2], se2, i); }, t[0], t[1], (behind ? -1500 : band(t[1])) + t[0] + t[1] + 3, t[2] ? [11, 4] : [7, 3]); });
    STREET_TREES.forEach(function (t, i) { Q('treeS' + i, function (se2) { return treeSpr(i % 3 === 0, se2, i + 1, true); }, t[0] - 1, t[1] - 1, band(t[1]) + t[0] + t[1] + 3, [8, 3]); });
    LAMPS.forEach(function (l, i) { Q('lamp' + i, lampSpr, l[0], l[1] - 5, band(l[1]) + l[0] + l[1] + 1, [3, 1]); });
    Q('busstop', busStopSpr, STOPX - 16, 92, 5000 + STOPX - 16 + 92 + 2, null, { tap: CRITTERS.poke('bell', 'ask') });
    var sg1 = Q('sig1', function () { return signalSpr(0, 1); }, 111, 97, 5000 + 111 + 97 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg1.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigA' + ph, function () { return signalSpr(ph, 1); }); };
    var sg2 = Q('sig2', function () { return signalSpr(0, -1); }, 138, 148, 5000 + 138 + 148 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg2.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigB' + ph, function () { return signalSpr(ph, -1); }); };
    // 골목극장(밤에도 불이 켜진다)과 입구 앞
    QL('theater', theaterSpr, 122, -62, -2300, null, { tap: CRITTERS.poke('bell', 'star') });
    QL('maskSign', function (se2, nt) { return signMaskSpr(nt); }, 118, -14, 118 - 14 + 4, [4, 1], { tap: CRITTERS.poke('bell', 'heart') });
    Q('benchY', benchSpr, 192, 50, 192 + 50 + 4, [6, 2]);
    Q('binY', function () { return binSpr(); }, 196, 70, 196 + 70 + 2, [3, 1]);
    // 포스터 담: 해가 갈수록, 가을에 더 붙는다
    var pn = Math.min(4, 1 + (sg >> 1) + (se === 'fall' ? 1 : 0));
    Q('pwall' + pn, function (se2) { return posterWallSpr(pn, se2); }, 150, 84, 150 + 84 + 3, null, { tap: CRITTERS.poke('page', 'star') });
    Q('vendY', function (se2, nt) { return vendSpr(nt); }, 196, 28, 196 + 28 + 2, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('shrub1', function (se2) { return shrubSpr(se2, 1); }, -6, 90, 5000 - 6 + 90, [7, 2]);
    Q('bedA', function (se2) { return flowerBed(28, se2); }, 24, 90, 4990, null);
    // 언덕 계단(편의점 오른쪽)
    Q('stairs', stairsSpr, -30, -8, -1800, [10, 3], { tap: CRITTERS.poke('soft', 'sweat') });
    Q('post', postboxSpr, -32, 88, -32 + 88 + 2, [3, 1], { tap: CRITTERS.poke('page', 'mail') });
    // 카페 앞: 계산대, 입간판, 작은 탁자
    QL('cafeBar', cafeBarSpr, -138, 77, -138 + 77 + 8, [20, 4], { tap: CRITTERS.poke('coin', 'heart') });
    QL('aboard', aboardSpr, -164, 84, -164 + 84 + 6, [4, 1], { tap: CRITTERS.poke('page', 'star') });
    Q('umbT', umbTableSpr, -96, 82, -96 + 82 + 6, [8, 3], { tap: CRITTERS.poke('soft', 'heart') });
    Q('stoolO', stoolOutSpr, -84, 86, -84 + 86 + 4, [3, 1]);
    Q('bedC', function (se2) { return flowerBed(24, se2); }, -118, 93, 5000 - 118 + 93, null);
    // 앞쪽(사는 곳 쪽)
    Q('benchH', benchSpr, 112, 232, 10000 + 112 + 232 + 4, [6, 2]);
    Q('vend', function (se2, nt) { return vendSpr(nt); }, 206, 166, 10000 + 206 + 170, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('carP1', function (se2, nt) { return carSpr(R.blue, nt); }, -204, 172, 10000 - 1900, [10, 4]);
    Q('carP2', function (se2, nt) { return carSpr(WHITE, nt); }, -182, 206, 10000 - 1890, [10, 4]);
    Q('carP3', function (se2, nt) { return carSpr(R.red, nt); }, -40, 248, 10000 - 40 + 248, [10, 4]);
    Q('bigTree', function (se2) { return treeSpr(true, se2, 3); }, -70, 196, 10000 - 70 + 196 + 3, [11, 4], { tap: CRITTERS.poke('pop', 'leaf') });
    Q('benchPk', benchSpr, -48, 218, 10000 - 48 + 218 + 4, [6, 2]);
    Q('bedPk', function (se2) { return flowerBed(30, se2); }, -100, 160, 10000 - 100 + 160 + 1, null);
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
  function bedSpr() {
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 22, 36, 5, R.wood);
    P.box(1, 1, 5, 20, 34, 3, PAPER);
    P.box(1, 13, 8, 20, 22, 2, R.blue, { paint: function (f, u, v) { if (f === 'top') return ((u + v) % 6 < 2) ? C.blue3 : (v === 0 ? C.blue3 : null); return null; } });
    P.box(4, 2, 8, 14, 7, 3, WHITE);
    P.box(-1, -1, 0, 24, 2, 12, R.wood);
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
    if (tooSmall(W, H)) return camFor(W, H, DEF._focusPt || SP.home_desk);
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





  function trophySpr() {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 4, 4, 2, R.dark); P.box(1, 1, 2, 2, 2, 2, R.amber, { noHL: true });
    P.box(0, 0, 4, 4, 4, 4, R.amber, { paint: function (f, u, v) { return f === 'left' && v === 2 && u === 1 ? C.white : null; } });
    P.dot(-1, 2, 6, C.amb1); P.dot(4, 2, 6, C.amb1);
    return P.sprite();
  }
  /* 책상 위 작은 물건 */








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
     「첫 출동」 전용: 사는 곳(늘 있음) + 일터(센터 1층 → 수사팀 | 선임석·팀장석 | 기동대 대기실 → 센터장실)
     ===================================================================== */
  var ROOMS = ['studio', 'set', 'stage', 'musical', 'booth', 'dressing'];
  function roomKind(st) { var r = st && st.room; return ROOMS.indexOf(r) >= 0 ? r : 'studio'; }
  function homeKind(st) { return st && st.home === 'parents' ? 'parents' : 'rent'; }
  var YEARS = [1, 2, 3, 5, 7, 10, 13, 16, 20];
  function stageOf(st) { var s = st && st.stage; if (typeof s === 'number') return Math.max(0, Math.min(8, s)); var y = st && st.year || 1, k = 0; for (var i = 0; i < YEARS.length; i++) if (y >= YEARS[i]) k = i; return k; }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  function clampN(v, lo, hi) { v = v | 0; return v < lo ? lo : v > hi ? hi : v; }
  var FLOORB = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };

  /* ---------- 화면 그림: fn(u 오른쪽, v 위쪽, W, H) ---------- */
  /* 신고 목록 화면: 맨 위 남색 띠, 신고 수만큼 줄(새 줄은 깜박임). 세부 글자는 없다 */
  function monitorOn(P, x, y, z, w, h, axis, scr) {
    var face = axis === 'Y' ? 'left' : 'right', c = (w >> 1);
    var paint = function (f, u, v) {
      if (f !== face || u === 0 || v === 0 || u === w - 1 || v === h - 1) return null;
      return scr(axis === 'Y' ? u - 1 : (w - 2) - u, v - 1, w - 2, h - 2);
    };
    if (axis === 'Y') { P.box(x + c - 1, y, z, 3, 2, 1, R.dark); P.box(x + c, y, z + 1, 1, 1, 2, R.dark, { noHL: true }); P.box(x, y, z + 3, w, 1, h, R.dark, { paint: paint }); }
    else { P.box(x, y + c - 1, z, 2, 3, 1, R.dark); P.box(x, y + c, z + 1, 1, 1, 2, R.dark, { noHL: true }); P.box(x, y, z + 3, 1, w, h, R.dark, { paint: paint }); }
  }

  /* ---------- 벽 그림 ---------- */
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

  /* ---------- 근무표 판: 가로 네 칸(주간·야간·비번·휴무), 이름 자석. 이번 주 칸은 노란 테두리, 비상근무면 휴무 칸에 빨간 줄 ---------- */
  /* ---------- 관할 지도 판: 가상 동네 블록(글자 없음), 빨간 핀 = 다시 온 신고, 센터장실은 순찰차 자석 ---------- */

  /* ---------- 일터 바닥·벽 ---------- */
  /* ---------- 일터 바닥·벽 ---------- */
  /* ---------- 벽 그림 도우미 ---------- */
  function mirrorFn(wood, seam) { // 벽 거울: 나무 틀 또는 얇은 은 틀, 비스듬한 빛 줄
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return wood ? C.wood2 : C.slate3;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return wood ? C.wood4 : C.slate5;
      if (seam && u % seam === 0) return C.slate4;
      var d = (u * 2 + v + 40) % 15;
      if (d < 2) return C.white;
      if (d === 2) return C.slate6;
      return v > H * 0.62 ? C.slate6 : (v > H * 0.3 ? C.blue3 : C.slate5);
    };
  }
  function calBoardFn(booked) { // 달력: 가로 4칸 × 2줄 = 8주, 칠한 칸 = 일정이 묶인 주
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
      if (v >= H - 4) return (v === H - 2 && (u === 5 || u === W - 6)) ? C.night1 : C.red1;
      var gu = u - 1, gv = v - 1;
      if (gv === 12) return C.slate4;
      var col = Math.floor(gu / 6), row = Math.floor(gv / 6);
      if (col > 3 || row > 1) return C.white;
      if (gu % 6 === 0 || gv % 6 === 0) return C.slate4;
      var idx = (1 - row) * 4 + col;
      if (idx < booked) return (gu % 6 === 1 && gv % 6 === 1) ? C.pink : C.red2;
      return C.white;
    };
  }
  var HAIRS = [C.night2, C.wood1, C.wood2, C.night1, C.slate2];
  function photoBoardFn(n, k) { // 프로필 사진 벽: 칸마다 한 장, 옷 색이 k 가지로 돈다(역의 폭)
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood2;
      var gu = u - 2, gv = v - 2;
      var cork = ((u * 3 + v * 5) % 11 === 0) ? C.sand1 : C.sand2;
      if (gu < 0 || gv < 0) return cork;
      var col = Math.floor(gu / 11), lu = gu % 11, row = Math.floor(gv / 12), lv = gv % 12;
      if (col > 2 || row > 1 || lu > 8 || lv > 10) return cork;
      var idx = (1 - row) * 3 + col;
      if (idx >= n) return (lu === 4 && lv === 8) ? C.red2 : cork;
      if (lu === 0 || lu === 8 || lv === 0 || lv === 10) return C.white;
      var ci = idx % k;
      if (lv === 9 && lu > 2 && lu < 6) return HAIRS[idx % 5];
      if (lv >= 6 && lv <= 8 && lu >= 3 && lu <= 5) return (lv === 8 && lu !== 4) ? HAIRS[idx % 5] : C.skin2;
      if (lv === 5 && lu >= 3 && lu <= 5) return C.skin1;
      if (lv >= 1 && lv <= 4 && lu >= 2 && lu <= 6) return (lu === 2 || lu === 6 || lv === 1) ? SHIRT_D[ci] : SHIRT[ci];
      return (lv > 5) ? C.blue3 : C.slate5;
    };
  }
  function apronFn(n) { // 알바 앞치마 걸이: 나무 줄에 갈고리, n 벌
    return function (u, v, W, H) {
      if (v === H - 2 && u > 0 && u < W - 1) return C.wood3;
      if (v === H - 3 && u > 0 && u < W - 1) return C.wood1;
      for (var i = 0; i < n; i++) {
        var x0 = 1 + i * 7, lu = u - x0, row = H - 4 - v;
        if (lu < 0 || lu > 5 || row < 0) continue;
        if (row === 0) { if (lu === 2 || lu === 3) return C.slate3; continue; }
        var c = i ? C.red1 : C.wood2, c2 = i ? C.red2 : C.wood3;
        if (row < 4) { if (lu >= 1 && lu <= 4) return row === 1 ? C.night1 : c2; continue; }
        if (row < 12) { if (row === 7 && lu > 1 && lu < 5) return C.wood0; return lu === 0 || lu === 5 ? c : c2; }
      }
      return null;
    };
  }
  function troupeFn(u, v, W, H) { // 극단 단체 사진: 머리 몇 개와 옷 색
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.cream;
    var y = H - 1 - v, i = Math.floor((u - 2) / 2);
    if (i >= 0 && i < 3) {
      var cx = 2 + i * 2 + ((u - 2) % 2);
      if (y === 2 || y === 3) return (u - 2) % 2 === 0 ? C.skin2 : C.skin1;
      if (y >= 4 && y <= 5) return SHIRT[(i * 2 + 1) % 6];
    }
    return v > 3 ? C.blue3 : C.leaf2;
  }
  function curtainFn(trim) { // 붉은 막: 세로 주름과 금빛 띠
    return function (u, v, W, H) {
      if (trim && v >= H - 3) return v === H - 1 ? C.amb1 : (v === H - 2 ? C.amb3 : ((u % 4 === 0) ? C.amb1 : C.amb2));
      var k = u % 7;
      return [C.red1, C.red2, C.red2, C.red1, C.red0, C.red0, C.red1][k];
    };
  }
  function greenFn(u, v, W, H) { // 녹색 배경 천(촬영장): 약한 세로 이음과 바닥 표시
    if (u === 0 || u === W - 1) return C.leaf1;
    if (v < 3) return (u % 6 < 3) ? C.leaf1 : C.leaf0;
    if (u % 18 === 0) return C.leaf1;
    return hash(u, v) < 0.03 ? C.leaf3 : C.leaf2;
  }
  function foamFn(u, v, W, H) { // 방음 스펀지: 마름모 골
    var a = (u + v) % 4, b = (u - v + 400) % 4;
    if (a === 0 || b === 0) return (u + v) % 8 === 0 ? C.slate3 : C.slate2;
    return (a + b) % 3 === 0 ? C.slate1 : C.night1;
  }
  function vanityFn(u, v, W, H) { // 분장실 거울: 둘레에 전구
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var edge = u === 1 || v === 1 || u === W - 2 || v === H - 2;
    if (edge) return ((u + v) % 4 < 2) ? C.amb3 : C.white;
    if (u === 2 || v === 2 || u === W - 3 || v === H - 3) return C.wood2;
    var d = (u * 2 + v + 40) % 17;
    if (d < 2) return C.white;
    return v > H * 0.55 ? C.slate6 : C.blue3;
  }
  function scrNotice(u, v, W, H) { // 노트북 공고 창: 파란 윗줄, 글자 없는 줄, 노란 단추
    var y = H - 1 - v;
    if (y === 0) return C.blue1;
    if (y === 1) return C.white;
    if (v === 1 && u > W - 6) return C.amb2;
    if (y > 1 && y < H - 2 && u > 0 && u < W - 1 && y % 2 === 0) return u < 2 + (y * 3) % (W - 4) ? C.slate4 : C.white;
    return C.white;
  }
  function scrIdle(u, v, W, H) { return ((u - v + 30) % 9 === 0) ? C.night2 : C.night1; }
  function doorViewFn(u, v, W, H) { // 문 너머 거실: 식탁 한 귀퉁이와 불빛
    if (u === 0 || u === W - 1 || v === H - 1) return C.wood1;
    if (u === 1 || u === W - 2 || v === H - 2) return C.wood3;
    if (v < 3) return C.wood3;
    if (v < 9 && u > 3 && u < W - 2) return v < 6 ? C.wood3 : C.wood4; // 식탁 윗면
    if (v === 9 && u > 3) return C.wood1;
    if (v > 9 && v < 18 && u > 6 && u < W - 3 && v - 9 < 9 && (u === W - 5)) return C.wood2; // 의자 등
    if (v > H - 10 && u > 3 && u < W - 4) return ((u + v) % 3 === 0) ? C.amb3 : C.amb2; // 전등빛
    return ((u + v) % 7 === 0) ? C.cream : C.sand3;
  }
  /* ---------- 일터 바닥·벽 ---------- */
  var ROOMS = ['studio', 'set', 'stage', 'musical', 'booth', 'dressing'];
  var STG = { x: 4, y: 2, w: 96, d: 48, z: 5 };
  function segDist(X, Y, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = ((X - a[0]) * dx + (Y - a[1]) * dy) / (dx * dx + dy * dy); t = Math.max(0, Math.min(1, t)); var px = a[0] + t * dx - X, py = a[1] + t * dy - Y; return Math.sqrt(px * px + py * py); }
  var CABLE = [[[86, 80], [74, 74], [62, 70], [54, 66]], [[10, 60], [24, 66], [38, 68], [50, 66]], [[96, 46], [90, 56], [84, 70]]];
  function roomFloor(kind) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4, h;
      if (X < 0 || Y < 0) return C.slate4;
      h = hash(X, Y);
      if (kind === 'studio') {
        var dx = X - 50, dy = Y - 44, d = Math.sqrt(dx * dx + dy * dy);
        if (d > 29 && d < 30.4 && (Math.floor(Math.atan2(dy, dx) * 6) % 2 === 0)) return C.amb2;
        if (X % 6 === 0) return C.wood3;
        return ((Math.floor(X / 6) + (Y >> 5)) % 2) ? C.wood4 : C.sand3;
      }
      if (kind === 'set') {
        for (var c = 0; c < CABLE.length; c++) for (var s = 0; s < CABLE[c].length - 1; s++) if (segDist(X, Y, CABLE[c][s], CABLE[c][s + 1]) < 1.1) return C.night0;
        if ((Math.abs(X - 52) < 3 && Math.abs(Y - 38) < 1) || (Math.abs(Y - 38) < 3 && Math.abs(X - 52) < 1)) return C.amb2;
        if ((Math.abs(X - 28) < 2 && Math.abs(Y - 40) < 1) || (Math.abs(Y - 40) < 2 && Math.abs(X - 28) < 1)) return C.red2;
        if ((Math.abs(X - 76) < 2 && Math.abs(Y - 40) < 1) || (Math.abs(Y - 40) < 2 && Math.abs(X - 76) < 1)) return C.blue2;
        if (Y > 14 && Y < 18 && X > 20 && X < 84 && (X % 6 < 3)) return C.slate3; // 카메라 레일 표시
        return h < 0.05 ? C.slate3 : (((X >> 4) + (Y >> 4)) & 1 ? C.slate2 : C.slate1);
      }
      if (kind === 'stage') {
        if (Y % 5 === 0) return C.wood0;
        return (((X >> 3) + (Y / 5 | 0)) % 2) ? C.wood1 : C.wood2;
      }
      if (kind === 'musical') {
        if (Y < 10) return ((X >> 2) & 1) ? C.slate6 : C.white;
        if (X % 12 === 0 || Y % 12 === 0) return C.wood3;
        return (((X / 12 | 0) + (Y / 12 | 0)) % 2) ? C.sand3 : C.cream;
      }
      if (kind === 'booth') {
        var inB = X > 54 && X < 102 && Y > 2 && Y < 46;
        if (inB) { if (X === 55 || Y === 45) return C.amb2; return ((X + Y) % 6 < 3) ? C.plum : C.night2; }
        return (((X >> 2) + (Y >> 2)) % 2) ? C.night2 : C.night3;
      }
      // 분장실: 따뜻한 나무와 둥근 깔개
      var rx = (X - 36) / 26, ry = (Y - 30) / 16;
      if (rx * rx + ry * ry < 1) { if (rx * rx + ry * ry > 0.8) return C.red1; return ((X + Y) % 8 < 4) ? C.pink : C.cream; }
      if (X % 6 === 0) return C.wood2;
      return ((Math.floor(X / 6) + (Y >> 4)) % 2) ? C.wood3 : C.wood4;
    };
  }
  function roomDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') { // 안쪽 뒷벽(오른쪽 뒤)
      if (kind === 'studio') { A(6, 6, 74, 32, mirrorFn(false, 18)); A(88, 28, 8, 8, clockFn); }
      else if (kind === 'set') { A(8, 4, 64, 42, greenFn); A(82, 24, 16, 14, windowFn(se, nt, C.night1)); }
      else if (kind === 'stage') { A(0, 0, 104, 46, curtainFn(true)); }
      else if (kind === 'musical') { A(6, 6, 76, 34, mirrorFn(false, 19)); A(88, 28, 8, 8, clockFn); }
      else if (kind === 'booth') { A(0, 0, 104, 44, foamFn); A(8, 8, 36, 26, glassFn(se, nt)); A(88, 12, 6, 6, function (u, v) { return (u - 2) * (u - 2) + (v - 2) * (v - 2) < 7 ? (nt ? C.red2 : C.red1) : null; }); }
      else { A(6, 9, 62, 30, vanityFn); A(78, 18, 20, 22, windowFn(se, nt, C.pink)); }
    } else { // 안쪽 왼쪽 벽
      if (kind === 'studio') A(34, 14, 24, 20, windowFn(se, nt, C.blue1));
      else if (kind === 'set') A(30, 4, 14, 14, function (u, v, W, H) { var dx = u - 6.5, dy = v - 6.5; return dx * dx + dy * dy < 30 ? (dx * dx + dy * dy < 12 ? C.red2 : C.slate1) : null; });
      else if (kind === 'stage') { A(50, 0, 22, 44, curtainFn(true)); A(4, 30, 10, 8, function (u, v, W, H) { return (u === 0 || v === 0 || u === W - 1 || v === H - 1) ? C.leaf1 : C.leaf3; }); }
      else if (kind === 'musical') A(34, 14, 24, 20, windowFn(se, nt, C.pink));
      else if (kind === 'booth') { A(0, 0, 72, 44, foamFn); A(40, 14, 12, 14, function (u, v, W, H) { return (u === 0 || v === 0 || u === W - 1 || v === H - 1) ? C.amb2 : C.night0; }); }
      else A(30, 14, 24, 20, windowFn(se, nt, C.pink));
    }
    return D;
  }
  function roomWallPaint(D, side, kind) {
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u, L = side === 'L';
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (kind === 'studio') {
        if (v < 3) return C.slate2;
        if (v < 14) return v === 13 ? C.wood4 : (U % 12 === 0 ? C.wood1 : (L ? C.wood2 : C.wood3));
        return L ? C.slate5 : C.slate6;
      }
      if (kind === 'set') return v < 3 ? C.slate1 : ((U % 10 === 0) ? (L ? C.night0 : C.slate1) : (L ? C.night1 : C.slate2));
      if (kind === 'stage') return v < 3 ? C.night0 : ((U % 8 === 0) ? C.night0 : (L ? C.night1 : C.night2));
      if (kind === 'musical') {
        if (v < 3) return C.slate2;
        if (v < 12) return v === 11 ? C.white : (L ? C.slate5 : C.slate6);
        return L ? C.blue3 : C.slate6;
      }
      if (kind === 'booth') return v < 3 ? C.slate1 : foamFn(U, v);
      if (v < 3) return C.wood1;
      if (v < 12) return v === 11 ? C.wood4 : (L ? C.wood2 : C.wood3);
      return ((U % 6 < 2) ? (L ? C.pink : C.pink) : (L ? C.sand3 : C.cream));
    };
  }
  function roomShell(kind, st) {
    var P = new ISO.Painter(440);
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(kind), noHL: true });
    var WR = kind === 'stage' || kind === 'set' ? { hl: C.slate4, top: C.slate3, left: C.night1, right: C.night0, line: C.night0 } : kind === 'dressing' ? { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 } : { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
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
      if (kind === 'parents') {
        if (X > 20 && X < 68 && Y > 28 && Y < 62) { if (X === 21 || X === 67 || Y === 29 || Y === 61) return C.red1; return ((X + Y) % 6 < 3) ? C.pink : C.cream; }
        var pk = Math.floor(Y / 4); if (Y % 4 === 0 || (X + pk * 13) % 24 === 0) return C.wood2; return pk % 2 ? C.wood3 : C.wood4;
      }
      if (X > 24 && X < 64 && Y > 30 && Y < 66) { if (X === 25 || X === 63 || Y === 31 || Y === 65) return C.blue1; return ((X >> 2) + (Y >> 2)) % 2 ? C.blue3 : C.slate5; }
      if (X % 10 === 0) return C.sand2;
      if (hash(X, Y) < 0.012) return C.sand1;
      return ((X / 10 | 0) % 2) ? C.sand3 : C.cream;
    };
  }
  function homeDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      A(3, 16, 22, 18, windowFn(se, nt, kind === 'parents' ? C.pink : C.blue1));
      if (kind === 'parents') A(72, 2, 15, 28, doorViewFn);
      else A(76, 31, 7, 7, clockFn);
    } else A(42, 3, 19, 34, mirrorFn(true, 0));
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
      if (kind === 'parents') { if ((U + (v >> 2)) % 6 === 0 && v % 4 === 1) return side === 'L' ? C.pink : C.sand2; return side === 'L' ? C.cream : C.white; }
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
  function tableSpr(w, d, h, top) { // 탁자
    var P = new ISO.Painter(PS(w, d, h + 8)), t = top || R.wood;
    [[0, 0], [w - 2, 0], [0, d - 2], [w - 2, d - 2]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, h - 2, R.dark, { noHL: true }); });
    P.box(0, 0, h - 2, w, d, 2, t);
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
  function deskLampSpr(nt) {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 3, 3, 1, R.dark);
    P.box(1, 1, 1, 1, 1, 7, MET, { noHL: true });
    P.box(-1, 0, 8, 4, 2, 2, R.amber, { paint: function (f) { return f === 'left' ? C.amb3 : null; } });
    return P.sprite();
  }
  function photoFrameSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 1, 5, R.wood, { paint: function (f, u, v) { if (f === 'left' && u > 0 && u < 5 && v > 0 && v < 4) return (u + v) % 3 === 0 ? C.pink : v > 2 ? C.blue2 : C.skin2; return null; } }); return P.sprite(); }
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
  function bearSpr() { return ISO.grid(['.kk.kk.', 'kwwkwwk', 'kwkwkwk', '.kwwwk.', 'kwwwwwk', 'kwwwwwk', '.kk.kk.'], { k: C.wood1, w: C.wood3 }, 3, 6); }


  /* =====================================================================
     센터·수사팀·기동대·센터장실 물건
     ===================================================================== */
  /* 접수대: X 방향으로 길고, 앞(+Y)은 크림색 판에 파란 띠. 위에 낮은 유리 칸막이(기둥·윗살·빛 몇 점만, 비쳐 보인다) */
  /* 민원인 의자 줄: 파란 플라스틱 의자 n개가 한 다리에(등받이는 +Y 쪽) */
  /* 보호조치 의자와 담요 */
  /* 무전기 충전 선반(왼쪽 벽에 붙는다, 앞면 +X): 두 칸에 무전기 줄, 칸마다 초록 불 */
  /* 후배 이름표가 붙은 서류함 */
  /* 사건 기록 묶음 더미: n권(0~10), 맨 위에 빨간 끈 */
  /* 보호 장비 선반(뒤 벽): 위 칸 헬멧, 가운데 칸 접은 조끼, 앞에 세운 방패(투명 판을 단순한 덩어리로). 무기는 없다 */
  /* 옷걸이에 걸린 근무복과 모자 */

  /* ---------- 산 물건(DECO): 일터 책상·일터 바닥·사는 곳 ---------- */
  /* ---------- 산 물건(DECO): 책상 위 · 사는 곳 바닥 ---------- */
  var DECO = {};
  ['plant', 'mug', 'lamp', 'steamer', 'speaker', 'frame'].forEach(function (k) { DECO[k] = { slot: 'desk' }; });
  ['mat', 'mirror2', 'stand', 'shelf', 'coat', 'bike'].forEach(function (k) { DECO[k] = { slot: 'home' }; });

  /* ---------- 방마다 걷는 통로(rows, cc)와 자리: st 연습 자리, se 무대·마이크(또는 카메라 앞) 자리, wt 대기 자리, ev 오디션 날 자리 ---------- */
  var LY = {
    studio: { rows: [76, 85], cc: 96, st: [54, 52, 'front0', true], se: [30, 16, 'back0', false], wt: [14, 62, 'front0', false], ev: [46, 46] },
    set: { rows: [76, 85], cc: 96, st: [26, 46, 'front0', true], se: [52, 38, 'front0', true], wt: [14, 60, 'front0', false], ev: [46, 46] },
    stage: { rows: [56, 85], cc: 96, st: [28, 34, 'front0', true], se: [52, 30, 'front0', true], wt: [12, 63, 'sit', true, 5], ev: [40, 56] },
    musical: { rows: [76, 85], cc: 96, st: [40, 40, 'front0', true], se: [62, 38, 'front0', true], wt: [84, 46, 'front0', true], ev: [46, 46] },
    booth: { rows: [72, 85], cc: 96, st: [32, 64, 'front0', true], se: [78, 28, 'front0', true], wt: [14, 66, 'front0', false], ev: [38, 46] },
    dressing: { rows: [76, 85], cc: 96, st: [58, 50, 'front0', true], se: [30, 19, 'sit', true, 5], wt: [88, 40, 'front0', true], ev: [46, 46] }
  };
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 98, Y: RD - 6 }, cout: { X: 98, Y: WALK_A } };
  var SP = {
    home_desk: { X: 16, Y: HY + 17, Z: 5, pose: 'sit', flip: true },
    mirror: { X: 8, Y: HY + 51, pose: 'back0', flip: true },
    phone_spot: { X: 40, Y: HY + 16, pose: 'front0', flip: false },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: 60, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 98, Y: RD - 6, pose: 'back0', flip: false },
    studio_spot: { X: 54, Y: 52, pose: 'front0', flip: true },
    set_spot: { X: 52, Y: 38, pose: 'front0', flip: true },
    wait_spot: { X: 14, Y: 62, pose: 'front0', flip: false },
    cafe_spot: { X: -146, Y: 76, pose: 'front0', flip: true },
    cafe_spot2: { X: -120, Y: 90, pose: 'front0', flip: false },
    bus_spot: { X: STOPX + 8, Y: 101, pose: 'front0', flip: true },
    theater_door: { X: 160, Y: -4, pose: 'front0', flip: false },
    event_a: { X: 46, Y: 46, pose: 'back0', flip: false },
    event_b: { X: 60, Y: 46, pose: 'back0', flip: true },
    event_c: { X: 146, Y: 8, pose: 'front0', flip: false },
    event_d: { X: 150, Y: 44, pose: 'front0', flip: false },
    door: { X: 98, Y: RD - 6, pose: 'back0', flip: false }
  };
  function layout() { return LY[DEF._rk] || LY.studio; }
  function setSpots(st) {
    var rk = roomKind(st), L = LY[rk];
    DEF._rk = rk; DEF._stg = stageOf(st);
    var put = function (sp, a) { sp.X = a[0]; sp.Y = a[1]; sp.pose = a[2]; sp.flip = a[3]; if (a[4] !== undefined) sp.Z = a[4]; else delete sp.Z; };
    put(SP.studio_spot, L.st); put(SP.set_spot, L.se); put(SP.wait_spot, L.wt);
    SP.event_a.X = L.ev[0]; SP.event_a.Y = L.ev[1]; SP.event_b.X = L.ev[0] + 14; SP.event_b.Y = L.ev[1];
  }

  /* ---------- 물건 목록 ---------- */
  function pk(st, id) { return st.fresh !== id; }
  var SIDE = { studio: [86, 66], set: [66, 56], stage: [88, 58], musical: [86, 64], booth: [6, 76], dressing: [84, 26] };
  var BOOKP = { studio: [4, 2], set: [86, 3], stage: [4, 74], musical: [4, 2], booth: [4, 2], dressing: [76, 3] };
  function bigRoom(rk, st, A, K) {
    var sg = stageOf(st), wt = on(st, 'wait'), aud = on(st, 'audition'), scr = clampN(st.scripts, 0, 6), nt = !!DEF._night;
    var fold = function (id, x, y, dir) { A(id, once('fc' + dir, function () { return chairO(dir, FOLD); }), x, y, 0, K(x, y, 9), { quiet: true, tap: CRITTERS.poke('tap', 'dots') }); };
    var dirc = function (id, x, y, dir, band, z) { A(id, once('dc' + dir + band, function () { return dirChairSpr(band, dir); }), x, y, z || 0, K(x, y, 10), { quiet: !wt, tap: CRITTERS.poke('soft', 'dots') }); };
    var side = SIDE[rk], tz = (rk === 'stage') ? STG.z : 0;
    if (rk !== 'set') {
      A('tbl', once('tbl12', function () { return tableSpr(12, 9, 7, R.wood); }), side[0], side[1], tz, K(side[0], side[1], 7), { quiet: true });
      A('pile', once('pile' + scr, function () { return scriptPileSpr(scr); }), side[0] + 1, side[1] + 1, tz + 7, K(side[0], side[1], 8), { tap: CRITTERS.poke('page', scr > 3 ? 'star' : 'doc') });
    }
    if (on(st, 'books')) { var bp = BOOKP[rk]; A('books', once('bkc14', function () { return bookCase(14, 26); }), bp[0], bp[1], tz && rk === 'stage' ? 0 : 0, K(bp[0], bp[1], 26), { tap: CRITTERS.poke('page', 'book') }); }
    if (rk === 'studio') {
      [[26, 40, 'w'], [70, 40, 'e'], [37, 21, 'n'], [59, 21, 'n'], [37, 59, 's'], [59, 59, 's']].forEach(function (c, i) { fold('rc' + i, c[0], c[1], c[2]); });
      A('stand', once('stand1', function () { return standSpr(true); }), 82, 54, 0, K(82, 54, 28), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('spk', once('spk', speakerSpr), 92, 6, 0, K(92, 6, 16), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('tap', 'music') });
      A('btl', once('btl', bottlesSpr), 92, 78, 0, K(92, 78, 6), { quiet: true, tap: CRITTERS.poke('soft', 'sweat') });
      if (aud) {
        A('achair', once('fcn', function () { return chairO('n', FOLD); }), 48, 40, 0, K(48, 40, 9), { tap: CRITTERS.poke('tap', 'ask') });
        A('jtbl', once('jtbl', judgeTableSpr), 36, 8, 0, K(36, 8, 14), { tap: CRITTERS.poke('page', 'doc') });
      }
      if (wt) [50, 60, 70].forEach(function (y, i) { fold('wc' + i, 2, y, 'w'); });
      return;
    }
    if (rk === 'set') {
      A('light1', once('lightE', function () { return lightSpr('e'); }), 6, 22, 0, K(6, 22, 40), { quiet: true, shadow: [8, 3, 4, 8], tap: CRITTERS.poke('tap', 'idea') });
      A('light2', once('lightS', function () { return lightSpr('s'); }), 84, 26, 0, K(84, 26, 40), { quiet: true, shadow: [8, 3, 4, 8], tap: CRITTERS.poke('tap', 'idea') });
      A('cam', once('cam', cameraSpr), 44, 62, 0, K(44, 62, 30), { quiet: true, shadow: [8, 3, 8, 10], tap: CRITTERS.poke('tap', 'cam') });
      A('tbl', once('tbl18', function () { return tableSpr(18, 9, 7, R.wood); }), side[0], side[1], 0, K(side[0], side[1], 7), { quiet: true });
      A('slate', once('slate', slateSpr), side[0] + 1, side[1] + 1, 7, K(side[0], side[1], 8), { quiet: true, tap: CRITTERS.poke('tap', 'cam') });
      A('pile', once('pile' + scr, function () { return scriptPileSpr(scr); }), side[0] + 8, side[1] + 1, 7, K(side[0], side[1], 9), { tap: CRITTERS.poke('page', scr > 3 ? 'star' : 'doc') });
      A('mcart', once('mcart', monitorCartSpr), 84, 60, 0, K(84, 60, 20), { quiet: true, shadow: [7, 3], tap: CRITTERS.poke('tap', 'cam') });
      [[3, 50, C.amb3], [3, 60, C.blue2], [3, 70, C.red2]].forEach(function (c, i) { dirc('dch' + i, c[0], c[1], 'w', c[2]); });
      return;
    }
    if (rk === 'stage') {
      A('plat', once('plat' + (nt ? 1 : 0), function () { return stageSpr(nt); }), STG.x, STG.y, 0, 6, { quiet: true });
      A('rig', once('rig' + (nt ? 1 : 0), function () { return rigSpr(nt); }), 6, 8, STG.z, K(6, 8, 1), { quiet: true });
      A('trunk', once('trunk', trunkSpr), 82, 10, STG.z, K(82, 10, 10), { quiet: true, tap: CRITTERS.poke('pop', 'star') });
      A('schair', once('schair', stageChairSpr), 48, 28, STG.z, K(48, 28, 9), { quiet: true, tap: CRITTERS.poke('tap', 'ask') });
      [4, 32, 60].forEach(function (x, i) { [60, 70].forEach(function (y, j) { A('aud' + i + j, once('aud3', function () { return audRowSpr(3); }), x, y, 0, K(x, y + 7, 14), { quiet: true }); }); });
      A('tbl', once('tbl12', function () { return tableSpr(12, 9, 7, R.wood); }), side[0], side[1], 0, K(side[0], side[1], 7), { quiet: true });
      A('pile', once('pile' + scr, function () { return scriptPileSpr(scr); }), side[0] + 1, side[1] + 1, 7, K(side[0], side[1], 8), { tap: CRITTERS.poke('page', scr > 3 ? 'star' : 'doc') });
      return;
    }
    if (rk === 'musical') {
      A('barre', once('barre76', function () { return barreSpr(76); }), 10, 9, 0, K(10, 9, 1), { quiet: true });
      A('piano', once('piano', pianoSpr), 1, 56, 0, K(1, 70, 20), { quiet: true, shadow: [6, 14, 6, 8], tap: CRITTERS.poke('tap', 'music') });
      A('pstool', once('stoolR', stoolRSpr), 16, 66, 0, K(16, 66, 8), { quiet: true });
      A('stand', once('stand1', function () { return standSpr(true); }), 36, 60, 0, K(36, 60, 28), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('mic', once('mic', micStandSpr), 62, 46, 0, K(62, 46, 26), { quiet: true, tap: CRITTERS.poke('tap', 'music') });
      A('spk', once('spk', speakerSpr), 92, 6, 0, K(92, 6, 16), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('tap', 'music') });
      if (wt) [28, 38, 48].forEach(function (y, i) { fold('wc' + i, 94, y, 'e'); });
      return;
    }
    if (rk === 'booth') {
      A('glassY', once('glY', function () { return glassPaneSpr('Y', 41); }), 56, 4, 0, K(56, 4, 1), { quiet: true });
      A('glassX', once('glX', function () { return glassPaneSpr('X', 46); }), 56, 44, 0, 112, { quiet: true });
      A('mic', once('mic', micStandSpr), 74, 36, 0, K(74, 36, 26), { quiet: true, tap: CRITTERS.poke('tap', 'music') });
      A('bstand', once('stand1', function () { return standSpr(true); }), 62, 18, 0, K(62, 18, 28), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('hp', null, 84, 34, 8, K(84, 34, 9), { quiet: true, sprite: function () { return once('hp', headphonesSpr); } });
      A('hpstool', once('stoolR', stoolRSpr), 86, 30, 0, K(86, 30, 8), { quiet: true });
      A('console', once('console', consoleSpr), 54, 54, 0, K(54, 54, 24), { quiet: true, tap: CRITTERS.poke('tap', 'music') });
      A('opchair', once('chS', function () { return chairO('s', FOLD); }), 68, 68, 0, K(68, 68, 9), { quiet: true });
      if (wt) [48, 58, 68].forEach(function (y, i) { fold('wc' + i, 2, y, 'w'); });
      return;
    }
    // dressing
    A('vanity', once('vanity60', function () { return vanityTableSpr(60); }), 6, 2, 0, K(6, 2, 12), { quiet: true });
    [[10, 15, C.red2, 'a'], [42, 15, C.blue2, 'b']].forEach(function (c, i) {
      A('vc' + i, once('ncs' + c[3], function () { return nameChairSpr(c[2], false); }), c[0], c[1], 0, K(c[0] + 4, c[1] + 4, 7), { quiet: true });
      A('vcB' + i, once('ncb' + c[3], function () { return nameChairSpr(c[2], true); }), c[0], c[1] + 7, 0, K(c[0] + 4, c[1] + 11, 8), { quiet: true });
    });
    A('mychair', once('ncsm', function () { return nameChairSpr(C.amb3, false); }), 26, 15, 0, K(30, 19, 7), { quiet: true });
    A('mychairB', once('ncbm', function () { return nameChairSpr(C.amb3, true); }), 26, 22, 0, K(30, 26, 8), { quiet: true });
    A('rack', once('rack30', function () { return costumeRackSpr(30); }), 1, 42, 0, K(1, 72, 30), { quiet: true, tap: CRITTERS.poke('soft', 'star') });
    A('ftab', once('ftab' + clampN(st.big, 0, 4), function () { return flowerTableSpr(clampN(st.big, 0, 4)); }), 68, 62, 0, K(68, 62, 18), { tap: CRITTERS.poke('pop', 'heart') });
    A('tbl', once('tbl12', function () { return tableSpr(12, 9, 7, R.wood); }), side[0], side[1], 0, K(side[0], side[1], 7), { quiet: true });
    A('pile', once('pile' + scr, function () { return scriptPileSpr(scr); }), side[0] + 1, side[1] + 1, 7, K(side[0], side[1], 8), { tap: CRITTERS.poke('page', scr > 3 ? 'star' : 'doc') });
    if (wt) A('wchair', once('ncsw', function () { return nameChairSpr(C.lilac, false); }), 86, 38, 0, K(86, 38, 8), { tap: CRITTERS.poke('soft', 'dots') });
  }
  function nameChairSpr(band, back) { // 이름 색 띠가 붙은 분장실 의자(앉는 사람은 −Y 쪽 거울을 본다)
    var P = new ISO.Painter(60);
    if (back) { P.box(0, 0, 5, 1, 1, 6, MET, { noHL: true }); P.box(-1, 0, 10, 9, 2, 9, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 6 && u > 0 && u < 8 ? band : null; } }); }
    else { P.box(3, 3, 0, 2, 2, 6, MET, { noHL: true }); P.box(0, 0, 6, 8, 7, 2, R.red); }
    return P.sprite();
  }

  /* 벽걸이: 오디션 현황판(달력+프로필 사진)과 편지 판 */
  function boardFn(booked, n, k) {
    var cal = calBoardFn(booked), ph = photoBoardFn(n, k);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood2;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.wood3;
      if (u >= 3 && u < 29 && v >= 6 && v < 24) return cal(u - 3, v - 6, 26, 18);
      if (u >= 31 && u < 67 && v >= 2 && v < 29) return ph(u - 31, v - 2, 36, 27);
      return ((u * 3 + v * 5) % 11 === 0) ? C.sand1 : C.sand2;
    };
  }
  function photoSpec(st) { var r = clampN(st.range, 0, 100), k = 1 + Math.min(5, Math.floor(r / 20)); return { k: k, n: on(st, 'photo') ? Math.max(k, 3) : 0 }; }
  function wallSet(st, o, rk) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + ck, function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y, Z: it.Z, key: -990 + u * 0.01, quiet: !st.fresh, tap: it.tap });
      return o[o.length - 1];
    };
    var bk = clampN(st.booked, 0, 8), ps = photoSpec(st);
    var b = WI('board', 'L', 3, 8, 70, 31, boardFn(bk, ps.n, ps.k), bk + '_' + ps.n + '_' + ps.k);
    b.tap = CRITTERS.poke('page', bk >= 6 ? 'bang' : 'doc');
    if (on(st, 'letter')) WI('letterW', 'R', 90, 8, 12, 12, letterFn, rk);
  }
  /* 사는 곳 벽 */
  function homeWall(st, o, kind) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + ck, function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + HY, Z: it.Z, key: 10000 - 990 + u * 0.01, quiet: !st.fresh, tap: it.tap });
      return o[o.length - 1];
    };
    var bk = clampN(st.booked, 0, 8), ps = photoSpec(st), al = clampN(st.alba, 0, 2);
    var c = WI('cal', 'R', 28, 18, 26, 18, calBoardFn(bk), bk); c.tap = CRITTERS.poke('page', bk >= 6 ? 'bang' : 'doc');
    var p = WI('phw', 'L', 2, 8, 36, 27, photoBoardFn(ps.n, ps.k), ps.n + '_' + ps.k); p.tap = CRITTERS.poke('page', 'star');
    WI('apron', 'R', 57, 14, 14, 18, apronFn(al), al).tap = CRITTERS.poke('soft', 'dots');
    if (on(st, 'poster')) WI('postW', 'L', 63, 6, 11, 16, ISO.framedFn(posterFn(1), C.wood1), 'p').tap = CRITTERS.poke('page', 'star');
    if (on(st, 'troupe')) WI('troupeW', 'L', 63, 25, 11, 9, troupeFn, 't').tap = CRITTERS.poke('soft', 'heart');
  }
  function homeStuff(st, A, K, kind) {
    var hy = HY, sg = stageOf(st), scr = clampN(st.scripts, 0, 6), low = !!st.coinLow, nt = !!DEF._night;
    var dsk = 16, dtop = 14;
    A('hdesk', once('ddesk30' + kind, function () { return devDesk(30, false, kind === 'parents' ? 0 : 3); }), 4, hy, 0, K(4, hy, 18), { quiet: true });
    A('hchair', once('chairA1', function () { return chairSpr2(1, false); }), 12, hy + 13, 0, K(12, hy + 13, 7), { quiet: true });
    A('hchairB', once('chairB1', function () { return chairSpr2(1, true); }), 12, hy + 20, 0, K(12, hy + 20, 6), { quiet: true });
    var Q = function (id, dx, dy, spr, extra, z) { return A(id, spr, 4 + dx, hy + dy, z === undefined ? dtop : z, K(4, hy, 18.1 + dx * 0.01 + dy * 0.001), extra); };
    // 노트북: 공고가 뜨면 화면에 공고 창
    var scrFn = on(st, 'notice') ? scrNotice : scrIdle;
    Q('laptop', 5, 2, once('laptop' + (on(st, 'notice') ? 1 : 0), function () { return laptopSpr(scrFn); }), { quiet: pk(st, 'laptop'), tap: CRITTERS.poke('tap', on(st, 'notice') ? 'mail' : 'doc') });
    Q('hpile', 19, 2, once('pile' + scr, function () { return scriptPileSpr(scr); }), { tap: CRITTERS.poke('page', scr > 3 ? 'star' : 'doc') });
    if (on(st, 'apply')) Q('env', 3, 7, once('env', envelopeSpr), { tap: CRITTERS.poke('page', 'mail') });
    if (on(st, 'pay')) Q('bbook', 10, 8, once('bbk' + (low ? 1 : 0), function () { return bankbookSpr(low); }), { tap: CRITTERS.poke('coin', low ? 'sweat' : 'heart') });
    if (on(st, 'agency')) Q('cards', 22, 8, once('cardh', cardHolderSpr), { tap: CRITTERS.poke('page', 'star') });
    if (on(st, 'teach')) Q('attend', 16, 7, once('att', attendanceSpr), { tap: CRITTERS.poke('page', 'doc') });
    if (on(st, 'award')) Q('award', 26, 1, once('trophy', trophySpr), { tap: CRITTERS.poke('bell', 'star') });
    if (hasDeco(st, 'lamp')) Q('d_lamp', 0, 1, null, { quiet: pk(st, 'lamp'), tap: CRITTERS.poke('tap', 'idea'), sprite: function () { return once('lampS', deskLampSpr); } });
    if (hasDeco(st, 'mug')) Q('d_mug', 12, 8, once('tumb', tumblerSpr), { quiet: pk(st, 'mug'), tap: CRITTERS.poke('soft', 'heart') });
    if (hasDeco(st, 'speaker')) Q('d_spk', 27, 5, once('mspk', miniSpeakerSpr), { quiet: pk(st, 'speaker'), tap: CRITTERS.poke('tap', 'music') });
    if (hasDeco(st, 'frame')) Q('d_frame', 25, 9, null, { quiet: pk(st, 'frame'), sprite: function () { return once('pfr', photoFrameSpr); }, tap: CRITTERS.poke('soft', 'heart') });
    // 사는 곳 바닥
    if (kind === 'rent') {
      A('bed', once('fbed', foldBedSpr), 28, hy + 46, 0, K(28, hy + 46, 14), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('fridge', once('sfr' + (low ? 1 : 0), function () { return smallFridgeSpr(low); }), 74, hy, 0, K(74, hy, 22), { quiet: pk(st, 'fridge'), tap: CRITTERS.poke('soft', low ? 'sweat' : 'can') });
      A('dry', once('dry', dryRackSpr), 50, hy + 3, 0, K(50, hy + 3, 16), { quiet: true, tap: CRITTERS.poke('soft', 'dots') });
    } else {
      A('bed', once('kbed', bedSpr), 32, hy + 36, 0, K(32, hy + 36, 12), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('bear', null, 44, hy + 40, 8, K(44, hy + 40, 13), { quiet: true, sprite: function () { return once('bear', bearSpr); }, tap: CRITTERS.poke('pop', 'heart') });
    }
    // 안내 단계 물건
    if (on(st, 'call')) { A('bag', once('bagS', bagSpr), 62, hy + 60, 0, K(62, hy + 60, 9), { tap: CRITTERS.poke('pop', 'star') }); A('clk', null, 70, hy + 62, 0, K(70, hy + 62, 5), { sprite: function () { return once('clock', alarmClockSpr); }, tap: CRITTERS.poke('bell', 'ring') }); }
    if (on(st, 'lines')) A('scriptM', once('pile2', function () { return scriptPileSpr(2); }), 14, hy + 48, 0, K(14, hy + 48, 6), { tap: CRITTERS.poke('page', 'doc') });
    // 산 물건
    if (hasDeco(st, 'plant')) { var ps = Math.min(2, Math.floor(sg / 3)); A('d_plant', once('plant' + ps, function () { return plantSpr(ps); }), 4, hy + 36, 0, K(4, hy + 36, 8), { quiet: pk(st, 'plant'), shadow: [4, 2], tap: CRITTERS.poke('pop', 'leaf') }); }
    if (hasDeco(st, 'steamer')) A('d_steam', null, 48, hy + 36, 0, K(48, hy + 36, 8), { quiet: pk(st, 'steamer'), tap: CRITTERS.poke('soft', 'sweat'), sprite: function (now) { var f = Math.floor(now / 500) % 3; return once('hum' + f, function () { return humidSpr(f); }); } });
    if (hasDeco(st, 'mat')) A('d_mat', once('yoga', yogaSpr), 6, hy + 62, 0, K(6, hy + 62, 1), { quiet: pk(st, 'mat'), tap: CRITTERS.poke('pop', 'sweat') });
    if (hasDeco(st, 'mirror2')) A('d_mir2', once('fmir', floorMirrorSpr), 56, hy + 34, 0, K(56, hy + 34, 30), { quiet: pk(st, 'mirror2'), tap: CRITTERS.poke('tap', 'star') });
    if (hasDeco(st, 'stand')) A('d_stand', once('stand1', function () { return standSpr(true); }), 14, hy + 34, 0, K(14, hy + 34, 28), { quiet: pk(st, 'stand'), tap: CRITTERS.poke('page', 'doc') });
    if (hasDeco(st, 'shelf')) A('d_shelf', once('bkc18', function () { return bookCase(18, 26); }), kind === 'rent' ? 28 : 56, hy, 0, K(kind === 'rent' ? 28 : 56, hy, 26), { quiet: pk(st, 'shelf'), tap: CRITTERS.poke('page', 'book') });
    if (hasDeco(st, 'coat')) A('d_coat', once('coatS', coatStandSpr), 10, hy + 58, 0, K(10, hy + 58, 30), { quiet: pk(st, 'coat'), tap: CRITTERS.poke('soft', 'star') });
  }

  function vanOut(st, rk) { return rk === 'set' || clampN(st.booked, 0, 8) >= 4; }
  function objects(st) {
    st = st || {};
    var o = [], rk = roomKind(st), hk = homeKind(st), se = seasonName(), nt = !!DEF._night, dress = DEF._dress;
    setSpots(st); DEF._rk = rk; DEF._hk = hk;
    var dk = (dress || '') + '|' + se + '|' + (nt ? 1 : 0);
    o.push({ id: 'room', spr: once('room' + rk + dk, function () { return roomShell(rk, st); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + hk + se + (nt ? 1 : 0), function () { return homeShell(hk, st); }), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o, st);
    var A = function (id, spr, X, Y, Z, key, extra) { var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    bigRoom(rk, st, A, K);
    homeStuff(st, A, K, hk);
    wallSet(st, o, rk);
    homeWall(st, o, hk);
    DEF._cars = [];
    if (vanOut(st, rk)) A('van', null, 117, 62, GZ, K(117, 62, 14), { quiet: !st.fresh, shadow: [15, 5, 0, 2], tap: CRITTERS.poke('honk', 'cam'), sprite: function () { return outerCache('van', function () { return vanSpr(!!DEF._night); }); } });
    if (hasDeco(st, 'bike')) A('d_bike', null, 96, 162, GZ, 10000 + 96 + 162 + 8, { quiet: pk(st, 'bike'), shadow: [6, 2], sprite: function () { return outerCache('bikeS', bikeSpr); }, tap: CRITTERS.poke('bell', 'ring') });
    if (se === 'winter') {
      A('snow1', null, 186, 74, GZ, K(186, 74, 3), { quiet: true, shadow: [4, 2], sprite: function () { return outerCache('snowp', snowPileSpr); }, tap: CRITTERS.poke('pop', 'heart') });
      A('snow2', null, 150, -14, GZ, K(150, -14, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('snow3', null, -60, 88, GZ, K(-60, 88, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('snow4', null, -40, 232, GZ, 10000 - 40 + 232 + 3, { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('shovel', null, 182, 86, GZ, K(182, 86, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('shov', shovelSpr); } });
    }
    if (se === 'fall') { A('leafp', null, 186, 74, GZ, K(186, 74, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); }, tap: CRITTERS.poke('pop', 'leaf', function (q, host) { if (host.puff) host.puff(q.X, q.Y); }) }); A('leafp2', null, -64, 88, GZ, K(-64, 88, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); } }); A('leafp3', null, -90, 226, GZ, 10000 - 90 + 226 + 3, { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); } }); A('broom', null, 196, 80, GZ, K(196, 80, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('broom', broomSpr); } }); }
    if (se === 'summer') { A('shade', null, 104, 146, GZ, K(104, 146, 22), { quiet: true, shadow: [16, 6], sprite: function () { return outerCache('shade', function () { return shadeSpr('summer'); }); }, tap: CRITTERS.poke('pop', 'sweat') }); A('waterB', null, 112, 141, GZ, K(112, 141, 5), { quiet: true, shadow: [5, 2], sprite: function () { return outerCache('waterB', waterBoxSpr); }, tap: CRITTERS.poke('soft', 'heart') }); A('waterB2', null, -46, 222, GZ, 10000 - 46 + 222 + 5, { quiet: true, shadow: [5, 2], sprite: function () { return outerCache('waterB', waterBoxSpr); } }); }
    if (se === 'spring') { A('gae1', null, 186, 82, GZ, K(186, 82, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp', function () { return shrubSpr('spring', 5); }); }, tap: CRITTERS.poke('pop', 'leaf') }); A('gae2', null, -66, 86, GZ, K(-66, 86, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp2', function () { return shrubSpr('spring', 9); }); } }); }
    if (dress) dressObjects(dress, st, A, K);
    return o;
  }

  /* ---------- 행사 날 물건 ---------- */
  function dressObjects(dress, st, A, K) {
    if (dress === 'audition') {
      A('x_jt', once('jtbl', judgeTableSpr), 36, 8, 0, K(36, 8, 14), { tap: CRITTERS.poke('page', 'doc') });
      A('x_chair', once('fcn', function () { return chairO('n', FOLD); }), 52, 36, 0, K(52, 36, 9), { shadow: [4, 2, 0, 2] });
    } else if (dress === 'costume') {
      [[130, 0], [180, 0]].forEach(function (p, i) { A('x_flw' + i, null, p[0], p[1], GZ, K(p[0], p[1], 14), { shadow: [6, 2], sprite: function () { return outerCache('flagT', flagTheaterSpr); }, tap: CRITTERS.poke('pop', 'heart') }); });
      A('x_lamp', null, 156, 14, GZ, K(156, 14, 3), { quiet: true, sprite: function () { return outerCache('cone', coneSpr); } });
    } else if (dress === 'formal') {
      A('x_bd', null, 128, 28, GZ, K(128, 30, 28), { shadow: [20, 3, 0, 2], sprite: function () { return outerCache('pbd', photoBackdropSpr); }, tap: CRITTERS.poke('pop', 'cam') });
      A('x_car', null, 128, 34, GZ, K(128, 34, 2), { quiet: true, sprite: function () { return outerCache('carpet', carpetSpr); } });
    } else if (dress === 'apron') {
      A('x_tray', null, -150, 80, GZ, -38, { quiet: true, sprite: function () { return outerCache('trayS', function () { var P = new ISO.Painter(30); P.box(0, 0, 0, 8, 5, 1, R.wood); [[1, C.white], [4, C.amb2]].forEach(function (c) { P.box(c[0], 1, 1, 3, 3, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? c[1] : null; } }); }); return P.sprite(); }); } });
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 꽃가루·벚꽃잎, 팡파르 종이, 사진 플래시, 밤 불빛 ---------- */
  function over(b, host, now) {
    var dress = DEF._dress, i, X, Y, Z, p, st = host.state || {};
    if (dress === 'costume') {
      for (i = 0; i < 24; i++) {
        var ph = hash(i, 7); X = SP.event_c.X - 34 + Math.floor(hash(i, 3) * 60); Y = SP.event_c.Y - 22 + Math.floor(hash(i, 5) * 44);
        Z = 46 - ((now / 30 + ph * 400) % 46);
        p = host.screen(X + Math.round(Math.sin(now / 300 + i) * 2), Y, GZ + Math.round(Z));
        b.px(p.x, p.y, [C.red2, C.amb3, C.pink, C.blue3, C.leaf3][i % 5]);
      }
    }
    if (dress === 'formal') {
      for (i = 0; i < 3; i++) {
        var tk = Math.floor(now / 380 + i * 2.3);
        if (hash(tk, i + 3) < 0.45) { p = host.screen(SP.event_d.X - 14 + i * 14 + Math.floor(hash(tk, i) * 6), SP.event_d.Y + 16, GZ + 16); b.px(p.x, p.y, C.white); b.px(p.x - 1, p.y, C.amb3); b.px(p.x + 1, p.y, C.amb3); b.px(p.x, p.y - 1, C.amb3); b.px(p.x, p.y + 1, C.amb3); }
      }
    }
    if (seasonName() === 'spring' && !DEF._night) {
      for (i = 0; i < 26; i++) {
        var tr = STREET_TREES[i % 10], ph2 = hash(i, 11);
        X = tr[0] - 8 + Math.floor(hash(i, 4) * 16) + Math.round(Math.sin(now / 500 + i) * 3); Y = tr[1] - 4 + Math.floor(hash(i, 9) * 10);
        Z = 34 - ((now / 45 + ph2 * 600) % 34);
        p = host.screen(X, Y, GZ + Math.round(Z));
        b.px(p.x, p.y, i % 3 ? C.pink : C.white);
      }
    }
    if (DEF._night) {
      LAMPS.forEach(function (l) { var q2 = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q2.x, q2.y, C.amb3); b.px(q2.x - 1, q2.y + 1, C.amb3); b.px(q2.x + 1, q2.y + 1, C.white); });
      var w2 = host.screen(HW / 2 - 18, HY + 2, 20); b.rect(w2.x, w2.y, 3, 2, C.amb3);
      var mq = host.screen(156, -9, GZ + 24); for (i = -10; i <= 10; i += 4) { b.px(mq.x + i, mq.y, (Math.floor(now / 300) + i / 4) % 2 ? C.white : C.amb3); }
      var ph4 = Math.floor(now / 5200) % 2, sgp = host.screen(111, 97, GZ + 19); b.px(sgp.x + 1, sgp.y, ph4 ? C.mint : C.red2);
    }
  }
  /* ---------- 사람 ---------- */
  var HEADS = { hair: [HF, HB] };
  var UC = {};
  function blackBoots(s) {
    var d = new Uint32Array(s.d), bt = ISO.hex(C.wood1), nb = ISO.hex(C.night1);
    for (var i = (s.cut || 13) * s.w; i < d.length; i++) if (d[i] === bt) d[i] = nb;
    return { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
  }
  function unit(spec, pose) {
    var key = spec.id + pose; if (UC[key]) return UC[key];
    var rows = HEADS.hair, back = pose.indexOf('back') === 0 || pose === 'write', s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(spec.o, 'back0'), rows[1], spec.hm));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(spec.o, 'sit'), rows[0], spec.hm);
    else s = withHead(PEOPLE.adult(spec.o, pose), back ? rows[1] : rows[0], spec.hm);
    s = blackBoots(s);
    if (spec.glasses && !back) s = glasses(s);
    if (spec.small && pose !== 'sit' && pose !== 'sitf') s = shorten(s, spec.small);
    return (UC[key] = s);
  }
  function specLook(spec) { return nightLook(function (p) { return unit(spec, p); }); }
  function hairMap(h, H) { return Object.assign({}, HMAP, { h: h, H: H }); }
  function mkSpec(id, hair, Hair, cloth, Cloth, pants, Pants, extra) { return Object.assign({ id: id, o: { hair: hair, Hair: Hair, cloth: cloth, Cloth: Cloth, pants: pants, Pants: Pants }, head: 'hair', hm: hairMap(hair, Hair) }, extra || {}); }
  var SPEC = {
    norm: mkSpec('h_norm', C.night1, C.night0, C.slate4, C.slate3, C.blue1, C.blue0),
    audition: mkSpec('h_aud', C.night1, C.night0, C.blue3, C.blue2, C.night1, C.night0),
    costume: mkSpec('h_cos', C.night1, C.night0, C.red1, C.red0, C.night1, C.night0),
    formal: mkSpec('h_for', C.night1, C.night0, C.night2, C.night1, C.night2, C.night1),
    apron: mkSpec('h_apr', C.night1, C.night0, C.white, C.slate5, C.night1, C.night0)
  };
  function outfitFor() { var d = DEF._dress; return d && SPEC[d] ? d : 'norm'; }
  function heroSpr(of, pose) { return unit(SPEC[of], pose); }
  function bossSpec(sg) { return mkSpec('boss' + (sg >= 7 ? 2 : sg >= 4 ? 1 : 0), sg >= 7 ? C.slate4 : sg >= 4 ? C.slate3 : C.wood1, sg >= 7 ? C.slate3 : sg >= 4 ? C.slate2 : C.wood0, C.cream, C.sand3, C.night1, C.night0, { glasses: sg >= 4 }); }
  var SPEC_DIR = mkSpec('dir', C.night1, C.night0, C.plum, C.night2, C.slate2, C.slate1, { glasses: true });
  var SPEC_PEER = mkSpec('peer', C.wood1, C.wood0, C.leaf2, C.leaf1, C.slate2, C.slate1);
  var SPEC_PEERB = mkSpec('peerB', C.wood2, C.wood1, C.pink, C.red1, C.blue1, C.blue0);
  var SPEC_SEN = mkSpec('sen', C.slate4, C.slate3, C.sand3, C.sand1, C.slate2, C.slate1);
  var SPEC_STU = mkSpec('stu', C.night1, C.night0, C.slate6, C.slate5, C.night2, C.night1, { small: 3 });
  var SPEC_STU2 = mkSpec('stu2', C.wood1, C.wood0, C.amb2, C.amb1, C.blue1, C.blue0, { small: 3 });
  var SPEC_KID = mkSpec('kid', C.wood1, C.wood0, C.amb2, C.amb1, C.blue1, C.blue0, { small: 6 });
  var SPEC_CAM = mkSpec('cam', C.night1, C.night0, C.night3, C.night2, C.night1, C.night0);
  function civSpec(i, small) { var L = ADLOOK[i % ADLOOK.length]; return { id: 'civ' + i + '_' + (small | 0), o: { hair: L.hair, Hair: L.Hair, cloth: L.cloth, Cloth: L.Cloth, pants: i % 2 ? C.slate2 : C.blue1, Pants: i % 2 ? C.slate1 : C.blue0 }, head: 'hair', hm: hairMap(L.hair, L.Hair), small: small | 0 }; }
  function inRect(X, Y, x0, y0, w, d) { return X >= x0 - 2 && X <= x0 + w + 2 && Y >= y0 - 2 && Y <= y0 + d + 2; }
  function regionOf(X, Y) { return inRect(X, Y, 0, HY, HW, HD) ? 'home' : inRect(X, Y, 0, 0, RW, RD) ? 'work' : 'out'; }
  function zAt(X, Y) {
    var r = regionOf(X, Y);
    if (r === 'out') return GZ;
    if (r === 'work' && DEF._rk === 'stage' && X >= STG.x + 2 && X <= STG.x + STG.w - 2 && Y >= STG.y + 4 && Y <= STG.y + STG.d - 2) return STG.z;
    return 0;
  }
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
  /* 계급 표시: 가슴 가운데 작은 점. 순경·경장·경사는 은색 1~3, 경위·경감은 금색 1~2 */
  /* 몸에 겹쳐 그리는 도우미: px(열, 줄, 색) 은 좌우가 뒤집혀도 같은 자리에 찍는다 */
  function bodyOf(b, p, now, w) {
    var s = w.sprite(now); if (!s) return null;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!w.flip, nt = DEF._night && regionOf(w.X, w.Y) === 'out';
    var pose = w.target ? (w.dir || 'front') : w.pose;
    return {
      front: pose.indexOf('front') === 0 || pose === 'sitf', sit: !w.target && (w.pose === 'sit' || w.pose === 'sitf'), small: 0,
      px: function (c, r, col) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + r, nt ? (NM[col] || col) : col); }
    };
  }
  function apronDraw(b, B, col, col2) { // 앞치마: 목끈, 가슴 받이, 아래 자락, 주머니
    var k;
    B.px(5, 13, col2); B.px(10, 13, col2);
    for (k = 6; k < 10; k++) B.px(k, 15, col);
    for (var r = 16; r < 25; r++) for (k = 4; k < 12; k++) B.px(k, r, (r === 16 || (r === 22 && k > 5 && k < 10)) ? col2 : col);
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
      var s0 = SP[o.at] || SP.home_desk;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.034, look: function (p) { var s = heroSpr(outfitFor(), p); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; } });
      H._speed0 = 0.034; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : 'home_desk');
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    var put = function (spec, X, Y, flip, role, extra) {
      var w = mk({ X: X, Y: Y, pose: 'front0', speed: 0.03, look: specLook(spec) });
      w.flip = !!flip; w.autoZ = true; w.Z = zAt(X, Y); w.role = role || null; if (extra) Object.assign(w, extra);
      host.actors.push(w); return w;
    };
    // 카페 주인: 계산대 뒤
    var Bo = put(bossSpec(sg), -118, 74, false, 'boss');
    Bo.after = function (b, p, now) { var B = bodyOf(b, p, now, Bo); if (B && B.front) apronDraw(b, B, C.red2, C.red1); };
    host.boss = Bo;
    // 연출·감독: 무대·뮤지컬이면 방 안, 그 밖은 극장 문 앞
    var inRoomDir = rk === 'stage' || rk === 'musical';
    var DP = { stage: [92, 66], musical: [76, 56] }[rk] || [168, 6];
    var Dr = put(SPEC_DIR, DP[0], DP[1], inRoomDir ? true : true, 'dir');
    Dr.after = function (b, p, now) {
      var B = bodyOf(b, p, now, Dr); if (!B) return;
      var k; // 둥근 모자(베레)와 겨드랑이 대본 뭉치
      for (k = 4; k < 12; k++) B.px(k, 1, C.red2); for (k = 3; k < 12; k++) B.px(k, 2, C.red1); B.px(8, 0, C.red2);
      if (B.front) { for (k = 17; k < 21; k++) { B.px(2, k, C.white); B.px(3, k, C.cream); } B.px(2, 18, C.red2); }
    };
    host.dir = Dr; if (inRoomDir) host.crew.push(Dr);
    // 같이 시작한 동료: 초반엔 정류장, 뒤로 갈수록 방 안
    var PP = sg <= 3 ? [STOPX + 8, 101, true] : [{ studio: 76, set: 70, stage: 84, musical: 88, booth: 40, dressing: 56 }[rk], { studio: 70, set: 74, stage: 72, musical: 70, booth: 74, dressing: 70 }[rk], false];
    var Pe = put(sg % 2 ? SPEC_PEER : SPEC_PEERB, PP[0], PP[1], PP[2], 'peer');
    Pe.after = function (b, p, now) { var B = bodyOf(b, p, now, Pe); if (!B) return; var k; if (!B.front) { for (k = 14; k < 22; k++) { B.px(4, k, C.amb3); B.px(11, k, C.amb3); B.px(7, k, C.amb2); B.px(8, k, C.amb2); } } else { for (k = 13; k < 19; k++) { B.px(3, k, C.amb2); B.px(12, k, C.amb2); } } };
    host.peer = Pe; if (sg > 3) host.crew.push(Pe);
    // v30: 연습실(1~2년차 방)에는 거울 앞에서 같이 연습하는 수강생 한 명(첫 화면 카드에도 사람이 보이게)
    if (rk === 'studio') { var Tr = put(civSpec(4), 30, 40, false, null); Tr.pose = 'back0'; host.crew.push(Tr); }
    // 선배: 마당 벤치 곁, 겨울엔 목도리
    var Sn = put(SPEC_SEN, 186, 58, true, 'senior');
    Sn.after = function (b, p, now) { var B = bodyOf(b, p, now, Sn); if (!B || seasonName() !== 'winter') return; for (var k = 4; k < 12; k++) { B.px(k, 12, C.red2); B.px(k, 13, C.red1); } if (B.front) { B.px(5, 14, C.red2); B.px(5, 15, C.red2); } };
    host.senior = Sn;
    // 촬영 차량이 서 있으면 곁에 스태프
    if (rk === 'set' || clampN(st.booked, 0, 8) >= 4) { var Cm = put(SPEC_CAM, 148, 70, true, null); host.extras0 = [Cm]; }
    host.passers = [];
    [[-520, WALK_A + 2, 440, 0, 0], [440, WALK_B + 3, -520, 3, 2], [-420, WALK_B - 1, 300, 7, 6]].forEach(function (pp, j) {
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: 0.022, look: specLook(civSpec(pp[3])) });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      host.actors.push(w); host.passers.push(w);
    });
    for (var ri = 0; ri < 3; ri++) {
      var kw = mk({ X: 470 + ri * 10, Y: WALK_B - 2 + (ri % 2) * 3, pose: 'front0', speed: 0.026, look: specLook(ri === 1 ? SPEC_STU2 : ri === 2 ? SPEC_STU : SPEC_KID) });
      kw.Z = GZ; kw.from = 470 + ri * 10; kw.to = -560 + ri * 10; kw.autoZ = true; kw.wait = 6000 + ri * 180; kw.run = true;
      host.actors.push(kw); host.passers.push(kw);
    }
    host.bus = host.bus || { X: -560, Y: 110, mode: 'drive', t: 0, speed: 0.05, stopped: false };
    host.car = host.car || { X: 500, Y: 124, speed: 0.07, kind: 'taxi' };
    var BUS = { X: host.bus.X, Y: 110, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('cbus', function () { return cityBusSpr(R.green); }); } };
    var CAR = { X: host.car.X, Y: 124, Z: GZ, key: 0, vehicle: true, sprite: function () { var k = host.car.kind; return outerCache('car_' + k, function () { return k === 'taxi' ? taxiSpr(!!DEF._night) : k === 'moto' ? motoSpr() : carSpr(k === 'c1' ? R.blue : k === 'c2' ? R.dark : WHITE, !!DEF._night); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null);
    host.actors.push(BUS, CAR); host._busO = BUS; host._carO = CAR;
    dressPeople(host, dress, st);
    host._lpk = popKey(st);
  };
  function dressPeople(host, dress, st) {
    host.extras = [];
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var per = function (X, Y, flip, spec, pose) { var w = add(mk({ X: X, Y: Y, pose: pose || 'front0', speed: 0.03, look: specLook(spec) })); w.flip = flip; w.Z = zAt(X, Y); w.autoZ = true; return w; };
    var sg = stageOf(st);
    if (dress === 'audition') { // 심사석 두 명
      per(SP.event_a.X - 14, 22, false, SPEC_DIR, 'front0');
      per(SP.event_a.X + 6, 22, true, bossSpec(Math.min(sg, 7)), 'front0');
    } else if (dress === 'costume') { // 극장 앞 박수
      [[142, 18], [176, 16], [150, 30], [172, 32]].forEach(function (p, i) { per(p[0], p[1], i % 2 === 0, i % 2 ? civSpec(2 + i) : SPEC_STU2); });
      per(168, 6, true, SPEC_DIR);
    } else if (dress === 'formal') { // 영화제: 사진 기자 셋, 안내 한 명
      [[112, 52], [128, 54], [144, 52]].forEach(function (p, i) { per(p[0], p[1], false, civSpec(5 + i)); });
      per(172, 40, true, SPEC_DIR);
    } else if (dress === 'apron') { // 손님 둘
      per(-128, 91, false, civSpec(3)); per(-108, 92, true, civSpec(8));
    }
  }
  function popKey(st) { return [roomKind(st), stageOf(st), DEF._dress || '', homeKind(st), clampN(st.booked, 0, 8) >= 4 ? 1 : 0].join('|'); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 후드 끈, 단정한 옷깃, 의상 망토, 정장 넥타이, 앞치마 */
  function heroAfter(b, p, now, host, h) {
    var B = bodyOf(b, p, now, h); if (!B) return;
    var dress = DEF._dress, k;
    if (!dress) { // 후드 고리와 끈
      if (B.front) { for (k = 5; k < 11; k++) B.px(k, 13, C.slate5); B.px(6, 14, C.white); B.px(9, 14, C.white); B.px(6, 15, C.white); B.px(9, 15, C.white); for (k = 5; k < 11; k++) B.px(k, 21, C.slate3); }
      else { for (k = 5; k < 11; k++) B.px(k, 13, C.slate5); B.px(7, 14, C.slate5); B.px(8, 14, C.slate5); }
    }
    if (dress === 'audition' && B.front) { for (k = 6; k < 10; k++) B.px(k, 13, C.white); B.px(7, 14, C.white); B.px(8, 14, C.white); B.px(7, 15, C.night0); B.px(8, 15, C.night0); B.px(7, 17, C.blue1); B.px(7, 19, C.blue1); }
    if (dress === 'costume') { for (k = 14; k < 25; k++) { B.px(3, k, C.red2); B.px(12, k, C.red2); } B.px(4, 14, C.amb3); B.px(11, 14, C.amb3); for (k = 5; k < 11; k++) B.px(k, 13, C.amb2); if (B.front) { B.px(7, 16, C.amb3); B.px(8, 16, C.amb3); B.px(7, 19, C.amb3); B.px(8, 19, C.amb3); } }
    if (dress === 'formal' && B.front) { for (k = 6; k < 10; k++) B.px(k, 13, C.white); for (k = 14; k < 18; k++) { B.px(7, k, C.white); B.px(8, k, C.white); } B.px(7, 14, C.red2); B.px(8, 14, C.red2); for (k = 15; k < 20; k++) { B.px(7, k, C.red2); B.px(8, k, C.red1); } B.px(6, 14, C.slate6); B.px(9, 14, C.slate6); }
    if (dress === 'formal' && !B.front) { for (k = 5; k < 11; k++) B.px(k, 13, C.white); }
    if (dress === 'apron' && B.front) apronDraw(b, B, C.leaf2, C.leaf1);
    if (h._at === 'home_desk' && !h.target && !dress && Math.floor(now / 3200) % 3 === 0) { var yx = p.x + (h.flip ? 3 : -6), yy = p.y - 24; b.rect(yx, yy, 4, 5, C.white); b.px(yx + 1, yy + 1, C.slate3); b.px(yx + 1, yy + 3, C.slate3); }
    if (h._at === 'mirror' && !h.target && Math.floor(now / 2400) % 2 === 0 && B.front === false) { var mx = p.x + (h.flip ? -7 : 5), my = p.y - 26; b.px(mx, my, C.white); b.px(mx - 1, my + 1, C.white); b.px(mx, my + 1, C.white); b.px(mx, my + 2, C.white); }
  }
  /* ---------- 장면 속 생활 ---------- */
  var WAIT = { home_desk: 7000, mirror: 5200, phone_spot: 4600, studio_spot: 6000, set_spot: 5200, wait_spot: 4600, cafe_spot: 5000, cafe_spot2: 4200, bus_spot: 4600, theater_door: 5200, home_door: 3000, road: 3000, event_a: 6000, event_b: 4000, event_c: 5200, event_d: 5200 };
  function planOf(st) {
    return ['home_desk', 'mirror', 'home_desk', 'phone_spot', 'studio_spot', 'set_spot', 'wait_spot', 'studio_spot', 'theater_door', 'bus_spot', 'cafe_spot', 'home_door'];
  }
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq) return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'audition') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (dress === 'costume') step = h._at === 'event_c' ? 'theater_door' : 'event_c';
    else if (dress === 'formal') step = h._at === 'event_d' ? 'event_c' : 'event_d';
    else if (dress === 'apron') step = h._at === 'cafe_spot' ? 'cafe_spot2' : 'cafe_spot';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function near(a, h, d) { return a && !a.hidden && Math.abs(a.X - h.X) + Math.abs(a.Y - h.Y) < (d || 60); }
  function afterArrive(host, h, key) {
    var later = function (a, kind, ms) { if (a) setTimeout(function () { host.bubble(a, kind, 1300); }, ms || 700); };
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    if (key === 'home_desk' && Math.random() < 0.7) host.bubble(h, pick(['doc', 'dots', 'idea', 'mail']), 1400);
    if (key === 'mirror') host.bubble(h, pick(['star', 'dots', 'idea']), 1300);
    if (key === 'phone_spot') host.bubble(h, host._zz ? 'sleepy' : 'phone', 1500);
    if (key === 'studio_spot' || key === 'set_spot') host.bubble(h, pick(['page', 'idea', 'star']), 1300);
    if (key === 'wait_spot') host.bubble(h, pick(['dots', 'sweat']), 1300);
    if (key === 'cafe_spot' || key === 'cafe_spot2') { host.bubble(h, 'dots', 1200); later(host.boss, 'heart'); }
    if (key === 'bus_spot') { host.bubble(h, 'ask', 1200); if (near(host.peer, h)) later(host.peer, 'laugh'); }
    if (key === 'theater_door') { host.bubble(h, 'star', 1300); if (near(host.dir, h)) later(host.dir, 'doc'); }
    if (key === 'event_a') host.bubble(h, 'star', 1300);
    if (key === 'event_c') { host.bubble(h, 'bang', 1200); (host.extras || []).slice(0, 3).forEach(function (e, i) { later(e, 'heart', 600 + i * 300); }); }
    if (key === 'event_d') { host.bubble(h, 'star', 1200); (host.extras || []).slice(0, 3).forEach(function (e, i) { later(e, 'bang', 500 + i * 300); }); }
  }
  function goSpot(host, h, key, wait) {
    var sp = SP[key];
    h.go(sp.X, sp.Y, function () { arrive(h, key); h._until = performance.now() + wait; afterArrive(host, h, key); }, true);
  }
  function roomLife(host, now) {
    if (!host._nk || now > host._nk) {
      host._nk = now + 1800 + Math.random() * 2400;
      var ex = (host.extras || []).filter(function (e) { return !e.hidden; });
      if (ex.length && Math.random() < 0.6) { var e = ex[Math.floor(Math.random() * ex.length)]; host.bubble(e, DEF._dress === 'costume' ? 'heart' : DEF._dress === 'formal' ? 'bang' : DEF._dress === 'audition' ? 'doc' : 'dots', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pk2 = [host.boss, host.dir, host.peer, host.senior].filter(function (a) { return a && !a.hidden; });
      if (pk2.length) {
        var a = pk2[Math.floor(Math.random() * pk2.length)];
        var kinds = a === host.boss ? ['coin', 'heart', 'dots'] : a === host.dir ? ['doc', 'idea', 'ask'] : a === host.peer ? ['music', 'laugh', 'star'] : ['heart', 'laugh', 'dots'];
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
  var DOG = {
    walk0: ['.........kk..', '.k......kOOk.', 'kOk.....kOOek', '.kOkkkkkOOOOk', '..kOOoooOOkk.', '..kOooooook..', '...k.k..k.k..'],
    walk1: ['.........kk..', '..k.....kOOk.', '.kOk....kOOek', '..kOkkkkOOOOk', '..kOOoooOOkk.', '..kOooooook..', '..k...kk...k.'],
    sit: ['...kk.....', '..kOOk....', '.kOOOek...', '.kOOOOk...', '..kOooOk..', '.kOoooOk..', 'kOkOoooOk.', 'k.kOooOk..', '..kkkkkk..'],
    sleep: ['.....kk..k.', '..kkkkOOkOk', '.kOoooOOOek', 'kOooooooOk.', 'kOOooooOOk.', '.kkkkkkkkk.']
  };
  var DOGM = { k: C.night0, o: C.wood3, O: C.wood4, e: C.night0 };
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
    magpies(host);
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
    DEF._dress = id && SPEC[id] ? id : null;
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
      case 'mug': put(tumblerSpr()); break;
      case 'lamp': put(deskLampSpr()); break;
      case 'steamer': put(humidSpr(1)); break;
      case 'mat': put(yogaSpr()); break;
      case 'mirror2': put(floorMirrorSpr()); break;
      case 'stand': put(standSpr(true)); break;
      case 'speaker': put(miniSpeakerSpr()); break;
      case 'bike': put(bikeSpr()); break;
      case 'frame': put(photoFrameSpr()); break;
      case 'shelf': put(bookCase(18, 26)); break;
      case 'coat': put(coatStandSpr()); break;
      default: put(scriptPileSpr(3));
    }
    return b.toCanvas();
  };

  var MAG_AREA = [176, -10, 198, 8], DOG_AREA = [-128, 87, -100, 91];
  DEF.critters = function () {
    var walkKey = function (o) { return band(o.Y) + o.X + o.Y + 0.5; };
    return [
      { kind: 'cat', X: 4, Y: 80, Z: GZ, area: [-4, 72, 12, 88], color: 'gray', key: walkKey },
      { kind: 'cat', X: 164, Y: 196, Z: GZ, area: [158, 180, 172, 214], color: 'amber', key: walkKey },
      { kind: 'cat', X: 60, Y: HY + 62, Z: 0, area: [46, HY + 56, 70, HY + 68], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: -116, Y: 89, Z: GZ, area: DOG_AREA.slice(), color: 'amber', key: walkKey }
    ].concat([[-10, 98], [-2, 100], [6, 97]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [-20, 94, 12, 106], key: walkKey }; }))
      .concat([[156, 142], [170, 144]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [146, 138, 192, 150], key: walkKey }; }))
      .concat([[182, -4], [192, 2]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: MAG_AREA.slice(), key: walkKey }; }));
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
  DEF.dressIds = ['audition', 'costume', 'formal', 'apron'];
  DEF.roles = ['hero', 'peer', 'senior', 'boss', 'dir'];
  DEF.parts = function () {
    return {
      '원룸': homeShell('rent'), '부모님 집': homeShell('parents'), '연습실': roomShell('studio'), '촬영장': roomShell('set'), '소극장 무대': roomShell('stage'), '뮤지컬 연습실': roomShell('musical'), '녹음실': roomShell('booth'), '분장실': roomShell('dressing'),
      '골목극장': theaterSpr('summer', false), '카페 계산대': cafeBarSpr('summer'), '포스터 담': posterWallSpr(4, 'summer'), '촬영 차량': vanSpr(false), '극단 입간판': signMaskSpr(false), '언덕 계단': stairsSpr('summer'),
      '무대 단': stageSpr(false), '조명 틀': rigSpr(false), '객석': audRowSpr(3), '카메라': cameraSpr(), '촬영 조명': lightSpr('e'), '피아노': pianoSpr(), '녹음 조정석': consoleSpr(), '분장 화장대': vanityTableSpr(60), '의상 걸이': costumeRackSpr(30),
      '대본 더미': scriptPileSpr(5), '노트북': laptopSpr(scrNotice), '접이식 침대': foldBedSpr(), '작은 냉장고': smallFridgeSpr(true), '시내버스': cityBusSpr(R.green), '택시': taxiSpr(false), '배달 오토바이': motoSpr(), '정류장': busStopSpr('summer', false), '그늘막': shadeSpr('summer')
    };
  };
  root.ACTOR_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
