/* 배달음식점 사장 「첫 주문」 장면: 소방관 장면(firefighter/scene.js)의 짜임(작은 방 + 큰 방 + 바깥, 사람·생활·행사 날)에 방·바깥·사람을 배달 가게로 바꿨다.
   오른쪽 위 = 가게(state.room: 'kitchen' 내 가게 주방과 픽업 창구 | 'two' 2호점까지 보는 사장 책상 | 'brand' 두 번째 배달 브랜드를 낸 주방 | 'fran' 가맹점 주방 | 'chef' 남의 가게 주방),
   왼쪽 아래 = 사는 곳(state.home: 'one' 가게 근처 원룸 | 'fam' 가족과 사는 집, year 8 이상이고 better 면 조금 넓은 집).
   바깥 = 하람시 솔빛동 솔빛로 골목 끝. 가게 앞 오토바이 주차 칸(차도), 이웃 마루치킨(빨간 차양)·편의점·온기찜닭·든든덮밥, 가로등, 정류장(대로변 자리), 가게 옆 골목(길고양이 상자와 물그릇).
   이름은 모두 지어낸 것이다. 배달 앱은 색으로만 구분한다(달리미 = 주황, 콜마루 = 보라). 간판에는 글자 없이 색 판과 그림 기호만 그린다. 불이 솟는 장면·다친 손·벌레·이물질은 그리지 않는다.
   중심 긴장: 주문서 꽂이(state.orders 0~6), 픽업 창구 앞 헬멧 쓴 라이더(state.wait 0~3), 벽 리뷰 화면 별 칸(state.star → 0~5), 가게 앞 홍보 깃발(state.reach → 0~4), 바닥 얼룩·후드 기름때·쌓인 상자(state.clean).
   세계 단위 16 = 바닥 한 칸(화면 32×16). 가게 X 0~104, Y 0~88(벽 48). 사는 곳 X 0~88, Y 156~228(벽 40).
   보도 Y 92~108, 찻길 108~136(가게 앞 Y 109~114 은 오토바이 주차 칸), 보도 136~152. 땅 Z −8. 가게 옆 골목은 X 108~200.
   깊이: Y<92 는 0대, Y<152 는 5000대, 그 밖은 10000대에 X+Y 를 더한다.
   밤(setNight): 방 안은 불이 켜진 그대로, 바깥만 팔레트에서 한 칸씩 어둡게 하고 가로등·가게 앞·편의점 둘레는 낮 색으로 남긴다. 간판 불빛과 오토바이 전조등은 위에 그린다. */
(function (root) {
  'use strict';
  var C = PAL.C, R = PAL.R;
  var TL = { t0: C.blue0, t1: C.night2, t2: C.blue1 };
  var TEAL = { hl: C.blue2, top: TL.t2, left: TL.t1, right: TL.t0, line: C.night0 };
  var MET = { hl: C.white, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var WHITE = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };
  var PAPER = { hl: C.white, top: C.white, left: C.cream, right: C.sand3, line: C.slate3 };
  var BOX = R.sand;
  var STEEL = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
  var NAVY = { hl: C.night3, top: C.night2, left: C.night1, right: C.night0, line: '#0c0c18' };
  /* 앱 색: 달리미 주황, 콜마루 보라. 본부 초록, 남의 가게 파랑 */
  var ORG = { hl: C.amb3, top: C.amb2, left: C.amb1, right: C.amb0, line: C.wood0 };
  var VIO = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night1, line: C.night0 };
  var HQG = R.green;

  var RW = 104, RD = 88, WH = 48, GZ = -8;
  var HY = 156, HW = 88, HD = 72, HWH = 40;
  var SA = 92, RO0 = 108, RO1 = 136, SB = 152;
  var CW0 = 116, CW1 = 132, CWX = 124;
  var SR0 = 206, SR1 = 232;               // 옆길(교차로)
  var YD0 = 108, YD1 = 200;               // 가게 옆 골목 마당
  var WALK_A = 102, WALK_B = 145;
  var STOPX = -160;                        // 정류장(가게 쪽 보도). 대로변 자리면 가게 가까이 온다
  var STOPY = 92;
  var PARK = [39, 55, 71, 87];            // 가게 앞 오토바이 주차 칸(X), Y 109~114
  var APT = { X: -236, Y: 6, w: 86, d: 74 }; // 솔빛마을 아파트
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
  /* ---------- 소방관 장면에서 가져온 바깥 소품 ---------- */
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
  /* =====================================================================
     바깥 소품: 배달 오토바이(달리는 것·주차한 것), 홍보 깃발, 바깥 테이블, 웅덩이, 고양이 상자
     ===================================================================== */
  /* 달리는 배달 오토바이: 흰 스쿠터, 뒤 배달통(box 색), 헬멧 쓴 사람(helm 색). rev 면 −X 쪽으로 달린다 */
  function motoSpr(box, helm, rev, nt) {
    var P = new ISO.Painter(64), L = 14;
    var B = function (x, y, z, w, d, h, ramp, o) { P.box(rev ? L - x - w : x, y, z, w, d, h, ramp, o); };
    B(0, 2, 0, 3, 1, 3, R.dark); B(11, 2, 0, 3, 1, 3, R.dark);
    B(1, 1, 2, 12, 3, 3, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 1 ? C.slate4 : null; } });
    B(10, 1, 5, 3, 3, 4, WHITE);
    B(0, 0, 5, 6, 5, 6, box, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.white : null; } });
    if (helm) {
      B(6, 1, 5, 3, 3, 6, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 4 ? helm.top : null; } });
      B(6, 1, 11, 3, 3, 3, helm, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.night1 : null; } });
    }
    B(12, 1, 9, 1, 3, 1, R.dark, { noHL: true });
    P.dot(rev ? 0 : 13, 2, 6, nt ? C.white : C.amb3);
    return P.sprite();
  }
  /* 주차한 배달 오토바이: 사람 없이, 손잡이에 헬멧 대신 장갑 */
  function parkedMotoSpr(box, nt) {
    var P = new ISO.Painter(64);
    P.box(0, 2, 0, 3, 1, 3, R.dark); P.box(11, 2, 0, 3, 1, 3, R.dark);
    P.box(1, 1, 2, 12, 3, 3, WHITE, { paint: function (f, u, v) { return f === 'left' && v === 1 ? C.slate4 : null; } });
    P.box(10, 1, 5, 3, 3, 4, WHITE);
    P.box(4, 1, 5, 5, 3, 2, R.dark);
    P.box(0, 0, 5, 6, 5, 7, box, { paint: function (f, u, v) { if (f !== 'top' && v === 3) return C.white; if (f === 'top' && u === 2) return box.left; return null; } });
    P.box(12, 1, 9, 1, 3, 1, R.dark, { noHL: true });
    P.dot(13, 2, 6, nt ? C.amb3 : C.slate5);
    return P.sprite();
  }
  /* 홍보 깃발(세로 깃발): 물통 받침, 기둥, 글자 없는 천(무늬와 그림 기호 자리) */
  function promoFlagSpr(col, mark) {
    var P = new ISO.Painter(70);
    P.box(-1, -1, 0, 4, 4, 3, R.dark);
    P.box(0, 0, 3, 1, 1, 30, MET, { noHL: true });
    P.box(1, 0, 10, 6, 1, 22, col, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (v === 0 || v === 21) return col.left;
      if (u === 5) return col.left;
      if (v > 13 && v < 19 && u > 0 && u < 5) return (u === 1 || u === 4) && (v === 14 || v === 18) ? col.top : C.white;
      if (v > 13 && v < 19) return col.top;
      if (v === 9 || v === 10) return mark || C.white;
      if (v > 2 && v < 7 && (u + v) % 2 === 0) return C.white;
      return null;
    } });
    P.box(0, 0, 32, 7, 1, 1, MET, { noHL: true });
    return P.sprite();
  }
  /* 바깥 작은 테이블과 의자 둘(대로변 가게) */
  function streetTableSpr(se) {
    var P = new ISO.Painter(70);
    P.box(3, 3, 0, 2, 2, 8, R.dark, { noHL: true }); P.box(1, 1, 0, 6, 6, 1, R.dark);
    P.box(0, 0, 8, 8, 8, 1, se === 'winter' ? WHITE : WHITE, { paint: function (f, u, v) { return f === 'top' && (u === 0 || v === 0 || u === 7 || v === 7) ? C.slate5 : null; } });
    [[-5, 2], [10, 2]].forEach(function (p) { P.box(p[0] + 1, p[1] + 1, 0, 1, 1, 4, MET, { noHL: true }); P.box(p[0], p[1], 4, 4, 4, 1, R.red); });
    return P.sprite();
  }
  function puddleSpr(v) {
    var rows = v ? ['...kkkk....', '.kkbbbbkk..', 'kbbwbbbbbk.', '.kbbbbwbbbk', '..kkbbbbkk.', '....kkk....'] : ['..kkkk..', '.kbbwbk.', 'kbbbbbbk', '.kkbbkk.'];
    return ISO.grid(rows, { k: C.slate3, b: C.blue2, w: C.blue3 }, v ? 5 : 4, v ? 3 : 2);
  }
  /* 서 있는 큰 선풍기(여름 주방) */
  function standFanSpr(fr) {
    var P = new ISO.Painter(60);
    P.box(-1, -1, 0, 5, 5, 1, R.dark); P.box(1, 1, 1, 1, 1, 14, MET, { noHL: true });
    var g = [['..kkkkk..', '.k..w..k.', 'k.w.w.w.k', 'k..www..k', 'kwwwwwwwk', 'k..www..k', 'k.w.w.w.k', '.k..w..k.', '..kkkkk..'], ['..kkkkk..', '.kw...wk.', 'k..w.w..k', 'k...w...k', 'k.wwwww.k', 'k...w...k', 'k..w.w..k', '.kw...wk.', '..kkkkk..']][fr % 2];
    P.b.blit(ISO.grid(g, { k: C.slate2, w: C.blue3 }), P.ox - 3, P.oy - 24);
    return P.sprite();
  }
  /* 가게 옆 골목: 고양이가 올라앉는 상자와 사장이 둔 물그릇 */
  function catBoxSpr() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 10, 8, 7, BOX, { paint: function (f, u, v) { if (f === 'top' && u === 5) return C.amb2; if (f === 'left' && v === 3 && u > 2 && u < 7) return C.sand1; return null; } });
    P.box(1, 1, 7, 8, 6, 1, R.cream, { paint: function (f, u, v) { return f === 'top' && (u + v) % 3 === 0 ? C.sand3 : null; } });
    return P.sprite();
  }
  function bowlSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 4, 4, 2, MET, { paint: function (f, u, v) { return f === 'top' ? (u > 0 && u < 3 && v > 0 && v < 3 ? C.blue2 : C.slate5) : null; } }); return P.sprite(); }
  /* 분리수거함 셋(파랑·초록·노랑) */
  function binsSpr() { var P = new ISO.Painter(60); [[0, R.blue], [6, R.green], [12, R.amber]].forEach(function (b) { P.box(b[0], 0, 0, 5, 5, 9, b[1], { paint: function (f, u, v) { return f === 'left' && v === 7 && u > 0 && u < 4 ? C.white : (f === 'top' && v === 2 ? b[1].left : null); } }); }); return P.sprite(); }
  /* 물·얼음 상자(라이더용): 흰 상자, 파란 띠, 위에 물병 */
  function iceBoxSpr() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 9, 7, 7, WHITE, { paint: function (f, u, v) { return f === 'left' && (v === 3 || v === 4) && u > 0 && u < 8 ? C.blue2 : null; } });
    P.box(0, 0, 7, 9, 7, 1, R.blue);
    for (var i = 0; i < 3; i++) P.box(1 + i * 3, 2, 8, 2, 2, 5, { hl: C.white, top: C.blue3, left: C.blue3, right: C.blue2, line: C.blue1 }, { paint: function (f, u, v) { return f === 'top' ? C.white : (v === 3 ? C.blue1 : null); } });
    return P.sprite();
  }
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
  var STREET_TREES = [[-380, 96], [-300, 96], [-232, 96], [-162, 96], [-104, 96], [156, 96], [186, 96], [262, 96], [340, 96], [420, 96],
    [-340, 141], [-260, 141], [-180, 141], [-104, 141], [-30, 141], [204, 141], [284, 141], [364, 141]];
  var LAMPS = [[-340, 96], [-196, 96], [-120, 96], [-6, 96], [198, 96], [300, 96], [-300, 140], [-140, 140], [110, 140], [244, 140], [404, 140]];
  function groundAt(X, Y, x, y, se) {
    var g = GR[se] || GR.summer, win = se === 'winter', c;
    // 찻길
    if (Y >= RO0 && Y < RO1) {
      var hs = hash(x, y);
      c = asphalt(x, y);
      if (Y === RO0 || Y === RO1 - 1) c = C.slate3;
      if (Y === RO0 + 2 || Y === RO1 - 3) c = C.slate5;
      // 가게 앞 오토바이 주차 칸(흰 테두리)
      if (Y > RO0 && Y <= RO0 + 8 && X >= PARK[0] - 1 && X <= PARK[3] + 15) {
        if (Y === RO0 + 8 || ((X - (PARK[0] - 1)) % 16 === 0)) c = C.white;
        else if (Y === RO0 + 2) c = asphalt(x, y);
      }
      if ((Y === 121 || Y === 122) && ((X >> 3) & 3) < 2 && (X < CW0 - 6 || X > CW1 + 5)) c = C.amb2;
      if (X >= CW0 && X < CW1 && Y > RO0 + 3 && Y < RO1 - 4) c = (((X - CW0) >> 2) & 1) ? c : C.slate6;
      if ((X === CW0 - 4 && Y > 122 && Y < RO1 - 3) || (X === CW1 + 3 && Y > RO0 + 9 && Y < 121)) c = C.slate6; // 정지선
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
    // 뒤쪽(가게 쪽)
    if (Y < SA) {
      if (X >= SR0 && X < SR1 && Y > -120) {                   // 옆길
        c = asphalt(x, y);
        if ((X === 218 || X === 219) && ((Y >> 3) & 1)) c = C.amb2;
        if (X === SR0 || X === SR1 - 1) c = C.slate3;
        if (win && (X < SR0 + 3 || X > SR1 - 4) && hash(x, y) < 0.5) c = C.white;
        return c;
      }
      if (X >= YD0 && X < YD1 && Y > -34) {                    // 가게 옆 골목 마당(회색 블록)
        if (X === YD1 - 1 || Y === -33) return C.slate2;
        c = paver(X, Y, false);
        if (X >= 150 && X < 152 && Y > -30) c = C.slate3;       // 빗물 도랑
        if (win && smooth(X, Y, 12) > 0.6) c = ((x + y) & 1) ? C.white : C.slate6;
        return c;
      }
      if (X >= -8 && X < YD0 && Y >= -10) return paver(X, Y, true); // 가게 둘레
      if (X < -8 && Y > 20) { c = paver(X, Y, true); if (win && hash(X >> 2, Y >> 2) < 0.4) c = C.white; return c; } // 이웃 가게·아파트 앞
      if (X > SR1 && Y > 30) return paver(X, Y, false);
      return grassAt(X, Y, x, y, g);
    }
    // 앞쪽(사는 곳 쪽)
    if (X >= -8 && X <= HW + 16 && Y >= SB && Y <= HY + HD + 8) return paver(X, Y, false);
    if (X > HW + 16 && X < 200 && Y >= SB && Y < 236) return paver(X, Y, X > 136 && X < 196); // 물결시장 골목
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
    if (X > -10 && X < 112 && Y > 86 && Y < 118) best = Math.min(best, 120);  // 내 가게 앞(간판·창구 불빛)
    if (X > -74 && X < -16 && Y > 78 && Y < 104) best = Math.min(best, 130);  // 마루치킨 앞
    if (X > -128 && X < -78 && Y > 80 && Y < 106) best = Math.min(best, 110); // 편의점 앞
    if (X > STOPX - 6 && X < STOPX + 40 && Y > 86 && Y < 104) best = Math.min(best, 110); // 정류장
    if (X > 138 && X < 192 && Y > 150 && Y < 214) best = Math.min(best, 150); // 시장
    if (X > 108 && X < 140 && Y > 92 && Y < 152) best = Math.min(best, 230);  // 건널목
    if (X > 88 && X < 110 && Y > 200 && Y < 230) best = Math.min(best, 150);  // 집 문 앞
    if (X > 104 && X < 124 && Y > 0 && Y < 24) best = Math.min(best, 250);    // 가게 옆문 등
    return best;
  }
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
    // 뒤쪽 왼편: 마루치킨(빨간 차양), 편의점, 솔빛마을 아파트, 빌라들
    { id: 'maru', X: -72, Y: 30, k: -2495, o: { w: 52, d: 52, h: 38, ramp: CREAMB, fl: 22, seed: 2, store: 'L', sign: C.red2, awn: C.red2, roofC: C.slate4, ac: 1 } },
    { id: 'conv', X: -126, Y: 48, k: -2500, o: { w: 42, d: 36, h: 28, ramp: WHITE, fl: 22, seed: 3, store: 'L', sign: C.leaf1, awn: C.blue2, roofC: C.slate4, ac: 1 } },
    { id: 'apt5', X: APT.X, Y: APT.Y, k: -2510, o: { w: APT.w, d: APT.d, h: 112, ramp: CREAMB, fl: 16, seed: 5, apt: 1, tank: 1, num: 7, ent: 37, roofC: C.slate3 } },
    { id: 'villaL', X: -334, Y: 22, k: -2520, o: { w: 80, d: 58, h: 52, ramp: BRICK, fl: 18, seed: 6, roofC: C.slate3 } },
    { id: 'bldgL', X: -430, Y: 28, k: -2530, o: { w: 84, d: 52, h: 66, ramp: GREYB, fl: 22, seed: 7, store: 'L', sign: C.blue1, awn: C.amb2 } },
    // 뒤쪽 오른편: 온기찜닭(호박색 차양), 옆길 건너 든든덮밥(초록 차양)과 사무 건물
    { id: 'ongi', X: 118, Y: -86, k: -2492, o: { w: 62, d: 46, h: 40, ramp: CREAMB, fl: 22, seed: 4, store: 'L', sign: C.amb1, awn: C.amb2, roofC: C.slate3, ac: 1 } },
    { id: 'dun', X: 242, Y: 18, k: -2490, o: { w: 62, d: 64, h: 40, ramp: WALLB, fl: 22, seed: 8, store: 'L', sign: C.leaf1, awn: C.leaf2, roofC: C.slate3 } },
    { id: 'bank', X: 318, Y: 30, k: -2480, o: { w: 76, d: 54, h: 44, ramp: CREAMB, fl: 22, seed: 9, store: 'L', sign: C.blue1, awn: C.blue2 } },
    // 앞쪽: 빌라, 아파트
    { id: 'villa2', X: -330, Y: 168, k: 7990, o: { w: 96, d: 64, h: 50, ramp: WALLB, fl: 25, seed: 14, roofC: C.slate3 } },
    { id: 'apt', X: 372, Y: 166, k: 10000 + 470 + 216 - 40, o: { w: 100, d: 50, h: 96, ramp: GREYB, fl: 16, seed: 16, apt: 1, tank: 1 } },
    { id: 'apt2', X: 214, Y: 290, k: 10000 + 470 + 40, o: { w: 90, d: 46, h: 80, ramp: CREAMB, fl: 16, seed: 17, apt: 1 } }
  ];
  var YARD_TREES = [[-30, -30, 0], [66, -40, 1], [-200, -40, 1], [-300, -20, 0], [196, -40, 1], [360, -10, 0], [-150, 248, 1], [124, 250, 0], [-60, 250, 0], [-260, 252, 0], [-420, 180, 1], [-380, 260, 0], [520, 20, 1]];
  var MOUNTS = [{ id: 'mt1', x: -170, y: -34, v: 1 }, { id: 'mt2', x: 14, y: -54, v: 4 }, { id: 'mt3', x: 150, y: -22, v: 2 }];
  var STALLS = [[140, 168, 0], [140, 186, 1], [140, 204, 2], [178, 172, 3], [178, 190, 4]];
  var STALL_LOOK = [[R.red, [R.red, R.amber, R.green]], [R.blue, [R.green, R.amber, R.cream]], [R.amber, [R.red, R.blue, R.green]], [R.green, [R.amber, R.red, R.cream]], [R.red, [R.blue, R.cream, R.amber]]];
  function outside(o, st) {
    var Q = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: outer(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    MOUNTS.forEach(function (m) { Q(m.id, function (se) { return mountainSpr(se, m.v); }, (m.y - 8) + m.x / 2, (m.y - 8) - m.x / 2, -5000, null); });
    BUILD.forEach(function (b) { Q(b.id, function (se, nt) { return bldgSpr(b.o, se, nt); }, b.X, b.Y, b.k, null, b.id === 'maru' ? { tap: CRITTERS.poke('bell', 'heart') } : null); });
    YARD_TREES.forEach(function (t, i) { var behind = t[1] < SA && (t[0] < 0 || t[1] < 0) && t[0] < RW + 20; Q('treeY' + i, function (se) { return treeSpr(!!t[2], se, i); }, t[0], t[1], (behind ? -1500 : band(t[1])) + t[0] + t[1] + 3, t[2] ? [11, 4] : [7, 3]); });
    // 가로수: 봄 벚꽃, 가을 은행잎(노랑)
    STREET_TREES.forEach(function (t, i) { Q('treeS' + i, function (se) { return treeSpr(i % 3 === 0, se, i + 1, true); }, t[0] - 1, t[1] - 1, band(t[1]) + t[0] + t[1] + 3, [8, 3]); });
    LAMPS.forEach(function (l, i) { Q('lamp' + i, lampSpr, l[0], l[1] - 5, band(l[1]) + l[0] + l[1] + 1, [3, 1]); });
    // 정류장(대로변 자리면 가게 가까이)
    Q('busstop' + STOPX, busStopSpr, STOPX - 16, STOPY, 5000 + STOPX - 16 + STOPY + 2, null, { tap: CRITTERS.poke('bell', 'ask') });
    // 신호등 둘(시간 따라 바뀐다)
    var sg1 = Q('sig1', function () { return signalSpr(0, 1); }, 111, 97, 5000 + 111 + 97 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg1.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigA' + ph, function () { return signalSpr(ph, 1); }); };
    var sg2 = Q('sig2', function () { return signalSpr(0, -1); }, 138, 148, 5000 + 138 + 148 + 2, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    sg2.sprite = function (now) { var ph = Math.floor(now / 5200) % 2; return outerCache('sigB' + ph, function () { return signalSpr(ph, -1); }); };
    // 가게 옆 골목: 고양이 상자·물그릇, 분리수거함, 벤치, 자판기, 울타리
    Q('catbox', catBoxSpr, 110, 6, 110 + 6 + 7, [5, 2], { tap: CRITTERS.poke('soft', 'heart') });
    Q('bowl', bowlSpr, 120, 16, 120 + 16 + 1, null, { tap: CRITTERS.poke('soft', 'paw') });
    Q('bins', binsSpr, 140, -26, 140 - 26 + 6, [8, 2], { tap: CRITTERS.poke('pop', 'dots') });
    Q('benchY', benchSpr, 182, 34, 182 + 34 + 4, [6, 2]);
    Q('vendY', function (se, nt) { return vendSpr(nt); }, 188, 64, 188 + 64 + 4, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('hedgeY', function (se) { return fenceSpr(40, se); }, 112, -34, -34 + 112 + 1, null);
    Q('shrub1', function (se) { return shrubSpr(se, 1); }, 164, 86, 5000 + 164 + 86, [7, 2]);
    Q('shrub2', function (se) { return shrubSpr(se, 7); }, -14, 88, 5000 - 14 + 88, [7, 2]);
    // 편의점 앞 우체통, 아파트 앞 화단
    Q('post', postboxSpr, -78, 88, 5000 - 78 + 88 + 2, [3, 1], { tap: CRITTERS.poke('page', 'mail') });
    Q('bedApt', function (se) { return flowerBed(24, se); }, -232, 84, -2400, null);
    Q('bedApt2', function (se) { return flowerBed(24, se); }, -176, 84, -2399, null);
    // 물결시장 입구 아치와 노점
    Q('arch', archSpr, 142, 156, 10000 + 142 + 156 + 2, null, { tap: CRITTERS.poke('bell', 'heart') });
    STALLS.forEach(function (s, i) { var lk = STALL_LOOK[s[2]]; Q('stall' + i, function (se) { return stallSpr(lk[0], lk[1], se); }, s[0], s[1], 10000 + s[0] + s[1] + 6, [8, 3], { tap: CRITTERS.poke('coin', 'heart') }); });
    // 앞쪽
    Q('benchH', benchSpr, 112, 232, 10000 + 112 + 232 + 4, [6, 2]);
    Q('vend', function (se, nt) { return vendSpr(nt); }, 206, 166, 10000 + 206 + 170, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('carP1', function (se, nt) { return carSpr(R.blue, nt); }, -204, 172, 10000 - 1900, [10, 4]);
    Q('carP2', function (se, nt) { return carSpr(WHITE, nt); }, -182, 206, 10000 - 1890, [10, 4]);
    Q('carP3', function (se, nt) { return carSpr(R.red, nt); }, -40, 248, 10000 - 40 + 248, [10, 4]);
    // 솔빛공원 쉼터: 큰 나무, 벤치, 꽃밭
    Q('parkTree', function (se) { return treeSpr(true, se, 3, false, false); }, -70, 196, 10000 - 70 + 196 + 3, [11, 4], { tap: CRITTERS.poke('pop', 'leaf') });
    Q('benchPk', benchSpr, -48, 218, 10000 - 48 + 218 + 4, [6, 2]);
    Q('bedPk', function (se) { return flowerBed(30, se); }, -100, 160, 10000 - 100 + 160 + 1, null);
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

  /* ---------- 근무표 판: 가로 네 칸(주간·야간·비번·휴무), 이름 자석. 이번 주 칸은 노란 테두리, 비상근무면 휴무 칸에 빨간 줄 ---------- */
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
    P.box(0, 2, 14, 7, 3, 16, NAVY, { paint: function (f, u, v) { if (f === 'left' && v > 12 && u > 2 && u < 5) return C.white; if (f === 'left' && v === 10 && u === 2) return C.slate5; if (f === 'left' && v === 11 && u > 0 && u < 7) return C.amb2; if (f === 'left' && (v === 4) && u > 0 && u < 7) return C.night0; return null; } });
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

  /* ---------- 산 물건(DECO): 일터 책상·일터 바닥·사는 곳 ---------- */
  /* =====================================================================
     「첫 주문」 전용: 사는 곳(늘 있음) + 가게(내 주방 → 2호점 사장 책상 | 두 번째 브랜드 | 가맹점 | 남의 가게 주방)
     ===================================================================== */
  var ROOMS = ['kitchen', 'two', 'brand', 'fran', 'chef'];
  var KINDS = ['chicken', 'snack', 'jjim', 'bowl'];
  var SPOTS = ['street', 'alley', 'shared'];
  function roomKind(st) { var r = st && st.room; return ROOMS.indexOf(r) >= 0 ? r : 'kitchen'; }
  function homeKind(st) { return st && st.home === 'fam' ? 'fam' : 'one'; }
  function kindOf(st) { var k = st && st.kind; return KINDS.indexOf(k) >= 0 ? k : 'snack'; }
  function kind2Of(st) { return KINDS[(KINDS.indexOf(kindOf(st)) + 2) % 4]; }   // 두 번째 브랜드 업종
  function spotOf(st) { var s = st && st.spot; return SPOTS.indexOf(s) >= 0 ? s : 'alley'; }
  var YEARS = [1, 2, 3, 4, 6, 8, 10, 12, 15];
  function stageOf(st) { var s = st && st.stage; if (typeof s === 'number') return Math.max(0, Math.min(8, s)); var y = st && st.year || 1, k = 0; for (var i = 0; i < YEARS.length; i++) if (y >= YEARS[i]) k = i; return k; }
  function yearOf(st) { return st && st.year ? st.year : YEARS[stageOf(st)]; }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  function clampN(v, lo, hi) { v = v | 0; return v < lo ? lo : v > hi ? hi : v; }
  function num(st, k, d) { return st && typeof st[k] === 'number' ? st[k] : d; }
  function starN(st) { return clampN(Math.round(Math.max(0, Math.min(100, num(st, 'star', 50))) / 20), 0, 5); }
  function reachN(st) { var r = num(st, 'reach', 40); return r < 12 ? 0 : clampN(Math.round(r / 25), 1, 4); }
  function cleanLv(st) { var c = num(st, 'clean', 60); return c < 40 ? 0 : c >= 70 ? 2 : 1; }
  function ordersN(st) { return clampN(num(st, 'orders', 0), 0, 6); }
  function waitN(st) { return on(st, 'closed') ? 0 : clampN(num(st, 'wait', 0), 0, 3); }
  function appsN(st) { return roomKind(st) === 'brand' ? 2 : (num(st, 'apps', 1) >= 2 ? 2 : 1); }
  function staffN(st) { return clampN(num(st, 'staff', 0), 0, 2); }
  function sharedOn(st) { return spotOf(st) === 'shared' && roomKind(st) !== 'chef'; }
  function betterHome(st) { return yearOf(st) >= 8 && on(st, 'better'); }

  /* 업종·가게 색: 간판판과 포장 용기 뚜껑 */
  var KCOL = { chicken: R.amber, snack: R.red, jjim: R.darkwood, bowl: R.blue };
  function shopCol(st, alt) { var rk = roomKind(st); if (rk === 'fran') return HQG; if (rk === 'chef') return NAVY; return KCOL[alt ? kind2Of(st) : kindOf(st)]; }
  /* 간판 그림 기호(글자 없음). 9×7 칸 */
  var PICT = {
    chicken: ['..kkkk...', '.kYYYYk..', 'kYYyYYYk.', 'kYYYYYYk.', '.kYYYYk..', '..kkwk...', '....kwk..'],
    snack: ['.r.r.r.r.', 'rRrRrRrRr', '.r.r.r.r.', 'kwwwwwwwk', 'kwwwwwwwk', '.kwwwwwk.', '..kkkkk..'],
    jjim: ['.w..w..w.', '..w..w...', 'kkkkkkkkk', 'kBBBBBBBk', 'kBBbBBbBk', 'kBBBBBBBk', '.kkkkkkk.'],
    bowl: ['......k.k', '..www.k..', '.wwwwwk..', 'kBBBBBBBk', 'kBbBBBbBk', '.kBBBBBk.', '..kkkkk..'],
    hq: ['..kkkkk..', '.kwwgwwk.', 'kwwgggwwk', 'kwgggggwk', 'kwwwgwwwk', '.kwwgwwk.', '..kkkkk..'],
    chef: ['.w.w...k.', '.w.w..kk.', '.www..kk.', '..w...kk.', '..w....k.', '..w....k.', '..w....k.']
  };
  var PMAP = { k: C.night0, Y: C.amb3, y: C.white, w: C.white, r: C.red2, R: C.red1, B: C.slate2, b: C.slate4, g: C.leaf2 };
  function pictAt(name, u, v, u0, v0) {
    var rows = PICT[name], y = 6 - (v - v0), x = u - u0;
    if (!rows || y < 0 || y > 6 || x < 0 || x > 8) return null;
    var ch = rows[y].charAt(x); return ch && ch !== '.' ? PMAP[ch] : null;
  }
  /* 간판: 뒤 벽 위에 얹은 색 판. 브랜드 길은 판 둘. 조명(light)이 있으면 둘레에 전구 */
  function signSpr(plates, bulbs) {
    var P = new ISO.Painter(200);
    plates.forEach(function (pl) {
      var len = pl.len, col = pl.col;
      P.box(pl.x, 0, 0, len, 3, 13, col, { paint: function (f, u, v) {
        if (f !== 'left') return f === 'top' ? null : null;
        if (v === 0 || v === 12 || u === 0 || u === len - 1) return col.right;
        if (bulbs && (v === 1 || v === 11) && u % 3 === 1) return C.amb3;
        var pc = pictAt(pl.pict, u, v, 3, 3); if (pc) return pc;
        if (u > 14 && u < len - 3 && (v === 5 || v === 7)) return (u + (v >> 1)) % 3 ? C.white : col.top;   // 글자 대신 굵은 줄 두 개
        if (u > 14 && u < len - 3 && v === 9 && u % 4 !== 0) return col.hl;
        return null;
      } });
      [2, len - 4].forEach(function (x) { P.box(pl.x + x, 1, -4, 1, 1, 4, MET, { noHL: true }); });
    });
    return P.sprite();
  }

  /* ---------- 조리 기구(업종별), 뒤 벽 앞 X 0~42, Y 0~11 ---------- */
  function lineSpr(kind, fr) {
    var P = new ISO.Painter(140);
    if (kind === 'chicken') {   // 튀김기 둘 + 반죽 통
      [0, 13].forEach(function (x, i) {
        P.box(x, 0, 0, 12, 11, 12, STEEL, { paint: function (f, u, v) {
          if (f === 'top') { if (u > 1 && u < 10 && v > 1 && v < 9) return (u + v + fr + i) % 5 === 0 ? C.amb3 : (v < 4 ? C.amb1 : C.amb2); return null; }
          if (f === 'left') { if (v === 3 && u > 1 && u < 10) return C.slate2; if (v === 8 && (u === 3 || u === 8)) return C.red2; if (u === 0 || u === 11) return C.slate3; }
          return null;
        } });
        P.box(x + 3, 2, 12, 6, 1, 5, R.dark, { noHL: true }); P.box(x + 3, 2, 17, 6, 4, 1, R.dark, { noHL: true });   // 바구니 손잡이
      });
      P.box(27, 0, 0, 15, 11, 11, STEEL, { paint: function (f, u, v) { return f === 'left' && v === 6 ? C.slate3 : null; } });
      P.box(28, 2, 11, 7, 7, 5, WHITE, { paint: function (f, u, v) { return f === 'top' ? (u > 0 && u < 6 && v > 0 && v < 6 ? C.cream : null) : (v === 3 ? C.slate5 : null); } });
      P.box(36, 1, 11, 5, 8, 2, R.cream, { paint: function (f, u, v) { return f === 'top' && (u + v) % 2 ? C.sand3 : null; } });
    } else if (kind === 'snack') {   // 넓은 떡볶이 철판 + 어묵 통
      P.box(0, 0, 0, 28, 11, 10, STEEL, { paint: function (f, u, v) { if (f === 'left' && (v === 2 || v === 7) && u > 1 && u < 27) return C.slate3; if (f === 'left' && v === 4 && u % 7 === 3) return C.red2; return null; } });
      P.box(0, 0, 10, 28, 11, 2, R.dark, { paint: function (f, u, v) {
        if (f !== 'top') return null;
        if (u === 0 || v === 0 || u === 27 || v === 10) return C.slate3;
        if (u > 2 && u < 25 && v > 1 && v < 9) { var h = hash(u * 3 + fr, v * 5); return h < 0.45 ? C.red2 : h < 0.7 ? C.red1 : h < 0.78 ? C.white : C.amb0; }
        return C.slate1;
      } });
      P.box(30, 0, 0, 12, 11, 13, STEEL, { paint: function (f, u, v) { if (f === 'top') return (u > 0 && u < 11 && v > 0 && v < 10) ? ((u + v) % 4 === 0 ? C.amb2 : C.sand1) : null; if (f === 'left' && v === 9) return C.slate3; return null; } });
      for (var s = 0; s < 6; s++) P.box(32 + (s % 3) * 3, 2 + (s >> 1) % 3 * 3, 13, 1, 1, 5, R.wood, { noHL: true, paint: function (f, u, v) { return v > 2 ? C.cream : null; } });
    } else if (kind === 'jjim') {   // 큰 솥 셋
      [0, 14, 28].forEach(function (x, i) {
        P.box(x, 0, 0, 13, 11, 7, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 3 && u > 2 && u < 10 ? (fr % 2 ? C.red2 : C.amb2) : null; } });
        P.box(x + 1, 1, 7, 11, 9, 9, STEEL, { paint: function (f, u, v) { if (f !== 'top' && v === 6) return C.slate3; if (f === 'left' && (u === 0 || u === 10) && v > 3 && v < 6) return C.slate2; return null; } });
        P.box(x + 2, 2, 16, 9, 7, 1, MET, { paint: function (f, u, v) { return f === 'top' && u === 4 && v === 3 ? C.night1 : null; } });
        P.box(x + 5, 4, 17, 2, 2, 1, R.dark);
      });
    } else {   // 덮밥: 큰 밥솥 둘, 소스 병 줄, 토치
      P.box(0, 0, 0, 42, 11, 11, STEEL, { paint: function (f, u, v) { if (f === 'left' && v === 5) return C.slate3; if (f === 'left' && u % 14 === 0) return C.slate3; return null; } });
      [1, 11].forEach(function (x) {
        P.box(x, 1, 11, 9, 9, 8, WHITE, { paint: function (f, u, v) { if (f === 'left' && v === 3 && u > 2 && u < 6) return u === 3 ? C.red2 : C.night1; if (f !== 'top' && v === 6) return C.slate5; return null; } });
        P.box(x + 1, 2, 19, 7, 7, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && u === 3 && v === 3 ? C.slate4 : null; } });
      });
      [C.red2, C.amb2, C.wood1, C.leaf2, C.red1, C.amb1].forEach(function (c, i) {
        var bx = 22 + i * 3; P.box(bx, 2 + (i % 2) * 3, 11, 2, 2, 6, { hl: C.white, top: c, left: c, right: c, line: C.night0 }, { paint: function (f, u, v) { return v === 5 ? C.white : null; } });
      });
      P.box(39, 4, 11, 2, 2, 4, R.dark); P.box(39, 4, 15, 2, 2, 2, R.blue, { paint: function () { return C.blue3; } });
    }
    return P.sprite();
  }
  /* 후드: 조리 기구 위 벽에 붙은 스테인리스 덮개. 위생이 낮으면 아래 끝에 기름때 */
  function hoodSpr(len, cl) {
    var P = new ISO.Painter(PS(len, 10, 50));
    P.box(0, 0, 32, len, 10, 8, STEEL, { paint: function (f, u, v) {
      if (f === 'left') {
        if (v === 0) return cl === 0 ? C.sand0 : C.slate3;
        if (cl === 0 && (v === 1 || (v < 4 && u % 7 === 3))) return C.sand1;
        if (cl === 1 && v === 1 && (u >> 2) % 3 === 0) return C.sand1;
        if (v > 2 && v < 6 && u % 4 === 1) return C.slate3;
        if (cl === 2 && v === 6 && u % 9 === 4) return C.white;
      }
      if (f === 'top') return cl === 0 && smooth(u, v, 4) > 0.6 ? C.sand1 : null;
      return null;
    } });
    P.box(Math.floor(len / 2) - 3, 0, 40, 6, 6, 8, STEEL);
    return P.sprite();
  }
  /* 개수대: 두 칸, 수도꼭지. 위생이 낮으면 쌓인 그릇 */
  function sinkSpr(cl) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 15, 10, 12, STEEL, { paint: function (f, u, v) {
      if (f === 'top') { if (v > 1 && v < 9 && ((u > 0 && u < 7) || (u > 7 && u < 14))) return v === 2 ? C.slate2 : C.slate3; return null; }
      if (f === 'left' && (v === 8 || u === 7)) return C.slate3;
      return null;
    } });
    P.box(6, 0, 12, 2, 2, 6, MET, { noHL: true }); P.box(6, 0, 17, 2, 5, 1, MET, { noHL: true });
    if (cl === 0) for (var i = 0; i < 4; i++) P.box(2 + (i % 2) * 7, 3 + (i >> 1), 10 + i * 2, 5, 5, 2, WHITE, { paint: function (f, u, v) { return f === 'top' && u === 2 ? C.sand1 : null; } });
    else P.box(9, 3, 10, 4, 4, 3, WHITE);
    return P.sprite();
  }
  /* 2문 냉장고: 문 위 온도 표시(초록 숫자 자리), 온도표가 붙었으면 문에 종이 */
  function fridgeSpr2(chart, cl) {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 16, 11, 26, STEEL, { paint: function (f, u, v) {
      if (f === 'left') {
        if (u === 8) return C.slate3;
        if ((u === 6 || u === 10) && v > 10 && v < 18) return C.slate2;
        if (v > 21 && v < 25 && u > 2 && u < 7) return u === 3 || u === 5 ? C.mint : C.night1;
        if (chart && u > 10 && u < 15 && v > 13 && v < 21) return (v % 2 === 0 && u < 14) ? C.slate3 : C.white;
        if (cl === 2 && (u + v) % 11 === 0) return C.white;
        if (v < 2) return C.slate3;
      }
      return null;
    } });
    return P.sprite();
  }
  /* 공유주방 공용 냉장고 줄: 칸마다 다른 색 이름표 */
  function fridgeRowSpr(n) {
    var P = new ISO.Painter(130), cols = [C.red2, C.blue2, C.leaf2, C.amb2];
    for (var i = 0; i < n; i++) P.box(i * 9, 0, 0, 9, 10, 24, STEEL, { paint: function (f, u, v) {
      if (f === 'left') { if (u === 0) return C.slate3; if (u === 6 && v > 10 && v < 17) return C.slate2; if (v > 19 && v < 22 && u > 1 && u < 5) return cols[i % 4]; }
      return null;
    } });
    return P.sprite();
  }
  /* 포장 용기 뚜껑 색(업종·브랜드) */
  function lidOf(col) { return { hl: C.white, top: col.top, left: col.left, right: col.right, line: col.line }; }
  /* 포장대: 스테인리스 탁자, 위에 포장 용기 더미·봉투·실링기 */
  function packTableSpr(len, cols, knife) {
    var P = new ISO.Painter(PS(len, 12, 30));
    [[0, 0], [len - 2, 0], [0, 10], [len - 2, 10]].forEach(function (l) { P.box(l[0], l[1], 0, 2, 2, 10, MET, { noHL: true }); });
    P.box(1, 1, 3, len - 2, 10, 1, MET, { noHL: true });
    P.box(0, 0, 10, len, 12, 2, STEEL);
    P.box(2, 2, 12, 8, 8, 7, R.dark, { paint: function (f, u, v) { if (f === 'left' && v === 4 && u > 1 && u < 6) return C.mint; if (f === 'top' && v > 1 && v < 6) return C.slate3; return null; } }); // 실링기
    cols.forEach(function (c, k) {
      for (var i = 0; i < 3; i++) P.box(12 + k * 8, 2 + (k % 2), 12 + i * 2, 6, 6, 2, i === 2 ? lidOf(c) : WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.slate5 : null; } });
    });
    P.box(len - 9, 3, 12, 7, 5, 6, WHITE, { paint: function (f, u, v) { if (f === 'left' && v === 3 && u > 1 && u < 5) return cols[0].top; return null; } }); // 봉투
    P.box(len - 7, 4, 18, 3, 1, 2, WHITE, { noHL: true });
    if (knife) { P.box(len - 16, 7, 12, 5, 4, 4, R.darkwood); P.box(len - 15, 8, 16, 1, 1, 3, MET, { noHL: true }); P.box(len - 13, 8, 16, 1, 1, 4, MET, { noHL: true }); }
    return P.sprite();
  }
  /* 포장 용기 선반(왼쪽 벽, 앞면 +X): 칸 셋에 뚜껑 색이 다른 용기 더미. 비었으면 상자 몇 개뿐 */
  function packShelfSpr(len, cols, full) {
    var P = new ISO.Painter(PS(9, len, 40));
    P.box(0, 0, 0, 2, len, 28, R.slate);
    P.box(0, 0, 0, 9, 1, 28, R.slate); P.box(0, len - 1, 0, 9, 1, 28, R.slate);
    [1, 10, 19].forEach(function (z) { P.box(0, 0, z, 9, len, 1, R.slate, { paint: function (f, u, v) { return f === 'right' ? C.slate4 : null; } }); });
    if (!full) { P.box(3, 3, 2, 6, 8, 5, BOX); P.box(3, len - 10, 11, 6, 7, 4, BOX); return P.sprite(); }
    [2, 11, 20].forEach(function (z, r) {
      for (var y = 2; y < len - 6; y += 7) {
        var c = cols[((y >> 3) + r) % cols.length], h = 4 + ((y + r) % 3);
        for (var k = 0; k < h; k += 2) P.box(3, y, z + k, 6, 6, 2, k + 2 >= h ? lidOf(c) : WHITE, { paint: function (f, u, v) { return f === 'right' && v === 1 ? C.slate5 : null; } });
      }
    });
    return P.sprite();
  }
  /* 태블릿 아래 좁은 벽 선반(앞면 +X): 주문 영수증 출력기 */
  function ledgeSpr(len, printer) {
    var P = new ISO.Painter(PS(6, len, 24));
    P.box(0, 0, 0, 2, 2, 15, R.dark, { noHL: true }); P.box(0, len - 2, 0, 2, 2, 15, R.dark, { noHL: true });
    P.box(0, 0, 15, 6, len, 2, R.wood);
    if (printer) { P.box(1, 3, 17, 4, 5, 3, WHITE, { paint: function (f, u, v) { return f === 'right' && v === 1 && u > 0 && u < 4 ? C.night1 : null; } }); P.box(2, 4, 20, 1, 3, 2, PAPER, { noHL: true }); }
    return P.sprite();
  }
  /* 계산대: 나무 판, 카드 단말기·포스(화면 뒤쪽이 보임) */
  function cashSpr(len, col) {
    var P = new ISO.Painter(PS(len, 9, 30)), K = col || R.wood;
    P.box(0, 0, 0, len, 8, 12, { hl: C.white, top: C.wood3, left: K.left, right: K.right, line: C.wood0 }, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 9 || v === 10) return C.cream; if (v === 0) return C.wood1; if (u % 11 === 0) return K.right; }
      return null;
    } });
    P.box(-1, -1, 12, len + 2, 10, 1, R.wood);
    P.box(3, 1, 13, 7, 2, 1, R.dark); P.box(5, 1, 14, 2, 1, 2, R.dark, { noHL: true });
    P.box(2, 0, 16, 10, 1, 7, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 5 && u === 8 ? C.mint : null; } });
    P.box(13, 2, 13, 3, 4, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && u === 1 && v === 1 ? C.blue2 : null; } });
    return P.sprite();
  }
  /* 픽업 창구: 긴 판(앞은 +Y 거리 쪽), 위로 기둥과 윗살, 윗살에 작은 등. 판 위에 다 된 봉투 n 개(앱 색 스티커) */
  function pickupSpr(len, bags, apps, col, beam) {
    var P = new ISO.Painter(PS(len, 9, 44)), K = col || R.wood;
    P.box(0, 0, 0, len, 8, 12, { hl: C.white, top: C.slate5, left: K.left, right: K.right, line: C.night0 }, { paint: function (f, u, v) {
      if (f === 'left') { if (v === 0) return C.slate2; if (v === 8 || v === 9) return C.white; if (u % 10 === 0) return K.right; }
      return null;
    } });
    P.box(-1, -1, 12, len + 2, 10, 1, STEEL);
    [0, len - 2].forEach(function (x) { P.box(x, 5, 13, 2, 2, 20, MET); });
    var BM = beam || R.dark;
    P.box(-1, 4, 33, len + 2, 3, 5, BM, { paint: function (f, u, v) { if (f === 'left' && v === 0) return C.night1; if (f === 'left' && v > 1 && v < 4 && u % 6 === 3) return C.amb3; if (f === 'left' && v > 1 && v < 4) return BM.top; return null; } });
    var cols = [ORG, VIO];
    for (var i = 0; i < bags; i++) {
      var bx = 3 + i * 9, c = cols[apps > 1 ? i % 2 : 0];
      P.box(bx, 2, 13, 6, 5, 7, WHITE, { paint: function (f, u, v) { if (f === 'left' && v > 2 && v < 5 && u > 1 && u < 5) return c.top; return null; } });
      P.box(bx + 2, 4, 20, 2, 1, 2, WHITE, { noHL: true });
    }
    return P.sprite();
  }
  /* 홀 테이블(다지기 길): 작은 탁자와 의자 둘 */
  function hallTableSpr() {
    var P = new ISO.Painter(70);
    [[1, 1], [9, 1], [1, 9], [9, 9]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 9, R.dark, { noHL: true }); });
    P.box(0, 0, 9, 11, 11, 2, R.wood, { paint: function (f, u, v) { return f === 'top' && u > 3 && u < 7 && v > 3 && v < 7 ? C.cream : null; } });
    P.box(4, 4, 11, 3, 3, 2, R.red, { paint: function (f) { return f === 'top' ? C.red2 : null; } });
    P.box(12, 3, 0, 5, 5, 6, R.wood); P.box(-6, 3, 0, 5, 5, 6, R.wood);
    return P.sprite();
  }
  /* 공유주방 칸막이(Y 방향, 앞면 +X): 흰 판과 철 테두리, 위에 칸 번호판(색 점) */
  function partitionSpr(len, col) {
    var P = new ISO.Painter(PS(3, len, 44));
    P.box(0, 0, 0, 2, len, 30, WHITE, { paint: function (f, u, v) { if (u === 0 || u === len - 1 || v === 0 || v === 29) return C.slate3; if (f === 'right' && v === 15) return C.slate5; return null; } });
    P.box(0, 2, 30, 2, 8, 5, col, { paint: function (f, u, v) { return f === 'right' && v > 1 && v < 4 && u % 3 === 1 ? C.white : null; } });
    return P.sprite();
  }
  /* 옆 칸 가게의 조리대(공유주방): 낮은 철판과 그릇 */
  function nbStationSpr() {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 22, 9, 11, STEEL, { paint: function (f, u, v) { return f === 'left' && v === 5 ? C.slate3 : null; } });
    P.box(1, 1, 11, 12, 7, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && (u + v) % 4 === 0 ? C.amb1 : null; } });
    P.box(15, 2, 11, 5, 5, 3, WHITE, { paint: function (f) { return f === 'top' ? C.leaf2 : null; } });
    return P.sprite();
  }
  /* 두 번째 브랜드 조리대(Y 방향 섬, 앞면 +X): 위에 다른 업종 기구 */
  function brandIsleSpr(kind2) {
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 12, 20, 11, STEEL, { paint: function (f, u, v) { return f === 'right' && (v === 5 || u % 10 === 0) ? C.slate3 : null; } });
    if (kind2 === 'chicken') { P.box(1, 2, 11, 10, 8, 4, STEEL, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 9 && v > 0 && v < 7 ? C.amb2 : null; } }); P.box(1, 11, 11, 10, 7, 4, WHITE); }
    else if (kind2 === 'snack') P.box(1, 1, 11, 10, 18, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && u > 0 && u < 9 && v > 1 && v < 17 ? (hash(u, v) < 0.5 ? C.red2 : C.red1) : null; } });
    else if (kind2 === 'jjim') { [1, 10].forEach(function (y) { P.box(1, y, 11, 9, 8, 8, STEEL, { paint: function (f, u, v) { return f !== 'top' && v === 5 ? C.slate3 : null; } }); P.box(2, y + 1, 19, 7, 6, 1, MET); }); }
    else { P.box(1, 2, 11, 9, 8, 8, WHITE, { paint: function (f, u, v) { return f === 'right' && v === 3 && u === 3 ? C.red2 : null; } }); for (var i = 0; i < 4; i++) P.box(4, 12 + i * 2, 11, 2, 2, 6, [R.red, R.amber, R.darkwood, R.green][i]); }
    return P.sprite();
  }
  /* 가맹 본부 물류 상자 더미(초록 띠) */
  function hqBoxesSpr(n) {
    var P = new ISO.Painter(90);
    var put = function (x, y, z, w, d, h) { P.box(x, y, z, w, d, h, BOX, { paint: function (f, u, v) { if (f === 'top' && u === (w >> 1)) return C.leaf2; if (f === 'left' && (u === (w >> 1) || v === h - 2)) return C.leaf1; if (f === 'right' && v === h - 2) return C.leaf1; return null; } }); };
    put(0, 0, 0, 12, 10, 8); put(1, 11, 0, 11, 9, 8);
    if (n > 2) put(13, 1, 0, 10, 10, 9);
    if (n > 3) put(1, 1, 8, 10, 9, 7);
    if (n > 4) put(14, 2, 9, 8, 8, 6);
    if (n > 5) put(2, 12, 8, 9, 7, 6);
    return P.sprite();
  }
  /* 남의 가게 큰 조리 라인(X 0~78): 화구 다섯, 솥과 팬 */
  function bigLineSpr(fr) {
    var P = new ISO.Painter(220);
    P.box(0, 0, 0, 78, 11, 11, STEEL, { paint: function (f, u, v) { if (f === 'left' && (v === 4 || u % 13 === 0)) return C.slate3; if (f === 'left' && v === 7 && u % 13 === 6) return fr % 2 ? C.red2 : C.amb2; return null; } });
    for (var i = 0; i < 5; i++) {
      var x = 2 + i * 15;
      if (i % 2 === 0) P.box(x, 1, 11, 11, 9, 8, STEEL, { paint: function (f, u, v) { return f !== 'top' && v === 5 ? C.slate3 : null; } });
      else { P.box(x, 2, 11, 10, 7, 2, R.dark); P.box(x + 9, 4, 12, 5, 2, 1, R.dark, { noHL: true }); }
    }
    return P.sprite();
  }
  /* 내 칼 가방(남의 가게 주방에서): 말아 둔 천 가방, 손잡이 */
  function knifeBagSpr() {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 12, 4, 3, R.darkwood, { paint: function (f, u, v) { if (f === 'top' && u % 4 === 1) return C.wood3; if (f === 'left' && v === 1) return C.amb2; return null; } });
    P.box(4, 1, 3, 4, 2, 2, R.dark, { noHL: true });
    return P.sprite();
  }
  /* 셔터(쉬는 주): 앞쪽에 반쯤 내린 철 셔터 */
  function shutterSpr(len) {
    var P = new ISO.Painter(PS(len, 2, 60));
    P.box(0, 0, 32, len, 1, 16, STEEL, { paint: function (f, u, v) { if (f === 'left') { if (v === 0) return C.slate2; return v % 2 ? C.slate5 : C.slate4; } return null; } });
    P.box(0, -1, 46, len, 2, 2, R.dark);
    return P.sprite();
  }
  /* 장부(단골 장부·사장 장부): 펼친 공책 */
  function ledgerSpr(col) { var P = new ISO.Painter(30), K = col || R.red; P.box(0, 0, 0, 7, 5, 1, K); P.box(0, 0, 1, 7, 5, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u === 3) return C.slate3; return v % 2 === 1 && u !== 3 && u > 0 && u < 6 ? C.slate4 : null; } }); return P.sprite(); }
  /* 보건증 봉투 */
  function envSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 4, 1, PAPER, { paint: function (f, u, v) { if (f !== 'top') return null; if (u + v === 3 || u - v === 2) return C.slate4; return u === 5 && v === 0 ? C.blue2 : null; } }); return P.sprite(); }
  /* 라디오 */
  function radioSpr(fr) { var P = new ISO.Painter(40); P.box(0, 0, 0, 8, 3, 5, R.red, { paint: function (f, u, v) { if (f === 'left' && u < 4 && v > 0 && v < 4) return (u + v) % 2 ? C.slate2 : C.slate1; if (f === 'left' && u === 6 && v === 2) return C.amb3; return null; } }); P.box(6, 1, 5, 1, 1, 5, MET, { noHL: true }); if (fr) P.dot(2, 0, 8, C.night1); return P.sprite(); }
  /* 주방 매트(바닥) */
  function kMatSpr(len) { var P = new ISO.Painter(PS(len, 7, 6)); P.box(0, 0, 0, len, 6, 1, R.dark, { paint: function (f, u, v) { return f === 'top' && (u % 3 === 1 && v % 2 === 1) ? C.slate3 : null; } }); return P.sprite(); }
  /* 상패(동네 축제) */
  function plaqueSpr() { var P = new ISO.Painter(30); P.box(0, 0, 0, 6, 2, 1, R.dark); P.box(1, 1, 1, 4, 1, 6, R.darkwood, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < 3 && v > 1 && v < 5 ? C.amb2 : null; } }); return P.sprite(); }
  /* 앞치마 걸이(집): 기둥에 앞치마 */
  function apronRackSpr(col) {
    var P = new ISO.Painter(80), K = col || R.darkwood;
    P.box(0, 0, 0, 7, 7, 1, R.dark);
    P.box(3, 3, 1, 1, 1, 30, R.dark, { noHL: true });
    P.box(0, 2, 29, 7, 3, 1, R.dark, { noHL: true });
    P.box(0, 3, 10, 7, 1, 18, K, { paint: function (f, u, v) { if (f === 'left' && v === 9) return C.cream; if (f === 'left' && v > 10 && (u === 0 || u === 4)) return K.right; return null; } });
    return P.sprite();
  }
  /* 축제 부스 천막: 빨강·흰 줄무늬 지붕, 판매대 */
  function boothSpr(se) {
    var P = new ISO.Painter(120);
    [[0, 0], [24, 0], [0, 16], [24, 16]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 26, MET, { noHL: true }); });
    P.box(1, 12, 0, 23, 6, 10, R.wood, { paint: function (f, u, v) { return f === 'left' && v === 7 ? C.cream : null; } });
    P.box(2, 13, 10, 6, 4, 3, WHITE, { paint: function (f) { return f === 'top' ? C.red2 : null; } });
    P.box(10, 13, 10, 6, 4, 3, WHITE, { paint: function (f) { return f === 'top' ? C.amb2 : null; } });
    P.box(-2, -2, 26, 29, 21, 2, R.red, { paint: function (f, u, v) { if (f === 'top') return se === 'winter' ? C.white : (((u >> 2) & 1) ? C.white : null); return ((u >> 2) & 1) ? C.white : null; } });
    return P.sprite();
  }
  /* 설명회 이젤: 판 위에 그래프 칸(글자 없음) */
  function easelSpr() {
    var P = new ISO.Painter(70);
    P.box(0, 3, 0, 1, 1, 24, R.dark, { noHL: true }); P.box(10, 3, 0, 1, 1, 24, R.dark, { noHL: true });
    P.box(-1, 3, 10, 13, 1, 15, WHITE, { paint: function (f, u, v) { if (f !== 'left') return null; if (u === 0 || u === 12 || v === 0 || v === 14) return C.slate3; if (v === 12 && u > 1 && u < 11) return C.leaf2; var hh = [3, 5, 4, 7, 9][Math.floor((u - 2) / 2)]; if (u > 1 && u < 11 && u % 2 === 0 && v > 1 && v < 2 + hh) return C.leaf2; return null; } });
    return P.sprite();
  }

  /* ---------- 벽 그림: fn(u 오른쪽, v 위쪽, W, H) ---------- */
  /* 주문서 꽂이: 위 철 막대, 손에 남은 주문서 n 장(맨 끝 새 주문은 빨간 머리가 깜박), 빈 집게 */
  function railFn(n, fr) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (y < 2) return y === 0 ? C.slate5 : C.slate3;
      var k = Math.floor(u / 6), lu = u % 6, bg = (y < 15 && u < 36) ? ((u + y) % 7 === 0 ? C.slate4 : C.slate3) : null;
      if (k > 5 || lu > 4) return bg;
      if (y === 2) return lu > 0 && lu < 4 ? C.slate1 : bg;
      if (k >= n) return bg;
      var newest = k === n - 1, sway = (k + fr) % 3 === 0 ? 1 : 0;
      if (y > 2 + 11 + sway) return bg;
      if (y === 3 || y === 4) return newest && fr % 2 ? C.red2 : (k % 2 ? C.lilac : C.amb2);
      if (lu === 4 && y > 5) return C.slate5;
      if (y % 2 === 1 && lu > 0 && lu < 4 - (y % 4 === 1 ? 1 : 0)) return C.slate3;
      return C.white;
    };
  }
  /* 리뷰 화면: 위 띠, 큰 별 다섯 칸(채운 별 s 개), 아래 리뷰 줄 */
  var STAR5 = ['..a..', '.aaa.', 'aaaaa', '.aaa.', '.a.a.'];
  function reviewFn(s, fr) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
      if (y === 1) return u < 4 ? C.red2 : C.slate2;
      var gx = u - 2, gy = y - 3;
      if (gy >= 0 && gy < 5 && gx >= 0 && gx < 30) {
        var k = Math.floor(gx / 6), lx = gx % 6;
        if (lx < 5 && STAR5[gy].charAt(lx) === 'a') return k < s ? ((k === s - 1 && fr % 3 === 0 && gy === 2) ? C.white : C.amb2) : C.slate2;
        return C.night1;
      }
      if (gy > 5 && gy < 9) { var len = 5 + Math.floor(hash(gy, s) * (W - 9)); return (gy % 2 === 0 && u > 2 && u < len) ? C.slate4 : C.night1; }
      return C.night1;
    };
  }
  /* 주문 태블릿: 검은 테, 앱 색 띠, 주문 줄(바쁘면 깜박) */
  function tabletFn(col, n, fr, busy) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
      if (y === 1 || y === 2) return busy && fr % 2 ? C.white : col.top;
      var r = Math.floor((y - 4) / 2);
      if (y >= 4 && (y - 4) % 2 === 0 && r < Math.min(4, n)) return (r === 0 && fr % 2) ? col.top : (u < W - 3 ? C.slate4 : C.slate5);
      return C.white;
    };
  }
  /* 메뉴판: 사진 칸(음식 색 덩어리)과 값 자리 점선 */
  function menuFn(col) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
      if (y === 1) return col.top;
      var cw = Math.floor((W - 2) / 3), k = Math.floor((u - 1) / cw), lu = (u - 1) % cw;
      if (y > 2 && y < 7 && lu > 0 && lu < cw - 1) return [C.red2, C.amb2, C.leaf2, C.red1][(k + 1) % 4] === undefined ? C.amb2 : (hash(u, y) < 0.3 ? C.white : [C.red2, C.amb2, C.wood2][k % 3]);
      if (y === 8 && lu > 0 && lu < cw - 1 && u % 2) return C.slate3;
      return C.cream;
    };
  }
  /* 손님 손편지: 코르크판에 편지 둘 */
  function thanksFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var x = u - 1, y = H - 2 - v;
    if (x > 0 && x < 6 && y > 0 && y < 8) { if (x === 3 && y === 1) return C.red2; return y % 2 === 0 && x > 0 && x < 5 ? C.slate4 : C.white; }
    if (x > 6 && x < 12 && y > 2 && y < 9) { if (y === 4 && x > 8 && x < 11) return C.pink; return y % 2 === 1 && x < 11 ? C.slate4 : C.cream; }
    return hash(u, v) < 0.2 ? C.wood2 : C.wood3;
  }
  /* 본부 매뉴얼 판: 초록 머리, 그림 칸과 줄 */
  function manualFn(u, v, W, H) {
    var y = H - 1 - v;
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.leaf0;
    if (y < 3) return y === 1 && u > 1 && u < 5 ? C.white : C.leaf2;
    if (u < 6 && y > 3 && y < H - 2) return (y % 3 === 0) ? C.leaf2 : C.slate5;
    if (y % 2 === 0 && u > 6 && u < W - 2 - (y % 3)) return C.slate3;
    return C.white;
  }
  /* 위생등급 표지판: 둥근 색 판에 흰 별 셋 */
  function gradeFn(u, v, W, H) {
    var dx = u - (W - 1) / 2, dy = v - (H - 1) / 2, d = dx * dx + dy * dy, r = (W - 1) / 2;
    if (d > r * r + 1) return null;
    if (d > (r - 1) * (r - 1)) return C.leaf0;
    if (Math.abs(dy) < 1 && Math.abs(dx) < 3 && (u % 2 === 1)) return C.white;
    return dy > 0 ? C.leaf2 : C.leaf3;
  }
  /* 첫 주문서 액자 */
  function firstFn(u, v, W, H) { var y = H - 1 - v; if (y === 0) return C.red2; if (y % 2 === 0 && u > 0 && u < W - 1) return C.slate4; return C.white; }
  /* 두 가게 화면: 가게 그림(지붕·문) 둘과 숫자 대신 막대 */
  function twoShopScr(fr) {
    return function (u, v, W, H) {
      var y = H - 1 - v, half = Math.floor(W / 2), x = u % half, k = u < half ? 0 : 1;
      if (x === half - 1) return C.night1;
      if (y < 2) return k ? C.amb2 : C.leaf2;
      if (y < 5 && x > 0 && x < half - 2) return y === 2 ? C.red2 : (x === 2 ? C.night1 : C.cream);
      var bh = [3, 2, 4, 3][(x + k + fr) % 4];
      if (y >= 5 && (H - 1 - y) < bh && x % 2 === 1) return k ? C.amb3 : C.mint;
      return C.night2;
    };
  }
  /* 창: 대로변은 큰 유리창, 골목은 작은 창. 겨울엔 김 서린 유리 */
  function shopWinFn(se, nt, big) {
    var w = big ? glassFn(se, nt) : windowFn(se, nt, C.leaf1);
    return function (u, v, W, H) {
      var c = w(u, v, W, H);
      if (se === 'winter' && u > 1 && u < W - 2 && v > 1 && v < H - 2 && u % 10 !== 0) { var h = hash(u * 7, v * 3); if (v < H * 0.6 && h < 0.55) return h < 0.3 ? C.white : C.slate6; }
      return c;
    };
  }

  /* ---------- 가게 바닥·벽 ---------- */
  function roomFloor(rk, sp, cl) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4, h, c;
      if (X < 0 || Y < 0) return C.slate4;
      h = hash(X, Y);
      if (X >= 92 && X < 104 && Y >= 80) return (X + Y) % 4 < 2 ? C.slate2 : C.slate1;   // 문 앞 매트
      if (rk === 'chef') c = ((X + Y) % 6 === 0 || (X - Y + 60) % 6 === 0) ? C.slate3 : C.slate4;
      else if (sp === 'shared' && rk !== 'chef') { c = h < 0.06 ? C.slate3 : h > 0.95 ? C.slate6 : C.slate5; if ((X === 70 || X === 71) && Y > 30) c = C.amb2; }
      else if (sp === 'street') { if (X % 8 === 0 || Y % 8 === 0) c = C.slate5; else c = (((X >> 3) + (Y >> 3)) & 1) ? C.white : C.slate6; }
      else { if (X % 8 === 0 || Y % 8 === 0) c = C.wood1; else c = (((X >> 3) + (Y >> 3)) & 1) ? C.wood2 : C.wood3; }   // 골목: 붉은 타일
      if (rk === 'fran' && (X % 32 === 0 || Y % 32 === 0)) c = C.leaf2;
      if (rk === 'two' && X >= 50 && X < 92 && Y >= 40 && Y < 70) { var pk2 = Math.floor(Y / 4); c = (Y % 4 === 0) ? C.wood1 : (pk2 % 2 ? C.wood3 : C.wood4); }
      // 얼룩: 위생이 낮으면 크게, 보통이면 조금
      if (cl < 2) {
        var sm = smooth(X + 40, Y + 17, 9), lim = cl === 0 ? 0.68 : 0.82;
        if (sm > lim && (Y < 30 || hash(X >> 2, Y >> 2) < 0.6)) c = sm > lim + 0.08 ? C.sand0 : ((X + Y) & 1 ? C.sand1 : c);
      }
      return c;
    };
  }
  function roomWallPaint(D, side, rk, sp, cl, st) {
    var c1 = shopCol(st), c2 = shopCol(st, true);
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u, L = side === 'L';
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (v < 3) return C.slate3;
      if (v > WH - 3) return C.slate4;
      if (rk === 'chef' || (sp === 'shared' && rk !== 'chef')) {
        if (U % 16 === 0) return L ? C.slate3 : C.slate4;
        if (sp === 'shared' && rk !== 'chef' && v > 40 && v < 44) return C.amb2;
        return L ? C.slate4 : C.slate5;
      }
      // 조리 기구 뒤 스테인리스 벽(뒤 벽 X 0~48, 높이 32까지). 위생이 낮으면 기름 얼룩
      if (!L && U < 48 && v < 32) {
        if (cl < 2) { var gs = smooth(U + 7, v * 2 + 3, 7), lim = cl === 0 ? 0.6 : 0.74; if (v > 14 && gs > lim) return gs > lim + 0.1 && cl === 0 ? C.sand0 : C.sand1; if (cl === 0 && v > 20 && U % 9 === 4 && v < 20 + (U % 5) + 6) return C.sand1; }
        return U % 12 === 0 ? C.slate3 : (cl === 2 && (U + v) % 13 === 0 ? C.white : C.slate5);
      }
      // 색 띠: 가맹은 본부 초록, 브랜드는 두 색, 나머지는 업종 색
      if (v > 9 && v < 13) return rk === 'brand' ? ((Math.floor(U / 12) & 1) ? c2.top : c1.top) : (v === 11 ? c1.left : c1.top);
      if (U % 6 === 0 || v % 5 === 0) return L ? C.slate5 : C.slate6;
      return L ? C.slate6 : C.white;
    };
  }
  function roomDecals(side, rk, sp, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'L' && rk !== 'chef' && sp !== 'shared') {
      if (sp === 'street') A(66, 6, 20, 34, shopWinFn(se, nt, true));
      else A(70, 18, 12, 14, shopWinFn(se, nt, false));
    }
    if (side === 'L' && rk === 'chef') A(70, 8, 16, 30, function (u, v, W, H) { if (u === 0 || u === W - 1 || v === H - 1) return C.slate2; if (u === 8) return C.slate3; return v > H - 6 && v < H - 3 && (u === 3 || u === 12) ? C.slate1 : C.slate5; }); // 냉장 창고 문
    return D;
  }
  function roomShell(rk, sp, cl, st) {
    var P = new ISO.Painter(440);
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(rk, sp, cl), noHL: true });
    var WR = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
    P.box(-4, -4, 0, RW + 8, 4, WH, WR, { paint: roomWallPaint(roomDecals('R', rk, sp, st), 'R', rk, sp, cl, st) });
    P.box(-4, 0, 0, 4, RD + 4, WH, WR, { paint: roomWallPaint(roomDecals('L', rk, sp, st), 'L', rk, sp, cl, st) });
    return P.sprite();
  }

  /* ---------- 사는 곳 바닥·벽 ---------- */
  function homeFloor(kind, bt) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4;
      if (X < 0 || Y < 0) return C.slate4;
      if (X >= 72 && Y >= 46 && Y < 70) return (((X >> 2) + (Y >> 2)) & 1) ? C.slate5 : C.slate6;   // 현관
      if (X === 71 && Y >= 46 && Y < 70) return C.slate3;
      if (bt && X > 40 && X < 70 && Y > 4 && Y < 30) { if (X === 41 || X === 69 || Y === 5 || Y === 29) return C.leaf1; return ((X + Y) % 6 < 3) ? C.leaf3 : C.cream; }
      if (kind === 'fam') {
        if (X > 22 && X < 70 && Y > 24 && Y < 60) { if (X === 23 || X === 69 || Y === 25 || Y === 59) return C.red1; return ((X + Y) % 6 < 3) ? C.pink : C.cream; }
        var pk = Math.floor(Y / 4); if (Y % 4 === 0 || (X + pk * 13) % 24 === 0) return C.wood2; return pk % 2 ? C.wood3 : C.wood4;
      }
      if (X % 10 === 0) return C.sand2;
      if (hash(X, Y) < 0.012) return C.sand1;
      return ((X / 10 | 0) % 2) ? C.sand3 : C.cream;
    };
  }
  /* 부엌 쪽 문(가족 집) */
  function kitDoorFn(u, v, W, H) { if (u === 0 || u === W - 1 || v === H - 1) return C.wood1; if (u > 2 && u < W - 3 && v > H - 12 && v < H - 3) return (u + v) % 5 === 0 ? C.white : C.blue3; if (u === W - 3 && v === 12) return C.amb2; return C.wood3; }
  function homeDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'fam') { A(3, 14, 28, 20, windowFn(se, nt, C.pink)); A(76, 33, 7, 7, clockFn); }
      else { A(4, 16, 22, 18, windowFn(se, nt, C.blue1)); A(76, 33, 7, 7, clockFn); A(60, 18, 12, 15, calFn); }
    } else if (kind === 'fam') A(46, 0, 16, 30, kitDoorFn);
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
    P.box(-4, -4, GZ, HW + 8, HD + 8, -GZ, FLOORB, { paint: homeFloor(kind, betterHome(st)), noHL: true });
    P.box(-4, -4, 0, HW + 8, 4, HWH, WR, { paint: homeWallPaint(homeDecals('R', kind, st), 'R', kind) });
    P.box(-4, 0, 0, 4, HD + 4, HWH, WR, { paint: homeWallPaint(homeDecals('L', kind, st), 'L', kind) });
    return P.sprite();
  }
  /* ---------- 산 물건(DECO): 가게·가게 앞·사는 곳 ---------- */
  var DECO = {};
  ['plant', 'fan', 'heater', 'radio', 'clock', 'light', 'mat', 'knife'].forEach(function (k) { DECO[k] = { slot: 'work' }; });
  ['chair', 'cooler'].forEach(function (k) { DECO[k] = { slot: 'front' }; });
  ['kettle', 'lamp', 'shelf'].forEach(function (k) { DECO[k] = { slot: 'home' }; });

  /* ---------- 방마다 자리·통로(rows, cc) ---------- */
  var LY = {
    kitchen: { rows: [30, 72], cc: 94, wok: [24, 18], pack: [44, 27], pickup: [70, 70], tablet: [12, 48], fridge: [90, 18], sink: [57, 17], desk: [15, 68] },
    two: { rows: [30, 72], cc: 94, wok: [24, 18], pack: [38, 27], pickup: [70, 70], tablet: [12, 48], fridge: [90, 18], sink: [57, 17], desk: [68, 63], seat: true },
    brand: { rows: [30, 72], cc: 96, wok: [24, 18], pack: [44, 27], pickup: [70, 70], tablet: [12, 48], fridge: [90, 18], sink: [57, 17], desk: [15, 68] },
    fran: { rows: [30, 72], cc: 94, wok: [24, 18], pack: [44, 27], pickup: [70, 70], tablet: [12, 48], fridge: [90, 18], sink: [57, 17], desk: [15, 68] },
    chef: { rows: [30, 72], cc: 94, wok: [40, 18], pack: [44, 27], pickup: [70, 70], tablet: [12, 48], fridge: [10, 66], sink: [91, 17], desk: [15, 68] }
  };
  var LY_SHARED = { pickup: [56, 70], fridge: [86, 18], cc: 92 };
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 98, Y: RD - 6 }, cout: { X: 98, Y: WALK_A } };
  var SP = {
    wok: { X: 24, Y: 18, pose: 'back0', flip: false },
    pack: { X: 44, Y: 27, pose: 'front0', flip: false },
    pickup: { X: 70, Y: 70, pose: 'front0', flip: false },
    tablet: { X: 12, Y: 48, pose: 'back0', flip: true },
    fridge: { X: 90, Y: 18, pose: 'back0', flip: false },
    sink: { X: 57, Y: 17, pose: 'back0', flip: false },
    desk: { X: 15, Y: 68, pose: 'front0', flip: false },
    cat_spot: { X: 116, Y: 22, pose: 'back0', flip: false },
    front: { X: 22, Y: 98, pose: 'front0', flip: true },
    home_seat: { X: 14, Y: HY + 44, Z: 7, pose: 'sitf', flip: false },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: 60, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 98, Y: RD - 6, pose: 'back0', flip: false },
    event_a: { X: 40, Y: 62, pose: 'front0', flip: false },
    event_b: { X: 28, Y: 62, pose: 'front0', flip: true },
    event_c: { X: 146, Y: 40, pose: 'front0', flip: false },
    door: { X: 98, Y: RD - 6, pose: 'back0', flip: false }
  };
  var LAYC = null;
  function layout() { return LAYC || LY.kitchen; }
  function setSpots(st) {
    var rk = roomKind(st), L = Object.assign({}, LY[rk]);
    if (sharedOn(st)) Object.assign(L, LY_SHARED);
    LAYC = L; DEF._rk = rk;
    ['wok', 'pack', 'pickup', 'tablet', 'fridge', 'sink', 'desk'].forEach(function (k) { SP[k].X = L[k][0]; SP[k].Y = L[k][1]; });
    if (L.seat) { SP.desk.pose = 'sit'; SP.desk.flip = true; SP.desk.Z = 5; } else { SP.desk.pose = 'front0'; SP.desk.flip = false; delete SP.desk.Z; }
    if (rk === 'chef') { SP.fridge.pose = 'back0'; SP.fridge.flip = true; } else { SP.fridge.pose = 'back0'; SP.fridge.flip = false; }
    if (homeKind(st) === 'fam') { SP.home_seat.X = 12; SP.home_seat.Y = HY + 24; } else { SP.home_seat.X = 14; SP.home_seat.Y = HY + 44; }
  }
  function pk(st, id) { return st.fresh !== id; }

  /* ---------- 가게 안 물건 ---------- */
  function packCols(st) {
    var rk = roomKind(st);
    if (rk === 'fran') return [HQG];
    if (rk === 'brand') return [shopCol(st), shopCol(st, true)];
    if (rk === 'chef') return [WHITE];
    return [shopCol(st)];
  }
  function shopStuff(st, A, K) {
    var rk = roomKind(st), sh = sharedOn(st), cl = cleanLv(st), kind = kindOf(st), on2 = function (k) { return on(st, k); };
    var fr2 = function (now, ms) { return Math.floor(now / (ms || 450)) % 2; }, busy = on2('busy');
    // 간판(뒤 벽 위)
    var plates = rk === 'brand' ? [{ x: 0, len: 30, col: shopCol(st), pict: kind }, { x: 34, len: 30, col: shopCol(st, true), pict: kind2Of(st) }]
      : rk === 'fran' ? [{ x: 0, len: 64, col: HQG, pict: 'hq' }] : rk === 'chef' ? [{ x: 0, len: 70, col: NAVY, pict: 'chef' }] : [{ x: 0, len: sh ? 44 : 60, col: shopCol(st), pict: kind }];
    var lights = hasDeco(st, 'light');
    A('sign', once('sign' + rk + kind + (sh ? 1 : 0) + (lights ? 1 : 0), function () { return signSpr(plates, lights); }), sh ? 8 : 16, -3, WH, -998.5, { quiet: pk(st, 'light'), tap: CRITTERS.poke('bell', 'star') });
    // 조리 라인과 후드
    if (rk === 'chef') {
      A('line', null, 4, 0, 0, K(4, 0, 11), { quiet: true, tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = fr2(now, 380); return once('bigline' + f, function () { return bigLineSpr(f); }); } });
      A('hood', once('hood80' + cl, function () { return hoodSpr(80, cl); }), 2, 0, 0, K(2, 0, 1), { quiet: true });
    } else {
      A('line', null, 4, 0, 0, K(4, 0, 11), { quiet: true, tap: CRITTERS.poke('pop', busy ? 'sweat' : 'heart'), sprite: function (now) { var f = fr2(now, busy ? 240 : 420); return once('line' + kind + f, function () { return lineSpr(kind, f); }); } });
      A('hood', once('hood46' + cl, function () { return hoodSpr(44, cl); }), 2, 0, 0, K(2, 0, 1), { quiet: true });
    }
    // 개수대·냉장고
    var sx = rk === 'chef' ? 84 : 50;
    A('sink', once('sink' + cl, function () { return sinkSpr(cl); }), sx, 0, 0, K(sx, 0, 12), { quiet: true, tap: CRITTERS.poke('soft', cl === 0 ? 'sweat' : 'star') });
    if (sh) A('frow', once('frow3', function () { return fridgeRowSpr(3); }), 76, 0, 0, K(76, 0, 24), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
    else if (rk !== 'chef') A('fridge', once('fr2' + (on2('fridge') ? 1 : 0) + cl, function () { return fridgeSpr2(on2('fridge'), cl); }), 84, 0, 0, K(84, 0, 26), { quiet: pk(st, 'fridge'), tap: CRITTERS.poke('tap', on2('fridge') ? 'star' : 'ask') });
    // 포장 용기 선반(왼쪽 벽)과 태블릿 아래 선반
    var pc = packCols(st);
    A('pshelf', once('pshelf' + rk + kind + (on2('pack') ? 1 : 0), function () { return packShelfSpr(24, pc, on2('pack')); }), 0, 14, 0, K(0, 14, 4), { quiet: pk(st, 'pack'), tap: CRITTERS.poke('pop', on2('pack') ? 'star' : 'dots') });
    A('ledge', once('ledge' + (on2('tablet') ? 1 : 0), function () { return ledgeSpr(20, on2('tablet')); }), 0, 40, 0, K(0, 40, 6), { quiet: true, tap: CRITTERS.poke('tap', 'doc') });
    // 포장대(사장 책상이 있는 방은 짧게)
    var plen = rk === 'two' ? 22 : 32;
    A('ptable', once('ptable' + plen + rk + kind + (hasDeco(st, 'knife') ? 1 : 0), function () { return packTableSpr(plen, pc, hasDeco(st, 'knife')); }), 28, 32, 0, K(28, 32, 12), { quiet: pk(st, 'knife'), tap: CRITTERS.poke('pop', 'heart') });
    // 계산대(남의 가게면 파란 판)
    A('cash', once('cash' + (rk === 'chef' ? 1 : 0), function () { return cashSpr(22, rk === 'chef' ? R.blue : null); }), 4, 74, 0, K(4, 74, 12), { quiet: true, tap: CRITTERS.poke('coin', 'heart') });
    if (on2('health')) A('env', once('env', envSpr), 18, 77, 13, K(4, 74, 12.2), { tap: CRITTERS.poke('page', 'mail') });
    if (on2('regular')) A('regBook', once('ledgerR', function () { return ledgerSpr(R.red); }), 12, 76, 13, K(4, 74, 12.3), { tap: CRITTERS.poke('page', 'book') });
    if (on2('trophy')) A('plaque', once('plaque', plaqueSpr), 20, 79, 13, K(4, 74, 12.4), { tap: CRITTERS.poke('bell', 'star') });
    if (hasDeco(st, 'radio')) A('d_radio', null, 6, 78, 13, K(4, 74, 12.5), { quiet: pk(st, 'radio'), tap: CRITTERS.poke('tap', 'music'), sprite: function (now) { var f = fr2(now, 600); return once('radio' + f, function () { return radioSpr(f); }); } });
    // 픽업 창구: 다 된 봉투 수 = 주문서 수의 반쯤
    var bags = on(st, 'closed') ? 0 : clampN(Math.ceil(ordersN(st) / 2), 0, 3), px0 = sh ? 38 : 50, plen2 = sh ? 30 : 40;
    A('pickup', once('pick' + plen2 + bags + appsN(st) + rk + kindOf(st), function () { return pickupSpr(plen2, bags, appsN(st), null, shopCol(st)); }), px0, 76, 0, K(px0, 76, 12), { quiet: true, tap: CRITTERS.poke('bell', 'bang') });
    // 방마다 다른 것
    if (rk === 'two') {
      var dx = 56, dy = 46;
      A('odesk', once('odesk', function () { return devDesk(26, false, 2); }), dx, dy, 0, K(dx, dy, 18), { quiet: true });
      A('ochair', once('ochA', function () { return chairSpr2(1, false); }), dx + 8, dy + 13, 0, K(dx + 8, dy + 13, 7), { quiet: true });
      A('ochairB', once('ochB', function () { return chairSpr2(1, true); }), dx + 8, dy + 20, 0, K(dx + 8, dy + 20, 6), { quiet: true });
      A('omon1', null, dx + 3, dy, 14, K(dx, dy, 18.2), { quiet: true, tap: CRITTERS.poke('tap', 'idea'), sprite: function (now) { var f = Math.floor(now / 700) % 4; return once('twoScr' + f, function () { return monSpr(11, 8, twoShopScr(f)); }); } });
      A('omon2', null, dx + 15, dy, 14, K(dx, dy, 18.3), { quiet: true, sprite: function (now) { var f = (Math.floor(now / 700) + 2) % 4; return once('twoScr' + f, function () { return monSpr(11, 8, twoShopScr(f)); }); } });
      A('oledger', once('ledgerB', function () { return ledgerSpr(R.blue); }), dx + 4, dy + 6, 14, K(dx, dy, 18.4), { quiet: true, tap: CRITTERS.poke('page', 'book') });
    }
    if (rk === 'brand') A('isle', once('isle' + kind2Of(st), function () { return brandIsleSpr(kind2Of(st)); }), 76, 38, 0, K(76, 38, 20), { quiet: true, tap: CRITTERS.poke('pop', 'bang') });
    if (rk === 'fran') A('hqbox', once('hqb6', function () { return hqBoxesSpr(6); }), 70, 36, 0, K(70, 36, 18), { quiet: true, tap: CRITTERS.poke('pop', 'dots') });
    if (rk === 'chef') A('kbag', once('kbag', knifeBagSpr), 34, 36, 12, K(28, 32, 12.5), { tap: CRITTERS.poke('tap', 'star') });
    if (sh) {
      A('part', once('part' + kind, function () { return partitionSpr(32, shopCol(st)); }), 70, 30, 0, K(70, 30, 30), { quiet: true });
      A('nbst', once('nbst', nbStationSpr), 78, 34, 0, K(78, 34, 12), { quiet: true, tap: CRITTERS.poke('pop', 'dots') });
      A('nbpick', once('nbpick', function () { return pickupSpr(22, 1, 1, R.blue); }), 76, 76, 0, K(76, 76, 12), { quiet: true });
    }
    // 다지기 길: 홀 테이블 둘
    if (on2('keep') && !sh && rk !== 'brand' && rk !== 'fran' && rk !== 'two') {
      A('htab1', once('htab', hallTableSpr), 66, 48, 0, K(66, 48, 11), { quiet: true, tap: CRITTERS.poke('soft', 'heart') });
      A('htab2', once('htab', hallTableSpr), 66, 62, 0, K(66, 62, 11), { quiet: true, tap: CRITTERS.poke('soft', 'laugh') });
    }
    // 위생이 낮으면 쌓인 상자
    if (cl === 0) A('boxes', once('boxes3', function () { return boxesSpr(3); }), sh ? 56 : 66, 30, 0, K(sh ? 56 : 66, 30, 14), { quiet: true, tap: CRITTERS.poke('pop', 'sweat') });
    else if (cl === 1) A('boxes', once('boxes1', function () { return boxesSpr(1); }), sh ? 56 : 66, 30, 0, K(sh ? 56 : 66, 30, 8), { quiet: true });
    // 산 물건
    if (hasDeco(st, 'plant')) A('d_plant', once('pot1', function () { return potSpr(true); }), 30, 80, 0, K(30, 80, 6), { quiet: pk(st, 'plant'), shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
    if (hasDeco(st, 'fan')) A('d_fan', null, 48, 20, 0, K(48, 20, 14), { quiet: pk(st, 'fan'), shadow: [3, 1], tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = Math.floor(now / 110) % 2; return once('sfan' + f, function () { return standFanSpr(f); }); } });
    if (hasDeco(st, 'heater')) A('d_heater', null, 30, 64, 0, K(30, 64, 10), { quiet: pk(st, 'heater'), shadow: [5, 2], tap: CRITTERS.poke('soft', 'sweat'), sprite: function (now) { var f = Math.floor(now / 380) % 2; return once('heat' + f, function () { return heaterSpr(f); }); } });
    if (hasDeco(st, 'mat')) A('d_mat', once('kmat', function () { return kMatSpr(36); }), 6, 13, 0, K(6, 13, -6), { quiet: pk(st, 'mat'), tap: CRITTERS.poke('soft', 'star') });
  }
  /* 가게 앞(보도): 홍보 깃발, 바깥 테이블, 골목 화분, 대기 의자·얼음 상자, 줄 선 손님 자리는 사람으로 */
  var FLAGC = [R.red, ORG, R.amber, R.blue];
  function frontStuff(st, A, K) {
    var sp = spotOf(st), rk = roomKind(st), n = reachN(st);
    for (var i = 0; i < n; i++) (function (i) {
      var x = 2 + i * 10, col = rk === 'fran' ? HQG : FLAGC[i % 4];
      A('flag' + i, null, x, 104, GZ, K(x, 104, 30), { quiet: !st.fresh, shadow: [3, 1], tap: CRITTERS.poke('bell', 'heart'), sprite: function () { return outerCache('flag' + i + (rk === 'fran' ? 'h' : ''), function () { return promoFlagSpr(col, i % 2 ? C.amb3 : C.white); }); } });
    })(i);
    if (sp === 'street' && rk !== 'chef') [[-34, 96], [-14, 96]].forEach(function (p, i) { A('stab' + i, null, p[0], p[1], GZ, K(p[0], p[1], 9), { quiet: true, shadow: [6, 2], sprite: function () { return outerCache('stab', function () { return streetTableSpr(seasonName()); }); }, tap: CRITTERS.poke('soft', 'heart') }); });
    if (sp === 'alley' && rk !== 'chef') [[-30, 94, 1], [-20, 95, 0], [-10, 94, 1], [104, 94, 0]].forEach(function (p, i) { A('apot' + i, null, p[0], p[1], GZ, K(p[0], p[1], 6), { quiet: true, shadow: [4, 2], sprite: function () { return outerCache('apot' + p[2], function () { return potSpr(!!p[2]); }); }, tap: CRITTERS.poke('pop', 'leaf') }); });
    if (hasDeco(st, 'chair')) A('d_chair', null, 40, 92, GZ, K(40, 92, 10), { quiet: pk(st, 'chair'), shadow: [8, 2], sprite: function () { return outerCache('seat2', function () { return seatRowSpr(2); }); }, tap: CRITTERS.poke('soft', 'heart') });
    if (hasDeco(st, 'cooler')) A('d_cooler', null, 92, 92, GZ, K(92, 92, 10), { quiet: pk(st, 'cooler'), shadow: [5, 2], sprite: function () { return outerCache('icebox', iceBoxSpr); }, tap: CRITTERS.poke('soft', 'heart') });
    if (on(st, 'gradeMark')) A('gradeP', null, 32, 90, GZ, K(32, 90, 20), { shadow: [2, 1], tap: CRITTERS.poke('bell', 'star'), sprite: function () { return outerCache('gradeP', function () { var P = new ISO.Painter(50); P.box(0, 0, 0, 1, 1, 14, MET, { noHL: true }); P.wall('R', 1, -4, 12, 9, 9, gradeFn); return P.sprite(); }); } });
  }
  /* 픽업 창구 앞에서 기다리는 라이더(state.wait)와 주차 칸의 오토바이 */
  var RIDER_COL = [ORG, VIO, ORG];
  function riderSpecOf(i, apps) { var c = apps > 1 ? [ORG, VIO, ORG][i] : (i === 1 ? VIO : ORG); return { id: 'rid' + i + (c === ORG ? 'o' : 'v'), o: { hair: C.night1, Hair: C.night0, cloth: c.top, Cloth: c.left, pants: C.night1, Pants: C.night0 }, head: 'cap', hm: Object.assign({}, HM_CAP, { c: C.white, C: C.slate5, B: C.night1 }), col: c }; }
  function waitStuff(st, A, K) {
    var n = waitN(st), apps = appsN(st), sh = sharedOn(st), x0 = sh ? 42 : 56;
    for (var i = 0; i < n; i++) (function (i) {
      var spec = riderSpecOf(i, apps), X = x0 + i * 12, Y = 96 + (i % 2), pose = i === 0 ? 'back0' : 'front0', phone = i > 0;
      A('rider' + i, null, X, Y, GZ, K(X, Y, 0.5), { quiet: !st.fresh, flip: i === 2, shadow: [5, 2], tap: CRITTERS.poke('pop', ['sweat', 'dots', 'ask'][i]),
        bob: function (now) { return ((Math.floor(now / 260) + i * 5) % 17 === 0) ? -1 : 0; },
        sprite: function (now) { var s = unit(spec, pose); if (phone) s = phoneIn(s, Math.floor(now / 500) % 2); return DEF._night ? nightMap(s) : s; } });
      var bx = PARK[i];
      A('pbike' + i, null, bx, 109, GZ, K(bx, 109, 6), { quiet: !st.fresh, shadow: [7, 2, 0, 1], tap: CRITTERS.poke('honk', 'bang'), sprite: function () { return outerCache('pbike' + (spec.col === ORG ? 'o' : 'v'), function () { return parkedMotoSpr(spec.col, !!DEF._night); }); } });
    })(i);
  }
  /* 휴대폰을 든 손(앞모습): 가슴 앞 작은 화면 */
  function phoneIn(s, f) {
    var key = '_ph' + f; if (s[key]) return s[key];
    var d = new Uint32Array(s.d), w = s.w, put = function (x, y, c) { if (y >= 0 && y < s.h) d[y * w + x] = ISO.hex(c); };
    put(7, 17, C.night0); put(8, 17, C.night0); put(7, 18, f ? C.blue3 : C.mint); put(8, 18, C.blue3); put(7, 19, C.night0); put(8, 19, C.night0);
    return (s[key] = { w: w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut });
  }

  /* 벽걸이: 주문서 꽂이, 리뷰 화면, 태블릿, 메뉴판, 액자들 */
  function wallSet(st, o) {
    var rk = roomKind(st), sh = sharedOn(st);
    var WI = function (id, side, u, v, w, h, fn, ck, tap) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      var ob = { id: id, spr: it.spr, X: it.X, Y: it.Y, Z: it.Z, key: -990 + u * 0.01 + (side === 'L' ? 0.5 : 0), quiet: !st.fresh, tap: tap || null };
      o.push(ob); return ob;
    };
    var anim = function (id, side, u, v, w, h, mk, ck, frames, ms, tap) {
      var its = [];
      for (var f = 0; f < frames; f++) (function (f) { its.push(once('wi' + id + ck + '_' + f, function () { return ISO.wallItem(id, side, u, v, w, h, mk(f)); })); })(f);
      var ob = { id: id, spr: its[0].spr, X: its[0].X, Y: its[0].Y, Z: its[0].Z, key: -990 + u * 0.01 + (side === 'L' ? 0.5 : 0), quiet: !st.fresh, tap: tap || null, sprite: function (now) { return its[Math.floor(now / ms) % frames].spr; } };
      o.push(ob); return ob;
    };
    var n = on(st, 'closed') ? 0 : ordersN(st), busy = on(st, 'busy'), railU = rk === 'chef' ? 84 : sh ? 30 : 48;
    if (rk === 'chef') anim('rail', 'L', 40, 30, 36, 17, function (f) { return railFn(n, f); }, 'c' + n, 2, 420, CRITTERS.poke('page', n >= 5 ? 'sweat' : 'doc'));
    else anim('rail', 'R', railU, 28, 36, 17, function (f) { return railFn(n, f); }, 'r' + railU + n, 2, busy ? 260 : 420, CRITTERS.poke('page', n >= 5 ? 'sweat' : 'doc'));
    var s = starN(st);
    anim('review', 'L', 4, 32, 34, 14, function (f) { return reviewFn(s, f); }, 's' + s, 3, 500, CRITTERS.poke('bell', s >= 4 ? 'star' : s <= 1 ? 'cry' : 'dots'));
    if (on(st, 'tablet')) {
      var apps = appsN(st);
      for (var a = 0; a < apps; a++) (function (a) {
        var col = a ? VIO : ORG, nn = Math.max(0, n - a * 2);
        anim('tab' + a, 'L', 38 + a * 14, 17, 13, 15, function (f) { return tabletFn(col, nn, f, busy); }, a + '_' + nn + (busy ? 'b' : ''), 2, busy ? 200 : 600, CRITTERS.poke('bell', 'phone'));
      })(a);
    }
    if (on(st, 'menu') && rk !== 'chef') WI('menuB', 'L', 40, 34, 22, 12, menuFn(rk === 'fran' ? HQG : shopCol(st)), rk + kindOf(st), CRITTERS.poke('page', 'heart'));
    if (rk === 'brand') WI('menuB2', 'R', 66, 14, 16, 12, menuFn(shopCol(st, true)), kind2Of(st), CRITTERS.poke('page', 'heart'));
    if (rk === 'fran') WI('manual', 'R', 66, 14, 16, 13, manualFn, 'm', CRITTERS.poke('page', 'book'));
    if (on(st, 'permit')) WI('permit', 'R', 88, 30, 11, 9, framedAt(certFn), 'p', CRITTERS.poke('page', 'star'));
    if (on(st, 'edu')) WI('edu', 'R', 88, 39, 11, 8, ISO.framedFn(certFn, C.slate2, null), 'e', CRITTERS.poke('page', 'book'));
    if (on(st, 'thanks')) WI('thanks', 'R', rk === 'chef' ? 66 : 48, 14, 14, 12, thanksFn, rk, CRITTERS.poke('soft', 'heart'));
    if (on(st, 'first')) WI('firstT', 'R', 20, 41, 7, 7, ISO.framedFn(firstFn, C.wood1, null), 'f', CRITTERS.poke('page', 'star'));
    if (hasDeco(st, 'clock')) { var ck = WI('d_clock', 'L', 80, 40, 7, 7, clockFn, 'c', CRITTERS.poke('tap', 'dots')); ck.quiet = pk(st, 'clock'); }
    if (sh) WI('booth', 'R', 2, 41, 10, 6, function (u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0; return (u % 3 === 1 && v === 2) ? C.white : shopCol(st).top; }, kindOf(st), CRITTERS.poke('tap', 'star'));
  }
  /* 사는 곳 벽 */
  function homeWall(st, o, kind) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + HY, Z: it.Z, key: 10000 - 990 + u * 0.01, quiet: !st.fresh });
    };
    if (kind === 'fam') WI('famW', 'R', 56, 22, 12, 10, framedAt(familyFn), 'f');
    else WI('menuDraft', 'L', 30, 18, 12, 10, function (u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3; var y = H - 1 - v; if (y > 1 && y < 5 && u > 1 && u < 5) return C.red2; return (y % 2 === 0 && u > 5 && u < W - 2) ? C.slate4 : C.white; }, 'm');
  }
  function homeStuff(st, A, K, kind) {
    var hy = HY, bt = betterHome(st);
    if (kind === 'fam') {
      A('bed', once('bedf', function () { return bedSpr2('fam'); }), 0, hy + 2, 0, K(0, hy + 2, 28), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('fridgeH', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
      A('din', once('din', dinTable), 34, hy + 30, 0, K(34, hy + 30, 13), { quiet: true, tap: CRITTERS.poke('soft', 'heart') });
      [[30, 28], [30, 42], [48, 28], [48, 42]].forEach(function (p, i) { A('dch' + i, once('dch' + (i < 2 ? 0 : 1), function () { return dinChair(i % 2 === 0); }), p[0], hy + p[1], 0, K(p[0], hy + p[1], 5), { quiet: true }); });
      A('apronH', once('apronR', function () { return apronRackSpr(R.amber); }), 26, hy + 2, 0, K(26, hy + 2, 30), { quiet: true, tap: CRITTERS.poke('tap', 'star') });
    } else {
      A('bed', once('bedo', foldBedSpr), 0, hy + 28, 0, K(0, hy + 28, 28), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('lowT', once('lowT12', function () { return lowTableSpr(12, 10); }), 28, hy + 40, 0, K(28, hy + 40, 6), { quiet: true });
      A('hledger', once('ledgerH', function () { return ledgerSpr(R.amber); }), 31, hy + 41, 7, K(28, hy + 40, 6.5), { quiet: true, tap: CRITTERS.poke('page', 'book') });
      A('apronH', once('apronR', function () { return apronRackSpr(R.amber); }), 36, hy + 2, 0, K(36, hy + 2, 30), { quiet: true, tap: CRITTERS.poke('tap', 'star') });
      A('fridgeH', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
    }
    if (bt) {
      A('sofaH', once('sofa24', function () { return sofaSpr(24); }), 42, hy + 4, 0, K(42, hy + 4, 12), { quiet: true, tap: CRITTERS.poke('soft', 'heart') });
      A('plantH', once('pot0', function () { return potSpr(false); }), 64, hy + 4, 0, K(64, hy + 4, 6), { quiet: true });
    }
    if (hasDeco(st, 'kettle')) A('d_kettle', once('kettle', kettleSpr), 78, hy + 3, 20, K(74, hy, 13.5), { quiet: pk(st, 'kettle'), tap: CRITTERS.poke('soft', 'heart') });
    if (hasDeco(st, 'lamp')) A('d_lamp', null, kind === 'fam' ? 50 : 36, kind === 'fam' ? hy + 32 : hy + 46, kind === 'fam' ? 13 : 7, kind === 'fam' ? K(34, hy + 30, 13.6) : K(28, hy + 40, 6.6), { quiet: pk(st, 'lamp'), tap: CRITTERS.poke('tap', 'idea'), sprite: function () { return once('lampS', deskLampSpr); } });
    if (hasDeco(st, 'shelf')) A('d_shelf', once('bkc18', function () { return bookCase(18, 26); }), 50, hy, 0, K(50, hy, 26), { quiet: pk(st, 'shelf'), tap: CRITTERS.poke('page', 'book') });
  }

  /* ---------- 물건 목록 ---------- */
  function objects(st) {
    st = st || {};
    var o = [], rk = roomKind(st), hk = homeKind(st), dress = DEF._dress, se = seasonName(), nt = !!DEF._night, sp = spotOf(st), cl = cleanLv(st);
    setSpots(st); DEF._rk = rk; DEF._hk = hk;
    STOPX = sp === 'street' && rk !== 'chef' ? -90 : -160;
    var shk = sharedOn(st) ? 'shared' : sp;
    o.push({ id: 'room', spr: once('room' + rk + shk + cl + kindOf(st) + se + (nt ? 1 : 0), function () { return roomShell(rk, shk, cl, st); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + hk + (betterHome(st) ? 'b' : '') + se + (nt ? 1 : 0), function () { return homeShell(hk, st); }), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o, st);
    var A = function (id, spr, X, Y, Z, key, extra) { var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    shopStuff(st, A, K);
    frontStuff(st, A, K);
    waitStuff(st, A, K);
    homeStuff(st, A, K, hk);
    wallSet(st, o);
    homeWall(st, o, hk);
    if (on(st, 'closed')) A('shutter', once('shutter', function () { return shutterSpr(RW); }), 0, RD, 0, K(0, RD, 60), { quiet: true, tap: CRITTERS.poke('tap', 'zzz') });
    // 가게 전담 라이더(도하)의 오토바이: 가게 옆 골목에 늘 서 있다
    if (on(st, 'ownRider')) A('ownBike', null, 110, 60, GZ, K(110, 60, 8), { shadow: [7, 2, 0, 1], tap: CRITTERS.poke('honk', 'heart'), sprite: function () { return outerCache('ownBike' + kindOf(st) + rk, function () { return parkedMotoSpr(shopCol(st), !!DEF._night); }); } });
    // 계절
    if (se === 'winter') {
      A('snow1', null, 186, 74, GZ, K(186, 74, 3), { quiet: true, shadow: [4, 2], sprite: function () { return outerCache('snowp', snowPileSpr); }, tap: CRITTERS.poke('pop', 'heart') });
      A('snow2', null, 150, -14, GZ, K(150, -14, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('snow3', null, -50, 90, GZ, K(-50, 90, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('snow4', null, -40, 232, GZ, 10000 - 40 + 232 + 3, { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } });
      A('salt', null, 104, 104, GZ, K(104, 104, 6), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('salt', saltSpr); }, tap: CRITTERS.poke('pop', 'sweat') });
      A('shovel', null, 120, 20, GZ, K(120, 20, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('shov', shovelSpr); } });
    }
    if (se === 'fall') { A('leafp', null, 140, 84, GZ, K(140, 84, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); }, tap: CRITTERS.poke('pop', 'leaf', function (q, host) { if (host.puff) host.puff(q.X, q.Y); }) }); A('leafp2', null, -54, 90, GZ, K(-54, 90, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); } }); A('leafp3', null, -90, 226, GZ, 10000 - 90 + 226 + 3, { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); } }); A('broom', null, 112, 30, GZ, K(112, 30, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('broom', broomSpr); } }); }
    if (se === 'summer') {
      A('pud1', null, 20, 102, GZ, K(20, 102, -4), { quiet: true, sprite: function () { return outerCache('pud1', function () { return puddleSpr(1); }); }, tap: CRITTERS.poke('soft', 'sweat') });
      A('pud2', null, 146, 40, GZ, K(146, 40, -4), { quiet: true, sprite: function () { return outerCache('pud0', function () { return puddleSpr(0); }); } });
      A('pud3', null, 100, 140, GZ, K(100, 140, -4), { quiet: true, sprite: function () { return outerCache('pud1', function () { return puddleSpr(1); }); } });
      if (!hasDeco(st, 'fan')) A('sfan', null, 96, 30, 0, K(96, 30, 14), { quiet: true, shadow: [3, 1], tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = Math.floor(now / 110) % 2; return once('sfan' + f, function () { return standFanSpr(f); }); } });
    }
    if (se === 'spring') { A('gae1', null, 186, 82, GZ, K(186, 82, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp', function () { return shrubSpr('spring', 5); }); }, tap: CRITTERS.poke('pop', 'leaf') }); A('gae2', null, -60, 88, GZ, K(-60, 88, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp2', function () { return shrubSpr('spring', 9); }); } }); }
    if (dress) dressObjects(dress, st, A, K);
    return o;
  }

  /* ---------- 행사 날 물건 ---------- */
  function clipboardTable() { var P = new ISO.Painter(70); [[0, 0], [14, 0], [0, 6], [14, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 9, R.dark, { noHL: true }); }); P.box(0, 0, 9, 16, 8, 2, WHITE); P.box(2, 2, 11, 5, 4, 1, PAPER, { paint: function (f, u, v) { return f === 'top' && v % 2 ? C.slate3 : null; } }); P.box(10, 2, 11, 4, 5, 1, R.darkwood); P.box(11, 3, 12, 2, 3, 1, PAPER); return P.sprite(); }
  function dressObjects(dress, st, A, K) {
    if (dress === 'cap') {
      A('x_tbl', once('clipT', clipboardTable), SP.event_a.X + 8, SP.event_a.Y - 10, 0, K(SP.event_a.X + 8, SP.event_a.Y - 10, 11), { shadow: [8, 2], tap: CRITTERS.poke('page', 'doc') });
    } else if (dress === 'suit') {
      A('x_tbl', once('clipT', clipboardTable), SP.event_a.X + 8, SP.event_a.Y - 10, 0, K(SP.event_a.X + 8, SP.event_a.Y - 10, 11), { shadow: [8, 2], tap: CRITTERS.poke('page', 'doc') });
      A('x_easel', once('easel', easelSpr), SP.event_a.X + 30, SP.event_a.Y - 12, 0, K(SP.event_a.X + 30, SP.event_a.Y - 12, 20), { shadow: [6, 2], tap: CRITTERS.poke('tap', 'idea') });
    } else if (dress === 'fest') {
      A('x_booth', null, 138, 30, GZ, K(138, 30, 26), { shadow: [14, 5], tap: CRITTERS.poke('bell', 'heart'), sprite: function () { return outerCache('booth', function () { return boothSpr(seasonName()); }); } });
      A('x_booth2', null, 172, 4, GZ, K(172, 4, 26), { quiet: true, shadow: [14, 5], sprite: function () { return outerCache('booth', function () { return boothSpr(seasonName()); }); } });
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 김, 반짝임, 벚꽃잎, 밤 불빛, 축제 깃발 줄 ---------- */
  function over(b, host, now) {
    var dress = DEF._dress, i, X, Y, Z, p, st = host.state || {}, rk = roomKind(st), closed = on(st, 'closed');
    // 조리 김: 바쁜 주는 많이, 찜닭은 늘 많이
    if (!closed) {
      var nSt = (on(st, 'busy') ? 16 : 7) + (kindOf(st) === 'jjim' ? 6 : 0), x0 = rk === 'chef' ? 6 : 6, xw = rk === 'chef' ? 74 : 38;
      for (i = 0; i < nSt; i++) {
        var ph = hash(i, 13), life = 1400 + ph * 900, t = ((now + ph * 5000) % life) / life;
        X = x0 + Math.floor(hash(i, 3) * xw) + Math.round(Math.sin(now / 300 + i) * 1.5); Y = 4 + Math.floor(hash(i, 5) * 5);
        Z = 16 + Math.round(t * 16);
        p = host.screen(X, Y, Z);
        var cc = t < 0.6 ? C.white : C.slate6;
        b.px(p.x, p.y, cc); if (t < 0.4) b.px(p.x + 1, p.y, cc); if (t < 0.25) b.px(p.x, p.y - 1, C.slate6);
      }
      if (rk === 'brand') for (i = 0; i < 5; i++) { var t2 = ((now + i * 700) % 1600) / 1600; p = host.screen(80 + (i % 3) * 3, 42 + i * 3, 14 + Math.round(t2 * 14)); b.px(p.x, p.y, C.white); }
    }
    // 깨끗하면 스테인리스가 반짝
    if (cleanLv(st) === 2) {
      var SPK = [[86, 2, 22], [52, 3, 13], [40, 40, 12], [6, 4, 13], [20, 6, 36], [62, 80, 13]];
      SPK.forEach(function (s, k) { if ((Math.floor(now / 260) + k * 3) % 9 !== 0) return; var q = host.screen(s[0], s[1], s[2]); b.px(q.x, q.y, C.white); b.px(q.x - 1, q.y, C.slate6); b.px(q.x + 1, q.y, C.slate6); b.px(q.x, q.y - 1, C.slate6); b.px(q.x, q.y + 1, C.slate6); });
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
    if (seasonName() === 'fall' && !DEF._night) {   // 은행잎이 떨어진다
      for (i = 0; i < 14; i++) {
        var tr2 = STREET_TREES[5 + (i % 5)], ph3 = hash(i, 21);
        X = tr2[0] - 8 + Math.floor(hash(i, 6) * 16) + Math.round(Math.sin(now / 400 + i) * 3); Y = tr2[1] - 3 + Math.floor(hash(i, 2) * 8);
        Z = 30 - ((now / 60 + ph3 * 500) % 30);
        p = host.screen(X, Y, GZ + Math.round(Z)); b.px(p.x, p.y, i % 2 ? C.amb2 : C.amb3);
      }
    }
    if (dress === 'fest') flagLine(b, host, [128, 26, 196, 2], GZ + 30, now);
    if (DEF._night) {
      LAMPS.forEach(function (l) { var q2 = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q2.x, q2.y, C.amb3); b.px(q2.x - 1, q2.y + 1, C.amb3); b.px(q2.x + 1, q2.y + 1, C.white); });
      // 간판 불빛: 판 아래 끝을 따라 빛 점
      if (!closed) { var sl = rk === 'brand' ? 64 : rk === 'chef' ? 70 : sharedOn(st) ? 44 : 60, sx0 = sharedOn(st) ? 8 : 16; for (i = 0; i < sl; i += 4) { var q3 = host.screen(sx0 + i, -1, WH - 1); b.px(q3.x, q3.y, (Math.floor(now / 500) + (i >> 2)) % 5 ? C.amb3 : C.white); } }
      var w2 = host.screen(HW / 2 - 18, HY + 2, 20); b.rect(w2.x, w2.y, 3, 2, C.amb3);
      var gl = host.screen(112, 2, 26); b.px(gl.x, gl.y, C.amb3); b.px(gl.x + 1, gl.y, C.white);   // 옆문 등
      var ph4 = Math.floor(now / 5200) % 2, sgp = host.screen(111, 97, GZ + 19); b.px(sgp.x + 1, sgp.y, ph4 ? C.mint : C.red2);
    }
  }
  /* 접이식 침대(원룸): 낮은 철 다리, 얇은 매트 */
  function foldBedSpr() {
    var P = new ISO.Painter(100);
    [[0, 0], [17, 0], [0, 31], [17, 31], [0, 15], [17, 15]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 4, MET, { noHL: true }); });
    P.box(0, 0, 4, 18, 32, 1, MET, { noHL: true });
    P.box(0, 0, 5, 18, 32, 3, PAPER, { paint: function (f, u, v) { return f === 'top' && v === 15 ? C.sand3 : null; } });
    P.box(0, 12, 8, 18, 18, 2, R.amber, { paint: function (f, u, v) { return f === 'top' && (u + v) % 7 < 2 ? C.amb3 : null; } });
    P.box(3, 2, 8, 12, 6, 3, WHITE);
    return P.sprite();
  }

  /* ---------- 사람 ---------- */
  var HFC = ['................', '.....kkkkkk.....', '....kcccccck....', '...kcccccccck...', '..kccccyycccCk..', '.kcccCccccccCCk.', '.kBBBBBBBBBBBBk.', '.khHssssssssHhk.', '.khHsessssesHhk.', '.khHsessssesHhk.', '.khHrssmmssrHhk.', '.kHhkSssssSkhHk.', '..kk.kkkkkk.kk..'];
  var HBC = ['................', '.....kkkkkk.....', '....kcccccck....', '...kcccccccck...', '..kccccccccCCk..', '.kcccCccccccCCk.', '.kcccccccccCCCk.', '.kBBBBBBBBBBBBk.', '.kHhhhhhhhhhHHk.', '.kHHhhhhhhhHHHk.', '.kHHHhhhhhHHHHk.', '..kHHHSssHHHk...', '...kkkkkkkkkk...'];
  var HM_CAP = { k: C.night0, c: C.night2, C: C.night1, B: C.night0, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.amb2 };
  /* 위생모: 흰 모자, 테두리 연회색 */
  var HM_HYG = { k: C.slate3, c: C.white, C: C.slate6, B: C.slate5, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.white };
  /* 라이더 헬멧: 흰 바탕, 검은 가리개 */
  var HM_HELM = { k: C.night0, c: C.white, C: C.slate5, B: C.night1, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.slate6 };
  var HEADS = { cap: [HFC, HBC], hair: [HF, HB] };
  var UC = {};
  function unit(spec, pose) {
    var key = spec.id + pose; if (UC[key]) return UC[key];
    var rows = HEADS[spec.head || 'hair'], back = pose.indexOf('back') === 0 || pose === 'write', s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(spec.o, 'back0'), rows[1], spec.hm));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(spec.o, 'sit'), rows[0], spec.hm);
    else s = withHead(PEOPLE.adult(spec.o, pose), back ? rows[1] : rows[0], spec.hm);
    if (spec.glasses && !back) s = glasses(s);
    if (spec.small && pose !== 'sit' && pose !== 'sitf') s = shorten(s, spec.small);
    return (UC[key] = s);
  }
  function specLook(spec) { return nightLook(function (p) { return unit(spec, p); }); }
  function hairMap(h, H) { return Object.assign({}, HMAP, { h: h, H: H }); }
  /* 주인공: 밝은 셔츠에 앞치마(앞치마는 heroAfter 에서 덧그린다) */
  var HERO_O = { hair: C.night1, Hair: C.night0, cloth: C.slate6, Cloth: C.slate5, pants: C.night1, Pants: C.night0 };
  var SPEC = {
    apron: { id: 'hApron', o: HERO_O, head: 'hair', hm: hairMap(C.night1, C.night0) },
    cap: { id: 'hCap', o: Object.assign({}, HERO_O, { cloth: C.white, Cloth: C.slate6 }), head: 'cap', hm: HM_HYG },
    suit: { id: 'hSuit', o: { hair: C.night1, Hair: C.night0, cloth: C.white, Cloth: C.slate6, pants: C.night2, Pants: C.night1 }, head: 'hair', hm: hairMap(C.night1, C.night0) },
    fest: { id: 'hFest', o: Object.assign({}, HERO_O, { cloth: C.white, Cloth: C.slate5 }), head: 'hair', hm: hairMap(C.night1, C.night0) }
  };
  function outfitFor() { var d = DEF._dress; return d && SPEC[d] ? d : 'apron'; }
  function heroSpr(of, pose) { return unit(SPEC[of], pose); }
  /* 진 사장(마루치킨, 50대): 짧은 회색 머리, 빨간 앞치마. 10년 뒤에는 평상복으로 놀러 온다 */
  function mgrSpec(sg) {
    if (sg >= 6) return { id: 'jinC', o: { hair: C.slate4, Hair: C.slate3, cloth: C.leaf2, Cloth: C.leaf1, pants: C.wood1, Pants: C.wood0 }, head: 'hair', hm: hairMap(C.slate4, C.slate3), glasses: true };
    return { id: 'jin', o: { hair: C.slate3, Hair: C.slate2, cloth: C.white, Cloth: C.slate5, pants: C.night1, Pants: C.night0 }, head: 'hair', hm: hairMap(C.slate3, C.slate2), glasses: true };
  }
  /* 새봄: 1~4년 대학생 아르바이트(호박색 앞치마), 6년 정직원(남색), 8년부터 점장(진한 빨강) */
  var SPEC_MATE = { id: 'mate', o: { hair: C.wood1, Hair: C.wood0, cloth: C.slate6, Cloth: C.slate5, pants: C.blue1, Pants: C.blue0 }, head: 'hair', hm: hairMap(C.wood1, C.wood0) };
  var SPEC_MATEC = { id: 'mateC', o: { hair: C.wood1, Hair: C.wood0, cloth: C.pink, Cloth: C.red1, pants: C.blue1, Pants: C.blue0 }, head: 'hair', hm: hairMap(C.wood1, C.wood0), small: 1 };
  /* 702호 어르신: 흰머리, 갈색 조끼, 장바구니 */
  var SPEC_ELDER = { id: 'elder', o: { hair: C.slate5, Hair: C.slate4, cloth: C.wood2, Cloth: C.wood1, pants: C.slate2, Pants: C.slate1 }, head: 'hair', hm: hairMap(C.slate5, C.slate4), small: 2 };
  /* 도하: 배달 라이더(주황 상자·헬멧). 6년부터 남색 지사 조끼, 가게 전담이면 가게 색 조끼 */
  function dohaSpec(sg, own, st) {
    var c = own ? shopCol(st) : sg >= 4 ? NAVY : ORG;
    return { id: 'doha' + (own ? 'own' + roomKind(st) + kindOf(st) : sg >= 4 ? 'n' : 'o'), o: { hair: C.night1, Hair: C.night0, cloth: c.top, Cloth: c.left, pants: C.night1, Pants: C.night0 }, head: 'cap', hm: HM_HELM };
  }
  var SPEC_CREW = { id: 'crew', o: { hair: C.night2, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.night1, Pants: C.night0 }, head: 'cap', hm: HM_HYG };
  var SPEC_CREW2 = { id: 'crew2', o: { hair: C.wood2, Hair: C.wood1, cloth: C.white, Cloth: C.slate5, pants: C.slate2, Pants: C.slate1 }, head: 'cap', hm: HM_HYG };
  var SPEC_NB = { id: 'nb', o: { hair: C.night2, Hair: C.night0, cloth: C.blue2, Cloth: C.blue1, pants: C.night1, Pants: C.night0 }, head: 'cap', hm: Object.assign({}, HM_HYG, { c: C.blue3, C: C.blue2 }) };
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
  /* 앞치마·조끼·장바구니 덧그리기. w = 걷는 사람, kind = 'apron' | 'vest' | 'bag' | 'mask' | 'tie' */
  function overlay(b, p, now, w, kind, c1, c2) {
    var s = w.sprite(now); if (!s) return;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!w.flip, pose = w.target ? (w.dir || 'front') : w.pose;
    var front = pose.indexOf('front') === 0 || pose === 'sitf', sit = !w.target && (w.pose === 'sit' || w.pose === 'sitf');
    var nt = DEF._night && regionOf(w.X, w.Y) === 'out', sm = (w._small | 0);
    var px = function (c, r, col) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + r, nt ? (NM[col] || col) : col); };
    var k, r;
    if (kind === 'apron') {
      if (front) {
        px(6, 13, c2); px(9, 13, c2);
        for (r = 14; r < (sit ? 19 : 23); r++) for (k = (r < 16 ? 6 : 5); k < (r < 16 ? 10 : 11); k++) px(k, r, (k === 5 || k === 10 || r === 22) ? c2 : c1);
        if (!sit) px(7, 18, c2);
      } else if (pose.indexOf('back') === 0 || pose === 'sit') { for (k = 5; k < 11; k++) px(k, 18, c2); px(7, 19, c1); px(8, 19, c1); px(7, 17, c1); }
    } else if (kind === 'vest') {
      if (!front && pose.indexOf('back') !== 0) return;
      for (r = 13; r < 20; r++) for (k = 4; k < 12; k++) { if (front && k > 6 && k < 9 && r < 15) continue; px(k, r, r === 17 ? C.white : (k === 4 || k === 11 ? c2 : c1)); }
    } else if (kind === 'bag') {
      if (sit) return;
      for (r = 18; r < 22; r++) for (k = 12; k < 15; k++) px(k, r, r === 18 ? c2 : c1);
      px(12, 17, c2); px(14, 17, c2); px(13, 16, c2);
    } else if (kind === 'mask') {
      if (!front) return;
      for (k = 4; k < 12; k++) { px(k, 10, C.white); px(k, 11, k === 4 || k === 11 ? C.slate5 : C.slate6); }
    } else if (kind === 'tie') {
      if (!front) return;
      for (r = 14; r < (sit ? 18 : 20); r++) px(7, r, r === 14 ? c2 : c1); px(8, 14, c2); px(8, 15, c1);
    }
  }
  function apronCol(st) { var rk = roomKind(st); return rk === 'fran' ? [C.leaf2, C.leaf0] : rk === 'chef' ? [C.white, C.slate4] : [C.wood2, C.wood0]; }
  function mateApron(sg) { return sg >= 5 ? [C.red1, C.red0] : sg >= 4 ? [C.night2, C.night0] : [C.amb2, C.amb0]; }

  DEF.populate = function (host, o) {
    o = o || {};
    host._popO = o;
    var st = host.state || {}, rk = roomKind(st), dress = DEF._dress, sg = stageOf(st), sh = sharedOn(st), stf = staffN(st), closed = on(st, 'closed');
    setSpots(st); DEF._rk = rk;
    var keep = host.hero && host.actors && host.actors.indexOf(host.hero) >= 0 ? host.hero : null;
    host.actors = []; host.crew = [];
    var H = keep;
    if (!H) {
      var s0 = SP[o.at] || SP.wok;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.034, look: function (p) { var s = heroSpr(outfitFor(), p); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; } });
      H._speed0 = 0.034; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : (rk === 'two' ? 'desk' : 'wok'));
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    var crewAt = function (spec, X, Y, flip, pose, ap) { var c = mk({ X: X, Y: Y, pose: pose || 'front0', speed: 0.03, look: specLook(spec) }); c.flip = flip; c.Z = 0; c._small = spec.small | 0; if (ap) c.after = function (b, p, now) { overlay(b, p, now, c, 'apron', ap[0], ap[1]); }; host.actors.push(c); host.crew.push(c); return c; };
    // 주방 사람들
    if (rk === 'chef') { crewAt(SPEC_CREW, 62, 18, false, 'back0', [C.white, C.slate4]); crewAt(SPEC_CREW2, 20, 18, true, 'back0', [C.white, C.slate4]); }
    if (sh) crewAt(SPEC_NB, 88, 28, true, 'front0');
    if (rk === 'brand' && stf < 1) crewAt(SPEC_CREW2, 90, 46, true, 'back0', [C.wood2, C.wood0]);
    if (stf >= 2 && !closed) crewAt(SPEC_CREW2, sh ? 30 : 86, sh ? 46 : 66, true, 'front0', apronCol(st));
    // 다지기 길: 홀 손님, 포장 줄 손님
    if (on(st, 'keep') && !closed) {
      if (!sh && rk !== 'brand' && rk !== 'fran' && rk !== 'two') { seated(host, frontSit(civSpec(2)), 70, 52, 0, null, false, 'sitf', 5); seated(host, backSit(civSpec(5)), 72, 70, 1, null, true, 'sit', 5); }
      crewAt(civSpec(3), 12, 86, false, 'back0'); crewAt(civSpec(6, 2), 22, 88, true, 'back0');
    }
    // 진 사장: 마루치킨 앞(빨간 앞치마). 10년부터는 평상복으로 가게 앞에 놀러 온다
    var mpos = sg >= 6 ? [26, 97, true] : [-44, 94, false];
    var M = mk({ X: mpos[0], Y: mpos[1], pose: 'front0', speed: 0.028, look: specLook(mgrSpec(sg)) }); M.flip = mpos[2]; M.autoZ = true; M.Z = zAt(mpos[0], mpos[1]); M.role = 'manager';
    if (sg < 6) M.after = function (b, p, now) { overlay(b, p, now, M, 'apron', C.red2, C.red0); };
    host.actors.push(M); host.manager = M;
    // 새봄: 직원이 있으면 주방, 없으면 정류장에서 학교 가는 길
    var T;
    if (stf >= 1 && !closed) {
      var tp = rk === 'two' ? [24, 18, false, 'back0'] : rk === 'chef' ? [44, 30, false, 'front0'] : sh ? [40, 18, false, 'back0'] : [12, 17, false, 'back0'];
      T = mk({ X: tp[0], Y: tp[1], pose: tp[3], speed: 0.03, look: specLook(SPEC_MATE) }); T.flip = tp[2]; T.Z = 0;
      var ma = mateApron(sg);
      T.after = function (b, p, now) { overlay(b, p, now, T, 'apron', ma[0], ma[1]); };
      host.crew.push(T);
    } else { T = mk({ X: STOPX - 6, Y: 97, pose: 'front0', speed: 0.03, look: specLook(SPEC_MATEC) }); T.flip = true; T.autoZ = true; T.Z = GZ; T._small = 1; }
    T.role = 'mate';
    host.actors.push(T); host.mate = T;
    // 702호 어르신: 장바구니를 들고 가게 앞
    var Sn = mk({ X: -4, Y: 99, pose: 'front0', speed: 0.024, look: specLook(SPEC_ELDER) }); Sn.flip = false; Sn.autoZ = true; Sn.Z = GZ; Sn._small = 2;
    Sn.role = 'senior';
    Sn.after = function (b, p, now) { overlay(b, p, now, Sn, 'bag', C.leaf2, C.leaf0); };
    host.actors.push(Sn); host.senior = Sn;
    // 도하: 라이더. 가게 전담이면 자기 오토바이 옆
    var own = on(st, 'ownRider'), hp = own ? [128, 56, true] : [118, 98, true];
    var Hm = mk({ X: hp[0], Y: hp[1], pose: 'front0', speed: 0.03, look: specLook(dohaSpec(sg, own, st)) });
    Hm.role = 'student'; Hm.flip = hp[2]; Hm.autoZ = true; Hm.Z = GZ;
    host.actors.push(Hm); host.student = Hm;
    // 지나가는 사람: 학생, 직장인, 어르신
    host.passers = [];
    [[-520, WALK_A + 3, 440, 0, 0], [440, WALK_B + 3, -520, 3, 2], [-420, WALK_B - 1, 300, 7, 6], [460, WALK_A + 2, -520, 6, 0]].forEach(function (pp, j) {
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: j === 3 ? 0.016 : 0.022, look: specLook(civSpec(pp[3], j === 3 ? 2 : 0)) });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      host.actors.push(w); host.passers.push(w);
    });
    for (var ri = 0; ri < 3; ri++) {
      var kw = mk({ X: 470 + ri * 10, Y: WALK_B - 2 + (ri % 2) * 3, pose: 'front0', speed: 0.026, look: specLook(civSpec(ri * 3 + 1, 5)) });
      kw.Z = GZ; kw.from = 470 + ri * 10; kw.to = -560 + ri * 10; kw.autoZ = true; kw.wait = 6000 + ri * 180; kw.run = true;
      host.actors.push(kw); host.passers.push(kw);
    }
    // 찻길: 버스(가까운 차로 +X), 차(먼 차로 −X), 들어와 주차했다 나가는 배달 오토바이
    host.bus = host.bus || { X: -560, mode: 'drive', t: 0, speed: 0.05, stopped: false };
    host.car = host.car || { X: 500, speed: 0.07, kind: 'taxi' };
    host.cyc = host.cyc || { X: -420, Y: BUSY_Y, mode: 'in', t: 0, col: 0 };
    var BUS = { X: host.bus.X, Y: BUS_Y, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('cbus', function () { return cityBusSpr(R.green); }); } };
    var CAR = { X: host.car.X, Y: CAR_Y, Z: GZ, key: 0, vehicle: true, sprite: function () { var k = host.car.kind; return outerCache('car_' + k, function () { return k === 'taxi' ? taxiSpr(!!DEF._night) : k === 'mo' ? motoSpr(ORG, WHITE, true, !!DEF._night) : k === 'mv' ? motoSpr(VIO, WHITE, true, !!DEF._night) : carSpr(k === 'c1' ? R.blue : k === 'c2' ? R.dark : WHITE, !!DEF._night); }); } };
    var CYC = { X: host.cyc.X, Y: host.cyc.Y, Z: GZ, key: 0, vehicle: true, shadow: [7, 2, 0, 1], sprite: function () { var c = host.cyc.col; return outerCache('cyc' + c, function () { return motoSpr(c ? VIO : ORG, WHITE, false, !!DEF._night); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null); CYC.tap = CRITTERS.poke('honk', 'heart');
    host.actors.push(BUS, CAR, CYC); host._busO = BUS; host._carO = CAR; host._cycO = CYC;
    dressPeople(host, dress, st);
    host._lpk = popKey(st);
  };
  var BUS_Y = 117, CAR_Y = 127, BUSY_Y = 118;
  function dressPeople(host, dress, st) {
    host.extras = [];
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var per = function (X, Y, flip, spec, pose) { var w = add(mk({ X: X, Y: Y, pose: pose || 'front0', speed: 0.03, look: specLook(spec) })); w.flip = flip; w.Z = zAt(X, Y); w.autoZ = true; w._small = spec.small | 0; return w; };
    if (dress === 'cap') {          // 위생 점검: 점검원 둘이 서류를 들고
      var a = per(SP.event_a.X + 16, SP.event_a.Y + 2, true, civSpec(5));
      var b2 = per(SP.event_a.X + 26, SP.event_a.Y + 8, true, civSpec(1));
      a.after = function (bb, p, now) { overlay(bb, p, now, a, 'mask', 0, 0); };
      b2.after = function (bb, p, now) { overlay(bb, p, now, b2, 'mask', 0, 0); };
    } else if (dress === 'suit') {  // 창업 설명회: 듣는 사람들
      [[SP.event_a.X + 10, SP.event_a.Y + 14], [SP.event_a.X + 20, SP.event_a.Y + 16], [SP.event_a.X + 30, SP.event_a.Y + 12]].forEach(function (p, i) { per(p[0], p[1], i % 2 === 1, civSpec(i * 2 + 1), 'back0'); });
    } else if (dress === 'fest') {  // 동네 축제: 부스 앞 손님, 진 사장도 놀러 온다
      [[132, 58], [146, 60], [160, 56], [176, 34]].forEach(function (p, i) { per(p[0], p[1], i % 2 === 0, i === 3 ? mgrSpec(7) : civSpec(i * 2), 'back0'); });
      var kid = per(140, 66, false, civSpec(4, 6), 'back0');
      kid.bob = function (now) { return Math.floor(now / 300) % 2 ? -1 : 0; };
    }
  }
  function popKey(st) { return [roomKind(st), stageOf(st), DEF._dress || '', homeKind(st), staffN(st), on(st, 'ownRider') ? 1 : 0, on(st, 'keep') ? 1 : 0, on(st, 'closed') ? 1 : 0, spotOf(st), kindOf(st)].join('|'); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 앞치마, 위생모일 때 마스크, 셔츠일 때 넥타이, 축제 조끼, 장부 */
  function heroAfter(b, p, now, host, h) {
    var dress = DEF._dress, st = host.state || {};
    if (!dress || dress === 'cap') { var ac = dress === 'cap' ? [C.white, C.slate4] : apronCol(st); overlay(b, p, now, h, 'apron', ac[0], ac[1]); }
    if (dress === 'cap') overlay(b, p, now, h, 'mask', 0, 0);
    if (dress === 'suit') overlay(b, p, now, h, 'tie', C.blue1, C.blue0);
    if (dress === 'fest') overlay(b, p, now, h, 'vest', C.amb2, C.amb1);
    var s = h.sprite(now); if (!s) return;
    var top = p.y - s.ay, fl = !!h.flip;
    // 장부를 들여다본다(계산대·사장 책상)
    if (h._at === 'desk' && !h.target && !dress && Math.floor(now / 3000) % 3 === 0) { var yx = p.x + (fl ? 3 : -6), yy = top + 8; b.rect(yx, yy, 4, 5, C.white); b.px(yx + 1, yy + 1, C.slate3); b.px(yx + 1, yy + 3, C.slate3); }
    // 쉬는 집: 휴대폰으로 리뷰를 본다
    if (h._at === 'home_seat' && !h.target && h.pose === 'sitf') {
      var bl = Math.floor(now / 400) % 2, x0 = p.x - s.ax;
      var px = function (c, r, col) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + r, col); };
      px(7, 15, C.night0); px(8, 15, C.night0); px(7, 16, bl ? C.amb3 : C.amb2); px(8, 16, C.blue3); px(7, 17, C.night0); px(8, 17, C.night0);
    }
  }

  /* ---------- 장면 속 생활 ---------- */
  var WAIT = { wok: 5200, pack: 4200, pickup: 4200, tablet: 3600, fridge: 3600, sink: 4200, desk: 6000, home_seat: 5200, cat_spot: 4200, front: 4200, event_a: 6000, event_b: 4000, event_c: 7000 };
  function planOf(st) {
    var rk = roomKind(st), pl;
    if (on(st, 'closed')) return ['desk', 'cat_spot', 'home_seat', 'fridge'];
    if (rk === 'two') pl = ['desk', 'tablet', 'desk', 'wok', 'pickup', 'desk', 'front', 'home_seat'];
    else if (rk === 'chef') pl = ['wok', 'sink', 'wok', 'fridge', 'pack', 'wok', 'pickup', 'home_seat'];
    else pl = ['tablet', 'wok', 'pack', 'pickup', 'wok', 'fridge', 'sink', 'desk', 'pack', 'pickup', 'cat_spot', 'home_seat'];
    if (on(st, 'busy') && rk !== 'two') pl = ['tablet', 'wok', 'pack', 'pickup', 'wok', 'pack', 'pickup'].concat(pl);
    return pl;
  }
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq) return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'cap' || dress === 'suit') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (dress === 'fest') step = 'event_c';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function near(a, h, d) { return a && !a.hidden && Math.abs(a.X - h.X) + Math.abs(a.Y - h.Y) < (d || 60); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function afterArrive(host, h, key) {
    var st = host.state || {}, busy = on(st, 'busy');
    var later = function (a, kind, ms) { if (a) setTimeout(function () { host.bubble(a, kind, 1300); }, ms || 700); };
    if (key === 'wok') host.bubble(h, busy ? 'sweat' : pick(['heart', 'note', 'dots']), 1300);
    if (key === 'tablet') host.bubble(h, ordersN(st) >= 4 ? 'bang' : 'phone', 1300);
    if (key === 'pack') host.bubble(h, pick(['dots', 'star']), 1300);
    if (key === 'pickup') { host.bubble(h, waitN(st) >= 2 ? 'sweat' : 'bang', 1200); if (near(host.student, h, 70)) later(host.student, 'heart'); }
    if (key === 'fridge') host.bubble(h, pick(['idea', 'dots']), 1300);
    if (key === 'sink') host.bubble(h, cleanLv(st) === 0 ? 'sweat' : 'star', 1300);
    if (key === 'desk') host.bubble(h, pick(['book', 'doc', 'idea']), 1400);
    if (key === 'front') { host.bubble(h, 'heart', 1300); later(host.manager, 'laugh'); }
    if (key === 'cat_spot') host.bubble(h, 'paw', 1400);
    if (key === 'home_seat') host.bubble(h, host._zz ? 'sleepy' : pick(['phone', 'star', 'zzz']), 1500);
    if (key === 'event_a') host.bubble(h, DEF._dress === 'suit' ? 'idea' : 'doc', 1300);
    if (key === 'event_c') { host.bubble(h, 'heart', 1200); (host.extras || []).slice(0, 2).forEach(function (e, i) { later(e, pick(['heart', 'laugh', 'star']), 600 + i * 300); }); }
  }
  function goSpot(host, h, key, wait) {
    var sp = SP[key];
    h.go(sp.X, sp.Y, function () { arrive(h, key); h._until = performance.now() + wait; afterArrive(host, h, key); }, true);
  }
  function roomLife(host, now) {
    if (!host._nk || now > host._nk) {
      host._nk = now + 1800 + Math.random() * 2400;
      var ks = (host.crew || []).filter(function (k) { return !k.hidden; });
      if (ks.length) { var k = pick(ks); host.bubble(k, pick(['dots', 'heart', 'sweat', 'note']), 1400); }
      var ex = (host.extras || []).filter(function (e) { return !e.hidden; });
      if (ex.length && Math.random() < 0.6) { var e = pick(ex); host.bubble(e, DEF._dress === 'cap' ? 'doc' : DEF._dress === 'suit' ? 'ask' : 'heart', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pk2 = [host.manager, host.mate, host.senior, host.student].filter(function (a) { return a && !a.hidden; });
      if (pk2.length) {
        var a = pick(pk2);
        var kinds = a === host.manager ? ['laugh', 'heart', 'ask'] : a === host.mate ? ['music', 'laugh', 'idea'] : a === host.senior ? ['heart', 'laugh', 'can'] : ['phone', 'sweat', 'heart'];
        host.bubble(a, pick(kinds), 1500);
      }
    }
  }
  var CARK = ['taxi', 'c0', 'mo', 'c1', 'mv', 'taxi', 'c2'];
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
    var B = host._busO; if (B) { B.X = Math.round(bus.X); B.hidden = bus.mode === 'gap'; B.key = 5000 + B.X + 23 + BUS_Y + 6; }
    var car = host.car, sp = (car.kind === 'mo' || car.kind === 'mv') ? 0.1 : car.speed;
    car.X -= sp * dt; if (car.X < -640) { car.X = 760 + Math.random() * 400; car.kind = CARK[Math.floor(Math.random() * CARK.length)]; }
    var Cc = host._carO; if (Cc) { Cc.X = Math.round(car.X); Cc.key = 5000 + Cc.X + 11 + CAR_Y + 4; }
    // 배달 오토바이: 왼쪽에서 와서 맨 끝 주차 칸에 섰다가 오른쪽으로 떠난다
    var c = host.cyc, slot = PARK[3];
    if (c.mode === 'in') { c.X += 0.09 * dt; if (c.X >= slot - 6) { c.mode = 'turn'; } }
    else if (c.mode === 'turn') { c.X += 0.03 * dt; c.Y -= 0.02 * dt; if (c.Y <= RO0 + 1) { c.Y = RO0 + 1; c.X = slot; c.mode = 'park'; c.t = now + 5200; } }
    else if (c.mode === 'park') { if (now > c.t) c.mode = 'out'; }
    else if (c.mode === 'out') { c.X += 0.05 * dt; c.Y += 0.02 * dt; if (c.Y >= BUSY_Y) { c.Y = BUSY_Y; c.mode = 'go'; } }
    else if (c.mode === 'go') { c.X += 0.1 * dt; if (c.X > 760) { c.mode = 'gap'; c.t = now + 5000 + Math.random() * 7000; } }
    else if (c.mode === 'gap') { if (now > c.t) { c.mode = 'in'; c.X = -460; c.Y = BUSY_Y; c.col = Math.random() < 0.5 ? 0 : 1; } }
    var Y2 = host._cycO; if (Y2) { Y2.X = Math.round(c.X); Y2.Y = Math.round(c.Y); Y2.hidden = c.mode === 'gap'; Y2.key = 5000 + Y2.X + Y2.Y + 7 + (c.mode === 'park' ? 0 : 1); if (c.mode === 'park' && waitN(host.state || {}) >= 3) Y2.hidden = false; }
  }
  function passers(host, now, dt) {
    (host.passers || []).forEach(function (w) {
      if (w.target) return;
      if (w.wait > 0) return;
      if (Math.abs(w.X - w.to) < 2) { w.hidden = true; w.X = w.from; w.wait = w.run ? 16000 + Math.random() * 9000 : 2000 + Math.random() * 6000; return; }
      w.hidden = false; Walker.prototype.go.call(w, w.to, w.Y);
    });
  }
  /* 참새: 가게 옆 골목 벤치 둘레의 새는 갈색 참새 그림으로 바꾼다(엔진의 새는 비둘기) */
  var SPAR = {
    peck0: ['.....kk.', '....kHHk', 'kk.kHHHa', 'kHkHwwHk', '.kHwwwk.', '..kkkk..', '...s.s..'],
    peck1: ['........', '........', 'kk..kk..', 'kHkkHHk.', '.kHwwHHa', '..kkkkk.', '...s.s..'],
    fly0: ['k......k', 'Hk....kH', '.Hk.wkH.', '..kwwk..', '...kk...'],
    fly1: ['........', 'kkk..kkk', '.HHkwHH.', '..kwwk..', '...kk...']
  };
  var SPARM = { k: C.wood0, H: C.wood2, w: C.sand3, a: C.night1, s: C.wood1 };
  var SPAR_AREA = [150, 40, 190, 56];
  function sparrows(host) {
    (host.actors || []).forEach(function (a) {
      if (a.crit !== 'bird' || a._spar || !a.area || a.area[0] !== SPAR_AREA[0]) return;
      a._spar = true;
      a._spr0 = function (now) {
        if (this.mode === 'fly' || this.mode === 'back') { var g = Math.floor(now / 80) % 2; return CRITTERS.sprite('spf' + g, SPAR['fly' + g], SPARM, 4, 3); }
        var p = ((now + this.ph) % 1100) < 200 ? 1 : 0; return CRITTERS.sprite('spp' + p, SPAR['peck' + p], SPARM, 4, 6);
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
    DEF._dress = id && SPEC[id] && id !== 'apron' ? id : null;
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
    var wallIcon = function (fn, w, h) { var P = new ISO.Painter(40); P.wall('R', 0, 0, 0, w, h, fn); return P.sprite(); };
    switch (id) {
      case 'plant': put(potSpr(true)); break;
      case 'fan': put(standFanSpr(1)); break;
      case 'heater': put(heaterSpr(1)); break;
      case 'radio': put(radioSpr(1)); break;
      case 'clock': put(wallIcon(clockFn, 7, 7)); break;
      case 'light': put(ISO.grid(['...kk...', '..kyyk..', '.kyYYyk.', '.kyYYyk.', '..kyyk..', '...kk...', '...ss...', '...kk...'], { k: C.night0, y: C.amb2, Y: C.amb3, s: C.slate4 }, 4, 7)); break;
      case 'mat': put(kMatSpr(14)); break;
      case 'chair': put(seatRowSpr(2)); break;
      case 'cooler': put(iceBoxSpr()); break;
      case 'kettle': put(kettleSpr()); break;
      case 'lamp': put(deskLampSpr()); break;
      case 'shelf': put(bookCase(18, 26)); break;
      case 'knife': put(knifeBagSpr()); break;
      default: put(ledgerSpr(R.amber));
    }
    return b.toCanvas();
  };

  DEF.critters = function () {
    var walkKey = function (o) { return band(o.Y) + o.X + o.Y + 0.5; };
    return [
      // 뒷문 상자 위 길고양이(물그릇 옆), 편의점 앞 고양이, 집 고양이
      { kind: 'cat', X: 114, Y: 9, Z: GZ + 8, area: [113, 8, 116, 10], color: 'amber', key: function (o) { return o.X + o.Y + 1.5; } },
      { kind: 'cat', X: -100, Y: 86, Z: GZ, area: [-118, 83, -86, 90], color: 'gray', key: walkKey },
      { kind: 'cat', X: 60, Y: HY + 62, Z: 0, area: [46, HY + 56, 70, HY + 68], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } }
    ].concat([[-60, 98], [-52, 100], [-46, 97]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [-72, 94, -40, 104], key: walkKey }; }))
      .concat([[156, 142], [170, 144]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [146, 138, 192, 150], key: walkKey }; }))
      .concat([[160, 46], [172, 50], [180, 44]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: SPAR_AREA.slice(), key: walkKey }; }));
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
  DEF.dressIds = ['cap', 'suit', 'fest'];
  DEF.roles = ['hero', 'student', 'manager', 'mate', 'senior'];
  DEF.parts = function () {
    var st = { kind: 'snack' };
    return {
      '원룸': homeShell('one', {}), '가족 집': homeShell('fam', {}), '골목 가게 주방': roomShell('kitchen', 'alley', 1, st), '대로변 가게 주방': roomShell('kitchen', 'street', 2, st), '공유주방 칸': roomShell('kitchen', 'shared', 1, st), '남의 가게 주방': roomShell('chef', 'alley', 2, st),
      '치킨 튀김기': lineSpr('chicken', 0), '떡볶이 철판': lineSpr('snack', 0), '찜닭 솥': lineSpr('jjim', 0), '덮밥 밥솥': lineSpr('bowl', 0), '후드': hoodSpr(44, 2), '후드(기름때)': hoodSpr(44, 0),
      '포장대': packTableSpr(32, [R.red], true), '용기 선반': packShelfSpr(24, [R.red, R.amber], true), '픽업 창구': pickupSpr(40, 3, 2, null), '계산대': cashSpr(22, null), '냉장고': fridgeSpr2(true, 2),
      '라이더 오토바이(주황)': motoSpr(ORG, WHITE, false, false), '라이더 오토바이(보라)': parkedMotoSpr(VIO, false), '홍보 깃발': promoFlagSpr(R.red, C.white), '간판': signSpr([{ x: 0, len: 60, col: R.red, pict: 'snack' }], true),
      '고양이 상자': catBoxSpr(), '시내버스': cityBusSpr(R.green), '정류장': busStopSpr('summer', false), '축제 부스': boothSpr('summer'), '셔터': shutterSpr(60)
    };
  };
  root.OWNER_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
