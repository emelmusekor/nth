/* 게임 개발자·바이브코더 「첫 출시」 장면: 강사 장면(lecturer/scene.js)의 짜임과 바깥 동네를 그대로 쓰고 두 방을 바꿨다.
   오른쪽 위 = 큰 방(단계 0~2 낮 직장 사무실 또는 임대 빈 방 → 3~5 공유 작업실 → 6~ 개인 작업실·팀 스튜디오·게임 회사 개발실),
   왼쪽 아래 = 자취방(늘 있음, 처음 안내 8단계가 여기서). 개발 책상(dev_desk)은 단계 0~2 자취방, 그 뒤 큰 방.
   세계 단위 16 = 바닥 한 칸(화면 32×16). 큰 방 X 0~104, Y 0~88(벽 48). 자취방 X 0~88, Y 156~228(벽 40).
   보도 Y 92~108, 찻길 108~136, 보도 136~152. 땅 Z −8.
   깊이: Y<92 는 0대, Y<152 는 5000대, 그 밖은 10000대에 X+Y 를 더한다(긴 버스가 집 벽 뒤로 지나가도 맞게).
   밤(setNight): 방 안은 불이 켜진 그대로, 바깥만 팔레트에서 한 칸씩 어둡게 하고 가로등 둘레는 낮 색으로 남긴다. */
(function (root) {
  'use strict';
  var C = PAL.C, R = PAL.R;
  /* 이 모드에서만 쓰는 청록 세 톤(버스·부스·스튜디오) */
  var TL = { t0: '#1e4b4d', t1: '#2f7d77', t2: '#5cb8a3' };
  var TEAL = { hl: C.blue3, top: TL.t2, left: TL.t1, right: TL.t0, line: C.night0 };
  var MET = { hl: C.white, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var WHITE = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };
  var PAPER = { hl: C.white, top: C.white, left: C.cream, right: C.sand3, line: C.slate3 };
  var BOX = R.sand;

  var RW = 104, RD = 88, WH = 48, GZ = -8;
  var HY = 156, HW = 88, HD = 72, HWH = 40;
  var SA = 92, RO0 = 108, RO1 = 136, SB = 152;
  var CW0 = 116, CW1 = 132, CWX = 124;
  var STOPX = -46, WALK_A = 102, WALK_B = 145;
  var BB = { x0: -236, x1: 110, y0: -56, y1: 168 };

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
    [C.board3, C.board1], [C.board2, C.board1], [C.board1, C.board0], [C.board0, C.night0],
    [TL.t2, TL.t1], [TL.t1, TL.t0], [TL.t0, C.night0], [C.mint, C.mint]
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

  /* ---------- 땅 ---------- */
  var GR = {
    spring: { base: C.leaf2, dark: C.leaf1, light: C.leaf3, dot: C.pink, dot2: C.white },
    summer: { base: C.leaf1, dark: C.leaf0, light: C.leaf2, dot: C.leaf3, dot2: C.leaf2 },
    fall: { base: C.leaf1, dark: C.leaf0, light: C.amb2, dot: C.red2, dot2: C.amb1 },
    winter: { base: C.white, dark: C.slate5, light: C.slate6, dot: C.slate5, dot2: C.slate6 }
  };
  var STREET_TREES = [[-380, 96], [-300, 96], [-220, 96], [-140, 96], [-82, 96], [172, 96], [252, 96], [332, 96], [412, 96],
    [-340, 141], [-260, 141], [-180, 141], [-104, 141], [-30, 141], [204, 141], [284, 141], [364, 141]];
  var LAMPS = [[-340, 96], [-180, 96], [4, 96], [212, 96], [372, 96], [-300, 140], [-140, 140], [110, 140], [244, 140], [404, 140]];
  function grassAt(X, Y, x, y, g) {
    var sm = smooth(X + 900, Y + 900, 30);
    var c = sm < 0.3 || (sm < 0.34 && ((x + y) & 1)) ? g.dark : g.base;
    // 풀 포기: 10×8 칸마다 하나, 칸 안 자리는 칸마다 다르다
    var cx = Math.floor(x / 10), cy = Math.floor(y / 8), hc = hash(cx, cy), lx = x - cx * 10, ly = y - cy * 8;
    var ox = 2 + Math.floor(hc * 6), oy = 2 + Math.floor(hash(cy, cx) * 4), dx = lx - ox, dy = ly - oy;
    if (hc < 0.55) {
      if ((dx === 1 && dy === 0) || (dx === 1 && dy === 1)) c = g.light;
      else if ((dx === 0 && dy === 1) || (dx === 0 && dy === 2) || (dx === 1 && dy === 2)) c = c === g.dark ? g.dark : g.dark;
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
  function groundAt(X, Y, x, y, se) {
    var g = GR[se] || GR.summer, win = se === 'winter', c;
    // 찻길
    if (Y >= RO0 && Y < RO1) {
      var hs = hash(x, y);
      c = hs < 0.06 ? C.slate1 : hs > 0.97 ? C.slate3 : C.slate2;
      if (Y === RO0 || Y === RO1 - 1) c = C.slate3;
      if (Y === RO0 + 2 || Y === RO1 - 3) c = C.slate5;
      if ((Y === 121 || Y === 122) && ((X >> 3) & 3) < 2) c = C.amb2;
      if (X >= CW0 && X < CW1 && Y > RO0 + 3 && Y < RO1 - 4) c = (((X - CW0) >> 2) & 1) ? c : C.slate6;
      if (X >= STOPX - 6 && X < STOPX + 46 && Y > RO0 + 3 && Y <= 121 && (Y === 121 || ((X + Y) % 8 === 0))) c = C.amb1; // 버스 서는 칸
      if (win && (Y < RO0 + 4 || Y > RO1 - 5) && hs < 0.5) c = hs < 0.25 ? C.white : C.slate5;
      return c;
    }
    // 보도
    if ((Y >= SA && Y < RO0) || (Y >= RO1 && Y < SB)) {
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
    // 강의실 쪽 (뒤)
    if (Y < SA) {
      if (X > RW + 10 && X < 540 && Y > -70) {                // 운동장
        var n = smooth(X + 300, Y + 300, 26);
        c = n > 0.7 ? C.sand3 : n < 0.25 ? C.sand1 : C.sand2;
        if (hash(x, y) < 0.012) c = C.sand1;
        if (win && n > 0.45) c = ((x + y) & 1) ? C.white : C.slate6;
        if (Y > 80) c = win ? C.white : C.leaf1;               // 울타리 밑 풀
        return c;
      }
      if (X >= -8 && X <= RW + 10 && Y >= -10) return paver(X, Y, true); // 강의실 둘레
      if (X < -8 && Y > 20) { c = paver(X, Y, true); if (win && hash(X >> 2, Y >> 2) < 0.4) c = C.white; return c; } // 가게 앞
      if (Y > -60 && Y < -44 && X > -40 && X < 280) return paver(X, Y, false); // 학교 안 길
      return grassAt(X, Y, x, y, g);
    }
    // 집 쪽 (앞)
    if (X >= -8 && X <= HW + 16 && Y >= SB && Y <= HY + HD + 8) return paver(X, Y, false);
    if (X > HW + 16 && X < 140 && Y >= SB && Y < 236) return paver(X, Y, false);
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
    // 편의점 앞, 강의실 앞, 집 문 앞
    if (X > 196 && X < 236 && Y > 164 && Y < 206) best = Math.min(best, 100);
    if (X > -6 && X < 110 && Y > 92 && Y < 104) best = Math.min(best, 260);
    if (X > 88 && X < 110 && Y > 200 && Y < 230) best = Math.min(best, 150);
    return best;
  }
  function ground(b, cx, cy) {
    var se = seasonName(), nt = !!DEF._night;
    for (var y = 0; y < b.h; y++) for (var x = 0; x < b.w; x++) {
      var wx = x - cx, wy = y - cy + GZ;
      var X = Math.floor((wx + 2 * wy) / 2), Y = Math.floor((2 * wy - wx) / 2);
      var c = groundAt(X, Y, x, y, se);
      // 건물 그림자(강의실·집 오른쪽 아래)
      if ((X > RW + 4 && X < RW + 11 && Y > -4 && Y < RD + 8) || (Y > RD + 4 && Y < RD + 9 && X > -4 && X < RW + 8) ||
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

  /* ---------- 바깥 물건 ---------- */
  var CANOPY = ['......kkkk......', '....kkGGGGkk....', '...kGGHGGgGGk...', '..kGHHGGGGgGGk..', '.kGGHGGGGGgGgGk.', '.kGGGGGgGGGGgGk.', 'kGgGGGGGGGgGGgGk', 'kGGGgGGGGGGGgGgk', 'kgGGGGgGGGgGGGgk', '.kgGGgGGGGGgGgk.', '.kggGGGgGgGggk..', '..kkgggggggkk...', '....kkkkkkk.....'];
  var BARE = ['...k....k...k...', '.k.k..k.k..k..k.', '..kk.k..kk.k.k..', '...kk.k.k.kk.k..', '.k..kkk.kkk..k..', '..k..kkkkk..k...', '...kk.kkk.kk....', '......kkk.......', '.......k........'];
  function treeSpr(big, se, v) {
    var P = new ISO.Painter(160), sc = big ? 2 : 1, trunk = big ? 14 : 9;
    P.box(0, 0, 0, 3, 3, trunk, R.darkwood);
    var rows = se === 'winter' ? BARE : CANOPY, map;
    if (se === 'spring') map = v % 2 ? { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 } : { k: C.red1, g: C.pink, G: C.pink, H: C.white };
    else if (se === 'fall') map = v % 2 ? { k: C.amb0, g: C.amb1, G: C.amb2, H: C.amb3 } : { k: C.red0, g: C.red1, G: C.red2, H: C.amb2 };
    else if (se === 'winter') map = { k: C.wood1 };
    else map = { k: C.night1, g: C.leaf0, G: C.leaf1, H: C.leaf2 };
    var s = ISO.grid(rows, map), top = trunk - (se === 'winter' ? 1 : 2), W = s.w * sc, H = s.h * sc;
    var x0 = P.ox - (W >> 1) + 1, y0 = P.oy - top - H;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var c = s.d[Math.floor(y / sc) * s.w + Math.floor(x / sc)]; if (!c) continue;
      if (se === 'spring' && v % 2 && c === ISO.hex(C.leaf2) && hash(x + v, y) < 0.08) c = ISO.hex(C.pink);
      P.b.d[(y0 + y) * P.b.w + x0 + x] = c;
    }
    if (se === 'winter') { // 가지 위 눈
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
  function busStopSpr(se, nt) {
    var P = new ISO.Painter(120);
    [[0, 0], [25, 0], [0, 7], [25, 7]].forEach(function (p) { P.box(p[0], p[1], 0, 1, 1, 22, R.dark, { noHL: true }); });
    P.box(1, 0, 2, 24, 1, 18, { hl: C.white, top: C.blue3, left: C.blue3, right: C.blue2, line: C.slate2 }, { paint: function (f, u, v) {
      if (f === 'left' && (u - v + 40) % 11 < 2) return C.white;
      if (f === 'left' && u > 15 && u < 22 && v > 6 && v < 16) return v === 15 ? TL.t1 : (v % 3 === 0 ? [C.red2, C.amb2, TL.t2][u % 3] : C.white); // 노선도
      return nt && f === 'left' ? C.blue1 : null;
    } });
    P.box(3, 2, 5, 18, 4, 1, R.wood); P.box(4, 2, 0, 1, 1, 5, R.dark); P.box(19, 2, 0, 1, 1, 5, R.dark);
    P.box(-2, -1, 22, 30, 10, 2, TEAL, { paint: function (f, u, v) { if (f === 'top' && se === 'winter') return C.white; if (f === 'left' && v === 0 && nt) return C.amb3; return null; } });
    return P.sprite();
  }
  function busSpr(nt, door) {
    var P = new ISO.Painter(150), body = { hl: C.blue3, top: C.slate5, left: TL.t2, right: TL.t1, line: C.night0 };
    [[5, 0], [5, 10], [36, 0], [36, 10]].forEach(function (p) { P.box(p[0], p[1], 0, 4, 1, 4, R.dark); });
    P.box(0, 0, 2, 46, 11, 17, body, { paint: function (f, u, v) {
      if (f === 'left') {
        if (v < 2) return C.slate2;
        if (v === 4) return C.amb2;
        if (u >= 9 && u < 14 && v < 14) return door ? (nt ? C.amb3 : C.night1) : (u === 11 ? C.slate2 : C.blue1); // 문
        if (v >= 8 && v < 15 && u > 1 && u < 44 && u % 7 !== 0) { if (nt) return v === 8 ? C.amb2 : C.amb3; return (u + v) % 9 === 0 ? C.white : (v > 12 ? C.blue3 : C.blue2); }
        if (v === 16) return C.white;
      }
      if (f === 'right') {
        if (v >= 8 && v < 15 && u > 0 && u < 10) return nt ? C.night1 : ((u + v) % 6 === 0 ? C.white : C.blue2);
        if (v === 3 && (u === 1 || u === 9)) return nt ? C.white : C.amb3;
        if (v === 16 && u > 2 && u < 8) return C.amb3; // 행선지 칸
      }
      return null;
    } });
    P.box(14, 2, 19, 12, 7, 3, MET);
    return P.sprite();
  }
  function carSpr(col, nt) {
    var P = new ISO.Painter(80);
    [[3, 0], [3, 8], [15, 0], [15, 8]].forEach(function (p) { P.box(p[0], p[1], 0, 3, 1, 3, R.dark); });
    P.box(0, 0, 2, 22, 9, 5, col, { paint: function (f, u, v) { if (f === 'right' && v === 2 && (u === 1 || u === 7)) return nt ? C.white : C.amb3; if (f === 'left' && u === 0 && v === 2) return C.red2; return null; } });
    P.box(5, 1, 7, 11, 7, 4, col, { paint: function (f, u, v) { if (f !== 'top' && v < 3 && u > 0) return nt ? C.night1 : (u % 5 === 0 ? col.left : C.blue3); return null; } });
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
  function gateSpr(se) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 6, 6, 22, R.red, { paint: function (f, u, v) { if (f !== 'top' && (v === 3 || v === 4)) return C.red1; if (f === 'left' && v > 9 && v < 18 && u > 0 && u < 5) return v % 3 === 0 ? C.night2 : C.cream; return null; } });
    P.box(-1, -1, 22, 8, 8, 2, se === 'winter' ? WHITE : R.slate);
    return P.sprite();
  }
  function signalSpr(nt) {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 1, 1, 24, R.dark, { noHL: true });
    P.box(-1, -1, 18, 3, 2, 9, R.dark, { paint: function (f, u, v) { if (f === 'left' && u === 1) { if (v === 6 || v === 7) return C.red1; if (v === 2 || v === 3) return C.mint; } return null; } });
    return P.sprite();
  }
  function postboxSpr() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 6, 6, 10, R.red, { paint: function (f, u, v) { if (f === 'left' && v === 7 && u > 0 && u < 5) return C.night0; if (f === 'left' && v === 3 && u > 1 && u < 4) return C.white; return null; } });
    P.box(0, 0, 10, 6, 6, 1, R.red);
    return P.sprite();
  }
  function binSpr() {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 5, 5, 8, MET, { paint: function (f, u, v) { return f !== 'top' && v === 6 ? C.leaf2 : null; } });
    return P.sprite();
  }
  function benchSpr(se) {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 1, 1, 5, R.dark); P.box(0, 12, 0, 1, 1, 5, R.dark);
    P.box(-2, -1, 5, 5, 15, 2, se === 'winter' ? WHITE : R.wood);
    return P.sprite();
  }
  function slideSpr() {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 1, 1, 18, R.red); P.box(6, 0, 0, 1, 1, 18, R.red); P.box(0, 6, 0, 1, 1, 18, R.red); P.box(6, 6, 0, 1, 1, 18, R.red);
    P.box(0, 0, 18, 7, 7, 2, R.amber);
    for (var i = 0; i < 10; i++) P.box(7 + i * 2, 1, 16 - i * 2, 2, 5, 2, R.blue, { noHL: i > 0 });
    P.box(-1, 0, 20, 9, 7, 6, R.red, { noTop: true, paint: function (f, u, v) { return v > 1 && v < 5 && u > 1 && u < 6 ? C.night0 : null; } });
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
  function parasolSpr(se) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 8, 8, 6, WHITE); P.box(3, 3, 6, 1, 1, 12, R.dark, { noHL: true });
    P.box(-4, -4, 18, 16, 16, 2, R.red, { paint: function (f, u, v) { if (f === 'top') return se === 'winter' ? C.white : (((u >> 2) + (v >> 2)) & 1 ? C.red2 : C.white); return ((u >> 2) & 1) ? C.red1 : C.cream; } });
    [[-5, 2], [10, 2]].forEach(function (p) { P.box(p[0], p[1], 0, 3, 3, 4, R.blue); });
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
  /* 건물: o = {w, d, h, ramp, fl, seed, store:'L'|'R', sign, apt, roof} */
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
      var fi = Math.floor(v / fl), fv = v % fl;
      if (fi === 0 && o.store === (L ? 'L' : 'R')) {
        if (fv >= fl - 4) { if (fv > fl - 4 && fv < fl - 1 && u > 3 && u < len - 4 && ((u >> 1) % 3) && ((u * 7 + fv) % 5)) return C.cream; return o.sign || C.red2; }
        if (fv === fl - 5) return C.slate2;
        if (u < 2 || u >= len - 2) return null;
        var dx = Math.floor(len * 0.42);
        if (u >= dx && u < dx + 6) return fv < fl - 6 ? (nt ? C.amb3 : (u === dx + 3 ? C.slate2 : C.blue1)) : C.slate2;
        if (fv < 3) return C.slate3;
        if (nt) return fv % 4 === 0 ? C.amb2 : C.amb3;
        if (fv > 4 && fv < 9 && (u % 4 === 1)) return [C.red2, C.amb2, C.leaf2, C.blue2][(u >> 2) % 4]; // 진열대
        return (u - fv + 99) % 9 < 2 ? C.white : (fv > 8 ? C.blue3 : C.blue2);
      }
      if (fv === 0 && fi > 0) return L ? ramp.top : ramp.right;
      var cu = u % 10;
      if (fv >= 5 && fv < fl - 3 && cu >= 3 && cu < 8 && u > 2 && u < len - 3) {
        if (o.apt && fv === 6) return C.slate5;
        if (nt) { var lit = hash(Math.floor(u / 10) + o.seed * 7 + (L ? 0 : 50), fi + o.seed) < 0.5; return lit ? (fv >= fl - 5 ? C.amb2 : C.amb3) : C.night1; }
        if (fv === 5) return C.slate3;
        return (cu + fv) % 6 === 0 ? C.white : (fv > (fl >> 1) + 1 ? C.blue3 : C.blue2);
      }
      if (o.sideSign && !L && fv > 4 && u >= o.d - 5 && u < o.d - 2 && fi >= 1) return fi % 2 ? o.sideSign : C.cream; // 세로 간판
      return null;
    } });
    if (o.store === 'L') P.box(2, o.d, fl - 7, o.w - 4, 4, 2, ramp, { paint: function (f, u) { return ((u >> 1) & 1) ? C.white : (o.awn || C.red2); } });
    if (o.store === 'R') P.box(o.w, 2, fl - 7, 4, o.d - 4, 2, ramp, { paint: function (f, u, v) { return (((f === 'top' ? v : u) >> 1) & 1) ? C.white : (o.awn || C.red2); } });
    if (o.tank) P.box(4, 4, o.h, 8, 8, 7, se === 'winter' ? WHITE : MET, { paint: function (f, u, v) { return f !== 'top' && v === 4 ? C.slate3 : null; } });
    if (o.ac) P.box(o.w - 12, 3, o.h, 6, 5, 4, MET);
    // 옥상: 계단실, 실외기, 난간
    if (o.h > 34 && !o.flatRoof) {
      var sx = 6 + Math.floor(hash(o.seed, 1) * Math.max(1, o.w - 26)), sy = Math.max(2, o.d - 14);
      P.box(sx, sy, o.h, 12, 9, 9, o.ramp, { paint: function (f, u, v) { if (f === 'top') return se === 'winter' ? C.white : C.slate3; if (f === 'left' && u > 3 && u < 8 && v < 7) return v === 6 ? C.slate2 : (nt ? C.amb3 : C.slate1); return null; } });
      for (var ai = 0; ai < 2 + (o.w > 90 ? 2 : 0); ai++) P.box(4 + ai * 12 + Math.floor(hash(o.seed, ai) * 6), 2 + (ai % 2) * 6, o.h, 6, 4, 4, MET, { paint: function (f, u, v) { return f === 'left' && v === 2 && u > 0 && u < 5 ? C.slate2 : null; } });
    }
    if (o.roofSign) P.box(6, (o.d >> 1) - 2, o.h, o.w - 12, 3, 8, { hl: C.white, top: C.slate4, left: o.roofSign, right: C.slate2, line: C.night0 }, { paint: function (f, u, v) {
      if (f === 'left' && v > 1 && v < 6 && u > 2 && u < o.w - 15 && (u % 5) && ((u * 3 + v) % 4)) return nt ? C.amb3 : C.white;
      if (f === 'left' && u > o.w - 15 && u < o.w - 13 && v > 1 && v < 6) return C.amb3;
      return null;
    } });
    return P.sprite();
  }
  function houseSpr(o, se, nt) {
    var P = new ISO.Painter(PS(o.w, o.d, o.h + o.d)), roof = o.roof || R.red;
    P.box(0, 0, 0, o.w, o.d, o.h, o.ramp, { paint: function (f, u, v) {
      if (f === 'top') return null;
      if (v < 2) return C.slate2;
      var len = f === 'left' ? o.w : o.d;
      if (v > 5 && v < o.h - 4 && (u % 12) > 3 && (u % 12) < 9 && u < len - 3) return nt ? (hash(u >> 3, o.seed) < 0.6 ? C.amb3 : C.night1) : (v === 6 ? C.slate3 : ((u + v) % 5 === 0 ? C.white : C.blue3));
      return null;
    } });
    var k = Math.ceil(o.d / 2);
    for (var i = 0; i < k; i++) P.box(-1, -1 + i, o.h + i, o.w + 2, o.d + 2 - 2 * i, 1, roof, { noHL: true, paint: function (f) { return se === 'winter' && f === 'top' ? C.white : null; } });
    return P.sprite();
  }

  /* 바깥 배치(세계 좌표, 땅 높이) */
  var WALLB = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
  var BRICK = { hl: C.pink, top: C.red2, left: C.red1, right: C.red0, line: C.night0 };
  var GREYB = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
  var BLUEB = { hl: C.blue3, top: C.slate5, left: C.blue3, right: C.blue2, line: C.night1 };
  var CREAMB = { hl: C.white, top: C.sand3, left: C.cream, right: C.sand3, line: C.sand0 };
  var BUILD = [
    // 강의실 뒤: 학교 본관·별관, 먼 아파트
    { id: 'far1', X: -470, Y: -150, k: -4200, o: { w: 90, d: 40, h: 128, ramp: GREYB, fl: 16, seed: 1, apt: 1, tank: 1 } },
    { id: 'far2', X: -330, Y: -200, k: -4300, o: { w: 100, d: 40, h: 150, ramp: CREAMB, fl: 16, seed: 2, apt: 1, tank: 1 } },
    { id: 'far3', X: -170, Y: -250, k: -4400, o: { w: 110, d: 40, h: 160, ramp: GREYB, fl: 16, seed: 3, apt: 1, ac: 1 } },
    { id: 'far4', X: 10, Y: -280, k: -4500, o: { w: 120, d: 40, h: 170, ramp: CREAMB, fl: 16, seed: 4, apt: 1, tank: 1 } },
    { id: 'far5', X: 170, Y: -240, k: -4400, o: { w: 100, d: 40, h: 140, ramp: GREYB, fl: 16, seed: 5, apt: 1 } },
    { id: 'school', X: -176, Y: -112, k: -3000, o: { w: 210, d: 38, h: 64, ramp: WALLB, fl: 21, seed: 6, tank: 1, ac: 1 } },
    { id: 'gym', X: 60, Y: -150, k: -3050, o: { w: 120, d: 50, h: 44, ramp: CREAMB, fl: 44, seed: 17, roofC: C.blue2 } },
    { id: 'annex', X: -340, Y: -84, k: -3100, o: { w: 110, d: 44, h: 56, ramp: BLUEB, fl: 18, seed: 7, ac: 1, sideSign: C.amb2 } },
    // 강의실 왼쪽: 길가 가게들
        { id: 'shop2', X: -164, Y: 30, k: -2510, o: { w: 58, d: 52, h: 54, ramp: BRICK, fl: 18, seed: 9, store: 'L', sign: TL.t1, awn: TL.t2, sideSign: C.blue2 } },
    { id: 'shop3', X: -244, Y: 34, k: -2520, o: { w: 72, d: 48, h: 70, ramp: GREYB, fl: 17, seed: 10, store: 'L', sign: C.red1, awn: C.red2, sideSign: C.amb2 } },
    { id: 'shop4', X: -330, Y: 40, k: -2530, o: { w: 78, d: 42, h: 40, ramp: CREAMB, fl: 20, seed: 11, store: 'L', sign: C.blue1, awn: C.blue2 } },
    { id: 'shop5', X: -440, Y: 30, k: -2540, o: { w: 100, d: 52, h: 88, ramp: BLUEB, fl: 17, seed: 12, store: 'L', sign: C.plum, awn: C.lilac } },
    // 집 쪽
    { id: 'villa', X: -100, Y: 168, k: 8000, o: { w: 76, d: 62, h: 40, ramp: BRICK, fl: 20, seed: 13, tank: 1 } },
    { id: 'villa2', X: -330, Y: 168, k: 7990, o: { w: 96, d: 64, h: 50, ramp: CREAMB, fl: 16, seed: 14, apt: 1 } },
    { id: 'store', X: 150, Y: 164, k: 10000 + 314, o: { w: 50, d: 40, h: 30, ramp: WHITE, fl: 22, seed: 15, store: 'R', sign: TL.t1, awn: TL.t2, roofC: C.slate4, roofSign: TL.t1, ac: 1 } },
    { id: 'apt', X: 262, Y: 166, k: 10000 + 360 + 216 - 40, o: { w: 100, d: 50, h: 96, ramp: GREYB, fl: 16, seed: 16, apt: 1, tank: 1 } }
  ];
  var HOUSES = [
    { id: 'h1', X: -60, Y: 278, o: { w: 50, d: 34, h: 20, ramp: CREAMB, seed: 21, roof: R.blue } },
    { id: 'h2', X: 14, Y: 274, o: { w: 56, d: 36, h: 24, ramp: WALLB, seed: 22, roof: R.red } },
    { id: 'h3', X: 96, Y: 278, o: { w: 50, d: 34, h: 20, ramp: CREAMB, seed: 23, roof: TEAL } },
    { id: 'h4', X: 170, Y: 274, o: { w: 60, d: 36, h: 26, ramp: BRICK, seed: 24, roof: R.slate } },
    { id: 'h5', X: -140, Y: 280, o: { w: 50, d: 34, h: 20, ramp: WALLB, seed: 25, roof: R.amber } },
    { id: 'h6', X: -230, Y: 272, o: { w: 60, d: 40, h: 24, ramp: CREAMB, seed: 26, roof: R.red } },
    { id: 'h7', X: -120, Y: 340, o: { w: 56, d: 36, h: 22, ramp: BRICK, seed: 27, roof: R.slate } },
    { id: 'h8', X: -36, Y: 338, o: { w: 50, d: 34, h: 20, ramp: WALLB, seed: 28, roof: R.blue } },
    { id: 'h9', X: -300, Y: 330, o: { w: 60, d: 36, h: 24, ramp: CREAMB, seed: 29, roof: TEAL } },
    { id: 'h10', X: -210, Y: 344, o: { w: 50, d: 34, h: 20, ramp: WALLB, seed: 30, roof: R.red } }
  ];
  var YARD_TREES = [[150, 34, 1], [214, -6, 0], [290, 44, 1], [360, 0, 0], [430, 50, 1], [-30, -30, 0], [66, -40, 1], [126, -36, 0], [-150, 248, 1], [124, 236, 0], [-60, 250, 0], [250, 250, 1], [-260, 252, 0], [-420, 180, 1], [-380, 260, 0], [-200, -30, 1], [-300, -20, 0], [520, 20, 1]];
  function outside(o) {
    var Q = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: outer(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); };
    BUILD.forEach(function (b) { Q(b.id, function (se, nt) { return bldgSpr(b.o, se, nt); }, b.X, b.Y, b.k); });
    HOUSES.forEach(function (h) { Q(h.id, function (se, nt) { return houseSpr(h.o, se, nt); }, h.X, h.Y, 10000 + h.X + h.Y + 40); });
    YARD_TREES.forEach(function (t, i) { var behind = t[1] < SA && (t[0] < 0 || t[1] < 0) && t[0] < RW + 20; Q('treeY' + i, function (se) { return treeSpr(!!t[2], se, i); }, t[0], t[1], (behind ? -1500 : band(t[1])) + t[0] + t[1] + 3, t[2] ? [11, 4] : [7, 3]); });
    STREET_TREES.forEach(function (t, i) { Q('treeS' + i, function (se) { return treeSpr(i % 3 === 0, se, i + 1); }, t[0] - 1, t[1] - 1, band(t[1]) + t[0] + t[1] + 3, [8, 3]); });
    LAMPS.forEach(function (l, i) { Q('lamp' + i, lampSpr, l[0], l[1] - 5, band(l[1]) + l[0] + l[1] + 1, [3, 1]); });
    Q('stop', busStopSpr, STOPX, 92, 5000 + STOPX + 92 + 10, null);
    Q('stopbin', function () { return binSpr(); }, STOPX - 8, 96, 5000 + STOPX + 90, [3, 1]);
    Q('postbox', function () { return postboxSpr(); }, 186, 141, 5000 + 186 + 144, [4, 2], { tap: CRITTERS.poke('page', 'mail') });
    Q('sigA', function (se, nt) { return signalSpr(nt); }, CW0 - 4, 104, 5000 + CW0 + 100, [2, 1]);
    Q('sigB', function (se, nt) { return signalSpr(nt); }, CW1 + 2, 139, 5000 + CW1 + 141, [2, 1]);
    for (var f = 0; f < 4; f++) Q('fence' + f, function (se) { return fenceSpr(100, se); }, 120 + f * 102, 87, 4000 + f, null);
    Q('gateA', gateSpr, 108, 84, 4000 - 1, [5, 2]);
    Q('fenceL', function (se) { return fenceSpr(100, se); }, -460, 87, 3990, null);
    Q('slide', slideSpr, 250, 56, 250 + 56 + 10, [10, 3], { tap: CRITTERS.poke('pop', 'laugh') });
    Q('benchY', benchSpr, 186, 66, 186 + 66 + 8, [6, 2]);
    Q('bedA', function (se) { return flowerBed(90, se); }, 4, -26, -1600, null);
    Q('bedB', function (se) { return flowerBed(60, se); }, 152, 76, 152 + 76 + 30, null);
    Q('bedC', function (se) { return flowerBed(50, se); }, -4, 238, 10000 + 236 + 20, null);
    Q('parkTree', function (se) { return treeSpr(true, se, 7); }, -64, 52, -2400, [11, 4]);
    Q('parkBed', function (se) { return flowerBed(40, se); }, -96, 76, -2390, null);
    Q('parkBench', benchSpr, -40, 64, -2380, [6, 2]);
    Q('parasol', parasolSpr, 214, 178, 10000 + 214 + 186, [9, 3]);
    Q('vend', function (se, nt) { return vendSpr(nt); }, 206, 166, 10000 + 206 + 170, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('carP1', function (se, nt) { return carSpr(R.blue, nt); }, -204, 172, 10000 - 1900, [10, 4]);
    Q('carP2', function (se, nt) { return carSpr(WHITE, nt); }, -182, 206, 10000 - 1890, [10, 4]);
    Q('carP3', function (se, nt) { return carSpr(R.red, nt); }, -40, 248, 10000 - 40 + 248, [10, 4]);
  }
  /* ---------- 강사 장면에서 가져온 소품 ---------- */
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
  function rackSpr(frame) {
    var P = new ISO.Painter(90);
    [[0, 0], [0, 5], [26, 0], [26, 5]].forEach(function (p) { P.box(p[0], p[1], 0, 1, 1, 18, MET, { noHL: true }); });
    P.box(0, 0, 18, 27, 1, 1, MET, { noHL: true }); P.box(0, 5, 18, 27, 1, 1, MET, { noHL: true });
    var sw = frame ? 1 : 0;
    // 수건, 티셔츠, 양말 세 켤레
    P.box(2, 0, 9, 7, 1, 9, R.red, { paint: function (f, u, v) { return f === 'top' ? null : ((v % 3 === 0) ? C.white : null); } });
    P.box(11, 5, 8, 8, 1, 10, R.blue, { paint: function (f, u, v) { return (v > 6 && (u < 2 || u > 5)) ? null : null; } });
    [[16, 0, R.amber], [19, 0, R.green], [22, 5, { hl: C.white, top: C.white, left: C.white, right: C.slate5, line: C.slate3 }], [24, 5, R.amber]].forEach(function (s, i) {
      var dz = (i + sw) % 2;
      P.box(s[0], s[1], 13 - dz, 1, 1, 5, s[2], { noHL: true });
      P.box(s[0], s[1], 13 - dz, 2, 1, 1, s[2], { noHL: true });
    });
    return P.sprite();
  }
  function waterSpr() {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 8, 8, 16, WHITE, { paint: function (f, u, v) { if (f === 'right' && v === 10 && (u === 2 || u === 5)) return u === 2 ? C.red2 : C.blue2; if (f === 'right' && v > 4 && v < 8 && u > 1 && u < 7) return C.slate4; return null; } });
    P.box(1, 1, 16, 6, 6, 7, R.blue, { paint: function (f, u, v) { return f !== 'top' && (v + u) % 4 === 0 ? C.blue3 : null; } });
    return P.sprite();
  }
  function shoeMat() {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 10, 14, 1, R.green, { paint: function (f, u, v) { return f === 'top' && (u + v) % 3 === 0 ? C.leaf1 : null; } });
    P.box(2, 2, 1, 2, 4, 2, R.dark); P.box(5, 3, 1, 2, 4, 2, R.dark);  // 낡은 운동화 한 켤레
    return P.sprite();
  }
  function mugSpr(frame) {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 3, 3, 5, TEAL, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.white : null; } });
    P.box(0, 0, 5, 3, 3, 1, MET);
    if (frame !== undefined) { P.dot(1 + frame, 1, 8, C.white); P.dot(1, 1 + frame, 10, C.slate6); }
    return P.sprite();
  }
  /* 탈것·계절 소품(옆에서 본 도트) */
  function bikeSpr() {
    return ISO.grid(['............kk...', '..kkkk......kk...', '...kk......k.....', '...krrrrrrrk.....', '..krk....krk.....', '.kkkkk..kkkkk....', 'kwk.rkkkk.kwk.k..', 'kwskkk...kwskk...', 'kwwk.....kwwk....', '.kk.......kk.....'],
      { k: C.night0, r: C.red2, w: C.slate5, s: C.slate3 }, 8, 9);
  }
  function scooterSpr() {
    return ISO.grid(['..kk..........', '...k..........', '...k..........', '...ak.........', '...ak..kkkkk..', '...aakkAAAAAk.', '..kaaaaaaaaak.', '.kkk.kkkk.kkk.', 'k.s.k....k.s.k', '.kkk......kkk.'],
      { k: C.night0, a: C.amb1, A: C.amb2, s: C.slate4 }, 7, 9);
  }
  function snowmanSpr() {
    return ISO.grid(['..kkkkk..', '..kKKKk..', '.kkkkkkk.', '..kwwwk..', '.kwkwkwk.', '.kwwawwk.', '..kwwwk..', '.kwrrrwk.', 'kwwkwwwwk', 'kwwwwwwwk', 'kwwkwwwwk', 'kwwwwwwwk', '.kwwwwwk.', '..kkkkk..'],
      { k: C.night0, K: C.slate2, w: C.white, a: C.amb1, r: C.red1 }, 4, 13);
  }
  function leafPileSpr() {
    return ISO.grid(['....kkkk.....', '..kkarOrakk..', '.karOaraOrak.', 'kaOraOarOraOk', '.kkkkkkkkkkk.'],
      { k: C.wood0, a: C.amb1, O: C.amb2, r: C.red2 }, 6, 4);
  }
  function melonSpr() {
    return ISO.grid(['..kkkkk..', '.kgGgGgk.', 'kGgGgGgGk', 'krrrrrrrk', '.kRkRkRk.', '..kkkkk..'],
      { k: C.night0, g: C.leaf1, G: C.leaf2, r: C.red2, R: C.pink }, 4, 5);
  }
  function kiteSpr() {
    return ISO.grid(['...k...', '..kak..', '.kaAak.', 'kaAAAak', '.krRrk.', '..krk..', '...k...', '....k..', '...r...', '....k..', '.....r.'],
      { k: C.night0, a: C.amb1, A: C.amb3, r: C.red1, R: C.red2 }, 3, 10);
  }
  function plantSpr(size) {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 4, 4, 4, R.amber, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.amb3 : null; } });
    var rows = size > 1 ? ['.k.k.k.', 'kGkgkGk', 'kgGHGgk', '.kGgGk.', 'kgGkGgk', '.kgGgk.', '..kgk..'] : size > 0 ? ['.k.k.', 'kGkGk', 'kgHgk', '.kgk.'] : ['.k.', 'kGk', '.k.'];
    var s = ISO.grid(rows, { k: C.leaf0, g: C.leaf1, G: C.leaf2, H: C.leaf3 });
    P.b.blit(s, P.ox - (s.w >> 1) + 1, P.oy - 5 - s.h + 1);
    return P.sprite();
  }
  function plannerFn(u, v, W, H) { // 벽 일정표: 칸마다 색 자석
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (v >= H - 3) return TL.t1;
    if (u % 3 === 0 || v % 3 === 0) return C.slate5;
    var h = hash(u >> 1, v >> 1);
    if (h < 0.35) return [C.red2, C.amb2, C.blue2, C.leaf2, C.pink][Math.floor(h * 14) % 5];
    return C.white;
  }
  function balloonSpr(frame, cols) {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 2, 2, 2, R.dark);
    cols.forEach(function (c, i) {
      var dx = (i - 1) * 3, z = 20 + (i === 1 ? 4 : 0) + ((frame + i) % 2);
      P.box(dx, 0, 2, 1, 1, z - 2, { hl: C.slate5, top: C.slate5, left: C.slate5, right: C.slate4, line: C.slate4 }, { noHL: true, noLine: true });
      P.box(dx - 1, -1, z, 3, 3, 4, c);
    });
    return P.sprite();
  }
  function boothSpr() {
    var P = new ISO.Painter(110);
    P.box(0, 0, 0, 30, 8, 10, TEAL, { paint: function (f, u, v) { if (f === 'left' && v < 8 && v > 1 && u % 10 > 2 && u % 10 < 8) return v === 4 ? C.amb3 : C.white; return null; } });
    P.box(0, 0, 10, 30, 8, 1, WHITE);
    for (var i = 0; i < 4; i++) P.box(3 + i * 6, 2, 11, 4, 3, 1 + (i % 2), i % 2 ? R.amber : PAPER);
    return P.sprite();
  }
  function boothBack() { // 부스 뒤 큰 판: 청록 바탕에 책·블록 그림(글자 없음)
    var P = new ISO.Painter(120);
    P.box(0, 0, 0, 1, 1, 34, R.dark, { noHL: true }); P.box(40, 0, 0, 1, 1, 34, R.dark, { noHL: true });
    P.box(1, 0, 8, 39, 1, 26, TEAL, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (v > 20 && v < 24 && u > 3 && u < 35 && (u % 4)) return C.white;
      var dx = u - 10, dy = v - 10; if (dx * dx + dy * dy < 30) return dx * dx + dy * dy < 12 ? C.amb3 : C.amb2;
      if (u > 18 && u < 34 && v > 5 && v < 16) { var c = ((u - 19) >> 2) + ((v - 6) >> 2) * 4; return (u - 19) % 4 === 3 || (v - 6) % 4 === 3 ? TL.t1 : [C.red2, C.blue3, C.leaf3, C.amb3, C.pink][c % 5]; }
      if (v === 2 || v === 3) return TL.t0;
      return null;
    } });
    return P.sprite();
  }
  function bannerStand(col) {
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 1, 1, 30, R.dark, { noHL: true }); P.box(12, 0, 0, 1, 1, 30, R.dark, { noHL: true });
    P.box(1, 0, 10, 11, 1, 20, col, { paint: function (f, u, v) { if (f === 'left') { if (v > 14 && v < 18 && u > 1 && u < 10) return C.white; if (v > 4 && v < 12 && u > 2 && u < 9) return (u + v) % 3 ? C.amb3 : C.white; } return null; } });
    return P.sprite();
  }
  function wreathSpr(col) {
    var P = new ISO.Painter(70);
    P.box(-2, 0, 0, 1, 1, 14, R.wood, { noHL: true }); P.box(2, 0, 0, 1, 1, 14, R.wood, { noHL: true }); P.box(0, 3, 0, 1, 1, 14, R.wood, { noHL: true });
    var s = ISO.grid(['...kkkkk...', '..kpwpwpk..', '.kpwprpwpk.', 'kwprrrrrpwk', 'kpwrryrrwpk', 'kwprrrrrpwk', '.kpwprpwpk.', '..kpwpwpk..', '...kkgkk...', '....kgk....', '.....l.....', '.....l.....', '.....l.....'], { k: C.leaf0, p: C.pink, w: C.white, r: col, y: C.amb3, g: C.leaf1, l: C.white });
    P.b.blit(s, P.ox - (s.w >> 1), P.oy - 14 - s.h + 4);
    return P.sprite();
  }
  function plaqueSpr() {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 6, 3, 1, R.darkwood); P.box(1, 1, 1, 4, 1, 7, R.amber, { paint: function (f, u, v) { return f === 'left' && v > 1 && v < 5 && u > 0 && u < 3 ? C.cream : null; } });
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
    if (tooSmall(W, H)) return camFor(W, H, DEF._focusPt || SP.dev_desk);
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
  var PC = {};
  function withHead(body, rows) {
    var h = ISO.grid(rows, HMAP), s = { w: body.w, h: body.h, d: new Uint32Array(body.d), ax: body.ax, ay: body.ay, cut: body.cut };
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
  function nearest(list, a) { var best = null, bd = 1e9; (list || []).forEach(function (k) { if (k.hidden) return; var d = Math.abs(k.X - a.X) + Math.abs(k.Y - a.Y); if (d < bd) { bd = d; best = k; } }); return best; }
  function vehicles(host, now, dt) {
    var bus = host.bus, stopAt = STOPX - 8;
    if (bus.mode === 'drive') {
      var before = bus.X; bus.X += bus.speed * dt;
      if (before < stopAt && bus.X >= stopAt) { bus.X = stopAt; bus.mode = 'stop'; bus.t = now + (bus.gag ? 900 : 2400); }
      if (bus.X > 820) { bus.mode = 'gap'; bus.t = now + 3000 + Math.random() * 5000; bus.gag = false; }
    } else if (bus.mode === 'stop') { if (now > bus.t) { bus.mode = 'drive'; bus.X += 1; } }
    else if (bus.mode === 'gap') { if (now > bus.t) { bus.mode = 'drive'; bus.X = -600; } }
    var B = host._busO; if (B) { B.X = Math.round(bus.X); B.hidden = bus.mode === 'gap'; B.key = 5000 + B.X + 23 + 110 + 6; }
    var car = host.car; car.X -= car.speed * dt; if (car.X < -640) car.X = 760 + Math.random() * 400;
    var Cc = host._carO; if (Cc) { Cc.X = Math.round(car.X); Cc.key = 5000 + Cc.X + 11 + 124 + 4; }
  }
  function passers(host, now, dt) {
    (host.passers || []).forEach(function (w) {
      if (w.target) return;
      if (w.wait > 0) return;
      if (Math.abs(w.X - w.to) < 2) { w.hidden = true; w.X = w.from; w.wait = 2000 + Math.random() * 6000; return; }
      w.hidden = false; Walker.prototype.go.call(w, w.to, w.Y);
    });
  }

  /* =====================================================================
     「첫 출시」 전용: 자취방(늘 있음) + 큰 방(낮 직장 사무실 → 공유 작업실 → 개인 작업실·팀 스튜디오·게임 회사 개발실)
     ===================================================================== */
  function tierOf(st) { var s = st && st.stage || 0; return s >= 6 ? 2 : s >= 3 ? 1 : 0; }
  function pathOf(st) { var p = st && st.path; return p === 'studio' || p === 'company' ? p : 'solo'; }
  function jobOf(st) { var j = st && st.job; return j === 'part' || j === 'full' ? j : 'work'; }
  function roomKind(st) { var t = tierOf(st); if (t === 0) return jobOf(st) === 'full' ? 'empty' : 'office'; if (t === 1) return 'cowork'; return pathOf(st); }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  var FLOORB = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var FABRIC = { hl: C.slate5, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 };
  var PLUMB = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night2, line: C.night0 };

  /* ---------- 화면 그림: fn(u 오른쪽, v 위쪽, W, H) ---------- */
  function scrOff(u, v) { return ((u - v + 30) % 7 === 0) ? C.night2 : C.night1; }
  function scrCode(seed, red) {
    return function (u, v, W, H) {
      var r = H - 1 - v;
      if (r % 2 === 1) return C.night1;
      var line = r >> 1, ind = Math.floor(hash(line, seed) * 3), len = 2 + Math.floor(hash(seed, line + 7) * (W - 3));
      if (red && line === 1) return (u >= ind && u < ind + len) ? C.white : C.red1;
      if (u < ind || u >= ind + len) return C.night1;
      return u === ind ? C.amb3 : (hash(u, line + seed) < 0.3 ? C.blue3 : C.mint);
    };
  }
  function scrChat(fr) {
    return function (u, v, W, H) {
      if (v === 0) return u === W - 1 ? C.mint : C.white;                       // 입력 칸
      var r = H - 1 - v;
      if (r === 0) return C.plum;                                                // 도구 창 띠
      if ((r - 1) % 2 === 1) return C.slate6;
      var row = (r - 1) >> 1, mine = (row + fr) % 2 === 0, len = 2 + ((row * 5 + fr) % Math.max(2, W - 3));
      if (mine) return u >= W - len ? C.amb3 : C.slate6;
      return u < len ? C.lilac : C.slate6;
    };
  }
  function scrGame(fr) {
    return function (u, v, W, H) {
      if (v === 0) return C.wood2;
      if (v === 1) return C.leaf2;
      var px = (fr % Math.max(2, W - 2)), py = 2 + ((fr % 4 === 1 || fr % 4 === 2) ? 1 : 0);
      if (u >= px && u < px + 2 && v >= py && v < py + 2) return v === py + 1 ? C.red2 : C.night1;
      if (v === 3 && u >= W - 3) return C.wood3;
      if (v === H - 2 && u === W - 2 && fr % 2) return C.amb3;
      if (v === H - 1 && hash(u + fr, 3) < 0.25) return C.white;
      return v > H - 3 ? C.blue3 : C.blue2;
    };
  }
  function scrWeb(fr) {
    var g = scrGame(fr);
    return function (u, v, W, H) {
      var r = H - 1 - v, half = (W >> 1) + 1;
      if (r === 0) return u === 0 ? C.red2 : u === 1 ? C.amb2 : u === 2 ? C.mint : C.slate4;
      if (u < half && v > 0) return g(u, v - 1, half, H - 2);
      if (v === 0) return u > half && u < half + 3 ? C.amb2 : C.white;              // 놀이 단추
      if (u > half && r % 2 === 0) return r === 2 ? C.night2 : C.slate4;
      return C.white;
    };
  }
  function scrGraph(fr) {
    return function (u, v, W, H) {
      var k = 0.5 + 0.5 * ((fr % 4) / 3), hgt = Math.max(1, Math.round((u + 1) / W * (H - 1) * k));
      if (v === 0) return C.slate3;
      if (v <= hgt && u % 2 === 0) return u >= W - 2 ? C.amb3 : C.mint;
      return C.night1;
    };
  }
  function scrSheet(u, v, W, H) { if (v === H - 1) return C.leaf1; if (u % 3 === 0 || v % 2 === 0) return C.slate5; return hash(u, v) < 0.18 ? C.blue3 : C.white; }
  function scrArt(u, v, W, H) { var d = (u - 3) * (u - 3) + (v - 3) * (v - 3); if (d < 5) return d < 2 ? C.amb3 : C.pink; if ((u + v * 2) % 7 === 0) return C.lilac; return C.cream; }
  function scrFor(m, f) {
    if (m === 'chat') return scrChat(f >> 1);
    if (m === 'game') return scrGame(f);
    if (m === 'err') return scrCode(5, true);
    if (m === 'web') return scrWeb(f);
    if (m === 'graph') return scrGraph(f >> 1);
    if (m === 'code') return scrCode(2 + (f >> 2), false);
    return scrOff;
  }

  /* 모니터: axis 'Y' 는 +Y 쪽을 보는 화면(앞면 'left'), 'X' 는 +X 쪽(앞면 'right') */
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
  function lapSpr(scr) {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 9, 6, 1, MET, { paint: function (f, u, v) { return f === 'top' && v > 1 && v < 5 && u > 0 && u < 8 && (u + v) % 2 ? C.slate5 : null; } });
    P.box(0, 0, 1, 9, 1, 7, MET, { paint: function (f, u, v) { if (f !== 'left' || u < 1 || u > 7 || v < 1 || v > 5) return null; return scr(u - 1, v - 1, 7, 5); } });
    P.dot(4, 0, 8, C.white);
    return P.sprite();
  }
  function lapClosed() { var P = new ISO.Painter(40); P.box(0, 0, 0, 9, 6, 2, MET, { paint: function (f, u, v) { return f === 'top' && u === 4 && v === 3 ? C.white : null; } }); return P.sprite(); }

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
  function mgrDesk() { // 윤 팀장 자리: 사람은 −X 쪽에 앉아 +X 쪽을 본다(화면 뒤가 보임)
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
  function cwTable(scrA, scrB) { // 공유 작업실 긴 책상: 화면 둘이 +X 쪽을 본다
    var P = new ISO.Painter(110);
    [[0, 0], [8, 0], [0, 25], [8, 25]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 11, MET, { noHL: true }); });
    P.box(0, 0, 11, 9, 26, 2, WHITE);
    monitorOn(P, 1, 2, 13, 9, 7, 'X', scrA);
    monitorOn(P, 1, 15, 13, 9, 7, 'X', scrB);
    P.box(4, 11, 13, 4, 3, 2, R.amber); P.box(5, 22, 13, 3, 2, 3, WHITE, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? TL.t2 : null; } });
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
  function deviceShelf(len) {
    var P = new ISO.Painter(PS(9, len, 40));
    P.box(0, 0, 0, 9, len, 30, MET, { paint: function (f, u, v) {
      if (f !== 'right') return null;
      var sh = v % 10; if (sh === 0 || sh === 9) return C.slate3;
      if (u === 0 || u === len - 1) return C.slate3;
      var row = Math.floor(v / 10), cell = Math.floor(u / 5), cu = u % 5, kind = Math.floor(hash(cell, row + 3) * 4);
      if (sh > 7 || cu === 0) return C.slate2;
      if (kind === 0) { if (cu > 1 && cu < 4 && sh > 1 && sh < 7) return sh === 6 || sh === 2 ? C.night1 : C.blue2; return C.slate2; }
      if (kind === 1) { if (sh > 1 && sh < 6) return sh === 5 || cu === 4 ? C.night1 : C.blue3; return C.slate2; }
      if (kind === 2) { if (sh > 1 && sh < 4) return cu === 2 ? C.night0 : [C.red2, C.blue2, C.leaf2, C.amb2][(cell + row) % 4]; return C.slate2; }
      if (sh > 1 && sh < 4) return cu === 3 && sh === 3 ? C.mint : C.night2; return C.slate2;
    } });
    return P.sprite();
  }
  function arcadeSpr(fr) {
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 10, 9, 14, PLUMB, { paint: function (f, u, v) { if (f === 'left' && v > 9 && v < 12 && u > 1 && u < 8) return u % 2 ? C.red2 : C.amb2; if (f === 'left' && v < 8 && v > 2 && u > 2 && u < 7) return v === 5 ? C.amb3 : C.night1; return null; } });
    P.box(0, 0, 14, 10, 6, 14, PLUMB, { paint: function (f, u, v) {
      if (f === 'left') { if (v >= 11) return v === 12 ? C.amb3 : C.amb2; if (u > 0 && u < 9 && v > 0 && v < 10) return scrGame(fr)(u - 1, v - 1, 8, 9); }
      if (f === 'right' && v > 2 && v < 12 && (u + v) % 4 === 0) return C.lilac;
      return null;
    } });
    return P.sprite();
  }
  function padCase(len) {
    var P = new ISO.Painter(PS(len, 8, 30)), cols = [C.red2, C.blue2, C.leaf2, C.amb2, C.lilac, C.white];
    P.box(0, 0, 0, len, 8, 6, R.darkwood);
    P.box(0, 0, 6, len, 8, 16, { hl: C.white, top: C.blue3, left: C.blue3, right: C.blue2, line: C.slate2 }, { paint: function (f, u, v) {
      if (f === 'top') return (u + v) % 7 === 0 ? C.white : C.blue3;
      if (f !== 'left') return null;
      if (v === 7 || v === 0 || v === 15) return C.slate4;
      var cell = Math.floor(u / 6), cu = u % 6, row = v > 7 ? 1 : 0, sv = v - (row ? 8 : 1);
      if (cu > 0 && cu < 5 && sv > 0 && sv < 4) { if (sv === 2 && (cu === 1 || cu === 4)) return C.night0; return cols[(cell * 2 + row) % 6]; }
      return ((u - v + 40) % 9 < 1) ? C.white : C.blue3;
    } });
    return P.sprite();
  }
  function beanSpr(col) { var P = new ISO.Painter(50), c = col || PLUMB; P.box(0, 0, 0, 10, 9, 4, c); P.box(1, 6, 4, 8, 3, 4, c); return P.sprite(); }
  function consoleSpr(fr, onS) { // 낮은 장 위의 화면과 게임기
    var P = new ISO.Painter(80);
    P.box(0, 0, 0, 18, 7, 6, R.wood, { paint: function (f, u, v) { return f === 'left' && v === 3 && (u === 5 || u === 12) ? C.wood1 : null; } });
    monitorOn(P, 1, 1, 6, 12, 9, 'Y', onS ? scrGame(fr) : scrOff);
    P.box(14, 2, 6, 3, 4, 2, WHITE, { paint: function (f, u, v) { return f === 'left' && u === 1 && v === 1 ? C.mint : null; } });
    return P.sprite();
  }
  function boxesSpr(n) {
    var P = new ISO.Painter(90), tape = [C.sand1, C.amb2, C.red2];
    var put = function (x, y, z, w, d, h, i) { P.box(x, y, z, w, d, h, BOX, { paint: function (f, u, v) { if (f === 'top' && u === (w >> 1)) return tape[i % 3]; if (f === 'left' && u === (w >> 1)) return C.sand1; return null; } }); };
    put(0, 0, 0, 12, 10, 8, 0); if (n > 1) put(1, 11, 0, 11, 9, 7, 1); if (n > 2) put(1, 1, 8, 10, 8, 6, 2);
    return P.sprite();
  }
  function ladderSpr() {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 1, 1, 22, R.amber, { noHL: true }); P.box(0, 6, 0, 1, 1, 22, R.amber, { noHL: true });
    for (var z = 4; z < 22; z += 5) P.box(0, 1, z, 1, 5, 1, R.amber, { noHL: true });
    P.box(-5, 0, 0, 1, 1, 18, MET, { noHL: true }); P.box(-5, 6, 0, 1, 1, 18, MET, { noHL: true });
    return P.sprite();
  }
  function drawerPrinter(k, up, bl) { // 서랍장 위 작은 프린터와 공유기
    var P = new ISO.Painter(90);
    P.box(0, 0, 0, 12, 10, 10, R.wood, { paint: function (f, u, v) { if (f === 'left') { if (v === 3 || v === 7) return C.wood1; if (u === 6 && (v === 1 || v === 5 || v === 9)) return C.wood4; } return null; } });
    P.box(0, 1, 10, 8, 8, 4, WHITE, { paint: function (f, u, v) { if (f === 'left' && v === 2 && u > 0 && u < 7) return C.slate5; if (f === 'top' && v < 2) return C.slate4; return null; } });
    P.box(1, 1, 14, 6, 2, 2, PAPER);
    if (k > 0) P.box(1, 9, 11, 6, Math.min(4, k + 1), 1, PAPER, { paint: function (f, u, v) { return f === 'top' && v === 1 && u > 0 && u < 5 ? C.slate4 : null; } });
    if (up) {
      P.box(9, 3, 10, 3, 5, 2, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 1 && u > 0 ? (bl ^ (u & 1) ? C.mint : C.slate2) : null; } });
      P.box(9, 3, 12, 1, 1, 4, R.dark, { noHL: true }); P.box(11, 7, 12, 1, 1, 4, R.dark, { noHL: true });
    }
    return P.sprite();
  }
  function bookShelf(len) {
    var P = new ISO.Painter(PS(9, len, 40)), bk = [C.red1, C.blue1, C.amb2, C.leaf1, C.plum, C.cream, TL.t1];
    P.box(0, 0, 0, 9, len, 26, R.darkwood, { paint: function (f, u, v) {
      if (f !== 'right') return null;
      var sh = v % 9; if (sh === 0 || u === 0 || u === len - 1) return C.wood1;
      var row = Math.floor(v / 9);
      if (row === 2 && sh < 4) { var c = Math.floor(u / 4); if (u % 4 === 0) return C.wood0; return sh === 2 && u % 4 === 2 ? C.night0 : [C.red2, C.blue2, C.leaf2, C.amb2][c % 4]; } // 패드
      var hgt = 4 + Math.floor(hash(u >> 1, row) * 4);
      if (sh <= hgt) return ((u >> 1) % 5 === 4) ? C.wood0 : bk[((u >> 1) + row * 3) % bk.length];
      return C.wood0;
    } });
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
  function lampSpr2(lit) {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 3, 3, 1, R.dark); P.box(1, 1, 1, 1, 1, 9, R.dark, { noHL: true }); P.box(1, 1, 10, 5, 1, 1, R.dark, { noHL: true });
    P.box(4, 0, 7, 4, 3, 3, R.amber, { paint: function (f, u, v) { return f !== 'top' && v === 0 ? (lit ? C.amb3 : C.cream) : null; } });
    return P.sprite();
  }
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
  function usbSpr() { var P = new ISO.Painter(24); P.box(0, 0, 0, 3, 1, 1, R.amber, { noHL: true }); P.dot(3, 0, 0, C.slate4); return P.sprite(); }
  function padsSpr() {
    return ISO.grid(['.kkk.kkk.', 'kbbbkrrrk', 'kbkbkrkrk', '.kkk.kkk.'], { k: C.night0, b: C.blue2, r: C.red2 }, 4, 3);
  }
  function phoneStand(fr) {
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 5, 3, 1, MET);
    [0, 2, 4].forEach(function (x, i) { P.box(x, 1, 1, 1, 1, 5, R.dark, { paint: function (f, u, v) { return f !== 'top' && v > 0 && v < 4 ? ((fr + i) % 3 === 0 ? C.mint : C.blue2) : null; } }); });
    return P.sprite();
  }
  function headsetSpr() {
    return ISO.grid(['..kkkk..', '.k....k.', 'k......k', 'kr....rk', 'kk....kk'], { k: C.night0, r: C.red2 }, 4, 4);
  }
  function pcSpr(fr) {
    var P = new ISO.Painter(50), cols = [C.lilac, C.blue2, C.mint, C.amb2];
    P.box(0, 0, 0, 5, 9, 14, R.dark, { paint: function (f, u, v) { if (f === 'left' && u === 1 && v > 1 && v < 13) return cols[(v + fr) % 4]; if (f === 'left' && u === 3 && v === 11) return C.white; if (f === 'right' && v > 3 && v < 11 && u > 1 && u < 7) return (u + v) % 2 ? C.slate1 : cols[fr % 4]; return null; } });
    return P.sprite();
  }
  function wbStand(bug) {
    var P = new ISO.Painter(70);
    [0, 13].forEach(function (x) { P.box(x, -1, 0, 1, 3, 1, R.dark); P.box(x, 0, 1, 1, 1, 9, MET, { noHL: true }); });
    P.box(0, 0, 9, 14, 1, 13, WHITE, { paint: function (f, u, v) {
      if (f !== 'left') return null;
      if (u === 0 || u === 13 || v === 0 || v === 12) return C.slate3;
      if (bug && v % 2 === 0 && v > 1 && v < 11 && u > 1 && u < 11) return u === 2 ? (v === 4 ? C.mint : C.red2) : (u < 4 + ((v * 3) % 7) ? C.slate3 : null);
      if (!bug && ((u === 3 && v > 3 && v < 9) || (v === 4 && u > 3 && u < 9) || (u === 9 && v > 4 && v < 10))) return C.blue1;
      return null;
    } });
    P.box(0, 0, 8, 14, 2, 1, MET);
    return P.sprite();
  }

  /* ---------- 벽 그림 ---------- */
  function calFn(u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2; if (v >= H - 3) return C.red2; if (v < H - 4 && u % 2 === 1 && v % 2 === 1) return (u + v) % 6 === 0 ? C.red1 : C.slate3; return C.white; }
  function chartFn(u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2; if (v === H - 2) return C.blue1; var c = Math.floor((u - 2) / 3), hh = [4, 6, 5, 8, 7, 10][c % 6]; if (u > 1 && (u - 2) % 3 < 2 && v > 1 && v < 2 + hh && c < 6) return c === 5 ? C.amb2 : C.blue2; return C.white; }
  function wbFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    if (v === 1) return C.slate4;
    if (v === 2 && u > 2 && u < 8) return [C.red2, C.blue1, C.leaf1][u % 3];
    if ((u === 4 && v > 8 && v < 18) || (v === 9 && u > 4 && u < 14) || (u === 14 && v > 9 && v < 20)) return C.slate5;
    return C.white;
  }
  function screenWallFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    if (v === 1 || u === 1 || u === W - 2 || v === H - 2) return C.slate1;
    return scrGame(3)(u - 2, v - 2, W - 4, H - 4);
  }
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
  function neonFn(u, v, W, H) { // 패드 모양 네온(글자 없음)
    var dx = Math.abs(u - (W >> 1)), ring = (v === 2 || v === H - 3) && dx < 8 || (dx === 8 && v > 2 && v < H - 3) || (dx === 9 && v > 3 && v < H - 4);
    if (ring) return C.lilac;
    if ((v === 6 && u > 3 && u < 8) || (u === 5 && v > 4 && v < 9)) return C.mint;
    if ((u === W - 6 && v === 7) || (u === W - 8 && v === 5)) return C.pink;
    return null;
  }
  function postitFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var cx = Math.floor((u - 1) / 5), cy = Math.floor((v - 1) / 5), lu = (u - 1) % 5, lv = (v - 1) % 5, h = hash(cx, cy + 9);
    if (h < 0.78 && lu < 4 && lv < 4) { if (lv === 2 && lu > 0 && lu < 3) return C.slate3; return [C.amb3, C.pink, C.leaf3, C.blue3][Math.floor(h * 13) % 4]; }
    return hash(u, v) < 0.3 ? C.sand1 : C.sand2;
  }
  function bugFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    if (v === 1) return C.slate4;
    var r = H - 2 - v;
    if (r === 1 && u > 1 && u < W - 2) return u < 6 ? C.red2 : null;
    if (r > 2 && r % 3 === 0 && u > 1 && u < W - 2) {
      var done = hash(r, 4) < 0.4;
      if (u === 2) return done ? C.mint : C.red2;
      if (u > 3 && u < 6 + Math.floor(hash(r, 2) * (W - 9))) return done ? C.slate5 : C.slate2;
    }
    return C.white;
  }
  function wishFn(k) {
    return ISO.framedFn(function (u, v, W, H) {
      var hg = Math.round((u + 1) / W * (H - 2) * (0.3 + 0.7 * k));
      if (v === 0) return C.slate4;
      if (v <= hg && u % 2 === 0) return u >= W - 2 ? C.red2 : C.amb2;
      if (u === W - 3 && v === hg + 2) return C.pink;
      return C.white;
    }, C.wood1, C.cream);
  }
  function feedFn(u, v, W, H) { // 댓글 말풍선 판
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var row = Math.floor((v - 1) / 4), lv = (v - 1) % 4, left = row % 2 === 0;
    var x0 = left ? 2 : W - 10, len = 6 + (row % 2);
    if (lv < 3 && u >= x0 && u < x0 + len) { if (lv === 1 && u > x0 && u < x0 + len - 1) return row === 1 ? C.red2 : C.slate4; return C.white; }
    if (lv === 0 && u === (left ? x0 + 1 : x0 + len - 2)) return C.white;
    return hash(u, v) < 0.3 ? C.sand1 : C.sand2;
  }
  var POSTER = [
    { bg: C.blue2, sky: C.blue3, fg: C.red2 }, { bg: C.night2, sky: C.plum, fg: C.amb3 }, { bg: C.leaf1, sky: C.leaf3, fg: C.white },
    { bg: C.red1, sky: C.amb2, fg: C.night1 }, { bg: TL.t1, sky: TL.t2, fg: C.pink }
  ];
  function posterFn(i) {
    var p = POSTER[i % POSTER.length];
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
      if (v >= H - 3) return (u > 1 && u < W - 2 && v === H - 2) ? C.white : p.bg;   // 제목 띠(글자 대신 흰 줄)
      var dx = u - (W >> 1), dy = v - 4;
      if (Math.abs(dx) < 2 && dy >= 0 && dy < 3) return p.fg;
      if (dx === 0 && dy === 3) return C.skin2;
      if (v < 3) return p.bg;
      return v > H - 6 ? p.sky : p.bg;
    };
  }

  /* ---------- 큰 방 껍데기 ---------- */
  function roomFloor(kind) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4, h;
      if (X < 0 || Y < 0) return C.slate4;
      h = hash(X, Y);
      if (kind === 'office') { if (h < 0.05) return C.slate2; return (((X >> 3) + (Y >> 3)) & 1) ? C.slate3 : C.slate4; }
      if (kind === 'empty') {
        var g = function (x0, y0) { return ((X === x0 || X === x0 + 16) && Y >= y0 && Y <= y0 + 16) || ((Y === y0 || Y === y0 + 16) && X >= x0 && X <= x0 + 16); };
        if (g(28, 32) || g(60, 32) || g(28, 58) || g(60, 58)) return C.slate5;
        if (h < 0.015) return C.slate3;
        return smooth(X, Y, 12) > 0.62 ? C.slate5 : C.slate4;
      }
      if (kind === 'cowork') { var plank = Math.floor(Y / 6), off = (plank * 23) % 44; if (Y % 6 === 0 || (X + off) % 44 === 0) return C.wood2; if (h < 0.008) return C.wood1; return plank % 3 === 1 ? C.wood3 : C.wood4; }
      if (kind === 'solo') {
        if (X > 24 && X < 64 && Y > 56 && Y < 84) { var dd = Math.min(X - 25, 63 - X, Y - 57, 83 - Y); return dd === 0 ? C.night0 : dd % 4 < 2 ? C.plum : C.night2; }
        if (X % 5 === 0) return C.wood0; return (Math.floor(X / 5) + (Y >> 4)) % 2 ? C.wood1 : C.wood2;
      }
      if (kind === 'studio') {
        if (X > 24 && X < 60 && Y > 58 && Y < 84) { var e = X === 25 || X === 59 || Y === 59 || Y === 83; return e ? TL.t0 : ((X + Y) % 6 < 3 ? TL.t1 : TL.t2); }
        var pk = Math.floor(Y / 5); if (Y % 5 === 0 || (X + pk * 17) % 36 === 0) return C.wood1; return pk % 2 ? C.wood2 : C.wood3;
      }
      if (X > 84 && X < 100) return (Y & 3) === 0 ? C.blue1 : C.blue2;
      if ((X & 7) === 0 || (Y & 7) === 0) return C.slate4; return (((X >> 3) + (Y >> 3)) & 1) ? C.slate5 : C.slate6;
    };
  }
  function roomDecals(side, kind) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'office' || kind === 'empty') { A(12, 16, 30, 24, blindsFn(se, nt, kind === 'empty')); A(52, 16, 30, 24, blindsFn(se, nt)); if (kind === 'office') A(90, 32, 7, 7, clockFn); }
      else if (kind === 'cowork') A(64, 12, 36, 30, windowFn(se, nt));
      else if (kind === 'solo') A(66, 14, 32, 26, windowFn(se, nt, C.plum));
      else if (kind === 'studio') { A(64, 14, 18, 26, windowFn(se, nt)); A(84, 14, 18, 26, windowFn(se, nt)); }
      else A(62, 10, 40, 32, glassFn(se, nt));
      if (DEF._dress === 'award' || DEF._dress === 'jam') {
        var bc = DEF._dress === 'award' ? C.red1 : TL.t1;
        A(20, 43, 64, 4, function (u, v, W) { if (u === 0 || u === W - 1) return C.amb2; if ((v === 1 || v === 2) && u > 6 && u < W - 6 && (u * 5 + v * 3) % 4) return C.cream; return bc; });
      }
    } else {
      if (kind === 'office') { A(6, 24, 9, 12, calFn); A(42, 22, 22, 16, chartFn); }
      else if (kind === 'empty') { A(42, 22, 22, 16, ghostFn); A(8, 26, 9, 12, ghostFn); }
      else {
        if (kind === 'company') A(54, 16, 32, 28, screenWallFn); else A(54, 14, 30, 24, wbFn);
        if (kind === 'solo') A(18, 33, 30, 13, neonFn);
      }
    }
    return D;
  }
  function roomWallPaint(D, side, kind) {
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u, L = side === 'L';
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (kind === 'office' || kind === 'empty') {
        if (v < 3) return C.slate2;
        if (v < 12) return v === 11 ? C.white : (L ? C.slate4 : C.slate5);
        if (kind === 'empty' && hash(U >> 2, v >> 2) < 0.07) return L ? C.slate4 : C.slate5;
        return L ? C.slate5 : C.slate6;
      }
      if (kind === 'cowork') {
        if (v < 3) return C.slate2;
        if (L) { var row = v >> 2, bu = (U + (row & 1) * 4) % 8; if (v % 4 === 0 || bu === 0) return C.sand1; return hash(U >> 3, row) < 0.3 ? C.red0 : C.red1; }
        return v === WH - 3 ? C.slate4 : C.slate6;
      }
      if (kind === 'solo') { if (v < 8) return v === 7 ? C.wood3 : C.wood1; if (v === WH - 4) return ((U >> 2) & 1) ? C.mint : C.lilac; return L ? C.night1 : C.night2; }
      if (kind === 'studio') { if (v < 14) { if (v === 13) return C.wood4; if (U % 8 === 0) return C.wood1; return L ? C.wood2 : C.wood3; } return L ? C.sand3 : C.cream; }
      if (v < 3) return C.slate3; if (v >= 14 && v < 17) return v === 15 ? TL.t1 : TL.t2; return L ? C.slate6 : C.white;
    };
  }
  function roomShell(kind) {
    var P = new ISO.Painter(440);
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(kind), noHL: true });
    var WR = kind === 'solo' ? R.night : kind === 'studio' ? { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 } : kind === 'cowork' ? { hl: C.white, top: C.slate5, left: C.red1, right: C.red0, line: C.night0 } : { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate2 };
    P.box(-4, -4, 0, RW + 8, 4, WH, WR, { paint: roomWallPaint(roomDecals('R', kind), 'R', kind) });
    P.box(-4, 0, 0, 4, RD + 4, WH, WR, { paint: roomWallPaint(roomDecals('L', kind), 'L', kind) });
    return P.sprite();
  }

  /* ---------- 자취방 껍데기 ---------- */
  function homeFloor(f, u, v) {
    if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
    var X = u - 4, Y = v - 4;
    if (X < 0 || Y < 0) return C.slate4;
    if (X >= 72 && Y >= 46 && Y < 70) return (((X >> 2) + (Y >> 2)) & 1) ? C.slate5 : C.slate6;
    if (X === 71 && Y >= 46 && Y < 70) return C.slate3;
    if (X > 26 && X < 66 && Y > 26 && Y < 56) { if (X === 27 || X === 65 || Y === 27 || Y === 55) return C.blue1; var r = ((X >> 2) + (Y >> 2)) % 3; return r === 0 ? C.blue2 : r === 1 ? C.cream : C.blue3; }
    if (X % 8 === 0) return C.wood3;
    if (hash(X, Y) < 0.01) return C.wood2;
    return ((X >> 3) % 3 === 1) ? C.wood3 : C.wood4;
  }
  function homeDecals(side) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') { A(3, 16, 21, 18, windowFn(se, nt, C.blue2)); A(60, 33, 7, 7, clockFn); A(75, 30, 9, 9, calFn); }
    else A(67, 20, 5, 9, function (u, v, W, H) { if (v === H - 1 && u === 2) return C.slate2; if (v > H - 4 && (u === 1 || u === 3)) return C.slate2; if (v < H - 3) return v === 2 ? C.amb2 : TL.t1; return null; }); // 문 옆 가방
    return D;
  }
  function homeWallPaint(D, side) {
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u;
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (v < 2) return C.white; if (v === 2) return C.slate4;
      if (v > HWH - 3) return side === 'L' ? C.sand2 : C.sand3;
      if ((U + (v >> 2)) % 6 === 0 && v % 4 === 1) return side === 'L' ? C.blue3 : C.sand2;
      return side === 'L' ? C.sand3 : C.cream;
    };
  }
  function homeShell() {
    var P = new ISO.Painter(420), WR = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
    P.box(-4, -4, GZ, HW + 8, HD + 8, -GZ, FLOORB, { paint: homeFloor, noHL: true });
    P.box(-4, -4, 0, HW + 8, 4, HWH, WR, { paint: homeWallPaint(homeDecals('R'), 'R') });
    P.box(-4, 0, 0, 4, HD + 4, HWH, WR, { paint: homeWallPaint(homeDecals('L'), 'L') });
    return P.sprite();
  }
  function stopSignSpr() { // 정류장 표지(출근길)
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 1, 1, 26, R.dark, { noHL: true });
    P.box(-2, 0, 20, 5, 1, 7, TEAL, { paint: function (f, u, v) { if (f === 'left' && v > 1 && v < 5 && u > 0 && u < 4) return v === 3 ? C.white : C.amb2; return null; } });
    P.box(-1, 0, 12, 3, 1, 6, WHITE, { paint: function (f, u, v) { return f === 'left' && v % 2 === 1 ? C.slate3 : null; } });
    return P.sprite();
  }

  /* ---------- 산 물건(DECO): 지금 개발하는 책상 둘레에 놓인다 ---------- */
  var DECO = {};
  ['plant', 'mug', 'lamp', 'keyboard', 'monitor2', 'headset', 'whiteboard', 'chair', 'pad', 'testphone', 'standdesk', 'pc'].forEach(function (k) { DECO[k] = { slot: 'dev_desk' }; });

  /* ---------- 자리(SPOT) ---------- */
  var HOME_SEAT = { X: 38, Y: HY + 17, Z: 5, pose: 'sit', flip: true };
  var SP = {
    dev_desk: { X: 38, Y: HY + 17, Z: 5, pose: 'sit', flip: true },
    dev_board: { X: 30, Y: HY + 16, pose: 'back0', flip: true },
    test_spot: { X: 54, Y: HY + 46, pose: 'front0', flip: true },
    work_seat: { X: 75, Y: 41, Z: 4, pose: 'sit', flip: false },
    home_bed: { X: 12, Y: HY + 24, Z: 7, pose: 'sitf', flip: false },
    home_print: { X: 66, Y: HY + 16, pose: 'back0', flip: true },
    home_test: { X: 54, Y: HY + 46, pose: 'front0', flip: true },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: STOPX + 30, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 94, Y: RD - 6, pose: 'back0', flip: false },
    event_a: { X: 22, Y: 26, pose: 'front0', flip: false },
    event_b: { X: 62, Y: 27, pose: 'front0', flip: true },
    booth: { X: 58, Y: 100, pose: 'front0', flip: true },
    booth2: { X: 42, Y: 94, pose: 'front0', flip: true },
    // 처음 안내 8단계(자취방)
    idea: Object.assign({}, HOME_SEAT), prompt: Object.assign({}, HOME_SEAT), run: Object.assign({}, HOME_SEAT), fix: Object.assign({}, HOME_SEAT),
    build: { X: 66, Y: HY + 16, pose: 'back0', flip: true },
    playtest: { X: 54, Y: HY + 46, pose: 'front0', flip: true },
    upload: Object.assign({}, HOME_SEAT),
    feedback: { X: 12, Y: HY + 24, Z: 7, pose: 'sitf', flip: false },
    door: { X: 94, Y: RD - 6, pose: 'back0', flip: false }
  };
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 94, Y: RD - 6 }, cout: { X: 94, Y: WALK_A } };
  function deskAt(t) { return t === 0 ? { ax: 26, ay: HY, L: 26, tone: 0 } : { ax: 32, ay: 0, L: 28, tone: t === 2 ? 2 : 1 }; }
  function setSpot(s, o) { delete s.Z; Object.assign(s, o); }
  function setSpots(st) {
    var t = tierOf(st), d = deskAt(t), sd = hasDeco(st, 'standdesk');
    setSpot(SP.dev_desk, sd ? { X: d.ax + 12, Y: d.ay + 16, pose: 'back0', flip: true } : { X: d.ax + 12, Y: d.ay + 17, Z: 5, pose: 'sit', flip: true });
    setSpot(SP.dev_board, t === 0 ? { X: 30, Y: HY + 16, pose: 'back0', flip: true } : { X: 13, Y: 70, pose: 'back0', flip: false });
    setSpot(SP.test_spot, t === 0 ? { X: 54, Y: HY + 46, pose: 'front0', flip: true } : { X: 15, Y: 33, pose: 'back0', flip: false });
    setSpot(SP.work_seat, t === 0 ? { X: 75, Y: 41, Z: 4, pose: 'sit', flip: false } : Object.assign({}, SP.dev_desk));
  }

  /* 사람이 앉는 자리(+X 쪽에서 −X 쪽 화면을 본다) */
  var OFFICE_DESKS = [[30, 34], [30, 60], [62, 34], [62, 60]];
  var CW_TABLES = [[30, 40], [62, 40]];
  var TEAM_DESKS = [[30, 36], [62, 36]];
  var CO_DESKS = [[26, 34], [50, 34], [26, 60], [50, 60]];
  function seatsOf(rk) {
    if (rk === 'office') return { others: [[43, 41], [43, 67], [75, 67]], mate: null };
    if (rk === 'cowork') return { others: [[75, 46], [43, 59]], mate: [43, 46] };
    if (rk === 'studio') return { others: [[75, 43]], mate: [43, 43] };
    if (rk === 'company') return { others: [[63, 41], [39, 67], [63, 67]], mate: [39, 41] };
    return { others: [], mate: null };
  }

  /* ---------- 물건 목록 ---------- */
  function seatAt(A, K, id, sx, sy, col) {
    A('st' + id, once('seat' + col.top, function () { return seatSpr(col, false); }), sx - 3, sy - 4, 0, K(sx - 3, sy - 4, 7), { quiet: true });
    A('sb' + id, once('back' + col.top, function () { return seatSpr(col, true); }), sx + 4, sy - 4, 0, K(sx + 4, sy - 4, 12), { quiet: true });
  }
  function atDesk(host) { var h = host && host.hero; return !!(h && !h.target && Math.abs(h.X - SP.dev_desk.X) < 2 && Math.abs(h.Y - SP.dev_desk.Y) < 2); }
  function screenMode(st, host, i, now) {
    var d = DEF._dress;
    if (d === 'launch') return i % 2 ? 'graph' : 'web';
    if (d === 'fest') return i % 2 ? 'chat' : 'game';
    if (!atDesk(host)) return i === 0 && st.run ? 'game' : 'off';
    var L = ['code']; if (st.prompt) L.push('chat'); if (st.run) L.push('game'); if (st.fix) L.push('err'); if (st.upload) L.push('web'); if (st.wishwall || st.games) L.push('graph');
    return L[(Math.floor(now / 2600) + i * 2) % L.length];
  }
  function screensFor(t, st) {
    var m2 = hasDeco(st, 'monitor2');
    if (t === 0) return m2 ? [{ k: 'lap', dx: 3, dy: 3 }, { k: 'mon', dx: 13, dy: 0, w: 10, h: 8 }] : [{ k: 'lap', dx: 9, dy: 1 }];
    if (t === 1) return m2 ? [{ k: 'mon', dx: 3, dy: 0, w: 8, h: 7 }, { k: 'mon', dx: 11, dy: 0, w: 8, h: 7 }, { k: 'mon', dx: 19, dy: 0, w: 8, h: 7 }] : [{ k: 'mon', dx: 5, dy: 0, w: 9, h: 7 }, { k: 'mon', dx: 15, dy: 0, w: 9, h: 7 }];
    var s = [{ k: 'mon', dx: 3, dy: 0, w: 8, h: 7 }, { k: 'mon', dx: 11, dy: 0, w: 8, h: 8 }, { k: 'mon', dx: 19, dy: 0, w: 8, h: 7 }];
    if (m2) s.push({ k: 'mon', dx: 11, dy: 0, w: 8, h: 6, up: 10 });
    return s;
  }
  function devDeskObjects(st, A, K, t) {
    var d = deskAt(t), ax = d.ax, ay = d.ay, L = d.L, sd = hasDeco(st, 'standdesk'), top = (sd ? 18 : 12) + 2, kb = K(ax, ay, 18);
    var Q = function (id, dx, dy, z, spr, extra) { return A(id, spr, ax + dx, ay + dy, z, kb + 0.1 + (dx + dy) * 0.01, extra); };
    A('ddesk', once('ddesk' + L + (sd ? 1 : 0) + d.tone, function () { return devDesk(L, sd, d.tone); }), ax, ay, 0, kb, { quiet: !st.fresh || st.fresh !== 'standdesk' });
    // 의자
    var ck = hasDeco(st, 'chair') ? 'ergo' : (t === 0 ? 0 : t === 1 ? 1 : 2);
    if (!sd) {
      A('dchair', once('chairA' + ck, function () { return chairSpr2(ck, false); }), ax + 8, ay + 13, 0, K(ax + 8, ay + 13, 7), { quiet: st.fresh !== 'chair' });
      A('dchairB', once('chairB' + ck, function () { return chairSpr2(ck, true); }), ax + 8, ay + 20, 0, K(ax + 8, ay + 20, 6), { quiet: st.fresh !== 'chair' });
    } else {
      A('dchair', once('chairA' + ck, function () { return chairSpr2(ck, false); }), ax + L - 6, ay + 16, 0, K(ax + L - 6, ay + 16, 7), { quiet: true });
      A('dchairB', once('chairB' + ck, function () { return chairSpr2(ck, true); }), ax + L - 6, ay + 23, 0, K(ax + L - 6, ay + 23, 6), { quiet: true });
    }
    // 화면
    screensFor(t, st).forEach(function (sc, i) {
      Q('scr' + i, sc.dx, sc.dy, top + (sc.up || 0), null, { sprite: function (now, host) {
        var m = screenMode(st, host, i, now), f = Math.floor(now / 280) % 8, fk = m === 'game' || m === 'web' ? f : (m === 'chat' || m === 'graph' || m === 'code') ? (f >> 1) : 0;
        return once('sc' + sc.k + (sc.w || 0) + (sc.h || 0) + m + fk, function () { var fn = scrFor(m, fk * (m === 'game' || m === 'web' ? 1 : 2)); return sc.k === 'lap' ? lapSpr(fn) : monSpr(sc.w, sc.h, fn); });
      } });
    });
    if (t > 0 || hasDeco(st, 'monitor2') || hasDeco(st, 'keyboard')) Q('kb', 9, 7, top, null, { sprite: function (now) { var mech = hasDeco(st, 'keyboard'), f = mech ? Math.floor(now / 200) % 5 : 0; return once('kb' + (mech ? 1 : 0) + f, function () { return kbSpr(mech, f); }); }, quiet: st.fresh !== 'keyboard', tap: CRITTERS.poke('page', 'music') });
    if (hasDeco(st, 'lamp')) Q('d_lamp', 0, 1, top, null, { sprite: function () { var lit = !!DEF._night; return once('lamp' + (lit ? 1 : 0), function () { return lampSpr2(lit); }); }, tap: CRITTERS.poke('page', 'idea') });
    if (hasDeco(st, 'plant')) { var ps = Math.min(2, Math.floor((st.stage || 0) / 3)); Q('d_plant', 0, 6, top, once('plant' + ps, function () { return plantSpr(ps); }), { tap: CRITTERS.poke('pop', 'leaf') }); }
    if (hasDeco(st, 'mug')) Q('d_mug', L - 3, 9, top, null, { tap: CRITTERS.poke('soft', 'heart'), sprite: function (now) { var f = Math.floor(now / 400) % 2; return once('mug' + f, function () { return mugSpr(f); }); } });
    if (hasDeco(st, 'pad')) Q('d_pad', 18, 10, top, once('pads', padsSpr), { tap: CRITTERS.poke('pop', 'laugh') });
    if (hasDeco(st, 'testphone')) Q('d_phone', L - 7, 5, top, null, { sprite: function (now) { var f = Math.floor(now / 500) % 3; return once('phst' + f, function () { return phoneStand(f); }); }, tap: CRITTERS.poke('page', 'phone') });
    if (hasDeco(st, 'headset')) Q('d_head', L - 1, 6, top - 5, null, { sprite: function (now, host) { return atDesk(host) || DEF._dress === 'fest' ? null : once('headset', headsetSpr); } });
    if (hasDeco(st, 'pc')) A('d_pc', null, ax + L + 1, ay + 1, 0, K(ax + L + 1, ay + 1, 8), { sprite: function (now) { var f = Math.floor(now / 300) % 4; return once('pc' + f, function () { return pcSpr(f); }); }, shadow: [4, 2], tap: CRITTERS.poke('page', 'star') });
    if (hasDeco(st, 'whiteboard') && t > 0) A('d_wb', once('wb' + (on(st, 'bugboard') ? 1 : 0), function () { return wbStand(on(st, 'bugboard')); }), 70, 4, 0, K(70, 4, 6), { shadow: [8, 2] });
    if (t === 0) {
      if (on(st, 'idea')) Q('note', 3, 8, top, once('note1', function () { return noteSpr(true); }), { tap: CRITTERS.poke('page', 'idea') });
      if (on(st, 'build')) Q('usb', 6, 6, top, once('usb', usbSpr));
    }
  }
  function homeStuff(st, A, K, t) {
    var hy = HY;
    A('bed', once('bed', bedSpr), 0, hy + 2, 0, K(0, hy + 2, 28), { quiet: true });
    A('fridge', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
    A('drawer', null, 60, hy, 0, K(60, hy, 13), { quiet: true, tap: CRITTERS.poke('page', 'doc', function (o, host) { host._printT = performance.now(); }), sprite: function (now, host) {
      var tt = now - (host._printT || -1e9), k = tt < 0 ? 0 : tt < 2600 ? 1 + Math.floor(tt / 520) : 0; if (k > 4) k = 4; if (!k && host._printed) k = 1;
      var up = on(st, 'upload'), bl = up ? Math.floor(now / 300) % 2 : 0;
      return once('drw' + k + (up ? 1 : 0) + bl, function () { return drawerPrinter(k, up, bl); });
    } });
    A('mat', once('mat', shoeMat), 75, hy + 50, 0, K(75, hy + 50, 1), { quiet: true });
    if (t > 0) { // 자취방 책상은 이제 덮어 둔 노트북
      A('hdesk', once('ddesk260', function () { return devDesk(26, false, 0); }), 26, hy, 0, K(26, hy, 18), { quiet: true });
      A('hlap', once('lapc', lapClosed), 35, hy + 2, 14, K(26, hy, 18.2), { quiet: true });
      if (on(st, 'idea')) A('note', once('note1', function () { return noteSpr(true); }), 29, hy + 8, 14, K(26, hy, 18.3), { quiet: true });
      A('hchair', once('chairA0', function () { return chairSpr2(0, false); }), 34, hy + 13, 0, K(34, hy + 13, 7), { quiet: true });
      A('hchairB', once('chairB0', function () { return chairSpr2(0, true); }), 34, hy + 20, 0, K(34, hy + 20, 6), { quiet: true });
    }
    // 시험 자리: 낮은 장 위 화면 + 빈백(안내의 '친구가 패드 잡는 자리')
    if (on(st, 'playtest')) {
      A('console', null, 30, hy + 30, 0, K(30, hy + 30, 10), { quiet: !st.fresh, sprite: function (now, host) { var m = host && host.mate && !host.mate.hidden && regionOf(host.mate.X, host.mate.Y) === 'home', f = m ? Math.floor(now / 280) % 8 : 0; return once('cons' + (m ? 1 : 0) + f, function () { return consoleSpr(f, m); }); }, tap: CRITTERS.poke('pop', 'star') });
      A('bean', once('bean', function () { return beanSpr(); }), 32, hy + 41, 0, K(32, hy + 41, 4), { quiet: true });
    } else A('rack', null, 34, hy + 40, 0, K(34, hy + 40, 14), { quiet: true, sprite: function (now) { var f = Math.floor(now / 700) % 2; return once('rack' + f, function () { return rackSpr(f); }); }, shadow: [12, 3, 2, 2] });
    if (on(st, 'shelf')) A('bshelf', once('bshelf', function () { return bookShelf(18); }), 0, hy + 46, 0, K(0, hy + 46, 20), { tap: CRITTERS.poke('page', 'book') });
    if (on(st, 'trophy')) { if (on(st, 'shelf')) A('trophy', once('trophy', trophySpr), 3, hy + 52, 26, K(0, hy + 46, 21), { tap: CRITTERS.poke('bell', 'star') }); else A('trophy', once('trophy', trophySpr), 82, hy + 5, 26, K(74, hy, 14), { tap: CRITTERS.poke('bell', 'star') }); }
  }
  function bigRoom(rk, st, A, K) {
    var dk = (rk === 'cowork' || rk === 'studio' || rk === 'company') ? 1 : 0;
    if (rk === 'office') {
      A('copier', once('copier', copierSpr), 4, 0, 0, K(4, 0, 14), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('cabs', once('cabs', function () { return cabinetSpr(36, 1); }), 22, 0, 0, K(22, 0, 25), { quiet: true });
      A('water', once('water', waterSpr), 66, 2, 0, K(66, 2, 8), { quiet: true, shadow: [4, 2] });
      OFFICE_DESKS.forEach(function (d, i) {
        A('od' + i, once('od' + (i % 2), function () { return officeDesk(true, i % 2 ? scrSheet : scrChartS); }), d[0], d[1], 0, K(d[0], d[1], 18), { quiet: true });
        seatAt(A, K, 'o' + i, d[0] + 13, d[1] + 7, R.dark);
      });
      A('mdesk', once('mdesk', mgrDesk), 12, 44, 0, K(12, 44, 20), { quiet: true });
      A('mchair', once('backDark', function () { return seatSpr(R.dark, true); }), 1, 49, 0, K(1, 49, 2), { quiet: true });
    } else if (rk === 'empty') {
      A('boxA', once('boxes3', function () { return boxesSpr(3); }), 14, 6, 0, K(14, 6, 14), { quiet: true, tap: CRITTERS.poke('pop', 'dots') });
      A('boxB', once('boxes2', function () { return boxesSpr(2); }), 64, 52, 0, K(64, 52, 12), { quiet: true });
      A('ladder', once('ladder', ladderSpr), 80, 14, 0, K(80, 14, 6), { quiet: true });
    } else {
      A('tshelf', once('tshelf', function () { return deviceShelf(30); }), 0, 18, 0, K(0, 18, 20), { quiet: true, tap: CRITTERS.poke('page', 'phone') });
      A('rpot', once('pot1', function () { return potSpr(true); }), 4, 2, 0, K(4, 2, 6), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
      if (rk === 'cowork') {
        CW_TABLES.forEach(function (d, i) {
          A('cw' + i, once('cw' + i, function () { return cwTable(i ? scrSheet : scrArt, i ? scrCode(7, false) : scrGame(2)); }), d[0], d[1], 0, K(d[0], d[1], 20), { quiet: true });
          seatAt(A, K, 'c' + i + 'a', d[0] + 13, d[1] + 6, [R.blue, R.amber][i]); seatAt(A, K, 'c' + i + 'b', d[0] + 13, d[1] + 19, [R.green, R.red][i]);
        });
        A('coffee', once('coffee', coffeeSpr), 88, 0, 0, K(88, 0, 12), { quiet: true, tap: CRITTERS.poke('soft', 'heart') });
      } else if (rk === 'solo') {
        A('arcade', null, 72, 34, 0, K(72, 34, 14), { quiet: true, sprite: function (now) { var f = Math.floor(now / 260) % 8; return once('arc' + f, function () { return arcadeSpr(f); }); }, tap: CRITTERS.poke('pop', 'star'), shadow: [8, 3] });
        A('pads', once('padcase', function () { return padCase(26); }), 28, 42, 0, K(28, 42, 12), { quiet: true, tap: CRITTERS.poke('pop', 'laugh') });
        A('beanA', once('bean', function () { return beanSpr(); }), 30, 64, 0, K(30, 64, 4), { quiet: true });
        A('beanB', once('beanT', function () { return beanSpr(TEAL); }), 46, 68, 0, K(46, 68, 4), { quiet: true });
        A('rpot2', once('pot1', function () { return potSpr(true); }), 96, 70, 0, K(96, 70, 6), { quiet: true, shadow: [5, 2] });
      } else if (rk === 'studio') {
        TEAM_DESKS.forEach(function (d, i) {
          A('td' + i, once('td' + i, function () { return officeDesk(false, i ? scrArt : scrCode(9, false), R.wood); }), d[0], d[1], 0, K(d[0], d[1], 18), { quiet: true });
          seatAt(A, K, 't' + i, d[0] + 13, d[1] + 7, TEAL);
        });
        A('meet', once('meet', meetTable), 30, 66, 0, K(30, 66, 16), { quiet: true });
        [[27, 68], [27, 74], [56, 68], [56, 74], [36, 80], [46, 80]].forEach(function (p, i) { A('stool' + i, once('stool' + (i % 3), function () { return stoolSpr([R.red, R.amber, TEAL][i % 3]); }), p[0], p[1], 0, K(p[0], p[1], 3), { quiet: true }); });
      } else {
        CO_DESKS.forEach(function (d, i) {
          A('cd' + i, once('cd' + (i % 2), function () { return officeDesk(false, i % 2 ? scrCode(11, false) : scrGame(5), WHITE); }), d[0], d[1], 0, K(d[0], d[1], 18), { quiet: true });
          seatAt(A, K, 'k' + i, d[0] + 13, d[1] + 7, R.dark);
        });
        A('water', once('water', waterSpr), 88, 2, 0, K(88, 2, 8), { quiet: true, shadow: [4, 2] });
        A('rpot2', once('pot1', function () { return potSpr(true); }), 98, 2, 0, K(98, 2, 6), { quiet: true, shadow: [5, 2] });
      }
    }
    return dk;
  }
  function scrChartS(u, v, W, H) { return scrGraph(2)(u, v, W, H) === C.night1 ? C.white : C.blue2; }
  function wallItems(st, o, tier, rk) {
    var WI = function (id, side, u, v, w, h, fn, home, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + (home ? HY : 0), Z: it.Z, key: (home ? 10000 : 0) - 990 + u * 0.01, quiet: !st.fresh });
    };
    var games = Math.min(5, st.games || 0), np = Math.max(on(st, 'poster') ? 1 : 0, games);
    // 자취방
    if (on(st, 'postit')) WI('postit', 'R', 28, 24, 22, 12, postitFn, true);
    if (on(st, 'feedback')) WI('feed', 'R', 50, 19, 18, 13, feedFn, true);
    for (var i = 0; i < np; i++) WI('posterH' + i, 'L', 22 + (i % 3) * 7, i < 3 ? 25 : 15, 6, 9, posterFn(i), true, i);
    var wk = Math.max(0, Math.min(1, (st.wish || 0) / 10000));
    if (tier === 0) {
      if (on(st, 'wishwall')) WI('wish', 'L', 4, 21, 15, 12, wishFn(wk), true, Math.round(wk * 8));
      if (on(st, 'bugboard') || hasDeco(st, 'whiteboard')) WI('bugH', 'L', 46, 24, 20, 14, on(st, 'bugboard') ? bugFn : wbFn, true, on(st, 'bugboard') ? 1 : 0);
      return;
    }
    // 큰 방
    if (on(st, 'bugboard')) WI('bugW', 'L', 56, 16, 26, 20, bugFn, false, rk);
    if (on(st, 'wishwall')) WI('wishW', 'R', 36, 28, 18, 13, wishFn(wk), false, Math.round(wk * 8));
    if (on(st, 'teamboard')) WI('team', 'L', 16, 32, 28, 13, plannerFn, false);
    for (var j = 0; j < np; j++) WI('posterW' + j, 'R', 4 + (j % 3) * 8, j < 3 ? 26 : 15, 7, 10, posterFn(j + 1), false, j);
  }
  function objects(st) {
    st = st || {};
    var o = [], tier = tierOf(st), rk = roomKind(st), dress = DEF._dress, se = seasonName(), nt = !!DEF._night;
    setSpots(st); DEF._tier = tier; DEF._rk = rk;
    var dk = (dress || '') + '|' + se + '|' + (nt ? 1 : 0);
    o.push({ id: 'room', spr: once('room' + rk + dk, function () { return roomShell(rk); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + se + (nt ? 1 : 0), homeShell), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o);
    var A = function (id, spr, X, Y, Z, key, extra) { var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    bigRoom(rk, st, A, K);
    homeStuff(st, A, K, tier);
    devDeskObjects(st, A, K, tier);
    wallItems(st, o, tier, rk);
    if (on(st, 'commute')) A('stopsign', null, STOPX + 34, 93, GZ, K(STOPX + 34, 93, 2), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('stopsign', stopSignSpr); } });
    /* 탈것: 자전거 → 스쿠터 → 작은 차 */
    var ride = (st.stage || 0) >= 5 ? 2 : (st.stage || 0) >= 2 ? 1 : 0;
    A('ride', null, ride === 2 ? 96 : 100, ride === 2 ? 158 : 162, GZ, 10000 + 100 + 162 + 8, { quiet: true, shadow: ride === 2 ? null : [6, 2],
      sprite: function () { return outerCache('ride' + ride, function () { return ride === 2 ? carSpr(TEAL, !!DEF._night) : ride === 1 ? scooterSpr() : bikeSpr(); }); },
      tap: CRITTERS.poke(ride === 2 ? 'honk' : 'bell', ride === 2 ? 'bang' : 'ring') });
    /* 계절 */
    if (se === 'winter') A('snowman', null, 132, 62, GZ, K(132, 62, 3), { quiet: true, shadow: [4, 2], sprite: function () { return once('snowman', snowmanSpr); }, tap: CRITTERS.poke('pop', 'heart') });
    if (se === 'fall') A('leafpile', null, 132, 62, GZ, K(132, 62, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); }, tap: CRITTERS.poke('pop', 'leaf', function (q, host) { host.puff(q.X, q.Y); }) });
    if (se === 'summer') A('melon', null, 188, 70, GZ + 5, K(188, 70, 9), { quiet: true, sprite: function () { return once('melon', melonSpr); }, tap: CRITTERS.poke('pop', 'heart') });
    if (se === 'spring') A('kite', null, 136, 50, 50, K(136, 50, 3), { quiet: true, bob: function (now) { return Math.round(Math.sin(now / 500) * 2); }, sprite: function () { return once('kite', kiteSpr); }, tap: CRITTERS.poke('pop', 'star') });
    if (dress) dressObjects(dress, tier, st, A, K);
    return o;
  }

  /* ---------- 행사 날 ---------- */
  function onAirSpr(lit) { var P = new ISO.Painter(30); P.box(0, 0, 0, 3, 2, 3, R.dark, { paint: function (f, u, v) { return f === 'left' && v > 0 && u > 0 && u < 2 ? (lit ? C.red2 : C.red0) : null; } }); return P.sprite(); }
  function ringLight() {
    var P = new ISO.Painter(70);
    P.box(-3, 0, 0, 1, 1, 1, R.dark); P.box(3, 0, 0, 1, 1, 1, R.dark); P.box(0, 3, 0, 1, 1, 1, R.dark);
    P.box(0, 0, 1, 1, 1, 20, R.dark, { noHL: true });
    var s = ISO.grid(['..wwww..', '.w....w.', 'w......w', 'w..kk..w', 'w......w', '.w....w.', '..wwww..'], { w: C.white, k: C.night0 });
    P.b.blit(s, P.ox - 3, P.oy - 27);
    return P.sprite();
  }
  function pizzaSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 8, 8, 1, BOX, { paint: function (f, u, v) { if (f === 'top' && u > 0 && v > 0 && u < 7 && v < 7) return ((u + v) % 5 === 0) ? C.red2 : (u + v) % 3 === 0 ? C.amb3 : C.amb2; return null; } }); return P.sprite(); }
  function dressObjects(dress, tier, st, A, K) {
    var d = deskAt(tier);
    if (dress === 'jam') {
      A('x_banA', once('bannerT', function () { return bannerStand(TL.t1); }), 100, 92, GZ, K(100, 92, 2), {});
      A('x_banB', once('bannerA', function () { return bannerStand(C.amb1); }), 84, 94, GZ, K(84, 94, 2), {});
      A('x_pizza', once('pizza', pizzaSpr), 86, 38, 0, K(86, 38, 2), { tap: CRITTERS.poke('pop', 'heart') });
    } else if (dress === 'fest') {
      A('x_ring', once('ring', ringLight), d.ax + d.L + 3, d.ay + 14, 0, K(d.ax + d.L + 3, d.ay + 14, 2), { shadow: [4, 2] });
      A('x_air', null, d.ax + 1, d.ay + 9, (hasDeco(st, 'standdesk') ? 20 : 14), K(d.ax, d.ay, 18.05), { sprite: function (now) { var l = Math.floor(now / 600) % 2; return once('air' + l, function () { return onAirSpr(!!l); }); } });
    } else if (dress === 'expo') {
      A('x_back', once('boothBack', boothBack), 22, 92, GZ, K(22, 92, 1), {});
      A('x_booth', once('booth', boothSpr), 26, 95, GZ, K(26, 95, 18), { shadow: [16, 4, 0, 2] });
      A('x_bmon', null, 36, 96, GZ + 11, K(26, 95, 18.5), { sprite: function (now) { var f = Math.floor(now / 280) % 8; return once('bm' + f, function () { return monSpr(10, 8, scrGame(f)); }); } });
      A('x_banA', once('bannerT', function () { return bannerStand(TL.t1); }), 12, 93, GZ, K(12, 93, 1), {});
      A('x_banB', once('bannerA', function () { return bannerStand(C.amb1); }), 104, 94, GZ, K(104, 94, 2), {});
      A('x_ball', null, 70, 95, GZ, K(70, 95, 2), { sprite: function (now) { var f = Math.floor(now / 500) % 2; return outerCache('ball' + f, function () { return balloonSpr(f, [R.red, R.amber, TEAL]); }); } });
    } else if (dress === 'launch') {
      A('x_ballH', null, 22, HY + 40, 0, K(22, HY + 40, 2), { sprite: function (now) { var f = Math.floor(now / 500) % 2; return once('ballH' + f, function () { return balloonSpr(f, [R.blue, R.amber, R.red]); }); } });
      A('x_ballH2', null, 70, HY + 34, 0, K(70, HY + 34, 2), { sprite: function (now) { var f = Math.floor(now / 520) % 2; return once('ballH2' + f, function () { return balloonSpr(f, [TEAL, PLUMB, R.amber]); }); } });
      A('x_pizza', once('pizza', pizzaSpr), 44, HY + 58, 0, K(44, HY + 58, 2), { tap: CRITTERS.poke('pop', 'heart') });
    } else if (dress === 'award') {
      A('x_wreathA', once('wreathR', function () { return wreathSpr(C.red2); }), 84, 96, GZ, K(84, 96, 2), { shadow: [4, 2] });
      A('x_wreathB', once('wreathB', function () { return wreathSpr(C.amb2); }), 106, 95, GZ, K(106, 95, 2), { shadow: [4, 2] });
      A('x_banStage', once('bannerR', function () { return bannerStand(C.red1); }), 88, 30, 0, K(88, 30, 1), {});
      A('x_plaque', once('plaque', plaqueSpr), d.ax + 2, d.ay + 9, hasDeco(st, 'standdesk') ? 20 : 14, K(d.ax, d.ay, 18.06));
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 깃발 줄, 꽃가루, 방송 하트, 밤 불빛 ---------- */
  function over(b, host, now) {
    var dress = DEF._dress, i, X, Y, Z, p;
    if (dress === 'jam') { flagLine(b, host, [0, 8, RW, 8], 46, now); flagLine(b, host, [0, 44, RW, 44], 44, now); }
    if (dress === 'award' || dress === 'launch') {
      var home = dress === 'launch';
      for (i = 0; i < 24; i++) {
        var ph = hash(i, 7); X = (home ? 20 : 8) + Math.floor(hash(i, 3) * (home ? 56 : 90)); Y = (home ? HY + 20 : 6) + Math.floor(hash(i, 5) * (home ? 44 : 78));
        Z = (home ? 38 : 46) - ((now / 30 + ph * 400) % (home ? 38 : 46));
        p = host.screen(X + Math.round(Math.sin(now / 300 + i) * 2), Y, Math.round(Z));
        b.px(p.x, p.y, [C.red2, C.amb3, C.pink, C.blue3, C.leaf3][i % 5]);
      }
    }
    if (dress === 'fest' && host.hero && atDesk(host)) { // 방송 보는 사람들이 보내는 하트
      var h = host.hero;
      for (i = 0; i < 4; i++) {
        var t = ((now / 1400) + i / 4) % 1, hp = host.screen(h.X - 4 + i * 3, h.Y - 10, (h.Z || 0) + 24 + Math.round(t * 18));
        var col = i % 2 ? C.pink : C.red2;
        if (t < 0.85) { b.px(hp.x, hp.y, col); b.px(hp.x + 2, hp.y, col); b.px(hp.x, hp.y + 1, col); b.px(hp.x + 1, hp.y + 1, col); b.px(hp.x + 2, hp.y + 1, col); b.px(hp.x + 1, hp.y + 2, col); }
      }
    }
    if (DEF._night) LAMPS.forEach(function (l) { var q = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q.x, q.y, C.amb3); b.px(q.x - 1, q.y + 1, C.amb3); b.px(q.x + 1, q.y + 1, C.white); });
  }

  /* ---------- 사람 ---------- */
  var OUTFIT = {
    base: { hair: C.night2, Hair: C.night0, cloth: C.blue2, Cloth: C.blue1, pants: C.night2, Pants: C.night1 },
    office: { hair: C.night2, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.night2, Pants: C.night1 },
    team: { hair: C.night2, Hair: C.night0, cloth: TL.t2, Cloth: TL.t1, pants: C.night2, Pants: C.night1 },
    hood: { hair: C.night2, Hair: C.night0, cloth: C.lilac, Cloth: C.plum, pants: C.slate2, Pants: C.slate1 },
    jacket: { hair: C.night2, Hair: C.night0, cloth: C.night2, Cloth: C.night1, pants: C.night1, Pants: C.night0 }
  };
  function heroOutfit() {
    var d = DEF._dress;
    if (d === 'expo') return 'team'; if (d === 'launch') return 'hood'; if (d === 'award') return 'jacket';
    if (d) return 'base';
    return DEF._rk === 'office' ? 'office' : 'base';
  }
  var PCK = {};
  function heroSpr(pose) {
    var of = heroOutfit(), key = of + pose; if (PCK[key]) return PCK[key];
    var o = OUTFIT[of], s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(o, 'back0'), HB));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(o, 'sit'), HF);
    else s = withHead(PEOPLE.adult(o, pose), pose.indexOf('back') === 0 || pose === 'write' ? HB : HF);
    return (PCK[key] = s);
  }
  var MANAGER = { hair: C.slate3, Hair: C.slate2, cloth: C.night2, Cloth: C.night1, pants: C.night1, Pants: C.night0 };
  var SENIOR = { hair: C.night1, Hair: C.night0, cloth: C.wood2, Cloth: C.wood1, pants: C.slate2, Pants: C.slate1 };
  var MATE = { hair: C.wood1, Hair: C.wood0, cloth: C.amb2, Cloth: C.amb1, pants: C.slate3, Pants: C.slate2 };
  var HARAM = { hair: C.night1, Hair: C.night0, cloth: C.leaf2, Cloth: C.leaf1, pants: C.blue1, Pants: C.blue0 };
  var MATE2 = { hair: C.night2, Hair: C.night0, cloth: TL.t2, Cloth: TL.t1, pants: C.night2, Pants: C.night1 };
  /* 그림 바꾸기: 비니(머리 윗줄 색), 안경, 키 줄이기 */
  var FX = {};
  function recolorTop(s, rows, from, to, pom) {
    var d = new Uint32Array(s.d), top = -1, w = s.w, i;
    for (var y = 0; y < s.h && top < 0; y++) for (var x = 0; x < w; x++) if (d[y * w + x]) { top = y; break; }
    var F = from.map(ISO.hex), T = to.map(ISO.hex);
    for (y = Math.max(0, top); y < Math.min(s.h, top + rows); y++) for (x = 0; x < w; x++) { i = F.indexOf(d[y * w + x]); if (i >= 0) d[y * w + x] = T[i]; }
    if (pom && top > 0) { d[(top - 1) * w + 7] = ISO.hex(pom); d[(top - 1) * w + 8] = ISO.hex(pom); }
    return { w: w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
  }
  function beanie(s) { return s._bn || (s._bn = recolorTop(s, 5, [MATE.hair, MATE.Hair], [C.red2, C.red1], C.white)); }
  function glasses(s) {
    if (s._gl) return s._gl;
    var d = new Uint32Array(s.d), w = s.w, k = ISO.hex(C.slate1), put = function (x, y) { if (y >= 0 && y < s.h) d[y * w + x] = k; };
    [4, 5, 6, 9, 10, 11].forEach(function (x) { put(x, 7); put(x, 10); });
    [4, 6, 9, 11].forEach(function (x) { put(x, 8); put(x, 9); });
    put(7, 8); put(8, 8);
    return (s._gl = { w: w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut });
  }
  function shorten(s, n) {
    if (s._sh) return s._sh;
    var cut = 22, h = s.h - n, d = new Uint32Array(s.w * h);
    d.set(s.d.subarray(0, cut * s.w)); d.set(s.d.subarray((cut + n) * s.w), cut * s.w);
    return (s._sh = { w: s.w, h: h, d: d, ax: s.ax, ay: s.ay - n, cut: s.cut });
  }
  function ageOf(st) { var s = st && st.stage || 0; return s >= 6 ? 2 : s >= 3 ? 1 : 0; }
  function studentLook(age) {
    return nightLook(function (p) {
      if (age === 0) return PEOPLE.kid(0, 2, p === 'sit' ? 'sit' : p);
      var s = PEOPLE.adult(HARAM, p); return age === 1 ? shorten(s, 4) : s;
    });
  }
  function inRect(X, Y, x0, y0, w, d) { return X >= x0 - 2 && X <= x0 + w + 2 && Y >= y0 - 2 && Y <= y0 + d + 2; }
  function regionOf(X, Y) { return inRect(X, Y, 0, HY, HW, HD) ? 'home' : inRect(X, Y, 0, 0, RW, RD) ? 'work' : 'out'; }
  function zAt(X, Y) { return regionOf(X, Y) === 'out' ? GZ : 0; }

  /* 길찾기: 방 안에서는 통로(큰 방 Y 24, 자취방 HY+24)로 돌아 가고, 방 사이는 문과 건널목을 지난다 */
  var AW = 24, AH = HY + 24;
  function route(a, X, Y) {
    var ra = regionOf(a.X, a.Y), rb = regionOf(X, Y), pts = [];
    if (ra === rb && ra !== 'out') {
      var ay0 = ra === 'home' ? AH : AW;
      if (Math.abs(a.Y - Y) + Math.abs(a.X - X) < 12) return [[X, Y]];
      return [[a.X, ay0], [X, ay0], [X, Y]];
    }
    var sideOf = function (r, y) { return r === 'home' ? 'B' : r === 'work' ? 'A' : (y > 122 ? 'B' : 'A'); };
    var s0 = sideOf(ra, a.Y), s1 = sideOf(rb, Y), wy = function (s) { return s === 'B' ? WALK_B : WALK_A; };
    if (ra === 'home') { if (a.Y < AH + 4) pts.push([a.X, AH], [WP.hin.X, AH]); pts.push([WP.hin.X, WP.hin.Y], [WP.hout.X, WP.hout.Y], [WP.hout.X, WALK_B]); }
    else if (ra === 'work') pts.push([a.X, AW], [WP.cin.X, AW], [WP.cin.X, WP.cin.Y], [WP.cout.X, WP.cout.Y]);
    else pts.push([a.X, wy(s0)]);
    if (s0 !== s1) pts.push([CWX, wy(s0)], [CWX, wy(s1)]);
    if (rb === 'home') { pts.push([WP.hout.X, WALK_B], [WP.hout.X, WP.hout.Y], [WP.hin.X, WP.hin.Y]); if (Y < AH + 4) pts.push([WP.hin.X, AH], [X, AH]); }
    else if (rb === 'work') pts.push([WP.cout.X, WP.cout.Y], [WP.cin.X, WP.cin.Y], [WP.cin.X, AW], [X, AW]);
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
          // 할 일로 걸어온 때(엔진이 부름)도 그 자리 자세(앉기 등)로
          if (k && (!internal || (h._ext && !h.target))) arrive(h, k);
          return;
        }
        var p = pts[i++]; base.call(me, p[0], p[1], next);
      };
      next();
    };
  }
  function seated(host, look, X, Y, i, role) {
    var k = mk({ X: X, Y: Y, pose: 'sit', speed: 0.03, look: look, Z: 4 });
    k.flip = false; k.role = role || null;
    k.bob = function (now) { return ((Math.floor(now / 240) + i * 7) % 19 === 0) ? -1 : 0; };
    k.tap = function (me, h2) { h2.bubble(me, ['dots', 'idea', 'laugh', 'doc'][Math.floor(Math.random() * 4)], 1200); SFX.play('pop'); };
    host.actors.push(k); host.crew.push(k);
    return k;
  }
  function backSit(o, fx) { var c = null; return nightLook(function () { return c || (c = fx ? fx(sitCrop(PEOPLE.adult(o, 'back0'))) : sitCrop(PEOPLE.adult(o, 'back0'))); }); }

  DEF.populate = function (host, o) {
    o = o || {};
    host._popO = o;
    var st = host.state || {}, tier = tierOf(st), rk = roomKind(st), dress = DEF._dress;
    setSpots(st); DEF._tier = tier; DEF._rk = rk;
    var keep = host.hero && host.actors && host.actors.indexOf(host.hero) >= 0 ? host.hero : null;
    host.actors = []; host.crew = [];
    // 주인공
    var H = keep;
    if (!H) {
      var s0 = SP[o.at] || SP.dev_desk;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.034, look: function (p) { var s = heroSpr(p); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; } });
      H._speed0 = 0.034; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : 'dev_desk');
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    // 같은 방 사람들(낮 직장 동료·작업실 이웃·팀원)
    var so = seatsOf(rk);
    so.others.forEach(function (p, i) { seated(host, backSit(ADLOOK[(i * 3 + tier) % ADLOOK.length]), p[0], p[1], i); });
    // 윤 팀장: 낮 직장 사무실이면 자기 자리, 아니면 정류장
    var M;
    if (rk === 'office') { M = mk({ X: 7, Y: 53, pose: 'sit', speed: 0.028, look: adultLook(MANAGER), Z: 4 }); M.flip = false; }
    else { M = mk({ X: STOPX + 18, Y: WALK_A + 3, pose: 'front0', speed: 0.028, look: adultLook(MANAGER) }); M.flip = true; M.Z = GZ; M.autoZ = true; }
    M.role = 'manager';
    M.after = function (b, p) { if (M.pose !== 'sit') { var c = M.flip ? -7 : 4; b.rect(p.x + c, p.y - 10, 4, 5, C.wood1); b.rect(p.x + c + 1, p.y - 12, 2, 2, C.wood0); } };
    host.actors.push(M); host.manager = M;
    // 도현(비니): 안내 때는 자취방 빈백, 공유 작업실·스튜디오·개발실은 옆자리, 개인 작업실은 오락기 앞
    var T, ml;
    if (tier === 0) { ml = backSit(MATE, beanie); T =mk({ X: 37, Y: HY + 46, pose: 'sit', speed: 0.03, look: ml, Z: 3 }); T.flip = true; T._pad = true; }
    else if (so.mate) { ml = backSit(MATE, beanie); T =mk({ X: so.mate[0], Y: so.mate[1], pose: 'sit', speed: 0.03, look: ml, Z: 4 }); T.flip = false; }
    else { ml = nightLook(function (p) { return beanie(PEOPLE.adult(MATE, p)); }); T = mk({ X: 76, Y: 48, pose: 'back0', speed: 0.03, look: ml }); T.flip = true; T.autoZ = true; T._pad = true; }
    T.role = 'mate';
    T.after = function (b, p, now) { if (!T._pad) return; var s = T.sprite(now), top = p.y - s.ay; var px = p.x + (T.flip ? -7 : 5), py = top + (T.pose === 'sit' ? 14 : 18); b.rect(px, py, 3, 2, C.night0); b.px(px + (Math.floor(now / 200) % 2), py, C.red2); };
    host.actors.push(T); host.mate = T;
    // 서 PD(안경·재킷): 처음엔 편의점 파라솔, 작업실이 생기면 큰 방에 찾아온다
    var Sn = tier === 0 ? mk({ X: 232, Y: 188, pose: 'front0', speed: 0.03, look: nightLook(function (p) { var s = PEOPLE.adult(SENIOR, p); return p.indexOf('back') === 0 ? s : glasses(s); }) })
      : mk({ X: 90, Y: 62, pose: 'front0', speed: 0.03, look: nightLook(function (p) { var s = PEOPLE.adult(SENIOR, p); return p.indexOf('back') === 0 ? s : glasses(s); }) });
    Sn.role = 'senior'; Sn.flip = true; Sn.autoZ = true; if (tier === 0) Sn.Z = GZ;
    Sn.after = function (b, p) { b.rect(p.x + (Sn.flip ? -8 : 5), p.y - 11, 4, 3, C.night1); b.px(p.x + (Sn.flip ? -7 : 6), p.y - 12, C.night1); };
    host.actors.push(Sn); host.senior = Sn;
    // 하람: 놀이터 벤치 옆에서 휴대용 게임기로 논다(해가 갈수록 자란다)
    var age = ageOf(st), Hm = mk({ X: 196, Y: 76, pose: 'front0', speed: 0.03, look: studentLook(age) });
    Hm.role = 'student'; Hm.flip = true; Hm.Z = GZ; Hm.autoZ = true;
    Hm.after = function (b, p, now) { var s = Hm.sprite(now), top = p.y - s.ay, y = top + Math.round(s.h * 0.6), x = p.x - 2; b.rect(x, y, 5, 3, C.night0); b.rect(x + 1, y + 1, 3, 1, Math.floor(now / 300) % 2 ? C.mint : C.blue3); };
    host.actors.push(Hm); host.student = Hm;
    // 지나가는 사람
    host.passers = [];
    [[-520, WALK_A + 2, 440, 0], [440, WALK_B + 3, -520, 3], [300, WALK_A + 3, -520, 5]].forEach(function (pp, j) {
      var kid = j === 2;
      var lk = kid ? nightLook(function (p) { return PEOPLE.kid(2, 3, p); }) : adultLook(ADLOOK[(j * 3 + 1) % ADLOOK.length]);
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: kid ? 0.03 : 0.022, look: lk });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      host.actors.push(w); host.passers.push(w);
    });
    // 버스와 차
    host.bus = host.bus || { X: -560, Y: 110, mode: 'drive', t: 0, speed: 0.05 };
    host.car = host.car || { X: 500, Y: 124, speed: 0.07 };
    var BUS = { X: host.bus.X, Y: 110, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('bus' + (host.bus.mode === 'stop' ? 1 : 0), function () { return busSpr(!!DEF._night, host.bus.mode === 'stop'); }); } };
    var CAR = { X: host.car.X, Y: 124, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('car', function () { return carSpr(R.amber, !!DEF._night); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null);
    host.actors.push(BUS, CAR); host._busO = BUS; host._carO = CAR;
    dressPeople(host, dress);
    host._lpk = popKey(st);
  };
  function dressPeople(host, dress) {
    host.extras = [];
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var withLap = function (w) { w.after = function (b, p, now) { var s = w.sprite(now), top = p.y - s.ay; if (w.pose.indexOf('front') !== 0 && !w.target) return; b.rect(p.x - 4, top + 18, 8, 2, C.slate4); b.rect(p.x - 4, top + 17, 8, 1, C.slate2); }; return w; };
    if (dress === 'jam') {
      [[72, 28, 0], [86, 24, 2], [36, 30, 5]].forEach(function (p, i) { var w = add(withLap(mk({ X: p[0], Y: p[1], pose: 'front0', speed: 0.03, look: adultLook(ADLOOK[p[2]]) }))); w.flip = i % 2 === 0; w.autoZ = true; });
    } else if (dress === 'expo') {
      [[34, 107, 0], [48, 107, 4], [20, 106, 6]].forEach(function (p, i) {
        var w = add(mk({ X: p[0], Y: p[1], pose: 'back0', speed: 0.03, look: i === 2 ? nightLook(function (q) { return PEOPLE.kid(1, 4, q); }) : adultLook(ADLOOK[p[2]]) }));
        w.flip = true; w.Z = GZ; w.autoZ = true;
      });
    } else if (dress === 'launch') {
      [[64, HY + 40, 3], [70, HY + 50, 7]].forEach(function (p, i) { var w = add(mk({ X: p[0], Y: p[1], pose: 'front0', speed: 0.03, look: adultLook(ADLOOK[p[2]]) })); w.flip = i === 0; w.autoZ = true; });
    } else if (dress === 'award') {
      [[74, 30, 4], [86, 26, 5]].forEach(function (p, i) { var w = add(mk({ X: p[0], Y: p[1], pose: 'front0', speed: 0.03, look: adultLook(ADLOOK[p[2]]) })); w.flip = true; w.autoZ = true; });
    }
  }
  function popKey(st) { return roomKind(st) + '|' + ageOf(st) + '|' + (DEF._dress || ''); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 사원증·이름표, 헤드셋, 노트북, 트로피, 휴대폰 */
  function heroAfter(b, p, now, host, h) {
    var r = regionOf(h.X, h.Y), nt = DEF._night && r === 'out', col = function (c) { return nt ? (NM[c] || c) : c; };
    var s = h.sprite(now); if (!s) return;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!h.flip, dress = DEF._dress;
    var px = function (c, rr, cc) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + rr, col(cc)); };
    var pose = h.target ? (h.dir || 'front') : h.pose, front = pose.indexOf('front') === 0 || pose === 'sitf', sit = !h.target && (h.pose === 'sit' || h.pose === 'sitf');
    // 사원증(낮 직장·게임 회사)·이름표(게임잼)
    var badge = (heroOutfit() === 'office' && r === 'work') || (DEF._rk === 'company' && r === 'work') || dress === 'jam';
    if (badge && front && !sit) {
      var sc = dress === 'jam' ? C.amb2 : C.blue1;
      px(5, 13, sc); px(5, 14, sc); px(6, 15, sc); px(10, 13, sc); px(10, 14, sc); px(9, 15, sc);
      for (var yy = 16; yy < 19; yy++) for (var xx = 6; xx < 10; xx++) px(xx, yy, yy === 16 ? sc : C.white);
    }
    // 헤드셋: 방송하는 날, 또는 헤드셋을 사서 책상에 앉았을 때
    if (dress === 'fest' || (hasDeco(host.state, 'headset') && atDesk(host))) {
      for (var c = 4; c < 12; c++) px(c, 0, C.night1);
      px(3, 1, C.night1); px(12, 1, C.night1); px(2, 2, C.night1); px(13, 2, C.night1);
      for (var y2 = 6; y2 < 10; y2++) { px(1, y2, C.night1); px(14, y2, C.night1); }
      px(2, 7, C.red2); px(13, 7, C.red2);
      if (dress === 'fest' && front) { px(13, 10, C.night1); px(12, 11, C.night1); px(11, 11, C.slate3); }
    }
    // 노트북 들고(게임잼)
    if (dress === 'jam' && !sit && front) { for (var u = 3; u < 13; u++) { px(u, 19, C.slate2); px(u, 20, C.slate4); } }
    // 트로피(시상식, 큰 방)
    if (dress === 'award' && r === 'work' && !sit) {
      var tx = p.x + (fl ? -9 : 4), ty = top + 12;
      b.blit(ISO.grid(['kaaak', 'kaAak', '.kak.', '..a..', '.kkk.'], { k: C.amb0, a: C.amb2, A: C.amb3 }), tx, ty);
    }
    // 침대 끝에서 휴대폰으로 홍보 글
    if (h._at === 'home_bed' && !h.target && h.pose === 'sitf') { var bl = Math.floor(now / 400) % 2; px(7, 15, C.night0); px(8, 15, C.night0); px(7, 16, bl ? C.blue3 : C.mint); px(8, 16, C.blue3); px(7, 17, C.night0); px(8, 17, C.night0); }
  }

  /* ---------- 장면 속 생활 ---------- */
  function planOf(st) {
    var t = tierOf(st);
    if (t === 0 && jobOf(st) !== 'full') return ['dev_desk', 'dev_board', 'work_seat', 'work_seat', 'dev_desk', 'home_print', 'test_spot', 'home_bed'];
    if (t === 0) return ['dev_desk', 'dev_board', 'dev_desk', 'test_spot', 'home_print', 'home_bed'];
    return ['dev_desk', 'test_spot', 'dev_board', 'dev_desk', 'home_bed', 'home_print'];
  }
  var WAIT = { dev_desk: 7000, dev_board: 3600, work_seat: 6000, home_print: 3200, test_spot: 4200, home_bed: 4200, event_a: 6000, event_b: 4000, booth: 6000, booth2: 4000, home_test: 5000 };
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq === 'bus') return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    if (host._zz && now < host._zz + 2500) { if (h._at !== 'home_bed') goSpot(host, h, 'home_bed', 4000); else h._until = now + 3000; return; }
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'jam' || dress === 'award') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (dress === 'expo') step = h._at === 'booth' ? 'booth2' : 'booth';
    else if (dress === 'fest') step = 'dev_desk';
    else if (dress === 'launch') step = h._at === 'home_test' ? 'home_bed' : 'home_test';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    var from = regionOf(h.X, h.Y), to = regionOf(sp.X, sp.Y);
    if (from === 'home' && to === 'work' && !dress && !host._busGagDone && Math.random() < 0.45) { busGag(host, h, step); return; }
    if (from !== to) host._busGagDone = false;
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function afterArrive(host, h, key) {
    if (key === 'home_print') { host._printT = performance.now() + 300; host._printed = true; setTimeout(function () { host.bubble(h, 'doc', 1300); }, 1400); }
    if (key === 'dev_desk' && Math.random() < 0.7) host.bubble(h, ['idea', 'dots', 'note', 'sweat'][Math.floor(Math.random() * 4)], 1400);
    if (key === 'dev_board') host.bubble(h, Math.random() < 0.5 ? 'idea' : 'note', 1300);
    if (key === 'test_spot' || key === 'home_test') { host.bubble(h, Math.random() < 0.5 ? 'star' : 'laugh', 1300); var m = host.mate; if (m && !m.hidden && Math.abs(m.X - h.X) + Math.abs(m.Y - h.Y) < 30) setTimeout(function () { host.bubble(m, 'laugh', 1300); }, 700); }
    if (key === 'work_seat') host.bubble(h, Math.random() < 0.5 ? 'doc' : 'dots', 1400);
    if (key === 'home_bed') host.bubble(h, host._zz ? 'sleepy' : 'phone', 1500);
    if (key === 'booth' || key === 'event_a') host.bubble(h, 'music', 1300);
  }
  function goSpot(host, h, key, wait) {
    var sp = SP[key];
    h.go(sp.X, sp.Y, function () { arrive(h, key); h._until = performance.now() + wait; afterArrive(host, h, key); }, true);
  }
  /* 버스 놓치기: 정류장으로 가는 사이 버스가 먼저 왔다 떠나고, 주인공이 뛰다가 멈춘다 */
  function busGag(host, h, step) {
    h._seq = 'bus'; host._busGagDone = true;
    var bus = host.bus, stopAt = STOPX - 8;
    var pts = route(h, SP.road.X, SP.road.Y), len = 0, px = h.X, py = h.Y;
    pts.forEach(function (q) { len += Math.sqrt((q[0] - px) * (q[0] - px) + (q[1] - py) * (q[1] - py)); px = q[0]; py = q[1]; });
    var tArr = Math.max(1500, len / h.speed - 2600);
    if (bus.mode !== 'stop') { bus.mode = 'drive'; bus.X = stopAt - bus.speed * tArr; bus.gag = true; }
    h.go(SP.road.X, SP.road.Y, function () {
      if (bus.X < stopAt + 4 && bus.mode !== 'drive') { h._seq = null; goSpot(host, h, step, WAIT[step] || 5000); return; }
      host.bubble(h, 'bang', 700);
      h.speed = h._speed0 * 2.4;
      h.go(Math.min(h.X + 60, Math.max(h.X + 34, bus.X + 10)), WALK_A, function () {
        h.speed = h._speed0; h.pose = 'front0'; h.flip = true;
        host.bubble(h, 'sweat', 1500);
        setTimeout(function () { host.bubble(h, 'cry', 1200); }, 1500);
        setTimeout(function () { h._seq = null; goSpot(host, h, step, WAIT[step] || 5000); }, 2800);
      }, true);
    }, true);
  }
  function roomLife(host, now) {
    if (!host._nk || now > host._nk) {
      host._nk = now + 1800 + Math.random() * 2400;
      var ks = (host.crew || []).filter(function (k) { return !k.hidden; });
      if (ks.length) { var k = ks[Math.floor(Math.random() * ks.length)]; host.bubble(k, ['dots', 'doc', 'idea', 'note', 'phone'][Math.floor(Math.random() * 5)], 1400); }
      var ex = (host.extras || []).filter(function (e) { return !e.hidden; });
      if (ex.length && Math.random() < 0.6) { var e = ex[Math.floor(Math.random() * ex.length)]; host.bubble(e, DEF._dress === 'award' ? 'heart' : DEF._dress === 'expo' ? 'laugh' : DEF._dress === 'launch' ? 'star' : 'idea', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pick = [host.manager, host.mate, host.senior, host.student].filter(function (a) { return a && !a.hidden; });
      if (pick.length) {
        var a = pick[Math.floor(Math.random() * pick.length)];
        var kinds = a === host.manager ? ['doc', 'phone', 'ask'] : a === host.mate ? ['music', 'laugh', 'idea'] : a === host.senior ? ['phone', 'doc', 'star'] : ['heart', 'laugh', 'star'];
        host.bubble(a, kinds[Math.floor(Math.random() * kinds.length)], 1500);
      }
    }
  }

  DEF.life = function (host, now, dt) {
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
    follow(host);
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
    DEF._dress = id || null;
    if (host) { host.sig = ''; host.setState(host.state); if (host.hero) { host.hero._until = 0; host.hero._ext = 0; } }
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
      case 'mug': put(mugSpr(0)); break;
      case 'lamp': put(lampSpr2(true)); break;
      case 'keyboard': put(kbSpr(true, 0)); break;
      case 'monitor2': put(monSpr(10, 8, scrGame(2))); break;
      case 'headset': put(headsetSpr()); break;
      case 'whiteboard': put(wbStand(false)); break;
      case 'chair': put(chairSpr2('ergo', true)); break;
      case 'pad': put(padsSpr()); break;
      case 'testphone': put(phoneStand(0)); break;
      case 'standdesk': put(devDesk(16, true, 1)); break;
      case 'pc': put(pcSpr(0)); break;
      default: put(lapSpr(scrGame(1)));
    }
    return b.toCanvas();
  };

  /* 돌아다니는 동물: 놀이터 옆 고양이, 자취방 고양이, 편의점 앞 고양이, 정류장 비둘기 셋 */
  DEF.critters = function () {
    var walkKey = function (o) { return 5000 + o.X + o.Y + 1; };
    return [
      { kind: 'cat', X: 124, Y: 70, Z: GZ, area: [112, 56, 146, 86], color: 'amber', key: function (o) { return band(o.Y) + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: 60, Y: HY + 60, Z: 0, area: [48, HY + 50, 68, HY + 66], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: 104, Y: 200, Z: GZ, area: [94, 178, 118, 226], color: 'gray', key: function (o) { return 10000 + o.X + o.Y + 0.5; } }
    ].concat([[-92, 100], [-84, 103], [-76, 99]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [-104, 97, -66, 106], key: walkKey }; }));
  };
  DEF.size = { w: 200, h: 180 };
  DEF.place = place;
  DEF.panLimit = function () { return 0; };
  DEF.ground = ground; DEF.objects = objects; DEF.signature = signature; DEF.over = over;
  DEF.room = { W: RW, D: HY + HD, GZ: GZ };
  DEF.door = { X: 94, Y: RD + 2, outY: 12 };
  DEF.spots = SP;
  Object.keys(SP).forEach(function (k) { DEF[k] = SP[k]; });
  DEF.DECO = DECO;
  DEF.dressIds = ['jam', 'fest', 'expo', 'launch', 'award'];
  DEF.roles = ['hero', 'student', 'manager', 'mate', 'senior'];
  DEF.parts = function () {
    return {
      '자취방': homeShell(), '낮 직장 사무실': roomShell('office'), '임대 문의': roomShell('empty'), '공유 작업실': roomShell('cowork'),
      '개인 작업실': roomShell('solo'), '팀 스튜디오': roomShell('studio'), '개발실': roomShell('company'),
      '개발 책상': devDesk(28, false, 1), '높이 조절 책상': devDesk(28, true, 2), '칸막이 책상': officeDesk(true, scrSheet), '복합기': copierSpr(),
      '공유 책상': cwTable(scrArt, scrGame(1)), '시험 기기 선반': deviceShelf(30), '오락기': arcadeSpr(0), '패드 진열장': padCase(26), '책장': bookShelf(18),
      '서랍·프린터': drawerPrinter(2, true, 0), '게임 화면 장': consoleSpr(2, true), '빈백': beanSpr(), '회의 탁자': meetTable(), '커피 자리': coffeeSpr()
    };
  };
  root.GAMEDEV_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
