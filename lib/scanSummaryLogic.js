/* eslint-disable */
// Panel logic, ported unchanged from the Claude Design artboard.
import DCLogic from './dcLogic';
import { navigateSection } from './navigateSection';

export default class ScanSummaryLogic extends DCLogic {
  // crop set-ups: detections, their measurement tabs and the bucketed (example) measurements behind each tab
  // which crop each block grows (demo set-up: one block per crop on Ridgeline Ranch)
  cropOf(r, b) { return r === 0 ? ({ 1: 'blueberry', 2: 'citrus', 3: 'growth' })[b] || 'grapes' : 'grapes'; }
  // grape blocks by season: early (no clusters yet), mid (everything), late (clusters only)
  seasonOf(r, b) { return r === 0 && b === 4 ? 'early' : r === 0 && b === 5 ? 'late' : 'mid'; }
  seasonHideAt(r, b) { var se = this.seasonOf(r, b); return se === 'early' ? { cluster: 1, ecluster: 1, berry: 1 } : se === 'late' ? { bud: 1, shoot: 1, eshoot: 1, ecluster: 1 } : {}; }
  seasonHide() { var s = this.st(); return s.b < 0 || this.cropOf(s.r, s.b) !== 'grapes' ? {} : this.seasonHideAt(s.r, s.b); }
  homeBlock() { return ({ grapes: 0, blueberry: 1, citrus: 2, growth: 3 })[(this.props && this.props.crop) || 'grapes'] || 0; }
  curCrop() { var s = this.st(); return this.cropOf(s.r, s.b >= 0 ? s.b : s.lastB); }
  cropCfg(c0) {
    var c = c0 || this.curCrop();
    if (!this._cfgs) this._cfgs = {};
    if (this._cfgs[c]) return this._cfgs[c];
    var H = {
      a: [0,73,145,190,272,282,275,301,226,212,185,165,111,78,67,59,41,40,28,23,13,9,8,3,2,4,1,3,1,2,1,0,1,0,1],
      b: [0,625,624,403,313,206,132,71,25,18,8,3,1,2,0,0,1],
      c: [0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,1,1,2,0,1,2,7,5,4,6,3,7,7,10,12,12,14,18,16,25,32,28,58,51,56,56,63,78,70,98,102,104,118,103,138,103,121,112,122,112,115,124,109,88,94,62,68,69,44,46,38,26,26,12,10,9,12,9,4,2,0,2,1,2,1,1,1],
      d: [0,5,9,13,17,18,23,21,19,26,26,28,24,25,22,26,21,25,19,18,20,21,15,14,16,14,14,11,11,12,7,8,10,9,6,10,1,9,7,2,2,1,6,8,1,5,2,2,1,3,2,3,2,2,1,1,1,1,1,1,1,1,1,1]
    };
    var lenL = ['0–5 cm', '5–10 cm', '10–15 cm', '15–20 cm', '20–25 cm', '25–30 cm', '30–40 cm', 'Over 40 cm'], lenT = ['0', '5', '10', '15', '20', '25', '30', '40+'], lenM = [2.5, 7.5, 12.5, 17.5, 22.5, 27.5, 35, 45];
    var diaL = ['Under 50 mm', '50–55 mm', '55–60 mm', '60–65 mm', '65–70 mm', '70–75 mm', '75–80 mm', 'Over 80 mm'], diaT = ['<50', '50', '55', '60', '65', '70', '75', '80+'], diaM = [47.5, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5, 82.5];
    var BC = [['Green', '#33B433'], ['Yellow', '#FFC836'], ['Pink', '#FF91D5'], ['Purple', '#C761F6'], ['Blue', '#458FFF']];
    var CF = {
      grapes: { grape: true,
        views: { bud: [['count', 'Count']], shoot: [['count', 'Count'], ['len', 'Length']], cluster: [['count', 'Count'], ['uni', 'Uniformity']], berry: [['count', 'Count'], ['dia', 'Diameter'], ['color', 'Color']] },
        defs: {} },
      growth: {
        det: [
          { id: 'growth', name: 'Growth', noun: 'growth', color: '#33B433', W: 1, seed: 11, hist: H.a },
          { id: 'nogrowth', name: 'No growth', noun: 'no growth', color: '#FFC836', W: 1, seed: 29, hist: H.b }
        ],
        views: { growth: [['count', 'Count'], ['glen', 'Length']], nogrowth: [['count', 'Count'], ['nlen', 'Length']] },
        defs: {
          glen: { det: 0, kind: 'ord', labels: lenL, ticks: lenT, mid: lenM, share: [4, 9, 16, 21, 19, 14, 11, 6], unit: 'growth', axis: 'Growth length', legend: 'Growth length (example)', rowUnit: 'cm', rowCaption: 'Average growth length by row', seed: 71 },
          nlen: { det: 1, kind: 'ord', labels: lenL, ticks: lenT, mid: lenM, share: [38, 30, 17, 9, 4, 2, 0, 0], unit: 'no growth', axis: 'No growth length', legend: 'No growth length (example)', rowUnit: 'cm', rowCaption: 'Average no growth length by row', seed: 73 }
        } },
      citrus: {
        det: [
          { id: 'fruit', name: 'Fruit', noun: 'fruit', color: '#FFC836', W: 2, seed: 23, hist: H.c },
          { id: 'drop', name: 'Drops', noun: 'drops', color: '#C761F6', W: 1, seed: 11, hist: H.a }
        ],
        views: { fruit: [['count', 'Count'], ['fdia', 'Diameter']], drop: [['count', 'Count'], ['ddia', 'Diameter']] },
        defs: {
          fdia: { det: 0, kind: 'ord', labels: diaL, ticks: diaT, mid: diaM, share: [3, 7, 15, 24, 23, 15, 9, 4], unit: 'fruit', axis: 'Fruit diameter', legend: 'Fruit diameter (example)', rowUnit: 'mm', rowCaption: 'Average fruit diameter by row', seed: 83 },
          ddia: { det: 1, kind: 'ord', labels: diaL, ticks: diaT, mid: diaM, share: [14, 22, 25, 19, 11, 6, 2, 1], unit: 'drops', axis: 'Drop diameter', legend: 'Drop diameter (example)', rowUnit: 'mm', rowCaption: 'Average drop diameter by row', seed: 89 }
        } },
      blueberry: {
        det: [
          { id: 'flower', name: 'Flowers', noun: 'flowers', color: '#FF91D5', W: 2, seed: 23, hist: H.c },
          { id: 'bberry', name: 'Berries', noun: 'berries', color: '#458FFF', W: 2, seed: 53, hist: H.d }
        ],
        views: { flower: [['count', 'Count']], bberry: [['count', 'Count'], ['bdia', 'Diameter']] },
        // count distributions split by class: share of each class at the low and high end of the count axis (example)
        countStack: {
          flower: { series: [['Open', '#A6A6A6'], ['Closed', '#666666'], ['Petalfall', '#FFFFFF']], lo: [20, 65, 15], hi: [50, 20, 30] },
          bberry: { series: BC, lo: [70, 10, 8, 7, 5], hi: [25, 8, 12, 20, 35] }
        },
        defs: {
          bdia: { det: 1, kind: 'ord', labels: ['4–7 mm', '8–12 mm', '13–17 mm', '18–22 mm', '23–29 mm', '29–35 mm'], ticks: ['4–7', '8–12', '13–17', '18–22', '23–29', '29–35'], mid: [5.5, 10, 15, 20, 26, 32],
            series: BC, mix: [[85, 10, 5, 0, 0], [70, 15, 10, 5, 0], [45, 12, 15, 15, 13], [22, 5, 12, 20, 41], [8, 2, 5, 20, 65], [3, 0, 2, 15, 80]], share: [8, 22, 30, 24, 12, 4],
            unit: 'berries', axis: 'Berry diameter by color', legend: 'Berry diameter (example)', rowUnit: 'mm', rowCaption: 'Average berry diameter by row', seed: 101 }
        } }
    };
    var out = CF[c] || CF.grapes; out.crop = CF[c] ? c : 'grapes';
    this._cfgs[c] = out;
    return out;
  }
  // aerial base photo (supplied satellite view), embedded so the prototype works offline
  aerialSrc() { return '/aerial.jpg'; }
  ranches() {
    return [{ name: 'Ridgeline Ranch', blocks: ['Grapes · Mid season', 'Blueberry Block', 'Citrus Block', 'Nursery', 'Grapes · Early season', 'Grapes · Late season'] }, { name: 'Creekside Ranch', blocks: ['Block 1', 'Block 2', 'Block 3'] }];
  }
  // per-location stand-ins: map pattern, block angle, how much is detected, plants in the block
  loc(r, b) {
    var idx = r * 10 + b;
    if (!idx) return { seed: 0, k: [1, 1, 1, 1], ang: -0.19, plants: 1035 };
    var u = function (n) { var y = Math.sin((idx * 7 + n) * 78.233) * 43758.5453; return y - Math.floor(y); };
    return { seed: idx * 101, k: [0.6 + 0.4 * u(1), 0.7 + 0.3 * u(2), 0.5 + 0.5 * u(3), 0.5 + 0.5 * u(4)], ang: -0.45 + 0.6 * u(5), plants: Math.round(980 + 240 * u(6)) };
  }
  scanMeta(di) { return { cov: [88, 95, 90, 97, 92][di], camera: ['007', '010', '010', '010', '010'][di], model: [6, 6, 6, 7, 7][di] }; }
  data() { var s = this.st(); return this.dataAt(s.r, s.b, s.di); }
  // histogram-derived stats for one detection
  finish(d, POINTS) {
    var h = d.hist, detected = 0, total = 0, i, lo;
    for (i = 1; i < h.length; i++) { detected += h[i]; total += h[i] * i; }
    d.detected = detected; d.total = total; d.zeros = POINTS - detected;
    var first = 1; while (first < h.length && !h[first]) first++;
    if (!detected) { first = 1; h = [0, 0]; }
    var last = h.length - 1, start = d.W === 1 ? first : first - (first % d.W);
    d.bins = [];
    for (lo = start; lo <= last; lo += d.W) {
      var cnt = 0;
      for (i = lo; i < lo + d.W && i < h.length; i++) cnt += h[i];
      d.bins.push({ lo: lo, hi: lo + d.W - 1, count: cnt });
    }
    d.start = start; d.min = first; d.max = last;
    d.maxCount = Math.max.apply(null, d.bins.map(function (b) { return b.count; })) || 1;
    d.peakIdx = Math.max(0, d.bins.findIndex(function (b) { return b.count === d.maxCount; }));
    var cum = 0; d.median = first;
    for (i = 1; i < h.length; i++) { cum += h[i]; if (cum >= detected / 2) { d.median = i; break; } }
    cum = 0; d.cap = last;
    for (i = 1; i < h.length; i++) { cum += h[i]; if (cum >= detected * 0.97) { d.cap = i; break; } }
    var nb = d.bins.length, pts = d.bins.map(function (b, q) { return [(nb === 1 ? 36 : (q / (nb - 1)) * 72), 22 - (b.count / d.maxCount) * 20]; });
    d.sparkLine = pts.map(function (pt, q) { return (q ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1); }).join(' ');
    d.sparkArea = d.sparkLine + ' L72 24 L0 24 Z';
  }
  // every block on the ranch for one scan date, stitched into one data set ("rows" are blocks)
  ranchAt(r, di) {
    var self = this, rc = this.curCrop();
    var key = 'R' + r + '-' + di + '-' + rc;
    if (!this._C) this._C = {};
    if (this._C[key]) return this._C[key];
    var all0 = this.ranches()[r].blocks, idx = all0.map(function (_, b) { return b; }).filter(function (b) { return self.cropOf(r, b) === rc; });
    var names = idx.map(function (b) { return all0[b]; });
    var B = idx.map(function (b) { return self.dataAt(r, b, di); }), N = B.length, BP = B[0].POINTS, P = BP * N, i;
    var cat = function (get, Type) { var out = new Type(P); B.forEach(function (x, bi) { out.set(get(x), bi * BP); }); return out; };
    var stitch = function (get) {
      var d0 = get(B[0]), d = { id: d0.id, parent: d0.parent, name: d0.name, noun: d0.noun, color: d0.color, W: d0.W, hist: [0] };
      B.forEach(function (x) {
        var h = get(x).hist;
        for (var j = 1; j < h.length; j++) { while (d.hist.length <= j) d.hist.push(0); d.hist[j] += h[j]; }
      });
      d.vals = cat(function (x) { return get(x).vals; }, Int16Array);
      self.finish(d, P);
      return d;
    };
    var DET = B[0].DET.map(function (d0, qi) { return stitch(function (x) { return x.DET[qi]; }); });
    var EARLY = {};
    Object.keys(B[0].EARLY).forEach(function (ek) { EARLY[ek] = stitch(function (x) { return x.EARLY[ek]; }); });
    var CLS = {};
    Object.keys(B[0].CLS || {}).forEach(function (ck) { CLS[ck] = B[0].CLS[ck].map(function (_, k) { return stitch(function (x) { return x.CLS[ck][k]; }); }); });
    var all = cat(function (x) { return x.all; }, Float32Array);
    var ROWI = new Int16Array(P); for (i = 0; i < P; i++) ROWI[i] = Math.floor(i / BP);
    var S0 = B[0].SEC;
    var sum = function (k) { var o = S0[k].map(function () { return 0; }); B.forEach(function (x) { x.SEC[k].forEach(function (c, j) { o[j] += c; }); }); return o; };
    var SEC = S0.len ? { len: sum('len'), hue: sum('hue'), dia: sum('dia'), hueFill: S0.hueFill, uniSizes: S0.uniSizes, uni: S0.uni, pts: {} } : { pts: {} };
    Object.keys(S0.pts).forEach(function (v) { SEC.pts[v] = cat(function (x) { return x.SEC.pts[v]; }, Int16Array); });
    if (S0.gv) {
      SEC.gv = {};
      Object.keys(S0.gv).forEach(function (v) {
        var g0 = S0.gv[v], g = { counts: g0.counts.map(function () { return 0; }), stack: g0.stack ? g0.stack.map(function (r) { return r.map(function () { return 0; }); }) : null };
        B.forEach(function (x) {
          var gx = x.SEC.gv[v];
          gx.counts.forEach(function (c, j) { g.counts[j] += c; });
          if (g.stack) gx.stack.forEach(function (r, ri) { r.forEach(function (c, j) { g.stack[ri][j] += c; }); });
        });
        SEC.gv[v] = g;
      });
    }
    var srt = Array.prototype.slice.call(all).sort(function (a, b) { return a - b; }), plants = 0;
    B.forEach(function (x) { plants += x.LOC.plants; });
    this._C[key] = { POINTS: P, ROWS: N, BP: BP, DET: DET, EARLY: EARLY, CLS: CLS, U: B[0].U, V: B[0].V, ROWI: ROWI, all: all, SEC: SEC, names: names, isRanch: true,
      LOC: { plants: plants, ang: -0.14 }, allMin: srt[0], allCap: srt[Math.floor(P * 0.97)] || 1 };
    return this._C[key];
  }
  dataAt(r, b, di) {
    if (b < 0) return this.ranchAt(r, di);
    var key = r + '-' + b + '-' + di;
    if (!this._C) this._C = {};
    if (this._C[key]) return this._C[key];
    var self = this, LOC = this.loc(r, b);
    var POINTS = 2856, ROWS = 15;
    var CFG = this.cropCfg(this.cropOf(r, b));
    var DET = !CFG.grape ? CFG.det.map(function (d) { return Object.assign({}, d, { hist: d.hist.slice() }); }) : [
      { id: 'bud', name: 'Buds', noun: 'buds', color: '#FFC836', W: 1, seed: 11,
        hist: [0,73,145,190,272,282,275,301,226,212,185,165,111,78,67,59,41,40,28,23,13,9,8,3,2,4,1,3,1,2,1,0,1,0,1] },
      { id: 'shoot', name: 'Shoots', noun: 'shoots', color: '#FF91D5', W: 2, seed: 23,
        hist: [0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,1,1,2,0,1,2,7,5,4,6,3,7,7,10,12,12,14,18,16,25,32,28,58,51,56,56,63,78,70,98,102,104,118,103,138,103,121,112,122,112,115,124,109,88,94,62,68,69,44,46,38,26,26,12,10,9,12,9,4,2,0,2,1,2,1,1,1] },
      { id: 'cluster', name: 'Clusters', noun: 'clusters', color: '#33B433', W: 1, seed: 37,
        hist: [0,228,51,16,9,4,5,2,4,2,1] },
      { id: 'berry', name: 'Berries', noun: 'berries', color: '#C761F6', W: 2, seed: 53,
        hist: [0,5,9,13,17,18,23,21,19,26,26,28,24,25,22,26,21,25,19,18,20,21,15,14,16,14,14,11,11,12,7,8,10,9,6,10,1,9,7,2,2,1,6,8,1,5,2,2,1,3,2,3,2,2,1,1,1,1,1,1,1,1,1,1] },
      { id: 'eshoot', parent: 'shoot', name: 'Early shoots', noun: 'early shoots', color: '#FF91D5', W: 1, seed: 29,
        hist: [0,625,624,403,313,206,132,71,25,18,8,3,1,2,0,0,1] },
      { id: 'ecluster', parent: 'cluster', name: 'Early clusters', noun: 'early clusters', color: '#33B433', W: 2, seed: 41,
        hist: [0,1,7,6,8,12,17,25,12,43,38,46,80,87,93,109,124,130,140,146,155,125,146,121,135,124,123,119,90,73,66,69,57,43,41,42,22,32,20,20,12,11,12,11,11,13,11,6,5,5,2,1,1,2,0,3,1,0,0,1,0,1] }
    ];
    function rng(seed) {
      var a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    // location and scan date reshape the latest-scan histograms (stand-in history)
    DET.forEach(function (d, qi) {
      var f = self.scanF(d, 'count')[di], kk = LOC.k[qi] == null ? LOC.k[d.parent === 'shoot' ? 1 : 2] : LOC.k[qi], h2 = [0], i;
      for (i = 1; i < d.hist.length; i++) {
        var c = Math.round(d.hist[i] * kk), v = Math.round(i * f);
        if (!c || v < 1) continue;
        while (h2.length <= v) h2.push(0);
        h2[v] += c;
      }
      d.hist = h2; d.seed += LOC.seed;
    });
    // point positions along rows (u along the row, v across rows)
    var U = new Float32Array(POINTS), V = new Float32Array(POINTS), ROWI = new Int16Array(POINTS), k = 0;
    var jit = rng(5);
    for (var r = 0; r < ROWS; r++) {
      var n = 190 + (r < 6 ? 1 : 0);
      for (var j = 0; j < n; j++) {
        U[k] = j / (n - 1); ROWI[k] = r;
        V[k] = r / (ROWS - 1) + (jit() - 0.5) * 0.012;
        k++;
      }
    }
    var all = new Float32Array(POINTS);
    DET.forEach(function (d) {
      var h = d.hist, detected = 0, total = 0, i;
      for (i = 1; i < h.length; i++) { detected += h[i]; total += h[i] * i; }
      d.detected = detected; d.total = total; d.zeros = POINTS - detected;
      // sorted values: zeros first, then every detected count ascending
      var sorted = new Int16Array(POINTS), p = d.zeros;
      for (i = 1; i < h.length; i++) for (var c = 0; c < h[i]; c++) sorted[p++] = i;
      // smooth pseudo-spatial field so neighbours look alike on the map
      var R = rng(d.seed), comps = [];
      for (i = 0; i < 4; i++) comps.push({ fx: 0.6 + R() * 2.6, fy: 0.4 + R() * 1.8, ph: R() * 6.283, a: 1 / (i + 1) });
      var field = new Float32Array(POINTS), order = [];
      for (i = 0; i < POINTS; i++) {
        var f = 0;
        for (var m = 0; m < 4; m++) f += comps[m].a * Math.sin(6.283 * (comps[m].fx * U[i] + comps[m].fy * V[i]) + comps[m].ph);
        field[i] = f + (R() - 0.5) * 0.9;
        order.push(i);
      }
      order.sort(function (x, y) { return field[x] - field[y]; });
      d.vals = new Int16Array(POINTS);
      for (i = 0; i < POINTS; i++) { d.vals[order[i]] = sorted[i]; }
      if (!d.parent) for (i = 0; i < POINTS; i++) all[i] += d.vals[i];
      // bins
      var first = 1; while (first < h.length && !h[first]) first++;
      if (!detected) { first = 1; h = [0, 0]; }
      var last = h.length - 1;
      var start = d.W === 1 ? first : first - (first % d.W);
      d.bins = [];
      for (var lo = start; lo <= last; lo += d.W) {
        var cnt = 0;
        for (i = lo; i < lo + d.W && i < h.length; i++) cnt += h[i];
        d.bins.push({ lo: lo, hi: lo + d.W - 1, count: cnt });
      }
      d.start = start; d.min = first; d.max = last;
      d.maxCount = Math.max.apply(null, d.bins.map(function (b) { return b.count; })) || 1;
      d.peakIdx = Math.max(0, d.bins.findIndex(function (b) { return b.count === d.maxCount; }));
      var cum = 0; d.median = first;
      for (i = 1; i < h.length; i++) { cum += h[i]; if (cum >= detected / 2) { d.median = i; break; } }
      cum = 0; d.cap = last;
      for (i = 1; i < h.length; i++) { cum += h[i]; if (cum >= detected * 0.97) { d.cap = i; break; } }
      // sparkline
      var nb = d.bins.length, pts = d.bins.map(function (b, q) {
        return [(nb === 1 ? 36 : (q / (nb - 1)) * 72), 22 - (b.count / d.maxCount) * 20];
      });
      d.sparkLine = pts.map(function (pt, q) { return (q ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1); }).join(' ');
      d.sparkArea = d.sparkLine + ' L72 24 L0 24 Z';
    });
    if (CFG.grape) { var SH = self.seasonHideAt(r, b); DET.forEach(function (d) { if (!SH[d.id]) return; if (!d.parent) for (var z = 0; z < POINTS; z++) all[z] -= d.vals[z]; d.vals = new Int16Array(POINTS); d.hist = [0]; self.finish(d, POINTS); }); }
    var s = Array.prototype.slice.call(all).sort(function (a, b) { return a - b; });
    // secondary measurements
    var SEC = {};
    // shoot length: 1-inch buckets 1..24, then everything longer
    SEC.len = [6,483,5730,6371,4050,3179,2446,2055,1735,2112,2795,4236,5741,8331,12584,14287,14065,11441,8582,7688,6742,5549,4824,3765,18528];
    var lf = CFG.grape ? self.scanF(DET[1], 'len')[di] : 1;
    if (lf != null && lf !== 1) {
      var l2 = []; for (var li = 0; li < 25; li++) l2.push(0);
      SEC.len.forEach(function (c, i) { l2[Math.max(0, Math.min(24, Math.round((i + 1) * lf) - 1))] += c; });
      SEC.len = l2;
    }
    // berry colour: berries per 20-degree slice of hue, with the average colour in each slice
    SEC.hue = [39,0,0,18,11571,668,112,16,7,0,28,46,9,2,0,0,0,0];
    SEC.hueFill = ['#ffd0c8',null,null,'#eaff9d','#c5ff91','#c2ffae','#c0ffc6','#cbffe3','#d3fff4',null,'#c7e2ff','#a7b8ff','#d9d3ff','#e4ceff',null,null,null,null];
    // berry diameter: EXAMPLE shape over 8/16..22/16 inch, scaled to the berry total
    var dw = [], ds = 0, q;
    for (q = 8; q <= 22; q++) { var wq = Math.exp(-Math.pow(q - 14.5, 2) / (2 * 2.4 * 2.4)); dw.push(wq); ds += wq; }
    SEC.dia = dw.map(function (x) { return Math.round(12516 * x / ds); });
    SEC.dia[6] += 12516 - SEC.dia.reduce(function (a, b) { return a + b; }, 0);
    var df = CFG.grape ? self.scanF(DET[3], 'dia')[di] : 1;
    if (df != null && df !== 1) {
      var shift = Math.round((1 - df) * 14), d2 = SEC.dia.map(function () { return 0; });
      SEC.dia.forEach(function (c, i) { d2[Math.max(0, i - shift)] += c; });
      SEC.dia = d2;
    }
    // cluster uniformity: EXAMPLE share of clusters by uniformity level and size
    SEC.uniSizes = [8,9,10,11,12,13,14,15,16,17,18,19,20,21,22];
    SEC.uni = [[50,[74.9,68.0,64.4,56.4,51.9,41.6,29.4,23.3,13.0,9.3,5.1,3.3,2.8,2.2,2.0]],[60,[64.3,55.6,51.3,42.5,38.0,28.5,18.8,14.4,7.6,5.4,2.9,1.9,1.7,1.3,1.2]],[70,[51.2,42.0,37.8,30.0,26.2,19.0,12.3,9.5,5.1,3.7,2.1,1.5,1.3,1.0,0.9]],[80,[38.6,30.8,27.4,21.5,18.8,13.8,9.2,7.2,4.2,3.1,1.9,1.3,1.2,0.9,0.9]],[90,[26.7,21.4,19.2,15.4,13.7,10.5,7.4,5.9,3.6,2.8,1.8,1.3,1.1,0.9,0.8]],[100,[24.1,19.7,17.9,14.6,13.1,10.1,7.2,5.9,3.6,2.8,1.8,1.3,1.1,0.9,0.8]]];
    // per-point stand-ins for the secondary measurements, so the map can follow the open view
    function smoothOrder(seed) {
      var R = rng(seed), comps = [], field = new Float32Array(POINTS), order = [], i, m;
      for (i = 0; i < 4; i++) comps.push({ fx: 0.6 + R() * 2.6, fy: 0.4 + R() * 1.8, ph: R() * 6.283, a: 1 / (i + 1) });
      for (i = 0; i < POINTS; i++) {
        var f = 0;
        for (m = 0; m < 4; m++) f += comps[m].a * Math.sin(6.283 * (comps[m].fx * U[i] + comps[m].fy * V[i]) + comps[m].ph);
        field[i] = f + (R() - 0.5) * 0.9; order.push(i);
      }
      order.sort(function (x, y) { return field[x] - field[y]; });
      return order;
    }
    function spread(d, weights, seed) {
      var ord = smoothOrder(seed).filter(function (i) { return d.vals[i] > 0; });
      var n = ord.length, tot = 0, out = new Int16Array(POINTS), cum = 0, k = 0, c;
      for (c = 0; c < POINTS; c++) out[c] = -1;
      for (c = 0; c < weights.length; c++) tot += weights[c];
      for (c = 0; c < weights.length; c++) {
        cum += weights[c];
        var end = Math.round(n * cum / tot);
        while (k < end) out[ord[k++]] = c;
      }
      return out;
    }
    var uniFlat = [];
    SEC.uni.forEach(function (r) { r[1].forEach(function (v) { uniFlat.push(v); }); });
    SEC.pts = !CFG.grape ? {} : { len: spread(DET[1], SEC.len, 71), uni: spread(DET[2], uniFlat, 109), dia: spread(DET[3], SEC.dia, 83), color: spread(DET[3], SEC.hue, 97) };
    if (!CFG.grape) {
      // bucketed example measurements, scaled to each detection's total
      SEC = { pts: {}, gv: {} };
      var gvKeys = Object.keys(CFG.defs).sort(function (a, b) { return (CFG.defs[a].fromStack ? 1 : 0) - (CFG.defs[b].fromStack ? 1 : 0); });
      gvKeys.forEach(function (v) {
        var g = CFG.defs[v], dd = DET[g.det], tot = dd.total, out;
        if (g.fromStack) {
          var src = SEC.gv[g.fromStack];
          out = { counts: src.stack.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); }), stack: null };
        } else {
          var ssum = g.share.reduce(function (a, b) { return a + b; }, 0);
          var counts = g.share.map(function (x) { return Math.round(tot * x / ssum); });
          out = { counts: counts, stack: null };
          if (g.mix) out.stack = g.series.map(function (sr, ri) { return counts.map(function (cq, q) { var m = g.mix[q], ms = m.reduce(function (a, b) { return a + b; }, 0); return Math.round(cq * m[ri] / ms); }); });
          if (out.stack) out.counts = counts.map(function (cq, q) { var t = 0; out.stack.forEach(function (r) { t += r[q]; }); return t; });
        }
        SEC.gv[v] = out;
        SEC.pts[v] = spread(dd, out.counts, g.seed + LOC.seed);
        if (g.mix) {
          // each image's berries also carry a colour class, drawn from its size bucket's colour mix
          var pc = new Int16Array(POINTS), pr = rng(g.seed + 7 + LOC.seed), sp = SEC.pts[v];
          for (var pi = 0; pi < POINTS; pi++) {
            pc[pi] = -1; if (sp[pi] < 0) continue;
            var mm = g.mix[sp[pi]], mt = mm.reduce(function (a, b) { return a + b; }, 0), rr = pr() * mt, acc = 0;
            for (var mk = 0; mk < mm.length; mk++) { acc += mm[mk]; if (rr < acc) { pc[pi] = mk; break; } }
            if (pc[pi] < 0) pc[pi] = mm.length - 1;
          }
          SEC.pts[v + ':c'] = pc;
        }
      });
    }
    var EARLY = {};
    DET.forEach(function (d) { if (d.parent) EARLY[d.parent] = d; });
    // per-image class counts (e.g. open / closed / petalfall flowers in each image)
    var CLS = {};
    if (!CFG.grape && CFG.countStack) DET.forEach(function (d) {
      var CS = CFG.countStack[d.id]; if (!CS) return;
      var n = CS.series.length, cr = rng(d.seed + 313), arr = CS.series.map(function () { return new Int16Array(POINTS); });
      for (var i = 0; i < POINTS; i++) {
        var v = d.vals[i]; if (v <= 0) continue;
        var t = d.max > d.min ? (v - d.min) / (d.max - d.min) : 0, w = CS.lo.map(function (x, k) { return x + (CS.hi[k] - x) * t; }), ws = 0, k, left = v;
        for (k = 0; k < n; k++) ws += w[k];
        for (k = 0; k < n; k++) { var c = Math.floor(v * w[k] / ws); arr[k][i] = c; left -= c; }
        while (left > 0) { var rr = cr() * ws, acc = 0; for (k = 0; k < n; k++) { acc += w[k]; if (rr < acc) break; } arr[Math.min(k, n - 1)][i]++; left--; }
      }
      CLS[d.id] = CS.series.map(function (sr, k) {
        var dk = { id: d.id + '_' + k, name: sr[0] + ' ' + d.noun, noun: sr[0].toLowerCase() + ' ' + d.noun, color: sr[1], W: d.W, hist: [0], vals: arr[k] };
        for (var q = 0; q < POINTS; q++) { var x = arr[k][q]; if (x > 0) { while (dk.hist.length <= x) dk.hist.push(0); dk.hist[x]++; } }
        self.finish(dk, POINTS);
        return dk;
      });
    });
    this._C[key] = { POINTS: POINTS, ROWS: ROWS, DET: DET.filter(function (d) { return !d.parent; }), EARLY: EARLY, CLS: CLS, U: U, V: V, ROWI: ROWI, all: all, SEC: SEC, LOC: LOC, allMin: s[0], allCap: s[Math.floor(POINTS * 0.97)] || 1 };
    return this._C[key];
  }

  st() {
    if (!this._preDone) { this._preDone = true; this._pre = this.buildPreset(); }
    var s = Object.assign({}, this._pre, this.state || {});
    return { open: s.open == null ? null : s.open, unit: s.unit || 3, hover: s.hover == null ? null : s.hover, pin: s.pin == null ? null : s.pin, sel: s.sel && s.sel.length === 2 ? s.sel : null, min: s.min == null ? this.props.device === 'mobile' : !!s.min, view: s.view || 'count', scope: s.scope === 'rows' && !s.cmp ? 'rows' : 'block', r: s.r || 0, b: s.b == null ? (s.r ? 0 : this.homeBlock()) : s.b, lastB: s.lastB == null ? (s.r ? 0 : this.homeBlock()) : s.lastB, di: s.di == null ? 4 : s.di, menu: s.menu || null, cmp: false, names: s.names || {}, panelStyle: ({ glass: 1, blur: 1, translucent: 1 })[s.panelStyle] ? s.panelStyle : 'solid', solo: s.solo == null ? null : s.solo, infoEdit: !!s.infoEdit, infoWarn: !!s.infoWarn, geo: s.geo || {}, offM: !!s.offM && !s.offE, offE: !!s.offE, ca: (typeof s.ca === 'number' && s.ca !== (s.di == null ? 4 : s.di)) ? s.ca : ((s.di == null ? 4 : s.di) > 0 ? (s.di == null ? 4 : s.di) - 1 : 1), cmpMap: s.cmpMap === 'a' || s.cmpMap === 'diff' ? s.cmpMap : 'b', tbl: !!s.tbl, big: !!s.big, pf: s.pf || null, mapMode: s.mapMode === 'hex' || s.mapMode === 'grid' ? s.mapMode : 'points', vOpen: !!s.vOpen, zoom: s.zoom || 1, base: s.base === 'simple' ? 'simple' : 'aerial', sizes: s.sizes || {}, tool: s.tool === 'comment' && (s.phase || this.props.phase || 'near') === 'near' ? 'point' : (s.tool || 'point'), fOpen: !!s.fOpen, hide: s.hide || {}, hideEmpty: !!s.hideEmpty, area: s.area || null, polyN: s.polyN || 0, pend: s.pend || null, comments: s.comments || [], pt: typeof s.pt === 'number' ? s.pt : null, mOn: s.mOn !== false, mHide: s.mHide || {}, bri: typeof s.bri === 'number' ? s.bri : null, res: ({ hd: 1, low: 1 })[s.res] ? s.res : 'default', itab: s.itab || 'count', tabPart: s.tabPart || {}, copied: s.copied || null, hob: s.hob || null, phase: s.phase || null, vizMode: s.vizMode || null, hideTiles: !!s.hideTiles, playing: !!s.playing && typeof s.pt === 'number', mag: s.mag == null ? 3 : s.mag, dTbl: !!s.dTbl, mTbl: s.mTbl || {}, hseg: s.hseg == null ? null : s.hseg, hbar: s.hbar || null, bsel: s.bsel || null, bh: s.bh == null ? null : s.bh, bTbl: !!s.bTbl };
  }

  viewFor(d, v) {
    var V = d && this.cropCfg().views[d.id];
    if (!V) return 'count';
    for (var i = 0; i < V.length; i++) if (V[i][0] === v) return v;
    return V[0][0];
  }
  // one value per row for the given view, plus the same value over the whole block
  rowVals(d, view, F, D0) {
    var D = D0 || this.subsetOf(this.data()), sec = view === 'count' ? null : D.SEC.pts[view], GD = this.cropCfg().defs[view];
    var sum = [], n = [], i, r, R = D.ROWS;
    for (r = 0; r <= R; r++) { sum.push(0); n.push(0); }
    for (i = 0; i < D.POINTS; i++) {
      var x = null, c = sec ? sec[i] : 0;
      if (view === 'count') x = d.vals[i] * F;
      else if (c < 0) x = null;
      else if (GD) x = GD.kind === 'cat' ? (c === GD.rowShare ? 100 : 0) : GD.mid[c];
      else if (view === 'len') x = c < 24 ? c + 1 : null;
      else if (view === 'dia') x = c + 8;
      else if (view === 'uni') x = 50 + 10 * Math.floor(c / 15);
      else x = c >= 3 && c <= 7 ? 100 : 0;
      if (x == null) continue;
      r = D.ROWI[i];
      sum[r] += x; n[r]++; sum[R] += x; n[R]++;
    }
    var out = [];
    for (r = 0; r < R; r++) out.push(n[r] ? sum[r] / n[r] : null);
    return { rows: out, block: n[R] ? sum[R] / n[R] : 0, n: n.slice(0, R) };
  }
  scans() { return ['May 12', 'Jun 9', 'Jul 14', 'Aug 11', 'Sep 14']; }
  // stand-in history: each earlier scan as a fraction of the latest one (null = not measured yet)
  scanF(d, view) {
    var F = {
      'bud:count': [1.9, 1.6, 1.3, 1.1, 1], 'shoot:count': [0.35, 0.62, 0.84, 0.95, 1],
      'cluster:count': [0, 0.2, 0.55, 0.85, 1], 'berry:count': [0, 0, 0.3, 0.7, 1],
      'eshoot:count': [3.2, 2.4, 1.6, 1.2, 1], 'ecluster:count': [0.2, 1.6, 1.5, 1.2, 1],
      len: [0.3, 0.55, 0.78, 0.92, 1], dia: [null, null, 0.55, 0.8, 1], uni: [null, 0.8, 0.88, 0.95, 1], color: [null, null, 1, 1, 1]
    };
    return F[d.id + ':' + view] || F[view] || [0.55, 0.7, 0.82, 0.93, 1];
  }
  scanVals(d, view, F) {
    var st = this.st(), DL = this.dataAt(st.r, st.b, this.scans().length - 1);
    var dl = DL.DET.concat(Object.keys(DL.EARLY).map(function (ek) { return DL.EARLY[ek]; })).filter(function (x) { return x.id === d.id; })[0];
    DL = this.subsetOf(DL);
    dl = DL.DET.concat(Object.keys(DL.EARLY).map(function (ek) { return DL.EARLY[ek]; })).filter(function (x) { return x.id === d.id; })[0];
    var b = this.rowVals(dl, view, F, DL).block;
    return { rows: this.scanF(d, view).map(function (x) { return x == null ? null : b * x; }), block: b };
  }
  // count bins shared by a detection and its early classification (same axis, stacked)
  countBins(D, d) {
    if (d._cb) return d._cb;
    var e = D.EARLY[d.id];
    if (!e) { d._cb = d.bins.map(function (b) { return { lo: b.lo, hi: b.hi, count: b.count, early: 0 }; }); return d._cb; }
    var W = d.W, lo0 = Math.min(d.detected ? d.min : 1e9, e.detected ? e.min : 1e9), hi0 = Math.max(d.detected ? d.max : 1, e.detected ? e.max : 1);
    if (lo0 === 1e9) lo0 = 1;
    var out = [], lo, i;
    for (lo = W === 1 ? lo0 : lo0 - (lo0 % W); lo <= hi0; lo += W) {
      var c = 0, x = 0;
      for (i = lo; i < lo + W; i++) { c += d.hist[i] || 0; x += e.hist[i] || 0; }
      out.push({ lo: Math.max(1, lo), hi: lo + W - 1, count: c, early: x });
      if (out.length === 1) out.start = lo;
    }
    d._cb = out; return out;
  }
  // the panel's data set when an area (a row or a drawn shape) is selected: same shape, only those images
  subsetOf(D0) {
    var m = this._mask;
    if (!m || m.length !== D0.POINTS) return D0;
    if (D0._sub && D0._sub.key === this._maskKey) return D0._sub.data;
    var self = this, idx = [], i, k;
    for (i = 0; i < m.length; i++) if (m[i]) idx.push(i);
    var n = idx.length;
    if (!n) return D0;
    var pick = function (arr, Type) { var o = new Type(n); for (var q = 0; q < n; q++) o[q] = arr[idx[q]]; return o; };
    var mk = function (d0) {
      var d = { id: d0.id, parent: d0.parent, name: d0.name, noun: d0.noun, color: d0.color, W: d0.W, hist: [0] };
      d.vals = pick(d0.vals, Int16Array);
      for (var q = 0; q < n; q++) { var v = d.vals[q]; if (v > 0) { while (d.hist.length <= v) d.hist.push(0); d.hist[v]++; } }
      self.finish(d, n);
      return d;
    };
    var S0 = D0.SEC, SEC = S0.len ? { hueFill: S0.hueFill, uniSizes: S0.uniSizes, uni: S0.uni, pts: {} } : { pts: {} };
    Object.keys(S0.pts).forEach(function (v) { SEC.pts[v] = pick(S0.pts[v], Int16Array); });
    if (S0.gv) {
      SEC.gv = {};
      Object.keys(S0.gv).forEach(function (v) {
        var g0 = S0.gv[v], a = S0.pts[v], b = SEC.pts[v], full = g0.counts.map(function () { return 0; }), sub = full.slice();
        for (k = 0; k < a.length; k++) if (a[k] >= 0) full[a[k]]++;
        for (k = 0; k < b.length; k++) if (b[k] >= 0) sub[b[k]]++;
        var sc = function (c, q) { return full[q] ? Math.round(c * sub[q] / full[q]) : 0; };
        SEC.gv[v] = { counts: g0.counts.map(sc), stack: g0.stack ? g0.stack.map(function (r) { return r.map(sc); }) : null };
      });
    }
    (S0.len ? [['len', 'len'], ['dia', 'dia'], ['hue', 'color']] : []).forEach(function (pr) {
      var full = S0[pr[0]].map(function () { return 0; }), sub = full.slice(), a = S0.pts[pr[1]], b = SEC.pts[pr[1]];
      for (k = 0; k < a.length; k++) if (a[k] >= 0) full[a[k]]++;
      for (k = 0; k < b.length; k++) if (b[k] >= 0) sub[b[k]]++;
      SEC[pr[0]] = S0[pr[0]].map(function (c, q) { return full[q] ? Math.round(c * sub[q] / full[q]) : 0; });
    });
    var all = pick(D0.all, Float32Array), srt = Array.prototype.slice.call(all).sort(function (x, y) { return x - y; });
    var data = { POINTS: n, ROWS: D0.ROWS, BP: D0.BP, DET: D0.DET.map(mk), EARLY: (function () { var e = {}; Object.keys(D0.EARLY).forEach(function (ek) { e[ek] = mk(D0.EARLY[ek]); }); return e; })(),
      CLS: (function () { var e = {}; Object.keys(D0.CLS || {}).forEach(function (ck) { e[ck] = D0.CLS[ck].map(mk); }); return e; })(),
      U: D0.U, V: D0.V, ROWI: pick(D0.ROWI, Int16Array), all: all, SEC: SEC, LOC: D0.LOC, names: D0.names, isRanch: D0.isRanch, isSub: true,
      allMin: srt[0], allCap: srt[Math.floor(n * 0.97)] || 1 };
    D0._sub = { key: this._maskKey, data: data };
    return data;
  }
  setArea(mask, label, poly) {
    var n = 0, i;
    for (i = 0; i < mask.length; i++) if (mask[i]) n++;
    this._poly = [];
    if (!n) { this._mask = null; this.setState({ area: null, polyN: 0 }); return; }
    this._mask = mask; this._maskKey = (this._maskKey || 0) + 1;
    this.setState({ area: { label: label, n: n, poly: poly || null, key: this._maskKey }, polyN: 0, pt: null, hover: null, pin: null, sel: null, min: false });
  }
  finishPoly() {
    var P = this._poly || [], H = this._hitTest;
    if (P.length < 3 || !H) return;
    var S = P.map(H.P0), mask = new Uint8Array(H.n), i, a, b;
    for (i = 0; i < H.n; i++) {
      var q = H.PT(i), x = q[0], y = q[1], inside = false;
      for (a = 0, b = S.length - 1; a < S.length; b = a++) {
        if ((S[a][1] > y) !== (S[b][1] > y) && x < (S[b][0] - S[a][0]) * (y - S[a][1]) / (S[b][1] - S[a][1]) + S[a][0]) inside = !inside;
      }
      if (inside) mask[i] = 1;
    }
    this.setArea(mask, 'Drawn area', P.slice());
  }
  setZoom(z, cx, cy) {
    var cur = this.st().zoom, zc = this._zc || [0, 0];
    z = Math.max(0.5, Math.min(8, z));
    if (Math.abs(z - 1) < 0.03) z = 1;
    var ax = cx == null ? zc[0] : cx, ay = cy == null ? zc[1] : cy, tx = this._tx || 0, ty = this._ty || 0;
    // keep the map point under (ax, ay) where it is
    this._tx = ax - zc[0] - (ax - zc[0] - tx) * z / cur;
    this._ty = ay - zc[1] - (ay - zc[1] - ty) * z / cur;
    this.setState({ zoom: z });
  }
  // starting state for the annotated handoff boards (Tweaks > Handoff state); "none" is the live prototype
  buildPreset() {
    var name = (this.props && this.props.preset) || 'none', self = this;
    var base = this.dataAt(0, 0, 4), n = base.POINTS, mask, i, cnt = 0;
    var P = {
      overview: {}, open: { open: 1, sel: [20, 27] }, secondary: { open: 3, view: 'color' }, table: { open: 1, view: 'len', tbl: true },
      rows: { open: 1, scope: 'rows', pin: 6 }, scans: { open: 2, scope: 'scans', pin: 2 }, ranch: { b: -1, open: 1, scope: 'rows', pin: 2 },
      point: { pt: 1235 }, hexes: { mapMode: 'hex', vOpen: true, open: 0 }, filters: { fOpen: true, hide: { cluster: true }, hideEmpty: true }
    };
    if (name === 'row') {
      mask = new Uint8Array(n);
      for (i = 0; i < n; i++) if (base.ROWI[i] === 6) { mask[i] = 1; cnt++; }
      this._mask = mask; this._maskKey = 1;
      return { tool: 'row', area: { label: 'Row 7', n: cnt, poly: null, key: 1 } };
    }
    if (name === 'area') {
      var poly = [[0.28, 0.16], [0.7, 0.24], [0.76, 0.78], [0.36, 0.84]], a, b;
      mask = new Uint8Array(n);
      for (i = 0; i < n; i++) {
        var x = base.U[i], y = base.V[i], inside = false;
        for (a = 0, b = poly.length - 1; a < poly.length; b = a++) {
          if ((poly[a][1] > y) !== (poly[b][1] > y) && x < (poly[b][0] - poly[a][0]) * (y - poly[a][1]) / (poly[b][1] - poly[a][1]) + poly[a][0]) inside = !inside;
        }
        if (inside) { mask[i] = 1; cnt++; }
      }
      this._mask = mask; this._maskKey = 1;
      return { tool: 'poly', open: 0, area: { label: 'Drawn area', n: cnt, poly: null, polyUV: poly, key: 1 } };
    }
    return P[name] || {};
  }
  // bins on one shared axis for the same detection on two dates (b = current date, a = the earlier one)
  pairBins(d, dA) {
    var W = d.W, lo0 = Math.min(d.detected ? d.min : 1e9, dA.detected ? dA.min : 1e9), hi0 = Math.max(d.detected ? d.max : 1, dA.detected ? dA.max : 1);
    if (lo0 === 1e9) lo0 = 1;
    var out = [], lo, i;
    for (lo = W === 1 ? lo0 : lo0 - (lo0 % W); lo <= hi0; lo += W) {
      var c = 0, x = 0;
      for (i = lo; i < lo + W; i++) { c += d.hist[i] || 0; x += dA.hist[i] || 0; }
      out.push({ lo: Math.max(1, lo), hi: lo + W - 1, count: c, a: x });
    }
    return out;
  }
  hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  mix(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
  ramp(color) {
    if (!color) return { lo: [44, 74, 58], hi: [241, 245, 154] };
    var c = this.hex(color);
    return { lo: this.mix(c, [21, 27, 23], 0.68), hi: this.mix(c, [255, 255, 255], 0.5) };
  }
  rgb(a) { return 'rgb(' + a[0] + ',' + a[1] + ',' + a[2] + ')'; }

  draw() {
    var cv = this._cv || document.querySelector('canvas[data-map]');
    if (!cv) return;
    var w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    var D = this.data(), s = this.st();
    var DAf = s.cmp ? this.dataAt(s.r, s.b, s.ca) : null;
    if (s.cmp && s.cmpMap === 'a') D = DAf;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#161616'; ctx.fillRect(0, 0, w, h);

    var wide = w > 900, pw = wide ? (s.big ? Math.min(792, w * 0.55) : 532) : 0;
    var left = (this.props.panelSide || 'left') === 'left';
    var ax = left ? pw : 0, aw = w - pw;
    var frames = [], BP = D.BP || D.POINTS, fi;
    if (!D.isRanch) {
      var L1 = Math.min(aw * (wide ? 0.76 : 0.86), 980);
      frames.push({ cx: ax + aw / 2, cy: wide ? h / 2 : 118 + (h - 118 - 160) / 2, L: L1, H: Math.min(h * (wide ? 0.56 : 0.3), L1 * 0.6) });
    } else {
      var N = D.ROWS, cols = Math.ceil(Math.sqrt(N)), rws = Math.ceil(N / cols);
      var top = wide ? 30 : 118, areaH = h - top - (wide ? 100 : 170), cw = aw / cols, chh = areaH / rws;
      for (fi = 0; fi < N; fi++) {
        var cI = fi % cols, rI = Math.floor(fi / cols), inRow = rI === rws - 1 ? N - cols * (rws - 1) : cols;
        var sc = 0.84 + 0.16 * Math.abs(Math.sin(fi * 2.1 + 1));
        var Lb = Math.min(cw * 0.72, 520) * sc;
        frames.push({ cx: ax + (aw - inRow * cw) / 2 + cw * (cI + 0.5), cy: top + chh * (rI + 0.5), L: Lb, H: Math.min(chh * 0.5, Lb * 0.6) });
      }
    }
    var zc = [ax + aw / 2, h / 2], zz = s.zoom, tx = this._tx || 0, ty = this._ty || 0;
    this._zc = zc;
    for (fi = 0; fi < frames.length; fi++) {
      frames[fi].cx = zc[0] + (frames[fi].cx - zc[0]) * zz + tx; frames[fi].cy = zc[1] + (frames[fi].cy - zc[1]) * zz + ty;
      frames[fi].L *= zz; frames[fi].H *= zz;
    }
    var L = frames[0].L;
    var ang = D.LOC.ang, ca = Math.cos(ang), sa = Math.sin(ang);
    function P(u, v, bi) { var f = frames[bi || 0]; return [f.cx + (u - 0.5) * f.L * ca - (v - 0.5) * f.H * sa, f.cy + (u - 0.5) * f.L * sa + (v - 0.5) * f.H * ca]; }
    function PT(i) { var j = i % BP; return P(D.U[j], D.V[j], (i - j) / BP); }
    var f0 = frames[0];
    this._hitTest = { PT: PT, n: D.POINTS, P0: function (q) { return P(q[0], q[1], 0); },
      inv: function (x, y) { var dx = x - f0.cx, dy = y - f0.cy; return [0.5 + (dx * ca + dy * sa) / f0.L, 0.5 + (-dx * sa + dy * ca) / f0.H]; } };
    function poly(u0, v0, u1, v1, fill, stroke, bi) {
      var a = P(u0, v0, bi), b = P(u1, v0, bi), c = P(u1, v1, bi), d = P(u0, v1, bi);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke();
    }
    var aerial = s.base === 'aerial', selfA = this;
    if (aerial && !this._img && typeof Image !== 'undefined') { this._img = new Image(); this._img.onload = function () { selfA.draw(); }; this._img.src = this.aerialSrc(); }
    var photo = aerial && !!this._img && this._img.complete && this._img.naturalWidth > 0;
    if (photo) {
      // the photo covers the map (with room to pan) and follows zoom and pan like the points
      var iw = this._img.naturalWidth, ih = this._img.naturalHeight, s0 = Math.max(w / iw, h / ih) * 1.25;
      var bx = zc[0] + ((w - iw * s0) / 2 - zc[0]) * zz + tx, by = zc[1] + ((h - ih * s0) / 2 - zc[1]) * zz + ty;
      ctx.fillStyle = '#3d4030'; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(this._img, bx, by, iw * s0 * zz, ih * s0 * zz);
      ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(0, 0, w, h);
    } else if (aerial) {
      // drawn aerial-style ground: a patchwork of fields, tracks and tree lines in the block's orientation
      var seedA = (s.r * 31 + (s.b + 2) * 17 + 7) * 2654435761 % 4294967296;
      var rA = function () { seedA = (seedA * 1664525 + 1013904223) % 4294967296; return seedA / 4294967296; };
      var ox = frames[0].cx, oy = frames[0].cy, big = Math.sqrt(w * w + h * h);
      var R = function (x, y) { return [ox + x * ca - y * sa, oy + x * sa + y * ca]; };
      var quad = function (x0, y0, x1, y1) {
        var q0 = R(x0, y0), q1 = R(x1, y0), q2 = R(x1, y1), q3 = R(x0, y1);
        ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.lineTo(q3[0], q3[1]); ctx.closePath();
      };
      ctx.fillStyle = '#8a7f63'; ctx.fillRect(0, 0, w, h);
      var PAL = ['#4d5a33', '#56633a', '#3f4c2b', '#6b6a41', '#7a6b4a', '#8b7a56', '#5f5a3c', '#47552f', '#9a8a62'];
      var cellW = Math.max(220, frames[0].L * 0.62), cellH = Math.max(150, frames[0].H * 0.95), yy = -big, xx;
      while (yy < big) {
        var rowH = cellH * (0.7 + rA() * 0.7);
        xx = -big - rA() * cellW;
        while (xx < big) {
          var cwid = cellW * (0.6 + rA() * 0.9), tone = PAL[Math.floor(rA() * PAL.length)], kind = rA();
          quad(xx + 4, yy + 4, xx + cwid - 4, yy + rowH - 4);
          ctx.fillStyle = tone; ctx.fill();
          ctx.save(); ctx.clip();
          ctx.strokeStyle = kind < 0.5 ? 'rgba(0,0,0,0.13)' : 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
          var step = 5 + Math.floor(rA() * 6), across = kind > 0.75, t0;
          if (across) { for (t0 = xx; t0 < xx + cwid; t0 += step) { var a0 = R(t0, yy), a1 = R(t0, yy + rowH); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke(); } }
          else { for (t0 = yy; t0 < yy + rowH; t0 += step) { var b0 = R(xx, t0), b1 = R(xx + cwid, t0); ctx.beginPath(); ctx.moveTo(b0[0], b0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); } }
          ctx.restore();
          xx += cwid;
        }
        yy += rowH;
      }
      // a tree line and scattered texture
      ctx.strokeStyle = 'rgba(38,52,30,0.85)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath();
      var tl0 = R(-big, frames[0].H * 1.25);
      ctx.moveTo(tl0[0], tl0[1]);
      for (var tk = -big; tk < big; tk += 120) { var tp = R(tk, frames[0].H * 1.25 + Math.sin(tk / 210) * 46 + Math.sin(tk / 67) * 12); ctx.lineTo(tp[0], tp[1]); }
      ctx.stroke(); ctx.lineCap = 'butt';
      for (var sp2 = 0; sp2 < 1400; sp2++) {
        ctx.fillStyle = rA() < 0.5 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.05)';
        ctx.fillRect(rA() * w, rA() * h, 1 + rA() * 2.5, 1 + rA() * 2.5);
      }
      // tone the ground down so detections stay readable
      ctx.fillStyle = 'rgba(12,16,12,0.34)'; ctx.fillRect(0, 0, w, h);
    } else if (!D.isRanch) {
      // neighbouring parcels around the single block
      var nf = '#191919', ns = 'rgba(255,255,255,0.05)';
      poly(-0.04, 1.2, 1.04, 2.5, nf, ns); poly(-0.04, -1.5, 1.04, -0.2, nf, ns);
      poly(1.1, -1.5, 2.4, 1.1, nf, ns); poly(-1.4, -0.1, -0.1, 2.5, nf, ns);
      poly(1.1, 1.2, 2.4, 2.5, nf, ns); poly(-1.4, -1.5, -0.1, -0.2, nf, ns);
    }
    var NR = D.isRanch ? 15 : D.ROWS;
    for (fi = 0; fi < frames.length; fi++) {
      poly(-0.04, -0.1, 1.04, 1.1, aerial ? (photo ? 'rgba(16,22,12,0.45)' : '#2c3a22') : '#1F1F1F', aerial ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.16)', fi);
      ctx.strokeStyle = aerial ? 'rgba(18,26,14,0.55)' : 'rgba(255,255,255,0.05)'; ctx.lineWidth = aerial ? Math.max(2, frames[fi].H / 14 * 0.34) : 1;
      for (var r = 0; r < NR; r++) {
        var v = r / (NR - 1), p0 = P(0, v, fi), p1 = P(1, v, fi);
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
      }
    }
    ctx.lineWidth = 1;

    var det = s.open == null ? null : D.DET[s.open];
    var view = this.viewFor(det, s.view);
    if (view === 'early') { det = D.EARLY[det.id]; view = 'count'; }
    var sec = view === 'count' ? null : D.SEC.pts[view];
    var vals = det ? det.vals : D.all;
    var SDt = this.subsetOf(D), mask = SDt !== D ? this._mask : null;
    var detS = det ? (det.parent ? SDt.EARLY[det.parent] : SDt.DET[s.open]) : null;
    var vmin = det ? detS.min : SDt.allMin, vcap = det ? detS.cap : SDt.allCap;
    // legend selection: a kept class (per-image counts) replaces the detection's totals on the map
    if (det && !det.parent && view === 'count' && s.solo != null && D.CLS && D.CLS[det.id] && D.CLS[det.id][s.solo]) {
      vals = D.CLS[det.id][s.solo].vals; detS = SDt.CLS[det.id][s.solo]; vmin = detS.min; vcap = detS.cap;
    }
    var keepC = s.solo != null && D.SEC.pts[view + ':c'] ? D.SEC.pts[view + ':c'] : null;
    var rp = this.ramp(view === 'uni' ? '#82BB41' : (det ? det.color : null));
    var act = det ? (s.hover != null ? s.hover : s.pin) : null;
    var sel = det && s.scope === 'block' && view !== 'uni' ? s.sel : null;
    var bin = act != null && det && view === 'count' ? (this.countBins(SDt, detS)[act] || null) : null;
    if (sel && view === 'count') {
      var cbs = this.countBins(SDt, detS), b0 = cbs[sel[0]], b1 = cbs[Math.min(sel[1], cbs.length - 1)];
      bin = b0 && b1 ? { lo: b0.lo, hi: b1.hi } : null;
      if (!bin) sel = null;
    }
    if (sel) act = sel[0];
    var ev = det && view === 'count' && D.EARLY[det.id] ? D.EARLY[det.id].vals : null;
    // legend toggles: a series switched off in the chart legend is left off the map as well
    if (ev) {
      if (s.offE) ev = null;
      else if (s.offM) { var eS = SDt.EARLY[det.id]; vals = ev; ev = null; vmin = eS.min; vcap = eS.cap; }
    }
    var rowsMode = s.scope === 'rows', scansMode = s.scope === 'scans';
    if (rowsMode || scansMode) bin = null;
    if (s.cmp) { bin = null; sel = null; }
    var hl = act != null && !scansMode && !s.cmp && (rowsMode || !!(sec || bin));
    // change map: each image coloured by how far its count moved between the two dates
    var diffA = s.cmp && s.cmpMap === 'diff' && view === 'count' ? (det ? (det.parent ? DAf.EARLY[det.parent] : DAf.DET[s.open]).vals : DAf.all) : null;
    var dcap = Math.max(1, (vcap - vmin) * 0.5);
    var sf = scansMode && det ? this.scanF(det, view)[act != null ? act : s.di] : 1;
    var SZ = s.sizes[s.mapMode], ks = [0.6, 0.8, 1, 1.35, 1.8][SZ == null ? 2 : SZ];
    var rad = Math.max(D.isRanch ? 1.15 : 1.8, Math.min(3.2, L / 320)) * (s.mapMode === 'points' ? ks : 1);
    var i, pt, self = this;
    function has(i) { if (sf == null || (mask && !mask[i])) return false; if (keepC && keepC[i] !== s.solo) return false; if (diffA) return vals[i] > 0 || diffA[i] > 0; return sec ? sec[i] >= 0 : vals[i] * sf >= 0.5; }
    function hit(i) { return hl && (rowsMode ? D.ROWI[i] === act : (sec ? (sel ? sec[i] >= sel[0] && sec[i] <= sel[1] : sec[i] === act) : ((vals[i] >= bin.lo && vals[i] <= bin.hi) || (!!ev && ev[i] >= bin.lo && ev[i] <= bin.hi)))); }
    var GD = self.cropCfg().defs[view];
    function colRGB(i) {
      if (GD && GD.colors) return self.hex(GD.colors[sec[i]] || '#333333');
      if (view === 'color') return self.hex(D.SEC.hueFill[sec[i]] || '#333333');
      var t;
      if (diffA) {
        var dv = Math.max(-1, Math.min(1, (vals[i] - diffA[i]) / dcap));
        return dv < 0 ? self.mix([89, 89, 89], [69, 143, 255], -dv) : self.mix([89, 89, 89], [255, 160, 65], dv);
      }
      if (view === 'count') t = (vals[i] * sf - vmin) / Math.max(1, vcap - vmin);
      else if (GD) t = sec[i] * sf / Math.max(1, GD.labels.length - 1);
      else if (view === 'len') t = sec[i] * sf / 24;
      else if (view === 'dia') t = sec[i] * sf / 14;
      else t = Math.floor(sec[i] / 15) * sf / 5;
      return self.mix(rp.lo, rp.hi, Math.max(0, Math.min(1, t)));
    }
    function col(i) { return self.rgb(colRGB(i)); }
    if (s.mapMode === 'points') {
    // points with nothing to show in this view
    ctx.fillStyle = '#595959'; ctx.globalAlpha = hl ? 0.35 : 0.9;
    for (i = 0; i < D.POINTS; i++) {
      if (has(i)) continue;
      if (s.hideEmpty && !(mask && !mask[i])) continue;
      pt = PT(i);
      ctx.beginPath(); ctx.arc(pt[0], pt[1], rad * 0.55, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = hl ? 0.16 : 0.92;
    for (i = 0; i < D.POINTS; i++) {
      if (!has(i) || hit(i)) continue;
      pt = PT(i);
      ctx.fillStyle = col(i);
      ctx.beginPath(); ctx.arc(pt[0], pt[1], rad, 0, 6.283); ctx.fill();
    }
    if (hl) {
      ctx.globalAlpha = 1;
      for (i = 0; i < D.POINTS; i++) {
        if (!has(i) || !hit(i)) continue;
        pt = PT(i);
        ctx.fillStyle = col(i);
        ctx.beginPath(); ctx.arc(pt[0], pt[1], rad + (rowsMode ? 0.3 : 0.6), 0, 6.283); ctx.fill();
      }
    }
    } else {
      // hexes or a row-aligned grid: each cell takes the average colour of the images inside it
      var cells = {}, keys = [], R0 = Math.max(4, frames[0].H / 14 * 0.62 * ks), gG = ks >= 1.8 ? 3 : ks >= 1.35 ? 2 : 1, key, c, j2, b2;
      for (i = 0; i < D.POINTS; i++) {
        j2 = i % BP; b2 = (i - j2) / BP;
        if (s.mapMode === 'hex') {
          pt = PT(i);
          var fq = (0.57735 * pt[0] - pt[1] / 3) / R0, fr = (pt[1] * 2 / 3) / R0, fs = -fq - fr;
          var rq = Math.round(fq), rr2 = Math.round(fr), rs = Math.round(fs);
          var dq = Math.abs(rq - fq), dr = Math.abs(rr2 - fr), ds = Math.abs(rs - fs);
          if (dq > dr && dq > ds) rq = -rr2 - rs; else if (dr > ds) rr2 = -rq - rs;
          key = rq + ',' + rr2;
          c = cells[key]; if (!c) { c = cells[key] = { a: rq, b: rr2, n: 0, r: 0, g: 0, bl: 0, hit: 0 }; keys.push(key); }
        } else {
          var fr0 = frames[b2], nU = Math.max(3, Math.round(fr0.L / (fr0.H / 14) / ks));
          var cu = Math.min(nU - 1, Math.floor(D.U[j2] * nU)), rw = Math.floor(Math.round(D.V[j2] * 14) / gG);
          key = b2 + ',' + rw + ',' + cu;
          c = cells[key]; if (!c) { c = cells[key] = { a: cu, b: rw, f: b2, nU: nU, n: 0, r: 0, g: 0, bl: 0, hit: 0 }; keys.push(key); }
        }
        if (!has(i)) continue;
        var cc = colRGB(i);
        c.n++; c.r += cc[0]; c.g += cc[1]; c.bl += cc[2];
        if (hit(i)) c.hit++;
      }
      for (var ck = 0; ck < keys.length; ck++) {
        c = cells[keys[ck]];
        if (!c.n && s.hideEmpty) continue;
        ctx.fillStyle = c.n ? 'rgb(' + Math.round(c.r / c.n) + ',' + Math.round(c.g / c.n) + ',' + Math.round(c.bl / c.n) + ')' : '#595959';
        ctx.globalAlpha = c.n ? (hl ? (c.hit ? 1 : 0.16) : 0.94) : 0.28;
        ctx.beginPath();
        if (s.mapMode === 'hex') {
          var hx = R0 * 1.73205 * (c.a + c.b / 2), hy = R0 * 1.5 * c.b;
          for (var hk = 0; hk < 6; hk++) {
            var ha = 0.5236 + hk * 1.0472, vx = hx + (R0 - 0.8) * Math.cos(ha), vy = hy + (R0 - 0.8) * Math.sin(ha);
            if (hk) ctx.lineTo(vx, vy); else ctx.moveTo(vx, vy);
          }
        } else {
          var u0 = (c.a + 0.05) / c.nU, u1 = (c.a + 0.95) / c.nU, v0 = (c.b * gG - 0.45) / 14, v1 = (Math.min(14, c.b * gG + gG - 1) + 0.45) / 14;
          var g0 = P(u0, v0, c.f), g1 = P(u1, v0, c.f), g2 = P(u1, v1, c.f), g3 = P(u0, v1, c.f);
          ctx.moveTo(g0[0], g0[1]); ctx.lineTo(g1[0], g1[1]); ctx.lineTo(g2[0], g2[1]); ctx.lineTo(g3[0], g3[1]);
        }
        ctx.closePath(); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (s.pt != null && s.pt < D.POINTS) {
      var sp = PT(s.pt);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sp[0], sp[1], rad + 6, 0, 6.283); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(sp[0], sp[1], rad + 1.5, 0, 6.283); ctx.fill();
    }
    if (D.isRanch) {
      ctx.font = '600 12px "Inter", system-ui, sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      for (fi = 0; fi < frames.length; fi++) {
        var bp = P(-0.04, -0.1, fi);
        ctx.fillStyle = hl && rowsMode ? (act === fi ? '#ffffff' : 'rgba(230,236,231,0.4)') : 'rgba(230,236,231,0.85)';
        ctx.fillText(D.names[fi], bp[0], bp[1] - 6);
      }
    }
    if (rowsMode && !D.isRanch) {
      ctx.font = '600 11px "Inter", system-ui, sans-serif';
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var rr = 0; rr < D.ROWS; rr++) {
        var lp = P(-0.065, rr / (D.ROWS - 1));
        ctx.fillStyle = hl && act === rr ? '#ffffff' : (hl ? 'rgba(230,236,231,0.4)' : 'rgba(230,236,231,0.78)');
        ctx.fillText(String(rr + 1), lp[0], lp[1]);
      }
    }
    // overlays: drawn area, shape in progress, comment pins
    var px = function (q) { return P(q[0], q[1], 0); }, k, q0;
    var areaPoly = s.area ? (s.area.poly || s.area.polyUV || null) : null;
    if (areaPoly) {
      ctx.beginPath();
      areaPoly.forEach(function (q, n) { var c = px(q); if (n) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); });
      ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      ctx.setLineDash([6, 4]); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
    }
    var ip = this._poly || [];
    if (s.tool === 'poly' && ip.length) {
      ctx.beginPath();
      ip.forEach(function (q, n) { var c = px(q); if (n) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); });
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke();
      for (k = 0; k < ip.length; k++) {
        q0 = px(ip[k]);
        ctx.fillStyle = k ? '#ffffff' : '#161616'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(q0[0], q0[1], k ? 3.5 : 6, 0, 6.283); ctx.fill(); ctx.stroke();
      }
    }
    var pin = function (c, label) {
      var at = c.i != null && c.i < D.POINTS ? PT(c.i) : P(c.u, c.v, 0);
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(at[0], at[1] - 14, 11, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.moveTo(at[0] - 5, at[1] - 6); ctx.lineTo(at[0], at[1]); ctx.lineTo(at[0] + 5, at[1] - 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#161616'; ctx.font = '600 11px "Inter", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, at[0], at[1] - 14);
    };
    var lk = s.r + '|' + s.b, cn = 0;
    if ((s.phase || this.props.phase || 'near') !== 'near') { s.comments.forEach(function (c) { if (c.loc === lk) pin(c, String(++cn)); }); if (s.pend) pin(s.pend, '+'); }
  }

  // ---------- image summary: one selected scan point (one image) ----------
  rngF(seed) {
    var a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  niceMax(v) {
    if (!(v > 0)) return 4;
    var q = v / 4, p = Math.pow(10, Math.floor(Math.log10(q))), m = [1, 2, 2.5, 5, 10].filter(function (x) { return x * p >= q - 1e-9; })[0];
    return 4 * m * p;
  }
  // measurement tabs for the image summary: which detections carry a length, diameter or color, binned
  // (example distributions until real measurements are wired in)
  imgTabs(crop) {
    var BC = [['Green', '#33B433'], ['Yellow', '#FFC836'], ['Pink', '#FF91D5'], ['Purple', '#C761F6'], ['Blue', '#458FFF']];
    var lenCm = { labels: ['0–5', '5–10', '10–15', '15–20', '20–25', '25–30', '30–40', '40+'], mid: [2.5, 7.5, 12.5, 17.5, 22.5, 27.5, 35, 45] };
    var T = {
      blueberry: [
        { id: 'dia', label: 'Diameter', unit: 'mm', binHead: 'Diameter (mm)', labels: ['4–7', '8–12', '13–17', '18–22', '23–29', '29–35'], mid: [5.5, 10, 15, 20, 26, 32],
          parts: BC.map(function (c, k) { var mix = [[85, 10, 5, 0, 0], [70, 15, 10, 5, 0], [45, 12, 15, 15, 13], [22, 5, 12, 20, 41], [8, 2, 5, 20, 65], [3, 0, 2, 15, 80]], sh = [8, 22, 30, 24, 12, 4]; return { det: 'bberry_' + k, clsName: 'bberry', clsK: k, name: c[0], noun: c[0].toLowerCase() + ' berries', src: 'det:bberry', w: sh.map(function (s2, q) { var m = mix[q]; return s2 * m[k] / (m[0] + m[1] + m[2] + m[3] + m[4]) + 0.05; }) }; }), note: 'Flowers are counted, not measured, so their masks are hidden here.' }
      ],
      citrus: [
        { id: 'dia', label: 'Diameter', unit: 'mm', binHead: 'Diameter (mm)', labels: ['<50', '50–55', '55–60', '60–65', '65–70', '70–75', '75–80', '80+'], mid: [47.5, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5, 82.5],
          parts: [{ det: 'fruit', name: 'Fruit', noun: 'fruit', src: 'det:fruit', w: [3, 7, 15, 24, 23, 15, 9, 4] }, { det: 'drop', name: 'Drops', noun: 'drops', src: 'det:drop', w: [14, 22, 25, 19, 11, 6, 2, 1] }] }
      ],
      growth: [
        { id: 'len', label: 'Length', unit: 'cm', binHead: 'Length (cm)', labels: lenCm.labels, mid: lenCm.mid,
          parts: [{ det: 'growth', name: 'Growth', noun: 'growth', src: 'det:growth', w: [4, 9, 16, 21, 19, 14, 11, 6] }, { det: 'nogrowth', name: 'No growth', noun: 'no growth', src: 'det:nogrowth', w: [38, 30, 17, 9, 4, 2, 0.5, 0.2] }] }
      ],
      grapes: [
        { id: 'len', label: 'Length', unit: 'in', binHead: 'Length (in)', labels: ['0–3', '3–6', '6–9', '9–12', '12–15', '15–18', '18–21', '21+'], mid: [1.5, 4.5, 7.5, 10.5, 13.5, 16.5, 19.5, 23],
          parts: [{ det: 'shoot', name: 'Shoots', noun: 'shoots', src: 'det:shoot', w: [6219, 13600, 6236, 9143, 26656, 39793, 23012, 32666] }], note: 'Early shoots have no length measurement, so their masks are hidden here.' },
        { id: 'dia', label: 'Diameter', unit: '/16 in', binHead: 'Diameter (/16 in)', labels: ['8–9', '10–11', '12–13', '14–15', '16–17', '18–19', '20–22'], mid: [8.5, 10.5, 12.5, 14.5, 16.5, 18.5, 21],
          parts: [{ det: 'berry', name: 'Berries', noun: 'berries', src: 'det:berry', w: [3, 10, 24, 31, 21, 9, 2] }] },
        { id: 'color', label: 'Color', binHead: 'Color', labels: ['Green', 'Blush', 'Red', 'Purple', 'Black'], colors: ['#9BC967', '#FFADDF', '#E15353', '#C761F6', '#942EC3'], natural: ['#7FA650', '#B98A8A', '#8E3B4E', '#5B3570', '#2B1F33'],
          parts: [{ det: 'berry', name: 'Berries', noun: 'berries', src: 'det:berry', w: [10, 14, 22, 30, 24] }] }
      ]
    };
    var out = T[crop] || [];
    out.forEach(function (t) {
      if (!t.colors) {
        // light to dark ramp: blue for length, green for diameter (blue / green 100 to 700)
        var a = t.id === 'len' ? [218, 233, 255] : [230, 241, 217], b = t.id === 'len' ? [41, 86, 153] : [78, 112, 39], n = t.labels.length;
        t.colors = t.labels.map(function (_, q) { var f = n > 1 ? q / (n - 1) : 0; return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; });
      }
    });
    return out;
  }
  // where the image sits: its block, its row and the images that share them
  ptCtx(D0, pt) {
    var s = this.st(), BP = D0.BP || D0.POINTS, pj = pt % BP, pb = (pt - pj) / BP;
    var base = D0.isRanch ? this.dataAt(s.r, 0, s.di) : D0, row = base.ROWI[pj], key = pb + ':' + row;
    if (!D0._rowIx) D0._rowIx = {};
    var rix = D0._rowIx[key];
    if (!rix) { rix = []; for (var j = 0; j < BP; j++) if (base.ROWI[j] === row) rix.push(pb * BP + j); D0._rowIx[key] = rix; }
    return { BP: BP, pj: pj, pb: pb, row: row, rix: rix, b0: pb * BP, b1: pb * BP + BP, inRow: rix.indexOf(pt), base: base };
  }
  // every counted series for this image (classes and early stages split out), with row and block averages per image
  ptSeries(D0, C, pt) {
    var self = this, out = [], groups = [];
    var avg = function (vals) { var r = 0, b = 0, i; for (i = 0; i < C.rix.length; i++) r += vals[C.rix[i]]; for (i = C.b0; i < C.b1; i++) b += vals[i]; return { r: r / Math.max(1, C.rix.length), b: b / (C.b1 - C.b0) }; };
    D0.DET.forEach(function (d) {
      var cls = D0.CLS && D0.CLS[d.id], e = D0.EARLY && D0.EARLY[d.id], g = { id: d.id, name: d.name, noun: d.noun, color: d.color, parts: [] };
      var add = function (id, name, short, color, vals) { var a = avg(vals), p = { id: id, det: d.id, name: name, short: short, color: color, vals: vals, sel: vals[pt], r: a.r, b: a.b }; g.parts.push(p); out.push(p); };
      if (cls && cls.length) cls.forEach(function (dk) { add(dk.id, dk.name, dk.name.split(' ')[0], dk.color, dk.vals); });
      else { add(d.id, d.name, d.name, d.color, d.vals); if (e) add(e.id, e.name, 'Early', ({ shoot: '#994779', cluster: '#CDE4B3' })[d.id] || self.rgb(self.mix(self.hex(d.color), [255, 255, 255], 0.55)), e.vals); }
      g.sel = 0; g.r = 0; g.b = 0; g.parts.forEach(function (p) { g.sel += p.sel; g.r += p.r; g.b += p.b; });
      groups.push(g);
    });
    out.groups = groups;
    return out;
  }
  // one image's measured detections spread over the size bins (stand-in): tilted larger or smaller in smooth patches
  tiltW(w, U, V, k, seed) {
    var nb = w.length, t = Math.sin(6.1 * U + 3.7 * V + seed) * 0.8 + Math.sin(k * 12.9898 + seed * 3.1) * 0.35, qm = (nb - 1) / 2, out = [], sum = 0, q;
    for (q = 0; q < nb; q++) { var x = w[q] * Math.exp(t * (q - qm) / nb * 2.4); out.push(x); sum += x; }
    for (q = 0; q < nb; q++) out[q] = sum ? out[q] / sum : 0;
    return out;
  }
  // one detection's measurement in this image (whole objects per bin) against the average image in its row and block
  tabPart(D0, C, t, p, pt) {
    var self = this, base = C.base, BP = C.BP, nb = t.labels.length;
    var zero = function () { var z = []; for (var q = 0; q < nb; q++) z.push(0); return z; };
    if (!D0._mb) D0._mb = {};
    var ck = t.id + ':' + (p.det || p.match) + ':' + C.pb, rk = ck + ':' + C.row;
    if (p.cls) {
      var L = D0.CLS && D0.CLS[p.cls];
      if (!L) return { sel: zero(), row: zero(), blk: zero() };
      var avgC = function (list, i0, i1) { return L.map(function (dk) { var a = 0, n = 0; if (list) list.forEach(function (k) { a += dk.vals[k]; n++; }); else for (var k = i0; k < i1; k++) { a += dk.vals[k]; n++; } return a / Math.max(1, n); }); };
      return { sel: L.map(function (dk) { return dk.vals[pt]; }), row: D0._mb[rk] || (D0._mb[rk] = avgC(C.rix)), blk: D0._mb[ck] || (D0._mb[ck] = avgC(null, C.b0, C.b1)) };
    }
    var a2 = p.src.split(':'), d = D0.DET.filter(function (x) { return x.id === a2[1]; })[0], vals = p.clsName != null ? (D0.CLS && D0.CLS[p.clsName] && D0.CLS[p.clsName][p.clsK] ? D0.CLS[p.clsName][p.clsK].vals : null) : (d ? d.vals : null), seed = (p.det || 'x').length * 1.7 + t.id.length;
    if (!vals) return { sel: zero(), row: zero(), blk: zero() };
    var dist = function (k) { var v = vals[k]; if (!v) return null; var kj = k % BP; return self.tiltW(p.w, base.U[kj], base.V[kj], k, seed + 2.3).map(function (x) { return x * v; }); };
    var sel = zero(), ds = dist(pt);
    if (ds) {
      var fl = ds.map(Math.floor), left = vals[pt] - fl.reduce(function (a, b) { return a + b; }, 0);
      var ord = ds.map(function (x, q) { return [x - Math.floor(x), q]; }).sort(function (a, b) { return b[0] - a[0]; });
      for (var q = 0; q < left; q++) fl[ord[q % nb][1]]++;
      sel = fl;
    }
    var avgOver = function (list, i0, i1) { var acc = zero(), n = 0, f = function (k) { n++; var dd = dist(k); if (dd) for (var q2 = 0; q2 < nb; q2++) acc[q2] += dd[q2]; }; if (list) list.forEach(f); else for (var k = i0; k < i1; k++) f(k); return acc.map(function (x) { return x / Math.max(1, n); }); };
    return { sel: sel, row: D0._mb[rk] || (D0._mb[rk] = avgOver(C.rix)), blk: D0._mb[ck] || (D0._mb[ck] = avgOver(null, C.b0, C.b1)) };
  }
  partMatch(o, p) { return p.match ? o.part.indexOf(p.match) === 0 : o.part === p.det; }
  // the scan image: a procedural stand-in for a night scan lit by the camera flash, with one object per detection
  sceneFor(crop, key, pt, SER, TB) {
    if (this._scK === key && this._sc) return this._sc;
    var R = this.rngF((pt * 2654435761 + crop.length * 977 + 17) >>> 0), rnd = function (a, b) { return a + (b - a) * R(); };
    var sc = { crop: crop, regions: [], leaves: [], objs: [], back: [], front: [] };
    sc.exp = Math.min(1, 0.55 + 0.5 * R()); sc.auto = Math.max(1, Math.min(1.8, 0.95 / sc.exp));
    var PHC = this.photoCands()[crop], O = sc.objs;
    if (PHC) {
      // a real scan photo for this crop; each point views it through its own window (sometimes mirrored) so flipping changes the view
      this.photoImg(crop);
      sc.photo = crop; sc.exp = 0.78 + 0.22 * R(); sc.auto = Math.max(1, Math.min(1.5, 0.95 / sc.exp));
      var zs = rnd(0.8, 1), ox = rnd(0, 1 - zs), oy = rnd(0, 1 - zs), mir = R() < 0.5;
      sc.win = { s: zs, ox: ox, oy: oy, mir: mir };
      var tf = function (cd) { var x = (cd[0] - ox) / zs, y = (cd[1] - oy) / zs; if (x < 0.01 || x > 0.99 || y < 0.01 || y > 0.99) return null; return [mir ? 1 - x : x, y, cd[2] / zs]; };
      var poolOf = function (name, filt) { var L = (PHC[name] || []).map(tf).filter(function (q) { return q && (!filt || filt(q)); }); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), tt = L[i]; L[i] = L[j]; L[j] = tt; } return L; };
      var byId2 = {}; SER.forEach(function (q) { byId2[q.id] = q; });
      var cnt = function (id) { return byId2[id] ? Math.min(160, byId2[id].sel) : 0; };
      var take = function (pool, k) { if (!pool.length) return [rnd(0.1, 0.9), rnd(0.2, 0.85), 0.01]; var q = pool[k % pool.length]; if (k < pool.length) return q; return [Math.min(0.98, Math.max(0.02, q[0] + rnd(-0.03, 0.03))), Math.min(0.98, Math.max(0.02, q[1] + rnd(-0.03, 0.03))), q[2]]; };
      var spots = function (ids, pool, minR, shrink) { var k = 0; ids.forEach(function (id) { for (var i = 0; i < cnt(id); i++) { var q = take(pool, k++); O.push({ part: id, k: 'spot', x: q[0], y: q[1], r: Math.max(minR, q[2] * shrink) }); } }); };
      if (crop === 'blueberry') spots(['bberry_2', 'bberry_3', 'bberry_4', 'bberry_0', 'bberry_1', 'flower_0', 'flower_1', 'flower_2'], poolOf('pink').concat(poolOf('berry')), 0.005, 0.9);
      else if (crop === 'citrus') { spots(['fruit'], poolOf('fruit', function (q) { return q[1] < 0.8; }), 0.008, 0.95); spots(['drop'], poolOf('fruit', function (q) { return q[1] >= 0.7; }), 0.008, 0.95); }
      else if (crop === 'grapes') {
        var cl = poolOf('cluster'), ca = poolOf('cane'), k2 = 0, ii, q2;
        for (ii = 0; ii < cnt('cluster'); ii++) { q2 = take(cl, ii); O.push({ part: 'cluster', k: 'hull', x: q2[0], y: q2[1], rx: q2[2] * 1.15, ry: q2[2] * 1.15 * 1.365, n: 0 }); }
        spots(['berry'], poolOf('berry'), 0.005, 1);
        ['shoot', 'eshoot'].forEach(function (id) { for (var i = 0; i < cnt(id); i++) { var q = take(ca, k2++), L = id === 'shoot' ? rnd(0.06, 0.14) : rnd(0.02, 0.04); O.push({ part: id, k: 'line', w: 0.005, pts: [[q[0], Math.min(0.99, q[1] + L / 2)], [q[0] + rnd(-0.01, 0.01), q[1]], [q[0] + rnd(-0.015, 0.015), Math.max(0.01, q[1] - L / 2)]] }); } });
        for (ii = 0; ii < cnt('bud'); ii++) { q2 = take(ca, k2++); O.push({ part: 'bud', k: 'spot', x: q2[0], y: q2[1], r: 0.006 }); }
        for (ii = 0; ii < cnt('ecluster'); ii++) { q2 = take(ca, k2++); O.push({ part: 'ecluster', k: 'tiny', x: q2[0], y: q2[1], rx: 0.014, ry: 0.026, c: '#9DBB5A' }); }
        O.forEach(function (h) { if (h.k !== 'hull') return; h.n = O.filter(function (b) { return b.part === 'berry' && Math.pow((b.x - h.x) / h.rx, 2) + Math.pow((b.y - h.y) / h.ry, 2) < 1; }).length; });
      } else { spots(['growth'], poolOf('leaf'), 0.012, 0.9); spots(['nogrowth'], poolOf('stick'), 0.006, 0.7); }
    } else {
    sc.netTop = rnd(0.16, 0.3); sc.poles = [rnd(0.05, 0.25), rnd(0.62, 0.9)];
    var regs = sc.regions;
    if (crop === 'blueberry') {
      regs.push({ cx: rnd(0.24, 0.32), cy: rnd(0.46, 0.52), rx: rnd(0.22, 0.27), ry: rnd(0.32, 0.38) });
      regs.push({ cx: rnd(0.68, 0.76), cy: rnd(0.44, 0.5), rx: rnd(0.23, 0.28), ry: rnd(0.33, 0.39) });
      regs.forEach(function (g) { sc.front.push({ t: 'pot', x: g.cx, w: 0.15, y0: 0.83, y1: 0.99 }); });
    } else if (crop === 'citrus') {
      regs.push({ cx: rnd(0.45, 0.55), cy: rnd(0.4, 0.46), rx: rnd(0.6, 0.68), ry: rnd(0.44, 0.5) });
      sc.back.push({ t: 'trunk', x: regs[0].cx, w: 0.07, y0: 0.7, y1: 1 });
    } else if (crop === 'grapes') {
      sc.cordon = rnd(0.56, 0.62);
      regs.push({ cx: 0.5, cy: sc.cordon - 0.22, rx: 0.64, ry: 0.27 });
      regs.push({ cx: 0.5, cy: sc.cordon + 0.07, rx: 0.6, ry: 0.07 });
      sc.back.push({ t: 'post', x: rnd(0.08, 0.2), w: 0.03, y0: 0.2, y1: 1 });
      sc.front.push({ t: 'cordon', y: sc.cordon });
    } else {
      [0.2, 0.5, 0.8].forEach(function (x) {
        var cx = x + rnd(-0.04, 0.04);
        regs.push({ cx: cx, cy: rnd(0.36, 0.44), rx: rnd(0.1, 0.13), ry: rnd(0.2, 0.25) });
        sc.back.push({ t: 'stem', x: cx, y0: 0.45, y1: 0.84 });
        sc.front.push({ t: 'pot', x: cx, w: 0.12, y0: 0.83, y1: 0.99 });
      });
    }
    var inside = function (x, y) { for (var i = 0; i < regs.length; i++) { var g = regs[i], dx = (x - g.cx) / g.rx, dy = (y - g.cy) / g.ry; if (dx * dx + dy * dy < 1) return true; } return false; };
    var pick = function (y0, y1) { for (var t = 0; t < 80; t++) { var x = rnd(0.02, 0.98), y = rnd(y0 || 0, y1 || 1); if (inside(x, y)) return [x, y]; } var g = regs[Math.floor(R() * regs.length)]; return [g.cx + rnd(-0.5, 0.5) * g.rx, g.cy + rnd(-0.5, 0.5) * g.ry]; };
    var flash = function (x, y) { return Math.exp(-((x - 0.5) * (x - 0.5) / 0.16 + (y - 0.48) * (y - 0.48) / 0.2)); };
    sc.flash = flash;
    var LS = { blueberry: [0.010, 0.019, 1300], citrus: [0.018, 0.03, 900], grapes: [0.026, 0.044, 430], growth: [0.009, 0.016, 700] }[crop] || [0.01, 0.02, 900];
    for (var i = 0; i < LS[2]; i++) {
      var p = pick(), f = flash(p[0], p[1]), glare = R() < 0.05;
      sc.leaves.push({ x: p[0], y: p[1], s: rnd(LS[0], LS[1]), a: R() * Math.PI, h: rnd(88, 128), sat: glare ? rnd(10, 25) : rnd(30, 62), l: Math.min(90, (glare ? 30 : 5) + 46 * f * rnd(0.45, 1.15)) });
    }
    sc.leaves.sort(function (a, b) { return a.l - b.l; });
    var byId = {}; SER.forEach(function (q) { byId[q.id] = q; });
    var n = function (id) { return byId[id] ? Math.min(140, byId[id].sel) : 0; }, O = sc.objs;
    if (crop === 'blueberry') {
      var FL = { flower_0: '#F2EDF1', flower_1: '#E9C3D5', flower_2: '#7C4D61' }, BB = ['#6E9E3A', '#C9B45A', '#C27590', '#5A3D78', '#2E3F70'];
      Object.keys(FL).forEach(function (id) { var c0 = null; for (var k = 0; k < n(id); k++) { if (!c0 || R() < 0.3) c0 = pick(0.12, 0.8); O.push({ part: id, k: 'flower', x: c0[0] + rnd(-0.025, 0.025), y: c0[1] + rnd(-0.02, 0.03), r: rnd(0.0065, 0.0095), c: FL[id] }); } });
      for (var q = 0; q < 5; q++) { var id2 = 'bberry_' + q, c1 = null; for (var k2 = 0; k2 < n(id2); k2++) { if (!c1 || R() < 0.28) c1 = pick(0.12, 0.8); O.push({ part: id2, k: 'berry', x: c1[0] + rnd(-0.022, 0.022), y: c1[1] + rnd(-0.015, 0.025), r: rnd(0.008, 0.012) * (q < 2 ? 0.85 : 1), c: BB[q], bloom: q >= 3 }); } }
    } else if (crop === 'citrus') {
      for (var k3 = 0; k3 < n('fruit'); k3++) { var p3 = pick(0.05, 0.84); O.push({ part: 'fruit', k: 'fruit', x: p3[0], y: p3[1], r: rnd(0.026, 0.04), c: R() < 0.25 ? '#B9AE3A' : '#E98E26' }); }
      for (var k4 = 0; k4 < n('drop'); k4++) O.push({ part: 'drop', k: 'fruit', x: rnd(0.04, 0.96), y: rnd(0.89, 0.975), r: rnd(0.022, 0.03), c: '#A86A24', flat: true });
    } else if (crop === 'grapes') {
      var cy = sc.cordon, cyAt = function (x) { return cy + Math.sin(x * 7 + 1) * 0.012; };
      for (var b1 = 0; b1 < n('bud'); b1++) { var bx = rnd(0.03, 0.97); O.push({ part: 'bud', k: 'bud', x: bx, y: cyAt(bx) - 0.013, r: rnd(0.005, 0.008), c: '#9C874C' }); }
      var shoot = function (id, L0, L1) { for (var s1 = 0; s1 < n(id); s1++) { var sx = rnd(0.03, 0.97), L = rnd(L0, L1), bend = rnd(-0.12, 0.12), pts = []; for (var t = 0; t <= 6; t++) { var u = t / 6; pts.push([sx + bend * u * u, cyAt(sx) - 0.012 - L * u]); } O.push({ part: id, k: 'line', pts: pts, w: id === 'shoot' ? 0.0055 : 0.0045, c: id === 'shoot' ? '#86C04E' : '#A9D46C' }); } };
      shoot('shoot', 0.16, 0.42); shoot('eshoot', 0.03, 0.07);
      var nCl = n('cluster'), nEc = n('ecluster'), nB = n('berry'), groups = Math.max(nCl, nB ? Math.ceil(nB / 24) : 0), cent = [];
      for (var g1 = 0; g1 < groups; g1++) { var gx = rnd(0.08, 0.92); cent.push([gx, cyAt(gx) + rnd(0.03, 0.06)]); }
      for (var g2 = 0; g2 < nCl; g2++) O.push({ part: 'cluster', k: 'hull', x: cent[g2][0], y: cent[g2][1] + 0.075, rx: 0.05, ry: 0.088, n: g2 < nB ? Math.floor((nB - g2 - 1) / groups) + 1 : 0 });
      for (var b2 = 0; b2 < nB; b2++) { var cc = cent[b2 % groups], tt = R(), half = 0.042 * (1 - tt * 0.75); O.push({ part: 'berry', k: 'berry', x: cc[0] + rnd(-half, half), y: cc[1] + 0.01 + tt * 0.14, r: rnd(0.0075, 0.0095), c: '#4B2E5E' }); }
      for (var e1 = 0; e1 < nEc; e1++) { var ex = rnd(0.06, 0.94); O.push({ part: 'ecluster', k: 'tiny', x: ex, y: cyAt(ex) + rnd(0.035, 0.06), rx: 0.016, ry: 0.03, c: '#9DBB5A' }); }
    } else {
      var tip = function (id) { for (var k5 = 0; k5 < n(id); k5++) { var g = regs[k5 % regs.length], ang = rnd(-2.7, -0.45), ex2 = g.cx + Math.cos(ang) * g.rx * 0.85, ey2 = g.cy + Math.sin(ang) * g.ry * 0.85;
        if (id === 'growth') { var L2 = rnd(0.04, 0.12), pts2 = [[ex2, ey2]]; for (var t2 = 1; t2 <= 4; t2++) pts2.push([ex2 + Math.cos(ang) * L2 * t2 / 4, ey2 + Math.sin(ang) * L2 * t2 / 4 - 0.008 * t2]); O.push({ part: id, k: 'line', pts: pts2, w: 0.006, c: '#B6E05A' }); }
        else O.push({ part: id, k: 'bud', x: ex2, y: ey2, r: rnd(0.006, 0.009), c: '#8A6A40' }); } };
      tip('growth'); tip('nogrowth');
    }
    }
    // each measured object gets its bin, and its drawn size or color follows the measurement
    var selfA = this;
    (TB || []).forEach(function (t) {
      t.parts.forEach(function (p) {
        var objs = O.filter(function (o) { return selfA.partMatch(o, p); }), bins = [];
        if (t.id === 'color' && p.cls) { objs.forEach(function (o) { o.m = o.m || {}; o.m.color = +o.part.split('_')[1]; }); return; }
        p.v.sel.forEach(function (c, q) { for (var i = 0; i < c; i++) bins.push(q); });
        for (var i = bins.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), tmp = bins[i]; bins[i] = bins[j]; bins[j] = tmp; }
        objs.forEach(function (o, i2) {
          if (i2 >= bins.length) return;
          var q = bins[i2]; o.m = o.m || {}; o.m[t.id] = q;
          if (sc.photo) { /* real photo: shapes stay where they were found */ }
          else if (t.id === 'len' && o.pts) {
            var p0 = o.pts[0], pl = o.pts[o.pts.length - 1], cur = Math.sqrt((pl[0] - p0[0]) * (pl[0] - p0[0]) + (pl[1] - p0[1]) * (pl[1] - p0[1])) || 0.01;
            var f = (crop === 'grapes' ? 0.05 + q * 0.05 : 0.025 + q * 0.016) / cur;
            o.pts = o.pts.map(function (pp) { return [p0[0] + (pp[0] - p0[0]) * f, p0[1] + (pp[1] - p0[1]) * f]; });
          } else if (t.id === 'dia' && o.r) {
            o.r = crop === 'blueberry' ? 0.0055 + q * 0.0016 : crop === 'citrus' ? 0.02 + q * 0.0028 : 0.0062 + q * 0.0007;
          } else if (t.id === 'color' && t.natural) o.c = t.natural[q];
        });
      });
    });
    O.forEach(function (o) { o.u = R(); o.u2 = R(); });
    this._scK = key; this._sc = sc;
    return sc;
  }
  renderScene(sc, W, H) {
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), self = this, R = this.rngF(Math.round(sc.exp * 1e6) + W);
    var X = function (x) { return x * W; }, Y = function (y) { return y * H; };
    if (sc.photo) {
      var img = this.photoImg(sc.photo);
      c.fillStyle = '#050608'; c.fillRect(0, 0, W, H);
      if (img && img.complete && img.naturalWidth) {
        var wn = sc.win, iw = img.naturalWidth, ih = img.naturalHeight;
        c.save(); if (wn.mir) { c.translate(W, 0); c.scale(-1, 1); }
        c.imageSmoothingQuality = 'high'; c.drawImage(img, wn.ox * iw, wn.oy * ih, wn.s * iw, wn.s * ih, 0, 0, W, H);
        c.restore();
        c.fillStyle = 'rgba(0,0,0,' + (1 - sc.exp).toFixed(3) + ')'; c.fillRect(0, 0, W, H);
        cv._ready = true;
      }
      return cv;
    }
    c.fillStyle = '#040508'; c.fillRect(0, 0, W, H);
    var gn = c.createLinearGradient(0, 0, 0, Y(sc.netTop)); gn.addColorStop(0, '#2B3A78'); gn.addColorStop(1, 'rgba(20,26,60,0)');
    c.fillStyle = gn; c.fillRect(0, 0, W, Y(sc.netTop));
    c.strokeStyle = 'rgba(80,100,170,0.22)'; c.lineWidth = Math.max(1, W / 900);
    for (var i = 0; i < 18; i++) { c.beginPath(); c.moveTo(0, Y(i * sc.netTop / 18)); c.lineTo(W, Y(i * sc.netTop / 18 + 0.01)); c.stroke(); }
    sc.poles.forEach(function (px) { c.fillStyle = '#07080B'; c.fillRect(X(px), 0, X(0.012), Y(0.62)); });
    var gg = c.createLinearGradient(0, Y(0.78), 0, H); gg.addColorStop(0, 'rgba(30,22,16,0)'); gg.addColorStop(1, '#2A1F17');
    c.fillStyle = gg; c.fillRect(0, Y(0.78), W, H - Y(0.78));
    var deco = function (d) {
      if (d.t === 'pot') { var gp = c.createLinearGradient(X(d.x - d.w / 2), 0, X(d.x + d.w / 2), 0); gp.addColorStop(0, '#22180F'); gp.addColorStop(0.5, '#6E5440'); gp.addColorStop(1, '#22180F'); c.fillStyle = gp; c.beginPath(); c.moveTo(X(d.x - d.w / 2), Y(d.y0)); c.lineTo(X(d.x + d.w / 2), Y(d.y0)); c.lineTo(X(d.x + d.w * 0.4), Y(d.y1)); c.lineTo(X(d.x - d.w * 0.4), Y(d.y1)); c.closePath(); c.fill(); }
      else if (d.t === 'trunk' || d.t === 'post') { c.fillStyle = d.t === 'post' ? '#3A2E24' : '#4A3828'; c.fillRect(X(d.x - d.w / 2), Y(d.y0), X(d.w), Y(d.y1 - d.y0)); }
      else if (d.t === 'stem') { c.strokeStyle = '#5A4532'; c.lineWidth = X(0.008); c.beginPath(); c.moveTo(X(d.x), Y(d.y1)); c.lineTo(X(d.x), Y(d.y0)); c.stroke(); }
      else if (d.t === 'cordon') {
        c.strokeStyle = 'rgba(200,200,210,0.35)'; c.lineWidth = Math.max(1, W / 700); c.beginPath(); c.moveTo(0, Y(d.y - 0.03)); c.lineTo(W, Y(d.y - 0.028)); c.stroke();
        c.strokeStyle = '#6B513A'; c.lineWidth = X(0.014); c.lineCap = 'round'; c.beginPath();
        for (var k = 0; k <= 40; k++) { var x = k / 40; if (k) c.lineTo(X(x), Y(d.y + Math.sin(x * 7 + 1) * 0.012)); else c.moveTo(X(x), Y(d.y + Math.sin(x * 7 + 1) * 0.012)); }
        c.stroke();
      }
    };
    sc.back.forEach(deco);
    var lobe = sc.crop === 'grapes';
    sc.leaves.forEach(function (lf) {
      var s = X(lf.s);
      c.save(); c.translate(X(lf.x), Y(lf.y)); c.rotate(lf.a);
      c.fillStyle = 'hsl(' + lf.h.toFixed(0) + ',' + lf.sat.toFixed(0) + '%,' + lf.l.toFixed(1) + '%)';
      c.beginPath();
      if (lobe) { c.moveTo(s * 0.55, 0); c.arc(0, 0, s * 0.55, 0, 6.283); c.moveTo(s * 0.87, -s * 0.2); c.arc(s * 0.45, -s * 0.2, s * 0.42, 0, 6.283); c.moveTo(-s * 0.03, -s * 0.2); c.arc(-s * 0.45, -s * 0.2, s * 0.42, 0, 6.283); }
      else c.ellipse(0, 0, s, s * 0.46, 0, 0, 6.283);
      c.fill();
      if (s > 6) { c.strokeStyle = 'hsla(' + lf.h.toFixed(0) + ',30%,' + Math.min(95, lf.l + 14).toFixed(1) + '%,0.5)'; c.lineWidth = Math.max(0.6, s / 18); c.beginPath(); c.moveTo(-s * 0.85, 0); c.lineTo(s * 0.85, 0); c.stroke(); }
      c.restore();
    });
    sc.objs.forEach(function (o) {
      var ox = o.x != null ? o.x : o.pts[0][0], oy = o.y != null ? o.y : o.pts[0][1], f = sc.flash(ox, oy), lit = 0.45 + 0.75 * f;
      if (o.k === 'berry' || o.k === 'fruit' || o.k === 'flower' || o.k === 'bud') {
        var x = X(o.x), y = Y(o.y), r = Math.max(1, X(o.r)), rgb = self.hex(o.c);
        var g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
        g.addColorStop(0, self.rgb(self.mix(rgb, [255, 255, 255], 0.22 * lit))); g.addColorStop(0.55, self.rgb(self.mix(rgb, [0, 0, 0], Math.max(0, 0.55 - 0.5 * lit)))); g.addColorStop(1, self.rgb(self.mix(rgb, [0, 0, 0], 0.6 - 0.2 * f)));
        c.fillStyle = g; c.beginPath(); if (o.flat) c.ellipse(x, y, r, r * 0.7, 0, 0, 6.283); else c.arc(x, y, r, 0, 6.283); c.fill();
        if (o.bloom) { c.fillStyle = 'rgba(160,175,215,0.28)'; c.beginPath(); c.arc(x, y, r * 0.9, 0, 6.283); c.fill(); }
        if (o.k === 'flower') { c.fillStyle = 'rgba(60,40,40,0.55)'; c.beginPath(); c.arc(x, y + r * 0.35, r * 0.28, 0, 6.283); c.fill(); }
        else if (o.k !== 'bud') { c.fillStyle = 'rgba(255,255,255,' + (0.22 + 0.4 * f).toFixed(2) + ')'; c.beginPath(); c.arc(x - r * 0.35, y - r * 0.38, Math.max(0.6, r * 0.18), 0, 6.283); c.fill(); }
      } else if (o.k === 'line') {
        c.strokeStyle = self.rgb(self.mix(self.hex(o.c), [0, 0, 0], Math.max(0, 0.6 - 0.5 * lit))); c.fillStyle = c.strokeStyle;
        c.lineWidth = Math.max(1, X(o.w)); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
        o.pts.forEach(function (p, j) { if (j) c.lineTo(X(p[0]), Y(p[1])); else c.moveTo(X(p[0]), Y(p[1])); }); c.stroke();
        var tp = o.pts[o.pts.length - 1]; c.beginPath(); c.ellipse(X(tp[0]), Y(tp[1]), X(0.012), X(0.006), -0.6, 0, 6.283); c.fill();
        if (o.pts.length > 4) { var md = o.pts[3]; c.beginPath(); c.ellipse(X(md[0]) + X(0.01), Y(md[1]), X(0.014), X(0.007), 0.5, 0, 6.283); c.fill(); }
      } else if (o.k === 'tiny') {
        var r2 = self.rngF(Math.round(o.x * 1e5)); c.fillStyle = o.c;
        for (var t = 0; t < 9; t++) { c.beginPath(); c.arc(X(o.x + (r2() - 0.5) * o.rx), Y(o.y + (r2() - 0.5) * o.ry * 1.4), Math.max(1, X(0.0035)), 0, 6.283); c.fill(); }
      }
    });
    sc.front.forEach(deco);
    c.fillStyle = 'rgba(0,0,0,' + (1 - sc.exp).toFixed(3) + ')'; c.fillRect(0, 0, W, H);
    var vg = c.createRadialGradient(W / 2, H * 0.48, Math.min(W, H) * 0.25, W / 2, H * 0.48, Math.max(W, H) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.78)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
    var gr = Math.round(W * H / 500), gs = Math.max(1, Math.round(W / 960));
    for (var q = 0; q < gr; q++) { c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.12)'; c.fillRect(R() * W, R() * H, gs, gs); }
    return cv;
  }
  drawMasks(c, sc, W, H, vis) {
    var X = function (x) { return x * W; }, Y = function (y) { return y * H; }, lw = Math.max(1.2, W / 520);
    var path = function (o) { c.beginPath(); o.pts.forEach(function (p, j) { if (j) c.lineTo(X(p[0]), Y(p[1])); else c.moveTo(X(p[0]), Y(p[1])); }); };
    sc.objs.forEach(function (o) {
      var col = typeof vis === 'function' ? vis(o) : vis[o.part]; if (!col) return;
      c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
      if (o.k === 'line') { c.globalAlpha = 0.4; c.lineWidth = Math.max(3, X(o.w) * 2.8); path(o); c.stroke(); c.globalAlpha = 1; c.lineWidth = Math.max(1, lw * 0.8); path(o); c.stroke(); }
      else if (o.k === 'hull' || o.k === 'tiny') { c.beginPath(); c.ellipse(X(o.x), Y(o.y), X(o.rx) * (o.k === 'tiny' ? 0.8 : 1), Y(o.ry) * (o.k === 'tiny' ? 0.8 : 1), 0, 0, 6.283); c.globalAlpha = 0.16; c.fill(); c.globalAlpha = 1; c.setLineDash([lw * 3, lw * 2]); c.stroke(); }
      else { var rr = Math.max(2, X(o.r) * 1.25); c.beginPath(); if (o.flat) c.ellipse(X(o.x), Y(o.y), rr, rr * 0.75, 0, 0, 6.283); else c.arc(X(o.x), Y(o.y), rr, 0, 6.283); c.globalAlpha = 0.32; c.fill(); c.globalAlpha = 0.95; c.stroke(); }
      c.restore();
    });
  }
  drawImg() {
    var cv = this._icv, sc = this._sc, s = this.st();
    if (!cv || !cv.getContext || !sc || s.pt == null) return;
    var RES = ({ low: [320, 234], hd: [2048, 1500] })[s.res] || [1024, 750], W = RES[0], H = RES[1];
    var k = this._scK + '|' + W;
    if (this._bmpK !== k || (sc.photo && this._bmp && !this._bmp._ready)) { this._bmp = this.renderScene(sc, W, H); this._bmpK = k; }
    var vk = k + '|' + (this._imgMaskKey || '') + '|' + this._hobIdx + '|' + !!this._bmp._ready;
    if (cv._vk === vk && cv.width === W) return;
    cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); c.drawImage(this._bmp, 0, 0); this.drawMasks(c, sc, W, H, this._maskFn || {});
    var ho = this._hobIdx != null ? sc.objs[this._hobIdx] : null;
    if (ho) { var hc = this._maskFn; this.drawMasks(c, sc, W, H, function (o) { return o === ho && (typeof hc !== 'function' || hc(o)) ? '#FFFFFF' : null; }); this.drawMasks(c, sc, W, H, function (o) { return o === ho && (typeof hc !== 'function' || hc(o)) ? '#FFFFFF' : null; }); }
    cv._vk = vk;
  }
  lensAt(e) {
    var s = this.st(), lens = this._lcv, cv = this._icv, host = e && e.currentTarget;
    if (!lens || !cv || !host || !host.getBoundingClientRect) return;
    var tgt = e.target; if (!s.mag || (tgt && tgt.closest && tgt.closest('button, [role=menu], [role=dialog], [role=group]'))) { lens.style.display = 'none'; return; }
    var rc = host.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top;
    if (x < 0 || y < 0 || x > rc.width || y > rc.height) { lens.style.display = 'none'; return; }
    var D = 176, dpr = window.devicePixelRatio || 1, z = s.mag, touch = e.pointerType === 'touch';
    if (lens.width !== Math.round(D * dpr)) { lens.width = Math.round(D * dpr); lens.height = Math.round(D * dpr); }
    lens.style.display = 'block'; lens.style.left = (x - D / 2) + 'px'; lens.style.top = (touch ? y - D - 20 : y - D / 2) + 'px';
    var sc = cv.width / rc.width, sw = D / z * sc, c = lens.getContext('2d');
    c.fillStyle = '#050608'; c.fillRect(0, 0, lens.width, lens.height);
    c.imageSmoothingEnabled = true; c.drawImage(cv, x * sc - sw / 2, y * sc - sw / 2, sw, sw, 0, 0, lens.width, lens.height);
    c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = dpr; c.beginPath(); c.arc(lens.width / 2, lens.height / 2, 7 * dpr, 0, 6.283); c.stroke();
  }
  // which visible mask is under the pointer (smallest hit wins)
  hoverAt(e) {
    var sc = this._sc, fn = this._maskFn, host = e && e.currentTarget, s = this.st();
    if (!sc || typeof fn !== 'function' || !host || !host.getBoundingClientRect || s.pt == null) return;
    var tg2 = e.target; if (tg2 && tg2.closest && tg2.closest('button, [role=menu], [role=dialog], [role=group]')) { if (s.hob) this.setState({ hob: null }); return; }
    var rc = host.getBoundingClientRect(), w = rc.width, h = rc.height, x = e.clientX - rc.left, y = e.clientY - rc.top, best = -1, bestA = 1e12;
    sc.objs.forEach(function (o, i) {
      if (!fn(o)) return;
      var hit = false, area = 0;
      if (o.k === 'line') {
        var tol = Math.max(7, o.w * w * 1.6);
        for (var j = 1; j < o.pts.length; j++) {
          var ax = o.pts[j - 1][0] * w, ay = o.pts[j - 1][1] * h, bx = o.pts[j][0] * w, by = o.pts[j][1] * h, dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
          var tt = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)), px = ax + tt * dx - x, py = ay + tt * dy - y;
          if (px * px + py * py < tol * tol) { hit = true; break; }
        }
        area = tol * 40;
      } else if (o.k === 'hull' || o.k === 'tiny') {
        var ex = (x - o.x * w) / (o.rx * w), ey = (y - o.y * h) / (o.ry * h); hit = ex * ex + ey * ey < 1; area = o.rx * w * o.ry * h * 3.14;
      } else {
        var r = Math.max(6, o.r * w * 1.3), qx = x - o.x * w, qy = y - o.y * h; hit = qx * qx + qy * qy < r * r; area = r * r;
      }
      if (hit && area < bestA) { bestA = area; best = i; }
    });
    var key = best >= 0 ? s.pt + ':' + best : null;
    if (key !== s.hob) this.setState({ hob: key });
  }
  // real scan photos per crop (uploaded) and the spots found on them where detections sit
  photoImg(crop) {
    var U = { growth: '/photos/growth.jpg', citrus: '/photos/citrus.jpg', grapes: '/photos/grapes.jpg', blueberry: '/photos/blueberry.jpg' }[crop];
    if (!U || typeof Image === 'undefined') return null;
    if (!this._ph) this._ph = {};
    if (!this._ph[crop]) { var self = this, im = new Image(); im.onload = function () { self._bmpK = null; self.drawImg(); }; im.src = U; this._ph[crop] = im; }
    return this._ph[crop];
  }
  photoCands() { return {"growth":{"leaf":[[0.4297,0.6964,0.0342],[0.6895,0.3573,0.0328],[0.1936,0.6483,0.032],[0.5557,0.7956,0.0291],[0.3856,0.6078,0.0252],[0.068,0.4452,0.0223],[0.349,0.7145,0.0203],[0.5277,0.7362,0.019],[0.6496,0.4032,0.0113],[0.617,0.7225,0.0104],[0.6301,0.3895,0.0082],[0.6654,0.4268,0.0076],[0.7154,0.2954,0.0071],[0.3808,0.7114,0.0058],[0.9185,0.578,0.0056],[0.646,0.2969,0.0055],[0.7026,0.3076,0.0053],[0.9226,0.6166,0.0047],[0.9231,0.6425,0.0047],[0.3763,0.6434,0.0044],[0.4003,0.7374,0.0043],[0.0607,0.3897,0.0042],[0.0823,0.4017,0.0042],[0.102,0.4361,0.004],[0.3949,0.6415,0.0039],[0.6752,0.28,0.0037],[0.0669,0.404,0.0035],[0.9942,0.5595,0.0034],[0.9468,0.6539,0.0034],[0.5608,0.7606,0.0033],[0.5855,0.7415,0.0031]],"stick":[[0.2647,0.6487,0.0258],[0.7135,0.6449,0.0255],[0.6198,0.4872,0.0219],[0.9378,0.6924,0.0212],[0.1899,0.4924,0.0197],[0.4233,0.8002,0.0193],[0.8238,0.6878,0.0183],[0.0715,0.5273,0.0159],[0.616,0.837,0.0158],[0.3351,0.7998,0.0155],[0.0628,0.6931,0.0151],[0.3744,0.5392,0.0149],[0.1509,0.7608,0.0147],[0.8205,0.8654,0.0142],[0.0293,0.5431,0.0135],[0.944,0.8938,0.0127],[0.5567,0.5893,0.0126],[0.5707,0.459,0.0123],[0.6128,0.5852,0.0093],[0.2884,0.9433,0.0076],[0.5831,0.5922,0.0067],[0.3295,0.8786,0.0067],[0.4866,0.5192,0.0065],[0.3901,0.4184,0.0065],[0.6147,0.6786,0.0064],[0.9625,0.5262,0.0063],[0.1553,0.6692,0.0061],[0.72,0.8555,0.006],[0.5351,0.8214,0.0059],[0.6637,0.4562,0.0057],[0.3547,0.6732,0.0055],[0.4694,0.5351,0.0054],[0.5875,0.6127,0.0051],[0.6843,0.5695,0.005],[0.5461,0.6979,0.005],[0.8171,0.5337,0.0048],[0.0204,0.4345,0.0047],[0.5318,0.8882,0.0046],[0.9911,0.6171,0.0042],[0.9709,0.4974,0.0039],[0.2468,0.9444,0.0038],[0.6237,0.6985,0.0037],[0.5023,0.56,0.0036],[0.4361,0.5659,0.0036],[0.4193,0.5633,0.0036],[0.4215,0.8905,0.0035],[0.3844,0.7518,0.0034]]},"citrus":{"fruit":[[0.6484,0.9747,0.0126],[0.7568,0.4267,0.0121],[0.499,0.572,0.0106],[0.8008,0.5173,0.0096],[0.7754,0.456,0.0095],[0.8662,0.508,0.0093],[0.3916,0.9067,0.0093],[0.5645,0.5187,0.0091],[0.6279,0.984,0.0088],[0.8604,0.4147,0.0088],[0.7783,0.6213,0.0088],[0.3789,0.8333,0.0088],[0.3701,0.8587,0.0088],[0.8447,0.4947,0.0088],[0.1738,0.932,0.0088],[0.7646,0.516,0.0088],[0.4434,0.5093,0.0088],[0.1895,0.92,0.0088],[0.917,0.3587,0.0088],[0.5498,0.624,0.0088],[0.5029,0.5413,0.0088],[0.4619,0.536,0.0088],[0.0908,0.8707,0.0088],[0.8818,0.4987,0.0088],[0.8789,0.6947,0.0088],[0.6416,0.5853,0.0088],[0.5117,0.54,0.0088],[0.4473,0.632,0.0088],[0.082,0.912,0.0088],[0.7744,0.516,0.0088],[0.7031,0.2413,0.0088],[0.5908,0.7293,0.0088],[0.5645,0.5547,0.0088],[0.499,0.428,0.0088],[0.4688,0.5613,0.0088],[0.4678,0.364,0.0088],[0.4561,0.908,0.0088],[0.4141,0.6413,0.0088],[0.1914,0.556,0.0088],[0.0195,0.4333,0.0107],[0.1025,0.464,0.0107],[0.127,0.4733,0.0107],[0.1436,0.3973,0.0107],[0.2656,0.3413,0.0107],[0.2285,0.5,0.0107],[0.3496,0.28,0.0107],[0.3594,0.3,0.0107],[0.374,0.3027,0.0107],[0.376,0.3227,0.0107],[0.293,0.4213,0.0107],[0.3223,0.64,0.0107],[0.4023,0.6867,0.0107],[0.4023,0.756,0.0107],[0.2344,0.76,0.0107],[0.041,0.7333,0.0107],[0.0586,0.7,0.0107],[0.0117,0.6107,0.0107],[0.1191,0.6493,0.0107],[0.4004,0.6587,0.0107],[0.5146,0.316,0.0107],[0.5645,0.3933,0.0107],[0.6494,0.288,0.0107],[0.7178,0.264,0.0107],[0.8984,0.404,0.0107],[0.9326,0.5493,0.0107],[0.9619,0.5573,0.0107],[0.9863,0.684,0.0107],[0.9521,0.1667,0.0107],[0.877,0.5307,0.0107],[0.7471,0.5573,0.0107],[0.6807,0.6227,0.0107],[0.625,0.596,0.0107],[0.6299,0.82,0.0107],[0.5469,0.6533,0.0107],[0.5273,0.6667,0.0107],[0.1807,0.32,0.0107],[0.0635,0.3093,0.0107]]},"grapes":{"cluster":[[0.378,0.3184,0.0453],[0.3126,0.0627,0.0347],[0.5807,0.3323,0.0328],[0.2053,0.2845,0.0257],[0.1237,0.3372,0.0221],[0.1657,0.2252,0.0156],[0.8283,0.0878,0.0148],[0.0809,0.2963,0.0146],[0.9262,0.0521,0.0142],[0.6262,0.0641,0.0142],[0.357,0.274,0.0139],[0.3318,0.2298,0.0135],[0.2931,0.1476,0.0132]],"berry":[[0.3713,0.2799,0.0074],[0.8413,0.6482,0.0073],[0.0937,0.293,0.0071],[0.6823,0.0687,0.007],[0.4596,0.0528,0.0069],[0.2063,0.2545,0.0068],[0.1073,0.3454,0.0066],[0.3312,0.2388,0.0064],[0.598,0.0621,0.0061],[0.7963,0.0831,0.0059],[0.1781,0.2902,0.0057],[0.1975,0.2208,0.0054],[0.1051,0.3989,0.0054],[0.3801,0.3144,0.0053],[0.225,0.3124,0.0053],[0.5527,0.3037,0.0051],[0.9591,0.0224,0.005],[0.5439,0.3331,0.005],[0.1906,0.3136,0.0048],[0.1491,0.3222,0.0048],[0.4177,0.2998,0.0047],[0.1142,0.2974,0.0047],[0.2957,0.3345,0.0047],[0.5812,0.2853,0.0045],[0.3996,0.2714,0.0045],[0.1504,0.2894,0.0044],[0.5512,0.3469,0.0042],[0.4126,0.2324,0.0041],[0.3923,0.2811,0.0041],[0.3319,0.1065,0.0041],[0.5438,0.3185,0.004],[0.3419,0.0804,0.004],[0.3419,0.2794,0.0038],[0.1448,0.3326,0.0038],[0.4288,0.056,0.0038],[0.6996,0.0689,0.0038],[0.3554,0.2626,0.0037],[0.5513,0.361,0.0037],[0.3548,0.067,0.0036],[0.3348,0.3044,0.0036],[0.5356,0.3422,0.0035],[0.4116,0.0541,0.0035],[0.6586,0.0659,0.0035],[0.3129,0.3035,0.0035],[0.4497,0.2735,0.0033],[0.3,0.1207,0.0032],[0.1383,0.3432,0.0032],[0.3511,0.2502,0.0031],[0.4409,0.0521,0.003],[0.1448,0.2063,0.003],[0.383,0.2993,0.003],[0.3673,0.3624,0.003],[0.3138,0.1165,0.003],[0.3644,0.2679,0.0029],[0.1222,0.3652,0.0029],[0.5719,0.2861,0.0028],[0.3497,0.2673,0.0028],[0.5878,0.2651,0.0027],[0.4332,0.0444,0.0026],[0.3254,0.1189,0.0026],[0.4834,0.3068,0.0026],[0.3343,0.3636,0.0026],[0.1509,0.2364,0.0026],[0.3098,0.2744,0.0026],[0.3029,0.293,0.0026],[0.3354,0.0901,0.0025],[0.5752,0.2762,0.0025],[0.3077,0.2872,0.0025],[0.3914,0.2979,0.0025],[0.373,0.2989,0.0025],[0.5074,0.0564,0.0024],[0.2769,0.1006,0.0024],[0.4571,0.0567,0.0023],[0.8633,0.0928,0.0023],[0.5382,0.3116,0.0023],[0.9514,0.3388,0.0023],[0.1716,0.2626,0.0023],[0.1426,0.3075,0.0023],[0.2203,0.325,0.0023],[0.6115,0.0546,0.0022],[0.3838,0.388,0.0022],[0.8348,0.5592,0.0022],[0.9507,0.0287,0.0021],[0.3931,0.0563,0.0021],[0.371,0.2656,0.0021],[0.4165,0.2827,0.0021],[0.1502,0.3082,0.0021],[0.4767,0.3204,0.0021],[0.3391,0.3628,0.0021],[0.4035,0.3933,0.0021],[0.2863,0.3368,0.002],[0.4857,0.0729,0.0019],[0.3117,0.2792,0.0019],[0.5751,0.2968,0.0019],[0.6326,0.0687,0.0018],[0.3622,0.2594,0.0018],[0.4321,0.309,0.0018],[0.4099,0.3412,0.0018],[0.1183,0.3533,0.0018],[0.8477,0.4874,0.0018],[0.3197,0.2532,0.0017],[0.4058,0.2583,0.0017],[0.425,0.278,0.0017],[0.1826,0.2793,0.0017],[0.3641,0.301,0.0017],[0.3784,0.3238,0.0017],[0.2162,0.3277,0.0017],[0.4069,0.3802,0.0017],[0.2888,0.0046,0.0016],[0.529,0.0514,0.0016],[0.6272,0.0646,0.0016],[0.561,0.2949,0.0016],[0.3721,0.3078,0.0016],[0.9824,0.356,0.0016],[0.5746,0.3787,0.0016],[0.8999,0.0827,0.0015],[0.3494,0.2038,0.0015],[0.3423,0.264,0.0015],[0.5967,0.2647,0.0015],[0.1021,0.2853,0.0015],[0.4497,0.3013,0.0015],[0.4027,0.3349,0.0015],[0.1431,0.3453,0.0015],[0.4028,0.384,0.0015]],"cane":[[0.3162,0.2653,0.0056],[0.3007,0.8071,0.0054],[0.2842,0.8997,0.0043],[0.5223,0.7857,0.0039],[0.8418,0.576,0.0038],[0.4597,0.3669,0.0036],[0.851,0.4442,0.0036],[0.2786,0.5363,0.0034],[0.2162,0.3442,0.0034],[0.2675,0.5991,0.0034],[0.3015,0.7748,0.0034],[0.3051,0.2903,0.003],[0.2693,0.9674,0.003],[0.4902,0.9027,0.0029],[0.293,0.8609,0.0028],[0.4933,0.8868,0.0027],[0.2272,0.5627,0.0026],[0.2089,0.6323,0.0026],[0.3061,0.6545,0.0026],[0.3473,0.2687,0.0026],[0.3499,0.2967,0.0026],[0.2588,0.6459,0.0026],[0.6357,0.8865,0.0026],[0.3363,0.3646,0.0025],[0.6318,0.908,0.0025],[0.465,0.9927,0.0024],[0.3371,0.2275,0.0023],[0.4526,0.3649,0.0023],[0.2243,0.5761,0.0023],[0.8496,0.4613,0.0023],[0.6426,0.804,0.0023],[0.2719,0.9547,0.0023],[0.3045,0.717,0.0022],[0.3458,0.9143,0.0022],[0.3098,0.918,0.0022],[0.2786,0.9247,0.0022],[0.6177,0.9627,0.0022],[0.2402,0.7013,0.0021],[0.165,0.744,0.0021],[0.5011,0.8532,0.0021],[0.2801,0.9176,0.0021],[0.3413,0.9292,0.0021],[0.1987,0.662,0.0021],[0.6416,0.8153,0.0021],[0.2955,0.8496,0.0021],[0.4722,0.9687,0.0021],[0.3883,0.1153,0.002],[0.3225,0.5637,0.002],[0.1777,0.7139,0.002],[0.3385,0.9379,0.002],[0.3748,0.2333,0.0019],[0.2432,0.3704,0.0019],[0.2223,0.8323,0.0019],[0.6379,0.8613,0.0019],[0.2451,0.468,0.0018],[0.5589,0.572,0.0018],[0.1703,0.732,0.0018],[0.6436,0.796,0.0018],[0.6387,0.8493,0.0018],[0.3979,0.1613,0.0017],[0.5615,0.19,0.0017],[0.2819,0.3457,0.0017],[0.3337,0.3724,0.0017],[0.8486,0.474,0.0017],[0.5579,0.5844,0.0017],[0.2437,0.692,0.0017],[0.6159,0.9697,0.0017],[0.3325,0.98,0.0017],[0.4683,0.9813,0.0017],[0.3345,0.9867,0.0017]]},"blueberry":{"berry":[[0.4827,0.5729,0.011],[0.7291,0.4883,0.0103],[0.5413,0.5749,0.0101],[0.4638,0.7802,0.0099],[0.6537,0.7045,0.0096],[0.5722,0.6032,0.0096],[0.4082,0.6682,0.0096],[0.3133,0.6727,0.0091],[0.2791,0.6504,0.0086],[0.7138,0.5149,0.0082],[0.3098,0.647,0.008],[0.2765,0.6838,0.0078],[0.4829,0.5042,0.0075],[0.5276,0.6172,0.0075],[0.3981,0.6172,0.0072],[0.8181,0.5449,0.0071],[0.4728,0.8163,0.007],[0.4709,0.854,0.007],[0.0927,0.6924,0.0069],[0.6294,0.4902,0.0067],[0.4721,0.6568,0.0066],[0.1796,0.5379,0.0064],[0.5004,0.1314,0.0064],[0.6772,0.4644,0.0063],[0.3946,0.7291,0.0063],[0.6727,0.4938,0.0062],[0.4891,0.8353,0.0062],[0.3126,0.5611,0.0059],[0.5103,0.8084,0.0058],[0.5028,0.5316,0.0057],[0.6284,0.5668,0.0057],[0.4787,0.8844,0.0057],[0.4297,0.9924,0.0057],[0.4683,0.5218,0.0056],[0.6734,0.5161,0.0056],[0.564,0.6638,0.0054],[0.3045,0.7502,0.0054],[0.4304,0.7905,0.0054],[0.2621,0.6439,0.0053],[0.7271,0.6634,0.0053],[0.5342,0.82,0.0053],[0.7237,0.7658,0.0052],[0.5946,0.6619,0.0052],[0.6669,0.6786,0.0052],[0.0802,0.6876,0.005],[0.469,0.4818,0.005],[0.8251,0.6495,0.0049],[0.4962,0.4852,0.0048],[0.4782,0.4329,0.0048],[0.3992,0.6507,0.0048],[0.6692,0.4449,0.0047],[0.4717,0.6123,0.0047],[0.103,0.6941,0.0047],[0.4386,0.506,0.0046],[0.5254,0.5726,0.0046],[0.4929,0.8837,0.0046],[0.7237,0.8156,0.0045],[0.4371,0.5799,0.0045],[0.0986,0.7084,0.0044],[0.5561,0.5137,0.0044],[0.5788,0.6221,0.0044],[0.2294,0.5454,0.0043],[0.0889,0.7128,0.0043],[0.6781,0.8974,0.0043],[0.4747,0.5996,0.0043],[0.0802,0.7042,0.0043],[0.4892,0.8696,0.0043],[0.6244,0.9256,0.0043],[0.7883,0.601,0.0042],[0.467,0.6354,0.0042],[0.0917,0.674,0.0042],[0.6874,0.5198,0.0042],[0.4058,0.5014,0.0041],[0.6146,0.664,0.0041],[0.7422,0.5556,0.004],[0.4726,0.7593,0.004],[0.2947,0.4345,0.0039],[0.7113,0.5373,0.0039],[0.234,0.6179,0.0039],[0.7488,0.8812,0.0038],[0.4762,0.0304,0.0038],[0.2967,0.6568,0.0038],[0.4488,0.7789,0.0038],[0.4754,0.4471,0.0037],[0.4235,0.6372,0.0037],[0.5447,0.8265,0.0037],[0.6404,0.5489,0.0037],[0.589,0.6279,0.0037],[0.2346,0.6323,0.0037],[0.6752,0.6497,0.0037],[0.6346,0.727,0.0037],[0.688,0.6423,0.0036],[0.3651,0.6714,0.0036],[0.0613,0.6806,0.0036],[0.5665,0.5273,0.0036],[0.5128,0.7405,0.0036],[0.375,0.5057,0.0035],[0.6159,0.6958,0.0035],[0.3211,0.495,0.0034],[0.8269,0.6643,0.0034],[0.455,0.6681,0.0034],[0.3749,0.6803,0.0034],[0.4718,0.1239,0.0034],[0.7646,0.5613,0.0034],[0.3187,0.6911,0.0034],[0.3813,0.7403,0.0034],[0.2659,0.7504,0.0034],[0.4416,0.5614,0.0033],[0.5915,0.8244,0.0033],[0.4992,0.8717,0.0033],[0.4303,0.7508,0.0033],[0.4977,0.8388,0.0033],[0.1919,0.3711,0.0032],[0.398,0.5411,0.0032],[0.4378,0.8024,0.0032],[0.4097,0.4182,0.0032],[0.7003,0.4433,0.0032],[0.7323,0.5121,0.0031],[0.6307,0.5345,0.0031],[0.5522,0.6378,0.0031],[0.4384,0.7871,0.0031],[0.4399,0.8229,0.0031],[0.1821,0.3692,0.0031],[0.2559,0.44,0.0031],[0.2648,0.7406,0.0031],[0.6956,0.8419,0.0031],[0.3839,0.598,0.003],[0.5972,0.6116,0.003],[0.3981,0.7882,0.003],[0.7627,0.8385,0.003],[0.4113,0.557,0.003],[0.5677,0.5575,0.003],[0.4478,0.7434,0.003],[0.3902,0.7946,0.003],[0.2135,0.621,0.0029],[0.3656,0.6336,0.0029],[0.4109,0.6481,0.0029],[0.9332,0.7574,0.0029],[0.7625,0.5264,0.0029],[0.4297,0.6394,0.0029],[0.3646,0.6852,0.0029],[0.6729,0.9147,0.0029],[0.437,0.6987,0.0028],[0.3786,0.4752,0.0028],[0.8055,0.5705,0.0028],[0.7226,0.5734,0.0028],[0.8288,0.6119,0.0028],[0.4486,0.4843,0.0027],[0.4186,0.4536,0.0026],[0.2905,0.6645,0.0026],[0.4593,0.698,0.0026],[0.3989,0.7958,0.0026],[0.633,0.9055,0.0026],[0.1754,0.3832,0.0025],[0.6592,0.5587,0.0025],[0.4331,0.5665,0.0025],[0.0509,0.663,0.0025],[0.4736,0.6938,0.0025],[0.4353,0.7729,0.0025],[0.7021,0.8465,0.0025],[0.6633,0.9032,0.0025],[0.3093,0.4512,0.0025],[0.3911,0.4917,0.0025],[0.8174,0.4993,0.0025],[0.2258,0.566,0.0025],[0.4629,0.662,0.0025],[0.5904,0.6867,0.0025],[0.6466,0.4095,0.0024],[0.4039,0.4114,0.0024],[0.386,0.4519,0.0024],[0.1034,0.559,0.0024],[0.7949,0.6098,0.0024],[0.7161,0.761,0.0024],[0.4584,0.122,0.0023],[0.7164,0.4657,0.0023],[0.4195,0.4756,0.0023],[0.7007,0.4903,0.0023],[0.5837,0.5254,0.0023],[0.8224,0.6045,0.0023],[0.51,0.7318,0.0023],[0.4112,0.852,0.0023],[0.4825,0.0474,0.0023],[0.369,0.4584,0.0023],[0.3335,0.4915,0.0023],[0.5003,0.515,0.0023],[0.3137,0.5698,0.0023],[0.291,0.6437,0.0023],[0.8357,0.6613,0.0023],[0.2949,0.6747,0.0023],[0.6035,0.6758,0.0023],[0.7861,0.6978,0.0023],[0.1656,0.7569,0.0023],[0.4487,0.421,0.0022],[0.5052,0.4575,0.0022],[0.4719,0.4607,0.0022],[0.8407,0.664,0.0022],[0.5991,0.6867,0.0022],[0.4121,0.6993,0.0022],[0.4224,0.703,0.0022],[0.5173,0.7474,0.0022]],"pink":[[0.6497,0.5193,0.0091],[0.4791,0.5714,0.008],[0.5729,0.5955,0.0059],[0.3993,0.6177,0.0051],[0.5481,0.8043,0.0045],[0.0471,0.6857,0.0043],[0.6346,0.5174,0.0041],[0.2235,0.5665,0.004],[0.8137,0.5439,0.0039],[0.8239,0.5456,0.0038],[0.7773,0.5359,0.0037],[0.7941,0.5349,0.0035],[0.4067,0.5994,0.0034],[0.4074,0.5003,0.003],[0.8676,0.6413,0.0029],[0.3914,0.5975,0.0028],[0.7004,0.4429,0.0027],[0.7815,0.5436,0.0026],[0.3981,0.6519,0.0026],[0.2215,0.5822,0.0026],[0.4229,0.5887,0.0025],[0.1892,0.4141,0.0022],[0.4916,0.5734,0.0022],[0.5083,0.664,0.0022],[0.5977,0.5376,0.0021],[0.2178,0.5742,0.0018],[0.5029,0.6533,0.0018],[0.7856,0.5347,0.0016],[0.2075,0.5433,0.0016],[0.2036,0.5533,0.0016],[0.7539,0.6753,0.0016],[0.8657,0.868,0.0016],[0.2529,0.4387,0.0012],[0.6729,0.4613,0.0012],[0.3242,0.4907,0.0012],[0.4551,0.496,0.0012],[0.583,0.5227,0.0012],[0.1934,0.5533,0.0012],[0.3916,0.5907,0.0012],[0.4004,0.596,0.0012],[0.4346,0.636,0.0012],[0.5,0.648,0.0012],[0.3115,0.6627,0.0012],[0.5137,0.6773,0.0012],[0.7471,0.6827,0.0012],[0.543,0.7973,0.0012],[0.876,0.872,0.0012],[0.6367,0.908,0.0012],[0.626,0.924,0.0012]]}}; }
  stepPt(pt, dir) { var n = this.data().POINTS; return (pt + dir + n) % n; }
  schedPlay() {
    var self = this;
    if (this._playT) clearTimeout(this._playT);
    this._playT = setTimeout(function () {
      self._playT = null;
      var s = self.st();
      if (!s.playing || s.pt == null) return;
      self.setState({ pt: self.stepPt(s.pt, 1), hseg: null, hbar: null, bsel: null });
      self.schedPlay();
    }, 10000);
  }
  // one detection card in the near term: totals per plant / meter / block above a bar per class; measurements as averages
  fillTable(it, T) {
    var n = T.head.length;
    it.isTable = true; it.isBars = false; it.isHeat = false; it.isRows = false; it.isNear = false; it.pinned = false;
    it.readLead = ''; it.readRest = T.title;
    it.tableLabel = it.name + ': ' + T.title;
    it.tableCols = T.wide ? '92px repeat(' + (n - 1) + ', 58px)' : 'minmax(0, 1.5fr) repeat(' + (n - 1) + ', minmax(0, 1fr))';
    it.tableMinW = T.wide ? (92 + 58 * (n - 1)) + 'px' : '0px';
    it.tableHead = T.head.map(function (t, i) { return { t: t, align: i ? 'right' : 'left' }; });
    it.tableRows = T.rows.map(function (r, ri) {
      var last = T.total && ri === T.rows.length - 1;
      return { cells: r.map(function (t, i) { return { t: t, align: i ? 'right' : 'left', color: last ? '#FFFFFF' : (i ? '#FFFFFF' : '#999999') }; }) };
    });
  }
  nearCard(it, d, D, s, num, one, F, TOT, CFG) {
    var self = this, P = D.POINTS, view = it._view || 'count', crop = this.curCrop(), HID = this.seasonHide();
    var sum = function (v) { var a = 0; for (var i = 0; i < v.length; i++) a += v[i]; return a; };
    var inU = function (tt) { return TOT ? tt : tt / P * F; };
    var fU = function (v) { return TOT || v >= 100 ? num(Math.round(v)) : one(v); };
    var uName = TOT ? 'in total' : F === 3 ? 'per plant' : F === 4 ? 'per meter' : 'per scan point';
    var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
    var shortN = function (n) { return crop === 'blueberry' ? n.split(' ')[0] : n; };
    var E0 = D.EARLY && D.EARLY[d.id], CL = D.CLS && D.CLS[d.id];
    if (E0 && HID[E0.id]) E0 = null;
    var cls = [], legend = null, OCC = 'Some detections are known but occluded from measurements.';
    if (it._bpc) {
      var BL = ['0–25', '25–50', '50–75', '75–100', '100–125', '125–150', '150–175', '175+'], BM = [12.5, 37.5, 62.5, 87.5, 112.5, 137.5, 162.5, 190], BW = [3, 8, 16, 24, 22, 15, 8, 4];
      var nCl = sum(d.vals), bw = sum(BW), berry = D.DET.filter(function (x) { return x.id === 'berry'; })[0], rp = this.ramp(berry ? berry.color : '#C761F6');
      BL.forEach(function (l, q) { var f = q / (BL.length - 1); cls.push({ name: l + ' berries', segs: [{ t: nCl * BW[q] / bw, color: self.rgb(self.mix(rp.lo, rp.hi, f)) }] }); });
      var avgB = BW.reduce(function (a, w, q) { return a + w * BM[q]; }, 0) / bw, pk = 0; BW.forEach(function (w, q) { if (w > BW[pk]) pk = q; });
      it.stats = [{ k: 'Average berries per cluster', v: String(Math.round(avgB)) }, { k: 'Most common', v: BL[pk] + ' berries' }, { k: 'Clusters measured', v: num(nCl) }];
      it.nAxis = 'Clusters ' + uName + ', by berries per cluster';
      it.note = 'Example data, not from the scan. Early clusters have no measurable berries, so only clusters are counted.';
      legend = [{ label: 'Fewer berries', color: cls[0].segs[0].color }, { label: 'More berries', color: cls[cls.length - 1].segs[0].color }];
    } else if (view === 'count') {
      if (CL && CL.length) CL.forEach(function (dk, ci) { cls.push({ name: shortN(dk.name), segs: [{ t: sum(dk.vals), color: dk.color }], off: s.solo != null && s.solo !== ci, only: s.solo === ci, tog: function () { self.setState({ solo: self.st().solo === ci ? null : ci, bh: null, hover: null, pin: null, sel: null }); } }); });
      else {
        var offM = !!E0 && s.offM, offE = !!E0 && s.offE;
        if (E0) cls.push({ name: E0.name, segs: [{ t: sum(E0.vals), color: ({ shoot: '#994779', cluster: '#CDE4B3' })[d.id] || this.rgb(this.mix(this.hex(d.color), [255, 255, 255], 0.55)) }], off: offE, only: offM && !offE, tog: function () { var c = self.st(), so = c.offM && !c.offE; self.setState({ offE: false, offM: !so, bh: null, hover: null, pin: null, sel: null }); } });
        cls.push({ name: d.name, segs: [{ t: sum(d.vals), color: d.color }], off: offM, only: offE && !offM, tog: E0 ? function () { var c = self.st(), so = c.offE && !c.offM; self.setState({ offM: false, offE: !so, bh: null, hover: null, pin: null, sel: null }); } : null });
      }
      it.stats = [];
      it.nAxis = cap(d.noun || d.name.toLowerCase()) + ' ' + uName + ', by class';
    } else {
      var map = { len: ['len', null], dia: ['dia', null], color: ['color', null], glen: ['len', 'growth'], nlen: ['len', 'nogrowth'], fdia: ['dia', 'fruit'], ddia: ['dia', 'drop'], bdia: ['dia', null] };
      var mm = map[view], tab = mm ? this.imgTabs(crop).filter(function (x) { return x.id === mm[0]; })[0] : null;
      if (!tab) { it.isNear = false; return; }
      var parts = tab.parts.filter(function (p) { return !mm[1] || p.det === mm[1]; });
      var ut = tab.unit ? (tab.unit === '/16 in' ? '/16 in' : ' ' + tab.unit) : '';
      var cnt = function (p) { if (p.clsName && D.CLS && D.CLS[p.clsName]) return sum(D.CLS[p.clsName][p.clsK].vals); var dd = D.DET.filter(function (x) { return x.id === p.det; })[0]; return dd ? sum(dd.vals) : 0; };
      if (view === 'color') {
        var w = parts[0].w, ws = sum(w), tot = cnt(parts[0]);
        tab.labels.forEach(function (l, q) { cls.push({ name: l, segs: [{ t: tot * w[q] / ws, color: tab.colors[q] }] }); });
        var top = cls.slice().sort(function (a, b) { return b.segs[0].t - a.segs[0].t; })[0];
        it.stats = [{ k: 'Most common', v: top.name }, { k: 'Share ' + top.name.toLowerCase(), v: Math.round(100 * top.segs[0].t / (tot || 1)) + '%' }, { k: 'Measured', v: num(tot), info: OCC }];
        it.nAxis = cap(d.noun || 'berries') + ' ' + uName + ', by color';
      } else {
        // size distribution: one bar per size bucket, stacked by class (blueberry stages) where there are several
        var PC = parts.map(function (p) { var n = cnt(p), sw = sum(p.w); return { name: shortN(p.name), color: p.clsName ? ((D.CLS[p.clsName] || [])[p.clsK] || {}).color || '#999999' : d.color, n: n, f: p.w.map(function (x) { return sw ? x / sw : 0; }) }; });
        tab.labels.forEach(function (l, q) { cls.push({ name: l + ut, segs: PC.map(function (pc) { return { t: pc.n * pc.f[q], color: pc.color, name: pc.name }; }) }); });
        var tw = PC.reduce(function (a, pc) { return a + pc.n; }, 0), avg = 0;
        PC.forEach(function (pc) { pc.f.forEach(function (f, q) { avg += pc.n * f * tab.mid[q]; }); }); avg = tw ? avg / tw : 0;
        it.stats = [{ k: 'Average ' + tab.label.toLowerCase(), v: one(avg) + ut }, { k: 'Measured', v: num(Math.round(tw)), info: OCC }];
        it.nAxis = cap(PC.length > 1 ? (d.noun || 'berries') : (parts[0].noun || d.noun || '')) + ' ' + uName + ', by ' + tab.label.toLowerCase() + ' (' + (tab.unit || '') + ')';
        legend = PC.map(function (pc) { return { label: pc.name, color: pc.color }; });
      }
    }
    var keepNote = it._bpc ? it.note : '';
    it.isBars = false; it.isHeat = false; it.isRows = false; it.isTable = false; it.readLead = ''; it.readRest = ''; it.note = keepNote; it.hasClassNote = false;
    it.isNear = cls.length > 0;
    cls.forEach(function (c) { c.t = c.segs.reduce(function (a, g) { return a + g.t; }, 0); c.v = inU(c.t); });
    var hi = s.bh != null && cls[s.bh] ? s.bh : -1, mx = this.niceMax(Math.max.apply(null, cls.map(function (c) { return c.v; }).concat([0.0001])));
    it.nBars = cls.map(function (c, i) {
      var dim = c.off || (hi >= 0 && hi !== i);
      return { op: dim ? 0.3 : 1, bg: c.only ? 'rgba(255,255,255,0.12)' : (hi === i ? 'rgba(255,255,255,0.08)' : 'transparent'), pressed: c.only ? 'true' : 'false', aria: c.name + ': ' + fU(c.v) + ' ' + uName,
        segs: c.segs.filter(function (g) { return g.t > 0; }).reverse().map(function (g, j) { return { h: (100 * inU(g.t) / mx).toFixed(2) + '%', color: g.color, sep: j ? '1px solid #1C1C1C' : '0' }; }),
        enter: function () { if (self.st().bh !== i) self.setState({ bh: i }); }, pick: c.tog || function () {} };
    });
    var hc = hi >= 0 ? cls[hi] : null;
    it.nTipOn = !!hc; it.nTipName = hc ? hc.name : ''; it.nTipVal = hc ? fU(hc.v) : ''; it.nTipColor = hc ? (hc.segs.length > 1 ? '#999999' : hc.segs[0].color) : 'transparent';
    it.nMarkTop = hc ? (100 - 100 * hc.v / mx).toFixed(2) + '%' : '0%';
    it.nMove = function (e) { var host = e.currentTarget, tip = host && host.querySelector ? host.querySelector('[data-ntip]') : null; if (!tip) return; var rc = host.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top, flip = x > rc.width - 150; tip.style.left = (flip ? x - 12 : x + 12) + 'px'; tip.style.top = Math.max(0, y - 30) + 'px'; tip.style.transform = flip ? 'translateX(-100%)' : 'none'; };
    it.nYl = [1, 0.5].map(function (f) { return { top: (100 - f * 100) + '%', t: fU(mx * f) }; });
    it.nYlOp = hc ? 0.25 : 1;
    it.nLeave = function () { if (self.st().bh != null) self.setState({ bh: null }); };
    it.key = legend || (cls.length ? cls.map(function (c) { return { label: c.name, color: c.segs[0].color, off: c.off, only: c.only, tog: c.tog }; }) : [{ label: d.name, color: d.color }]);
    it.hasKey = true;
    it._nearKey = true;
    if (s.tbl && cls.length) {
      var fT = function (v) { return v >= 100 ? num(Math.round(v)) : one(v); }, multi = cls[0].segs.length > 1, T;
      var first = it._bpc ? 'Berries per cluster' : view === 'count' ? 'Class' : view === 'color' ? 'Color' : 'Size';
      if (multi) {
        var names = cls[0].segs.map(function (g) { return g.name; });
        T = { wide: names.length > 3, title: it.nAxis, head: [first].concat(names).concat([TOT ? 'Total' : 'All']), rows: cls.map(function (c) { return [c.name].concat(c.segs.map(function (g) { return fU(inU(g.t)); })).concat([fU(c.v)]); }) };
      } else {
        var tsum = cls.reduce(function (a, c) { return a + c.t; }, 0);
        var uCol = TOT ? 'Total' : F === 3 ? 'Per plant' : F === 4 ? 'Per meter' : 'Per scan point';
        T = { title: it.nAxis, head: [first, uCol].concat(cls.length > 1 ? ['Share'] : []),
          rows: cls.map(function (c) { return [c.name, fU(c.v)].concat(cls.length > 1 ? [Math.round(100 * c.t / (tsum || 1)) + '%'] : []); }) };
        if (cls.length > 1) { T.rows.push(['All', fU(inU(tsum)), '100%']); T.total = true; }
      }
      this.fillTable(it, T); it.hasKey = false;
    }
  }
  // near term block summary: totals only (no distributions yet). One card: total, per plant and per meter above one bar chart by detection
  blkNear(D, s, num, one) {
    var self = this, NEAR = (s.phase || this.props.phase || 'near') === 'near', ptOn = s.pt != null && s.pt < D.POINTS;
    var seg = function (on) { return { bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400 }; };
    var out = {
      bNear: false, bFar: true, showScopeB: !s.cmp,
      bPhaseNote: NEAR ? 'Near term: totals and averages per detection. Distributions arrive later.' : 'Long term: distributions for every detection.',
      bPhaseOpts: [['near', 'Near term'], ['long', 'Long term']].map(function (o) { var on = (NEAR ? 'near' : 'long') === o[0], g = seg(on); return { label: o[1], pressed: on ? 'true' : 'false', bg: g.bg, fg: g.fg, weight: g.weight, pick: function () { var u = self.st().unit; self.setState({ phase: o[0], open: null, bh: null, solo: null, offM: false, offE: false, unit: o[0] === 'near' && u === 1 ? 3 : u }); } }; })
    };
    return out;
    if (!NEAR || ptOn) return out;
    var P = D.POINTS, KEYN = { bud: 'Bud', shoot: 'Shoot', eshoot: 'E. Shoot', cluster: 'Cluster', ecluster: 'E. Cluster', berry: 'Berry' };
    var sum = function (v) { var a = 0; for (var i = 0; i < v.length; i++) a += v[i]; return a; };
    var parts = [];
    D.DET.forEach(function (d, idx) {
      var cls = D.CLS && D.CLS[d.id], e = D.EARLY && D.EARLY[d.id];
      var add = function (id, name, key, color, vals, sel) { var tt = sum(vals); parts.push({ id: id, name: name, key: key, color: color, t: tt, p: tt / P * 3, m: tt / P * 4, idx: idx, sel: sel }); };
      if (cls && cls.length) cls.forEach(function (dk, ci) { add(dk.id, dk.name, dk.name.split(' ')[0], dk.color, dk.vals, { open: idx, solo: ci, offM: false, offE: false }); });
      else {
        add(d.id, d.name, KEYN[d.id] || d.name, d.color, d.vals, { open: idx, solo: null, offM: false, offE: !!e });
        if (e) add(e.id, e.name, KEYN['e' + d.id] || e.name, ({ shoot: '#994779', cluster: '#CDE4B3' })[d.id] || self.rgb(self.mix(self.hex(d.color), [255, 255, 255], 0.55)), e.vals, { open: idx, solo: null, offM: true, offE: false });
      }
    });
    var isSel = function (p) { var q = p.sel; return s.open === q.open && (q.solo == null ? s.solo == null : s.solo === q.solo) && !!s.offM === q.offM && !!s.offE === q.offE; };
    var selI = -1; parts.forEach(function (p, i) { if (selI < 0 && isSel(p)) selI = i; });
    var pick = function (i) { return function () { var cur = self.st(), p = parts[i], q = p.sel; if (isSel.call(null, p) && cur.open === q.open) self.setState({ open: null, solo: null, offM: false, offE: false, hover: null, pin: null, sel: null }); else self.setState({ open: q.open, solo: q.solo, offM: q.offM, offE: q.offE, view: 'count', hover: null, pin: null, sel: null }); }; };
    var U = s.unit === 'total' ? 't' : s.unit === 4 ? 'm' : 'p', UL = { t: 'Total', p: 'Per plant', m: 'Per meter' };
    var fmt = function (k, v) { return k === 't' ? num(Math.round(v)) : (v >= 100 ? num(Math.round(v)) : one(v)); };
    var hi = s.bh != null && parts[s.bh] ? s.bh : selI, hp = hi >= 0 ? parts[hi] : null;
    var all = { t: 0, p: 0, m: 0 }; parts.forEach(function (p) { all.t += p.t; all.p += p.p; all.m += p.m; });
    var src = hp || all, pre = hp ? hp.key + ' · ' : '';
    out.bTiles = ['t', 'p', 'm'].map(function (k) { var on = k === U; return { k: pre + UL[k], v: fmt(k, src[k]), kc: on ? '#FFFFFF' : '#999999', vc: on ? '#FFFFFF' : '#CCCCCC' }; });
    out.bTabs = [['p', 3, 'Per plant'], ['m', 4, 'Per meter'], ['t', 'total', 'Total']].map(function (o) { var on = U === o[0]; return { label: o[2], pressed: on ? 'true' : 'false', line: on ? '#FFFFFF' : 'transparent', fg: on ? '#FFFFFF' : '#999999', pick: function () { self.setState({ unit: o[1], bh: null, hover: null, pin: null, sel: null }); } }; });
    var mx = this.niceMax(Math.max.apply(null, parts.map(function (p) { return p[U]; })) || 1);
    out.bBars = parts.map(function (p, i) {
      var on = hi === i, pk = selI === i;
      return { h: (100 * p[U] / mx).toFixed(2) + '%', color: p.color, op: hi >= 0 && !on ? 0.35 : 1, bg: pk ? 'rgba(255,255,255,0.12)' : (s.bh === i ? 'rgba(255,255,255,0.08)' : 'transparent'), pressed: pk ? 'true' : 'false',
        aria: p.name + ', ' + UL[U].toLowerCase() + ': ' + fmt(U, p[U]),
        enter: function () { if (self.st().bh !== i) self.setState({ bh: i }); }, pick: pick(i) };
    });
    out.bKey = parts.map(function (p, i) { var pk = selI === i; return { label: p.key, color: p.color, pressed: pk ? 'true' : 'false', bg: pk ? '#262626' : 'transparent', op: selI >= 0 && !pk ? 0.5 : 1, pick: pick(i) }; });
    out.bYl = [1, 0.5].map(function (f) { return { top: (100 - f * 100) + '%', t: fmt(U, mx * f) }; });
    out.bH = s.big ? '220px' : '160px';
    out.bAxis = 'Detections ' + (U === 't' ? 'in total' : UL[U].toLowerCase());
    out.bLeave = function () { if (self.st().bh != null) self.setState({ bh: null }); };
    out.bChart = !s.bTbl; out.bTable = !!s.bTbl;
    out.bSwap = function () { self.setState({ bTbl: !self.st().bTbl, bh: null }); };
    out.bSwapLabel = s.bTbl ? 'Show as chart' : 'Show as table';
    out.bSwapIcon = s.bTbl ? 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13' : 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19';
    out.bRows = parts.map(function (p) { return { name: p.name, color: p.color, t: fmt('t', p.t), p: fmt('p', p.p), m: fmt('m', p.m), weight: 400 }; });
    out.bRows.push({ name: 'All detections', color: 'transparent', t: fmt('t', all.t), p: fmt('p', all.p), m: fmt('m', all.m), weight: 600 });
    return out;
  }
  // everything the image summary shows for the selected point
  imgView(D0, s, num, one, blockNm) {
    var NEAR = (s.phase || this.props.phase || 'near') === 'near', NG = NEAR ? 1 : 3;
    var self = this, pt = s.pt, C = this.ptCtx(D0, pt), crop = this.curCrop(), SER = this.ptSeries(D0, C, pt);
    var fmt = function (v) { return v >= 100 ? num(Math.round(v)) : one(v); };
    var fmtT = function (v) { return (Math.round(v * 10) / 10).toLocaleString('en-US'); };
    var posInRow = C.inRow + 1, nRow = C.rix.length, rowN = C.row + 1;
    // measurement tabs, with this image's values per detection
    var TB = this.imgTabs(crop);
    TB.forEach(function (t) { t.parts.forEach(function (p) { p.v = self.tabPart(D0, C, t, p, pt); }); });
    var key = crop + '|' + s.r + '|' + s.b + '|' + s.di + '|' + pt, sc = this.sceneFor(crop, key, pt, SER, TB);
    var tabIds = ['count'].concat(TB.map(function (t) { return t.id; })), tabId = tabIds.indexOf(s.itab) >= 0 ? s.itab : 'count';
    var tab = tabId === 'count' ? null : TB.filter(function (t) { return t.id === tabId; })[0];
    var pIdx = tab ? Math.min(tab.parts.length - 1, (s.tabPart || {})[tab.id] || 0) : 0, part = tab ? tab.parts[pIdx] : null;
    var tot = { sel: 0, r: 0, b: 0 }; SER.forEach(function (p) { tot.sel += p.sel; tot.r += p.r; tot.b += p.b; });
    // masks: by detection on Count; on a measurement tab only the measured detection, shaded by its bin
    var colorOf = {}; SER.forEach(function (p) { colorOf[p.id] = p.color; });
    var hBin = tab && s.hbar && s.hbar.indexOf(tab.id + ':') === 0 ? +s.hbar.split(':')[1] : null, sBin = tab && s.bsel && s.bsel.indexOf(tab.id + ':') === 0 ? +s.bsel.split(':')[1] : null, fBin = hBin != null ? hBin : sBin;
    if (!tab) {
      var fDet = s.hseg != null && SER[s.hseg] ? SER[s.hseg].id : s.pf;
      this._maskFn = function (o) { return s.mOn && !s.mHide[o.part] && (!fDet || fDet === o.part) ? colorOf[o.part] : null; };
      this._imgMaskKey = 'count|' + s.mOn + '|' + JSON.stringify(s.mHide) + '|' + fDet;
    } else {
      this._maskFn = function (o) { if (!s.mOn || !tab.parts.some(function (pp) { return self.partMatch(o, pp); }) || !o.m || o.m[tab.id] == null) return null; if (fBin != null && o.m[tab.id] !== fBin) return null; return tab.colors[o.m[tab.id]]; };
      this._imgMaskKey = tab.id + '|' + fBin + '|' + s.mOn;
    }
    var shownMasks = sc.objs.filter(function (o) { return !!self._maskFn(o); }).length;
    // ---- Count tab
    var axMax = this.niceMax(NEAR ? tot.sel : Math.max(tot.sel, tot.r, tot.b));
    var mkBar = function (label, kk, tv) {
      return { label: label, w: (100 * tv / axMax).toFixed(2) + '%', segs: SER.map(function (p, i) { return [p, i]; }).filter(function (x) { return x[0][kk] > 0; }).map(function (x) {
        var p = x[0], i = x[1];
        return { w: (100 * p[kk] / tv).toFixed(3) + '%', color: p.color, op: s.hseg != null ? (s.hseg === i ? 1 : 0.3) : (s.pf && s.pf !== p.id ? 0.3 : 1),
          aria: p.name + ', ' + label + ': ' + (kk === 'sel' ? num(p[kk]) : fmt(p[kk])),
          enter: function () { if (self.st().hseg !== i) self.setState({ hseg: i }); },
          pick: function () { var cur = self.st(); self.setState({ pf: cur.pf === p.id ? null : p.id }); } };
      }) };
    };
    var hp = s.hseg != null ? SER[s.hseg] : (s.pf ? SER.filter(function (p) { return p.id === s.pf; })[0] || null : null);
    var dLegend = SER.map(function (p) {
      var on = s.pf === p.id, dl = p.b ? Math.round((p.sel - p.b) / p.b * 100) : null;
      return { name: p.name, color: p.color, v: num(p.sel), pressed: on ? 'true' : 'false', bg: on ? '#262626' : 'transparent', op: s.pf && !on ? 0.5 : 1,
        delta: dl == null ? 'none in block' : (dl === 0 ? 'same as block avg' : (dl > 0 ? '+' : '−') + Math.abs(dl) + '% vs block avg'),
        pick: function () { var cur = self.st(); self.setState({ pf: cur.pf === p.id ? null : p.id }); } };
    });
    var dlt = function (x, bb) { if (!bb) return x ? 'none in block avg' : ''; var d = Math.round((x - bb) / bb * 100); return d === 0 ? 'same as block avg' : (d > 0 ? '+' : '\u2212') + Math.abs(d) + '% vs block avg'; };
    var dTiles = hp ? [{ k: 'This image · ' + hp.name, v: num(hp.sel) }, { k: 'Row avg · ' + hp.name, v: fmt(hp.r) }, { k: 'Block avg · ' + hp.name, v: fmt(hp.b) }]
      : [{ k: 'This image', v: num(tot.sel) }, { k: 'Row avg', v: fmt(tot.r) }, { k: 'Block avg', v: fmt(tot.b) }];
    var KEYN = { bud: 'Bud', shoot: 'Shoot', eshoot: 'E. Shoot', cluster: 'Cluster', ecluster: 'E. Cluster', berry: 'Berry' };
    var dKey = SER.map(function (p) { var on = s.pf === p.id; return { label: crop === 'grapes' && KEYN[p.id] ? KEYN[p.id] : (p.short === 'Early' ? p.name : p.short), color: p.color, pressed: on ? 'true' : 'false', bg: on ? '#262626' : 'transparent', op: s.pf && !on ? 0.5 : 1, pick: function () { var cur = self.st(); self.setState({ pf: cur.pf === p.id ? null : p.id }); } }; });
    var dRows = SER.map(function (p) { return { name: p.name, color: p.color, v: num(p.sel), r: fmt(p.r), b: fmt(p.b), weight: 400 }; });
    dRows.push({ name: 'All detections', color: 'transparent', v: num(tot.sel), r: fmt(tot.r), b: fmt(tot.b), weight: 600 });
    // ---- measurement tab
    var M = { mLegOn: false, mLeg: [], isMeas: !!tab, mHasParts: false, mParts: [], mStats: [], mGroups: [], mYl: [], mRows: [], mKey: [], mIsRamp: false, mIsSw: false, mRead: '', mNote: '', mRamp: '', mLo: '', mHi: '', mRampTitle: '', mBinHead: '', mTableLabel: '', mH: s.big ? '220px' : '128px', mAxis: '' };
    if (tab) {
      var multi = tab.parts.length > 1, sumArr = function (k) { var o = tab.labels.map(function () { return 0; }); tab.parts.forEach(function (pp) { pp.v[k].forEach(function (x, q) { o[q] += x; }); }); return o; };
      var V = multi ? { sel: sumArr('sel'), row: sumArr('row'), blk: sumArr('blk') } : part.v, nb = tab.labels.length, isColor = tab.id === 'color', ut = tab.unit ? (tab.unit === '/16 in' ? '/16 in' : ' ' + tab.unit) : '';
      var GR = [['Image', 'sel'], ['Row avg', 'row'], ['Block avg', 'blk']].slice(0, NG);
      var mx = 0; GR.forEach(function (g) { V[g[1]].forEach(function (x) { mx = Math.max(mx, x); }); });
      var yMax = this.niceMax(mx), hq = fBin;
      var sumOf = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
      var avgOf = function (a) { var t = sumOf(a), w = 0; a.forEach(function (x, q) { w += x * tab.mid[q]; }); return t ? w / t : null; };
      var topOf = function (a) { var t = sumOf(a), bi = 0; a.forEach(function (x, q) { if (x > a[bi]) bi = q; }); return t ? tab.labels[bi] + ' ' + Math.round(100 * a[bi] / t) + '%' : '—'; };
      var pct = function (x, tt) { return tt ? Math.round(100 * x / tt) + '% of ' : ''; };
      if (hq != null) {
        var lab = tab.labels[hq] + ut, tS = sumOf(V.sel), tR = sumOf(V.row), tB = sumOf(V.blk);
        M.mStats = [{ k: 'This image · ' + lab, v: num(V.sel[hq]) + (tS ? ' (' + Math.round(100 * V.sel[hq] / tS) + '%)' : '') },
          { k: 'Row avg · ' + lab, v: fmt(V.row[hq]) + (tR ? ' (' + Math.round(100 * V.row[hq] / tR) + '%)' : '') },
          { k: 'Block avg · ' + lab, v: fmt(V.blk[hq]) + (tB ? ' (' + Math.round(100 * V.blk[hq] / tB) + '%)' : '') }];
      } else M.mStats = GR.map(function (g, gi) { var a = V[g[1]]; return { k: (isColor ? ['Most common in image', 'Most common in row', 'Most common in block'] : ['Avg in image', 'Row avg', 'Block avg'])[gi], v: isColor ? topOf(a) : (avgOf(a) == null ? '—' : one(avgOf(a)) + ut), }; });
      M.mGroups = GR.map(function (g, gi) {
        return { label: gi ? g[0] : 'This image', bars: tab.labels.map(function (lab2, q) {
          var v = V[g[1]][q], hk = tab.id + ':' + q, on = hq === q;
          var segs = multi ? tab.parts.map(function (pp) { return { v: pp.v[g[1]][q], color: colorOf[pp.det] || '#999999' }; }).filter(function (x) { return x.v > 0; }).reverse().map(function (x, j) { return { h: (100 * x.v / yMax).toFixed(2) + '%', color: x.color, sep: j ? '1px solid #1C1C1C' : '0' }; })
            : [{ h: (100 * v / yMax).toFixed(2) + '%', color: tab.colors[q], sep: '0' }];
          var pk = sBin === q;
          return { h: (100 * v / yMax).toFixed(2) + '%', color: tab.colors[q], segs: segs, bg: pk ? 'rgba(255,255,255,0.12)' : (on ? 'rgba(255,255,255,0.08)' : 'transparent'), op: hq != null && !on ? 0.35 : 1, pressed: pk ? 'true' : 'false', pick: function () { var cur = self.st(); self.setState({ bsel: cur.bsel === hk ? null : hk }); },
            aria: (gi ? g[0] : 'This image') + ', ' + lab2 + ut + ': ' + (multi ? tab.parts.map(function (pp) { return pp.name + ' ' + (gi ? fmt(pp.v[g[1]][q]) : num(pp.v[g[1]][q])); }).join(', ') : (gi ? fmt(v) : num(v)) + ' ' + part.noun),
            enter: function () { if (self.st().hbar !== hk) self.setState({ hbar: hk }); } };
        }) };
      });
      M.mYl = [1, 0.5].map(function (f) { return { top: (100 - f * 100) + '%', t: fmtT(yMax * f) + (multi ? '' : ' ' + part.noun) }; }); M.mAxis = multi ? tab.binHead : part.name + ' ' + (tab.unit ? tab.binHead.charAt(0).toLowerCase() + tab.binHead.slice(1) : 'by color');
      M.mLegOn = multi && !s.dTbl; M.mLeg = multi ? tab.parts.map(function (pp) { return { label: pp.name, color: colorOf[pp.det] || '#999999' }; }) : [];
      var a0 = -1, b0 = -1; V.sel.forEach(function (x, q) { if (x > 0) { if (a0 < 0) a0 = q; b0 = q; } });
      M.mIsRamp = !isColor; M.mIsSw = isColor;
      M.mRamp = 'linear-gradient(90deg, ' + tab.colors.join(', ') + ')';
      M.mRampTitle = 'Mask shade by ' + tab.label.toLowerCase();
      M.mLo = tab.labels[0] + ut; M.mHi = tab.labels[nb - 1] + ut;
      M.mKey = tab.labels.map(function (l, q) { return { label: l, color: tab.colors[q] }; });
      M.mHasParts = false;
      M.mParts = tab.parts.map(function (p, i) {
        var on = i === pIdx;
        return { label: p.name, pressed: on ? 'true' : 'false', cls: on ? 'ui-default' : 'ui-seg', fg: on ? '#FFFFFF' : '#999999',
          pick: function () { var o = {}, kk, cur = self.st().tabPart || {}; for (kk in cur) o[kk] = cur[kk]; o[tab.id] = i; self.setState({ tabPart: o, hbar: null }); } };
      });
      M.mBinHead = tab.binHead; M.mTableLabel = part.name + ' by ' + tab.label.toLowerCase() + ': this image, row average and block average';
      M.mRows = tab.labels.map(function (l, q) { return { name: l + ut, color: tab.colors[q], v: num(V.sel[q]), r: fmt(V.row[q]), b: fmt(V.blk[q]), weight: 400 }; });
      M.mRows.push({ name: 'All', color: 'transparent', v: num(sumOf(V.sel)), r: fmt(sumOf(V.row)), b: fmt(sumOf(V.blk)), weight: 600 });
      M.mNote = (tab.note ? tab.note + ' ' : '') + (s.mOn ? 'Masks on the image show ' + part.noun + ' only, shaded by ' + tab.label.toLowerCase() + '.' : 'Turn masks on to see ' + part.noun + ' shaded by ' + tab.label.toLowerCase() + '.');
    }
    M.mChart = !!tab && !s.dTbl; M.mTable = !!tab && s.dTbl;
    var vz = s.vizMode === 'side' || s.vizMode === 'stacked' ? s.vizMode : 'side';
    var vCount = !tab && vz === 'side';
    if (tab && vz === 'stacked' && !s.dTbl) {
      // measurement as three stacked horizontal bars: each bar split by range, shaded like the masks
      var Vb = V, GRs = [['This image', 'sel'], ['Row avg', 'row'], ['Block avg', 'blk']].slice(0, NG), tots = GRs.map(function (g) { return Vb[g[1]].reduce(function (a2, b2) { return a2 + b2; }, 0); });
      var axM = this.niceMax(Math.max.apply(null, tots)), hq2 = fBin, ut3 = tab.unit ? (tab.unit === '/16 in' ? '/16 in' : ' ' + tab.unit) : '';
      M.mChart = false; M.dHBars = true; M.mLegOn = false;
      M.dBars = GRs.map(function (g, gi) {
        var tv = tots[gi] || 1e-9;
        return { label: g[0], w: (100 * tots[gi] / axM).toFixed(2) + '%', segs: tab.labels.map(function (lab3, q) { return [lab3, q, Vb[g[1]][q]]; }).filter(function (x) { return x[2] > 0; }).map(function (x) {
          var q = x[1], hk = tab.id + ':' + q;
          return { w: (100 * x[2] / tv).toFixed(3) + '%', color: tab.colors[q], op: hq2 != null && hq2 !== q ? 0.3 : 1, aria: g[0] + ', ' + x[0] + ut3 + ': ' + (gi ? fmt(x[2]) : num(x[2])) + ' ' + part.noun,
            enter: function () { if (self.st().hbar !== hk) self.setState({ hbar: hk }); }, pick: function () { var cur = self.st(); self.setState({ bsel: cur.bsel === hk ? null : hk }); } };
        }) };
      });
      M.dTicks = [0, 0.25, 0.5, 0.75, 1].map(function (f, i) { return { left: (f * 100) + '%', tx: i === 0 ? '0' : i === 4 ? '-100%' : '-50%', label: fmtT(axM * f) }; });
      M.dAxis = part.name + ' per image, split by ' + tab.label.toLowerCase();
    }
    if (vCount && !s.dTbl) {
      var GRc = [['This image', 'sel'], ['Row avg', 'r'], ['Block avg', 'b']].slice(0, NG), mxc = 0;
      SER.forEach(function (p) { GRc.forEach(function (g) { mxc = Math.max(mxc, p[g[1]]); }); });
      var yMc = this.niceMax(mxc);
      M.mChart = true;
      M.mGroups = GRc.map(function (g) {
        return { label: g[0], bars: SER.map(function (p, i) {
          var v = p[g[1]], on = s.hseg === i, pk = s.pf === p.id;
          return { h: (100 * v / yMc).toFixed(2) + '%', color: p.color, segs: [{ h: (100 * v / yMc).toFixed(2) + '%', color: p.color, sep: '0' }], bg: pk ? 'rgba(255,255,255,0.12)' : (on ? 'rgba(255,255,255,0.08)' : 'transparent'), pressed: pk ? 'true' : 'false',
            pick: function () { var cur = self.st(); self.setState({ pf: cur.pf === p.id ? null : p.id }); }, op: s.hseg != null ? (on ? 1 : 0.35) : (s.pf && s.pf !== p.id ? 0.35 : 1),
            aria: g[0] + ', ' + p.name + ': ' + (g[1] === 'sel' ? num(v) : fmt(v)),
            enter: function () { if (self.st().hseg !== i) self.setState({ hseg: i }); } };
        }) };
      });
      M.mYl = [1, 0.5].map(function (f) { return { top: (100 - f * 100) + '%', t: fmtT(yMc * f) }; });
      M.mAxis = 'Detections by stage, per image';
    }
    // image identity: id, position and capture time (stand-ins)
    var R = this.rngF((pt * 7919 + s.r * 31 + s.b * 97 + s.di * 13 + 7) >>> 0), hx = function (n2) { var o = ''; for (var i = 0; i < n2; i++) o += Math.floor(R() * 16).toString(16); return o; };
    var U = C.base.U[C.pj], Vv = C.base.V[C.pj];
    var secs = 20 * 3600 + 5 * 60 + C.pj * 2, hh = Math.floor(secs / 3600), mm = Math.floor(secs / 60) % 60;
    var nShown = SER.filter(function (p) { return !s.mHide[p.id]; }).length;
    var RS = { 'default': 'Default', hd: 'HD', low: 'LD' }[s.res];
    var auto = sc.auto, bri = s.bri == null ? auto : s.bri / 100, autoOn = s.bri == null;
    var tg = function (m) { return function () { self.setState({ menu: self.st().menu === m ? null : m }); }; };
    var CROPB = { grapes: 0, blueberry: 1, citrus: 2, growth: 3 };
    var nav = function (dir) { return function () { var cur = self.st(); if (cur.pt == null) return; self.setState({ pt: self.stepPt(cur.pt, dir), hseg: null, hbar: null, bsel: null, menu: null, hob: null }); if (cur.playing) self.schedPlay(); }; };
    var touchUi = this.props.device === 'mobile', IB = ({ row: 1, below: 1, overlay: 1, carousel: 1 })[this.props.imgBar] ? this.props.imgBar : (NEAR ? 'row' : 'overlay');
    var out = {
      ptOn: true, hdrBlock: false, showImgBar: !s.min && IB === 'row', barToolsOnly: !s.min && IB === 'carousel', barBelow: !s.min && IB === 'below', barOverlay: IB === 'overlay', barCarousel: IB === 'carousel',
      hovBottom: IB === 'carousel' ? '60px' : '0px', playBg2: s.playing ? 'rgba(130,187,65,0.85)' : 'rgba(22,22,22,0.62)',
      closePoint: function () { if (self._playT) clearTimeout(self._playT); self._playT = null; self.setState({ pt: null, pf: null, playing: false, menu: null, hseg: null, hbar: null }); },
      imgRef: this._iref, lensRef: this._lref,
      ptImgLabel: 'Scan image ' + posInRow + ' of ' + nRow + ' in ' + blockNm + ', Row ' + rowN + ', ' + num(tot.sel) + ' detections' + (shownMasks ? ', ' + shownMasks + ' masks outlined' : ''),
      briCss: bri.toFixed(2), briBtn: autoOn ? 'Auto' : s.bri + '%', briPct: autoOn ? 'Auto · ' + Math.round(auto * 100) + '%' : s.bri + '%',
      briVal: autoOn ? Math.round(auto * 20) * 5 : s.bri, briAutoX: autoOn ? 'true' : 'false', briSwBg: autoOn ? '#82BB41' : '#4D4D4D', briSwX: autoOn ? '16px' : '2px',
      briSet: function (e) { var v = parseInt(e && e.target ? e.target.value : '', 10); if (!isNaN(v)) self.setState({ bri: v }); },
      briAuto: function () { var cur = self.st(); self.setState({ bri: cur.bri == null ? Math.round(auto * 20) * 5 : null }); },
      tgMask: tg('imask'), mMask: s.menu === 'imask', mMaskX: s.menu === 'imask' ? 'true' : 'false',
      tgBri: tg('ibri'), mBri: s.menu === 'ibri', mBriX: s.menu === 'ibri' ? 'true' : 'false',
      tgRes: tg('ires'), mRes: s.menu === 'ires', mResX: s.menu === 'ires' ? 'true' : 'false',
      tgImore: tg('imore'), mImore: s.menu === 'imore', mImoreX: s.menu === 'imore' ? 'true' : 'false', imoreBg: s.menu === 'imore' ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent',
      maskBtn: !s.mOn ? 'Masks off' : (!tab && nShown < SER.length ? 'Masks · ' + nShown + ' of ' + SER.length : 'Masks'), maskFg: s.mOn ? '#FFFFFF' : '#999999',
      maskState: s.mOn ? 'on' : 'off', maskOnX: s.mOn ? 'true' : 'false', maskSwBg: s.mOn ? '#82BB41' : '#4D4D4D', maskSwX: s.mOn ? '16px' : '2px',
      maskAll: function () { self.setState({ mOn: !self.st().mOn }); },
      maskOpts: SER.map(function (p) {
        var on = !s.mHide[p.id];
        return { label: p.name, n: num(p.sel), color: p.color, pressed: on ? 'true' : 'false', op: s.mOn && !tab ? 1 : 0.5, boxBg: on ? '#FFFFFF' : 'transparent', boxBorder: on ? '#FFFFFF' : '#666666', checkVis: on ? 'visible' : 'hidden',
          pick: function () { var cur = self.st(), h = {}, kk; for (kk in cur.mHide) h[kk] = cur.mHide[kk]; h[p.id] = !h[p.id]; self.setState({ mHide: h, mOn: true }); } };
      }),
      resBtn: RS,
      resOpts: [['default', 'Default'], ['hd', 'High definition'], ['low', 'Low definition']].map(function (o) {
        var on = s.res === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? '#333333' : 'transparent', weight: on ? 600 : 400, pick: function () { self.setState({ res: o[0], menu: null }); } };
      }),
      ptPrev: nav(-1), ptNext: nav(1),
      ptPlay: function () { var cur = self.st(); if (cur.playing) { if (self._playT) clearTimeout(self._playT); self._playT = null; self.setState({ playing: false }); } else { self.setState({ playing: true, menu: null }); self.schedPlay(); } },
      playing: s.playing, playX: s.playing ? 'true' : 'false', playLabel: s.playing ? 'Pause' : 'Play, next image every 10 seconds',
      playIcon: s.playing ? 'M8.5 5V19M15.5 5V19' : 'M7 4.5V19.5L19.5 12Z', playBg: s.playing ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent',
      progCls: pt % 2 ? 'img-prog-a' : 'img-prog-b',
      magOn: s.mag > 0, magChip: (touchUi ? 'Drag to magnify · ' : 'Hover to magnify · ') + s.mag + '×',
      imgCursor: s.mag ? 'none' : 'default', imgTouch: s.mag ? 'none' : 'auto',
      lensMove: function (e) { self.lensAt(e); self.hoverAt(e); }, lensHide: function () { if (self._lcv) self._lcv.style.display = 'none'; if (self.st().hob) self.setState({ hob: null }); },
      magOpts: [[0, 'Off'], [2, '2×'], [3, '3×'], [5, '5×']].map(function (o) {
        var on = s.mag === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400, pick: function () { self.setState({ mag: o[0] }); } };
      }),
      cropOpts: [['grapes', 'Grapes', 'Buds, shoots, clusters, berries'], ['growth', 'Growth / No growth', 'Nursery'], ['citrus', 'Citrus', 'Fruit, drops'], ['blueberry', 'Blueberries', 'Flowers, berries']].filter(function (o) { var allow = self.props && self.props.allowedCrops; return !allow || allow.indexOf(o[0]) >= 0; }).map(function (o) {
        var on = crop === o[0];
        return { label: o[1], meta: o[2], pressed: on ? 'true' : 'false', bg: on ? '#333333' : 'transparent', weight: on ? 600 : 400,
          pick: function () { var bi = CROPB[o[0]]; self._tx = 0; self._ty = 0; self._mask = null; self._poly = []; self.setState({ r: 0, b: bi, lastB: bi, open: null, view: 'count', solo: null, offM: false, offE: false, hide: {}, mHide: {}, pf: null, menu: null, hseg: null, hbar: null, area: null, polyN: 0, pend: null, zoom: 1, hover: null, pin: null, sel: null, itab: 'count' }); } };
      }),
      tabs: [['count', 'Count']].concat(TB.map(function (t) { return [t.id, t.label]; })).map(function (o) {
        var on = tabId === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', line: on ? '#FFFFFF' : 'transparent', fg: on ? '#FFFFFF' : '#999999', pick: function () { self.setState({ itab: o[0], hseg: null, hbar: null, pf: null, bsel: null }); } };
      }),
      viewSwap: function () { self.setState({ dTbl: !self.st().dTbl, hseg: null, hbar: null }); }, viewSwapLabel: s.dTbl ? 'Show as chart' : 'Show as table', viewSwapIcon: s.dTbl ? 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13' : 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19',
      dTotal: num(tot.sel), dChart: !tab && !s.dTbl, dHBars: !tab && !s.dTbl && !vCount, dAxis: 'Detections per image', dTable: !tab && s.dTbl,
      dModes: [['Chart', false], ['Table', true]].map(function (m) {
        var act = !!s.dTbl === m[1];
        return { label: m[0], pressed: act ? 'true' : 'false', icon: m[1] ? 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19' : 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13',
          bg: act ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: act ? '#FFFFFF' : '#999999', pick: function () { self.setState({ dTbl: m[1], hseg: null, hbar: null }); } };
      }),
      dBars: [mkBar('This image', 'sel', tot.sel || 1e-9), mkBar('Row avg', 'r', tot.r || 1e-9), mkBar('Block avg', 'b', tot.b || 1e-9)].slice(0, NG),
      dTicks: [0, 0.25, 0.5, 0.75, 1].map(function (f, i) { return { left: (f * 100) + '%', tx: i === 0 ? '0' : i === 4 ? '-100%' : '-50%', label: fmtT(axMax * f) }; }),
      dRead: hp ? hp.name + ': ' + num(hp.sel) + ' in this image · row avg ' + fmt(hp.r) + ' · block avg ' + fmt(hp.b) : 'This image against the average image in Row ' + rowN + ' and in the block. Hover a segment for its counts.',
      dLegend: dLegend, dRows: dRows,
      dLegendNote: s.pf ? 'Only ' + ((SER.filter(function (p) { return p.id === s.pf; })[0] || { name: 'that detection' }).name.toLowerCase()) + ' are outlined on the image. Select it again to outline all.' : 'Select a detection to outline only its masks on the image.',
      segLeave: function () { var cur = self.st(); if (cur.hseg != null || cur.hbar) self.setState({ hseg: null, hbar: null }); },
      showTiles: !s.hideTiles && !NEAR, tilesMenuOn: !NEAR, showAvgCols: !NEAR, mCols: 'repeat(' + NG + ', minmax(0, 1fr))',
      dTblCols: NEAR ? 'minmax(0, 1.7fr) minmax(0, 1fr)' : 'minmax(0, 1.7fr) repeat(3, minmax(0, 1fr))', mTblCols: NEAR ? 'minmax(0, 1.4fr) minmax(0, 1fr)' : 'minmax(0, 1.4fr) repeat(3, minmax(0, 1fr))',
      phaseNote: NEAR ? 'Near term: this image only. Row and block averages are not available yet.' : 'Long term: compares this image with its row and block.',
      phaseOpts: [['near', 'Near term'], ['long', 'Long term']].map(function (o) { var on = (NEAR ? 'near' : 'long') === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400, pick: function () { self.setState({ phase: o[0], hseg: null, hbar: null }); } }; }), tilesX: s.hideTiles ? 'false' : 'true', tilesSwBg: s.hideTiles ? '#4D4D4D' : '#82BB41', tilesSwX: s.hideTiles ? '2px' : '16px',
      tgTiles: function () { self.setState({ hideTiles: !self.st().hideTiles }); },
      vizOpts: [['stacked', 'Stacked', 'M3 6H21M3 12H15M3 18H18'], ['side', 'Side by side', 'M6 20V10M10 20V5M14 20V13M18 20V8']].map(function (o) {
        var on = vz === o[0];
        return { label: o[1], icon: o[2], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400, pick: function () { self.setState({ vizMode: o[0], hseg: null, hbar: null }); } };
      }),
      barLeave: function () { var cur = self.st(); if (cur.hbar || cur.hseg != null) self.setState({ hbar: null, hseg: null }); },
      ptId: hx(8) + '-' + hx(4) + '-' + hx(4) + '-' + hx(4) + '-' + hx(12),
      ptGps: (-6.1612 + (Vv - 0.5) * 0.004 + C.pb * 0.006).toFixed(5) + ', ' + (-79.9837 + (U - 0.5) * 0.006 + C.pb * 0.004).toFixed(5),
      ptWhen: 'Row ' + rowN + ' · ' + this.scans()[s.di] + ', 2026 · ' + ((hh % 12) || 12) + ':' + ('0' + mm).slice(-2) + (hh >= 12 ? ' PM' : ' AM')
    };
    var idFull = out.ptId, gpsFull = out.ptGps, cp = function (key2, txt) { return function () { try { if (navigator.clipboard) navigator.clipboard.writeText(txt); } catch (e) {} self.setState({ copied: key2 }); clearTimeout(self._cpT); self._cpT = setTimeout(function () { self.setState({ copied: null }); }, 1500); }; };
    out.ptIdShort = idFull.slice(0, 8) + '\u2026' + idFull.slice(-4); out.ptGpsShort = gpsFull.split(', ').map(function (x) { return (+x).toFixed(3); }).join(', ');
    out.copyId = cp('id', idFull); out.copyGps = cp('gps', gpsFull);
    out.idCopied = s.copied === 'id'; out.idNotCopied = s.copied !== 'id'; out.gpsCopied = s.copied === 'gps'; out.gpsNotCopied = s.copied !== 'gps';
    out.tiles = tab ? M.mStats : dTiles; out.dKey = dKey;
    if (NEAR) {
      // near term: one image-only summary (Total / Average length / Average diameter), updated on hover
      if (!tab) out.tiles = hp ? [{ k: hp.name, v: num(hp.sel) }] : [{ k: 'Total', v: num(tot.sel) }];
      else if (hq != null) out.tiles = [{ k: tab.labels[hq] + ut, v: num(V.sel[hq]) + ' ' + (multi ? (V.sel[hq] === 1 ? 'detection' : 'detections') : part.noun) }];
      else out.tiles = [{ k: isColor ? 'Most common color' : 'Average ' + tab.label.toLowerCase(), v: isColor ? topOf(V.sel) : (avgOf(V.sel) == null ? '—' : one(avgOf(V.sel)) + ut) }];
      out.showTiles = true;
    }
    // insight for the mask under the pointer
    var hobI = s.hob && s.hob.split(':')[0] === String(pt) ? +s.hob.split(':')[1] : null, ob = hobI != null ? sc.objs[hobI] : null, items = [];
    this._hobIdx = ob ? hobI : null;
    if (ob) {
      var sp = SER.filter(function (p) { return p.id === ob.part; })[0] || { name: ob.part, short: '' };
      var CLW = { blueberry: 'blueberry', citrus: 'citrus', grapes: 'grape', growth: 'nursery' }[crop];
      items.push({ k: 'Detection', v: sp.name });
      if (/_\d+$/.test(ob.part)) items.push({ k: 'Stage', v: sp.short });
      else if (sp.short === 'Early') items.push({ k: 'Stage', v: 'Early' });
      items.push({ k: 'Class', v: CLW });
      if (ob.k === 'hull') items.push({ k: 'Berries', v: num(ob.n || 0) });
      TB.forEach(function (t2) {
        if (!ob.m || ob.m[t2.id] == null) return;
        var q = ob.m[t2.id], lab = t2.labels[q], pp = t2.parts.filter(function (x) { return self.partMatch(ob, x); })[0];
        if (t2.id === 'color') { items.push({ k: 'Color', v: lab.toLowerCase() }); return; }
        var lo = lab.charAt(0) === '<' ? +lab.slice(1) - 5 : parseFloat(lab), hi = lab.indexOf('–') >= 0 ? parseFloat(lab.split('–')[1]) : (lab.charAt(0) === '<' ? +lab.slice(1) : lo + (t2.id === 'len' ? 8 : 5));
        var val = lo + (t2.id === 'len' ? ob.u : ob.u2) * (hi - lo), ut2 = t2.unit === '/16 in' ? '/16 in' : ' ' + t2.unit;
        items.push({ k: t2.label, v: (t2.unit === '/16 in' ? Math.round(val) : one(val)) + ut2 });
        if (!NEAR && pp && pp.v) { var B = pp.v.blk, tb = B.reduce(function (a, b) { return a + b; }, 0), below = 0; for (var qq = 0; qq < q; qq++) below += B[qq]; if (tb) items.push({ k: 'vs block', v: (t2.id === 'len' ? 'longer' : 'larger') + ' than ' + Math.round(100 * (below + B[q] * (t2.id === 'len' ? ob.u : ob.u2)) / tb) + '%' }); }
      });
      items.push({ k: 'Confidence', v: one(72 + ob.u2 * 27.4) + '%' });
    }
    out.hovOn = !!ob; out.hovItems = items; out.magChipOn = s.mag > 0 && !ob;
    return Object.assign(out, M);
  }

  componentDidMount() {
    var self = this;
    this._rz = function () { self.draw(); };
    this._up = function () { self._drag = null; self._ps = null; };
    window.addEventListener('resize', this._rz);
    window.addEventListener('mouseup', this._up);
    try { var cv0 = document.querySelector('canvas[data-map]'); if (cv0 && window.ResizeObserver) { this._ro = new ResizeObserver(function () { self.draw(); }); this._ro.observe(cv0); } } catch (e) {}
    this.draw();
  }
  componentWillUnmount() {
    if (this._rz) window.removeEventListener('resize', this._rz);
    if (this._up) window.removeEventListener('mouseup', this._up);
    if (this._ro) this._ro.disconnect();
    if (this._playT) clearTimeout(this._playT);
  }

  renderVals() {
    var self = this, D0 = this.data(), D = this.subsetOf(D0), s = this.st(), TOT = s.unit === 'total', F = TOT ? 1 : s.unit, CFG = this.cropCfg();
    // a crop or season with a single detection opens it automatically
    (function () { var H = self.seasonHide(), vis = []; var nr = (s.phase || self.props.phase || 'near') === 'near' && !s.cmp, hasC = D0.DET.some(function (d) { return d.id === 'cluster'; }); D0.DET.forEach(function (d, i) { if (!H[d.id] && !s.hide[d.id] && !(nr && hasC && d.id === 'berry')) vis.push(i); }); if (vis.length === 1 && s.open == null && s.pt == null) s.open = vis[0]; })();
    // "Total": cards and rows show summed counts; distributions stay per scan point
    var RVx = function (dd, v) {
      var o = self.rowVals(dd, v, F);
      if (!TOT || v !== 'count') return o;
      var tr = o.rows.map(function (x, q) { return x == null ? null : x * o.n[q]; }), hv = tr.filter(function (x) { return x != null; });
      return { rows: tr, block: hv.length ? hv.reduce(function (a, b) { return a + b; }, 0) / hv.length : 0, n: o.n };
    };
    // summary panel surface: solid (default), glass, background blur, or a subtle translucent fill
    var PSk = s.panelStyle, PS = {
      solid: { bg: '#161616', border: '1px solid #333333', shadow: 'none', fx: 'none', card: '#1C1C1C', ctlBg: '#1C1C1C', ctlBorder: '#4D4D4D' },
      glass: { bg: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 100%), rgba(22,22,22,0.38)', border: '0.5px solid rgba(255,255,255,0.22)', shadow: 'inset 0 1px 0 rgba(255,255,255,0.14)', fx: 'blur(18px) saturate(160%)', card: 'rgba(255,255,255,0.06)', ctlBg: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 100%), rgba(22,22,22,0.38)', ctlBorder: 'rgba(255,255,255,0.22)' },
      blur: { bg: 'rgba(22,22,22,0.55)', border: '1px solid rgba(255,255,255,0.10)', shadow: 'none', fx: 'blur(32px)', card: 'rgba(255,255,255,0.05)', ctlBg: 'rgba(22,22,22,0.55)', ctlBorder: 'rgba(255,255,255,0.14)' },
      translucent: { bg: 'rgba(22,22,22,0.84)', border: '1px solid rgba(255,255,255,0.10)', shadow: 'none', fx: 'none', card: 'rgba(255,255,255,0.05)', ctlBg: 'rgba(22,22,22,0.84)', ctlBorder: 'rgba(255,255,255,0.14)' }
    }[PSk];
    var unitWord = F === 3 ? 'per plant' : F === 4 ? 'per meter' : 'per scan point', cardUnit = TOT ? 'total' : unitWord;
    var num = function (v) { return v.toLocaleString('en-US'); };
    var one = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); };
    var binLabel = function (b) { return b.lo === b.hi ? String(b.lo * F) : (b.lo * F) + '–' + (b.hi * F); };
    if (!this._ref) this._ref = function (el) { if (el) self._cv = el; };
    if (!this._iref) this._iref = function (el) { self._icv = el || null; if (el) self.drawImg(); };
    if (!this._lref) this._lref = function (el) { self._lcv = el || null; };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () { self.draw(); self.drawImg(); });

    var units = [[3, 'Plant'], [4, 'Meter'], [1, 'Scan point']].map(function (u) {
      var on = F === u[0];
      return {
        label: u[1], pressed: on ? 'true' : 'false',
        bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999',
        weight: on ? 600 : 400, shadow: 'none', line: on ? '#FFFFFF' : 'transparent',
        pick: function () { self.setState({ unit: u[0] }); }
      };
    });

    var isRanch = !!D.isRanch;
    var scopes = [['block', isRanch ? 'Ranch' : 'Block'], ['rows', isRanch ? 'Blocks' : 'Rows']].map(function (o) {
      var on = s.scope === o[0];
      return {
        label: o[1], pressed: on ? 'true' : 'false', cls: on ? 'ui-default' : 'ui-seg',
        bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999',
        weight: on ? 600 : 400, shadow: 'none', line: on ? '#FFFFFF' : 'transparent',
        pick: function () { self.setState({ scope: o[0], hover: null, pin: null, sel: null, menu: null }); }
      };
    });

    var DA = s.cmp ? this.subsetOf(this.dataAt(s.r, s.b, s.ca)) : null, SDn = this.scans();
    var pct = function (from, to) { if (!from) return to ? 'new' : '\u2013'; var c = 100 * (to - from) / from; return (c >= 0 ? '+' : '\u2212') + Math.abs(c).toFixed(1) + '%'; };
    var NEARp = (s.phase || this.props.phase || 'near') === 'near' && !DA, NEARh = NEARp && s.scope === 'block';
    var HBh = this.seasonHide(), HB = NEARh ? D.DET.map(function (d) {
      var sm = function (v) { var a = 0; for (var i = 0; i < v.length; i++) a += v[i]; return a; }, cl = D.CLS && D.CLS[d.id], e = D.EARLY && D.EARLY[d.id] && !HBh[D.EARLY[d.id].id] ? D.EARLY[d.id] : null, o = [];
      if (cl && cl.length) cl.forEach(function (dk) { o.push({ t: sm(dk.vals), color: dk.color }); });
      else { if (e) o.push({ t: sm(e.vals), color: ({ shoot: '#994779', cluster: '#CDE4B3' })[d.id] || self.rgb(self.mix(self.hex(d.color), [255, 255, 255], 0.55)) }); o.push({ t: sm(d.vals), color: d.color }); }
      o.tot = o.reduce(function (a, x) { return a + x.t; }, 0); return o;
    }) : null, HBmx = HB ? Math.max.apply(null, HB.map(function (o) { return o.tot; }).concat([1])) : 1;
    var items = D.DET.map(function (d, idx) {
      var open = s.open === idx;
      var it = {
        id: d.id, name: d.name, color: d.color, open: open, expanded: open ? 'true' : 'false',
        // when another detection is open, this row steps back: neutral colour, quieter text, less height
        headColor: s.open != null && !open ? '#666666' : d.color,
        headFg: s.open != null && !open ? '#999999' : '#FFFFFF',
        headOp: 1,
        headH: open ? '56px' : '50px',
        liBg: PS.card, sparkVis: open ? 'hidden' : 'visible',
        sep: '0',
        headBg: 'transparent', chevRot: open ? '180deg' : '0deg',
        total: num(d.total),
        avg: TOT ? num(d.total) : one(d.total / D.POINTS * F), unitLabel: cardUnit,
        coverage: d.zeros === 0 ? 'At every scan point' : 'At ' + num(d.detected) + ' of ' + num(D.POINTS) + ' points',
        sparkLine: d.sparkLine, sparkArea: d.sparkArea,
        regionLabel: d.name + ' distribution',
        toggle: function () { self.setState({ open: open ? null : idx, hover: null, pin: null, sel: null, view: 'count', offM: false, offE: false, solo: null, bh: null }); },
        bins: [], ticks: [], views: [], stats: [], heatRows: [], heatCols: [], rows: [], isRows: false, sparkOp: '0.22', yLabels: []
      };
      var rowsScope = s.scope === 'rows', scansScope = s.scope === 'scans', SD = self.scans();
      if (scansScope) {
        var sv = self.scanVals(d, 'count', F).rows, smx = Math.max.apply(null, sv) || 1;
        it.sparkLine = sv.map(function (v, q) { return (q ? 'L' : 'M') + (q * 72 / (sv.length - 1)).toFixed(1) + ' ' + (22 - 20 * v / smx).toFixed(1); }).join(' ');
        it.sparkArea = it.sparkLine + ' L72 24 L0 24 Z';
        var pv = sv[sv.length - 2], lv = sv[sv.length - 1];
        it.total = pv > 0 ? ((lv - pv) / pv >= 0 ? '+' : '\u2212') + Math.abs(100 * (lv - pv) / pv).toFixed(1) + '% vs ' + SD[sv.length - 2] : 'New since ' + SD[sv.length - 2];
      }
      if (rowsScope) {
        var rc = RVx(d, 'count'), rmx = Math.max.apply(null, rc.rows), rmn = Math.min.apply(null, rc.rows), path = '';
        rc.rows.forEach(function (v, q) {
          var x0 = q * 72 / rc.rows.length + 0.6, x1 = (q + 1) * 72 / rc.rows.length - 0.6, y = 24 - 22 * v / (rmx || 1);
          path += 'M' + x0.toFixed(1) + ' 24V' + y.toFixed(1) + 'H' + x1.toFixed(1) + 'V24Z';
        });
        var rf = function (v) { return TOT ? num(Math.round(v)) : v >= 20 ? String(Math.round(v)) : one(v); };
        it.sparkArea = path; it.sparkLine = 'M0 24'; it.sparkOp = '0.8';
        it.avg = rf(rmn) + '\u2013' + rf(rmx);
        it.total = isRanch ? 'block avg' : 'row avg'; it.unitLabel = cardUnit + (isRanch ? ', by block' : ', by row');
      }
      it.delta = ''; it.sparkLineA = 'M0 24';
      it.hbOn = !!HB; it.spOn = !HB; it.hbSegs = [];
      if (HB) { var hb = HB[idx], dimC = s.open != null && !open; it.hbSegs = hb.map(function (x, q) { return { w: (100 * x.t / HBmx).toFixed(2) + '%', color: dimC ? '#666666' : x.color, op: dimC ? 0.6 : 1, sep: q < hb.length - 1 && x.t ? '1px solid #1C1C1C' : '0' }; }); }
      if (DA) {
        var dA0 = DA.DET[idx], PB0 = self.pairBins(d, dA0), pm = 1, np0 = PB0.length;
        PB0.forEach(function (b) { if (b.count > pm) pm = b.count; if (b.a > pm) pm = b.a; });
        var ln = function (key) { return PB0.map(function (b, q) { return (q ? 'L' : 'M') + (np0 === 1 ? 36 : q * 72 / (np0 - 1)).toFixed(1) + ' ' + (22 - 20 * b[key] / pm).toFixed(1); }).join(' '); };
        it.sparkLine = ln('count'); it.sparkArea = it.sparkLine + ' L72 24 L0 24 Z'; it.sparkLineA = ln('a');
        it.delta = pct(dA0.total / DA.POINTS, d.total / D.POINTS);
      }
      if (!open) return it;
      var vlist = CFG.views[d.id] || [['count', 'Count']], view = vlist[0][0];
      vlist.forEach(function (v) { if (v[0] === s.view) view = s.view; });
      it.hasViews = vlist.length > 1;
      it.viewsLabel = d.name + ' measurement';
      var bpcOn = NEARp && d.id === 'cluster' && D.DET.some(function (x) { return x.id === 'berry'; });
      it._bpc = bpcOn && s.view === 'bpc';
      if (bpcOn) { vlist = vlist.concat([['bpc', 'Berries']]); it.hasViews = true; }
      it.views = vlist.map(function (v) {
        var on = v[0] === (it._bpc ? 'bpc' : view);
        return {
          label: v[1], pressed: on ? 'true' : 'false',
          bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999',
          weight: on ? 600 : 400, shadow: 'none', line: on ? '#FFFFFF' : 'transparent',
          pick: function () { self.setState({ view: v[0], hover: null, pin: null, sel: null, solo: null, bh: null }); }
        };
      });
      var E0 = D.EARLY[d.id] && !self.seasonHide()[D.EARLY[d.id].id] ? D.EARLY[d.id] : null, tint = E0 ? self.rgb(self.mix(self.hex(d.color), [255, 255, 255], 0.55)) : 'transparent';
      it.hasKey = !!E0 && view === 'count';
      var offM = it.hasKey && s.offM, offE = it.hasKey && s.offE;
      it.key = it.hasKey ? [{ label: d.name, color: d.color, off: offM, only: offE && !offM, tog: function () { var c = self.st(), solo = c.offE && !c.offM; self.setState({ offM: false, offE: !solo, hover: null, pin: null, sel: null }); } },
        { label: E0.name, color: tint, off: offE, only: offM && !offE, tog: function () { var c = self.st(), solo = c.offM && !c.offE; self.setState({ offE: false, offM: !solo, hover: null, pin: null, sel: null }); } }] : [];
      it.hasClassNote = it.hasKey;
      it.classNote = d.id === 'shoot' ? 'Early shoots are counted separately from shoots and have no length measurement.'
        : 'Early clusters are very small clusters, or clusters without measurable berries. They are counted separately from clusters.';
      var act = s.hover != null ? s.hover : s.pin;
      it.pinned = s.pin != null;
      it.isBars = view !== 'uni'; it.isHeat = view === 'uni'; it.hasMed = false; it._view = view;
      it.heatRows = []; it.heatCols = [];
      var S = D.SEC;
      // bars: [{label, count, fill, ring}]
      var sel = s.sel && s.scope === 'block' && !DA ? s.sel : null;
      function bars(list, o) {
        var uLab = o.unit.charAt(0).toUpperCase() + o.unit.slice(1);
        var total = 0, mx = 0;
        list.forEach(function (b) { total += b.count; mx = Math.max(mx, b.count + (b.early || 0), b.a || 0); });
        if (o.total) total = o.total;
        total = total || 1; mx = mx || 1;
        it.bins = list.map(function (b, q) {
          var OP = sel ? (q >= sel[0] && q <= sel[1] ? 1 : 0.3) : (act == null ? 1 : (act === q ? 1 : 0.3));
          var segs = b.stack ? b.stack.slice().reverse().map(function (x, si) {
            return { h: (100 * x.count / mx).toFixed(2) + '%', minH: x.count ? '1px' : '0px', fill: x.fill, sepTop: si && x.count ? '1px solid #1C1C1C' : '0', ring: 'none', op: OP };
          }) : [
            { h: (100 * (b.early || 0) / mx).toFixed(2) + '%', minH: b.early ? '2px' : '0px', fill: b.early ? tint : 'transparent', sepTop: '0', ring: 'none', op: OP },
            { h: (100 * b.count / mx).toFixed(2) + '%', minH: b.count ? '2px' : '0px', fill: b.fill || d.color, sepTop: b.early && b.count ? '1px solid #262626' : '0', ring: b.ring || 'none', op: OP }
          ];
          return {
            segs: segs,
            h: (100 * b.count / mx).toFixed(2) + '%', minH: b.count ? '2px' : '0px',
            h2: (100 * (b.early || 0) / mx).toFixed(2) + '%', minH2: b.early ? '2px' : '0px', fill2: b.early ? tint : 'transparent',
            sepTop: b.early && b.count ? '1px solid #262626' : '0',
            aH: b.a == null ? '0%' : (100 * b.a / mx).toFixed(2) + '%', aDisp: b.a == null ? 'none' : 'block',
            fill: b.fill || d.color, ring: b.ring || 'none',
            op: sel ? (q >= sel[0] && q <= sel[1] ? 1 : 0.3) : (act == null ? 1 : (act === q ? 1 : 0.3)),
            colBg: (sel ? q >= sel[0] && q <= sel[1] : act === q) ? 'rgba(255,255,255,0.08)' : 'transparent',
            pressed: sel && q >= sel[0] && q <= sel[1] ? 'true' : 'false',
            aria: b.label + ': ' + num(b.count) + ' ' + o.unit + ', ' + (100 * b.count / total).toFixed(1) + '%',
            enter: function (e) {
              if (self._drag != null && e && e.buttons === 0) self._drag = null;
              if (self._drag != null) self.setState({ sel: [Math.min(self._drag, q), Math.max(self._drag, q)], hover: null });
              else if (self.st().hover !== q) self.setState({ hover: q });
            },
            down: function (e) {
              if (e && e.preventDefault) e.preventDefault();
              self._drag = q;
              self.setState({ sel: [q, q], pin: null, hover: null });
            },
            // keyboard activation only; the mouse path is handled by down / enter
            pin: function (e) {
              if (e && e.detail) return;
              var cur = self.st().sel;
              self.setState({ sel: cur && cur[0] === q && cur[1] === q ? null : [q, q] });
            }
          };
        });
        if (sel) {
          var sc = 0, sb = Math.min(sel[1], list.length - 1);
          for (var si = sel[0]; si <= sb; si++) sc += list[si].count;
          it.readLead = sel[0] === sb ? list[sb].label : list[sel[0]].label + ' to ' + list[sb].label;
          it.readRest = ' \u00b7 ' + uLab + ': ' + num(sc) + ' \u00b7 Share: ' + (100 * sc / total).toFixed(1) + '%';
          if (o.est) { var ss = 0; for (si = sel[0]; si <= sb; si++) ss += list[si].sum || 0; it.readRest = ' \u00b7 Est. points selected: ' + num(sc) + ' \u00b7 Est. total ' + d.noun + ': ' + num(ss); }
          it.pinned = true;
        } else if (act != null && list[act]) {
          it.readLead = list[act].label;
          it.readRest = ' \u00b7 ' + uLab + ': ' + num(list[act].count) + ' \u00b7 Share: ' + (100 * list[act].count / total).toFixed(1) + '%';
          if (o.est) it.readRest = ' \u00b7 Est. points selected: ' + num(list[act].count) + ' \u00b7 Est. total ' + d.noun + ': ' + num(list[act].sum || 0);
        } else { it.readLead = ''; it.readRest = o.hint; }
        it.yMax = (100 * mx / total).toFixed(1) + '% ' + o.base;
        // y-axis magnitude: values at the top and middle gridlines
        var yl = function (v) { return (v >= 10 ? num(Math.round(v)) : one(v)) + ' ' + o.unit; };
        it.yLabels = [{ t: yl(mx), top: '0%' }, { t: yl(mx / 2), top: '50%' }];
        it.ticks = o.ticks; it.axis = o.axis;
        it._tbl = { title: (o.col || o.axis) + ', share ' + o.base, head: [o.col || o.axis, o.unit.charAt(0).toUpperCase() + o.unit.slice(1), 'Share'],
          rows: list.map(function (b) { return [b.label, num(b.count), (100 * b.count / total).toFixed(1) + '%']; }) };
      }
      function med(pos, tag) {
        it.hasMed = true;
        it.medLeft = (100 * pos).toFixed(2) + '%';
        it.medShift = pos > 0.6 ? 'calc(-100% - 5px)' : '5px';
        it.medTag = tag;
      }
      function centers(labels, n) { // labels: [[binIndex, text]]
        return labels.map(function (l) { return { left: (100 * (l[0] + 0.5) / n).toFixed(2) + '%', label: l[1] }; });
      }
      function medianIdx(arr) { var t = 0, c = 0, i; for (i = 0; i < arr.length; i++) t += arr[i]; for (i = 0; i < arr.length; i++) { c += arr[i]; if (c >= t / 2) return i; } return 0; }
      function peakIdx(arr) { var m = 0, i; for (i = 1; i < arr.length; i++) if (arr[i] > arr[m]) m = i; return m; }

      if (!d.detected && !scansScope && !(it.hasKey && E0.detected)) {
        it.isBars = false; it.isHeat = false; it.pinned = false;
        it.readLead = ''; it.readRest = 'No ' + d.noun + ' were detected in this scan.'; it.stats = []; it.note = '';
        return it;
      }
      if (view === 'count' && s.solo != null && D.CLS && D.CLS[d.id] && D.CLS[d.id][s.solo]) d = D.CLS[d.id][s.solo];
      if (rowsScope || scansScope) {
        var lab = function (q) { return scansScope ? SD[q] : (isRanch ? D.names[q] : 'Row ' + (q + 1)); };
        var RV = scansScope ? self.scanVals(d, view, F) : RVx(d, view), fillC = view === 'uni' ? '#82BB41' : d.color;
        var fmtV = function (v) {
          if (v == null) return '\u2013';
          if (view === 'count') return TOT ? num(Math.round(v)) : one(v);
          if (CFG.defs[view]) return CFG.defs[view].kind === 'cat' ? one(v) + '%' : one(v) + ' ' + CFG.defs[view].rowUnit;
          if (view === 'len') return one(v) + ' in';
          if (view === 'dia') return one(v) + '/16 in';
          if (view === 'uni') return Math.round(v) + '%';
          return one(v) + '%';
        };
        var have = RV.rows.filter(function (v) { return v != null; });
        var mxv = Math.max.apply(null, have.concat([RV.block])) || 1, hiR = 0, loR = 0;
        var EV = it.hasKey && !offE ? (scansScope ? self.scanVals(E0, 'count', F) : RVx(E0, 'count')) : null;
        if (EV) RV.rows.forEach(function (v, q) { mxv = Math.max(mxv, (v || 0) + (EV.rows[q] || 0)); });
        RV.rows.forEach(function (v, q) {
          if (v == null) return;
          if (RV.rows[hiR] == null || v > RV.rows[hiR]) hiR = q;
          if (RV.rows[loR] == null || v < RV.rows[loR]) loR = q;
        });
        it.isBars = false; it.isHeat = false; it.isRows = true; it.bins = []; it.ticks = [];
        it.rows = RV.rows.map(function (v, q) {
          return {
            label: lab(q), val: fmtV(v), fill: fillC,
            w2: EV && EV.rows[q] != null ? (100 * EV.rows[q] / mxv).toFixed(2) + '%' : '0%', fill2: tint,
            w: v == null || offM ? '0%' : (100 * v / mxv).toFixed(2) + '%',
            op: act == null ? 0.85 : (act === q ? 1 : 0.3),
            bg: act === q ? '#262626' : 'transparent',
            pressed: s.pin === q ? 'true' : 'false',
            aria: lab(q) + ': ' + (v == null ? 'no data' : fmtV(v)),
            enter: function () { if (self.st().hover !== q) self.setState({ hover: q }); },
            pin: function () { self.setState({ pin: self.st().pin === q ? null : q }); }
          };
        });
        it.avgLeft = (100 * RV.block / mxv).toFixed(2) + '%';
        it.avgText = (scansScope ? 'Latest scan ' : (isRanch ? 'Ranch average ' : 'Block average ')) + fmtV(RV.block);
        it.rowsCaption = view === 'count' ? 'Average ' + d.noun + ' ' + unitWord + ', by row'
          : CFG.defs[view] ? CFG.defs[view].rowCaption
          : view === 'len' ? 'Average shoot length by row (1 to 24 in buckets)'
          : view === 'dia' ? 'Average berry diameter by row'
          : view === 'uni' ? 'Average cluster uniformity by row'
          : 'Share of berry points in green hues, by row';
        if (scansScope) it.rowsCaption = it.rowsCaption.replace('by row', 'by scan');
        else if (isRanch) it.rowsCaption = it.rowsCaption.replace('by row', 'by block');
        if (act != null && RV.rows[act] != null) {
          var diff = RV.block ? 100 * (RV.rows[act] - RV.block) / RV.block : 0;
          it.readLead = lab(act);
          it.readRest = ' \u00b7 ' + (scansScope ? 'Scan average' : (isRanch ? 'Block average' : 'Row average')) + ': ' + fmtV(RV.rows[act]) + ' \u00b7 ' + (scansScope ? 'Vs latest' : (isRanch ? 'Vs ranch' : 'Vs block')) + ': ' + (diff >= 0 ? '+' : '\u2212') + Math.abs(diff).toFixed(1) + '%';
        } else if (act != null) { it.readLead = lab(act); it.readRest = ' \u00b7 Status: Not measured'; }
        else { it.readLead = ''; it.readRest = scansScope ? 'Hover a scan to see it on the map. Click to keep it.' : (isRanch ? 'Hover a block to find it on the map. Click to keep it.' : 'Hover a row to find it on the map. Click to keep it.'); }
        it._tbl = { title: it.rowsCaption, head: [scansScope ? 'Scan' : (isRanch ? 'Block' : 'Row'), 'Value', scansScope ? 'vs latest' : (isRanch ? 'vs ranch' : 'vs block')],
          rows: RV.rows.map(function (v, q) {
            var dd = v == null || !RV.block ? null : 100 * (v - RV.block) / RV.block;
            return [lab(q), fmtV(v), dd == null ? '\u2013' : (dd >= 0 ? '+' : '\u2212') + Math.abs(dd).toFixed(1) + '%'];
          }) };
        if (EV) {
          if (act != null && EV.rows[act] != null) it.readRest += ' \u00b7 ' + E0.name + ': ' + one(EV.rows[act]);
          it._tbl.head.splice(2, 0, E0.name);
          it._tbl.rows.forEach(function (r, q) { r.splice(2, 0, EV.rows[q] == null ? '\u2013' : one(EV.rows[q])); });
        }
        var chg = function (from, to) {
          if (from == null || to == null || !from) return '\u2013';
          var c = 100 * (to - from) / from;
          return (c >= 0 ? '+' : '\u2212') + Math.abs(c).toFixed(0) + '%';
        };
        if (scansScope) {
          var firstQ = 0, lastQ = RV.rows.length - 1;
          while (firstQ < lastQ && !RV.rows[firstQ]) firstQ++;
          it.stats = [{ k: 'Peak scan', v: lab(hiR) }, { k: 'Since ' + lab(firstQ), v: chg(RV.rows[firstQ], RV.rows[lastQ]) }, { k: 'Since ' + lab(lastQ - 1), v: chg(RV.rows[lastQ - 1], RV.rows[lastQ]) }];
          it.note = (view === 'dia' || view === 'uni' || CFG.defs[view] ? 'Example data, not from the scan. ' : '') + 'Earlier scans are placeholders in this prototype.';
        } else {
          it.stats = [{ k: 'Highest', v: lab(hiR) }, { k: 'Lowest', v: lab(loR) },
            { k: 'Spread', v: (RV.block ? 100 * (RV.rows[hiR] - RV.rows[loR]) / RV.block : 0).toFixed(0) + '% of avg' }];
          it.note = (view === 'dia' || view === 'uni' || CFG.defs[view] ? 'Example data, not from the scan. ' : '') + (isRanch ? 'Values for the other blocks are placeholders in this prototype.' : 'Row-by-row values are placeholders in this prototype.');
        }
        return it;
      }
      if (DA && view !== 'uni') {
        // two dates on one chart: bars are date B (the panel's date), the white line is date A
        var dA = DA.DET[idx], SA = DA.SEC, nmA = SDn[s.ca], nmB = SDn[s.di], aNone = !dA.detected, cl2, vA, vB, fmtS;
        var wmean = function (arr, off, lim) { var t0 = 0, n0 = 0; for (var q0 = 0; q0 < (lim || arr.length); q0++) { t0 += arr[q0] * (q0 + off); n0 += arr[q0]; } return n0 ? t0 / n0 : 0; };
        var hintC = 'Hover a bar to read both dates.';
        if (view === 'count') {
          var PB = self.pairBins(d, dA), np = PB.length, tk2 = [], tc2 = Math.min(5, np), seen2 = {};
          for (var t2 = 0; t2 < tc2; t2++) {
            var q2 = tc2 === 1 ? 0 : Math.round(t2 * (np - 1) / (tc2 - 1));
            if (seen2[q2]) continue; seen2[q2] = 1;
            tk2.push([q2, String(PB[q2].lo * F)]);
          }
          cl2 = PB.map(function (b) { return { label: binLabel(b) + ' ' + unitWord, count: b.count, a: b.a }; });
          bars(cl2, { unit: 'points', base: 'of scan points', total: D.POINTS, hint: hintC, ticks: centers(tk2, np), axis: d.name + ' ' + unitWord });
          vA = dA.total / DA.POINTS * F; vB = d.total / D.POINTS * F; fmtS = one;
        } else if (view === 'len') {
          cl2 = S.len.map(function (c, i) { return { label: i < 24 ? (i + 1) + ' in' : 'Longer than 24 in', count: c, a: aNone ? 0 : SA.len[i] }; });
          bars(cl2, { unit: 'shoots', base: 'of sized shoots', hint: hintC, ticks: centers([[0, '1'], [5, '6'], [11, '12'], [17, '18'], [24, '>24']], 25), axis: 'Shoot length (inches)' });
          vA = aNone ? 0 : wmean(SA.len, 1, 24); vB = wmean(S.len, 1, 24); fmtS = function (v) { return one(v) + ' in'; };
        } else if (view === 'dia') {
          cl2 = S.dia.map(function (c, i) { return { label: (i + 8) + '/16 in', count: c, a: aNone ? 0 : SA.dia[i] }; });
          bars(cl2, { unit: 'berries', base: 'of berries', hint: hintC, ticks: centers([[0, '8/16'], [4, '12/16'], [8, '16/16'], [12, '20/16']], 15), axis: 'Berry diameter (inches)' });
          vA = aNone ? 0 : wmean(SA.dia, 8); vB = wmean(S.dia, 8); fmtS = function (v) { return one(v) + '/16 in'; };
        } else {
          var gsh = function (arr) { var t0 = 0; arr.forEach(function (c) { t0 += c; }); return t0 ? 100 * (arr[3] + arr[4] + arr[5] + arr[6] + arr[7]) / t0 : 0; };
          cl2 = S.hue.map(function (c, i) { return { label: 'Hue ' + (i * 20) + '°–' + (i * 20 + 20) + '°', count: c, a: aNone ? 0 : SA.hue[i], fill: S.hueFill[i] || '#333333', ring: c ? 'inset 0 0 0 1px rgba(255,255,255,0.3)' : 'none' }; });
          bars(cl2, { unit: 'berries', base: 'of berries', hint: hintC, col: 'Hue',
            ticks: [60, 120, 180, 240, 300].map(function (g) { return { left: (100 * g / 360).toFixed(2) + '%', label: g + '°' }; }), axis: 'Berry color by hue (degrees on the color wheel)' });
          vA = aNone ? 0 : gsh(SA.hue); vB = gsh(S.hue); fmtS = function (v) { return one(v) + '% green'; };
        }
        if (act != null && cl2[act]) { it.readLead = cl2[act].label; it.readRest = ' · ' + nmA + ': ' + num(cl2[act].a) + ' · ' + nmB + ': ' + num(cl2[act].count); }
        it.pinned = false;
        it.yMax = nmB + ' as bars, ' + nmA + ' as the white line';
        it.hasKey = true; it.key = [{ label: nmB, color: d.color }, { label: nmA, color: '#FFFFFF' }]; it.classNote = '';
        it.stats = [{ k: nmA, v: aNone ? '–' : fmtS(vA) }, { k: nmB, v: fmtS(vB) }, { k: 'Change', v: aNone ? '–' : pct(vA, vB) }];
        it._tbl = { title: it.axis + ', ' + nmA + ' against ' + nmB, head: [(view === 'color' ? 'Hue' : it.axis), nmA, nmB], rows: cl2.map(function (b) { return [b.label, num(b.a), num(b.count)]; }) };
        it.note = 'Earlier scans are placeholders in this prototype.';
      } else if (view === 'count') {
        if (s.solo != null && D.CLS && D.CLS[d.id] && D.CLS[d.id][s.solo]) d = D.CLS[d.id][s.solo];
        var CB = self.countBins(D, d), nb = CB.length, tk = [], tc = Math.min(5, nb), seen = {};
        for (var t = 0; t < tc; t++) {
          var q = tc === 1 ? 0 : Math.round(t * (nb - 1) / (tc - 1));
          if (seen[q]) continue; seen[q] = 1;
          tk.push([q, String(CB[q].lo * F)]);
        }
        var cl = CB.map(function (b) {
          var sm = 0; for (var hv = b.lo; hv <= b.hi; hv++) sm += (d.hist[hv] || 0) * hv;
          return { label: binLabel(b) + ' ' + unitWord, count: offM ? 0 : b.count, early: E0 && !offE ? b.early : 0, sum: sm };
        });
        var CS = CFG.countStack && CFG.countStack[d.id];
        if (CS) cl.forEach(function (b, q) {
          var t = cl.length > 1 ? q / (cl.length - 1) : 0, w = CS.lo.map(function (x, k) { return x + (CS.hi[k] - x) * t; }), ws = w.reduce(function (a, c) { return a + c; }, 0);
          var parts = w.map(function (x) { return Math.round(b.count * x / ws); }), diff = b.count - parts.reduce(function (a, c) { return a + c; }, 0);
          parts[peakIdx(parts)] += diff;
          b.stack = CS.series.map(function (sr, k) { return { count: parts[k], fill: sr[1], name: sr[0] }; });
          b.full = b.stack;
          if (s.solo != null && s.solo < CS.series.length) { var x = b.stack[s.solo]; b.sum = b.count ? Math.round(b.sum * x.count / b.count) : 0; b.count = x.count; b.stack = [x]; }
        });
        bars(cl, {
          unit: 'points', base: E0 ? 'of scan points' : 'of points with ' + d.noun, total: E0 ? D.POINTS : 0, est: true,
          hint: 'Hover a bar to find those points on the map. Drag across bars to select a range.',
          ticks: centers(tk, nb), axis: d.name + ' ' + unitWord
        });
        if (CS) {
          it._tbl = { wide: true, title: it.axis + ', scan points at each count by class', head: [it.axis].concat(CS.series.map(function (x) { return x[0]; })).concat(['Total']),
            rows: cl.map(function (b) { var t = 0; b.full.forEach(function (x) { t += x.count; }); return [b.label].concat(b.full.map(function (x) { return num(x.count); })).concat([num(t)]); }) };
          if (it.readLead && s.solo == null) {
            var ca = sel ? sel[0] : act, cb = sel ? Math.min(sel[1], cl.length - 1) : act, cs = CS.series.map(function () { return 0; });
            for (var ci = ca; ci <= cb; ci++) cl[ci].stack.forEach(function (x, xi) { cs[xi] += x.count; });
            it.readRest += ' \u00b7 Mostly: ' + CS.series[peakIdx(cs)][0];
          }
        }
        if (d.detected) med((d.median - (CB.start == null ? CB[0].lo : CB.start) + 0.5) / (nb * d.W), 'Median ' + (d.median * F));
        it.stats = [{ k: 'Mean', v: one(d.total / D.POINTS * F) }, { k: 'Most common', v: d.detected ? binLabel(d.bins[d.peakIdx]) : '\u2013' }, { k: 'Total', v: num(d.total) }];
        it.note = d.zeros === 0
          ? 'Every scan point has at least one detection.'
          : num(d.zeros) + ' scan points with no ' + d.noun + ' are left out of this chart.';
        if (E0) {
          var ra = sel ? sel[0] : act, rb = sel ? Math.min(sel[1], cl.length - 1) : act;
          if (ra != null && cl[ra]) {
            var s1 = 0, s2 = 0;
            for (var ri = ra; ri <= rb; ri++) { s1 += cl[ri].count; s2 += cl[ri].early; }
            it.readRest = ' \u00b7 ' + d.name + ': ' + num(s1) + ' pts \u00b7 ' + E0.name + ': ' + num(s2) + ' pts';
          }
          it._tbl = { title: it.axis + ', scan points at each count', head: [it.axis, d.name, E0.name],
            rows: cl.map(function (b) { return [b.label, num(b.count), num(b.early)]; }) };
          it.stats = [{ k: 'Mean', v: one(d.total / D.POINTS * F) }, { k: 'Most common', v: d.detected ? binLabel(d.bins[d.peakIdx]) : '\u2013' }, { k: 'Total', v: num(d.total) }];
          it.note = 'Bars stack the scan points with that many ' + d.noun + ' and with that many ' + E0.noun + '. Points with none are left out.';
        }
      } else if (CFG.defs[view]) {
        var GD = CFG.defs[view], GV = S.gv[view], gt = GV.counts.reduce(function (a, b) { return a + b; }, 0);
        var glist = GV.counts.map(function (c, i) {
          var o = { label: GD.labels[i], count: c };
          if (GD.colors) o.fill = GD.colors[i];
          if (GV.stack) {
            o.stack = o.full = GV.stack.map(function (r, ri) { return { count: r[i], fill: GD.series[ri][1], name: GD.series[ri][0] }; });
            if (s.solo != null && s.solo < GD.series.length) { o.stack = [o.full[s.solo]]; o.count = o.full[s.solo].count; }
          }
          return o;
        });
        var gc = glist.map(function (b) { return b.count; }); gt = gc.reduce(function (a, b) { return a + b; }, 0);
        bars(glist, {
          unit: GD.unit, base: 'of ' + GD.unit, hint: 'Hover a bar to find those ' + GD.unit + ' on the map. Drag across bars to select a range.',
          ticks: centers(GD.ticks.map(function (t, i) { return [i, t]; }), GD.labels.length), axis: GD.axis
        });
        var gp = peakIdx(gc);
        if (GD.kind === 'cat') {
          it.stats = [{ k: 'Most common', v: GD.labels[gp] }, { k: 'Share ' + GD.labels[gp].toLowerCase(), v: (100 * gc[gp] / (gt || 1)).toFixed(1) + '%' }, { k: 'Total', v: num(gt) }];
        } else {
          var gm = medianIdx(gc);
          med((gm + 0.5) / GD.labels.length, 'Median ' + GD.labels[gm]);
          it.stats = [{ k: 'Median', v: GD.labels[gm] }, { k: 'Most common', v: GD.labels[gp] }, { k: 'Total', v: num(gt) }];
        }
        if (GV.stack) {
          it._tbl = { wide: true, title: GD.axis, head: ['Size'].concat(GD.series.map(function (x) { return x[0]; })).concat(['Total']),
            rows: glist.map(function (b) { var t = 0; b.full.forEach(function (x) { t += x.count; }); return [b.label].concat(b.full.map(function (x) { return num(x.count); })).concat([num(t)]); }) };
          if (it.readLead && s.solo == null) {
            var ga = sel ? sel[0] : act, gb = sel ? Math.min(sel[1], glist.length - 1) : act, gs = GD.series.map(function () { return 0; });
            for (var gi = ga; gi <= gb; gi++) glist[gi].stack.forEach(function (x, xi) { gs[xi] += x.count; });
            it.readRest += ' \u00b7 Mostly: ' + GD.series[peakIdx(gs)][0];
          }
        }
        it.note = 'Example data, not from the scan.';
      } else if (view === 'len') {
        var mi = medianIdx(S.len), pi = peakIdx(S.len.slice(0, 24)), lt = S.len.reduce(function (a, b) { return a + b; }, 0);
        bars(S.len.map(function (c, i) { return { label: i < 24 ? (i + 1) + ' in' : 'Longer than 24 in', count: c }; }), {
          unit: 'shoots', base: 'of sized shoots', hint: 'Hover a bar to find those shoots on the map. Drag across bars to select a range.',
          ticks: centers([[0, '1'], [5, '6'], [11, '12'], [17, '18'], [24, '>24']], 25), axis: 'Shoot length (inches)'
        });
        med((mi + 0.5) / 25, 'Median ' + (mi + 1) + ' in');
        it.stats = [{ k: 'Median', v: (mi + 1) + ' in' }, { k: 'Most common', v: (pi + 1) + ' in' }, { k: 'Over 24 in', v: (100 * S.len[24] / lt).toFixed(1) + '%' }];
        it.note = num(lt) + ' shoots sized in 1-inch buckets. Shoots with an unknown size are left out.';
      } else if (view === 'dia') {
        var dm = medianIdx(S.dia), dp = peakIdx(S.dia);
        bars(S.dia.map(function (c, i) { return { label: (i + 8) + '/16 in', count: c }; }), {
          unit: 'berries', base: 'of berries', hint: 'Hover a bar to find those berries on the map. Drag across bars to select a range.',
          ticks: centers([[0, '8/16'], [4, '12/16'], [8, '16/16'], [12, '20/16']], 15), axis: 'Berry diameter (inches)'
        });
        med((dm + 0.5) / 15, 'Median ' + (dm + 8) + '/16 in');
        it.stats = [{ k: 'Median', v: (dm + 8) + '/16 in' }, { k: 'Most common', v: (dp + 8) + '/16 in' }, { k: 'Range (in)', v: '8/16–22/16' }];
        it.note = 'Example data, not from the scan.';
      } else if (view === 'color') {
        var ht = S.hue.reduce(function (a, b) { return a + b; }, 0), green = S.hue[3] + S.hue[4] + S.hue[5] + S.hue[6] + S.hue[7];
        bars(S.hue.map(function (c, i) {
          return { label: 'Hue ' + (i * 20) + '°–' + (i * 20 + 20) + '°', count: c, fill: S.hueFill[i] || '#333333', ring: c ? 'inset 0 0 0 1px rgba(255,255,255,0.3)' : 'none' };
        }), {
          unit: 'berries', base: 'of berries', hint: 'Hover a bar to find those berries on the map. Drag across bars to select a range.',
          ticks: [60, 120, 180, 240, 300].map(function (g) { return { left: (100 * g / 360).toFixed(2) + '%', label: g + '°' }; }),
          axis: 'Berry color by hue (degrees on the color wheel)', col: 'Hue'
        });
        it.stats = [{ k: 'Green hues', v: Math.round(100 * green / ht) + '%' }, { k: 'Typical hue', v: '92°' }, { k: 'Points with color', v: '623' }];
        it.note = 'Each bar is a 20° slice of hue, filled with the average berry color in that slice. 29 points with berries have no color recorded.';
      } else {
        var lo = 1e9, hi = -1e9, hov = null, c0 = [38, 38, 38], c1 = [130, 187, 65];
        S.uni.forEach(function (r) { r[1].forEach(function (v) { if (v < lo) lo = v; if (v > hi) hi = v; }); });
        it.bins = []; it.ticks = [];
        it.heatRows = S.uni.map(function (r, ri) {
          return {
            label: r[0] + '%',
            cells: r[1].map(function (v, ci) {
              var id = ri * 15 + ci, on = act === id, text = r[0] + '% uniformity, ' + S.uniSizes[ci] + '/16 in';
              if (on) hov = { text: text, v: v };
              return {
                bg: self.rgb(self.mix(c0, c1, (v - lo) / (hi - lo))),
                ring: on ? 'inset 0 0 0 2px #FFFFFF' : 'none',
                aria: text + ': ' + v.toFixed(1) + '% of clusters',
                enter: function () { if (self.st().hover !== id) self.setState({ hover: id }); }
              };
            })
          };
        });
        it.heatCols = S.uniSizes.map(function (z) { return { label: String(z) }; });
        it._tbl = { wide: true, title: 'Share of clusters by uniformity level and size (inches)',
          head: ['Uniformity'].concat(S.uniSizes.map(function (z) { return z + '/16'; })),
          rows: S.uni.map(function (r) { return [r[0] + '%'].concat(r[1].map(function (v) { return v.toFixed(1) + '%'; })); }) };
        it.heatLo = lo.toFixed(1) + '%'; it.heatHi = hi.toFixed(1) + '% of clusters';
        it.pinned = false;
        if (hov) { it.readLead = hov.v.toFixed(1) + '% of clusters'; it.readRest = ' · ' + hov.text; }
        else { it.readLead = ''; it.readRest = 'Hover a cell to find those clusters on the map.'; }
        it.stats = [{ k: 'Highest share', v: hi.toFixed(1) + '%' }, { k: 'Lowest share', v: lo.toFixed(1) + '%' }, { k: 'Sizes (in)', v: '8/16–22/16' }];
        it.note = 'Example data, not from the scan. Each cell is the share of clusters at that uniformity level and size.';
      }
      return it;
    });

    items.forEach(function (it) {
      it.isTable = false; it.hasModes = false; it.modes = []; it.tableHead = []; it.tableRows = [];
      it.chartH = s.big ? '220px' : '128px'; it.tableH = s.big ? '420px' : '280px';
      if (!it.open || !it._tbl) return;
      it.hasModes = true; // also in the panel's More options menu
      it.modes = [['Chart', false], ['Table', true]].map(function (m) {
        var on = !!s.tbl === m[1];
        return {
          label: m[0], pressed: on ? 'true' : 'false', icon: m[1] ? 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19' : 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13',
          bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999',
          weight: on ? 600 : 400, shadow: 'none', line: on ? '#FFFFFF' : 'transparent',
          pick: function () { self.setState({ tbl: m[1], hover: null, pin: null, sel: null }); }
        };
      });
      if (!s.tbl) return;
      self.fillTable(it, it._tbl);
    });

    // near term: no distributions yet. Each open card shows totals (count) or averages (measurements), by class where a detection has classes
    var NEARb = (s.phase || this.props.phase || 'near') === 'near';
    if (NEARb && !DA) items.forEach(function (it, idx) { if (it.open && (s.scope === 'block' || it._bpc)) self.nearCard(it, D.DET[idx], D, s, num, one, F, TOT, CFG); });

    // expanded-state presentation: caption line, tick alignment, which notes show
    items.forEach(function (it) {
      if (!it.open) return;
      it.hasViews = it.views.length > 0;
      it.hasMed = false;
      // legend: always shown for charts, even with a single series
      if (!it.key || !it.key.length) {
        var kv = it._view || s.view, GDk = CFG.defs[kv], CSk = kv === 'count' && CFG.countStack && CFG.countStack[it.id];
        var SRk = CSk ? CSk.series : (GDk && GDk.series ? GDk.series : null);
        if (SRk) it.key = SRk.map(function (x, xi) {
          return { label: x[0], color: x[1], off: s.solo != null && s.solo !== xi, only: s.solo === xi,
            tog: function () { self.setState({ solo: self.st().solo === xi ? null : xi, hover: null, pin: null, sel: null }); } };
        });
        else if (GDk && GDk.colors) it.key = GDk.labels.map(function (l, li) { return { label: l, color: GDk.colors[li] }; });
        if (it.key && it.key.length) {}
        else if (kv === 'color') it.key = [{ label: 'Berry hue', color: 'linear-gradient(90deg, ' + D.SEC.hueFill.filter(function (c) { return c; }).join(', ') + ')' }];
        else if (kv === 'uni' && it.isHeat) it.key = [{ label: 'Share of clusters, low to high', color: 'linear-gradient(90deg, #262626, #82BB41)' }];
        else it.key = [{ label: it.name, color: kv === 'uni' ? '#82BB41' : it.color }];
      }
      it.hasKey = it._nearKey ? it.hasKey : !it.isTable && (it.isBars || it.isRows || it.isHeat);
      it.classNote = it.classNote || '';
      it.key.forEach(function (k) {
        var can = !!k.tog;
        k.pick = k.tog || function () {};
        k.pressed = k.off ? 'false' : 'true';
        k.fg = k.only ? '#FFFFFF' : '#999999'; k.swOp = k.off ? 0.25 : 1; k.deco = 'none';
        k.cursor = can ? 'pointer' : 'default'; k.border = can ? '0.5px solid #4D4D4D' : '0'; k.pad = can ? '2px 8px' : '0';
        k.tip = can ? (k.only ? 'Show all again' : 'Show only ' + k.label) : k.label;
      });
      var active = !!it.readLead;
      // tiles: overview of the detection at rest; details of the hovered / selected mark while interacting
      it.capLead = '';
      it.capRest = it.isBars && it.yMax ? it.yMax : (active ? '' : (it.readRest || ''));
      if (active) {
        var capW = function (t) { t = t.trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : 'Average'; };
        var lead = it.readLead.replace(/^(\d+)(?:\u2013\d+)? (.+) to (?:\d+\u2013)?(\d+) \2$/, '$1\u2013$3 $2');
        var tiles = [{ k: s.hover != null ? 'Hovering' : 'Selected', v: lead }], hm = lead.match(/^([\d.]+%) of clusters$/);
        if (hm) tiles = [{ k: 'Share of clusters', v: hm[1] }];
        it.readRest.split(' \u00b7 ').forEach(function (part) {
          part = part.trim(); if (!part) return;
          var m;
          if ((m = part.match(/^([\d.]+%) uniformity, (.+)$/))) { tiles.push({ k: 'Uniformity', v: m[1] }); tiles.push({ k: 'Size', v: m[2] }); }
          else if (part.indexOf(': ') > 0) { m = part.split(': '); tiles.push({ k: capW(m[0]), v: m[1] }); }
          else if ((m = part.match(/^([+\u2212-]?[\d.,]+%?(?:\/16 in| in)?)(?:\s+(.*))?$/))) tiles.push({ k: capW(m[2] || ''), v: m[1] });
          else if ((m = part.match(/^(.*?)(?: at)? ([\d.,]+%?)(?: (points))?$/))) tiles.push({ k: capW(m[1] + (m[3] ? ', points' : '')), v: m[2] });
          else tiles.push({ k: 'Detail', v: part });
        });
        it.stats = tiles;
      }
      it.stats.forEach(function (x) { x.bg = active ? '#404040' : '#333333'; x.kc = x.on === false ? '#999999' : (x.on ? '#FFFFFF' : '#999999'); x.vc = x.on === false ? '#CCCCCC' : '#FFFFFF'; });
      it.statCols = 'repeat(' + Math.max(3, it.stats.length) + ', minmax(0, 1fr))';
      it.hasStats = it.stats.length > 0;
      it.keyRow = !it.isTable && (!!it.hasKey || !!it.pinned);
      it.canTbl = !!it._tbl || !!it._nearKey;
      it.swapLabel = s.tbl ? 'Show as chart' : 'Show as table';
      it.swapIcon = s.tbl ? 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13' : 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19';
      it.swap = function () { self.setState({ tbl: !self.st().tbl, hover: null, pin: null, sel: null, bh: null }); };
      it.stats.forEach(function (x) { x.hasInfo = !!x.info; x.info = x.info || ''; });
      it.showNote = /Example|placeholder/.test(it.note || '');
      (it.ticks || []).forEach(function (t, k, arr) {
        t.tx = '-50%';
        if (/^Berry color/.test(it.axis || '') || arr.length < 2) return;
        var at = parseFloat(t.left);
        if (k === 0 && at < 7) { t.left = '0%'; t.tx = '0'; } else if (k === arr.length - 1 && at > 93) { t.left = '100%'; t.tx = '-100%'; }
      });
    });

    var det = s.open == null ? null : D.DET[s.open];
    var mview = this.viewFor(det, s.view);
    if (mview === 'early') { det = D.EARLY[det.id]; mview = 'count'; }
    var rp = this.ramp(mview === 'uni' ? '#82BB41' : (det ? det.color : null));
    var grad = 'linear-gradient(90deg, ' + this.rgb(rp.lo) + ', ' + this.rgb(rp.hi) + ')';
    var lg = {
      title: (det ? (s.offM && mview === 'count' && D.EARLY[det.id] ? D.EARLY[det.id].name : det.name) : 'All detections') + ' ' + unitWord, ramp: grad,
      lo: String(Math.round((det ? det.min : D.allMin) * F)), hi: Math.round((det ? det.cap : D.allCap) * F) + '+'
    };
    if (det && mview === 'count' && s.solo != null && D.CLS && D.CLS[det.id] && D.CLS[det.id][s.solo]) { var dkL = D.CLS[det.id][s.solo]; lg.title = dkL.name + ' ' + unitWord; lg.lo = String(Math.round(dkL.min * F)); lg.hi = Math.round(dkL.cap * F) + '+'; }
    var GL = this.cropCfg().defs[mview];
    if (GL) lg = { title: GL.legend, ramp: GL.colors ? 'linear-gradient(90deg, ' + GL.colors.join(', ') + ')' : grad, lo: GL.labels[0], hi: GL.labels[GL.labels.length - 1] };
    if (GL && GL.series && s.solo != null && GL.series[s.solo]) lg.title = GL.legend.replace(' (example)', '') + ', ' + GL.series[s.solo][0].toLowerCase() + ' only';
    if (mview === 'len') lg = { title: 'Shoot length', ramp: grad, lo: '1 in', hi: 'Over 24 in' };
    if (mview === 'dia') lg = { title: 'Berry diameter (example)', ramp: grad, lo: '8/16 in', hi: '22/16 in' };
    if (mview === 'uni') lg = { title: 'Cluster uniformity (example)', ramp: grad, lo: '50%', hi: '100%' };
    if (mview === 'color') lg = { title: 'Berry color', lo: 'Lower hue', hi: 'Higher hue',
      ramp: 'linear-gradient(90deg, ' + D.SEC.hueFill.filter(function (c) { return c; }).join(', ') + ')' };
    if (s.cmp) {
      if (s.cmpMap === 'diff' && mview === 'count') {
        var dc = Math.max(1, ((det ? det.cap : D.allCap) - (det ? det.min : D.allMin)) * 0.5);
        lg = { title: (det ? det.name : 'All detections') + ' change, ' + SDn[s.ca] + ' to ' + SDn[s.di], ramp: 'linear-gradient(90deg, #458FFF, #595959, #FFA041)',
          lo: '−' + Math.round(dc * F) + ' or more', hi: '+' + Math.round(dc * F) + ' or more' };
      } else lg.title += ' · ' + SDn[s.cmpMap === 'a' ? s.ca : s.di];
    }
    if (s.scope === 'scans') {
      var gAct = det ? (s.hover != null ? s.hover : s.pin) : null, sd = this.scans();
      lg.title += ' \u00b7 ' + sd[gAct != null && sd[gAct] ? gAct : (det ? s.di : sd.length - 1)];
    }
    var ptOn = s.pt != null && s.pt < D0.POINTS;
    var RN = this.ranches(), SDs = this.scans(), nS = SDs.length, meta = this.scanMeta(s.di);
    var NMb = function (r, b) { return (s.names || {})[r + '|' + b] || RN[r].blocks[b] || RN[r].blocks[0]; };
    var NMr = function (r) { return (s.names || {})['r' + r] || RN[r].name; };
    var IV = ptOn ? this.imgView(D0, s, num, one, D0.isRanch ? D0.names[(s.pt - s.pt % (D0.BP || D0.POINTS)) / (D0.BP || D0.POINTS)] : NMb(s.r, s.b)) : { ptOn: false, hdrBlock: true, showImgBar: false };
    var mdY = function (i) { var p2 = SDs[i].split(' '); return { May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09' }[p2[0]] + '/' + ('0' + p2[1]).slice(-2) + '/2026'; };
    var pickRow = function (label, meta2, on, fn) {
      return { label: label, meta: meta2, pressed: on ? 'true' : 'false', bg: on ? '#333333' : 'transparent', weight: on ? 600 : 400, pick: fn };
    };
    var go = function (o) { o.menu = null; o.hover = null; o.pin = null; o.sel = null; if (!('pt' in o)) o.pt = null;
      if ('r' in o || 'b' in o) { self._tx = 0; self._ty = 0; o.zoom = 1; self._mask = null; self._poly = []; o.area = null; o.polyN = 0; o.pend = null; }
      self.setState(o); };
    var menuOpts = [], menuLabel = '';
    if (s.menu === 'ranch') {
      menuLabel = 'Ranch';
      menuOpts = RN.map(function (x, i) { return pickRow(NMr(i), x.blocks.length + ' blocks', i === s.r, function () { if (i === s.r) go({ b: -1 }); else go({ r: i, b: -1, lastB: 0, open: null, view: 'count', solo: null, offM: false, offE: false, hide: {} }); }); });
    } else if (s.menu === 'block') {
      menuLabel = 'Block';
      var cropName = { grapes: 'Grapes', blueberry: 'Blueberries', citrus: 'Citrus', growth: 'Nursery' }, cc = self.curCrop();
      var nSame = RN[s.r].blocks.filter(function (x, i) { return self.cropOf(s.r, i) === cc; }).length;
      menuOpts = [].concat(
        (s.r === 0 ? [4, 0, 5, 1, 2, 3] : RN[s.r].blocks.map(function (_, i) { return i; })).map(function (i) { var x = RN[s.r].blocks[i];
          var c = self.cropOf(s.r, i);
          return pickRow(NMb(s.r, i), cropName[c], i === s.b, function () {
            var o = { b: i, lastB: i };
            if (c !== cc) { o.open = null; o.view = 'count'; o.solo = null; o.offM = false; o.offE = false; o.hide = {}; }
            go(o);
          });
        }));
    } else if (s.menu === 'scope') {
      menuLabel = 'Compare';
      menuOpts = [['block', isRanch ? 'Whole ranch' : 'Whole block'], ['rows', isRanch ? 'Blocks' : 'Rows'], ['scans', 'Scans']].map(function (o) {
        return pickRow(o[1], '', s.scope === o[0], function () { go({ scope: o[0] }); });
      });
    } else if (s.menu === 'unit') {
      menuLabel = 'Count per';
      menuOpts = [[3, 'Plant', '3 scan points'], [4, 'Meter', '4 scan points'], [1, 'Scan point', '']].map(function (o) {
        return pickRow(o[1], o[2], F === o[0], function () { go({ unit: o[0] }); });
      });
    } else if (s.menu === 'cmpA') {
      menuLabel = 'Date A';
      menuOpts = SDs.map(function (x, i) { return pickRow(x + ', 2026', i === s.di ? 'Date B' : '', i === s.ca, function () { if (i !== s.di) go({ ca: i, pt: s.pt }); }); }).reverse();
    } else if (s.menu === 'date') {
      menuLabel = 'Scan date';
      menuOpts = SDs.map(function (x, i) { return pickRow(x + ', 2026', i === nS - 1 ? 'Latest' : '', i === s.di, function () { go({ di: i }); }); }).reverse();
    }
    var NEARu = (s.phase || this.props.phase || 'near') === 'near';
    var moreUnits = [[3, 'Plant', '3 scan points'], [4, 'Meter', '4 scan points'], [1, 'Scan point', ''], ['total', 'Total', 'All detections']].filter(function (o) { return !(NEARu && o[0] === 1); }).map(function (o) {
      return pickRow(o[1], '', s.unit === o[0], function () { go({ unit: o[0] }); });
    });
    var moreStyle = [['solid', 'Solid', ''], ['glass', 'Glass', ''], ['blur', 'Blur', ''], ['translucent', 'Translucent', '']].map(function (o) {
      return pickRow(o[1], o[2], PSk === o[0], function () { self.setState({ panelStyle: o[0], menu: null }); });
    });
    var moreShow = [['Chart', false], ['Table', true]].map(function (m) {
      return pickRow(m[0], '', !!s.tbl === m[1], function () { self.setState({ tbl: m[1], menu: null, hover: null, pin: null, sel: null }); });
    });
    var tog = function (m) { return function () { self.setState({ menu: s.menu === m ? null : m }); }; };
    var left = (this.props.panelSide || 'left') === 'left';
    // filters, tools, comments
    var HIDs = this.seasonHide();
    var shown = items.filter(function (it) { return !s.hide[it.id] && !HIDs[it.id] && !(NEARp && it.id === 'berry' && items.some(function (x) { return x.id === 'cluster'; })); });
    shown.forEach(function (it) { it.sep = '0'; });
    var chip = function (label, on, fn, color) {
      return { label: label, color: color || 'transparent', pressed: on ? 'true' : 'false', op: on ? 1 : 0.35,
        bg: on ? '#262626' : 'transparent', fg: on ? '#FFFFFF' : '#999999', border: on ? '#4D4D4D' : '#333333', pick: fn };
    };
    var HIDf = this.seasonHide(), DETv = D0.DET.filter(function (d) { return !HIDf[d.id]; });
    var FD = DETv.map(function (d) { var qi = D0.DET.indexOf(d);
      return chip(d.name, !s.hide[d.id], function () {
        var h = {}, kk; for (kk in s.hide) h[kk] = s.hide[kk];
        h[d.id] = !h[d.id];
        var st = { hide: h }; if (h[d.id] && s.open === qi) st.open = null;
        self.setState(st);
      }, d.color);
    });
    var FM = [chip('All images', !s.hideEmpty, function () { self.setState({ hideEmpty: false }); }), chip('Only images with detections', s.hideEmpty, function () { self.setState({ hideEmpty: true }); })];
    var nF = D0.DET.filter(function (d) { return s.hide[d.id]; }).length + (s.hideEmpty ? 1 : 0);
    // filter bar along the top of the map: one dropdown per filter
    var fOpt = function (label, on, fn, color, radio) {
      return { label: label, pressed: on ? 'true' : 'false', pick: fn, color: color || 'transparent', role: radio ? 'menuitemradio' : 'menuitemcheckbox',
        bg: 'transparent', boxBg: on ? '#FFFFFF' : 'transparent', boxBorder: on ? '#FFFFFF' : '#666666', boxRadius: radio ? '50%' : '4px', checkVis: on ? 'visible' : 'hidden' };
    };
    var nShown = DETv.filter(function (d) { return !s.hide[d.id]; }).length;
    var filterBtns = [
      { key: 'fdet', label: 'Detections', heading: 'Shown in the summary panel', value: nShown === DETv.length ? 'All' : nShown + ' of ' + DETv.length,
        opts: FD.map(function (c) { return fOpt(c.label, c.pressed === 'true', c.pick, c.color, false); }),
        canReset: nShown !== DETv.length, resetLabel: 'Show all detections', reset: function () { self.setState({ hide: {}, menu: null }); } },
      { key: 'fimg', label: 'Images', heading: 'Shown on the map', value: s.hideEmpty ? 'With detections' : 'All',
        opts: [fOpt('All images', !s.hideEmpty, function () { self.setState({ hideEmpty: false, menu: null }); }, null, true),
               fOpt('Only images with detections', s.hideEmpty, function () { self.setState({ hideEmpty: true, menu: null }); }, null, true)],
        canReset: false, resetLabel: '', reset: function () {} }
    ].map(function (f) {
      f.open = s.menu === f.key; f.expanded = f.open ? 'true' : 'false';
      f.border = f.value === 'All' ? PS.ctlBorder : '#999999';
      f.toggle = function () { self.setState({ menu: self.st().menu === f.key ? null : f.key }); };
      f.mopts = f.opts.map(function (o) { return Object.assign({}, o, { role: o.role === 'menuitemradio' ? 'radio' : 'checkbox', weight: o.pressed === 'true' ? '500' : '400', pick: function () { o.pick(); self.setState({ menu: 'fmodal' }); } }); });
      f.mreset = function () { f.reset(); self.setState({ menu: 'fmodal' }); };
      return f;
    });
    var MOB = this.props.device === 'mobile', MC = MOB && !!s.min;
    var PW = s.big ? 'min(760px, calc(100% - 32px))' : 'min(500px, calc(100% - 32px))';
    var setTool = function (t) { return function () { self._poly = []; self.setState({ tool: t, polyN: 0, pend: null, menu: null, vOpen: false }); }; };
    // toolbar glyphs: lucide icons (ISC license), as path data
    var CI = {"Compare":[{"d":"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 3v18","fill":"none","stroke":"currentColor","sw":"1.5"}],"Filter":[{"d":"M2 5h20M6 12h12M9 19h6","fill":"none","stroke":"currentColor","sw":"1.5"}],"Pointer":[{"d":"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z","fill":"none","stroke":"currentColor","sw":"1.5"}],"Comment":[{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z","fill":"none","stroke":"currentColor","sw":"1.5"}],"Outline":[{"d":"M3.704 14.467a10 8 0 1 1 3.115 2.375M7 22a5 5 0 0 1-2-3.994M3 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0","fill":"none","stroke":"currentColor","sw":"1.5"}],"RowSection":[{"d":"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM21 9H3M21 15H3","fill":"none","stroke":"currentColor","sw":"1.5"}],"Map":[{"d":"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zM15 5.764v15M9 3.236v15","fill":"none","stroke":"currentColor","sw":"1.5"}]};
    var TOOLS = [
      ['point', 'Select a point', 'Pointer'], ['comment', 'Add a comment', 'Comment'],
      ['poly', 'Draw an area', 'Outline'], ['row', 'Select a row', 'RowSection'], ['view', 'Change map view', 'Map']
    ].filter(function (t) { return !(t[0] === 'comment' && (s.phase || self.props.phase || 'near') === 'near'); }).map(function (t) {
      var isF = t[0] === 'filters', isV = t[0] === 'view', isC = t[0] === 'cmp', on = isF ? s.fOpen : isV ? s.vOpen : isC ? s.cmp : s.tool === t[0];
      var g = CI[t[2]], g1 = g[0], g2 = g[1] || { d: 'M0 0', fill: 'none', stroke: 'none', sw: '0' };
      return { label: (isC && s.cmp ? 'Stop comparing dates' : t[1]) + (isF && nF ? ', ' + nF + ' active' : ''), d1: g1.d, f1: g1.fill, s1: g1.stroke, w1: g1.sw, d2: g2.d, f2: g2.fill, s2: g2.stroke, w2: g2.sw, pressed: on ? 'true' : 'false',
        bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', ring: on ? 'inset 0 0 0 0.5px #4D4D4D' : 'none',
        hasBadge: isF && nF > 0, badge: String(nF),
        pick: isF ? function () { self.setState({ fOpen: !s.fOpen, menu: null }); } : isV ? function () { self.setState({ vOpen: !s.vOpen, menu: null }); } : isC ? function () { self.setState({ cmp: !s.cmp, cmpMap: 'b', menu: null, hover: null, pin: null, sel: null }); } : setTool(t[0]) };
    });
    var mapTool = TOOLS[TOOLS.length - 1]; TOOLS = TOOLS.slice(0, -1); mapTool.fg = '#FFFFFF';
    var lk = s.r + '|' + s.b, cnum = 0;
    // planting geometry and area shown in the info card: placeholder defaults, editable per block / ranch
    var GEO = (s.geo || {})[lk] || { row: 3.0, plant: 0.9, ha: (function () { var ha = function (bi) { return 1.8 + ((s.r * 7 + bi * 3) % 9) * 0.3; }, t = 0; if (s.b >= 0) return ha(s.b); RN[s.r].blocks.forEach(function (x, bi) { t += ha(bi); }); return t; })() };
    var nameKey = s.b < 0 ? 'r' + s.r : s.r + '|' + s.b, curName = s.b < 0 ? NMr(s.r) : NMb(s.r, s.b);
    var geoDirty = function () { var g = self._geo; return !!g && (g.row !== GEO.row || g.plant !== GEO.plant || g.ha !== GEO.ha || (g.name != null && g.name.trim() !== curName)); };
    var geoSet = function (key) { return function (e) { var v = parseFloat(e && e.target ? e.target.value : ''); if (!self._geo) self._geo = { row: GEO.row, plant: GEO.plant, ha: GEO.ha }; if (!isNaN(v) && v >= 0) self._geo[key] = v; }; };
    var CL = s.comments.filter(function (c) { return c.loc === lk; }).map(function (c) {
      cnum++;
      return { n: String(cnum), text: c.text, removeLabel: 'Delete comment ' + cnum,
        remove: function () { self.setState({ comments: s.comments.filter(function (x) { return x !== c; }) }); } };
    });
    var addComment = function () {
      var cur = self.st();
      if (!cur.pend) return;
      var text = (self._draft || '').trim() || 'Comment ' + (cur.comments.length + 1);
      var c = { loc: cur.r + '|' + cur.b, text: text };
      if (cur.pend.i != null) c.i = cur.pend.i; else { c.u = cur.pend.u; c.v = cur.pend.v; }
      self._draft = '';
      self.setState({ comments: cur.comments.concat([c]), pend: null });
    };
    var HELP = s.tool === 'row' ? { title: 'Select a row', text: s.area && !s.area.poly && !s.area.polyUV ? s.area.label + ' is selected. Click another row to switch.' : 'Click any row on the map. The summary will show that row only.' }
      : s.tool === 'poly' ? { title: 'Draw an area', text: s.polyN === 0 ? (s.area && (s.area.poly || s.area.polyUV) ? 'Area selected. Click the map to start a new shape.' : 'Click the map to place corners around the area you want.') : s.polyN < 3 ? s.polyN + ' of at least 3 corners placed.' : 'Click the first corner, double-click, or press Finish shape.' }
      : { title: 'Add a comment', text: s.pend ? 'Write the comment for the marked spot.' : 'Click the map where the comment belongs.' };
    var RV = {
      ranchName: NMr(s.r), blockName: s.b < 0 ? 'All blocks' : NMb(s.r, s.b),
      infoName: curName, infoNameLabel: s.b < 0 ? 'Ranch name' : 'Block name',
      nameSet: function (e) { if (!self._geo) self._geo = { row: GEO.row, plant: GEO.plant, ha: GEO.ha }; self._geo.name = e && e.target ? e.target.value : ''; },
      toggleRanch: tog('ranch'), ranchAria: s.b >= 0 ? 'Back to ' + NMr(s.r) : 'Change ranch',
      ranchClick: s.b >= 0 ? function () { go({ b: -1, open: null, view: 'count', solo: null, offM: false, offE: false }); } : tog('ranch'), toggleBlock: tog('block'), toggleDate: tog('date'),
      ranchExpanded: s.menu === 'ranch' ? 'true' : 'false', blockExpanded: s.menu === 'block' ? 'true' : 'false', dateExpanded: s.menu === 'date' ? 'true' : 'false',
      menuOpen: !!s.menu, menuOpts: menuOpts, menuLabel: menuLabel,
      cmpOn: s.cmp, showScope: !s.cmp, mCmpA: s.menu === 'cmpA', toggleCmpA: tog('cmpA'), cmpAExpanded: s.menu === 'cmpA' ? 'true' : 'false',
      dateNumA: mdY(s.ca),
      cmpMaps: [['a', 'A'], ['b', 'B'], ['diff', 'Change']].map(function (o) {
        var on = s.cmpMap === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', cls: on ? 'ui-default' : 'ui-seg', fg: on ? '#FFFFFF' : '#999999', pick: function () { self.setState({ cmpMap: o[0] }); } };
      }),
      mRanch: s.menu === 'ranch', mBlock: s.menu === 'block', mDate: s.menu === 'date', mScope: s.menu === 'scope', mUnit: s.menu === 'unit',
      closeMenu: function () { if (s.menu === 'info' && s.infoEdit && geoDirty()) { self.setState({ infoWarn: true }); return; } self._geo = null; self.setState({ menu: null, infoEdit: false, infoWarn: false }); },
      toggleScope: tog('scope'), toggleUnit: tog('unit'), toggleMore: tog('more'), togglePanelMenu: tog('pmenu'), mPanelMenu: s.menu === 'pmenu', panelMenuExpanded: s.menu === 'pmenu' ? 'true' : 'false', panelMenuBg: s.menu === 'pmenu' ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', unitButton: TOT ? 'Total' : F === 3 ? 'Per plant' : F === 4 ? 'Per meter' : 'Per scan point', moreStyle: moreStyle, panelBg: PS.bg, panelBorder: PS.border, panelShadow: PS.shadow, panelFx: PS.fx, ctlBg: PS.ctlBg, ctlBorder: PS.ctlBorder, ctlShadow: PS.shadow, ctlFx: PS.fx, toggleInfo: function () { if (s.menu === 'info' && s.infoEdit && geoDirty()) { self.setState({ infoWarn: true }); return; } self._geo = null; self.setState({ menu: s.menu === 'info' ? null : 'info', infoEdit: false, infoWarn: false }); }, mInfo: s.menu === 'info', infoExpanded: s.menu === 'info' ? 'true' : 'false', infoBg: s.menu === 'info' ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', infoTitle: s.b < 0 ? 'Ranch details' : 'Block details', mMore: s.menu === 'more', moreExpanded: s.menu === 'more' ? 'true' : 'false', moreUnits: moreUnits, moreShow: moreShow,
      scopeExpanded: s.menu === 'scope' ? 'true' : 'false', unitExpanded: s.menu === 'unit' ? 'true' : 'false',
      scopeName: s.scope === 'scans' ? 'Scans' : (s.scope === 'rows' ? (isRanch ? 'Blocks' : 'Rows') : (isRanch ? 'Ranch' : 'Block')),
      unitName: TOT ? 'Total' : F === 3 ? 'Plant' : F === 4 ? 'Meter' : 'Scan point',
      dateNum: mdY(s.di),
      footLabel: 'About the scan on ' + SDs[s.di] + ', 2026',
      footCovShort: meta.cov + '%',
      footCovTitle: (isRanch ? D.ROWS + ' of ' + D.ROWS + ' blocks scanned, ' : 'Block scanned: ') + meta.cov + '%' + (isRanch ? ' of area' : ''),
      footPlantsShort: (function (v) { return v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(v); })(Math.round(D.LOC.plants * meta.cov / 100)),
      footPlantsTitle: 'Estimated plants seen: ' + num(Math.round(D.LOC.plants * meta.cov / 100)) + ' of ' + num(D.LOC.plants) + (isRanch ? ' on ranch' : ' in block'),
      footModelShort: 'v' + meta.model,
      dateText: SDs[s.di] + ', 2026', dateSub: s.di === nS - 1 ? 'Latest scan' : 'Scan ' + (s.di + 1) + ' of ' + nS,
      prevDate: function () { if (s.di > 0) go({ di: s.di - 1 }); }, nextDate: function () { if (s.di < nS - 1) go({ di: s.di + 1 }); },
      prevOp: s.di > 0 ? 1 : 0.35, nextOp: s.di < nS - 1 ? 1 : 0.35,
      footCovLabel: isRanch ? 'Blocks scanned' : 'Block scanned',
      footCov: isRanch ? D.ROWS + ' of ' + D.ROWS + ' \u00b7 ' + meta.cov + '% of area' : meta.cov + '%',
      footPlants: num(Math.round(D.LOC.plants * meta.cov / 100)) + ' of ' + num(D.LOC.plants) + (isRanch ? ' on ranch' : ' in block'),
      panelW: MOB || s.min ? 'auto' : s.big ? 'min(760px, calc(100% - 32px))' : 'min(500px, calc(100% - 32px))',
      toggleBig: function () { self.setState({ big: !s.big }); },
      bigPressed: s.big ? 'true' : 'false', bigLabel: s.big ? 'Shrink summary panel' : 'Expand summary panel',
      bigIcon: s.big ? 'M13.5 6.5h-4v-4M9.5 6.5 14 2M2.5 9.5h4v4M6.5 9.5 2 14' : 'M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9',
      footCamera: meta.camera, footModel: 'Version ' + meta.model,
      // placeholder planting geometry and area until real block attributes are wired in
      footRowSp: GEO.row.toFixed(1) + ' m', footPlantSp: GEO.plant.toFixed(1) + ' m', footHa: GEO.ha.toFixed(1) + ' ha',
      infoView: !s.infoEdit, infoEdit: !!s.infoEdit, infoWarn: !!s.infoWarn,
      geoIn: { row: GEO.row.toFixed(1), plant: GEO.plant.toFixed(1), ha: GEO.ha.toFixed(1) },
      geoSet: { row: geoSet('row'), plant: geoSet('plant'), ha: geoSet('ha') },
      infoStartEdit: function () { self._geo = { row: GEO.row, plant: GEO.plant, ha: GEO.ha }; self.setState({ infoEdit: true }); },
      infoCancel: function () { self._geo = null; self.setState({ infoEdit: false, infoWarn: false }); },
      infoSave: function () {
        var g = self._geo || GEO, all = {}, k; for (k in (s.geo || {})) all[k] = s.geo[k];
        all[s.r + '|' + s.b] = { row: g.row, plant: g.plant, ha: g.ha };
        var nm = {}, nk; for (nk in (s.names || {})) nm[nk] = s.names[nk];
        if (g.name != null && g.name.trim()) nm[nameKey] = g.name.trim();
        self._geo = null; self.setState({ geo: all, names: nm, infoEdit: false, infoWarn: false });
      },
      footHaTitle: s.b < 0 ? 'Total hectares in this ranch' : 'Total hectares in this block',
      mapRef: this._ref,
      units: units, items: shown, scopes: scopes,
      showOverview: ptOn === false, showPoint: ptOn,
      mapDown: function (e) { self._ps = { x: e.clientX, y: e.clientY, tx: self._tx || 0, ty: self._ty || 0 }; self._dragged = false; },
      mapMove: function (e) {
        var ps = self._ps;
        if (!ps) return;
        if (e.buttons === 0) { self._ps = null; return; }
        var dx = e.clientX - ps.x, dy = e.clientY - ps.y;
        if (!self._dragged && dx * dx + dy * dy < 16) return;
        self._dragged = true; self._tx = ps.tx + dx; self._ty = ps.ty + dy;
        self.draw();
      },
      mapWheel: function (e) {
        var t = e.currentTarget || e.target, rc = t && t.getBoundingClientRect ? t.getBoundingClientRect() : { left: 0, top: 0 };
        self.setZoom(s.zoom * Math.exp(-(e.deltaY || 0) * 0.0015), e.clientX - rc.left, e.clientY - rc.top);
      },
      zoomIn: function () { self.setZoom(s.zoom * 1.25); },
      zoomOut: function () { self.setZoom(s.zoom / 1.25); },
      zoomReset: function () { self._tx = 0; self._ty = 0; self.setState({ zoom: 1 }); },
      zoomPct: Math.round(s.zoom * 100) + '%', zoomResetLabel: 'Zoom ' + Math.round(s.zoom * 100) + '%. Reset to 100%',
      zoomInOp: s.zoom >= 8 ? 0.35 : 1, zoomOutOp: s.zoom <= 0.5 ? 0.35 : 1,
      zoomLeft: left ? 'auto' : '16px', zoomRight: left ? '16px' : 'auto', mapTool: mapTool,
      mapClick: function (e) {
        if (self._dragged) { self._dragged = false; return; }
        var H = self._hitTest, t = e && (e.currentTarget || e.target);
        if (!H || !t || !t.getBoundingClientRect) return;
        var rc = t.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top;
        var cw = rc.width || t.clientWidth || 1, ch = rc.height || t.clientHeight || 1;
        var near = function (maxD) {
          var best = -1, bd = maxD * maxD;
          for (var i = 0; i < H.n; i++) { var q = H.PT(i), dd = (q[0] - x) * (q[0] - x) + (q[1] - y) * (q[1] - y); if (dd < bd) { bd = dd; best = i; } }
          return best;
        };
        if (s.tool === 'point') {
          var bp = near(14);
          if (bp >= 0) { self.setState({ pt: bp, menu: null, min: false, hover: null, hseg: null, hbar: null, bsel: null }); if (s.playing) self.schedPlay(); }
          else if (s.pt != null) { if (self._playT) clearTimeout(self._playT); self._playT = null; self.setState({ pt: null, pf: null, playing: false }); }
        } else if (s.tool === 'row') {
          var br = near(40);
          if (br < 0) return;
          var BP = D0.BP || D0.POINTS, rj = br % BP, rb = (br - rj) / BP, base = isRanch ? self.dataAt(s.r, 0, s.di) : D0, row = base.ROWI[rj];
          var mk = new Uint8Array(D0.POINTS);
          for (var k = 0; k < D0.POINTS; k++) { var kj = k % BP; if ((k - kj) / BP === rb && base.ROWI[kj] === row) mk[k] = 1; }
          self.setArea(mk, (isRanch ? D0.names[rb] + ' · ' : '') + 'Row ' + (row + 1), null);
        } else if (s.tool === 'poly') {
          var P = self._poly || (self._poly = []);
          var c0 = P.length ? H.P0(P[0]) : null;
          if (P.length >= 3 && Math.abs(c0[0] - x) < 12 && Math.abs(c0[1] - y) < 12) { self.finishPoly(); return; }
          P.push(H.inv(x, y));
          self.setState({ polyN: P.length });
        } else if (s.tool === 'comment') {
          var bc = near(30);
          self._draft = '';
          var fu = H.inv(x, y);
          self.setState({ pend: bc >= 0 ? { i: bc } : { u: fu[0], v: fu[1] } });
        }
      },
      mapDbl: function () { if (s.tool === 'poly' && (self._poly || []).length >= 3) self.finishPoly(); },
      mapCursor: s.tool === 'point' || s.tool === 'row' ? 'pointer' : 'crosshair',
      mapHint: s.tool === 'row' ? 'Click a row to summarize it.' : s.tool === 'poly' ? 'Click to draw a shape.' : s.tool === 'comment' ? 'Click to place a comment.' : 'Click a point to open its image.',
      hasArea: !!s.area && !ptOn, areaLabel: s.area ? s.area.label : '',
      areaSub: s.area ? num(s.area.n) + ' of ' + num(D0.POINTS) + ' images · the summary shows this selection only' : '',
      clearArea: function () { self._mask = null; self.setState({ area: null, hover: null, pin: null, sel: null }); },
      tools: TOOLS, toolLeft: MOB ? '16px' : left ? 'calc(' + PW + ' + 28px)' : 'auto', toolRight: MOB ? 'auto' : left ? 'auto' : 'calc(' + PW + ' + 28px)',
      helpLeft: MOB ? '16px' : s.vOpen ? (left ? 'auto' : '16px') : (left ? 'calc(' + PW + ' + 85px)' : 'auto'), helpRight: MOB ? 'auto' : s.vOpen ? (left ? '16px' : 'auto') : (left ? 'auto' : 'calc(' + PW + ' + 85px)'),
      filterLeft: left ? 'calc(' + PW + ' + 28px)' : 'auto', filterRight: left ? 'auto' : 'calc(' + PW + ' + 28px)',
      showHelp: s.tool !== 'point' || s.vOpen, helpTitle: s.vOpen ? 'Map view' : HELP.title,
      helpText: s.vOpen ? 'Choose how images are drawn and what they sit on. Colors follow the open detection in every view.' : HELP.text,
      showViewOpts: s.vOpen,
      viewOpts: [['points', 'Points', 'One dot per image'], ['hex', 'Hexes', 'Images grouped into hexagons'], ['grid', 'Grid', 'Cells along each row']].map(function (o) {
        var on = s.mapMode === o[0];
        return { label: o[1], meta: o[2], pressed: on ? 'true' : 'false', bg: on ? '#333333' : 'transparent', weight: on ? 600 : 400,
          pick: function () { self.setState({ mapMode: o[0] }); } };
      }),
      baseOpts: [['simple', 'Simple'], ['aerial', 'Aerial']].map(function (o) {
        var on = s.base === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400,
          pick: function () { self.setState({ base: o[0] }); } };
      }),
      sizeLabel: (s.mapMode === 'hex' ? 'Hex' : s.mapMode === 'grid' ? 'Cell' : 'Point') + ' size',
      sizeOpts: ['XS', 'S', 'M', 'L', 'XL'].map(function (lab2, q) {
        var cur = s.sizes[s.mapMode], on = (cur == null ? 2 : cur) === q;
        return { label: lab2, aria: ['Extra small', 'Small', 'Medium', 'Large', 'Extra large'][q], pressed: on ? 'true' : 'false',
          bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400,
          pick: function () { var z = {}, kk; for (kk in s.sizes) z[kk] = s.sizes[kk]; z[s.mapMode] = q; self.setState({ sizes: z }); } };
      }),
      showPolyActions: !s.vOpen && s.tool === 'poly' && s.polyN > 0, finishOp: s.polyN >= 3 ? 1 : 0.4,
      finishPoly: function () { self.finishPoly(); },
      resetPoly: function () { self._poly = []; self.setState({ polyN: 0 }); },
      showComposer: !s.vOpen && s.tool === 'comment' && !!s.pend && !NEARu, showComments: !s.vOpen && s.tool === 'comment' && CL.length > 0 && !NEARu, commentList: CL,
      draftChange: function (e) { self._draft = e && e.target ? e.target.value : ''; },
      draftKey: function (e) { if (e && e.key === 'Enter') addComment(); },
      addComment: addComment,
      cancelComment: function () { self.setState({ pend: null }); },
      filtersOpen: s.fOpen, closeFilters: function () { self.setState({ fOpen: false }); },
      resetFilters: function () { self.setState({ hide: {}, hideEmpty: false }); },
      filterDets: FD, filterMap: FM, filterBtns: filterBtns, helpTop: MOB ? '118px' : s.vOpen ? 'auto' : '68px', helpBottom: MOB ? 'auto' : s.vOpen ? '84px' : 'auto', helpShift: 'none', barLeft: left ? 'auto' : '16px', barRight: left ? '16px' : 'auto',
      isMob: MOB, isDesk: !MOB, navExpanded: false, navUploads: 3, navGo: navigateSection, mapMargin: MOB ? '0' : '8px 8px 8px 0', mapRadius: MOB ? '0' : '16px',
      panelTop: MOB ? (s.min ? 'auto' : '54px') : '16px', panelBottom: MOB ? (s.min ? '8px' : '0') : 'auto', panelMaxH: MOB ? (s.min ? 'calc(100% - 124px)' : 'none') : 'calc(100% - 32px)', panelRadius: MOB ? (s.min ? '28px' : '28px 28px 0 0') : '20px', panelPadB: MOB ? (s.min ? '16px' : '34px') : '0px',
      headPadT: MOB ? '4px' : '20px', ddTop: MC ? 'auto' : 'calc(100% + 6px)', ddBot: MC ? 'calc(100% + 6px)' : 'auto',
      minChevron: s.min ? 'M4 15L12 7L20 15' : 'M4 9L12 17L20 9',
      showLegend: !MOB || !!s.min, legendBottom: MOB ? '164px' : '16px',
      toolOrient: MOB ? 'horizontal' : 'vertical', toolDir: MOB ? 'row' : 'column', toolTop: MOB ? '58px' : '68px',
      mFilters: s.menu === 'fmodal', fModalExpanded: s.menu === 'fmodal' ? 'true' : 'false',
      openFilters: function () { self.setState({ menu: 'fmodal', vOpen: false }); }, closeFilters: function () { self.setState({ menu: null }); },
      hasFilterBadge: filterBtns.some(function (f) { return f.value !== 'All'; }), filterBadge: String(filterBtns.filter(function (f) { return f.value !== 'All'; }).length),
      filterAria: 'Filters' + (filterBtns.some(function (f) { return f.value !== 'All'; }) ? ', ' + filterBtns.filter(function (f) { return f.value !== 'All'; }).length + ' active' : ''),
      showRow: ptOn === false && !s.min, showMinLine: !!s.min, headPadB: s.min ? '20px' : '24px', actGap: s.min ? '24px' : '0px',
      minLine: (function () { var M = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' }; var t = String(self.scans()[s.di] || '').split(' '); var dd = ('0' + (t[1] || '')).slice(-2); return (M[t[0]] || '') + '/' + dd + '/2026'; })() + ' \u2022 ' + (TOT ? 'Total' : F === 3 ? 'Per plant' : F === 4 ? 'Per meter' : 'Per scan point'),
      showBody: !s.min, bodyExpanded: s.min ? 'false' : 'true',
      minLabel: s.min ? 'Expand summary' : 'Collapse summary',
      minRot: s.min ? '180deg' : '0deg',
      toggleMin: function () { self.setState({ min: !s.min }); },
      leave: function () { if (self.st().hover != null) self.setState({ hover: null }); },
      clearPin: function () { self.setState({ pin: null, sel: null, hover: null }); },
      panelLeft: MOB ? (s.min ? '8px' : '0') : left ? '16px' : 'auto', panelRight: MOB ? (s.min ? '8px' : '0') : left ? 'auto' : '16px',
      legendLeft: MOB ? 'auto' : left ? 'auto' : '16px', legendRight: MOB ? '8px' : left ? '16px' : 'auto',
      legendTitle: lg.title, legendRamp: lg.ramp, legendLo: lg.lo, legendHi: lg.hi,
      legendZero: det ? 'No ' + det.noun + ' detected' : 'No detections'
    };
    return Object.assign(RV, IV, this.blkNear(D, s, num, one));
  }
}
