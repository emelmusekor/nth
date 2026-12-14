/* 군인 「첫 소대」 장면: 유튜버 장면(youtuber/scene.js)의 짜임(두 방 + 바깥, 사람·생활·행사 날)을 그대로 쓰고 방·바깥·사람을 부대로 바꿨다.
   오른쪽 위 = 일터(1~3년차 중대 행정반 → 5~7년차 중대장실 → 10~16년차 대대 참모 사무실(전방 컨테이너 작전대기실 | 참모 사무실) → 20년차 대대장실),
   왼쪽 아래 = 사는 곳(간부 숙소 | 관사 | 주말부부 숙소, 늘 있음, 처음 안내 8단계 가운데 짐 가방이 여기서).
   바깥 = 부대 안 길, 연병장(철봉·구령대·훈련 콘), 위병소(차단기), 국기 게양대, 장비 창고, 병영·식당·체력단련장.
   부대 이름·사람 이름은 모두 지어낸 것이다. 실존 부대 번호·마크·실제 지명, 작전 지도·무기 그림은 그리지 않는다(상황판·지도는 빈 칸·선·시계만).
   세계 단위 16 = 바닥 한 칸(화면 32×16). 일터 X 0~104, Y 0~88(벽 48). 숙소 X 0~88, Y 156~228(벽 40).
   보도 Y 92~108, 찻길 108~136, 보도 136~152. 땅 Z −8. 연병장은 일터 오른쪽(X 114~, Y −70~84).
   깊이: Y<92 는 0대, Y<152 는 5000대, 그 밖은 10000대에 X+Y 를 더한다.
   밤(setNight): 방 안은 불이 켜진 그대로, 바깥만 팔레트에서 한 칸씩 어둡게 하고 가로등·위병소 둘레는 낮 색으로 남긴다. */
(function (root) {
  'use strict';
  var C = PAL.C, R = PAL.R;
  /* 이 모드에서만 쓰는 올리브 세 톤(군복·군용품)과 얼룩무늬 네 색 */
  var TL = { t0: '#2c3a24', t1: '#4d6234', t2: '#7f9a4e' };
  var CAM = { a: '#5d7237', b: '#33402a', c: '#a8946a', d: '#5a4630' };
  var TEAL = { hl: '#a9bd72', top: TL.t2, left: TL.t1, right: TL.t0, line: C.night0 };
  var MET = { hl: C.white, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var WHITE = { hl: C.white, top: C.white, left: C.slate6, right: C.slate5, line: C.slate3 };
  var PAPER = { hl: C.white, top: C.white, left: C.cream, right: C.sand3, line: C.slate3 };
  var BOX = R.sand;
  var STEEL = { hl: C.slate5, top: C.slate4, left: TL.t2, right: TL.t1, line: C.night0 };

  var RW = 104, RD = 88, WH = 48, GZ = -8;
  var HY = 156, HW = 88, HD = 72, HWH = 40;
  var SA = 92, RO0 = 108, RO1 = 136, SB = 152;
  var CW0 = 116, CW1 = 132, CWX = 124;
  var GATEX = -62, WALK_A = 102, WALK_B = 145;
  var BB = { x0: -226, x1: 215, y0: -56, y1: 168 };

  var HEAD_DUMMY = 0;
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
    [TL.t2, TL.t1], [TL.t1, TL.t0], [TL.t0, C.night0], [C.mint, C.mint],
    [CAM.a, CAM.b], [CAM.b, C.night0], [CAM.c, C.sand1], [CAM.d, C.wood0], ['#a9bd72', TL.t2], ['#36503b', '#24392b'], ['#24392b', C.night0]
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

  var GR = {
    spring: { base: C.leaf2, dark: C.leaf1, light: C.leaf3, dot: C.pink, dot2: C.white },
    summer: { base: C.leaf1, dark: C.leaf0, light: C.leaf2, dot: C.leaf3, dot2: C.leaf2 },
    fall: { base: C.leaf1, dark: C.leaf0, light: C.amb2, dot: C.red2, dot2: C.amb1 },
    winter: { base: C.white, dark: C.slate5, light: C.slate6, dot: C.slate5, dot2: C.slate6 }
  };

  /* =====================================================================
     바깥 소품: 깃발·위병소·차단기·철조망·군용 차·철봉·구령대·훈련 콘·그늘막·창고·산
     ===================================================================== */
  /* 깃발 무늬 fn(u, v, W, H): v 는 위로 늘어난다. 'tae' 국기, 'unit' 부대기, 'co' 중대기, 'bn' 대대장 부대기(모두 지어낸 단순한 무늬) */
  function flagFn(kind) {
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || u === W - 1 || y === 0 || y === H - 1) return kind === 'tae' ? C.slate4 : C.night0;
      var cx = (W - 1) / 2, cy = (H - 1) / 2, dx = u - cx, dy = y - cy;
      if (kind === 'tae') {
        if (dx * dx + dy * dy * 1.2 < H * H / 12) return dy < 0 ? C.red2 : C.blue1;
        if ((u < 4 || u > W - 5) && (y < 4 || y > H - 5) && (u + y) % 2 === 0) return C.night0;
        return C.white;
      }
      if (kind === 'unit') {
        var dd = Math.abs(dx) + Math.abs(dy) * 1.6;
        if (dd < H * 0.34) return dd < H * 0.2 ? TL.t0 : C.white;
        if (y > H - 4) return C.amb2;
        return TL.t1;
      }
      if (kind === 'co') {
        if (dx < 0) return (u === 3 && y === 3) || (u === 4 && y === 4) ? C.white : TL.t1;
        return y > H - 4 ? C.amb2 : C.red1;
      }
      if (dx * dx + dy * dy * 1.2 < H * H / 7) return dx * dx + dy * dy * 1.2 < H * H / 14 ? C.amb3 : C.amb2;
      return y > H - 4 ? C.white : C.night2;
    };
  }
  function flagBuf(kind, w, h, f) {
    var fn = flagFn(kind), b = new ISO.Buf(w, h + 3);
    for (var x = 0; x < w; x++) {
      var dy = x < 2 ? 0 : Math.round(Math.sin(x * 0.7 + f * 1.6) * Math.min(1, x / 6)) + 1;
      for (var y = 0; y < h; y++) { var c = fn(x, h - 1 - y, w, h); if (c) b.px(x, y + dy, c); }
    }
    return { w: w, h: h + 3, d: b.d, ax: 0, ay: 0 };
  }
  function flagPoleSpr(f) {
    var P = new ISO.Painter(150);
    P.box(-2, -2, 0, 6, 6, 3, R.slate);
    P.box(0, 0, 3, 1, 1, 66, MET, { noHL: true });
    P.box(-1, -1, 69, 3, 3, 2, R.amber);
    P.b.blit(flagBuf('tae', 17, 11, f), P.ox + 2, P.oy - 70);
    return P.sprite();
  }
  function flagStand(kind, big) { // 실내 깃대: 받침, 깃대, 늘어진 깃발(앞면에 무늬)
    var P = new ISO.Painter(110), fw = big ? 18 : 14, fh = big ? 20 : 16;
    P.box(0, 0, 0, 9, 7, 2, R.darkwood);
    P.box(4, 3, 2, 1, 1, 34, R.amber, { noHL: true });
    P.box(3, 2, 36, 3, 3, 2, R.amber);
    var fn = flagFn(kind);
    P.box(3 + 1, 3, 36 - fh, fw, 1, fh, { hl: C.white, top: C.white, left: C.white, right: C.slate4, line: C.night0 }, { noLine: true, paint: function (fc, u, v) { return fc === 'left' ? fn(u, v, fw, fh) : null; } });
    return P.sprite();
  }
  function guardSpr(se, nt) {
    var P = new ISO.Painter(110), WALLG = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
    P.box(-2, -2, 0, 24, 20, 2, MET);
    P.box(0, 0, 2, 20, 16, 17, WALLG, { paint: function (f, u, v) {
      if (v >= 15) return TL.t1;
      if (f === 'left') {
        if (u > 2 && u < 11 && v > 5 && v < 13) return nt ? C.amb3 : (v === 12 ? C.white : u === 6 ? C.slate3 : C.blue3);
        if (u >= 13 && u < 18 && v < 13) return u === 13 || v === 12 ? C.slate2 : C.wood2;
        if (v < 2) return C.slate3;
      }
      if (f === 'right') {
        if (u > 3 && u < 13 && v > 5 && v < 13) return nt ? C.amb3 : (u === 8 ? C.slate3 : C.blue2);
        if (v < 2) return C.slate3;
      }
      return null;
    } });
    P.box(-3, -3, 19, 26, 22, 2, TEAL, { paint: function (f) { return se === 'winter' && f === 'top' ? C.white : null; } });
    P.box(8, 6, 21, 4, 4, 3, R.amber, { paint: function (f) { return nt ? C.amb3 : null; } });
    return P.sprite();
  }
  function barrierSpr(open) { // 차단기: 닫히면 +Y 쪽 찻길을 가로지르고, 열리면 세로로 선다
    var P = new ISO.Painter(90), arm = function (f, u, v) { return (((f === 'top' ? v : u) >> 2) & 1) ? C.red2 : C.white; };
    P.box(0, 0, 0, 5, 5, 8, MET, { paint: function (f, u, v) { return f === 'left' && v === 5 ? C.amb2 : null; } });
    if (open) P.box(1, 1, 8, 2, 2, 22, R.red, { paint: function (f, u, v) { return ((v >> 2) & 1) ? C.red2 : C.white; } });
    else P.box(1, 4, 8, 2, 20, 2, R.red, { paint: arm });
    return P.sprite();
  }
  function wireSpr(len, se) { // 철조망: 말뚝, 가로 철선 셋, 엇갈린 철선
    var P = new ISO.Painter(PS(len, 4, 22));
    for (var i = 0; i <= len; i += 10) { P.box(i, 0, 0, 1, 1, 16, MET, { noHL: true }); P.box(i + 1, 0, 15, 2, 1, 1, MET, { noHL: true }); }
    [4, 9, 14].forEach(function (z) { P.box(0, 0, z, len + 1, 1, 1, R.slate, { noHL: true, noLine: true }); });
    for (var j = 0; j < len; j++) P.dot(j, 0, 4 + ((j * 5) % 10), C.slate3);
    if (se === 'winter') P.box(0, 0, 16, len + 1, 1, 1, WHITE, { noHL: true });
    return P.sprite();
  }
  function milTruckSpr(nt) { // 군용 화물 트럭(오른쪽으로 달린다): 포장 씌운 짐칸, 단순한 실루엣
    var P = new ISO.Painter(110);
    [[4, 0], [4, 10], [24, 0], [24, 10], [36, 0], [36, 10]].forEach(function (p) { P.box(p[0], p[1], 0, 5, 1, 5, R.dark); });
    P.box(0, 0, 3, 32, 11, 5, STEEL, { paint: function (f) { return f === 'top' ? C.slate3 : null; } });
    P.box(1, 0, 8, 30, 11, 11, TEAL, { paint: function (f, u, v) { if (f === 'left' && v === 3 && u > 2 && u < 8) return C.white; if (f === 'left' && v % 4 === 0 && u > 0) return TL.t0; if (f === 'top' && u % 6 === 0) return TL.t0; return null; } });
    P.box(32, 0, 3, 11, 11, 11, TEAL, { paint: function (f, u, v) {
      if (f === 'right' && v > 5 && v < 10 && u > 1 && u < 9) return nt ? C.night1 : C.blue3;
      if (f === 'left' && v > 5 && v < 10 && u > 1 && u < 8) return nt ? C.night1 : C.blue3;
      if (f === 'right' && v === 2 && (u === 1 || u === 9)) return nt ? C.white : C.amb3;
      return null;
    } });
    return P.sprite();
  }
  function jeepSpr(nt) { // 군용 지프 실루엣
    var P = new ISO.Painter(80);
    [[3, 0], [3, 9], [16, 0], [16, 9]].forEach(function (p) { P.box(p[0], p[1], 0, 4, 1, 4, R.dark); });
    P.box(0, 0, 2, 22, 10, 5, TEAL, { paint: function (f, u, v) { if (f === 'right' && v === 2 && (u === 1 || u === 8)) return nt ? C.white : C.amb3; if (f === 'left' && v === 3 && u > 2 && u < 6) return C.white; return null; } });
    P.box(7, 1, 7, 9, 8, 4, TEAL, { paint: function (f, u, v) { return f !== 'top' && v > 0 && v < 3 && u > 0 ? (nt ? C.night1 : C.blue3) : null; } });
    P.box(-2, 3, 3, 2, 4, 4, R.dark);
    return P.sprite();
  }
  function pullupSpr() { // 철봉 셋(높이 다르게)
    var P = new ISO.Painter(110);
    [0, 14, 28].forEach(function (x, i) {
      var h = [22, 26, 22][i];
      P.box(x, 0, 0, 1, 1, h, R.slate, { noHL: true }); P.box(x + 8, 0, 0, 1, 1, h, R.slate, { noHL: true });
      P.box(x, 0, h, 9, 1, 1, R.amber, { noHL: true });
    });
    return P.sprite();
  }
  function reviewSpr(se) { // 구령대: 낮은 단, 계단, 뒤 난간
    var P = new ISO.Painter(110), G = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
    P.box(0, 0, 0, 34, 16, 8, G, { paint: function (f, u, v) { if (f === 'left' && v > 4 && v < 7) return TL.t1; if (f === 'left' && v === 7) return C.white; if (f === 'top' && se === 'winter') return C.white; return null; } });
    P.box(10, 16, 0, 14, 4, 4, G, { paint: function (f) { return f === 'top' && se === 'winter' ? C.white : null; } });
    P.box(10, 20, 0, 14, 3, 2, G);
    [0, 11, 22, 33].forEach(function (x) { P.box(x, 0, 8, 1, 1, 9, MET, { noHL: true }); });
    P.box(0, 0, 16, 34, 1, 1, MET, { noHL: true }); P.box(0, 0, 11, 34, 1, 1, MET, { noHL: true });
    return P.sprite();
  }
  function coneSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 1, R.dark); P.box(1, 1, 1, 3, 3, 5, R.red, { paint: function (f, u, v) { return f !== 'top' && v === 3 ? C.white : null; } }); return P.sprite(); }
  function markerFlagSpr(f) { // 연병장 표지 깃발
    var P = new ISO.Painter(60);
    P.box(0, 0, 0, 1, 1, 22, R.slate, { noHL: true });
    var s = flagBuf('co', 9, 6, f); P.b.blit(s, P.ox + 1, P.oy - 21);
    return P.sprite();
  }
  function tentSpr(se) { // 그늘막
    var P = new ISO.Painter(110);
    [[0, 0], [24, 0], [0, 14], [24, 14]].forEach(function (p) { P.box(p[0], p[1], 0, 1, 1, 22, MET, { noHL: true }); });
    P.box(-3, -3, 22, 32, 20, 2, TEAL, { paint: function (f, u, v) { if (f === 'top') return ((u >> 2) & 1) ? C.white : TL.t2; return ((u >> 2) & 1) ? C.cream : TL.t1; } });
    return P.sprite();
  }
  function coolerSpr() { var P = new ISO.Painter(50); P.box(0, 0, 0, 7, 6, 7, R.amber, { paint: function (f, u, v) { return f === 'left' && v === 3 && u > 1 && u < 6 ? C.white : null; } }); P.box(0, 0, 7, 7, 6, 1, WHITE); P.box(3, 6, 2, 2, 2, 1, R.dark); return P.sprite(); }
  function depotSpr(se) { // 장비 창고: 컨테이너식 철판 건물, 큰 쌍여닫이문(앞면 +Y)
    var P = new ISO.Painter(140);
    P.box(0, 0, 0, 44, 20, 22, STEEL, { paint: function (f, u, v) {
      if (f === 'top') return se === 'winter' ? C.white : (u % 5 === 0 ? TL.t0 : TL.t2);
      if (f === 'left') {
        if (u > 5 && u < 22 && v < 19 && v > 0) { if (u === 13 || u === 14) return C.slate2; if (v === 18 || u === 6 || u === 21) return C.slate2; if (u === 12 && v > 7 && v < 11) return C.amb2; return (u + v) % 6 === 0 ? TL.t2 : TL.t1; }
        if (u > 26 && u < 40 && v > 9 && v < 18) return ((u + v) & 1) ? C.slate5 : C.slate4;
        if (v === 20) return C.amb2;
        return u % 4 === 0 ? TL.t0 : null;
      }
      return u % 4 === 0 ? TL.t0 : null;
    } });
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
    var top = function (x) { return h - 1 - (24 + 22 * Math.sin(x * 0.022 + v) + 12 * Math.sin(x * 0.061 + v * 2.3) + 7 * Math.sin(x * 0.15 + v)); };
    for (var x = 0; x < w; x++) {
      var t = Math.max(2, Math.floor(top(x))), lit = top(x + 2) < top(x - 2);
      for (var y = t; y < h; y++) {
        var d = y - t, c = lit ? pal[0] : pal[1];
        if (d < 2) c = pal[2];
        else if (se !== 'winter' && hash(x >> 1, y >> 1) < 0.1) c = lit ? pal[2] : pal[0];
        if (se === 'winter' && d < 7 + 4 * Math.sin(x * 0.3)) c = lit ? C.white : C.slate6;
        if (y >= h - 8 && hash(x, y + 5) < (y - (h - 9)) / 8) continue;
        b.px(x, y, c);
      }
    }
    return { w: w, h: h, d: b.d, ax: w >> 1, ay: h - 1 };
  }
  var STREET_TREES = [[-380, 96], [-300, 96], [-220, 96], [-140, 96], [-14, 96], [172, 96], [252, 96], [332, 96], [412, 96],
    [-340, 141], [-260, 141], [-180, 141], [-104, 141], [-30, 141], [204, 141], [284, 141], [364, 141]];
  var LAMPS = [[-340, 96], [-180, 96], [-100, 96], [4, 96], [212, 96], [372, 96], [-300, 140], [-140, 140], [110, 140], [244, 140], [404, 140]];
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
        if (X > 128 && X < 214 && (Y === -52 || Y === 66 || (X === 130 && Y > -52 && Y < 66))) c = win ? C.slate5 : C.cream; // 연병장 선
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
    if (X > -80 && X < -50 && Y > 90 && Y < 106) best = Math.min(best, 120);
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
  /* 바깥 배치(세계 좌표, 땅 높이) */
  var WALLB = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
  var BRICK = { hl: C.pink, top: C.red2, left: C.red1, right: C.red0, line: C.night0 };
  var GREYB = { hl: C.white, top: C.slate5, left: C.slate4, right: C.slate3, line: C.slate1 };
  var BLUEB = { hl: C.blue3, top: C.slate5, left: C.blue3, right: C.blue2, line: C.night1 };
  var CREAMB = { hl: C.white, top: C.sand3, left: C.cream, right: C.sand3, line: C.sand0 };
  var BUILD = [
    // 일터 왼쪽 길가: 병영 둘, 식당, 체력단련장
    { id: 'bk1', X: -170, Y: 28, k: -2510, o: { w: 62, d: 52, h: 66, ramp: CREAMB, fl: 22, seed: 9, roofC: TL.t1, tank: 1 } },
    { id: 'bk2', X: -250, Y: 34, k: -2520, o: { w: 72, d: 48, h: 66, ramp: WALLB, fl: 22, seed: 10, roofC: TL.t1, ac: 1 } },
    { id: 'mess', X: -336, Y: 38, k: -2530, o: { w: 78, d: 44, h: 42, ramp: CREAMB, fl: 21, seed: 11, store: 'L', sign: TL.t1, awn: TL.t2, roofC: TL.t1, ac: 1 } },
    { id: 'gym2', X: -440, Y: 28, k: -2540, o: { w: 100, d: 52, h: 52, ramp: GREYB, fl: 26, seed: 12, roofC: C.slate3 } },
    // 숙소 쪽
    { id: 'villa', X: -100, Y: 168, k: 8000, o: { w: 76, d: 62, h: 44, ramp: CREAMB, fl: 22, seed: 13, roofC: TL.t1, tank: 1 } },
    { id: 'villa2', X: -330, Y: 168, k: 7990, o: { w: 96, d: 64, h: 50, ramp: WALLB, fl: 25, seed: 14, roofC: TL.t1 } },
    { id: 'store', X: 150, Y: 164, k: 10000 + 314, o: { w: 50, d: 40, h: 30, ramp: WHITE, fl: 22, seed: 15, store: 'R', sign: TL.t1, awn: TL.t2, roofC: C.slate4, ac: 1 } },
    { id: 'apt', X: 372, Y: 166, k: 10000 + 470 + 216 - 40, o: { w: 100, d: 50, h: 96, ramp: GREYB, fl: 16, seed: 16, apt: 1, tank: 1 } },
    { id: 'apt2', X: 170, Y: 300, k: 10000 + 470 + 40, o: { w: 90, d: 46, h: 80, ramp: CREAMB, fl: 16, seed: 17, apt: 1, roofC: TL.t1 } }
  ];
  var YARD_TREES = [[196, -40, 1], [236, -44, 0], [290, 44, 1], [360, 0, 0], [430, 50, 1], [-30, -30, 0], [66, -40, 1], [126, -36, 0], [-150, 248, 1], [124, 236, 0], [-60, 250, 0], [250, 250, 1], [-260, 252, 0], [-420, 180, 1], [-380, 260, 0], [-200, -30, 1], [-300, -20, 0], [520, 20, 1]];
  var MOUNTS = [{ id: 'mt1', x: -170, y: -34, v: 1 }, { id: 'mt2', x: 14, y: -54, v: 4 }, { id: 'mt3', x: 150, y: -22, v: 2 }];
  function outside(o, st) {
    var Q = function (id, fn, X, Y, key, sh, extra) { var it = { id: id, spr: outer(id, fn), X: X, Y: Y, Z: GZ, key: key, quiet: true, shadow: sh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    MOUNTS.forEach(function (m) { Q(m.id, function (se) { return mountainSpr(se, m.v); }, (m.y - 8) + m.x / 2, (m.y - 8) - m.x / 2, -5000, null); });
    BUILD.forEach(function (b) { Q(b.id, function (se, nt) { return bldgSpr(b.o, se, nt); }, b.X, b.Y, b.k); });
    YARD_TREES.forEach(function (t, i) { var behind = t[1] < SA && (t[0] < 0 || t[1] < 0) && t[0] < RW + 20; Q('treeY' + i, function (se) { return treeSpr(!!t[2], se, i); }, t[0], t[1], (behind ? -1500 : band(t[1])) + t[0] + t[1] + 3, t[2] ? [11, 4] : [7, 3]); });
    STREET_TREES.forEach(function (t, i) { Q('treeS' + i, function (se) { return treeSpr(i % 3 === 0, se, i + 1); }, t[0] - 1, t[1] - 1, band(t[1]) + t[0] + t[1] + 3, [8, 3]); });
    LAMPS.forEach(function (l, i) { Q('lamp' + i, lampSpr, l[0], l[1] - 5, band(l[1]) + l[0] + l[1] + 1, [3, 1]); });
    // 위병소와 차단기
    Q('guard', guardSpr, GATEX - 10, 90, 5000 + GATEX - 10 + 90 + 14, null, { tap: CRITTERS.poke('bell', 'bang') });
    Q('wireA', function (se) { return wireSpr(60, se); }, GATEX - 48, 86, 4990, null);
    Q('wireB', function (se) { return wireSpr(50, se); }, GATEX + 14, 86, 4991, null);
    var BAR = GATEX + 6;
    var barr = Q('barrier', function () { return barrierSpr(false); }, BAR, 100, 5000 + BAR + 100 + 6, [3, 1], { tap: CRITTERS.poke('bell', 'bang') });
    barr.sprite = function (now, host) {
      var op = false;
      if (host) { var bs = host.bus, cr = host.car; if (bs && bs.mode === 'drive' && Math.abs(bs.X + 30 - BAR) < 70) op = true; if (cr && Math.abs(cr.X - BAR) < 50) op = true; }
      return outerCache(op ? 'barO' : 'barC', function () { return barrierSpr(op); });
    };
    var pole = Q('pole', function () { return flagPoleSpr(0); }, -34, 94, 5000 - 34 + 94 + 6, [5, 2], { tap: CRITTERS.poke('bell', 'star') });
    pole.sprite = function (now) { var f = Math.floor(now / 260) % 4; return outerCache('pole' + f, function () { return flagPoleSpr(f); }); };
    // 일터 옆 창고와 광장
    Q('depot', depotSpr, -100, 52, -2400, null, { tap: CRITTERS.poke('pop', 'dots') });
    Q('bench1', benchSpr, -48, 66, -2380, [6, 2]);
    Q('bin1', function () { return binSpr(); }, -22, 70, -2375, [3, 1]);
    Q('shrub1', function (se) { return shrubSpr(se, 1); }, -112, 90, 5000 - 112 + 90, [7, 2]);
    Q('shrub2', function (se) { return shrubSpr(se, 2); }, 112, 88, 5000 + 112 + 88, [7, 2]);
    Q('shrub3', function (se) { return shrubSpr(se, 3); }, 140, 90, 5000 + 140 + 90, [7, 2]);
    // 연병장
    Q('stand', reviewSpr, 142, -6, 142 - 6 + 20, [16, 3]);
    Q('pullup', function () { return pullupSpr(); }, 168, 70, 168 + 70 + 6, [14, 3], { tap: CRITTERS.poke('bell', 'sweat') });
    Q('bedA', function (se) { return flowerBed(60, se); }, 4, 90, 4990, null);
    // 숙소 쪽
    Q('benchH', benchSpr, 150, 232, 10000 + 150 + 232 + 4, [6, 2]);
    Q('vend', function (se, nt) { return vendSpr(nt); }, 206, 166, 10000 + 206 + 170, [4, 2], { tap: CRITTERS.poke('coin', 'can') });
    Q('carP1', function (se, nt) { return jeepSpr(nt); }, -204, 172, 10000 - 1900, [10, 4]);
    Q('carP2', function (se, nt) { return jeepSpr(nt); }, -182, 206, 10000 - 1890, [10, 4]);
    Q('carP3', function (se, nt) { return carSpr(WHITE, nt); }, -40, 248, 10000 - 40 + 248, [10, 4]);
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
     「첫 소대」 전용: 숙소(늘 있음) + 일터(중대 행정반 → 중대장실 → 대대 참모 사무실(전방·참모) → 대대장실)
     ===================================================================== */
  function tierOf(st) { var t = st && st.tier; return t >= 3 ? 3 : t === 2 ? 2 : t === 1 ? 1 : 0; }
  function pathOf(st) { return st && st.path === 'staff' ? 'staff' : 'front'; }
  function roomKind(st) { var t = tierOf(st); return t === 0 ? 'adm' : t === 1 ? 'cmd' : t === 3 ? 'bn' : pathOf(st); }
  function homeKind(st) { var h = st && st.home; return h === 'apt' || h === 'split' ? h : 'bq'; }
  function kidsOf(st) { var k = st && st.kids | 0; return k > 2 ? 2 : k < 0 ? 0 : k; }
  var YEARS = [1, 2, 3, 5, 7, 10, 12, 16, 20];
  function yearOf(st) { return st && st.year ? st.year : YEARS[Math.min(8, st && st.stage || 0)]; }
  function hasDeco(st, id) { return !!(st && st.deco && st.deco.indexOf(id) >= 0); }
  function on(st, k) { return !!(st && st[k]); }
  function ageOf(st) { var y = yearOf(st); return y >= 16 ? 3 : y >= 10 ? 2 : y >= 5 ? 1 : 0; }
  var FLOORB = { hl: C.slate5, top: C.slate4, left: C.slate3, right: C.slate2, line: C.slate1 };
  var FABRIC = { hl: C.slate5, top: C.slate4, left: C.night3, right: C.night2, line: C.night0 };
  var PLUMB = { hl: C.lilac, top: C.lilac, left: C.plum, right: C.night2, line: C.night0 };
  var YARD_FRONT = 46; // 전방 작전대기실(컨테이너): 안쪽 깊이

  /* ---------- 화면 그림: fn(u 오른쪽, v 위쪽, W, H) ---------- */
  function scrOff(u, v) { return ((u - v + 30) % 7 === 0) ? C.night2 : C.night1; }
  function scrSheet(u, v, W, H) { if (v === H - 1) return C.leaf1; if (u % 3 === 0 || v % 2 === 0) return C.slate5; return hash(u, v) < 0.18 ? C.blue3 : C.white; }
  function scrDoc(fr) { // 문서 화면: 흰 바탕에 줄
    return function (u, v, W, H) { var r = H - 1 - v; if (r === 0) return TL.t1; if (r % 2 === 1) return C.white; var len = 2 + Math.floor(hash(r, fr) * (W - 3)); return u < len ? C.slate4 : C.white; };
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
  function mtnWinFn(se, nt) { // 창밖 = 산과 철조망 울타리(단순하게)
    var w = windowFn(se, nt);
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1 || u === 1 || v === H - 2 || u === W - 2 || v === 1) return w(u, v, W, H);
      var gv = v - 3, gu = u - 2, hh = 6 + 3 * Math.sin(gu * 0.45 + 1) + 2 * Math.sin(gu * 0.9);
      if (gv < 5 && gv > 0) { // 울타리
        if (gu % 5 === 0) return nt ? C.slate1 : C.slate2;
        if ((gu + gv) % 4 === 0) return nt ? C.slate2 : C.slate3;
        if (gv === 4) return nt ? C.slate1 : C.slate2;
      }
      if (gv < 5) return se === 'winter' ? C.white : nt ? C.board0 : C.leaf1;
      if (gv < hh + 5) return se === 'winter' ? (gv > hh + 2 ? C.white : C.slate4) : nt ? C.board0 : (gv > hh + 3 ? C.board3 : C.board2);
      return nt ? (hash(u, v) < 0.04 ? C.white : C.night1) : (v > H - 6 ? C.blue3 : C.blue2);
    };
  }
  function fieldWinFn(se, nt) { // 창밖 = 연병장 전체(흙 운동장, 국기 게양대, 먼 나무)
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood2;
      if (u === 1 || v === H - 2) return C.wood4;
      if (u === W - 2 || v === 1) return C.wood3;
      if (u === (W >> 1)) return C.wood3;
      var gv = v - 2, gu = u - 2;
      if (gv < H * 0.38) { // 땅
        var n = hash(gu >> 1, gv >> 1);
        if (gv === Math.floor(H * 0.16) && gu % 6 < 3) return nt ? C.slate3 : C.cream;
        if (se === 'winter') return n < 0.5 ? C.white : C.slate6;
        return nt ? (n < 0.3 ? C.sand0 : C.wood0) : (n < 0.25 ? C.sand1 : C.sand2);
      }
      if (gv < H * 0.46) return se === 'winter' ? C.slate5 : nt ? C.board0 : (hash(gu, gv) < 0.5 ? C.leaf1 : C.leaf2); // 나무 띠
      if (gu === Math.floor(W * 0.7) && gv < H * 0.9) return C.slate4;  // 깃대
      if (gu > Math.floor(W * 0.7) && gu < Math.floor(W * 0.7) + 5 && gv > H * 0.7 && gv < H * 0.82) return gv < H * 0.76 ? C.red2 : C.blue1;
      return nt ? (hash(u, v) < 0.03 ? C.white : C.night1) : (v > H - 8 ? C.blue3 : C.blue2);
    };
  }
  function cityWinFn(se, nt) { // 창밖 = 부대 건물들(사령부 쪽)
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
  function innerWinFn(u, v, W, H) { // 중대장실 유리창 너머 = 행정반: 정 상사 책상과 서류함
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate2;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
    if (u === (W >> 1)) return C.slate3;
    var gu = u - 2, gv = v - 2;
    if (gv < 5) return (gu >> 2) % 2 ? C.sand3 : C.cream;               // 바닥
    if (gv === 5 && gu > 3 && gu < 17) return C.wood4;
    if (gv > 5 && gv < 11 && gu > 3 && gu < 17) { if (gv === 6) return C.wood2; if (gv > 6 && gv < 8) return C.wood3; return gu > 8 && gu < 13 && gv > 8 ? C.night1 : C.wood3; }
    if (gv > 5 && gv < 15 && gu > W - 10 && gu < W - 4) return gv === 14 ? C.slate2 : (gv % 4 === 3 ? TL.t0 : TL.t1);   // 서류함
    if (gv > 7 && gv < 14 && gu >= 1 && gu <= 3) return C.cream;
    return gv > 14 ? C.sand3 : C.cream;
  }
  function whiteFn(u, v, W, H) { // 훈련 계획 칠판: 글자 없이 칸과 색 자석만
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate3;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate5;
    var gu = u - 2, gv = v - 2;
    if (gu % 6 === 0 || gv % 5 === 0) return C.slate4;
    var cx = Math.floor(gu / 6), cy = Math.floor(gv / 5), h = hash(cx * 3 + 1, cy * 7 + 2);
    if (h < 0.4 && gu % 6 > 1 && gu % 6 < 5 && gv % 5 > 1 && gv % 5 < 4) return [C.leaf2, C.red2, C.blue2, C.amb2, C.leaf2][Math.floor(h * 12) % 5];
    return C.white;
  }
  function statusFn(u, v, W, H) { // 상황판: 빈 칸과 시계만
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night1;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate3;
    var gu = u - 2, gv = v - 2, hr = H - 2 - 1 - gv;
    if (hr < 4) { // 맨 윗줄: 올리브 띠와 시계
      var cxk = W - 9, dxk = gu - cxk, dyk = (H - 4 - v) - 2;
      if (dxk * dxk + dyk * dyk < 8) { if (dxk * dxk + dyk * dyk > 5) return C.night1; if ((dxk === 0 && dyk <= 0 && dyk > -2) || (dyk === 0 && dxk >= 0 && dxk < 2)) return C.night0; return C.white; }
      return TL.t1;
    }
    if (gu % 7 === 0 || gv % 5 === 0) return C.slate4;
    return C.white;
  }
  function checkFn(u, v, W, H) { // 장비 점검표(종이 한 장과 확인 표시)
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.wood2;
    if (v >= H - 3) return C.slate2;
    if (u === 1 || u === W - 2) return C.wood3;
    if (v % 3 === 0 && u > 2 && u < W - 3) return C.slate4;
    if (u === 3 && v % 3 === 1 && v < H - 4) return C.leaf2;
    return C.white;
  }
  function certFn(u, v, W, H) {
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.amb2;
    if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.red1;
    if (u > 2 && u < W - 3 && (v === 3 || v === 4) && u % 4 !== 0) return C.slate4;
    var dx = u - (W >> 1), dy = v - 2; if (dx * dx + dy * dy < 2) return C.red2;
    return C.white;
  }
  function riskFn(band) {
    var col = [C.leaf2, C.amb3, C.amb2, C.red2][band | 0] || C.leaf2;
    return function (u, v, W, H) {
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.night1;
      var dx = u - ((W - 1) >> 1), dy = v - ((H - 1) >> 1);
      if ((dx === 0 && Math.abs(dy) <= 1) || (dy === 0 && Math.abs(dx) <= 1)) return C.white;
      return col;
    };
  }
  function framedAt(fn) { return ISO.framedFn(fn, C.wood1, C.cream); }
  function familyFn(u, v, W, H) { // 가족 사진: 셋이 나란히
    var x = u, y = H - 1 - v;
    var head = function (cx, cy, c) { return Math.abs(x - cx) <= 1 && Math.abs(y - cy) <= 1 && !(Math.abs(x - cx) === 1 && Math.abs(y - cy) === 1) ? c : null; };
    var c = head(3, 3, C.skin2) || head(7, 3, C.skin2) || head(5, 5, C.skin2); if (c) return c;
    if (y > 4 && y < 8 && (x === 3 || x === 7)) return x === 3 ? C.blue2 : C.pink;
    if (y > 6 && x === 5) return C.amb2;
    return y > 7 ? C.leaf2 : C.blue3;
  }
  function crayonFn(u, v, W, H) { // 아이가 그린 그림: 집과 해
    var y = H - 1 - v;
    if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.cream;
    if (u > 1 && u < 6 && y > 3 && y < 7) return y === 4 ? C.red2 : C.amb3;
    if (y === 3 && u > 0 && u < 7 && u % 2) return C.red1;
    var dx = u - (W - 3), dy = y - 2; if (dx * dx + dy * dy < 3) return C.amb2;
    return y > H - 3 ? C.leaf2 : C.white;
  }
  function heightFn(u, v, W, H) { if (u === 0 || u === W - 1) return C.wood2; if (v % 3 === 0 && u < W - 2) return C.slate3; if (u === 1 && v % 3 === 0) return C.red2; return C.cream; }
  function schedFn(u, v, W, H) { if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return C.slate4; if (v === H - 2 && u > 0) return C.red1; if (v % 3 === 0 && u > 1 && u < W - 2) return u % 5 === 0 ? C.blue2 : C.slate3; return C.white; }
  function curtainFn(u, v, W, H) { return (u + (v >> 3)) % 4 < 2 ? TL.t1 : TL.t2; }

  /* ---------- 인원 자석판: 칸이 줄지어 있고 빈자리 수만큼 빨간 자석, 나머지는 파란 자석 ---------- */
  function magSpec(st) {
    var t = tierOf(st), cap = Math.max(1, st && st.cap || 30), sh = Math.max(0, Math.min(cap, st && st.short | 0));
    if (t === 0) { var cols = 8, N = Math.min(cap, 40); return { t: t, cols: cols, rows: Math.ceil(N / cols), pitch: 5, N: N, cap: cap, sh: sh, w: cols * 5 + 4, ext: 0 }; }
    if (t === 1) { var N1 = Math.min(cap, 40); return { t: t, cols: 10, rows: Math.ceil(N1 / 10), pitch: 4, N: N1, cap: cap, sh: sh, w: 44, ext: 1 }; }
    var N2 = Math.min(cap, 18); return { t: t, cols: 6, rows: Math.ceil(N2 / 6), pitch: 4, N: N2, cap: cap, sh: sh, w: 6 * 4 + 4, ext: 0 };
  }
  function magH(m) { return 4 + m.rows * m.pitch + 2 + (m.ext ? 7 : 0); }
  function magFn(m) {
    var red = {}, rs = m.sh > 0 ? Math.max(1, Math.round(m.sh * m.N / m.cap)) : 0;
    var order = []; for (var i = 0; i < m.N; i++) order.push(i);
    order.sort(function (a, b) { return hash(a * 7 + 3, m.N) - hash(b * 7 + 3, m.N); });
    for (var j = 0; j < rs; j++) red[order[j]] = 1;
    var p = m.pitch, offX = 2, offY = 2 + (m.ext ? 7 : 0);
    return function (u, v, W, H) {
      var y = H - 1 - v;
      if (u === 0 || v === 0 || u === W - 1 || v === H - 1) return TL.t0;
      if (u === 1 || v === 1 || u === W - 2 || v === H - 2) return C.slate4;
      if (y < 4) return y === 2 && u % 3 === 0 && u > 3 && u < W - 4 ? C.white : TL.t1; // 윗띠
      if (m.ext && y >= 4 && y < 11) { // 간부 줄: 큰 칸 다섯
        var cu = Math.floor((u - 3) / 8), lu = (u - 3) % 8;
        if (u >= 3 && cu < 5) { if (lu === 7 || y === 10) return C.slate4; if (lu > 1 && lu < 6 && y > 5 && y < 9) return (m.sh > 6 && cu === 4) ? C.red2 : C.blue2; return C.white; }
        return C.white;
      }
      var gu = u - offX, gv = y - 4 - (m.ext ? 7 : 0) + 0, cx = Math.floor(gu / p), cy = Math.floor(gv / p), lx = gu % p, ly = gv % p, n = cy * m.cols + cx;
      if (cx >= m.cols || cy < 0 || n >= m.N || gv < 0) return C.white;
      if (lx === 0 || ly === 0) return C.slate5;
      if (p === 5 ? (lx > 0 && lx < 4 && ly > 0 && ly < 4) : (lx > 0 && lx < 3 && ly > 0 && ly < 3)) {
        var isRed = !!red[n];
        if (lx === 1 && ly === 1) return isRed ? C.pink : C.blue3;
        return isRed ? C.red2 : C.blue1;
      }
      return C.white;
    };
  }

  /* ---------- 일터 바닥·벽 ---------- */
  function roomFloor(kind) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4, h;
      if (X < 0 || Y < 0) return C.slate4;
      h = hash(X, Y);
      if (kind === 'adm') {
        if (X >= 94 && X < 104 && Y >= 74 && Y < 88) return (X + Y) % 4 < 2 ? TL.t0 : C.night1;             // 현관 매트
        if (X > 20 && X < 100 && Y > 20 && Y < 26) return (X >> 2) % 2 ? TL.t2 : TL.t1;                         // 통로 깔개
        if (h < 0.04) return C.sand2;
        return (((X >> 3) + (Y >> 3)) & 1) ? C.sand3 : C.cream;
      }
      if (kind === 'cmd') {
        var rug = X > 22 && X < 74 && Y > 46 && Y < 84;
        if (rug) { var e = X === 23 || X === 73 || Y === 47 || Y === 83; if (e) return TL.t0; if (X === 25 || X === 71 || Y === 49 || Y === 81) return C.amb2; return ((X + Y) % 8 < 4) ? TL.t1 : TL.t2; }
        var pl = Math.floor(Y / 6), off = (pl * 23) % 44; if (Y % 6 === 0 || (X + off) % 44 === 0) return C.wood2; if (h < 0.01) return C.wood1; return pl % 3 === 1 ? C.wood3 : C.wood4;
      }
      if (kind === 'front') {
        if (Y >= YARD_FRONT + 2) { // 컨테이너 앞 자갈마당
          if (Y === YARD_FRONT + 2) return C.slate2;
          var gn = smooth(X + 40, Y, 9);
          if (h < 0.05) return C.slate3; if (h > 0.97) return C.slate5;
          return gn > 0.55 ? C.sand2 : gn < 0.25 ? C.sand1 : C.sand2;
        }
        if (Y >= YARD_FRONT) return C.slate1;
        if (X % 26 === 0 || Y === 0) return C.slate1;
        if ((X + Y) % 6 === 0) return C.slate2;
        if (h < 0.025) return C.wood2;
        if (X > 14 && X < 58 && Y > 14 && Y < 40) return (X + Y) % 8 < 4 ? TL.t1 : TL.t0; // 난로 앞 깔개
        return C.slate3;
      }
      if (kind === 'staff') {
        if (X > 3 && X < 38 && Y > 52 && Y < 80) { var e2 = X === 4 || X === 37 || Y === 53 || Y === 79; return e2 ? C.night2 : ((((X >> 2) + (Y >> 2)) & 1) ? C.night3 : C.night2); }
        if (h < 0.07) return C.slate2;
        return (((X >> 4) + (Y >> 4)) & 1) ? C.slate3 : C.slate4;
      }
      // bn 대대장실: 마룻바닥과 큰 붉은 깔개
      if (X > 18 && X < 88 && Y > 18 && Y < 76) {
        var e3 = X === 19 || X === 87 || Y === 19 || Y === 75; if (e3) return C.amb2;
        if (X === 21 || X === 85 || Y === 21 || Y === 73) return C.red0;
        return ((X + Y) % 10 < 2) ? C.red2 : C.red1;
      }
      var pk = Math.floor(X / 5); if (X % 5 === 0) return C.wood2; return (pk + (Y >> 4)) % 2 ? C.wood3 : C.wood4;
    };
  }
  function roomDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'adm') { A(54, 14, 30, 27, blindsFn(se, nt)); A(88, 34, 7, 7, clockFn); }
      else if (kind === 'cmd') { A(8, 22, 36, 20, whiteFn); A(56, 14, 30, 26, innerWinFn); A(47, 35, 7, 7, clockFn); }
      else if (kind === 'front') { A(4, 18, 17, 17, mtnWinFn(se, nt)); A(87, 18, 15, 17, mtnWinFn(se, nt)); A(24, 14, 34, 26, statusFn); }
      else if (kind === 'staff') { A(40, 12, 62, 29, cityWinFn(se, nt)); A(26, 34, 7, 7, clockFn); }
      else { A(62, 12, 40, 30, fieldWinFn(se, nt)); A(6, 18, 34, 24, statusFn); A(44, 36, 7, 7, clockFn); }
    } else {
      if (kind === 'adm') A(8, 26, 17, 11, flagFn('tae'));
      else if (kind === 'cmd') A(8, 14, 30, 27, windowFn(se, nt, TL.t1));
      else if (kind === 'front') A(10, 20, 20, 15, mtnWinFn(se, nt));
      else if (kind === 'staff') A(10, 14, 34, 24, statusFn);
      else A(46, 26, 17, 11, flagFn('tae'));
    }
    return D;
  }
  function roomWallPaint(D, side, kind) {
    return function (face, u, v) {
      var inner = (side === 'L' && face === 'right') || (side === 'R' && face === 'left');
      if (!inner) return null;
      var U = side === 'R' ? u - 4 : u, L = side === 'L';
      for (var i = D.length - 1; i >= 0; i--) { var d = D[i]; if (U >= d.u && U < d.u + d.w && v >= d.v && v < d.v + d.h) { var c = d.fn(U - d.u, v - d.v, d.w, d.h); if (c) return c; } }
      if (kind === 'adm') {
        if (v < 3) return C.slate2;
        if (v < 12) return v === 11 ? C.sand3 : (L ? TL.t1 : TL.t2);
        return L ? C.sand3 : C.cream;
      }
      if (kind === 'cmd') {
        if (v < 3) return C.wood1;
        if (v < 14) return v === 13 ? C.wood4 : (U % 10 === 0 ? C.wood1 : (L ? C.wood2 : C.wood3));
        if (v > WH - 3) return C.wood2;
        return L ? C.sand3 : C.cream;
      }
      if (kind === 'front') {
        if (v < 3) return C.slate1;
        if (v > WH - 4) return TL.t0;
        if (hash(U >> 2, v >> 2) < 0.05) return C.wood2;
        if (v % 12 === 0) return C.slate2;
        return (U % 4 < 2) ? (L ? TL.t1 : TL.t2) : (L ? TL.t0 : TL.t1);
      }
      if (kind === 'staff') {
        if (v < 3) return C.slate2;
        if (v < 9) return v === 8 ? C.white : (L ? C.slate4 : C.slate5);
        if (v === 10 || v === 11) return TL.t1;
        return L ? C.slate6 : C.white;
      }
      if (v < 3) return C.wood0;
      if (v < 18) return v === 17 ? C.wood4 : (U % 12 === 0 ? C.wood0 : (L ? C.wood2 : C.wood3));
      if (v === 18) return C.amb2;
      if (v > WH - 4) return C.wood2;
      return L ? C.sand3 : C.cream;
    };
  }
  function roomShell(kind, st) {
    var P = new ISO.Painter(440);
    P.box(-4, -4, GZ, RW + 8, RD + 8, -GZ, FLOORB, { paint: roomFloor(kind), noHL: true });
    var WR = kind === 'front' ? { hl: C.white, top: C.slate4, left: TL.t2, right: TL.t1, line: C.night0 } : kind === 'bn' || kind === 'cmd' ? { hl: C.white, top: C.cream, left: C.wood3, right: C.wood2, line: C.wood0 } : { hl: C.white, top: C.slate5, left: C.sand3, right: C.sand2, line: C.wood0 };
    P.box(-4, -4, 0, RW + 8, 4, WH, WR, { paint: roomWallPaint(roomDecals('R', kind, st), 'R', kind) });
    P.box(-4, 0, 0, 4, RD + 4, WH, WR, { paint: roomWallPaint(roomDecals('L', kind, st), 'L', kind) });
    return P.sprite();
  }

  /* ---------- 숙소 바닥·벽 ---------- */
  function homeFloor(kind) {
    return function (f, u, v) {
      if (f !== 'top') { if (v === 5) return C.slate4; if (u % 16 === 0) return f === 'left' ? C.slate2 : C.slate1; return null; }
      var X = u - 4, Y = v - 4;
      if (X < 0 || Y < 0) return C.slate4;
      if (X >= 72 && Y >= 46 && Y < 70) return (((X >> 2) + (Y >> 2)) & 1) ? C.slate5 : C.slate6;
      if (X === 71 && Y >= 46 && Y < 70) return C.slate3;
      if (kind === 'apt') {
        if (X > 22 && X < 70 && Y > 24 && Y < 60) { if (X === 23 || X === 69 || Y === 25 || Y === 59) return C.red1; return ((X + Y) % 6 < 3) ? C.pink : C.cream; }
        var pk = Math.floor(Y / 4); if (Y % 4 === 0 || (X + pk * 13) % 24 === 0) return C.wood2; return pk % 2 ? C.wood3 : C.wood4;
      }
      if (X > 26 && X < 62 && Y > 34 && Y < 60 && kind !== 'apt') { if (X === 27 || X === 61 || Y === 35 || Y === 59) return TL.t0; return ((X >> 2) + (Y >> 2)) % 2 ? TL.t1 : TL.t2; }
      if (X % 10 === 0) return C.sand2;
      if (hash(X, Y) < 0.012) return C.sand1;
      return ((X / 10 | 0) % 2) ? C.sand3 : C.cream;
    };
  }
  function homeDecals(side, kind, st) {
    var D = [], se = seasonName(), nt = !!DEF._night, A = function (u, v, w, h, fn) { D.push({ u: u, v: v, w: w, h: h, fn: fn }); };
    if (side === 'R') {
      if (kind === 'apt') { A(3, 14, 28, 20, windowFn(se, nt, C.pink)); A(76, 33, 7, 7, clockFn); }
      else { A(3, 16, 21, 18, windowFn(se, nt, TL.t1)); A(76, 33, 7, 7, clockFn); A(34, 20, 12, 15, schedFn); }
    } else A(67, 20, 5, 9, function (u, v, W, H) { if (v === H - 1 && u === 2) return C.slate2; if (v > H - 4 && (u === 1 || u === 3)) return C.slate2; if (v < H - 3) return v === 2 ? C.amb2 : TL.t1; return null; });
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
      if (kind === 'apt') { if ((U + (v >> 2)) % 6 === 0 && v % 4 === 1) return side === 'L' ? C.pink : C.sand2; return side === 'L' ? C.cream : C.white; }
      if (v < 12) return v === 11 ? TL.t2 : (side === 'L' ? TL.t0 : TL.t1);
      return side === 'L' ? C.sand3 : C.cream;
    };
  }
  function homeShell(kind, st) {
    var P = new ISO.Painter(420), WR = { hl: C.white, top: C.cream, left: C.sand3, right: C.sand2, line: C.wood0 };
    P.box(-4, -4, GZ, HW + 8, HD + 8, -GZ, FLOORB, { paint: homeFloor(kind), noHL: true });
    P.box(-4, -4, 0, HW + 8, 4, HWH, WR, { paint: homeWallPaint(homeDecals('R', kind, st), 'R', kind) });
    P.box(-4, 0, 0, 4, HD + 4, HWH, WR, { paint: homeWallPaint(homeDecals('L', kind, st), 'L', kind) });
    return P.sprite();
  }

  /* =====================================================================
     방 안 물건: 서류함·관물대·철모 선반·소파·난로·간이침대·책상 위 작은 것·숙소 물건
     ===================================================================== */
  var CABR = { hl: C.slate5, top: C.slate4, left: TL.t2, right: TL.t1, line: C.night0 };
  var DARKW = { hl: C.wood3, top: C.wood2, left: C.wood1, right: C.wood0, line: C.night0 };
  var LEATH = { hl: C.wood3, top: C.wood2, left: C.wood1, right: C.wood0, line: C.night0 };
  function fileCab(len, h) { // 서류함: 올리브색 철제, 서랍 셋
    var P = new ISO.Painter(PS(len, 8, h + 10)), n = 14;
    P.box(0, 0, 0, len, 8, h, CABR, { paint: function (f, u, v) {
      if (f === 'top') return u % 14 === 0 ? TL.t0 : null;
      if (f === 'left') {
        if (u % n === 0 || v === 0) return TL.t0;
        var row = Math.floor(v / (h / 3));
        if (v % Math.floor(h / 3) === 0) return TL.t0;
        if (u % n > 4 && u % n < 9 && v % Math.floor(h / 3) === Math.floor(h / 6)) return C.slate5;
      }
      return null;
    } });
    return P.sprite();
  }
  function milLocker(len) { // 관물대: 키 큰 올리브색 사물함, 문마다 통풍 칸과 손잡이
    var P = new ISO.Painter(PS(len, 8, 46)), n = 10;
    P.box(0, 0, 0, len, 8, 36, CABR, { paint: function (f, u, v) {
      if (f === 'top') return u % n === 0 ? TL.t0 : null;
      if (f === 'left') {
        if (u % n === 0 || v === 0 || v === 35) return TL.t0;
        if (u % n > 2 && u % n < 8 && v > 26 && v < 33 && v % 2 === 0) return TL.t0;
        if (u % n === 7 && v > 14 && v < 20) return C.amb2;
        if (v > 5 && v < 7) return TL.t0;
      }
      return null;
    } });
    return P.sprite();
  }
  function helmetSprite(P, x, y, z) { // 철모 하나: 둥근 올리브 갓과 테두리
    P.box(x, y, z, 6, 6, 1, R.dark);
    P.box(x + 1, y + 1, z + 1, 4, 4, 3, TEAL, { paint: function (f, u, v) { return f === 'top' ? TL.t2 : (u + v) % 3 === 0 ? TL.t0 : null; } });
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
    var P = new ISO.Painter(110), mil = kind !== 'apt';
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

  /* ---------- 산 물건(DECO): 일터 책상·일터 바닥·숙소 ---------- */
  var DECO = {};
  ['plant', 'mug', 'kettle', 'lamp', 'fan', 'chair'].forEach(function (k) { DECO[k] = { slot: 'desk' }; });
  ['heater', 'coffee'].forEach(function (k) { DECO[k] = { slot: 'work' }; });
  ['boots', 'bike', 'mat', 'frame', 'shelf'].forEach(function (k) { DECO[k] = { slot: 'home' }; });

  /* ---------- 방마다 자리·통로(RT)·책상 ---------- */
  var LY = {
    adm: { d: { ax: 60, ay: 30, L: 26, tone: 3 }, rows: [22, 55, 82], cc: 55, board: [26, 16], talk: [30, 76], store: [13, 30], duty: [97, 13] },
    cmd: { d: { ax: 46, ay: 28, L: 34, tone: 2 }, rows: [20, 55, 82], cc: 16, board: [10, 62], talk: [36, 76], store: [20, 14], duty: [97, 63] },
    front: { d: { ax: 24, ay: 14, L: 26, tone: 3 }, rows: [47, 82], cc: 56, board: [82, 26], talk: [60, 44], store: [80, 14], duty: [103, 29] },
    staff: { d: { ax: 60, ay: 30, L: 26, tone: 1 }, rows: [22, 55, 82], cc: 55, board: [10, 62], talk: [72, 78], store: [95, 14], duty: [101, 49] },
    bn: { d: { ax: 36, ay: 24, L: 40, tone: 2 }, rows: [18, 50, 82], cc: 30, board: [10, 24], talk: [30, 74], store: [14, 44], duty: [99, 63] }
  };
  function seatOf(d) { return { X: d.ax + 12, Y: d.ay + 17, Z: 5, pose: 'sit', flip: true }; }
  var WP = { hin: { X: 80, Y: HY + 58 }, hout: { X: 100, Y: HY + 58 }, cin: { X: 98, Y: RD - 6 }, cout: { X: 98, Y: WALK_A } };
  var HOME_SEAT = { X: 38, Y: HY + 17, Z: 5, pose: 'sit', flip: true };
  var SP = {
    desk: Object.assign({}, seatOf(LY.adm.d)),
    board_spot: { X: 26, Y: 16, pose: 'back0', flip: true },
    talk_spot: { X: 30, Y: 76, pose: 'front0', flip: false },
    field_spot: { X: 166, Y: 44, pose: 'front0', flip: true },
    field_spot2: { X: 132, Y: 74, pose: 'front0', flip: false },
    store_spot: { X: 13, Y: 30, pose: 'back0', flip: false },
    duty_spot: { X: 97, Y: 13, Z: 4, pose: 'sit', flip: false },
    gate_spot: { X: GATEX + 8, Y: WALK_A, pose: 'front0', flip: true },
    home_phone: { X: 12, Y: HY + 24, Z: 7, pose: 'sitf', flip: false },
    home_door: { X: 80, Y: HY + 58, pose: 'front0', flip: false },
    road: { X: GATEX + 40, Y: WALK_A, pose: 'front0', flip: true },
    work_door: { X: 98, Y: RD - 6, pose: 'back0', flip: false },
    event_a: { X: 56, Y: 20, pose: 'front0', flip: false },
    event_b: { X: 40, Y: 20, pose: 'front0', flip: true },
    door: { X: 98, Y: RD - 6, pose: 'back0', flip: false }
  };
  function layout() { return LY[DEF._rk] || LY.adm; }
  function setSpots(st) {
    var rk = roomKind(st), L = LY[rk];
    DEF._rk = rk;
    var s = seatOf(L.d); Object.assign(SP.desk, s);
    SP.board_spot.X = L.board[0]; SP.board_spot.Y = L.board[1];
    SP.talk_spot.X = L.talk[0]; SP.talk_spot.Y = L.talk[1];
    SP.store_spot.X = L.store[0]; SP.store_spot.Y = L.store[1];
    Object.assign(SP.duty_spot, { X: L.duty[0], Y: L.duty[1] });
    SP.event_a.X = rk === 'cmd' || rk === 'bn' ? 30 : 56; SP.event_a.Y = rk === 'front' ? 40 : 20;
    SP.event_b.X = SP.event_a.X - 14; SP.event_b.Y = SP.event_a.Y;
    if (rk === 'front') { SP.event_a.Y = 38; SP.event_b.Y = 38; }
  }
  function seatsOf(rk) {
    if (rk === 'adm') return { others: [], mate: [36, 47, true], senior: [72, 75, true] };
    if (rk === 'cmd') return { others: [], mate: null, senior: null };
    if (rk === 'front') return { others: [[103, 29, false]], mate: null, senior: null };
    if (rk === 'staff') return { others: [[36, 75, true]], mate: [36, 47, true], senior: [72, 75, true] };
    return { others: [], mate: null, senior: null };
  }

  /* ---------- 물건 목록 ---------- */
  function seatAt(A, K, id, sx, sy, col) { // 사람이 −X 쪽을 보고 앉는 칸막이 책상용 의자
    A('st' + id, once('seat' + col.top, function () { return seatSpr(col, false); }), sx - 3, sy - 4, 0, K(sx - 3, sy - 4, 7), { quiet: true });
    A('sb' + id, once('back' + col.top, function () { return seatSpr(col, true); }), sx + 4, sy - 4, 0, K(sx + 4, sy - 4, 12), { quiet: true });
  }
  function atDesk(host) { var h = host && host.hero; return !!(h && !h.target && Math.abs(h.X - SP.desk.X) < 2 && Math.abs(h.Y - SP.desk.Y) < 2); }
  function pk(st, id) { return st.fresh !== id; } // 막 산 물건만 나타나는 효과를 받는다
  /* 책상 한 벌: 책상, 의자, 모니터, 키보드. 반환 Q(id, dx, dy, spr, extra) 는 책상 위 작은 물건 */
  function deskSet(st, A, K, id, d, mon, scr, chairKind) {
    var ax = d.ax, ay = d.ay, L = d.L, top = 14, kb = K(ax, ay, 18);
    A('d' + id, once('ddesk' + L + d.tone, function () { return devDesk(L, false, d.tone); }), ax, ay, 0, kb, { quiet: true });
    A('dc' + id, once('chairA' + chairKind, function () { return chairSpr2(chairKind, false); }), ax + 8, ay + 13, 0, K(ax + 8, ay + 13, 7), { quiet: true });
    A('dcB' + id, once('chairB' + chairKind, function () { return chairSpr2(chairKind, true); }), ax + 8, ay + 20, 0, K(ax + 8, ay + 20, 6), { quiet: true });
    var Q = function (qid, dx, dy, z, spr, extra) { return A(qid, spr, ax + dx, ay + dy, z === null ? top : z, kb + 0.1 + (dx + dy) * 0.01, extra); };
    if (mon) Q('m' + id, 4, 0, top, null, { quiet: true, sprite: function (now, host) { var m = scr(now, host); return once('mon' + id + m, function () { return monSpr(9, 7, scrFor(m, 0)); }); } });
    Q('k' + id, 5, 7, top, once('kb0', function () { return kbSpr(false, 0); }), { quiet: true });
    return Q;
  }
  function heroDesk(st, A, K, rk) {
    var L = LY[rk], d = L.d, top = 14;
    var ck = hasDeco(st, 'chair') ? 'ergo' : (rk === 'adm' || rk === 'front' ? 1 : 0);
    var Q = deskSet(st, A, K, 'H', d, true, function (now, host) { return atDesk(host) ? (Math.floor(now / 2400) % 3 ? 'doc' : 'sheet') : 'off'; }, ck);
    if (hasDeco(st, 'chair')) { /* 허리 받치는 의자: 같은 자리에 ergo 의자가 이미 놓였다 */ }
    if (rk === 'adm' || rk === 'front') Q('radioH', d.L - 12, 8, top, once('radio2', function () { return radioCharger(2); }), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
    if (rk === 'cmd' || rk === 'bn') {
      Q('phoneH', 24, 3, top, once('clip3', function () { return clipStack(rk === 'bn' ? 3 : 2); }), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      Q('m2H', 14, 0, top, null, { quiet: true, sprite: function (now, host) { var m = atDesk(host) ? 'sheet' : 'off'; return once('mon2H' + m, function () { return monSpr(9, 7, scrFor(m, 0)); }); } });
    }
    if (rk === 'bn') Q('clipBn', L.d.L - 12, 8, top, once('clip4', function () { return clipStack(4); }), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
    if (on(st, 'arrive')) Q('plate', 2, 8, top, once('plate', namePlate), { tap: CRITTERS.poke('page', 'star') });
    if (on(st, 'plan')) Q('binder', 17, 1, top, once('binder3', function () { return binderSpr(3); }), { tap: CRITTERS.poke('page', 'doc') });
    if (on(st, 'postcard')) Q('postc', 11, 8, top, once('postc', postcardSpr), { tap: CRITTERS.poke('page', 'heart') });
    if (on(st, 'trophy')) Q('trophyD', d.L - 4, 1, top, once('trophy', trophySpr), { tap: CRITTERS.poke('bell', 'star') });
    if (hasDeco(st, 'plant')) { var ps = Math.min(2, Math.floor((st.stage || 0) / 3)); Q('d_plant', 0, 6, top, once('plant' + ps, function () { return plantSpr(ps); }), { quiet: pk(st, 'plant'), tap: CRITTERS.poke('pop', 'leaf') }); }
    if (hasDeco(st, 'mug')) Q('d_mug', d.L - 3, 9, top, null, { quiet: pk(st, 'mug'), tap: CRITTERS.poke('soft', 'heart'), sprite: function (now) { var f = Math.floor(now / 400) % 2; return once('mugB' + f, function () { return mugBigSpr(f); }); } });
    if (hasDeco(st, 'kettle')) Q('d_kettle', d.L - 9, 9, top, once('kettle', kettleSpr), { quiet: pk(st, 'kettle'), tap: CRITTERS.poke('soft', 'heart') });
    if (hasDeco(st, 'lamp')) Q('d_lamp', 2, 1, top, null, { quiet: pk(st, 'lamp'), tap: CRITTERS.poke('tap', 'idea'), sprite: function () { return once('lampS', deskLampSpr); } });
    if (hasDeco(st, 'fan')) Q('d_fan', d.L - 3, 1, top, null, { quiet: pk(st, 'fan'), tap: CRITTERS.poke('pop', 'sweat'), sprite: function (now) { var f = Math.floor(now / 90) % 4; return once('fan' + f, function () { return fanSpr(f); }); } });
  }
  /* 당직 책상: 앉는 쪽이 +X(칸막이 책상) */
  function dutyDesk(st, A, K, rk) {
    var L = LY[rk], sx = L.duty[0], sy = L.duty[1], dx = sx - 13, dy = sy - 7, kb = K(dx, dy, 18), top = 13;
    A('dutyD', once('od0', function () { return officeDesk(false, scrSheet, TEAL); }), dx, dy, 0, kb, { quiet: !on(st, 'duty') });
    seatAt(A, K, 'u', sx, sy, R.dark);
    var Q = function (id, x, y, spr, extra) { return A(id, spr, dx + x, dy + y, top, kb + 0.1 + (x + y) * 0.01, extra); };
    Q('radioD', 6, 9, once('radio2', function () { return radioCharger(2); }), { tap: CRITTERS.poke('tap', 'dots') });
    Q('lampD', 6, 2, null, { sprite: function () { return once('lampS', deskLampSpr); } });
    Q('phoneD', 5, 5, once('clip2', function () { return clipStack(1); }), { tap: CRITTERS.poke('page', 'doc') });
  }
  function bigRoom(rk, st, A, K) {
    var d, i;
    if (rk === 'adm') {
      A('cabs', once('cabs30', function () { return fileCab(30, 14); }), 54, 0, 0, K(54, 0, 14), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('cabs2', once('cabs20', function () { return fileCab(18, 14); }), 24, 0, 0, K(24, 0, 14), { quiet: true });
      A('water', once('water', waterSpr), 4, 4, 0, K(4, 4, 8), { quiet: true, shadow: [4, 2], tap: CRITTERS.poke('soft', 'sweat') });
      // 동기 책상(2년차부터 사람이 앉는다), 부소대장 책상
      var Qm = deskSet(st, A, K, 'M', { ax: 24, ay: 30, L: 26, tone: 3 }, true, function () { return 'sheet'; }, 1);
      Qm('binderM', 15, 1, 14, once('binder2', function () { return binderSpr(2); }), { quiet: true });
      var Qs = deskSet(st, A, K, 'S', { ax: 60, ay: 58, L: 26, tone: 3 }, true, function () { return 'doc'; }, 1);
      if (on(st, 'meet')) { Qs('mugS', 18, 8, 14, null, { sprite: function (now) { var f = Math.floor(now / 400) % 2; return once('mugB' + f, function () { return mugBigSpr(f); }); }, tap: CRITTERS.poke('soft', 'heart') }); Qs('papS', 12, 2, 14, once('clip2', function () { return clipStack(2); }), { tap: CRITTERS.poke('page', 'doc') }); }
      return;
    }
    if (rk === 'cmd') {
      A('shelfCab', once('cabs28', function () { return fileCab(28, 10); }), 6, 0, 0, K(6, 0, 10), { quiet: true });
      A('flagC', once('flagCo', function () { return flagStand('co', true); }), 90, 4, 0, K(90, 4, 8), { quiet: true, tap: CRITTERS.poke('bell', 'star') });
      A('cabsL', once('cabsY', function () { var P = new ISO.Painter(110); P.box(0, 0, 0, 8, 34, 14, CABR, { paint: function (f, u, v) { if (f === 'right') { if (u % 11 === 0 || v === 0) return TL.t0; if (v % 5 === 0) return TL.t0; } return null; } }); return P.sprite(); }), 0, 6, 0, K(0, 6, 14), { quiet: true });
      A('rpot', once('pot1', function () { return potSpr(true); }), 94, 36, 0, K(94, 36, 6), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
      return;
    }
    if (rk === 'front') {
      A('stove', null, 6, 4, 0, K(6, 4, 14), { quiet: true, shadow: [6, 2], tap: CRITTERS.poke('soft', 'sweat'), sprite: function (now) { var f = Math.floor(now / 350) % 2; return once('stove' + f, function () { return stoveSpr(f); }); } });
      A('cot', once('cot', cotSpr), 2, 16, 0, K(2, 16, 6), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
      A('cratesF', once('boxes2', function () { return boxesSpr(2); }), 90, 36, 0, K(90, 36, 12), { quiet: true });
      return;
    }
    if (rk === 'staff') {
      A('copier', once('copier', copierSpr), 4, 0, 0, K(4, 0, 14), { quiet: true, tap: CRITTERS.poke('page', 'doc') });
      A('cabs', once('cabs26', function () { return fileCab(26, 14); }), 26, 0, 0, K(26, 0, 14), { quiet: true });
      A('water', once('water', waterSpr), 92, 4, 0, K(92, 4, 8), { quiet: true, shadow: [4, 2] });
      A('rpot', once('pot1', function () { return potSpr(true); }), 96, 76, 0, K(96, 76, 6), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
      var Qa = deskSet(st, A, K, 'M', { ax: 24, ay: 30, L: 26, tone: 1 }, true, function () { return 'sheet'; }, 0);
      var Qb = deskSet(st, A, K, 'S', { ax: 24, ay: 58, L: 26, tone: 1 }, true, function () { return 'doc'; }, 0);
      Qa('binderM', 15, 1, 14, once('binder2', function () { return binderSpr(2); }), { quiet: true });
      Qb('mugM', 18, 8, 14, once('mugBig0', function () { return mugBigSpr(0); }), { quiet: true });
      A('meet', once('meet', meetTable), 60, 60, 0, K(60, 60, 16), { quiet: true });
      [[57, 62], [57, 68], [86, 62], [86, 68], [66, 74], [76, 74]].forEach(function (p, i) { A('stool' + i, once('stool' + (i % 3), function () { return stoolSpr([TEAL, R.dark, R.blue][i % 3]); }), p[0], p[1], 0, K(p[0], p[1], 3), { quiet: true }); });
      // 칸막이: 책상마다 둘러싼 천 칸막이
      [[60, 30], [24, 30], [24, 58]].forEach(function (p, i) { A('part' + i, once('cubicle', cubicleSpr), p[0] - 3, p[1] - 3, 0, K(p[0], p[1], 0.2), { quiet: true }); });
      return;
    }
    // bn
    A('flagB', once('flagBn', function () { return flagStand('bn', true); }), 6, 4, 0, K(6, 4, 8), { quiet: true, tap: CRITTERS.poke('bell', 'star') });
    A('flagN', once('flagTae', function () { return flagStand('tae', true); }), 22, 4, 0, K(22, 4, 8), { quiet: true, tap: CRITTERS.poke('bell', 'star') });
    A('sofa', once('sofa28', function () { return sofaSpr(28); }), 4, 52, 0, K(4, 52, 12), { quiet: true });
    A('lowT', once('lowT', function () { return lowTableSpr(10, 16); }), 22, 56, 0, K(22, 56, 6), { quiet: true });
    A('armC1', once('arm_e_' + TL.t1, function () { return chairO('e', TEAL); }), 34, 50, 0, K(34, 50, 10), { quiet: true });
    A('armC2', once('arm_e2_' + TL.t1, function () { return chairO('e', TEAL); }), 34, 68, 0, K(34, 68, 10), { quiet: true });
    A('rpot', once('pot1', function () { return potSpr(true); }), 96, 8, 0, K(96, 8, 6), { quiet: true, shadow: [5, 2], tap: CRITTERS.poke('pop', 'leaf') });
    A('cabB', once('cabs24', function () { return fileCab(24, 12); }), 52, 0, 0, K(52, 0, 12), { quiet: true });
  }
  function cubicleSpr() {
    var P = new ISO.Painter(110);
    P.box(-1, 0, 0, 2, 22, 17, FABRIC, { paint: function (f, u, v) { return f === 'right' && v === 14 ? C.slate3 : null; } });
    P.box(1, 0, 0, 30, 2, 17, FABRIC, { paint: function (f, u, v) { if (f === 'left' && v > 9 && v < 13 && u > 2 && u < 8) return [C.amb3, C.pink, C.white][u % 3]; return f === 'left' && v === 14 ? C.slate3 : null; } });
    return P.sprite();
  }
  /* 면담 탁자와 의자 둘(talk 단계부터) */
  function talkSet(rk, st, A, K) {
    if (!on(st, 'talk')) return;
    var Q = function (id, spr, x, y, add) { return A(id, spr, x, y, 0, K(x, y, add)); };
    var col = rk === 'bn' || rk === 'cmd' ? R.wood : R.dark;
    if (rk === 'adm') { Q('tbl', once('tbl12', function () { return lowTableSpr(12, 10); }), 28, 60, 6); Q('tc1', once('chO_w' + col.top, function () { return chairO('w', col); }), 18, 60, 10); Q('tc2', once('chO_e' + col.top, function () { return chairO('e', col); }), 42, 60, 10); }
    else if (rk === 'cmd') { Q('tbl', once('tbl12', function () { return lowTableSpr(12, 10); }), 30, 62, 6); Q('tc1', once('chO_w' + col.top, function () { return chairO('w', col); }), 20, 62, 10); Q('tc2', once('chO_e' + col.top, function () { return chairO('e', col); }), 44, 62, 10); }
    else if (rk === 'front') { Q('tbl', once('tbl12', function () { return lowTableSpr(12, 10); }), 58, 32, 6); Q('tc1', once('chO_w' + col.top, function () { return chairO('w', col); }), 48, 32, 10); Q('tc2', once('chO_e' + col.top, function () { return chairO('e', col); }), 72, 32, 10); }
    // 참모·대대장실은 회의 탁자·소파가 이미 있다
  }
  /* 점검(check) 단계: 철모 선반과 점검표 */
  function checkShelf(rk, st, A, K) {
    if (!on(st, 'check')) return;
    if (rk === 'adm') A('hshelf', once('hsY34', function () { return helmetShelf(30, 'y'); }), 0, 16, 0, K(0, 16, 24), { tap: CRITTERS.poke('pop', 'dots') });
    else if (rk === 'cmd') A('hshelf', once('hsX28', function () { return helmetShelf(26, 'x'); }), 6, 0, 0, K(6, 0, 24), { tap: CRITTERS.poke('pop', 'dots') });
    else if (rk === 'front') A('hshelf', once('hsX16', function () { return helmetShelf(18, 'x'); }), 82, 0, 0, K(82, 0, 24), { tap: CRITTERS.poke('pop', 'dots') });
    else if (rk === 'staff') A('hshelf', once('hsX14', function () { return helmetShelf(16, 'x'); }), 86, 0, 0, K(86, 0, 24), { tap: CRITTERS.poke('pop', 'dots') });
    else A('hshelf', once('hsY30', function () { return helmetShelf(26, 'y'); }), 0, 38, 0, K(0, 38, 24), { tap: CRITTERS.poke('pop', 'dots') });
  }
  /* 책장(books), 난로(heater), 커피 메이커(coffee) */
  function workExtras(rk, st, A, K) {
    var bpos = { adm: [90, 0, 0], cmd: [34, 0, 0], front: [0, 0, 0], staff: [0, 0, 0], bn: [0, 0, 0] };
    if (on(st, 'books')) {
      if (rk === 'adm') A('books', once('bkc24', function () { return bookCase(22, 30); }), 82, 0, 0, K(82, 0, 30), { tap: CRITTERS.poke('page', 'book') });
      else if (rk === 'cmd') A('books', once('bkc24', function () { return bookCase(22, 30); }), 70, 0, 0, K(70, 0, 30), { tap: CRITTERS.poke('page', 'book') });
      else if (rk === 'front') A('books', once('bkc24', function () { return bookCase(22, 30); }), 4, 36, 0, K(4, 36, 30), { tap: CRITTERS.poke('page', 'book') });
      else if (rk === 'staff') A('books', once('bkc24', function () { return bookCase(22, 30); }), 4, 0, 0, K(4, 0, 30), { tap: CRITTERS.poke('page', 'book') });
      else A('books', once('bkc36', function () { return bookCase(34, 34); }), 60, 0, 0, K(60, 0, 34), { tap: CRITTERS.poke('page', 'book') });
    }
    var hx = rk === 'front' ? 18 : rk === 'adm' ? 90 : 90, hy = rk === 'front' ? 8 : rk === 'adm' ? 40 : 44;
    if (hasDeco(st, 'heater')) A('d_heater', null, hx, hy, 0, K(hx, hy, 10), { quiet: pk(st, 'heater'), shadow: [5, 2], tap: CRITTERS.poke('soft', 'sweat'), sprite: function (now) { var f = Math.floor(now / 380) % 2; return once('heat' + f, function () { return heaterSpr(f); }); } });
    if (hasDeco(st, 'coffee')) { var cx = rk === 'adm' ? 4 : rk === 'cmd' ? 40 : rk === 'front' ? 76 : rk === 'staff' ? 70 : 90, cy = rk === 'adm' ? 74 : rk === 'cmd' ? 74 : 4; A('d_coffee', once('coffee', coffeeSpr), cx, cy, 0, K(cx, cy, 12), { quiet: pk(st, 'coffee'), shadow: [8, 2], tap: CRITTERS.poke('soft', 'heart') }); }
  }

  /* 벽에 거는 것(상태에 따라) */
  function magBoardPlace(rk, m) {
    if (rk === 'adm') return { side: 'R', u: 6, v: 16 };
    if (rk === 'cmd') return { side: 'L', u: 40, v: 14 };
    if (rk === 'front') return { side: 'R', u: 59, v: 18 };
    if (rk === 'staff') return { side: 'L', u: 48, v: 16 };
    return { side: 'L', u: 10, v: 16 };
  }
  var RISKPOS = { adm: { side: 'R', u: 96, v: 22 }, cmd: { side: 'R', u: 88, v: 4 }, front: { side: 'R', u: 22, v: 2 }, staff: { side: 'R', u: 34, v: 36 }, bn: { side: 'R', u: 50, v: 36 } };
  function wallSet(st, o, rk) {
    var WI = function (id, side, u, v, w, h, fn, home, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + (home ? HY : 0), Z: it.Z, key: (home ? 10000 : 0) - 990 + u * 0.01, quiet: !st.fresh });
    };
    if (on(st, 'roster')) { var m = magSpec(st), pl = magBoardPlace(rk, m); WI('board', pl.side, pl.u, pl.v, m.w, magH(m), magFn(m), false, [m.t, m.cap, m.sh].join('_')); }
    if (on(st, 'check')) WI('checkW', 'L', rk === 'cmd' || rk === 'front' ? 56 : rk === 'adm' ? 38 : 44, rk === 'front' ? 22 : 22, 14, 17, checkFn, false, rk);
    if (on(st, 'cert')) { var cp = { adm: ['R', 46, 28], cmd: ['L', 6, 8], front: ['R', 62, 6], staff: ['R', 12, 36], bn: ['L', 42, 30] }[rk]; var cwi = cp; WI('certW', cwi[0], cwi[1], cwi[2], 11, 9, framedAt(certFn), false, rk); }
    var rp = RISKPOS[rk]; WI('risk', rp.side, rp.u, rp.v, 9, 7, riskFn(st.riskBand | 0), false, (st.riskBand | 0) + rk);
  }
  /* 숙소 벽 */
  function homeWall(st, o, kind, k) {
    var WI = function (id, side, u, v, w, h, fn, ck) {
      var it = once('wi' + id + (ck === undefined ? '' : ck), function () { return ISO.wallItem(id, side, u, v, w, h, fn); });
      o.push({ id: id, spr: it.spr, X: it.X, Y: it.Y + HY, Z: it.Z, key: 10000 - 990 + u * 0.01, quiet: !st.fresh });
    };
    if (hasDeco(st, 'frame') || kind === 'apt') WI('famW', 'R', 56, 22, 12, 10, framedAt(familyFn), 'f');
    if (kind === 'apt' && k >= 1) WI('kidW', 'L', 20, 16, 9, 8, framedAt(crayonFn), 'c');
    if (kind === 'apt' && k >= 2) WI('htW', 'L', 36, 12, 6, 20, heightFn, 'h');
  }
  function homeStuff(st, A, K, kind, k) {
    var hy = HY;
    A('bed', once('bed' + (kind === 'apt' ? 'a' : 'm'), function () { return bedSpr2(kind); }), 0, hy + 2, 0, K(0, hy + 2, 28), { quiet: true, tap: CRITTERS.poke('soft', 'sleepy') });
    if (kind === 'apt') {
      A('fridge', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
      A('din', once('din', dinTable), 34, hy + 30, 0, K(34, hy + 30, 13), { quiet: true });
      [[30, 28], [30, 42], [48, 28], [48, 42]].forEach(function (p, i) { A('dch' + i, once('dch' + (i < 2 ? 0 : 1), function () { return dinChair(i % 2 === 0); }), p[0], hy + p[1], 0, K(p[0], hy + p[1], 5), { quiet: true }); });
      A('cab', once('cabs30', function () { return fileCab(30, 12); }), 40, hy, 0, K(40, hy, 12), { quiet: true });
      if (k >= 1) { A('bag1', once('bpk_r', function () { return backpackSpr2(R.red); }), 72, hy + 52, 0, K(72, hy + 52, 6), { tap: CRITTERS.poke('pop', 'star') }); A('blocks', once('blocks', blocksSpr), 52, hy + 56, 0, K(52, hy + 56, 3), { tap: CRITTERS.poke('pop', 'laugh') }); A('bear', null, 20, hy + 50, 0, K(20, hy + 50, 3), { sprite: function () { return once('bear', bearSpr); }, tap: CRITTERS.poke('pop', 'heart') }); }
      if (k >= 2) { A('bag2', once('bpk_b', function () { return backpackSpr2(R.blue); }), 78, hy + 56, 0, K(78, hy + 56, 6), { tap: CRITTERS.poke('pop', 'star') }); A('tcar', once('tcar', toyCarSpr), 62, hy + 60, 0, K(62, hy + 60, 2), { tap: CRITTERS.poke('honk', 'laugh') }); }
    } else {
      A('mloc', once('mloc20', function () { return milLocker(20); }), 44, hy, 0, K(44, hy, 36), { quiet: true, tap: CRITTERS.poke('tap', 'dots') });
      A('fridge', once('fridge', fridgeSpr), 74, hy, 0, K(74, hy, 13), { quiet: true });
      A('hdesk', once('ddesk260', function () { return devDesk(24, false, 3); }), 14 + 12, hy + 0, 0, K(26, hy, 18), { quiet: true });
      A('hlap', null, 26 + 3, hy + 1, 14, K(26, hy, 18.2), { quiet: true, sprite: function () { return once('hlapm', function () { return monSpr(9, 7, scrOff); }); } });
      A('hlamp', null, 26 + 16, hy + 2, 14, K(26, hy, 18.3), { quiet: true, sprite: function () { return once('lampS', deskLampSpr); } });
      A('hchair', once('chairA1', function () { return chairSpr2(1, false); }), 34, hy + 13, 0, K(34, hy + 13, 7), { quiet: true });
      A('hchairB', once('chairB1', function () { return chairSpr2(1, true); }), 34, hy + 20, 0, K(34, hy + 20, 6), { quiet: true });
      A('iron', once('iron', ironBoard), 58, hy + 26, 0, K(58, hy + 26, 11), { quiet: true, tap: CRITTERS.poke('soft', 'sweat') });
      A('boots', once('boots0', function () { return bootsSpr(false); }), 74, hy + 52, 0, K(74, hy + 52, 5), { quiet: !hasDeco(st, 'boots') ? true : pk(st, 'boots'), tap: CRITTERS.poke('tap', 'dots') });
      if (kind === 'split') {
        A('suit', once('suit2', suitcaseSpr2), 70, hy + 40, 0, K(70, hy + 40, 14), { tap: CRITTERS.poke('pop', 'star') });
        A('ticket', once('ticket', ticketSpr), 26 + 9, hy + 6, 14, K(26, hy, 18.4), { tap: CRITTERS.poke('page', 'mail') });
      }
    }
    if (hasDeco(st, 'boots')) A('d_boots', once('boots1', function () { return bootsSpr(true); }), 62, hy + 56, 0, K(62, hy + 56, 5), { quiet: pk(st, 'boots'), tap: CRITTERS.poke('tap', 'star') });
    if (hasDeco(st, 'mat')) A('d_mat', once('mat2', mat2Spr), kind === 'apt' ? 6 : 58, kind === 'apt' ? hy + 44 : hy + 40, 0, K(6, hy + 44, 1), { quiet: pk(st, 'mat'), tap: CRITTERS.poke('pop', 'sweat') });
    if (hasDeco(st, 'shelf')) A('d_shelf', once('bkc20', function () { return bookCase(18, 26); }), kind === 'apt' ? 18 : 24, hy, 0, K(kind === 'apt' ? 18 : 24, hy, 26), { quiet: pk(st, 'shelf'), tap: CRITTERS.poke('page', 'book') });
    if (hasDeco(st, 'frame') && kind !== 'apt') A('d_frame', null, 26 + 2, hy + 6, 14, K(26, hy, 18.5), { quiet: pk(st, 'frame'), sprite: function () { return once('pfr', photoFrameSpr); }, tap: CRITTERS.poke('soft', 'heart') });
    if (on(st, 'arrive')) A('duffel', once('duffel', duffelSpr), 18, hy + 46, 0, K(18, hy + 46, 8), { tap: CRITTERS.poke('pop', 'star'), shadow: [8, 2] });
  }

  function objects(st) {
    st = st || {};
    var o = [], rk = roomKind(st), hk = homeKind(st), kids = kidsOf(st), dress = DEF._dress, se = seasonName(), nt = !!DEF._night;
    setSpots(st); DEF._tier = tierOf(st); DEF._rk = rk; DEF._hk = hk;
    var dk = (dress || '') + '|' + se + '|' + (nt ? 1 : 0);
    o.push({ id: 'room', spr: once('room' + rk + dk, function () { return roomShell(rk, st); }), X: 0, Y: 0, key: -999, quiet: true });
    o.push({ id: 'home', spr: once('home' + hk + se + (nt ? 1 : 0), function () { return homeShell(hk, st); }), X: 0, Y: HY, key: 10000 - 999, quiet: true });
    outside(o, st);
    var A = function (id, spr, X, Y, Z, key, extra) { var it = { id: id, spr: spr, X: X, Y: Y, Z: Z || 0, key: key, quiet: !st.fresh }; if (extra) Object.assign(it, extra); o.push(it); return it; };
    var K = function (X, Y, add) { return band(Y) + X + Y + (add || 0); };
    bigRoom(rk, st, A, K);
    heroDesk(st, A, K, rk);
    if (on(st, 'duty')) dutyDesk(st, A, K, rk);
    talkSet(rk, st, A, K);
    checkShelf(rk, st, A, K);
    workExtras(rk, st, A, K);
    homeStuff(st, A, K, hk, kids);
    wallSet(st, o, rk);
    homeWall(st, o, hk, kids);
    // 출퇴근 자전거(숙소 앞)
    if (hasDeco(st, 'bike')) A('d_bike', null, 96, 162, GZ, 10000 + 96 + 162 + 8, { quiet: pk(st, 'bike'), shadow: [6, 2], sprite: function () { return outerCache('bikeS', bikeSpr); }, tap: CRITTERS.poke('bell', 'ring') });
    // 연병장 훈련 콘과 표지 깃발(drill 단계부터)
    if (on(st, 'drill')) {
      [[150, 36], [158, 36], [166, 36], [174, 36], [182, 36]].forEach(function (p, i) { A('cone' + i, null, p[0], p[1], GZ, K(p[0], p[1], 1), { shadow: [3, 1], sprite: function () { return once('cone', coneSpr); }, tap: CRITTERS.poke('pop', 'dots') }); });
      A('mflag', null, 190, 46, GZ, K(190, 46, 3), { shadow: [3, 1], tap: CRITTERS.poke('bell', 'star'), sprite: function (now) { var f = Math.floor(now / 300) % 3; return outerCache('mf' + f, function () { return markerFlagSpr(f); }); } });
    }
    // 계절 소품
    if (se === 'winter') { A('snow1', null, 140, 58, GZ, K(140, 58, 3), { quiet: true, shadow: [4, 2], sprite: function () { return outerCache('snowp', snowPileSpr); }, tap: CRITTERS.poke('pop', 'heart') }); A('snow2', null, 176, 62, GZ, K(176, 62, 3), { quiet: true, sprite: function () { return outerCache('snowp', snowPileSpr); } }); A('shovel', null, 128, 64, GZ, K(128, 64, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('shov', shovelSpr); }, tap: CRITTERS.poke('pop', 'sweat') }); }
    if (se === 'fall') { A('leafp', null, 140, 58, GZ, K(140, 58, 3), { quiet: true, sprite: function () { return outerCache('leafpile', leafPileSpr); }, tap: CRITTERS.poke('pop', 'leaf', function (q, host) { host.puff(q.X, q.Y); }) }); A('broom', null, 128, 64, GZ, K(128, 64, 5), { quiet: true, shadow: [2, 1], sprite: function () { return outerCache('broom', broomSpr); } }); }
    if (se === 'summer') { A('tent', null, 146, 14, GZ, K(146, 14, 20), { quiet: true, shadow: [18, 4], sprite: function () { return outerCache('tent', function () { return tentSpr('summer'); }); } }); A('cooler', null, 158, 24, GZ, K(158, 24, 5), { quiet: true, shadow: [4, 2], sprite: function () { return outerCache('cooler', coolerSpr); }, tap: CRITTERS.poke('pop', 'sweat') }); }
    if (se === 'spring') { A('gae1', null, 136, 84, GZ, K(136, 84, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp', function () { return shrubSpr('spring', 5); }); }, tap: CRITTERS.poke('pop', 'leaf') }); A('gae2', null, 150, 84, GZ, K(150, 84, 3), { quiet: true, shadow: [7, 2], sprite: function () { return outerCache('shrubSp2', function () { return shrubSpr('spring', 9); }); } }); }
    if (dress) dressObjects(dress, st, A, K);
    return o;
  }

  /* ---------- 행사 날 물건 ---------- */
  function podiumSpr() { var P = new ISO.Painter(50); P.box(0, 0, 0, 8, 6, 12, R.darkwood, { paint: function (f, u, v) { return f === 'left' && v > 6 && v < 9 && u > 1 && u < 6 ? C.amb2 : null; } }); P.box(-1, -1, 12, 10, 8, 1, R.wood); return P.sprite(); }
  function flowersSpr() { var P = new ISO.Painter(40); P.box(0, 0, 0, 5, 5, 4, R.cream, { paint: function (f, u, v) { return f !== 'top' && v === 2 ? C.amb2 : null; } }); var s = ISO.grid(['.r.y.', 'rRrYy', '.gGg.', '..g..'], { r: C.red2, R: C.pink, y: C.amb2, Y: C.amb3, g: C.leaf1, G: C.leaf2 }); P.b.blit(s, P.ox - 2, P.oy - 9); return P.sprite(); }
  function watchTable() { var P = new ISO.Painter(70); [[0, 0], [14, 0], [0, 6], [14, 6]].forEach(function (l) { P.box(l[0], l[1], 0, 1, 1, 9, R.dark, { noHL: true }); }); P.box(0, 0, 9, 16, 8, 2, R.wood); P.box(2, 2, 11, 4, 4, 1, PAPER); P.box(10, 3, 11, 2, 2, 1, R.red); return P.sprite(); }
  function bannerFlag(col, kind) { var P = new ISO.Painter(110); P.box(0, 0, 0, 1, 1, 34, R.dark, { noHL: true }); P.box(14, 0, 0, 1, 1, 34, R.dark, { noHL: true }); var fn = flagFn(kind); P.box(1, 0, 12, 13, 1, 22, col, { paint: function (f, u, v) { return f === 'left' ? fn(u, v, 13, 22) : null; } }); return P.sprite(); }
  function dressObjects(dress, st, A, K) {
    var rk = roomKind(st), d = LY[rk].d;
    if (dress === 'dress') {
      A('x_tbl', once('watchT', watchTable), SP.event_a.X + 8, SP.event_a.Y - 6, 0, K(SP.event_a.X + 8, SP.event_a.Y - 6, 8), { shadow: [8, 2] });
      A('x_flw', once('flowers', flowersSpr), SP.event_a.X + 10, SP.event_a.Y - 4, 11, K(SP.event_a.X + 8, SP.event_a.Y - 6, 9), { tap: CRITTERS.poke('pop', 'heart') });
    } else if (dress === 'command') {
      A('x_ban', once('banB', function () { return bannerFlag(TEAL, 'bn'); }), 140, 28, GZ, K(140, 28, 2), { shadow: [8, 2] });
      A('x_pod', once('podium', podiumSpr), 154, 24, GZ, K(154, 24, 6), { shadow: [6, 2] });
      A('x_flw', once('flowers', flowersSpr), 150, 28, GZ, K(150, 28, 7), { tap: CRITTERS.poke('pop', 'heart') });
    } else if (dress === 'helmet') {
      A('x_tbl', once('watchT', watchTable), 150, 54, GZ, K(150, 54, 8), { shadow: [8, 2] });
      [[160, 28], [170, 28], [180, 28]].forEach(function (p, i) { A('x_cone' + i, null, p[0], p[1], GZ, K(p[0], p[1], 1), { shadow: [3, 1], sprite: function () { return once('cone', coneSpr); } }); });
    } else if (dress === 'pt') {
      A('x_tbl', once('watchT', watchTable), 128, 52, GZ, K(128, 52, 8), { shadow: [8, 2] });
      [[146, 24], [146, 44], [146, 64]].forEach(function (p, i) { A('x_cone' + i, null, p[0], p[1], GZ, K(p[0], p[1], 1), { shadow: [3, 1], sprite: function () { return once('cone', coneSpr); } }); });
    }
  }

  function signature(st) { return JSON.stringify(st || {}) + '|' + seasonName() + (DEF._night ? 'N' : 'D') + (DEF._dress || ''); }

  /* ---------- 위에 그리기: 깃발 줄, 꽃가루, 밤 불빛 ---------- */
  function over(b, host, now) {
    var dress = DEF._dress, i, X, Y, Z, p;
    if (dress === 'command') flagLine(b, host, [128, 20, 200, 20], 42, now);
    if (dress === 'dress' || dress === 'command') {
      for (i = 0; i < 20; i++) {
        var ph = hash(i, 7); X = dress === 'command' ? 130 + Math.floor(hash(i, 3) * 60) : 20 + Math.floor(hash(i, 3) * 70); Y = dress === 'command' ? 4 + Math.floor(hash(i, 5) * 60) : 6 + Math.floor(hash(i, 5) * 60);
        Z = 46 - ((now / 30 + ph * 400) % 46);
        p = host.screen(X + Math.round(Math.sin(now / 300 + i) * 2), Y, Math.round(Z) + (dress === 'command' ? GZ : 0));
        b.px(p.x, p.y, [C.red2, C.amb3, C.pink, C.blue3, C.leaf3][i % 5]);
      }
    }
    if (DEF._night) {
      LAMPS.forEach(function (l) { var q2 = host.screen(l[0], l[1] - 5 + 6, GZ + 34); b.px(q2.x, q2.y, C.amb3); b.px(q2.x - 1, q2.y + 1, C.amb3); b.px(q2.x + 1, q2.y + 1, C.white); });
      var g = host.screen(GATEX - 3, 98, GZ + 22); b.px(g.x, g.y, C.amb3); b.px(g.x - 1, g.y + 1, C.amb3); b.px(g.x + 1, g.y + 1, C.white); // 위병소 지붕 불
      var w2 = host.screen(HW / 2 - 18, HY + 2, 20); b.rect(w2.x, w2.y, 3, 2, C.amb3); // 숙소 창 불빛 번짐
    }
  }

  /* ---------- 사람 ---------- */
  var HFC = ['................', '.....kkkkkk.....', '....kcccccck....', '...kcccccccck...', '..kccccccccCCk..', '.kcccCccccccCCk.', '.kBBBBBBBBBBBBk.', '.khHssssssssHhk.', '.khHsessssesHhk.', '.khHsessssesHhk.', '.khHrssmmssrHhk.', '.kHhkSssssSkhHk.', '..kk.kkkkkk.kk..'];
  var HBC = ['................', '.....kkkkkk.....', '....kcccccck....', '...kcccccccck...', '..kccccccccCCk..', '.kcccCccccccCCk.', '.kcccccccccCCCk.', '.kcccccccccCCCk.', '.kBBBBBBBBBBBBk.', '.kHhhhhhhhhhHHk.', '.kHHHhhhhhHHHHk.', '..kHHHSssHHHk...', '...kkkkkkkkkk...'];
  var HM_CAP = { k: C.night0, c: CAM.a, C: CAM.b, B: TL.t0, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.amb2 };
  var HM_DRESS = { k: C.night0, c: '#36503b', C: '#24392b', B: C.amb2, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.amb2 };
  var HM_HELM = { k: C.night0, c: TL.t2, C: TL.t1, B: TL.t0, h: C.night2, H: C.night1, s: C.skin2, S: C.skin1, e: C.night0, r: C.pink, m: C.skin0, y: C.amb2 };
  var BDU = { hair: C.night2, Hair: C.night0, cloth: CAM.a, Cloth: CAM.b, pants: CAM.a, Pants: CAM.b };
  var DRESSU = { hair: C.night2, Hair: C.night0, cloth: '#36503b', Cloth: '#24392b', pants: '#2a3f30', Pants: '#1d2d22' };
  var PTU = { hair: C.night2, Hair: C.night0, cloth: C.slate5, Cloth: C.slate4, pants: C.night1, Pants: C.night0 };
  var HEADS = { cap: [HFC, HBC], hair: [HF, HB] };
  var UC = {};
  var CAML = [CAM.a, CAM.a, CAM.c, CAM.d, CAM.b], CAMS = [CAM.b, '#262f1e', '#7d6d4c', '#3a2c20', '#262f1e'];
  function camo(s, o) {
    var a = ISO.hex(o.cloth), b = ISO.hex(o.Cloth), w = ISO.hex(C.white), bt = ISO.hex(C.wood1), nb = ISO.hex(C.night1);
    var d = new Uint32Array(s.d), cut = s.cut || 13;
    for (var y = cut; y < s.h; y++) for (var x = 0; x < s.w; x++) {
      var i = y * s.w + x, v = d[i]; if (!v) continue;
      if (v === w) v = a;
      if (v === a || v === b) { var h = hash(x >> 1, (y >> 1) + 3); var k = h < 0.18 ? 3 : h < 0.4 ? 2 : h < 0.58 ? 4 : 0; d[i] = ISO.hex(v === a ? CAML[k] : CAMS[k]); }
      else if (v === bt) d[i] = nb;
    }
    return { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
  }
  function blackBoots(s) {
    var d = new Uint32Array(s.d), bt = ISO.hex(C.wood1), nb = ISO.hex(C.night1);
    for (var i = (s.cut || 13) * s.w; i < d.length; i++) if (d[i] === bt) d[i] = nb;
    return { w: s.w, h: s.h, d: d, ax: s.ax, ay: s.ay, cut: s.cut };
  }
  /* spec = {id, o, head 'cap'|'hair', hm, camo, glasses, small} */
  function unit(spec, pose) {
    var key = spec.id + pose; if (UC[key]) return UC[key];
    var rows = HEADS[spec.head || 'cap'], back = pose.indexOf('back') === 0 || pose === 'write', s;
    if (pose === 'sit') s = sitCrop(withHead(PEOPLE.adult(spec.o, 'back0'), rows[1], spec.hm));
    else if (pose === 'sitf') s = withHead(PEOPLE.adult(spec.o, 'sit'), rows[0], spec.hm);
    else s = withHead(PEOPLE.adult(spec.o, pose), back ? rows[1] : rows[0], spec.hm);
    s = spec.camo ? camo(s, spec.o) : blackBoots(s);
    if (spec.glasses && !back) s = glasses(s);
    if (spec.small && pose !== 'sit') s = shorten(s, spec.small);
    return (UC[key] = s);
  }
  function specLook(spec) { return nightLook(function (p) { return unit(spec, p); }); }
  var SPEC = {
    bdu: { id: 'bdu', o: BDU, head: 'cap', hm: HM_CAP, camo: true },
    dress: { id: 'dress', o: DRESSU, head: 'cap', hm: HM_DRESS, camo: false },
    command: { id: 'command', o: DRESSU, head: 'cap', hm: HM_DRESS, camo: false },
    helmet: { id: 'helmet', o: BDU, head: 'cap', hm: HM_HELM, camo: true },
    pt: { id: 'pt', o: PTU, head: 'hair', hm: HMAP, camo: false }
  };
  function outfitFor() { var d = DEF._dress; return d && SPEC[d] ? d : 'bdu'; }
  function heroSpr(of, pose) { return unit(SPEC[of], pose); }
  var HMAPG = Object.assign({}, HM_CAP, { h: C.slate3, H: C.slate2 });
  function mgrSpec(y) { return { id: 'mgr' + (y >= 10 ? 1 : 0), o: Object.assign({}, BDU, { hair: C.slate3, Hair: C.slate2 }), head: 'cap', hm: y >= 10 ? HMAPG : Object.assign({}, HM_CAP, { h: C.night2, H: C.night1 }), camo: true, glasses: true }; }
  var SPEC_MATE = { id: 'mate', o: Object.assign({}, BDU, { hair: C.wood1, Hair: C.wood0 }), head: 'cap', hm: Object.assign({}, HM_CAP, { h: C.wood1, H: C.wood0 }), camo: true };
  var SPEC_SEN = { id: 'sen', o: Object.assign({}, BDU, { hair: C.night1, Hair: C.night0 }), head: 'cap', hm: Object.assign({}, HM_CAP, { h: C.night1, H: C.night0 }), camo: true };
  var SPEC_GUARD = { id: 'guard', o: BDU, head: 'cap', hm: HM_HELM, camo: true };
  var SPEC_RUN = { id: 'run', o: BDU, head: 'cap', hm: HM_CAP, camo: true, small: 4 };
  var SPEC_PVT = { id: 'pvt', o: BDU, head: 'cap', hm: HM_CAP, camo: true, small: 6 };
  var SPEC_PFC = { id: 'pfc', o: BDU, head: 'cap', hm: HM_CAP, camo: true, small: 3 };
  var SPEC_LT = { id: 'lt', o: BDU, head: 'cap', hm: HM_CAP, camo: true, small: 2 };
  var CIV = { hair: C.night1, Hair: C.night0, cloth: C.blue2, Cloth: C.blue1, pants: C.slate2, Pants: C.slate1 };
  var SPEC_CIV = { id: 'civ', o: CIV, head: 'hair', hm: Object.assign({}, HMAP, { h: C.night1, H: C.night0 }), camo: false, small: 1 };
  function studentSpec(y) { return y <= 1 ? (y === 1 ? SPEC_PVT : SPEC_PVT) : y < 16 ? SPEC_CIV : SPEC_LT; }
  var UNI_OFF = [{ id: 'adm' }];
  function glassesLook(s) { return glasses(s); }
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
    if (ra === 'out' && rb === 'out' && a.Y < SA && Y < SA) return [[X, Y]];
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
  function seated(host, look, X, Y, i, role, flip) {
    var k = mk({ X: X, Y: Y, pose: 'sit', speed: 0.03, look: look, Z: 4 });
    k.flip = !!flip; k.role = role || null;
    k.bob = function (now) { return ((Math.floor(now / 240) + i * 7) % 19 === 0) ? -1 : 0; };
    k.tap = function (me, h2) { h2.bubble(me, ['dots', 'doc', 'phone', 'idea'][Math.floor(Math.random() * 4)], 1200); SFX.play('pop'); };
    host.actors.push(k); host.crew.push(k);
    return k;
  }
  function backSit(spec) { var c = null; return nightLook(function () { return c || (c = unit(spec, 'sit')); }); }
  /* 계급 표시: 가슴 가운데 작은 점. 위관 은색 다이아, 영관 금색 무궁화, 부사관은 갈매기 */
  function pipDraw(b, p, now, w, o) {
    var s = w.sprite(now); if (!s) return;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!w.flip, pose = w.target ? (w.dir || 'front') : w.pose;
    if (!(pose.indexOf('front') === 0 || pose === 'sitf')) return;
    var small = o.small | 0, r0 = 15 - small;
    var px = function (c, r, col) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + r, col); };
    if (o.chev) { var n = o.n; px(7, r0, o.col); px(8, r0, o.col); if (n > 1) { px(7, r0 + 1, o.col); px(8, r0 + 1, o.col); } if (n > 2) { px(6, r0 + 2, o.col); px(9, r0 + 2, o.col); } return; }
    var n2 = o.n; px(7, r0, o.col); px(8, r0, o.col); if (n2 > 1) { px(7, r0 + 1, o.col); px(8, r0 + 1, o.col); } if (n2 > 2) { px(6, r0, o.col); px(9, r0, o.col); }
  }
  var SIL = C.slate5, GOLD = C.amb3;
  function pipOf(rank) {
    return { '2lt': { n: 1, col: SIL }, '1lt': { n: 2, col: SIL }, 'cpt': { n: 3, col: SIL }, 'maj': { n: 1, col: GOLD }, 'ltc': { n: 2, col: GOLD } }[rank] || { n: 1, col: SIL };
  }
  function heroRank(st) { var r = st && st.rank; if (r) return r; var y = yearOf(st); return y >= 20 ? 'ltc' : y >= 12 ? 'maj' : y >= 6 ? 'cpt' : y >= 3 ? '1lt' : '2lt'; }

  DEF.populate = function (host, o) {
    o = o || {};
    host._popO = o;
    var st = host.state || {}, rk = roomKind(st), dress = DEF._dress, y = yearOf(st);
    setSpots(st); DEF._tier = tierOf(st); DEF._rk = rk;
    var keep = host.hero && host.actors && host.actors.indexOf(host.hero) >= 0 ? host.hero : null;
    host.actors = []; host.crew = [];
    // 주인공
    var H = keep;
    if (!H) {
      var s0 = SP[o.at] || SP.desk;
      H = mk({ X: s0.X, Y: s0.Y, pose: s0.pose, speed: 0.034, look: function (p) { var s = heroSpr(outfitFor(), p); return DEF._night && regionOf(this.X, this.Y) === 'out' ? nightMap(s) : s; } });
      H._speed0 = 0.034; H.role = 'hero'; H.autoZ = true;
      routedGo(H);
      arrive(H, o.at && SP[o.at] ? o.at : 'desk');
      H.after = function (b, p, now, hst) { heroAfter(b, p, now, hst, H); };
      H._plan = 0; H._until = performance.now() + 2500;
    }
    host.actors.push(H); host.hero = H; host.teacher = H;
    var so = seatsOf(rk), rankOf = function () { return heroRank(host.state); };
    so.others.forEach(function (p, i) { var lk = i === 0 && rk === 'front' ? backSit(SPEC_PVT) : backSit(SPEC_MATE); seated(host, lk, p[0], p[1], i, null, p[2]); });
    // 윤 대위 → 윤 중령 → 윤 대령: 1~3년차에는 연병장 구령대 앞, 그 뒤에는 일터 안
    var M, mspec = mgrSpec(y), mpos = { adm: [136, 18, 'front0', false], cmd: [84, 66, 'front0', true], front: [66, 40, 'front0', true], staff: [92, 66, 'front0', true], bn: [64, 62, 'front0', true] }[rk];
    M = mk({ X: mpos[0], Y: mpos[1], pose: 'front0', speed: 0.028, look: specLook(mspec) }); M.flip = mpos[3]; M.autoZ = true; M.Z = zAt(mpos[0], mpos[1]); M.role = 'manager';
    M.after = function (b, p, now) { pipDraw(b, p, now, M, y >= 16 ? { n: 3, col: GOLD } : y >= 10 ? { n: 2, col: GOLD } : { n: 3, col: SIL }); };
    host.actors.push(M); host.manager = M;
    // 김 중위(동기): 행정반·참모 사무실에서는 자기 책상, 그 밖에서는 병영 앞 벤치
    var T;
    if (so.mate) { T = mk({ X: so.mate[0], Y: so.mate[1], pose: 'sit', speed: 0.03, look: backSit(SPEC_MATE), Z: 4 }); T.flip = so.mate[2]; }
    else { T = mk({ X: -52, Y: 74, pose: 'front0', speed: 0.03, look: specLook(SPEC_MATE) }); T.flip = false; T.autoZ = true; T.Z = zAt(-52, 74); }
    T.role = 'mate';
    T.after = function (b, p, now) { pipDraw(b, p, now, T, y >= 12 ? { n: 1, col: GOLD } : y >= 5 ? { n: 3, col: SIL } : { n: 2, col: SIL }); };
    host.actors.push(T); host.mate = T;
    // 정 중사 → 정 상사 → 정 원사: 1~3년차에는 부소대장 자리, 그 뒤에는 광장
    var Sn;
    if (so.senior) { Sn = mk({ X: so.senior[0], Y: so.senior[1], pose: 'sit', speed: 0.03, look: backSit(Object.assign({}, SPEC_SEN, { glasses: false })), Z: 4 }); Sn.flip = so.senior[2]; }
    else { Sn = mk({ X: -32, Y: 80, pose: 'front0', speed: 0.03, look: specLook(SPEC_SEN) }); Sn.flip = true; Sn.autoZ = true; Sn.Z = zAt(-32, 80); }
    Sn.role = 'senior';
    Sn.after = function (b, p, now) { pipDraw(b, p, now, Sn, { chev: 1, n: 3, col: y >= 12 ? GOLD : C.sand3 }); };
    host.actors.push(Sn); host.senior = Sn;
    // 박 이병 → 상병 → 사복 청년 → 박 소위: 연병장 귀퉁이
    var Hm = mk({ X: 146, Y: 78, pose: 'front0', speed: 0.03, look: specLook(studentSpec(y)) });
    Hm.role = 'student'; Hm.flip = true; Hm.Z = GZ; Hm.autoZ = true;
    Hm.after = function (b, p, now) { if (y <= 1) pipDraw(b, p, now, Hm, { n: y === 0 ? 1 : 2, col: C.white, small: 6 }); else if (y >= 16) pipDraw(b, p, now, Hm, { n: 1, col: SIL, small: 2 }); };
    host.actors.push(Hm); host.student = Hm;
    // 위병: 위병소 앞에 서 있다
    var G = mk({ X: GATEX + 4, Y: 103, pose: 'front0', speed: 0.03, look: specLook(SPEC_GUARD) }); G.flip = true; G.Z = GZ; G.autoZ = true; G.role = 'guard';
    host.actors.push(G); host.guard = G;
    // 지나가는 사람(장교 한 명, 사복 한 명) + 구보 병사들
    host.passers = [];
    [[-520, WALK_A + 2, 440, 0], [440, WALK_B + 3, -520, 3]].forEach(function (pp, j) {
      var lk = j === 0 ? specLook(SPEC_MATE) : specLook(SPEC_CIV);
      var w = mk({ X: pp[0] + j * 140, Y: pp[1], pose: 'front0', speed: 0.022, look: lk });
      w.Z = GZ; w.from = pp[0]; w.to = pp[2]; w.autoZ = true; w.wait = 400 + j * 1800;
      host.actors.push(w); host.passers.push(w);
    });
    for (var ri = 0; ri < 5; ri++) {
      var rw = mk({ X: -560 - ri * 11, Y: WALK_A - 1 + (ri % 2) * 2, pose: 'front0', speed: 0.05, look: specLook(SPEC_RUN) });
      rw.Z = GZ; rw.from = -560 - ri * 11; rw.to = 470; rw.autoZ = true; rw.wait = 5200 + ri * 130; rw.run = true;
      host.actors.push(rw); host.passers.push(rw);
    }
    // 군용 트럭과 차
    host.bus = host.bus || { X: -560, Y: 110, mode: 'drive', t: 0, speed: 0.05 };
    host.car = host.car || { X: 500, Y: 124, speed: 0.07, truck: false };
    var BUS = { X: host.bus.X, Y: 110, Z: GZ, key: 0, vehicle: true, sprite: function () { return outerCache('mtruck', function () { return milTruckSpr(!!DEF._night); }); } };
    var CAR = { X: host.car.X, Y: 124, Z: GZ, key: 0, vehicle: true, sprite: function () { return host.car.truck ? outerCache('jeepv', function () { return jeepSpr(!!DEF._night); }) : outerCache('carv', function () { return carSpr(WHITE, !!DEF._night); }); } };
    BUS.tap = CRITTERS.poke('honk', 'bang'); CAR.tap = CRITTERS.poke('honk', null);
    host.actors.push(BUS, CAR); host._busO = BUS; host._carO = CAR;
    dressPeople(host, dress, st);
    host._lpk = popKey(st);
  };
  function dressPeople(host, dress, st) {
    host.extras = [];
    var add = function (w) { host.actors.push(w); host.extras.push(w); return w; };
    var sol = function (X, Y, flip, spec, pose) { var w = add(mk({ X: X, Y: Y, pose: pose || 'front0', speed: 0.03, look: specLook(spec || SPEC_RUN) })); w.flip = flip; w.Z = zAt(X, Y); w.autoZ = true; return w; };
    if (dress === 'command') {
      for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) sol(176 + c * 8, 36 + r * 10 - c * 0, false, r ? SPEC_RUN : SPEC_PFC);
      sol(154, 30, true, mgrSpec(yearOf(st)));
    } else if (dress === 'helmet') {
      sol(156, 50, true, SPEC_MATE); sol(190, 34, false, SPEC_RUN); sol(190, 46, false, SPEC_RUN);
    } else if (dress === 'pt') {
      [[146, 30], [154, 38], [162, 46]].forEach(function (p, i) { var w = sol(p[0], p[1], false, SPEC_RUN); w.after = function (b, q, now) { }; });
      sol(132, 58, true, SPEC_MATE);
    } else if (dress === 'dress') {
      var mx = SP.event_a.X + 16, my = SP.event_a.Y + 2;
      sol(mx, my, true, mgrSpec(yearOf(st)), 'front0');
      sol(mx + 12, my + 8, true, SPEC_MATE);
    }
  }
  function popKey(st) { return roomKind(st) + '|' + ageOf(st) + '|' + (DEF._dress || '') + '|' + homeKind(st); }
  function repop(host) { var o = Object.assign({}, host._popO || {}); delete o.entering; DEF.populate(host, o); }

  /* 주인공 몸에 붙는 것: 계급장, 정복 넥타이·어깨띠·부대기, 조끼, 이름표 */
  function heroAfter(b, p, now, host, h) {
    var r = regionOf(h.X, h.Y), nt = DEF._night && r === 'out', col = function (c) { return nt ? (NM[c] || c) : c; };
    var s = h.sprite(now); if (!s) return;
    var top = p.y - s.ay, x0 = p.x - s.ax, fl = !!h.flip, dress = DEF._dress, st = host.state || {};
    var px = function (c, rr, cc) { b.px(fl ? x0 + (s.w - 1 - c) : x0 + c, top + rr, col(cc)); };
    var pose = h.target ? (h.dir || 'front') : h.pose, front = pose.indexOf('front') === 0 || pose === 'sitf', sit = !h.target && (h.pose === 'sit' || h.pose === 'sitf');
    var rank = pipOf(heroRank(st)), n, k;
    if (front && !(dress === 'pt')) {
      var rr0 = sit ? 15 : 15;
      if (dress === 'helmet') { rr0 = 15; }
      px(7, rr0, rank.col); px(8, rr0, rank.col); if (rank.n > 1) { px(7, rr0 + 1, rank.col); px(8, rr0 + 1, rank.col); } if (rank.n > 2) { px(6, rr0, rank.col); px(9, rr0, rank.col); }
    }
    if ((dress === 'dress' || dress === 'command') && front) { for (k = 13; k < 19; k++) px(7, k, k === 13 ? C.white : C.red1); px(8, 13, C.white); }
    if (dress === 'command' && !sit) {
      for (k = 0; k < 7; k++) { px(4 + k, 13 + k, C.red2); px(5 + k, 13 + k, C.amb2); }
      var fx = p.x + (fl ? -9 : 8), fy = top - 2;
      for (k = fy; k < p.y + 1; k++) b.px(fx, k, C.slate3);
      b.blit(flagBuf('bn', 12, 8, Math.floor(now / 300) % 3), fl ? fx - 12 : fx + 1, fy, fl);
    }
    if (dress === 'helmet' && !sit) {
      for (var vy = 14; vy < 20; vy++) for (var vx = 4; vx < 12; vx++) { if (!(front || true)) continue; px(vx, vy, (vy === 14 || vx === 4 || vx === 11) ? CAM.d : ((vx + vy) % 3 === 0 ? C.sand1 : C.sand2)); }
      px(6, 17, CAM.d); px(7, 17, CAM.d); px(9, 17, CAM.d);
    }
    if (dress === 'pt' && front) { for (k = 6; k < 10; k++) px(k, 15, C.red2); }
    if (dress === 'pt' && !sit && h._at === 'field_spot') { var wx = p.x + (fl ? -8 : 5), wy = top + 14; b.rect(wx, wy, 3, 3, C.slate4); b.px(wx + 1, wy + 1, C.red2); }
    // 책상 앞에서 서류: 결재 한 장
    if (h._at === 'desk' && !h.target && !dress && Math.floor(now / 3000) % 3 === 0) { var yx = p.x + (fl ? 3 : -6), yy = top + 8; b.rect(yx, yy, 4, 5, C.white); b.px(yx + 1, yy + 1, C.slate3); b.px(yx + 1, yy + 3, C.slate3); }
    // 침대 끝에서 휴대폰(가족 전화)
    if (h._at === 'home_phone' && !h.target && h.pose === 'sitf') {
      var bl = Math.floor(now / 400) % 2;
      px(7, 15, C.night0); px(8, 15, C.night0); px(7, 16, bl ? C.blue3 : C.mint); px(8, 16, C.blue3); px(7, 17, C.night0); px(8, 17, C.night0);
    }
  }

  /* ---------- 장면 속 생활 ---------- */
  var WAIT = { desk: 7000, board_spot: 4200, talk_spot: 5200, field_spot: 6200, field_spot2: 4600, store_spot: 4200, duty_spot: 5200, gate_spot: 3600, home_phone: 4600, event_a: 6000, event_b: 4000 };
  function planOf(st) {
    var t = tierOf(st);
    if (t === 0) return ['desk', 'board_spot', 'desk', 'field_spot', 'store_spot', 'desk', 'talk_spot', 'field_spot2', 'desk', 'home_phone', 'gate_spot'];
    if (t === 1) return ['desk', 'board_spot', 'talk_spot', 'desk', 'field_spot', 'store_spot', 'desk', 'home_phone'];
    if (t === 2) return ['desk', 'board_spot', 'desk', 'store_spot', 'talk_spot', 'desk', 'field_spot2', 'home_phone'];
    return ['desk', 'talk_spot', 'desk', 'board_spot', 'field_spot', 'desk', 'home_phone'];
  }
  function heroBrain(host, now) {
    var h = host.hero; if (!h || h.busy || h.hidden) return;
    if (h.target || h._seq) return;
    if (h._ext && now - h._ext < 9000) return;
    if (h._ext) { h._ext = 0; h._until = 0; }
    if (now < (h._until || 0)) return;
    var st = host.state || {}, dress = DEF._dress, step;
    if (dress === 'dress') step = h._at === 'event_a' ? 'event_b' : 'event_a';
    else if (dress === 'command') step = 'field_spot';
    else if (dress === 'helmet' || dress === 'pt') step = h._at === 'field_spot' ? 'field_spot2' : 'field_spot';
    else { var pl = planOf(st); step = pl[(h._plan || 0) % pl.length]; h._plan = (h._plan || 0) + 1; }
    if (step === 'duty_spot' && !on(st, 'duty')) step = 'desk';
    var sp = SP[step];
    if (Math.abs(h.X - sp.X) < 1 && Math.abs(h.Y - sp.Y) < 1) { arrive(h, step); h._until = now + (WAIT[step] || 4000); afterArrive(host, h, step); return; }
    goSpot(host, h, step, WAIT[step] || 4000);
  }
  function afterArrive(host, h, key) {
    if (key === 'desk' && Math.random() < 0.7) host.bubble(h, ['doc', 'dots', 'note', 'idea'][Math.floor(Math.random() * 4)] === 'note' ? 'doc' : ['doc', 'dots', 'idea'][Math.floor(Math.random() * 3)], 1400);
    if (key === 'board_spot') host.bubble(h, Math.random() < 0.5 ? 'ask' : 'idea', 1300);
    if (key === 'talk_spot') { host.bubble(h, 'dots', 1300); var s = host.senior; if (s && !s.hidden && Math.abs(s.X - h.X) + Math.abs(s.Y - h.Y) < 60) setTimeout(function () { host.bubble(s, 'ask', 1300); }, 700); }
    if (key === 'field_spot' || key === 'field_spot2') host.bubble(h, Math.random() < 0.5 ? 'bang' : 'sweat', 1300);
    if (key === 'store_spot') host.bubble(h, 'doc', 1300);
    if (key === 'gate_spot') { host.bubble(h, 'bang', 900); if (host.guard) setTimeout(function () { host.bubble(host.guard, 'star', 1000); }, 600); }
    if (key === 'home_phone') host.bubble(h, host._zz ? 'sleepy' : 'phone', 1500);
    if (key === 'event_a') host.bubble(h, DEF._dress === 'dress' ? 'star' : 'bang', 1300);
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
      if (ex.length && Math.random() < 0.6) { var e = ex[Math.floor(Math.random() * ex.length)]; host.bubble(e, DEF._dress === 'dress' ? 'heart' : DEF._dress === 'command' ? 'star' : 'bang', 1400); }
    }
    if (!host._nm || now > host._nm) {
      host._nm = now + 3000 + Math.random() * 3000;
      var pick = [host.manager, host.mate, host.senior, host.student, host.guard].filter(function (a) { return a && !a.hidden; });
      if (pick.length) {
        var a = pick[Math.floor(Math.random() * pick.length)];
        var kinds = a === host.manager ? ['doc', 'phone', 'ask'] : a === host.mate ? ['music', 'laugh', 'idea'] : a === host.senior ? ['phone', 'doc', 'star'] : a === host.guard ? ['bang', 'star'] : ['heart', 'laugh', 'sweat'];
        host.bubble(a, kinds[Math.floor(Math.random() * kinds.length)], 1500);
      }
    }
  }
  function vehicles(host, now, dt) {
    var bus = host.bus;
    if (bus.mode === 'drive') { bus.X += bus.speed * dt; if (bus.X > 820) { bus.mode = 'gap'; bus.t = now + 4000 + Math.random() * 6000; } }
    else if (bus.mode === 'gap') { if (now > bus.t) { bus.mode = 'drive'; bus.X = -600; } }
    var B = host._busO; if (B) { B.X = Math.round(bus.X); B.hidden = bus.mode === 'gap'; B.key = 5000 + B.X + 23 + 110 + 6; }
    var car = host.car; car.X -= car.speed * dt; if (car.X < -640) { car.X = 760 + Math.random() * 400; car.truck = Math.random() < 0.55; }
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
      case 'chair': put(chairSpr2('ergo', true)); break;
      case 'boots': put(bootsSpr(true)); break;
      case 'bike': put(bikeSpr()); break;
      case 'coffee': put(coffeeSpr()); break;
      case 'mat': put(mat2Spr()); break;
      case 'frame': put(photoFrameSpr()); break;
      case 'shelf': put(bookCase(18, 26)); break;
      default: put(binderSpr(3));
    }
    return b.toCanvas();
  };

  /* 돌아다니는 동물: 연병장 귀퉁이 고양이, 숙소 고양이, 위병소 옆 고양이, 위병소 앞 새 셋 */
  DEF.critters = function () {
    var walkKey = function (o) { return 5000 + o.X + o.Y + 1; };
    return [
      { kind: 'cat', X: 124, Y: 70, Z: GZ, area: [112, 56, 146, 86], color: 'amber', key: function (o) { return band(o.Y) + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: 60, Y: HY + 62, Z: 0, area: [46, HY + 56, 70, HY + 68], color: 'black', key: function (o) { return 10000 + o.X + o.Y + 0.5; } },
      { kind: 'cat', X: -78, Y: 100, Z: GZ, area: [-96, 95, -74, 104], color: 'gray', key: walkKey }
    ].concat([[-130, 100], [-122, 103], [-114, 99]].map(function (p) { return { kind: 'bird', X: p[0], Y: p[1], Z: GZ, area: [-140, 97, -106, 106], key: walkKey }; }));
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
  DEF.dressIds = ['dress', 'command', 'helmet', 'pt'];
  DEF.roles = ['hero', 'student', 'manager', 'mate', 'senior'];
  DEF.parts = function () {
    return {
      '숙소': homeShell('bq'), '관사': homeShell('apt'), '중대 행정반': roomShell('adm'), '중대장실': roomShell('cmd'), '전방 작전대기실': roomShell('front'),
      '참모 사무실': roomShell('staff'), '대대장실': roomShell('bn'), '서류함': fileCab(30, 14), '관물대': milLocker(20), '철모 선반': helmetShelf(30, 'y'), '난로': stoveSpr(0),
      '간이침대': cotSpr(), '소파': sofaSpr(28), '위병소': guardSpr('summer', false), '군 트럭': milTruckSpr(false), '지프': jeepSpr(false), '철봉': pullupSpr(), '구령대': reviewSpr('summer'),
      '장비 창고': depotSpr('summer'), '그늘막': tentSpr('summer'), '국기 게양대': flagPoleSpr(0), '무전기 충전대': radioCharger(2)
    };
  };
  root.OFFICER_SCENE = DEF;
})(typeof window !== 'undefined' ? window : globalThis);
