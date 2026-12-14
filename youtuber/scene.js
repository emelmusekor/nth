/* 유튜버 「첫 영상」 장면: 강사·게임 개발자 장면(gamedev/scene.js)의 짜임과 바깥 동네를 그대로 쓰고 두 방을 바꿨다.
   오른쪽 위 = 큰 방(1~2년차 낮 직장 사무실 또는 임대 빈 방 → 3~5년차 작업실 → 6년차부터 개인 스튜디오·MCN 스튜디오·팀 작업실),
   왼쪽 아래 = 원룸(늘 있음, 방 한구석 촬영 자리, 처음 안내 8단계가 여기서). 편집 책상(edit_desk)은 1~2년차 원룸, 그 뒤 큰 방.
   촬영 자리(shoot_spot)는 분야(여행·요리·먹방·노래·헬스·게임)마다 소품이 다르고, 단계가 오르면 큰 방의 촬영 세트로 옮겨 간다.
   세계 단위 16 = 바닥 한 칸(화면 32×16). 큰 방 X 0~104, Y 0~88(벽 48). 원룸 X 0~88, Y 156~228(벽 40).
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
    if (tooSmall(W, H)) return camFor(W, H, DEF._focusPt || SP.edit_desk);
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

  function vehicles(host, now, dt) {
    var bus = host.bus, stopAt = STOPX - 8;
    if (bus.mode === 'drive') {
      var before = bus.X; bus.X += bus.speed * dt;
      if (before < stopAt && bus.X >= stopAt) { bus.X = stopAt; bus.mode = 'stop'; bus.t = now + (bus.gag ? 900 : 2400); }
      if (bus.X > 820) { bus.mode = 'gap'; bus.t = now + 3000 + Math.random() * 5000; bus.gag = false; }
    } else if (bus.mode === 'stop') { if (now > bus.t) { bus.mode = 'drive'; bus.X += 1; } }
    else if (bus.mode === 'gap') { if (now > bus.t) { bus.mode = 'drive'; bus.X = -600; } }
    var B = host._busO; if (B) { B.X = Math.round(bus.X); B.hidden = bus.mode === 'gap'; B.key = 5000 + B.X + 23 + 110 + 6; }
    var car = host.car; car.X -= car.speed * dt; if (car.X < -640) { car.X = 760 + Math.random() * 400; car.truck = Math.random() < 0.35; }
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
     「첫 영상」 전용: 원룸(늘 있음) + 큰 방(낮 직장 사무실 → 공유 작업실 → 개인 작업실·MCN 스튜디오·팀 작업실)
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


  /* ---------- 벽 그림 ---------- */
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




  function feedFn(u, v, W, H) { // 댓글 말풍선 판
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var row = Math.floor((v - 1) / 4), lv = (v - 1) % 4, left = row % 2 === 0;
    var x0 = left ? 2 : W - 10, len = 6 + (row % 2);
    if (lv < 3 && u >= x0 && u < x0 + len) { if (lv === 1 && u > x0 && u < x0 + len - 1) return row === 1 ? C.red2 : C.slate4; return C.white; }
    if (lv === 0 && u === (left ? x0 + 1 : x0 + len - 2)) return C.white;
    return hash(u, v) < 0.3 ? C.sand1 : C.sand2;
  }


  /* =====================================================================
     「첫 영상」 전용: 원룸(늘 있음, 방 한구석 촬영 자리) + 큰 방(낮 직장 사무실 → 작업실 → 개인 스튜디오·MCN 스튜디오·팀 작업실)
     ===================================================================== */
  var FIELDS = ['travel', 'cook', 'mukbang', 'sing', 'fitness', 'game'];
  function fieldOf(st) { var f = st && st.field; return FIELDS.indexOf(f) >= 0 ? f : 'travel'; }
  function tierOf(st) { var t = st && st.tier; return t >= 2 ? 2 : t === 1 ? 1 : 0; }
  function pathOf(st) { var p = st && st.path; return p === 'mcn' || p === 'team' ? p : 'solo'; }
  function jobOf(st) { var j = st && st.job; return j === 'part' || j === 'full' ? j : 'work'; }
  function roomKind(st) { var t = tierOf(st); if (t === 0) return jobOf(st) === 'full' ? 'empty' : 'office'; if (t === 1) return 'work'; return pathOf(st); }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  function ageOf(st) { var s = st && st.stage || 0; return s >= 6 ? 2 : s >= 3 ? 1 : 0; }
  var FLOORB = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var FABRIC = { hl: C.slate5, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 };
  var PLUMB = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night2, line: C.night0 };
  function ramp3(a, A, b) { return { hl: C.white, top: A, left: a, right: b, line: C.night0 }; }
  /* 분야마다 정해진 색 */
  var FA = {
    travel: { a: C.blue2, A: C.blue3, b: C.blue1, p: C.leaf2 },
    cook: { a: C.amb2, A: C.amb3, b: C.amb1, p: C.red2 },
    mukbang: { a: C.red2, A: C.pink, b: C.red1, p: C.amb2 },
    sing: { a: C.lilac, A: C.pink, b: C.plum, p: C.mint },
    fitness: { a: C.leaf2, A: C.leaf3, b: C.leaf1, p: C.amb2 },
    game: { a: C.plum, A: C.lilac, b: C.night2, p: C.mint }
  };

  /* ---------- 글자(3×5 도트) ---------- */
  var GL = {
    A: ['xxx', 'x.x', 'xxx', 'x.x', 'x.x'], B: ['xx.', 'x.x', 'xx.', 'x.x', 'xx.'], H: ['x.x', 'x.x', 'xxx', 'x.x', 'x.x'], I: ['xxx', '.x.', '.x.', '.x.', 'xxx'],
    L: ['x..', 'x..', 'x..', 'x..', 'xxx'], N: ['xxx', 'x.x', 'x.x', 'x.x', 'x.x'], T: ['xxx', '.x.', '.x.', '.x.', '.x.'], U: ['x.x', 'x.x', 'x.x', 'x.x', 'xxx']
  };
  function signFn(str, bg, fg, frame) {
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return frame;
      var n = str.length, ox = Math.floor((W - (n * 4 - 1)) / 2), oy = Math.floor((H - 5) / 2), x = u - ox, rr = (H - 1 - v) - oy;
      if (rr >= 0 && rr < 5 && x >= 0) { var g = GL[str.charAt(Math.floor(x / 4))], gx = x % 4; if (g && gx < 3 && g[rr].charAt(gx) === 'x') return fg; }
      return bg;
    };
  }

  /* ---------- 화면 그림 ---------- */
  function scrTube(fr) { // 영상 사이트 첫 화면: 위 띠 + 썸네일 격자
    var cols = [C.blue2, C.leaf2, C.amb2, C.pink, C.lilac, C.red2];
    return function (u, v, W, H) {
      var r = H - 1 - v;
      if (r < 2) return u < 3 ? C.red2 : (u > W - 4 ? C.slate4 : C.white);
      var cw = Math.max(3, Math.floor(W / 3)), cell = Math.floor(u / cw), lu = u % cw, row = Math.floor((r - 2) / 5), lr = (r - 2) % 5;
      if (lu >= cw - 1) return C.white;
      if (lr < 3) { if (lr === 2 && lu > cw - 3) return C.night1; return cols[(cell + row * 3 + (fr >> 1)) % 6]; }
      if (lr === 3 && lu < cw - 2) return C.slate4;
      return C.white;
    };
  }
  function scrEdit(fr) { // 편집 화면: 미리보기 + 시간 막대 + 빨간 재생선
    return function (u, v, W, H) {
      var tl = Math.max(3, Math.floor(H * 0.4)), ph = (fr * 2) % Math.max(2, W - 1);
      if (v < tl) {
        if (u === ph) return C.red2;
        if (v === tl - 1) return C.slate3;
        var tr = v >> 1, c = [C.blue2, C.leaf2, C.amb2, C.pink][tr % 4];
        var st = Math.floor(hash(tr, 9) * 4), ln = 3 + Math.floor(hash(tr, 5) * (W - 5));
        return (u >= st && u < st + ln && v % 2 === 0) ? c : C.night1;
      }
      var pv = v - tl, ph2 = H - tl;
      if (u === 0 || u === W - 1 || pv === ph2 - 1) return C.night2;
      if ((u - (W >> 1)) * (u - (W >> 1)) + (pv - 2) * (pv - 2) < 3) return C.amb3;
      if (pv < 2) return C.leaf1;
      return pv < ph2 - 2 ? C.blue2 : C.blue3;
    };
  }
  function scrUp(fr) { // 올리기 화면: 썸네일 + 차오르는 막대
    return function (u, v, W, H) {
      var mid = H >> 1;
      if (u < 3 && v > mid - 2 && v < mid + 2) return u === 1 ? C.amb2 : C.pink;
      if (v === 1 || v === 0) return u < 1 + Math.floor((fr % 8) / 7 * (W - 2)) ? C.mint : C.slate4;
      if (v === 3 || v === 4) return u > 4 && u < W - 2 && (u % 2) ? C.slate5 : C.white;
      if (v > mid - 2 && v < mid + 2 && u > 3 && u < 4 + (W >> 1)) return C.slate4;
      return C.white;
    };
  }
  function scrLine(fr) { // 시청 그래프: 올라가는 면
    return function (u, v, W, H) {
      if (v === 0) return C.slate3;
      var hgt = 1 + Math.round((u / (W - 1)) * (H - 3) * (0.55 + 0.1 * (fr % 5)) + (hash(u, 7) - 0.5) * 2);
      if (v === hgt) return C.mint; if (v < hgt) return (u + v) % 4 === 0 ? C.blue3 : C.blue2;
      return C.night1;
    };
  }
  function scrFor(m, f) {
    if (m === 'chat') return scrChat(f >> 1);
    if (m === 'edit') return scrEdit(f);
    if (m === 'up') return scrUp(f);
    if (m === 'graph') return scrLine(f >> 1);
    if (m === 'tube') return scrTube(f >> 1);
    if (m === 'game') return scrGame(f);
    if (m === 'art') return scrArt;
    return scrOff;
  }

  /* ---------- 촬영 도구 ---------- */
  function phoneBox(P, x, y, z, rec, wide) { // +X 쪽을 보는 휴대폰 화면(찍는 사람이 보는 면)
    var w = wide || 5;
    P.box(x, y, z, 1, w, 9, R.dark, { paint: function (f, u, v) {
      if (f !== 'right') return null;
      if (u === 0 || v === 0 || u === w - 1 || v === 8) return C.night0;
      if (v === 7 && u === 1) return rec ? C.red2 : C.slate3;
      if (v < 3) return C.blue3; return v > 5 ? C.blue2 : (u > 1 && u < w - 2 ? C.skin2 : C.leaf2);
    } });
  }
  var RING = ['..wwwwww..', '.wW....Ww.', 'wW......Ww', 'w........w', 'w........w', 'w........w', 'wW......Ww', '.wW....Ww.', '..wwwwww..'];
  var RINGM = { w: C.white, W: C.slate5 };
  function legs(P, h0) {
    P.box(-3, 0, 0, 1, 1, 3, R.dark, { noHL: true }); P.box(3, 0, 0, 1, 1, 3, R.dark, { noHL: true }); P.box(0, 3, 0, 1, 1, 3, R.dark, { noHL: true });
    P.box(-2, 0, 3, 1, 1, 2, R.dark, { noHL: true }); P.box(2, 0, 3, 1, 1, 2, R.dark, { noHL: true }); P.box(0, 2, 3, 1, 1, 2, R.dark, { noHL: true });
    P.box(0, 0, 3, 1, 1, h0 - 3, R.dark, { noHL: true });
  }
  /* 휴대폰 삼각대(링 조명). kind: 'phone' | 'gimbal' | 'cam' */
  function tripodSpr(kind, ring, fr, mic) {
    var P = new ISO.Painter(90), rec = fr % 2 === 0;
    if (kind === 'cam') {
      legs(P, 19);
      P.box(-3, -3, 19, 7, 7, 1, R.dark);
      P.box(-3, -4, 20, 4, 9, 6, R.dark, { paint: function (f, u, v) { // 뒤쪽 화면
        if (f === 'right' && u > 0 && u < 8 && v > 0 && v < 5) return v === 4 ? C.night0 : (u === 7 && v === 3 && rec ? C.red2 : [C.blue2, C.leaf2, C.blue3][(u + v) % 3]);
        return null;
      } });
      P.box(-6, -2, 21, 3, 5, 4, R.dark, { paint: function (f, u, v) { return f === 'right' && v === 3 ? C.slate3 : null; } });
      P.box(-2, -1, 26, 3, 3, 1, R.slate);
      if (mic) { P.box(-9, 0, 27, 7, 1, 1, R.dark, { paint: function (f, u) { return f === 'top' && u > 1 && u < 6 ? C.slate4 : null; } }); }
      return P.sprite();
    }
    if (kind === 'gimbal') {
      P.box(-3, 0, 0, 7, 1, 1, R.dark, { noHL: true }); P.box(0, -3, 0, 1, 7, 1, R.dark, { noHL: true });
      P.box(0, 0, 1, 2, 2, 10, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 5 ? C.amb2 : null; } });
      P.box(-1, -1, 11, 4, 1, 3, MET); P.box(-1, 3, 11, 4, 1, 3, MET);
      P.box(0, -1, 13, 1, 5, 2, R.dark, { noHL: true });
      if (ring) P.b.blit(ISO.grid(RING, RINGM), P.ox - 5, P.oy - 24);
      phoneBox(P, 1, -2, 12, rec);
      return P.sprite();
    }
    legs(P, 16);
    if (ring) P.b.blit(ISO.grid(RING, RINGM), P.ox - 5, P.oy - 26);
    P.box(0, -3, 15, 1, 1, 1, R.dark, { noHL: true });
    phoneBox(P, 0, -2, 16, rec);
    return P.sprite();
  }
  function deskCamSpr(fr) { // 책상 위 작은 삼각대: 앉은 사람 쪽을 보는 휴대폰(뒷면에 렌즈)
    var P = new ISO.Painter(50);
    P.box(-1, -1, 0, 4, 3, 1, R.dark); P.box(0, 0, 1, 1, 1, 7, R.dark, { noHL: true });
    P.box(-2, 0, 8, 6, 1, 8, R.dark, { paint: function (f, u, v) { return f === 'left' && u === 1 && v === 6 ? C.slate3 : (f === 'left' && u === 2 && v === 6 ? (fr % 2 ? C.red2 : C.slate2) : null); } });
    P.b.blit(ISO.grid(['..wwww..', '.wW..Ww.', 'wW....Ww', 'w......w', 'wW....Ww', '.wW..Ww.', '..wwww..'], RINGM), P.ox - 4, P.oy - 8);
    return P.sprite();
  }
  function overheadSpr(strong, fr) { // 요리용: 조리대 위에서 내려다보는 거치대
    var P = new ISO.Painter(110);
    P.box(-3, -3, 0, 7, 7, 2, R.dark); P.box(0, 0, 2, 1, 1, 34, R.dark, { noHL: true });
    P.box(-24, 0, 35, 25, 1, 1, R.dark, { noHL: true });
    if (strong) P.box(-24, -1, 36, 7, 3, 1, R.dark, { paint: function (f) { return f === 'top' ? C.white : null; } });
    P.box(-24, 0, 31, 6, 1, 4, R.dark, { paint: function (f, u, v) { return f === 'left' && u === 2 && v === 1 ? (fr % 2 ? C.red2 : C.slate3) : null; } });
    return P.sprite();
  }
  function lightStand(face, big) { // 소프트박스 조명: face 'front' = 불 켜진 쪽이 보임, 'back' = 뒷면
    var P = new ISO.Painter(90), w = big ? 14 : 11;
    legs(P, 16);
    P.box(-1, -1, 16, 3, 3, 3, R.dark, { noHL: true });
    if (face === 'front') P.box(-(w >> 1), -1, 19, w, 2, w - 1, R.dark, { paint: function (f, u, v) { return f === 'left' && u > 0 && u < w - 1 && v > 0 && v < w - 2 ? (v > w - 5 ? C.white : C.cream) : null; } });
    else P.box(-1, -(w >> 1), 19, 2, w, w - 1, R.dark, { paint: function (f, u, v) { return f === 'right' && (u + v) % 4 === 0 ? C.slate3 : null; } });
    return P.sprite();
  }
  function micArm() { // 책상 클램프 마이크: 팝 필터 달린 큰 마이크
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 3, 3, 1, R.dark); P.box(1, 1, 1, 1, 1, 12, R.dark, { noHL: true }); P.box(1, 1, 13, 8, 1, 1, R.dark, { noHL: true });
    P.box(8, 0, 9, 3, 3, 5, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.slate3 : (f !== 'top' && v === 2 ? C.slate2 : null); } });
    P.b.blit(ISO.grid(['.kkk.', 'kwwwk', 'kw.wk', 'kwwwk', '.kkk.'], { k: C.night1, w: C.slate5 }), P.ox + 6, P.oy - 3);
    return P.sprite();
  }
  function ifaceSpr() { // 오디오 인터페이스
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 8, 5, 2, R.dark, { paint: function (f, u, v) { if (f === 'left' && v === 1) return u === 1 || u === 4 ? C.amb2 : (u === 6 ? C.mint : C.slate3); return null; } });
    return P.sprite();
  }
  function captureSpr() {
    var P = new ISO.Painter(30);
    P.box(0, 0, 0, 5, 3, 2, R.dark, { paint: function (f, u, v) { return f === 'left' && v === 1 && u === 3 ? C.red2 : null; } });
    P.box(5, 1, 0, 2, 1, 1, R.slate);
    return P.sprite();
  }
  function thumbSpr() { // 썸네일 초안 종이
    var P = new ISO.Painter(40);
    P.box(0, 0, 0, 9, 6, 1, PAPER, { paint: function (f, u, v) {
      if (f !== 'top') return null;
      if (u === 0 || v === 0 || u === 8 || v === 5) return C.slate4;
      if (u < 3 && v > 1 && v < 5) return u === 1 ? C.amb2 : C.skin2;
      if (u > 3 && v === 1) return C.red2; if (u > 3 && v === 3) return C.blue2;
      return C.cream;
    } });
    P.box(8, 4, 1, 3, 1, 1, R.red, { noHL: true });
    return P.sprite();
  }

  /* ---------- 분야 소품 ---------- */
  function suitcaseSpr(big) {
    var P = new ISO.Painter(70), w = big ? 14 : 12, d = big ? 8 : 7, h = big ? 18 : 14, ca = FA.travel;
    [[1, 1], [w - 2, 1], [1, d - 2], [w - 2, d - 2]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 2, R.dark, { noHL: true }); });
    P.box(0, 0, 2, w, d, h, ramp3(ca.a, ca.A, ca.b), { paint: function (f, u, v) {
      if (f === 'top') return u === (w >> 1) ? ca.b : null;
      if (v === 4 || v === h - 5) return ca.b;
      if (f === 'left' && u > 1 && u < 5 && v > 7 && v < 11) return C.amb3;
      if (f === 'left' && u > 6 && u < 9 && v > 6 && v < 9) return C.pink;
      if (u % 4 === 3) return ca.b;
      return null;
    } });
    P.box(w - 4, (d >> 1), 2 + h, 3, 1, 3, R.dark, { noHL: true });
    return P.sprite();
  }
  function backpackSpr() {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 9, 6, 13, R.green, { paint: function (f, u, v) { if (f === 'left') { if (v > 1 && v < 6 && u > 1 && u < 8) return u === 4 ? C.leaf0 : C.leaf1; if (v === 9) return C.leaf0; } return null; } });
    P.box(1, 1, 13, 7, 4, 2, R.green);
    P.box(-1, 1, 14, 11, 3, 3, R.amber, { paint: function (f, u) { return f === 'left' && u % 3 === 0 ? C.amb0 : null; } });
    return P.sprite();
  }
  function globeSpr() {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 6, 6, 1, R.wood); P.box(2, 2, 1, 1, 1, 6, R.dark, { noHL: true });
    P.b.blit(ISO.grid(['..kkkk..', '.kbbGbk.', 'kbGGbbbk', 'kbGbbGGk', 'kbbbGGbk', '.kbGbbk.', '..kkkk..'], { k: C.night0, b: C.blue2, G: C.leaf2 }), P.ox - 3, P.oy - 17);
    return P.sprite();
  }
  function counterSpr(big, fr) {
    var L = big ? 38 : 26, P = new ISO.Painter(PS(L, 10, 40));
    P.box(0, 0, 0, L, 10, 11, WHITE, { paint: function (f, u, v) { if (f === 'left') { if (u % 13 === 0) return C.slate4; if (v === 6 && u % 13 === 6) return C.slate3; if (v < 2) return C.slate3; } return null; } });
    P.box(-1, -1, 11, L + 2, 12, 1, R.wood);
    P.box(3, 2, 12, 8, 7, 1, R.dark, { paint: function (f, u, v) { return f === 'top' && (u === 2 || u === 5) && (v === 2 || v === 4) ? (fr % 2 ? C.amb3 : C.blue3) : null; } });
    P.box(4, 3, 13, 6, 5, 4, MET, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.slate3 : (f === 'top' ? C.slate2 : null); } });
    P.box(10, 4, 15, 2, 1, 1, R.dark, { noHL: true });
    P.box(L - 14, 3, 12, 9, 6, 1, R.wood);
    P.box(L - 13, 4, 13, 2, 2, 2, R.red, { noHL: true }); P.box(L - 10, 5, 13, 3, 2, 1, R.green, { noHL: true }); P.box(L - 6, 4, 13, 2, 2, 2, R.amber, { noHL: true });
    P.box(L - 4, 7, 13, 3, 1, 1, MET, { noHL: true });
    if (big) { P.box(15, 2, 12, 5, 5, 6, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 2 ? C.red2 : null; } }); P.box(21, 3, 12, 3, 3, 8, R.green, { noHL: true }); }
    for (var s = 0; s < 3; s++) { var ph = (fr + s * 3) % 8; if (ph < 6) P.dot(6 + (s % 2), 5 + (s % 2), 18 + ph, s === 1 ? C.slate6 : C.white); }
    return P.sprite();
  }
  function lowTable(big, fr) {
    var L = big ? 32 : 24, D = big ? 14 : 12, P = new ISO.Painter(PS(L, D, 40));
    [[1, 1], [L - 2, 1], [1, D - 2], [L - 2, D - 2]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 6, R.darkwood, { noHL: true }); });
    P.box(0, 0, 6, L, D, 2, R.wood);
    var spots = big ? [[2, 1], [10, 1], [18, 1], [3, 7], [11, 7], [19, 7]] : [[2, 1], [9, 1], [16, 1], [6, 6]], cols = [C.red2, C.amb2, C.leaf2, C.pink, C.blue2, C.amb3];
    spots.forEach(function (sp, i) {
      var bx = sp[0], by = sp[1], cc = cols[i % cols.length];
      P.box(bx, by, 8, 5, 5, 3, WHITE, { paint: function (f, u, v) { return f === 'top' ? (u > 0 && u < 4 && v > 0 && v < 4 ? cc : null) : (v === 0 ? C.slate4 : null); } });
      var ph = (fr + i * 2) % 8; if (ph < 6) P.dot(bx + 2, by + 2, 12 + ph, C.white);
      if (ph < 3) P.dot(bx + 3, by + 2, 15 + ph, C.slate6);
    });
    P.box(L - 6, D - 3, 8, 4, 1, 1, R.wood, { noHL: true });
    return P.sprite();
  }
  function cushionSpr(col) { var P = new ISO.Painter(40); P.box(0, 0, 0, 10, 10, 3, col || R.red, { paint: function (f, u, v) { return f === 'top' && u > 3 && u < 7 && v > 3 && v < 7 ? C.amb2 : null; } }); return P.sprite(); }
  function micStandSpr() {
    var P = new ISO.Painter(60);
    P.box(-2, -2, 0, 5, 5, 1, R.dark); P.box(0, 0, 1, 1, 1, 18, R.dark, { noHL: true });
    P.box(0, 0, 19, 1, 3, 1, R.dark, { noHL: true });
    P.box(-1, 2, 17, 3, 3, 5, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 2 ? C.slate3 : (f !== 'top' && v === 3 ? C.slate2 : null); } });
    P.b.blit(ISO.grid(['.kkkkk.', 'kwwwwwk', 'kw...wk', 'kwwwwwk', '.kkkkk.'], { k: C.night1, w: C.slate5 }), P.ox - 5, P.oy - 24);
    return P.sprite();
  }
  function pianoSpr(big) {
    var L = big ? 32 : 26, P = new ISO.Painter(PS(L, 12, 30));
    P.box(1, 1, 0, 1, 1, 10, R.dark, { noHL: true }); P.box(L - 3, 1, 0, 1, 1, 10, R.dark, { noHL: true });
    P.box(1, 8, 0, 1, 1, 10, R.dark, { noHL: true }); P.box(L - 3, 8, 0, 1, 1, 10, R.dark, { noHL: true });
    P.box(0, 0, 10, L, 10, 2, R.dark, { paint: function (f, u, v) {
      if (f === 'top') { if (v < 3) return u % 5 === 2 ? C.mint : C.slate1; if (v > 8) return null; return v < 6 && (u % 7 === 3 || u % 7 === 5 || u % 7 === 6) ? C.night0 : (u % 3 === 2 ? C.slate5 : C.white); }
      return null;
    } });
    return P.sprite();
  }
  function matSpr(big) {
    var d = big ? 28 : 22, a = FA.fitness, P = new ISO.Painter(PS(14, d, 6));
    P.box(0, 0, 0, 12, d, 1, ramp3(a.a, a.A, a.b), { noHL: true, paint: function (f, u, v) { return f === 'top' && (u === 0 || u === 11 || v === 0 || v === d - 1) ? a.b : (f === 'top' && v === (d >> 1) && u > 2 && u < 9 ? a.A : null); } });
    return P.sprite();
  }
  function dumbbellSpr() {
    var P = new ISO.Painter(40);
    P.box(0, 1, 0, 4, 3, 4, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.slate4 : null; } });
    P.box(0, 7, 0, 4, 3, 4, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.slate4 : null; } });
    P.box(1, 4, 1, 2, 3, 1, MET, { noHL: true });
    return P.sprite();
  }
  function dumbbellRack() {
    var P = new ISO.Painter(70);
    P.box(0, 0, 0, 5, 24, 3, R.dark); P.box(1, 1, 3, 3, 22, 2, R.dark);
    for (var i = 0; i < 5; i++) { var h = 3 + (i % 3); P.box(0, 1 + i * 4, 5, 4, 3, h, i % 2 ? R.red : R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 1 ? C.slate4 : null; } }); }
    return P.sprite();
  }
  function rollerSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 10, 4, 4, R.blue, { paint: function (f, u) { return f === 'left' && u % 3 === 1 ? C.blue3 : null; } }); return P.sprite(); }
  function benchSpr2() {
    var P = new ISO.Painter(70);
    [[1, 1], [16, 1], [1, 6], [16, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 5, R.dark, { noHL: true }); });
    P.box(0, 0, 5, 19, 8, 3, R.dark, { paint: function (f, u, v) { return f === 'top' && v > 0 && v < 7 ? (u % 6 === 0 ? C.night1 : C.night2) : null; } });
    return P.sprite();
  }

  function gdeskSpr(fr, big) { // 게임 책상: 큰 화면(앞면 +Y)과 색이 바뀌는 줄 조명
    var L = big ? 36 : 28, P = new ISO.Painter(PS(L, 14, 36)), cols = [C.red2, C.amb3, C.mint, C.blue3, C.lilac, C.pink];
    [[0, 0], [L - 1, 0], [0, 11], [L - 1, 11]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 12, R.dark, { noHL: true }); });
    P.box(0, 0, 12, L, 12, 2, R.dark, { paint: function (f, u, v) {
      if (f === 'left' && v === 0) return cols[(u + fr) % 6]; if (f === 'right' && v === 0) return cols[(u + fr + 2) % 6]; return null;
    } });
    monitorOn(P, 4, 2, 14, big ? 16 : 12, big ? 10 : 8, 'Y', scrGame(fr));
    if (big) monitorOn(P, 21, 2, 14, 10, 8, 'Y', scrChat(fr >> 1));
    P.box(L - 12, 7, 14, 8, 3, 1, R.dark, { paint: function (f, u, v) { return f === 'top' && (u + v) % 2 ? C.slate3 : null; } });
    P.box(L - 5, 8, 14, 3, 3, 1, R.dark, { paint: function (f, u) { return f === 'top' ? (u === 1 ? C.red2 : C.slate2) : null; } });
    return P.sprite();
  }
  function gchairSpr(back) {
    var P = new ISO.Painter(60), c = R.dark;
    if (back) { P.box(3, 0, 6, 1, 1, 5, MET, { noHL: true }); P.box(-1, 0, 10, 9, 2, 13, c, { paint: function (f, u, v) { return f === 'left' && u > 2 && u < 6 && v > 1 && v < 12 ? C.red2 : null; } }); P.box(0, 0, 23, 7, 2, 2, c, { paint: function (f, u) { return f === 'left' && u === 3 ? C.white : null; } }); }
    else { P.box(-1, 3, 0, 10, 1, 1, R.dark); P.box(3, -1, 0, 1, 9, 1, R.dark); P.box(3, 3, 1, 2, 2, 5, MET, { noHL: true }); P.box(0, 0, 6, 8, 7, 2, c, { paint: function (f, u) { return f === 'top' && (u === 0 || u === 7) ? C.red2 : null; } }); }
    return P.sprite();
  }
  function droneSpr(fr) {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 6, 6, 1, R.dark);
    P.box(1, 1, 1, 4, 4, 2, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 1 && u === 2 ? (fr % 2 ? C.red2 : C.mint) : null; } });
    [[-2, -2], [6, -2], [-2, 6], [6, 6]].forEach(function (p) { P.box(p[0], p[1], 2, 1, 1, 1, R.dark, { noHL: true }); P.box(p[0] - 1, p[1], 3, 3, 1, 1, R.slate, { noHL: true }); });
    return P.sprite();
  }
  function gimbalSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 2, 2, 8, R.dark, { paint: function (f, u, v) { return f !== 'top' && v === 4 ? C.amb2 : null; } }); P.box(-1, -1, 8, 4, 1, 3, MET); phoneBox(P, 1, -1, 9, false, 3); return P.sprite(); }
  function inductionSpr(fr) {
    var P = new ISO.Painter(50);
    P.box(0, 0, 0, 14, 10, 2, R.dark, { paint: function (f, u, v) { return f === 'top' && (((u === 4 || u === 10) && v === 4) || (u > 2 && u < 6 && v > 2 && v < 7 && (u + v) % 2 === 0 && fr % 2)) ? C.red2 : null; } });
    P.box(8, 2, 2, 5, 5, 4, MET, { paint: function (f) { return f === 'top' ? C.slate2 : null; } });
    return P.sprite();
  }
  function asmrMic() {
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 5, 5, 1, R.dark); P.box(2, 2, 1, 1, 1, 10, R.dark, { noHL: true });
    P.b.blit(ISO.grid(['.kkkk.', 'kwwwwk', 'kwhhwk', 'kwhhwk', 'kwwwwk', '.kkkk.'], { k: C.night1, w: C.slate4, h: C.white }), P.ox - 3, P.oy - 18);
    return P.sprite();
  }
  function boothFoam() { // 흡음 부스: 둘러친 판
    var P = new ISO.Painter(90), pt = function (f, u, v) { if (f === 'top') return null; return ((u >> 1) + (v >> 1)) % 2 ? C.night3 : C.night1; };
    P.box(0, 0, 0, 22, 2, 28, R.night, { paint: pt }); P.box(0, 2, 0, 2, 16, 28, R.night, { paint: pt });
    return P.sprite();
  }
  function rackSquat() {
    var P = new ISO.Painter(80);
    [[0, 0], [14, 0], [0, 12], [14, 12]].forEach(function (p) { P.box(p[0], p[1], 0, 2, 2, 30, R.dark, { noHL: true, paint: function (f, u, v) { return v % 5 === 2 ? C.slate4 : null; } }); });
    P.box(0, 0, 28, 16, 2, 2, R.dark, { noHL: true }); P.box(0, 12, 28, 16, 2, 2, R.dark, { noHL: true });
    P.box(-4, 1, 22, 24, 1, 1, MET, { noHL: true }); P.box(-3, 1, 19, 2, 1, 6, R.dark, { noHL: true }); P.box(17, 1, 19, 2, 1, 6, R.dark, { noHL: true });
    return P.sprite();
  }
  function mirrorFn(u, v, W, H) { // 전신 거울(벽)
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
    return ((u + v) % 7 < 2) ? C.white : (v > (H >> 1) ? C.blue3 : C.slate6);
  }

  /* ---------- 분야 벽 그림 ---------- */
  function mapFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    var x = u / W, y = v / H, land = (x > 0.12 && x < 0.4 && y > 0.45 && y < 0.85) || (x > 0.45 && x < 0.62 && y > 0.3 && y < 0.7) || (x > 0.62 && x < 0.88 && y > 0.5 && y < 0.88) || (x > 0.3 && x < 0.45 && y > 0.2 && y < 0.4);
    if ((u + v) % 7 === 3 && (u % 2) && x > 0.3 && x < 0.7 && y > 0.4 && y < 0.6) return C.red2;
    if (u === Math.floor(W * 0.3) && v === Math.floor(H * 0.6)) return C.red2;
    if (u === Math.floor(W * 0.55) && v === Math.floor(H * 0.55)) return C.amb3;
    if (u === Math.floor(W * 0.75) && v === Math.floor(H * 0.5)) return C.pink;
    return land ? ((u + v) % 5 === 0 ? C.leaf1 : C.leaf2) : (hash(u, v) < 0.1 ? C.blue3 : C.blue2);
  }
  function utensilFn(u, v, W, H) { // 요리 도구 걸이
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    if (v === H - 3) return C.slate3;
    var c = Math.floor(u / 4), lu = u % 4;
    if (v < H - 3 && lu === 1) { var len = 4 + (c * 5) % 5; if (v > H - 3 - len) return [C.slate4, C.wood3, C.slate3, C.amb2][c % 4]; }
    return C.cream;
  }
  function menuFn(u, v, W, H) { // 먹방 메뉴판
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood1;
    if (v === H - 2) return C.red2;
    if (v < 3 && u % 4 < 2) return C.red1;
    if (v % 3 === 0 && u > 2 && u < W - 3 - (v % 2) * 3) return u === 3 ? C.red2 : C.white;
    if (v % 3 === 2 && u > W - 5 && u < W - 2) return C.amb2;
    return C.night2;
  }
  function foamFn(u, v, W, H) { // 흡음재
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    var a = (u >> 2) + (v >> 2);
    if (a % 2 === 0 && (u % 4 === 0 || v % 4 === 0)) return C.night1;
    return a % 2 ? C.night2 : C.night3;
  }
  function gamePosterFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    var inv = ['..k.....k..', '...k...k...', '..kkkkkkk..', '.kk.kkk.kk.', 'kkkkkkkkkkk', 'k.kkkkkkk.k', 'k.k.....k.k', '...kk.kk...'];
    var iu = u - ((W - 11) >> 1), iv = H - 3 - v;
    if (iu >= 0 && iu < 11 && iv >= 0 && iv < 8 && inv[iv].charAt(iu) === 'k') return C.mint;
    if (v === 1 || v === H - 2) return C.lilac;
    return v < 4 && u % 3 === 0 ? C.pink : C.night1;
  }
  function fitPosterFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (v > H - 4) return C.leaf2;
    var cx = W >> 1, dx = Math.abs(u - cx);
    if (v > 2 && v < 6 && dx < 3) return C.slate1;
    if (v >= 6 && v < H - 3 && dx === 2) return C.red2;
    if (v === H - 5 && dx < 5) return C.slate1;
    return C.cream;
  }
  var FWALL = { travel: [20, 12, mapFn], cook: [16, 11, utensilFn], mukbang: [18, 11, menuFn], sing: [20, 11, foamFn], fitness: [12, 11, fitPosterFn], game: [18, 11, gamePosterFn] };
  function fieldShelf(len, f) { // 분야 소품 선반
    var P = new ISO.Painter(PS(9, len, 40)), a = FA[f];
    P.box(0, 0, 0, 9, len, 26, R.darkwood, { paint: function (face, u, v) {
      if (face !== 'right') return null;
      var sh = v % 9; if (sh === 0 || u === 0 || u === len - 1) return C.wood1;
      var row = Math.floor(v / 9), cell = Math.floor(u / 5), cu = u % 5, h = hash(cell, row + 4);
      if (sh > 6 || cu === 0) return C.wood0;
      var cl = [a.a, a.A, C.white, a.p, C.slate5][Math.floor(h * 5)];
      if (f === 'travel') return h < 0.5 ? (sh < 4 ? cl : C.wood0) : (cu < 3 && sh < 5 ? C.blue1 : C.wood0);
      if (f === 'cook') return sh < 3 + Math.floor(h * 3) ? (cu === 4 ? C.wood0 : (cell % 2 ? C.cream : C.amb2)) : C.wood0;
      if (f === 'mukbang') return sh < 5 && cu < 4 ? (sh === 3 ? C.white : cl) : C.wood0;
      if (f === 'sing') return sh < 5 && cu > 0 && cu < 4 ? (cu === 2 ? C.night0 : (h < 0.5 ? C.plum : C.slate5)) : C.wood0;
      if (f === 'fitness') return sh < 2 + Math.floor(h * 4) && cu < 4 ? (cell % 2 ? C.red2 : C.slate4) : C.wood0;
      return sh < 5 && cu < 4 ? (sh === 3 && cu === 2 ? C.white : cl) : C.wood0;
    } });
    return P.sprite();
  }
  function photoFn(u, v) { // 1,000명 기념 사진(여럿이 모인 사진)
    if (v < 3) return C.blue3;
    var k = Math.floor(u / 3);
    if (v < 6 && u % 3 < 2) return [C.wood1, C.night1, C.wood2, C.slate2][k % 4];
    if (v < 8 && u % 3 < 2) return [C.red2, C.amb2, C.leaf2, C.blue2][k % 4];
    return v === 8 ? C.skin1 : C.sand2;
  }
  function silverFn(u, v, W, H) { // 10만 구독 기념패(은색, 재생 단추)
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.white;
    var cx = W >> 1, cy = H >> 1, du = u - cx + 2, dv = v - cy;
    if (du >= 0 && du < 6 && Math.abs(dv) <= (5 - du) / 2 + 0.2 && v > 2 && v < H - 3) return C.red2;
    if (v > 2 && v < H - 3 && u > 2 && u < W - 3) return (u + v) % 5 === 0 ? C.white : C.slate4;
    return C.slate5;
  }
  function curtainFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
    if (v === H - 2) return C.night3;
    return (u % 4 === 1) ? C.night3 : (u % 4 === 3 ? C.night1 : C.night2);
  }
  function neonFn2(u, v, W, H) { // 재생 단추 모양 네온(글자 없음)
    var dx = Math.abs(u - (W >> 1)), hw = (W >> 1);
    if (((v === 2 || v === H - 3) && dx < hw - 3) || ((dx === hw - 2 || dx === hw - 3) && v > 3 && v < H - 4) || (dx === hw - 1 && (v === 3 || v === H - 4))) return C.pink;
    var tu = u - (W >> 1) + 3, tv = v - (H >> 1);
    if (tu >= 0 && tu < 7 && Math.abs(tv) <= (6 - tu) / 2 + 0.3) return C.white;
    return null;
  }
  /* 촬영 배경: 분야마다 그림이 다르다 */
  function backdropFn(f) {
    return function (u, v, W, H) {
      var x = u / W, y = v / H;
      if (f === 'travel') {
        var pk = Math.max(0, 0.36 - Math.abs(x - 0.3) * 0.9), pk2 = Math.max(0, 0.28 - Math.abs(x - 0.72) * 0.8), top = Math.max(pk, pk2);
        if (y < top + 0.1) return y > top + 0.03 ? ((u + v) % 6 < 1 ? C.slate3 : C.slate4) : C.white;
        if ((Math.abs(x - 0.3) < 0.12 && Math.abs(y - 0.78) < 0.06) || (Math.abs(x - 0.75) < 0.1 && Math.abs(y - 0.62) < 0.05) || (Math.abs(x - 0.52) < 0.07 && Math.abs(y - 0.86) < 0.04)) return C.white;
        if (y < 0.14) return C.leaf1;
        return y > 0.5 ? C.blue3 : C.blue2;
      }
      if (f === 'cook') {
        if (v === H - 12 || v === H - 13) return C.wood3;
        if (v > H - 12 && v < H - 3 && u % 5 < 4) return [C.red2, C.amb2, C.leaf2, C.cream][Math.floor(u / 5) % 4];
        if (u % 5 === 0 || v % 5 === 0) return C.sand2;
        return C.cream;
      }
      if (f === 'mukbang') {
        if (v > H - 4) return C.red0;
        var dx = u - W * 0.7, dy = v - H * 0.65;
        if (dx * dx + dy * dy < 14) return C.amb3;
        return (u % 4 < 2) ? C.red2 : C.red1;
      }
      if (f === 'sing') {
        var a = (u >> 2) + (v >> 2), sq = a % 2 ? C.night2 : C.night3;
        if ((u % 4 === 0 || v % 4 === 0) && a % 2 === 0) sq = C.night1;
        if (v === (H >> 1) && u > 2 && u < W - 3) return C.pink;
        return sq;
      }
      if (f === 'fitness') {
        if (u % 6 < 1) return C.wood2; if (v % 5 === 2 && u % 6 !== 0) return C.wood3;
        if (v > H - 5) return C.leaf1;
        return u % 6 < 3 ? C.leaf3 : C.leaf2;
      }
      if (u % 6 === 0 || v % 6 === 0) return ((u + v) % 4 < 2) ? C.mint : C.lilac;
      var ix = u - ((W - 9) >> 1), iy = (H >> 1) + 2 - v;
      if (ix >= 0 && ix < 9 && iy >= 0 && iy < 6 && ['.k.....k.', '..k...k..', '.kkkkkkk.', 'kk.kkk.kk', 'kkkkkkkkk', 'k.kkkkk.k'][iy].charAt(ix) === 'k') return C.pink;
      return v % 2 ? C.night1 : C.night2;
    };
  }
  function ledWallFn(f) {
    var m = backdropFn(f);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night0;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate1;
      return m(u - 2, v - 2, W - 4, H - 4);
    };
  }
  function backdropSpr(f, W) { // 촬영 배경판(발이 달린 큰 판, +X 쪽을 보고 선다)
    var H = 32, P = new ISO.Painter(PS(4, W, 50)), fn = backdropFn(f);
    P.box(0, 0, 0, 3, 3, 2, R.dark); P.box(0, W - 3, 0, 3, 3, 2, R.dark);
    P.box(0, 0, 2, 2, W, H + 2, R.dark, { paint: function (face, u, v) {
      if (face !== 'right') return null;
      if (u === 0 || u === W - 1 || v === 0 || v === H + 1) return C.slate2;
      return fn(W - 1 - u, v - 1, W, H);
    } });
    return P.sprite();
  }
  function stringLights(len, fr) { // 배경 선반 꾸미기: 작은 전구 줄
    var P = new ISO.Painter(PS(4, len, 50));
    for (var y = 0; y < len; y += 2) { var z = 30 - Math.round(Math.sin(y / len * Math.PI * 2) * 2 + 2); P.box(0, y, z, 1, 1, 1, R.dark, { noHL: true }); if (y % 4 === 0) P.dot(1, y, z - 1, [C.amb3, C.pink, C.mint, C.white][((y >> 2) + fr) % 4]); }
    return P.sprite();
  }
  function shelfDecor(f) { // 배경 앞 작은 선반: 화분, 상자, 책
    var P = new ISO.Painter(70), a = FA[f];
    P.box(0, 0, 8, 5, 18, 1, R.wood); P.box(0, 1, 0, 1, 1, 8, R.dark, { noHL: true }); P.box(0, 16, 0, 1, 1, 8, R.dark, { noHL: true });
    P.box(1, 1, 9, 3, 3, 3, R.cream, { paint: function (face, u, v) { return face !== 'top' && v === 1 ? C.amb1 : null; } });
    P.dot(2, 2, 12, C.leaf2); P.dot(2, 2, 13, C.leaf3); P.dot(1, 2, 12, C.leaf1); P.dot(3, 2, 12, C.leaf1);
    P.box(1, 6, 9, 3, 3, 4, ramp3(a.a, a.A, a.b));
    P.box(1, 11, 9, 3, 5, 3, R.cream, { paint: function (face, u, v) { return face === 'right' ? ((u + v) % 2 ? C.red2 : C.blue2) : null; } });
    return P.sprite();
  }
  function crate(big) { // 협찬 상자 더미(스티커 붙은 상자)
    var P = new ISO.Painter(70), tape = [C.red2, C.blue2, C.leaf2];
    var put = function (x, y, z, w, d, h, i) { P.box(x, y, z, w, d, h, BOX, { paint: function (f, u, v) { if (f === 'top' && u === (w >> 1)) return tape[i % 3]; if (f === 'left' && v > h - 5 && u > 1 && u < w - 2 && v < h - 2) return tape[i % 3]; if (f === 'right' && u > 1 && u < 5 && v > 1 && v < 4) return C.white; return null; } }); };
    put(0, 0, 0, 14, 10, 9, 0); put(1, 11, 0, 11, 9, 7, 1); put(2, 1, 9, 10, 8, 7, 2); if (big) put(15, 1, 0, 9, 9, 6, 1);
    return P.sprite();
  }
  function trophyBox() { // 기념패 받는 날 상자
    var P = new ISO.Painter(40); P.box(0, 0, 0, 9, 6, 3, R.dark, { paint: function (f, u, v) { return f === 'top' && u > 1 && u < 7 && v > 1 && v < 4 ? C.slate5 : null; } }); return P.sprite();
  }
  function bannerFan(col) {
    var P = new ISO.Painter(80); P.box(0, 0, 0, 1, 1, 30, R.dark, { noHL: true }); P.box(14, 0, 0, 1, 1, 30, R.dark, { noHL: true });
    P.box(1, 0, 8, 13, 1, 22, col, { paint: function (f, u, v) { if (f === 'left') { if (v > 11 && v < 16 && u > 3 && u < 9) return v === 13 ? C.red2 : C.white; if (v > 7 && v < 10 && u > 1 && u < 12) return C.white; } return null; } });
    return P.sprite();
  }


  /* ---------- 큰 방 껍데기 ---------- */
  function inSet(X, Y) { return X >= 6 && X < 48 && Y >= 42 && Y < 86; }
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
      var zone = inSet(X, Y), edge = X === 6 || X === 47 || Y === 42 || Y === 85;
      if (kind === 'work') {
        if (zone) return edge ? C.slate3 : ((((X >> 2) + (Y >> 2)) & 1) ? C.slate6 : C.white);
        var plank = Math.floor(Y / 6), off = (plank * 23) % 44; if (Y % 6 === 0 || (X + off) % 44 === 0) return C.wood2; if (h < 0.008) return C.wood1; return plank % 3 === 1 ? C.wood3 : C.wood4;
      }
      if (kind === 'solo') {
        if (zone) return edge ? C.plum : ((((X >> 2) + (Y >> 2)) & 1) ? C.night1 : C.night2);
        if (X % 5 === 0) return C.wood0; return (Math.floor(X / 5) + (Y >> 4)) % 2 ? C.wood1 : C.wood2;
      }
      if (kind === 'team') {
        if (zone) return edge ? C.wood2 : ((((X >> 2) + (Y >> 2)) & 1) ? C.cream : C.sand3);
        if (X > 52 && X < 94 && Y > 50 && Y < 84) { var e = X === 53 || X === 93 || Y === 51 || Y === 83; return e ? TL.t0 : ((X + Y) % 6 < 3 ? TL.t1 : TL.t2); }
        var pk = Math.floor(Y / 5); if (Y % 5 === 0 || (X + pk * 17) % 36 === 0) return C.wood1; return pk % 2 ? C.wood2 : C.wood3;
      }
      if (zone) return edge ? TL.t1 : ((((X >> 2) + (Y >> 2)) & 1) ? C.slate1 : C.slate2); // mcn
      if (X > 84 && X < 100) return (Y & 3) === 0 ? C.blue1 : C.blue2;
      if ((X & 7) === 0 || (Y & 7) === 0) return C.slate4; return (((X >> 3) + (Y >> 3)) & 1) ? C.slate5 : C.slate6;
    };
  }
  function roomDecals(side, kind, f) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'office' || kind === 'empty') { A(12, 16, 30, 24, blindsFn(se, nt, kind === 'empty')); A(52, 16, 30, 24, blindsFn(se, nt)); if (kind === 'office') { A(90, 32, 7, 7, clockFn); A(46, 40, 25, 7, signFn('HANBIT', TL.t1, C.white, C.night0)); } }
      else if (kind === 'work') A(64, 12, 36, 30, windowFn(se, nt));
      else if (kind === 'solo') A(66, 14, 32, 26, windowFn(se, nt, C.plum));
      else if (kind === 'team') { A(64, 14, 18, 26, windowFn(se, nt)); A(84, 14, 18, 26, windowFn(se, nt)); }
      else { A(62, 10, 40, 32, glassFn(se, nt)); A(8, 34, 26, 9, signFn('HANUL', C.night1, C.amb3, C.slate3)); }
      if (DEF._dress === 'silver' || DEF._dress === 'fanmeet') {
        var bc = DEF._dress === 'silver' ? C.red1 : TL.t1;
        A(20, 43, 64, 4, function (u, v, W) { if (u === 0 || u === W - 1) return C.amb2; if ((v === 1 || v === 2) && u > 6 && u < W - 6 && (u * 5 + v * 3) % 4) return C.cream; return bc; });
      }
    } else {
      if (kind === 'office') { A(6, 24, 9, 12, calFn); A(42, 22, 22, 16, chartFn); }
      else if (kind === 'empty') { A(42, 22, 22, 16, ghostFn); A(8, 26, 9, 12, ghostFn); }
      else if (kind === 'solo') A(6, 32, 30, 15, neonFn2);
      else if (kind === 'mcn') A(40, 8, 44, 32, ledWallFn(f));
      else if (kind === 'team') A(8, 30, 28, 13, plannerFn);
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
      if (kind === 'work') { if (v < 3) return C.slate2; if (v < 9) return v === 8 ? C.wood2 : C.wood3; return L ? C.sand3 : C.cream; }
      if (kind === 'solo') { if (v < 8) return v === 7 ? C.wood3 : C.wood1; if (v === WH - 4) return ((U >> 2) & 1) ? C.mint : C.lilac; return L ? C.night1 : C.night2; }
      if (kind === 'team') { if (v < 14) { if (v === 13) return C.wood4; if (U % 8 === 0) return C.wood1; return L ? C.wood2 : C.wood3; } return L ? C.sand3 : C.cream; }
      if (v < 3) return C.slate3; if (v >= 14 && v < 17) return v === 15 ? TL.t1 : TL.t2; return L ? C.slate6 : C.white;
    };
  }
  function roomShell(kind, f) {
    var P = new ISO.Painter(440);
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(kind), noHL: true });
    var WR = kind === 'solo' ? R.night : kind === 'team' ? { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 } : kind === 'work' ? { hl: C.white, top: C.slate5, left: C.sand3, right: C.sand2, line: C.wood0 } : { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate2 };
    P.box(-4, -4, 0, RW + 8, 4, WH, WR, { paint: roomWallPaint(roomDecals('R', kind, f), 'R', kind) });
    P.box(-4, 0, 0, 4, RD + 4, WH, WR, { paint: roomWallPaint(roomDecals('L', kind, f), 'L', kind) });
    return P.sprite();
  }

  /* ---------- 원룸 껍데기 ---------- */
  function homeFloor(f, u, v) {
    if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
    var X = u - 4, Y = v - 4;
    if (X < 0 || Y < 0) return C.slate4;
    if (X >= 72 && Y >= 46 && Y < 70) return (((X >> 2) + (Y >> 2)) & 1) ? C.slate5 : C.slate6;
    if (X === 71 && Y >= 46 && Y < 70) return C.slate3;
    if (X > 26 && X < 72 && Y > 26 && Y < 60) { if (X === 27 || X === 71 || Y === 27 || Y === 59) return C.blue1; var r = ((X >> 2) + (Y >> 2)) % 3; return r === 0 ? C.blue2 : r === 1 ? C.cream : C.blue3; }
    if (X % 8 === 0) return C.wood3;
    if (hash(X, Y) < 0.01) return C.wood2;
    return ((X >> 3) % 3 === 1) ? C.wood3 : C.wood4;
  }
  function homeDecals(side) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') { A(3, 16, 21, 18, windowFn(se, nt, C.blue2)); A(76, 33, 7, 7, clockFn); }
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

  /* ---------- 산 물건(DECO): 촬영 자리·편집 책상 가까이에 놓인다 ---------- */
  var DECO = {};
  ['plant', 'mug', 'ringlight', 'curtain', 'chair', 'monitor2', 'softbox', 'backdrop', 'pc', 'gimbal', 'drone', 'induction', 'topcam', 'asmrmic', 'bigtable', 'interface', 'booth', 'rack', 'mirror', 'capture', 'gchair'].forEach(function (k) {
    DECO[k] = { slot: ['plant', 'mug', 'monitor2', 'pc', 'interface', 'capture', 'chair'].indexOf(k) >= 0 ? 'edit_desk' : 'shoot_spot' };
  });

  /* ---------- 자리(SPOT) ---------- */
  var SETH = { X: 54, Y: HY + 46 }, SETB = { X: 30, Y: 62 };
  var HOME_SEAT = { X: 38, Y: HY + 17, Z: 5, pose: 'sit', flip: true };
  var SP = {
    plan_desk: { X: 38, Y: HY + 17, Z: 5, pose: 'sit', flip: true },
    edit_desk: { X: 38, Y: HY + 17, Z: 5, pose: 'sit', flip: true },
    shoot_spot: { X: 54, Y: HY + 46, pose: 'front0', flip: true },
    phone_spot: { X: 12, Y: HY + 24, Z: 7, pose: 'sitf', flip: false },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: STOPX + 30, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 94, Y: RD - 6, pose: 'back0', flip: false },
    work_seat: { X: 75, Y: 41, Z: 4, pose: 'sit', flip: false },
    event_a: { X: 22, Y: 26, pose: 'front0', flip: false },
    event_b: { X: 62, Y: 27, pose: 'front0', flip: true },
    booth: { X: 58, Y: 100, pose: 'front0', flip: true },
    booth2: { X: 42, Y: 94, pose: 'front0', flip: true },
    // 처음 안내 8단계(원룸)
    topic: Object.assign({}, HOME_SEAT),
    gear: { X: 54, Y: HY + 46, pose: 'front0', flip: true },
    shoot: { X: 54, Y: HY + 46, pose: 'front0', flip: true },
    edit: Object.assign({}, HOME_SEAT), thumb: Object.assign({}, HOME_SEAT), upload: Object.assign({}, HOME_SEAT),
    comment: { X: 12, Y: HY + 24, Z: 7, pose: 'sitf', flip: false },
    stats: Object.assign({}, HOME_SEAT),
    door: { X: 94, Y: RD - 6, pose: 'back0', flip: false }
  };
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 94, Y: RD - 6 }, cout: { X: 94, Y: WALK_A } };
  function deskAt(t) { return t === 0 ? { ax: 26, ay: HY, L: 26, tone: 0 } : { ax: 32, ay: 0, L: 28, tone: t === 2 ? 2 : 1 }; }
  /* 촬영 자리(주인공이 서는 곳)와 분야마다 다른 모습 */
  function setPos(t, f) {
    if (f === 'game') return t === 0 ? { X: 50, Y: HY + 47, desk: [38, HY + 30] } : { X: 24, Y: 63, desk: [12, 46] };
    return t === 0 ? SETH : SETB;
  }
  function shootPose(f) { return f === 'game' ? { pose: 'sit', flip: true, Z: 5 } : f === 'mukbang' ? { pose: 'sitf', flip: true, Z: 2 } : { pose: 'front0', flip: true }; }
  function setSpot(s, o) { delete s.Z; Object.assign(s, o); }
  function setSpots(st) {
    var t = tierOf(st), d = deskAt(t), f = fieldOf(st), sp = setPos(t, f), pz = shootPose(f);
    var seat = { X: d.ax + 12, Y: d.ay + 17, Z: 5, pose: 'sit', flip: true };
    setSpot(SP.edit_desk, seat); setSpot(SP.plan_desk, seat);
    setSpot(SP.shoot_spot, { X: sp.X, Y: sp.Y, pose: pz.pose, flip: pz.flip, Z: pz.Z });
    if (pz.Z === undefined) delete SP.shoot_spot.Z;
    setSpot(SP.work_seat, t === 0 ? { X: 75, Y: 41, Z: 4, pose: 'sit', flip: false } : seat);
    if (t === 0) { ['topic', 'edit', 'thumb', 'upload', 'stats'].forEach(function (k) { setSpot(SP[k], seat); }); ['gear', 'shoot'].forEach(function (k) { setSpot(SP[k], { X: sp.X, Y: sp.Y, pose: pz.pose, flip: pz.flip, Z: pz.Z }); }); }
  }

  /* 사람이 앉는 자리(+X 쪽에서 −X 쪽 화면을 본다) */
  var OFFICE_DESKS = [[30, 34], [30, 60], [62, 34], [62, 60]];
  var ED_DESKS = [[62, 0], [62, 26]];
  function seatsOf(rk) {
    if (rk === 'office') return { others: [[43, 41], [43, 67], [75, 67]], mate: null };
    if (rk === 'work') return { others: [], mate: [75, 7] };
    if (rk === 'team') return { others: [[75, 33]], mate: [75, 7] };
    return { others: [], mate: null };
  }

  /* ---------- 물건 목록 ---------- */
  function seatAt(A, K, id, sx, sy, col) {
    A('st' + id, once('seat' + col.top, function () { return seatSpr(col, false); }), sx - 3, sy - 4, 0, K(sx - 3, sy - 4, 7), { quiet: true });
    A('sb' + id, once('back' + col.top, function () { return seatSpr(col, true); }), sx + 4, sy - 4, 0, K(sx + 4, sy - 4, 12), { quiet: true });
  }
  function atDesk(host) { var h = host && host.hero; return !!(h && !h.target && Math.abs(h.X - SP.edit_desk.X) < 2 && Math.abs(h.Y - SP.edit_desk.Y) < 2); }
  function screenMode(st, host, i, now) {
    var d = DEF._dress;
    if (d === 'live') return i % 2 ? 'chat' : 'edit';
    if (d === 'meet') return i % 2 ? 'graph' : 'tube';
    if (!atDesk(host)) return i === 0 && st.upload ? 'up' : 'off';
    var L = ['tube']; if (st.edit) L.push('edit'); if (st.thumb) L.push('art'); if (st.upload) L.push('up'); if (st.comment) L.push('chat'); if (st.stats || st.videos > 10) L.push('graph');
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
  function pk(st, id) { return st.fresh !== id; } // 막 산 물건만 나타나는 효과를 받는다
  function editDeskObjects(st, A, K, t) {
    var d = deskAt(t), ax = d.ax, ay = d.ay, L = d.L, top = 12 + 2, kb = K(ax, ay, 18);
    var Q = function (id, dx, dy, z, spr, extra) { return A(id, spr, ax + dx, ay + dy, z, kb + 0.1 + (dx + dy) * 0.01, extra); };
    A('ddesk', once('ddesk' + L + d.tone, function () { return devDesk(L, false, d.tone); }), ax, ay, 0, kb, { quiet: true });
    var ck = hasDeco(st, 'chair') ? 'ergo' : (t === 0 ? 0 : t === 1 ? 1 : 2);
    A('dchair', once('chairA' + ck, function () { return chairSpr2(ck, false); }), ax + 8, ay + 13, 0, K(ax + 8, ay + 13, 7), { quiet: pk(st, 'chair') });
    A('dchairB', once('chairB' + ck, function () { return chairSpr2(ck, true); }), ax + 8, ay + 20, 0, K(ax + 8, ay + 20, 6), { quiet: pk(st, 'chair') });
    screensFor(t, st).forEach(function (sc, i) {
      Q('scr' + i, sc.dx, sc.dy, top + (sc.up || 0), null, { quiet: t === 0 && sc.k === 'lap' ? !st.fresh : true, sprite: function (now, host) {
        var m = screenMode(st, host, i, now), f = Math.floor(now / 280) % 8, anim = m === 'edit' || m === 'up' || m === 'tube', fk = anim || m === 'game' ? f : (m === 'chat' || m === 'graph') ? (f >> 1) : 0;
        return once('sc' + sc.k + (sc.w || 0) + (sc.h || 0) + m + fk, function () { var fn = scrFor(m, fk * (anim || m === 'game' ? 1 : 2)); return sc.k === 'lap' ? lapSpr(fn) : monSpr(sc.w, sc.h, fn); });
      } });
    });
    if (t > 0 || hasDeco(st, 'monitor2')) Q('kb', 9, 7, top, null, { sprite: function () { return once('kb0', function () { return kbSpr(false, 0); }); }, quiet: true, tap: CRITTERS.poke('page', 'music') });
    if (on(st, 'topic')) Q('note', 3, 8, top, once('note1', function () { return noteSpr(true); }), { tap: CRITTERS.poke('page', 'idea') });
    if (on(st, 'thumb')) Q('thumbS', 16, 7, top, once('thumbS', thumbSpr), { tap: CRITTERS.poke('page', 'star') });
    if (on(st, 'mic')) Q('micA', L - 8, 8, top, once('micArm', micArm), { tap: CRITTERS.poke('page', 'music') });
    if (hasDeco(st, 'plant')) { var ps = Math.min(2, Math.floor((st.stage || 0) / 3)); Q('d_plant', 0, 6, top, once('plant' + ps, function () { return plantSpr(ps); }), { quiet: pk(st, 'plant'), tap: CRITTERS.poke('pop', 'leaf') }); }
    if (hasDeco(st, 'mug')) Q('d_mug', L - 3, 9, top, null, { quiet: pk(st, 'mug'), tap: CRITTERS.poke('soft', 'heart'), sprite: function (now) { var f = Math.floor(now / 400) % 2; return once('mug' + f, function () { return mugSpr(f); }); } });
    if (hasDeco(st, 'interface')) Q('d_iface', L - 17, 9, top, once('iface', ifaceSpr), { quiet: pk(st, 'interface'), tap: CRITTERS.poke('page', 'music') });
    if (hasDeco(st, 'capture')) Q('d_cap', L - 18, 1, top, once('capt', captureSpr), { quiet: pk(st, 'capture'), tap: CRITTERS.poke('page', 'star') });
    if (hasDeco(st, 'pc')) A('d_pc', null, ax + L + 1, ay + 1, 0, K(ax + L + 1, ay + 1, 8), { quiet: pk(st, 'pc'), sprite: function (now) { var f = Math.floor(now / 300) % 4; return once('pc' + f, function () { return pcSpr(f); }); }, shadow: [4, 2], tap: CRITTERS.poke('page', 'star') });
  }

  function wallSet(st, o, tier, rk, f) {
    var WI = function (id, side, u, v, w, h, fn, home, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + (home ? HY : 0), Z: it.Z, key: (home ? 10000 : 0) - 990 + u * 0.01, quiet: !st.fresh });
    };
    var fw = FWALL[f];
    if (tier === 0) { // 원룸 벽
      if (on(st, 'shoot') || on(st, 'gear')) WI('fw', 'L', 44, 27, fw[0], fw[1], fw[2], true, f);
      if (on(st, 'board')) WI('board', 'R', 28, 26, 22, 12, plannerFn, true);
      if (on(st, 'comment')) WI('feed', 'R', 52, 24, 18, 12, feedFn, true);
      if (on(st, 'stats')) WI('stats', 'L', 6, 14, 16, 12, ISO.framedFn(scrLine(2), C.wood1, C.cream), true);
      if (on(st, 'plaque')) WI('plaque', 'L', 26, 22, 11, 9, ISO.framedFn(photoFn, C.wood1, C.cream), true);
      if (on(st, 'silver')) WI('silverW', 'L', 6, 28, 16, 10, silverFn, true);
      if (hasDeco(st, 'curtain')) WI('curt', 'R', 3, 16, 21, 18, curtainFn, true);
      return;
    }
    var win = rk === 'work' ? [64, 12, 36, 30] : rk === 'solo' ? [66, 14, 32, 26] : rk === 'team' ? [64, 14, 38, 26] : rk === 'mcn' ? [62, 10, 40, 32] : null;
    if (on(st, 'board')) WI('boardW', 'R', 4, 22, 24, 16, plannerFn, false);
    if (on(st, 'plaque')) WI('plaqueW', 'R', 62, 29, 11, 9, ISO.framedFn(photoFn, C.wood1, C.cream), false);
    if (on(st, 'silver')) WI('silverWW', 'R', 36, 29, 16, 10, silverFn, false);
    if (hasDeco(st, 'curtain') && win) WI('curtB', 'R', win[0], win[1], win[2], win[3], curtainFn, false, rk);
    if (hasDeco(st, 'mirror')) { /* 거울은 바닥에 세운다(objects) */ }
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
    if (t > 0) { // 원룸 책상은 이제 덮어 둔 노트북
      A('hdesk', once('ddesk260', function () { return devDesk(26, false, 0); }), 26, hy, 0, K(26, hy, 18), { quiet: true });
      A('hlap', once('lapc', lapClosed), 35, hy + 2, 14, K(26, hy, 18.2), { quiet: true });
      A('hchair', once('chairA0', function () { return chairSpr2(0, false); }), 34, hy + 13, 0, K(34, hy + 13, 7), { quiet: true });
      A('hchairB', once('chairB0', function () { return chairSpr2(0, true); }), 34, hy + 20, 0, K(34, hy + 20, 6), { quiet: true });
    }
    if (on(st, 'shelf')) A('bshelf', once('fshelf' + fieldOf(st) + 'h', function () { return fieldShelf(18, fieldOf(st)); }), 0, hy + 46, 0, K(0, hy + 46, 20), { tap: CRITTERS.poke('page', 'book') });
    if (on(st, 'sponsor')) A('crate', once('crate0', function () { return crate(false); }), 62, hy + 28, 0, K(62, hy + 28, 10), { tap: CRITTERS.poke('pop', 'heart') });
  }
  function bigRoom(rk, st, A, K, f) {
    if (rk === 'office') {
      A('copier', once('copier', copierSpr), 4, 0, 0, K(4, 0, 14), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('cabs', once('cabs', function () { return cabinetSpr(36, 1); }), 22, 0, 0, K(22, 0, 25), { quiet: true });
      A('water', once('water', waterSpr), 66, 2, 0, K(66, 2, 8), { quiet: true, shadow: [4, 2] });
      A('pkgs', once('boxes2', function () { return boxesSpr(2); }), 88, 8, 0, K(88, 8, 12), { quiet: true, tap: CRITTERS.poke('pop', 'dots') });
      OFFICE_DESKS.forEach(function (d, i) {
        A('od' + i, once('od' + (i % 2), function () { return officeDesk(true, i % 2 ? scrSheet : scrChartS); }), d[0], d[1], 0, K(d[0], d[1], 18), { quiet: true });
        seatAt(A, K, 'o' + i, d[0] + 13, d[1] + 7, R.dark);
      });
      A('mdesk', once('mdesk', mgrDesk), 12, 44, 0, K(12, 44, 20), { quiet: true });
      A('mchair', once('backDark', function () { return seatSpr(R.dark, true); }), 1, 49, 0, K(1, 49, 2), { quiet: true });
      return;
    }
    if (rk === 'empty') {
      A('boxA', once('boxes3', function () { return boxesSpr(3); }), 14, 6, 0, K(14, 6, 14), { quiet: true, tap: CRITTERS.poke('pop', 'dots') });
      A('boxB', once('boxes2', function () { return boxesSpr(2); }), 64, 52, 0, K(64, 52, 12), { quiet: true });
      A('ladder', once('ladder', ladderSpr), 80, 14, 0, K(80, 14, 6), { quiet: true });
      return;
    }
    // 작업실·스튜디오 공통: 모퉁이 화분, (선반이 있으면) 선반
    A('rpot', once('pot1', function () { return potSpr(true); }), 4, 2, 0, K(4, 2, 6), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
    if (on(st, 'shelf')) A('bshelfB', once('fshelf' + f + 'b', function () { return fieldShelf(28, f); }), 0, 10, 0, K(0, 10, 20), { tap: CRITTERS.poke('page', 'book') });
    if (on(st, 'sponsor')) A('crateB', once('crate1', function () { return crate(true); }), 82, 62, 0, K(82, 62, 10), { tap: CRITTERS.poke('pop', 'heart') });
    if (rk === 'work') {
      A('ed0', once('edk', function () { return officeDesk(false, scrEdit(3), WHITE); }), ED_DESKS[0][0], ED_DESKS[0][1], 0, K(ED_DESKS[0][0], ED_DESKS[0][1], 18), { quiet: true });
      seatAt(A, K, 'w0', 75, 7, TEAL);
      A('coffee', once('coffee', coffeeSpr), 88, 30, 0, K(88, 30, 12), { quiet: true, tap: CRITTERS.poke('soft', 'heart') });
    } else if (rk === 'solo') {
      A('beanA', once('bean', function () { return beanSpr(); }), 74, 66, 0, K(74, 66, 4), { quiet: true });
      A('beanB', once('beanT', function () { return beanSpr(TEAL); }), 90, 70, 0, K(90, 70, 4), { quiet: true });
      A('rpot2', once('pot1', function () { return potSpr(true); }), 96, 38, 0, K(96, 38, 6), { quiet: true, shadow: [5, 2] });
      A('trophy', once('trophy', trophySpr), 70, 24, 0, K(70, 24, 4), { quiet: true, tap: CRITTERS.poke('bell', 'star') });
    } else if (rk === 'team') {
      ED_DESKS.forEach(function (d, i) {
        A('ed' + i, once('edt' + i, function () { return officeDesk(false, i ? scrArt : scrEdit(5), R.wood); }), d[0], d[1], 0, K(d[0], d[1], 18), { quiet: true });
        seatAt(A, K, 't' + i, d[0] + 13, d[1] + 7, TEAL);
      });
      A('meet', once('meet', meetTable), 56, 60, 0, K(56, 60, 16), { quiet: true });
      [[53, 62], [53, 68], [82, 62], [82, 68], [62, 74], [72, 74]].forEach(function (p, i) { A('stool' + i, once('stool' + (i % 3), function () { return stoolSpr([R.red, R.amber, TEAL][i % 3]); }), p[0], p[1], 0, K(p[0], p[1], 3), { quiet: true }); });
    } else { // mcn
      A('meet', once('meet', meetTable), 60, 62, 0, K(60, 62, 16), { quiet: true });
      [[57, 64], [57, 70], [86, 64], [86, 70]].forEach(function (p, i) { A('stool' + i, once('stool' + (i % 3), function () { return stoolSpr([R.red, R.amber, TEAL][i % 3]); }), p[0], p[1], 0, K(p[0], p[1], 3), { quiet: true }); });
      A('water', once('water', waterSpr), 90, 2, 0, K(90, 2, 8), { quiet: true, shadow: [4, 2] });
      A('rpot2', once('pot1', function () { return potSpr(true); }), 98, 40, 0, K(98, 40, 6), { quiet: true, shadow: [5, 2] });
    }
  }
  function scrChartS(u, v, W, H) { return scrGraph(2)(u, v, W, H) === C.night1 ? C.white : C.blue2; }

  /* 촬영 자리: 휴대폰 삼각대·조명·분야 소품 */
  function setObjects(st, A, K, t, rk, f) {
    var S = setPos(t, f), sx = S.X, sy = S.Y, big = t > 0, h0 = t === 0, shoot = on(st, 'shoot') || big, gear = on(st, 'gear') || big;
    var Q = function (id, spr, x, y, z, add, extra) { return A(id, spr, x, y, z, K(x, y, add), extra); };
    // 배경판(작업실·솔로·팀) / 원룸은 벽 그림으로 갈음
    if (big && rk !== 'mcn') Q('bkdrop', once('bk' + f, function () { return backdropSpr(f, 36); }), 6, 44, 0, 34, { quiet: true });
    if (big && gear) {
      Q('lightA', once('lsF' + (rk === 'mcn'), function () { return lightStand('front', rk !== 'work'); }), sx - 10, sy - 18, 0, 20, { quiet: true, shadow: [6, 2] });
      Q('lightB', once('lsB' + (rk === 'mcn'), function () { return lightStand('back', rk !== 'work'); }), sx + 18, sy - 12, 0, 20, { quiet: true, shadow: [6, 2] });
      if (rk === 'mcn' || hasDeco(st, 'softbox')) Q('lightC', once('lsB2', function () { return lightStand('back', true); }), sx + 16, sy + 24, 0, 20, { quiet: pk(st, 'softbox'), shadow: [6, 2] });
    } else if (hasDeco(st, 'softbox')) Q('lightC', once('lsB3', function () { return lightStand('back', false); }), sx + 20, sy - 14, 0, 20, { quiet: pk(st, 'softbox'), shadow: [6, 2] });
    // 카메라
    var cx = sx + (big ? 22 : 18), cy = sy + 4, fr = function (now) { return Math.floor(now / 500) % 2; };
    if (f === 'game') { cx = S.desk[0] + (big ? 30 : 22); cy = S.desk[1] + 3; }
    if (gear) {
      if (f === 'cook') {
        var strong = hasDeco(st, 'topcam') || on(st, 'camera');
        A('cam', null, sx + 24, sy + 12, 0, K(sx + 24, sy + 12, 20), { quiet: pk(st, 'topcam'), sprite: function (now) { var k = fr(now); return once('ovh' + (strong ? 1 : 0) + k, function () { return overheadSpr(strong, k); }); }, shadow: [5, 2] });
      } else if (f === 'game') {
        A('cam', null, cx, cy, big ? 14 : 14, K(S.desk[0], S.desk[1], 18.5), { quiet: true, sprite: function (now) { var k = fr(now); return once('dcam' + k, function () { return deskCamSpr(k); }); } });
      } else {
        var kind = on(st, 'camera') ? 'cam' : (f === 'travel' ? 'gimbal' : 'phone'), micOn = on(st, 'mic');
        A('cam', null, cx, cy, 0, K(cx, cy, 16), { quiet: pk(st, 'gimbal'), shadow: [5, 2], sprite: function (now) { var k = fr(now); return once('trp' + kind + micOn + k, function () { return tripodSpr(kind, kind !== 'cam', k, micOn); }); } });
        if (t === 2 && rk === 'solo' && on(st, 'camera')) A('cam2', null, sx + 6, sy + 28, 0, K(sx + 6, sy + 28, 16), { quiet: true, shadow: [5, 2], sprite: function (now) { var k = fr(now); return once('trp2' + k, function () { return tripodSpr('cam', false, k, false); }); } });
      }
    }
    if (hasDeco(st, 'ringlight')) A('d_ring', once('ring', ringLight), sx - 6, sy + 22, 0, K(sx - 6, sy + 22, 6), { quiet: pk(st, 'ringlight'), shadow: [4, 2] });
    if (hasDeco(st, 'backdrop')) {
      if (big) { Q('d_str', null, 8, 46, 0, 40, { quiet: pk(st, 'backdrop'), sprite: function (now) { var k = Math.floor(now / 600) % 4; return once('str' + k, function () { return stringLights(32, k); }); } }); Q('d_shd', once('shdec' + f, function () { return shelfDecor(f); }), 9, 48, 0, 20, { quiet: pk(st, 'backdrop') }); }
      else { Q('d_str', null, 1, HY + 40, 4, 30, { quiet: pk(st, 'backdrop'), sprite: function (now) { var k = Math.floor(now / 600) % 4; return once('str' + k, function () { return stringLights(26, k); }); } }); Q('d_shd', once('shdec' + f, function () { return shelfDecor(f); }), sx - 30, sy - 8, 0, 20, { quiet: pk(st, 'backdrop') }); }
    }
    if (!shoot) return;
    var prop = function (id, spr, dx, dy, z, add, extra) { return Q(id, spr, sx + dx, sy + dy, z, add, extra); };
    var anim = function (id, dx, dy, z, add, mk, period, extra) {
      var it = Q(id, null, sx + dx, sy + dy, z, add, extra || {});
      it.sprite = function (now) { var k = Math.floor(now / period) % 8; return mk(k); };
      return it;
    };
    if (f === 'travel') {
      prop('suit', once('suit' + big, function () { return suitcaseSpr(big); }), big ? -24 : -22, -14, 0, 18, { shadow: [8, 3], tap: CRITTERS.poke('pop', 'star') });
      prop('pack', once('pack', backpackSpr), big ? -10 : -8, big ? -22 : -20, 0, 14, { shadow: [6, 2], tap: CRITTERS.poke('pop', 'heart') });
      if (big) prop('globe', once('globe', globeSpr), 6, -26, 0, 8, { shadow: [4, 2], tap: CRITTERS.poke('pop', 'star') });
      if (hasDeco(st, 'drone')) Q('d_drone', null, sx - 26, sy + 8, 0, 4, { quiet: pk(st, 'drone'), sprite: function (now) { var k = Math.floor(now / 400) % 2; return once('drone' + k, function () { return droneSpr(k); }); }, tap: CRITTERS.poke('pop', 'cam') });
      if (hasDeco(st, 'gimbal')) Q('d_gim', once('gimb', gimbalSpr), sx + 26, sy + 14, 0, 4, { quiet: pk(st, 'gimbal'), tap: CRITTERS.poke('pop', 'cam') });
    } else if (f === 'cook') {
      var cl = big ? 38 : 26;
      anim('counter', -4, 9, 0, 20, function (k) { return once('ctr' + big + (k % 2) + (k >> 1), function () { return counterSpr(big, k); }); }, 260, { tap: CRITTERS.poke('pop', 'heart'), shadow: [cl - 4, 3, 2, 2] });
      if (hasDeco(st, 'induction')) Q('d_ind', null, sx + (big ? 24 : 10), sy + 11, 12, 20.5, { quiet: pk(st, 'induction'), sprite: function (now) { var k = Math.floor(now / 500) % 2; return once('ind' + k, function () { return inductionSpr(k); }); } });
    } else if (f === 'mukbang') {
      Q('cush', once('cush', function () { return cushionSpr(R.red); }), sx - 5, sy - 5, 0, 1, { quiet: true });
      var bt = hasDeco(st, 'bigtable');
      anim('table', bt ? -12 : -9, 7, 0, 22, function (k) { return once('lt' + (bt || big) + k, function () { return lowTable(bt || big, k); }); }, 260, { tap: CRITTERS.poke('pop', 'heart') });
      if (hasDeco(st, 'asmrmic')) Q('d_asmr', once('asmr', asmrMic), sx + 8, sy + 12, 8, 23, { quiet: pk(st, 'asmrmic'), tap: CRITTERS.poke('pop', 'music') });
    } else if (f === 'sing') {
      prop('mic', once('micS', micStandSpr), 2, 7, 0, 12, { shadow: [4, 2], tap: CRITTERS.poke('pop', 'music') });
      prop('piano', once('piano' + big, function () { return pianoSpr(big); }), big ? -38 : -34, 2, 0, 8, { tap: CRITTERS.poke('pop', 'music'), shadow: [big ? 30 : 24, 3, 2, 2] });
      if (hasDeco(st, 'booth')) Q('d_booth', once('foam', boothFoam), sx - 12, sy - 14, 0, 28, { quiet: pk(st, 'booth') });
    } else if (f === 'fitness') {
      prop('mat', once('mat' + big, function () { return matSpr(big); }), -6, big ? -14 : -11, 0, 1, { quiet: true });
      prop('dumb', once('dumb', dumbbellSpr), 12, -8, 0, 5, { shadow: [4, 2], tap: CRITTERS.poke('pop', 'sweat') });
      prop('roll', once('roll', rollerSpr), -22, 8, 0, 3, { shadow: [5, 2] });
      if (big) { prop('bench', once('bench2', benchSpr2), -24, -22, 0, 12, { shadow: [8, 3] }); prop('drack', once('drack', dumbbellRack), 22, -26, 0, 14, { shadow: [4, 3] }); }
      if (hasDeco(st, 'rack')) Q('d_rack', once('rackS', rackSquat), sx - 36, sy - 4, 0, 20, { quiet: pk(st, 'rack'), shadow: [10, 3] });
    } else { // game
      var gd = S.desk, gb = K(gd[0], gd[1], 18);
      A('gdesk', null, gd[0], gd[1], 0, gb, { quiet: true, shadow: [big ? 36 : 28, 4, 2, 2], sprite: function (now) { var k = Math.floor(now / 380) % 6; return once('gd' + big + k, function () { return gdeskSpr(k, big); }); } });
      var gch = hasDeco(st, 'gchair');
      A('gch', once('gch' + gch, function () { return gch ? gchairSpr(false) : chairSpr2(1, false); }), gd[0] + 8, gd[1] + 14, 0, K(gd[0] + 8, gd[1] + 14, 7), { quiet: pk(st, 'gchair') });
      A('gchB', once('gchB' + gch, function () { return gch ? gchairSpr(true) : chairSpr2(1, true); }), gd[0] + 8, gd[1] + 21, 0, K(gd[0] + 8, gd[1] + 21, 6), { quiet: pk(st, 'gchair') });
      A('gtower', null, gd[0] + (big ? 38 : 30), gd[1] + 2, 0, K(gd[0] + 38, gd[1] + 2, 8), { quiet: true, shadow: [4, 2], sprite: function (now) { var k = Math.floor(now / 300) % 4; return once('pc' + k, function () { return pcSpr(k); }); }, tap: CRITTERS.poke('page', 'star') });
    }
    if (hasDeco(st, 'mirror')) Q('d_mir', once('mirS', function () { var P = new ISO.Painter(70); P.box(0, 0, 0, 1, 14, 28, R.dark, { paint: function (fc, u, v) { return fc === 'right' ? mirrorFn(13 - u, v, 14, 28) : null; } }); return P.sprite(); }), sx - 36, sy + 12, 0, 10, { quiet: pk(st, 'mirror'), shadow: [4, 2] });
  }

  function objects(st) {
    st = st || {};
    var o = [], tier = tierOf(st), rk = roomKind(st), f = fieldOf(st), dress = DEF._dress, se = seasonName(), nt = !!DEF._night;
    setSpots(st); DEF._tier = tier; DEF._rk = rk; DEF._field = f;
    var dk = (dress || '') + '|' + se + '|' + (nt ? 1 : 0);
    o.push({ id: 'room', spr: once('room' + rk + (rk === 'mcn' ? f : '') + dk, function () { return roomShell(rk, f); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + se + (nt ? 1 : 0), homeShell), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o);
    var A = function (id, spr, X, Y, Z, key, extra) { var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    bigRoom(rk, st, A, K, f);
    homeStuff(st, A, K, tier);
    editDeskObjects(st, A, K, tier);
    setObjects(st, A, K, tier, rk, f);
    wallSet(st, o, tier, rk, f);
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
  function coinPile() { var P = new ISO.Painter(30); P.box(0, 0, 0, 4, 4, 1, R.amber); P.box(1, 1, 1, 4, 3, 1, R.amber); P.box(0, 1, 2, 3, 3, 1, R.amber); return P.sprite(); }
  function dressObjects(dress, tier, st, A, K) {
    var d = deskAt(tier);
    if (dress === 'fanmeet') {
      A('x_banA', once('bannerF', function () { return bannerFan(TL.t1); }), 96, 40, 0, K(96, 40, 2), {});
      A('x_banB', once('bannerA', function () { return bannerStand(C.amb1); }), 88, 76, 0, K(88, 76, 2), {});
      A('x_pizza', once('pizza', pizzaSpr), 86, 56, 0, K(86, 56, 2), { tap: CRITTERS.poke('pop', 'heart') });
      A('x_ball', null, 70, 80, 0, K(70, 80, 2), { sprite: function (now) { var k = Math.floor(now / 500) % 2; return once('ballF' + k, function () { return balloonSpr(k, [R.red, R.amber, TEAL]); }); } });
    } else if (dress === 'live') {
      A('x_ring', once('ring', ringLight), d.ax + d.L + 3, d.ay + 14, 0, K(d.ax + d.L + 3, d.ay + 14, 2), { shadow: [4, 2] });
      A('x_air', null, d.ax + 1, d.ay + 9, 14, K(d.ax, d.ay, 18.05), { sprite: function (now) { var l = Math.floor(now / 600) % 2; return once('air' + l, function () { return onAirSpr(!!l); }); } });
    } else if (dress === 'meet') {
      A('x_back', once('boothBack', boothBack), 22, 92, GZ, K(22, 92, 1), {});
      A('x_booth', once('booth', boothSpr), 26, 95, GZ, K(26, 95, 18), { shadow: [16, 4, 0, 2] });
      A('x_bmon', null, 36, 96, GZ + 11, K(26, 95, 18.5), { sprite: function (now) { var k = Math.floor(now / 280) % 8; return once('bmT' + k, function () { return monSpr(10, 8, scrTube(k >> 1)); }); } });
      A('x_banA', once('bannerT', function () { return bannerStand(TL.t1); }), 12, 93, GZ, K(12, 93, 1), {});
      A('x_banB', once('bannerA', function () { return bannerStand(C.amb1); }), 104, 94, GZ, K(104, 94, 2), {});
      A('x_ball', null, 70, 95, GZ, K(70, 95, 2), { sprite: function (now) { var k = Math.floor(now / 500) % 2; return outerCache('ball' + k, function () { return balloonSpr(k, [R.red, R.amber, TEAL]); }); } });
    } else if (dress === 'firstpay') {
      A('x_coins', once('coins', coinPile), d.ax + d.L - 2, d.ay + 3, 14, K(d.ax, d.ay, 18.06), { tap: CRITTERS.poke('coin', 'star') });
    } else if (dress === 'silver') {
      A('x_wreathA', once('wreathR', function () { return wreathSpr(C.red2); }), 84, 96, GZ, K(84, 96, 2), { shadow: [4, 2] });
      A('x_wreathB', once('wreathB', function () { return wreathSpr(C.amb2); }), 106, 95, GZ, K(106, 95, 2), { shadow: [4, 2] });
      A('x_banStage', once('bannerR', function () { return bannerStand(C.red1); }), 88, 30, 0, K(88, 30, 1), {});
      A('x_box', once('tbox', trophyBox), d.ax + 2, d.ay + 9, 14, K(d.ax, d.ay, 18.06));
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 깃발 줄, 꽃가루, 방송 하트, 밤 불빛 ---------- */
  function over(b, host, now) {
    var dress = DEF._dress, i, X, Y, Z, p;
    if (dress === 'meet') { flagLine(b, host, [0, 99, RW, 99], 44, now); }
    if (dress === 'fanmeet') { flagLine(b, host, [0, 8, RW, 8], 46, now); flagLine(b, host, [0, 44, RW, 44], 44, now); }
    if (dress === 'silver' || dress === 'fanmeet') {
      for (i = 0; i < 24; i++) {
        var ph = hash(i, 7); X = 8 + Math.floor(hash(i, 3) * 90); Y = 6 + Math.floor(hash(i, 5) * 78);
        Z = 46 - ((now / 30 + ph * 400) % 46);
        p = host.screen(X + Math.round(Math.sin(now / 300 + i) * 2), Y, Math.round(Z));
        b.px(p.x, p.y, [C.red2, C.amb3, C.pink, C.blue3, C.leaf3][i % 5]);
      }
    }
    if (dress === 'live' && host.hero && atDesk(host)) { // 방송 보는 사람들이 보내는 하트와 댓글 줄
      var h = host.hero;
      for (i = 0; i < 4; i++) {
        var t = ((now / 1400) + i / 4) % 1, hp = host.screen(h.X - 4 + i * 3, h.Y - 10, (h.Z || 0) + 24 + Math.round(t * 18));
        var col = i % 2 ? C.pink : C.red2;
        if (t < 0.85) { b.px(hp.x, hp.y, col); b.px(hp.x + 2, hp.y, col); b.px(hp.x, hp.y + 1, col); b.px(hp.x + 1, hp.y + 1, col); b.px(hp.x + 2, hp.y + 1, col); b.px(hp.x + 1, hp.y + 2, col); }
      }
    }
    if (dress === 'firstpay' && host.hero) { // 첫 정산: 휴대폰 위로 올라가는 동전
      var q = host.hero;
      for (i = 0; i < 5; i++) {
        var tt = ((now / 1600) + i / 5) % 1, cp = host.screen(q.X - 3 + i * 2, q.Y - 6, (q.Z || 0) + 22 + Math.round(tt * 22));
        if (tt < 0.9) { b.rect(cp.x, cp.y, 3, 3, C.amb1); b.px(cp.x + 1, cp.y + 1, C.amb3); b.px(cp.x, cp.y, C.amb3); }
      }
    }
    if (DEF._night) LAMPS.forEach(function (l) { var q2 = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q2.x, q2.y, C.amb3); b.px(q2.x - 1, q2.y + 1, C.amb3); b.px(q2.x + 1, q2.y + 1, C.white); });
  }

  /* ---------- 사람 ---------- */
  var OUTFIT = {
    office: { hair: C.night2, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.night2, Pants: C.night1 },
    travel: { hair: C.night2, Hair: C.night0, cloth: C.leaf2, Cloth: C.leaf1, pants: C.sand2, Pants: C.sand1 },
    cook: { hair: C.night2, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.slate2, Pants: C.slate1 },
    mukbang: { hair: C.night2, Hair: C.night0, cloth: C.amb2, Cloth: C.amb1, pants: C.slate3, Pants: C.slate2 },
    sing: { hair: C.night2, Hair: C.night0, cloth: C.night1, Cloth: C.night0, pants: C.slate2, Pants: C.slate1 },
    fitness: { hair: C.night2, Hair: C.night0, cloth: C.red2, Cloth: C.red1, pants: C.night2, Pants: C.night1 },
    game: { hair: C.night2, Hair: C.night0, cloth: C.lilac, Cloth: C.plum, pants: C.slate2, Pants: C.slate1 },
    cozy: { hair: C.night2, Hair: C.night0, cloth: C.slate4, Cloth: C.slate3, pants: C.slate3, Pants: C.slate2 },
    jacket: { hair: C.night2, Hair: C.night0, cloth: C.night2, Cloth: C.night1, pants: C.night1, Pants: C.night0 },
    shirt: { hair: C.night2, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.night1, Pants: C.night0 },
    tee: { hair: C.night2, Hair: C.night0, cloth: TL.t2, Cloth: TL.t1, pants: C.night2, Pants: C.night1 }
  };
  function outfitFor(h) {
    var d = DEF._dress;
    if (d === 'firstpay') return 'cozy'; if (d === 'meet') return 'jacket'; if (d === 'silver') return 'shirt'; if (d === 'fanmeet') return 'tee';
    if (DEF._rk === 'office' && regionOf(h.X, h.Y) === 'work') return 'office';
    return DEF._field || 'travel';
  }
  var PCK = {};
  function heroSpr(of, pose) {
    var key = of + pose; if (PCK[key]) return PCK[key];
    var o = OUTFIT[of], s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(o, 'back0'), HB));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(o, 'sit'), HF);
    else s = withHead(PEOPLE.adult(o, pose), pose.indexOf('back') === 0 || pose === 'write' ? HB : HF);
    return (PCK[key] = s);
  }
  var HMAPM = Object.assign({}, HMAP, { h: C.wood1, H: C.wood0 });
  var MANAGER = { hair: C.slate3, Hair: C.slate2, cloth: C.night2, Cloth: C.night1, pants: C.night1, Pants: C.night0 };
  var SENIOR = { hair: C.night1, Hair: C.night0, cloth: C.slate2, Cloth: C.slate1, pants: C.night1, Pants: C.night0 };
  var MATE = { hair: C.wood1, Hair: C.wood0, cloth: C.amb2, Cloth: C.amb1, pants: C.slate3, Pants: C.slate2 };
  var STUD = { hair: C.night1, Hair: C.night0, cloth: C.white, Cloth: C.slate5, pants: C.night2, Pants: C.night1 };
  function glasses(s) {
    if (s._gl) return s._gl;
    var d = new Uint32Array(s.d), w = s.w, k = ISO.hex(C.slate1), put = function (x, y) { if (y >= 0 && y < s.h) d[y * w + x] = k; };
    [4, 5, 6, 9, 10, 11].forEach(function (x) { put(x, 7); put(x, 10); });
    [4, 6, 9, 11].forEach(function (x) { put(x, 8); put(x, 9); });
    put(7, 8); put(8, 8);
    return (s._gl = { w: w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut });
  }
  function neckPhones(s) { // 헤드폰을 목에
    if (s._np) return s._np;
    var d = new Uint32Array(s.d), w = s.w, k = ISO.hex(C.night1), r = ISO.hex(C.red2), put = function (x, y, c) { if (y >= 0 && y < s.h && x < w) d[y * w + x] = c; };
    for (var x = 4; x < 12; x++) put(x, 13, k);
    [[2, 12], [2, 13], [3, 13], [12, 13], [13, 13], [13, 12]].forEach(function (p) { put(p[0], p[1], r); });
    return (s._np = { w: w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut });
  }
  function shorten(s, n) {
    var key = '_sh' + n; if (s[key]) return s[key];
    var cut = 22, h = s.h - n, d = new Uint32Array(s.w * h);
    d.set(s.d.subarray(0, cut * s.w)); d.set(s.d.subarray((cut + n) * s.w), cut * s.w);
    return (s[key] = { w: s.w, h: h, d: d, ax: s.ax, ay: s.ay - n, cut: s.cut });
  }
  function studentLook(age) { // 새벽두시: 고등학생에서 어른으로
    return nightLook(function (p) {
      var o = age === 0 ? STUD : age === 1 ? { hair: C.night1, Hair: C.night0, cloth: C.leaf2, Cloth: C.leaf1, pants: C.slate2, Pants: C.slate1 } : { hair: C.night1, Hair: C.night0, cloth: C.slate3, Cloth: C.slate2, pants: C.night2, Pants: C.night1 };
      var s = PEOPLE.adult(o, p); return age === 0 ? shorten(s, 6) : age === 1 ? shorten(s, 3) : s;
    });
  }
  function inRect(X, Y, x0, y0, w, d) { return X >= x0 - 2 && X <= x0 + w + 2 && Y >= y0 - 2 && Y <= y0 + d + 2; }
  function regionOf(X, Y) { return inRect(X, Y, 0, HY, HW, HD) ? 'home' : inRect(X, Y, 0, 0, RW, RD) ? 'work' : 'out'; }
  function zAt(X, Y) { return regionOf(X, Y) === 'out' ? GZ : 0; }

  /* 길찾기: 방 안에서는 통로(큰 방 Y 24, 원룸 HY+24)로 돌아 가고, 방 사이는 문과 건널목을 지난다 */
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
  function lanyard(w) { // 행사 이름표 목걸이
    w.after = function (b, p, now) { var s = w.sprite(now), top = p.y - s.ay, fl = !!w.flip; if (w.pose.indexOf('front') !== 0 && !w.target) return; var x0 = p.x - s.ax, px = function (c, r, col) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + r, col); }; px(5, 13, C.amb2); px(5, 14, C.amb2); px(6, 15, C.amb2); px(10, 13, C.amb2); px(10, 14, C.amb2); px(9, 15, C.amb2); for (var yy = 16; yy < 19; yy++) for (var xx = 6; xx < 10; xx++) px(xx, yy, yy === 16 ? C.amb2 : C.white); };
    return w;
  }

  DEF.populate = function (host, o) {
    o = o || {};
    host._popO = o;
    var st = host.state || {}, tier = tierOf(st), rk = roomKind(st), dress = DEF._dress;
    setSpots(st); DEF._tier = tier; DEF._rk = rk; DEF._field = fieldOf(st);
    var keep = host.hero && host.actors && host.actors.indexOf(host.hero) >= 0 ? host.hero : null;
    host.actors = []; host.crew = [];
    // 주인공
    var H = keep;
    if (!H) {
      var s0 = SP[o.at] || SP.edit_desk;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.034, look: function (p) { var s = heroSpr(outfitFor(this), p); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; } });
      H._speed0 = 0.034; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : 'edit_desk');
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    // 같은 방 사람들(낮 직장 동료·작업실 이웃·팀원)
    var so = seatsOf(rk);
    so.others.forEach(function (p, i) { seated(host, backSit(ADLOOK[(i * 3 + tier) % ADLOOK.length]), p[0], p[1], i); });
    // 박 과장: 낮 직장 사무실이면 자기 자리, 아니면 정류장
    var M;
    if (rk === 'office') { M = mk({ X: 7, Y: 53, pose: 'sit', speed: 0.028, look: adultLook(MANAGER), Z: 4 }); M.flip = false; }
    else { M = mk({ X: STOPX + 18, Y: WALK_A + 3, pose: 'front0', speed: 0.028, look: adultLook(MANAGER) }); M.flip = true; M.Z = GZ; M.autoZ = true; }
    M.role = 'manager';
    M.after = function (b, p) { if (M.pose !== 'sit') { var c = M.flip ? -7 : 4; b.rect(p.x + c, p.y - 10, 4, 5, C.wood1); b.rect(p.x + c + 1, p.y - 12, 2, 2, C.wood0); } };
    host.actors.push(M); host.manager = M;
    // 지우(영상 편집자, 헤드폰을 목에): 원룸에서는 침대 끝, 작업실·팀 작업실은 편집 책상, 스튜디오는 촬영 곁
    var T, ml = nightLook(function (p) { var sf = p === 'sitf'; return neckPhones(withHead(PEOPLE.adult(MATE, sf ? 'sit' : p), p.indexOf('back') === 0 ? HB : HF, HMAPM)); });
    if (tier === 0) { T = mk({ X: 14, Y: HY + 34, pose: 'sitf', speed: 0.03, look: ml, Z: 7 }); T.flip = false; }
    else if (so.mate) { T = mk({ X: so.mate[0], Y: so.mate[1], pose: 'sit', speed: 0.03, look: backSit(MATE, neckPhones), Z: 4 }); T.flip = false; }
    else { T = mk({ X: 60, Y: 50, pose: 'front0', speed: 0.03, look: ml }); T.flip = false; T.autoZ = true; }
    T.role = 'mate';
    if (tier === 0) T.after = function (b, p, now) { if (T.target) return; var s = T.sprite(now), top = p.y - s.ay; b.rect(p.x - 5, top + 19, 10, 2, C.slate4); b.rect(p.x - 5, top + 18, 10, 1, C.slate2); b.px(p.x, top + 18, Math.floor(now / 400) % 2 ? C.white : C.slate5); };
    host.actors.push(T); host.mate = T;
    // 한 매니저(안경·재킷): 처음엔 편의점 파라솔, 작업실이 생기면 큰 방에 찾아온다
    var Sn = mk({ X: tier === 0 ? 232 : 90, Y: tier === 0 ? 188 : 62, pose: 'front0', speed: 0.03, look: nightLook(function (p) { var s = PEOPLE.adult(SENIOR, p); return p.indexOf('back') === 0 ? s : glasses(s); }) });
    Sn.role = 'senior'; Sn.flip = true; Sn.autoZ = true; if (tier === 0) Sn.Z = GZ;
    Sn.after = function (b, p, now) { b.rect(p.x + (Sn.flip ? -8 : 5), p.y - 11, 4, 3, C.night1); b.px(p.x + (Sn.flip ? -7 : 6), p.y - 12, Math.floor(now / 500) % 2 ? C.mint : C.night1); };
    host.actors.push(Sn); host.senior = Sn;
    // 새벽두시: 놀이터 벤치 옆에서 휴대폰을 본다(해가 갈수록 자란다)
    var age = ageOf(st), Hm = mk({ X: 196, Y: 76, pose: 'front0', speed: 0.03, look: studentLook(age) });
    Hm.role = 'student'; Hm.flip = true; Hm.Z = GZ; Hm.autoZ = true;
    Hm.after = function (b, p, now) { var s = Hm.sprite(now), top = p.y - s.ay, y = top + Math.round(s.h * 0.6), x = p.x - 2; b.rect(x, y, 4, 6, C.night0); b.rect(x + 1, y + 1, 2, 4, Math.floor(now / 400) % 2 ? C.red2 : C.blue3); };
    host.actors.push(Hm); host.student = Hm;
    // MCN 스튜디오: 직원 한 명이 카메라 곁에 선다
    if (rk === 'mcn') {
      var D2 = mk({ X: 52, Y: 74, pose: 'back0', speed: 0.03, look: adultLook(ADLOOK[3]) }); D2.flip = true; D2.autoZ = true;
      host.actors.push(D2); host.crew.push(D2);
    }
    // 지나가는 사람(하나는 브이로그를 찍으며 걷는다)
    host.passers = [];
    [[-520, WALK_A + 2, 440, 0], [440, WALK_B + 3, -520, 3], [300, WALK_A + 3, -520, 5]].forEach(function (pp, j) {
      var kid = j === 2;
      var lk = kid ? nightLook(function (p) { return PEOPLE.kid(2, 3, p); }) : adultLook(ADLOOK[(j * 3 + 1) % ADLOOK.length]);
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: kid ? 0.03 : 0.022, look: lk });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      if (j === 0) w.after = function (b, p, now) { var fx = w.to > w.from ? 1 : -1, s = w.sprite(now), top = p.y - s.ay; for (var i = 0; i < 9; i++) b.px(p.x + fx * (4 + i), top + 16 - i, C.slate2); b.rect(p.x + fx * 12 - 1, top + 4, 3, 5, C.night0); b.px(p.x + fx * 12, top + 5, Math.floor(now / 400) % 2 ? C.red2 : C.blue3); };
      host.actors.push(w); host.passers.push(w);
    });
    // 버스와 차(차는 가끔 택배 트럭)
    host.bus = host.bus || { X: -560, Y: 110, mode: 'drive', t: 0, speed: 0.05 };
    host.car = host.car || { X: 500, Y: 124, speed: 0.07, truck: false };
    var BUS = { X: host.bus.X, Y: 110, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('bus' + (host.bus.mode === 'stop' ? 1 : 0), function () { return busSpr(!!DEF._night, host.bus.mode === 'stop'); }); } };
    var CAR = { X: host.car.X, Y: 124, Z: GZ, key: 0, vehicle: true, sprite: function () { return host.car.truck ? outerCache('truck', function () { return truckSpr(!!DEF._night); }) : outerCache('car', function () { return carSpr(R.amber, !!DEF._night); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null);
    host.actors.push(BUS, CAR); host._busO = BUS; host._carO = CAR;
    dressPeople(host, dress);
    host._lpk = popKey(st);
  };
  function truckSpr(nt) { // 택배 트럭
    var P = new ISO.Painter(90);
    [[4, 0], [4, 10], [28, 0], [28, 10]].forEach(function (p) { P.box(p[0], p[1], 0, 4, 1, 4, R.dark); });
    P.box(0, 0, 2, 30, 11, 14, WHITE, { paint: function (f, u, v) { if (f === 'left' && v > 5 && v < 8) return TL.t1; if (f === 'left' && u > 8 && u < 20 && v > 9 && v < 13) return TL.t2; return null; } });
    P.box(30, 0, 2, 9, 11, 9, TEAL, { paint: function (f, u, v) { if (f === 'right' && v > 3 && v < 8 && u > 1 && u < 9) return nt ? C.night1 : C.blue3; if (f === 'left' && v > 3 && v < 8 && u > 1 && u < 7) return nt ? C.night1 : C.blue3; if (f === 'right' && v === 1 && (u === 1 || u === 9)) return nt ? C.white : C.amb3; return null; } });
    return P.sprite();
  }
  function dressPeople(host, dress) {
    host.extras = [];
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var withPhone = function (w) { w.after = function (b, p, now) { var s = w.sprite(now), top = p.y - s.ay; if (w.pose.indexOf('front') !== 0 && !w.target) return; b.rect(p.x + (w.flip ? -8 : 5), top + 14, 3, 5, C.night0); b.px(p.x + (w.flip ? -7 : 6), top + 15, Math.floor(now / 400) % 2 ? C.mint : C.blue3); }; return w; };
    if (dress === 'fanmeet') {
      [[72, 28, 0], [86, 24, 2], [36, 30, 5]].forEach(function (p, i) { var w = add(withPhone(mk({ X: p[0], Y: p[1], pose: 'front0', speed: 0.03, look: adultLook(ADLOOK[p[2]]) }))); w.flip = i % 2 === 0; w.autoZ = true; });
    } else if (dress === 'meet') {
      [[34, 107, 0], [48, 107, 4], [20, 106, 6]].forEach(function (p, i) {
        var w = add(mk({ X: p[0], Y: p[1], pose: 'back0', speed: 0.03, look: i === 2 ? nightLook(function (q) { return PEOPLE.kid(1, 4, q); }) : adultLook(ADLOOK[p[2]]) }));
        w.flip = true; w.Z = GZ; w.autoZ = true;
      });
      [[64, 102, 3], [30, 102, 7]].forEach(function (p, i) { var w = add(lanyard(mk({ X: p[0], Y: p[1], pose: 'front0', speed: 0.03, look: adultLook(ADLOOK[p[2]]) }))); w.flip = i === 0; w.Z = GZ; w.autoZ = true; });
    } else if (dress === 'silver') {
      [[74, 30, 4], [86, 26, 5]].forEach(function (p, i) { var w = add(mk({ X: p[0], Y: p[1], pose: 'front0', speed: 0.03, look: adultLook(ADLOOK[p[2]]) })); w.flip = true; w.autoZ = true; });
    }
  }
  function popKey(st) { return roomKind(st) + '|' + ageOf(st) + '|' + (DEF._dress || '') + '|' + fieldOf(st); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 사원증, 헤드셋, 앞치마·머리띠, 마스크, 기념패, 이름표, 휴대폰 */
  function heroAfter(b, p, now, host, h) {
    var r = regionOf(h.X, h.Y), nt = DEF._night && r === 'out', col = function (c) { return nt ? (NM[c] || c) : c; };
    var s = h.sprite(now); if (!s) return;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!h.flip, dress = DEF._dress, st = host.state || {}, f = fieldOf(st);
    var px = function (c, rr, cc) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + rr, col(cc)); };
    var pose = h.target ? (h.dir || 'front') : h.pose, front = pose.indexOf('front') === 0 || pose === 'sitf', sit = !h.target && (h.pose === 'sit' || h.pose === 'sitf');
    var shoot = h._at === 'shoot_spot' && !h.target;
    // 사원증(낮 직장)·이름표(행사)
    var badge = (DEF._rk === 'office' && r === 'work') || dress === 'meet';
    if (badge && front && !sit) {
      var sc = dress === 'meet' ? C.amb2 : C.blue1;
      px(5, 13, sc); px(5, 14, sc); px(6, 15, sc); px(10, 13, sc); px(10, 14, sc); px(9, 15, sc);
      for (var yy = 16; yy < 19; yy++) for (var xx = 6; xx < 10; xx++) px(xx, yy, yy === 16 ? sc : C.white);
    }
    // 헤드셋: 방송하는 날, 또는 게임 방송 중
    if (dress === 'live' || (shoot && f === 'game')) {
      for (var c = 4; c < 12; c++) px(c, 0, C.night1);
      px(3, 1, C.night1); px(12, 1, C.night1); px(2, 2, C.night1); px(13, 2, C.night1);
      for (var y2 = 6; y2 < 10; y2++) { px(1, y2, C.night1); px(14, y2, C.night1); }
      px(2, 7, C.red2); px(13, 7, C.red2);
      if (dress === 'live' && front) { px(13, 10, C.night1); px(12, 11, C.night1); px(11, 11, C.slate3); }
    }
    if (shoot && !dress && front) {
      if (f === 'cook') { for (var ay = 14; ay < 26; ay++) for (var ax = 5; ax < 11; ax++) px(ax, ay, ay === 14 ? C.slate5 : (ax === 5 || ax === 10 ? C.slate4 : C.white)); px(7, 17, C.red2); px(8, 17, C.red2); }
      if (f === 'fitness') for (var hx = 3; hx < 13; hx++) px(hx, 3, hx % 4 === 0 ? C.white : C.red2);
      if (f === 'travel') { for (var cx = 3; cx < 13; cx++) px(cx, 2, C.wood3); for (var cx2 = 2; cx2 < 5; cx2++) px(cx2, 3, C.wood3); px(7, 1, C.wood2); px(8, 1, C.wood2); }
      if (f === 'sing') { px(1, 7, C.night1); px(1, 8, C.night1); px(1, 9, C.night1); px(14, 7, C.night1); px(14, 8, C.night1); px(14, 9, C.night1); for (var c2 = 3; c2 < 13; c2++) px(c2, 0, C.night1); px(2, 1, C.night1); px(13, 1, C.night1); }
      if (!st.face) for (var mx = 5; mx < 11; mx++) { px(mx, 10, C.white); px(mx, 11, mx === 5 || mx === 10 ? C.slate5 : C.white); }
    }
    if (dress === 'fanmeet' && front && !sit) { px(7, 17, C.red2); px(8, 17, C.red2); px(7, 18, C.red2); px(8, 18, C.white); }
    if (dress === 'silver' && r === 'work' && !sit) { var tx = p.x + (fl ? -10 : 4), ty = top + 14; b.rect(tx, ty, 7, 5, C.slate3); b.rect(tx + 1, ty + 1, 5, 3, C.slate5); b.px(tx + 3, ty + 2, C.red2); b.px(tx + 4, ty + 2, C.red2); }
    // 침대 끝에서 휴대폰으로 댓글(첫 정산 날은 은행 앱)
    if (h._at === 'phone_spot' && !h.target && h.pose === 'sitf') {
      var bl = Math.floor(now / 400) % 2, bank = dress === 'firstpay';
      px(7, 15, C.night0); px(8, 15, C.night0); px(7, 16, bank ? C.mint : (bl ? C.blue3 : C.mint)); px(8, 16, bank ? C.leaf2 : C.blue3); px(7, 17, C.night0); px(8, 17, C.night0);
    }
  }

  /* ---------- 장면 속 생활 ---------- */
  function planOf(st) {
    var t = tierOf(st);
    if (t === 0 && jobOf(st) !== 'full') return ['edit_desk', 'shoot_spot', 'work_seat', 'work_seat', 'edit_desk', 'plan_desk', 'shoot_spot', 'phone_spot'];
    if (t === 0) return ['plan_desk', 'shoot_spot', 'edit_desk', 'shoot_spot', 'phone_spot', 'edit_desk'];
    return ['edit_desk', 'shoot_spot', 'plan_desk', 'shoot_spot', 'phone_spot', 'edit_desk'];
  }
  var WAIT = { plan_desk: 4000, edit_desk: 7000, work_seat: 6000, shoot_spot: 6200, phone_spot: 4200, event_a: 6000, event_b: 4000, booth: 6000, booth2: 4000 };
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq === 'bus') return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    if (host._zz && now < host._zz + 2500) { if (h._at !== 'phone_spot') goSpot(host, h, 'phone_spot', 4000); else h._until = now + 3000; return; }
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'fanmeet' || dress === 'silver') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (dress === 'meet') step = h._at === 'booth' ? 'booth2' : 'booth';
    else if (dress === 'live') step = 'edit_desk';
    else if (dress === 'firstpay') step = 'phone_spot';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    var from = regionOf(h.X, h.Y), to = regionOf(sp.X, sp.Y);
    if (from === 'home' && to === 'work' && !dress && !host._busGagDone && Math.random() < 0.45) { busGag(host, h, step); return; }
    if (from !== to) host._busGagDone = false;
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function afterArrive(host, h, key) {
    if (key === 'edit_desk' && Math.random() < 0.7) host.bubble(h, ['idea', 'dots', 'note', 'sweat'][Math.floor(Math.random() * 4)], 1400);
    if (key === 'plan_desk') host.bubble(h, Math.random() < 0.5 ? 'idea' : 'note', 1300);
    if (key === 'shoot_spot') { host.bubble(h, Math.random() < 0.6 ? 'cam' : 'star', 1300); var m = host.mate; if (m && !m.hidden && Math.abs(m.X - h.X) + Math.abs(m.Y - h.Y) < 40) setTimeout(function () { host.bubble(m, 'laugh', 1300); }, 700); }
    if (key === 'work_seat') host.bubble(h, Math.random() < 0.5 ? 'doc' : 'dots', 1400);
    if (key === 'phone_spot') host.bubble(h, host._zz ? 'sleepy' : (DEF._dress === 'firstpay' ? 'heart' : 'phone'), 1500);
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
      if (ex.length && Math.random() < 0.6) { var e = ex[Math.floor(Math.random() * ex.length)]; host.bubble(e, DEF._dress === 'silver' ? 'heart' : DEF._dress === 'meet' ? 'cam' : DEF._dress === 'fanmeet' ? 'heart' : 'idea', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pick = [host.manager, host.mate, host.senior, host.student].filter(function (a) { return a && !a.hidden; });
      if (pick.length) {
        var a = pick[Math.floor(Math.random() * pick.length)];
        var kinds = a === host.manager ? ['doc', 'phone', 'ask'] : a === host.mate ? ['music', 'laugh', 'cam'] : a === host.senior ? ['phone', 'doc', 'star'] : ['heart', 'laugh', 'phone'];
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
      case 'ringlight': put(ringLight()); break;
      case 'curtain': { var cs = ISO.grid(['kkkkkkkkkk', 'kbBbbBbbBk', 'kbBbbBbbBk', 'kbBbbBbbBk', 'kbBbbBbbBk', 'kbBbbBbbBk', 'kbBbbBbbBk', 'kbBbbBbbBk', 'kkkkkkkkkk'], { k: C.night0, b: C.night2, B: C.night3 }); put(cs); break; }
      case 'chair': put(chairSpr2('ergo', true)); break;
      case 'monitor2': put(monSpr(10, 8, scrEdit(2))); break;
      case 'softbox': put(lightStand('front', true)); break;
      case 'backdrop': put(shelfDecor('travel')); break;
      case 'pc': put(pcSpr(0)); break;
      case 'gimbal': put(gimbalSpr()); break;
      case 'drone': put(droneSpr(0)); break;
      case 'induction': put(inductionSpr(1)); break;
      case 'topcam': put(overheadSpr(true, 0)); break;
      case 'asmrmic': put(asmrMic()); break;
      case 'bigtable': put(lowTable(true, 0)); break;
      case 'interface': put(ifaceSpr()); break;
      case 'booth': put(boothFoam()); break;
      case 'rack': put(rackSquat()); break;
      case 'mirror': { var ms = ISO.grid(['.kkkkkk.', 'kwwBwwwk', 'kwBwwwwk', 'kBwwwwwk', 'kwwwwBwk', 'kwwwBwwk', 'kwwBwwwk', 'kwBwwwwk', 'kBwwwwwk', '.kkkkkk.'], { k: C.slate2, w: C.blue3, B: C.white }); put(ms); break; }
      case 'capture': put(captureSpr()); break;
      case 'gchair': put(gchairSpr(true)); break;
      default: put(lapSpr(scrEdit(1)));
    }
    return b.toCanvas();
  };

  /* 돌아다니는 동물: 놀이터 옆 고양이, 원룸 고양이, 편의점 앞 고양이, 정류장 비둘기 셋 */
  DEF.critters = function () {
    var walkKey = function (o) { return 5000 + o.X + o.Y + 1; };
    return [
      { kind: 'cat', X: 124, Y: 70, Z: GZ, area: [112, 56, 146, 86], color: 'amber', key: function (o) { return band(o.Y) + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: 60, Y: HY + 62, Z: 0, area: [46, HY + 56, 70, HY + 68], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } },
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
  DEF.dressIds = ['firstpay', 'live', 'meet', 'silver', 'fanmeet'];
  DEF.roles = ['hero', 'student', 'manager', 'mate', 'senior'];
  DEF.parts = function () {
    return {
      '원룸': homeShell(), '낮 직장 사무실': roomShell('office'), '임대 문의': roomShell('empty'), '작업실': roomShell('work', 'travel'),
      '개인 스튜디오': roomShell('solo'), 'MCN 스튜디오': roomShell('mcn', 'sing'), '팀 작업실': roomShell('team'),
      '삼각대': tripodSpr('phone', true, 0, false), '짐벌': tripodSpr('gimbal', true, 0, false), '카메라': tripodSpr('cam', false, 0, true), '요리 거치대': overheadSpr(true, 0),
      '소프트박스': lightStand('front', true), '캐리어': suitcaseSpr(true), '배낭': backpackSpr(), '조리대': counterSpr(true, 0), '먹방 상': lowTable(true, 0),
      '마이크 스탠드': micStandSpr(), '건반': pianoSpr(true), '요가 매트': matSpr(true), '덤벨 선반': dumbbellRack(), '벤치': benchSpr2(), '게임 책상': gdeskSpr(0, true),
      '게이밍 의자': gchairSpr(false), '스쿼트 랙': rackSquat(), '흡음 부스': boothFoam(), '분야 선반': fieldShelf(28, 'cook'), '협찬 상자': crate(true),
      '편집 책상': devDesk(28, false, 1), '칸막이 책상': officeDesk(true, scrSheet), '복합기': copierSpr(), '서랍·프린터': drawerPrinter(2, true, 0)
    };
  };
  root.YOUTUBER_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
