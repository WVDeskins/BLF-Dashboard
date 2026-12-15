// @ts-nocheck
'use client';

/*
  Company overview (All ranches map view)
  Exported from a Claude Design canvas as a standalone React component.

  - All UI state lives in the Component logic class below (ported as-is from the prototype):
    7-day window, Per plant / Per meter / Total, Summary / Ranches, crop & detection cards,
    Crop / Variety / Stage filters, Painter menu (Near term / Long term, Group panel by Crop / Detection).
  - Data is generated sample data (seeded), not real scan data.
  - Styling: dark theme, Inter, neutral greys, green #82BB41 for primary.
  - Selecting a ranch plays the zoom + loading transition, then calls the optional onOpenRanch prop.
  - Expects the map image at /region-map.jpg (put it in /public).
*/

import React, { useMemo, useState } from 'react';
import { AppNavigation } from './navigation/AppNavigation';
import RanchFooter from './RanchFooter';

const CSS = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');\n\nbutton{font:inherit}\n.ui-seg{background:transparent}\n.ui-seg:hover{background:rgba(255,255,255,0.05)}\n.ui-scroll{scrollbar-width:thin;scrollbar-color:#4D4D4D transparent}\n.ui-scroll::-webkit-scrollbar{width:8px}\n.ui-scroll::-webkit-scrollbar-thumb{background:#4D4D4D;border-radius:4px}\n.ui-scroll::-webkit-scrollbar-track{background:transparent}\n.ui-default{background:linear-gradient(180deg,#404040 0%,#333333 100%)}\n.ui-default:hover{background:linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.05)),linear-gradient(180deg,#404040 0%,#333333 100%)}\n.ui-default:active,.ui-default:focus-visible{box-shadow:0 0 0 4px #000000;outline:none}\n.ui-ghost:hover{background:rgba(255,255,255,0.06)}\n.ui-row:hover{background:rgba(255,255,255,0.04)}\nbutton:focus-visible,a:focus-visible{outline:2px solid #82BB41;outline-offset:2px}\n.sk{background:linear-gradient(90deg,#262626 0%,#363636 50%,#262626 100%);background-size:200% 100%;animation:skMove 1.2s linear infinite;border-radius:4px}\n@keyframes skMove{0%{background-position:100% 0}100%{background-position:-100% 0}}\n.region-map{background:#05060A url(\"/region-map.jpg\") center / 100% 100% no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 16%);mask-image:linear-gradient(90deg,transparent 0%,#000 16%)}\na{color:#FFFFFF}\n";

class DCLogic {
  props: any = {};
  state: any = {};
  setState(_o: any) {}
}

class Component extends DCLogic {
  // day numbers count from Oct 20 2026 (0 = today)
  today() { return 0; }
  st() {
    var s = this.state || {}, p = this.props || {};
    var o0 = null;
    return {
      e: s.e == null ? 0 : s.e, cm: s.cm || 0, ch: s.ch == null ? null : s.ch,
      unit: s.unit || 'plant', scope: s.scope || p.scope || 'summary',
      open: s.open === undefined ? (o0 == null ? null : o0) : s.open, view: s.view || 'count',
      solo: s.solo == null ? null : s.solo, tbl: !!s.tbl, bh: s.bh == null ? null : s.bh,
      hr: s.hr == null ? null : s.hr, menu: s.menu || null, big: !!s.big, min: !!s.min, tr: s.tr || null,
      cf: s.cf || null, vf: s.vf || null, sf: s.sf || null,
      phase: s.phase || p.phase || 'near', vsolo: s.vsolo || null, group: s.group || p.group || 'crop'
    };
  }
  h() {
    var str = Array.prototype.join.call(arguments, '|'), x = 2166136261;
    for (var i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619); }
    x ^= x >>> 13; x = Math.imul(x, 1274126177); x ^= x >>> 16;
    return (x >>> 0) / 4294967296;
  }
  // one card per crop; each crop has its detections and the measurements every ranch of that crop shares
  crops() {
    if (this._C) return this._C;
    var lenL = ['0–5 cm', '5–10 cm', '10–15 cm', '15–20 cm', '20–25 cm', '25–30 cm', '30–40 cm', 'Over 40 cm'];
    this._C = [
      { id: 'blueberry', name: 'Blueberries', color: '#458FFF', main: 1,
        det: [{ name: 'Flowers', noun: 'flowers', color: '#FF91D5', base: 240, cls: [['Open'], ['Closed'], ['Petalfall']], mix: [45, 35, 20] },
          { name: 'Berries', noun: 'berries', color: '#458FFF', base: 180, cls: [['Green'], ['Yellow'], ['Pink'], ['Purple'], ['Blue']], mix: [34, 10, 16, 14, 26] }],
        meas: [{ id: 'bdia', label: 'Berry diameter', det: 1, mult: 1, unit: 'mm', noun: 'berries', color: '#458FFF',
          labels: ['4–7 mm', '8–12 mm', '13–17 mm', '18–22 mm', '23–29 mm', '29–35 mm'], ticks: ['4–7', '8–12', '13–17', '18–22', '23–29', '29–35'],
          mid: [5.5, 10, 15, 20, 26, 32], share: [8, 22, 30, 24, 12, 4] }] },
      { id: 'grapes', name: 'Grapes', color: '#33B433', main: 3,
        det: [{ name: 'Buds', noun: 'buds', color: '#FFC836', base: 28 }, { name: 'Shoots', noun: 'shoots', color: '#FF91D5', base: 15.8 }, { name: 'Early shoots', noun: 'early shoots', color: '#FFC6E9', base: 6.2 },
          { name: 'Clusters', noun: 'clusters', color: '#33B433', base: 24.8 }, { name: 'Early clusters', noun: 'early clusters', color: '#A3DCA3', base: 6.2 }],
        meas: [
          { id: 'slen', label: 'Shoot length', det: 1, mult: 1, unit: 'cm', noun: 'shoots', color: '#FF91D5',
            labels: lenL, ticks: ['0', '5', '10', '15', '20', '25', '30', '40+'], mid: [2.5, 7.5, 12.5, 17.5, 22.5, 27.5, 35, 45], share: [4, 9, 16, 21, 19, 14, 11, 6],
            note: 'Early shoots have no length measurement, so only shoots are measured.' },
          { id: 'gdia', label: 'Berry diameter', det: 3, mult: 60, unit: 'mm', noun: 'berries', color: '#C761F6',
            labels: ['Under 8 mm', '8–10 mm', '10–12 mm', '12–14 mm', '14–16 mm', '16–18 mm', 'Over 18 mm'], ticks: ['<8', '8', '10', '12', '14', '16', '18+'],
            mid: [7, 9, 11, 13, 15, 17, 19], share: [6, 14, 24, 26, 17, 9, 4],
            note: 'Berries are measured inside clusters. Early clusters have no measurable berries.' }
        ] },
      { id: 'citrus', name: 'Citrus', color: '#FFA041', main: 0,
        det: [{ name: 'Fruit', noun: 'fruit', color: '#FFA041', base: 420 }, { name: 'Fallen', noun: 'fallen fruit', color: '#C761F6', base: 18 }],
        meas: [{ id: 'fdia', label: 'Fruit diameter', det: 0, mult: 1, unit: 'mm', noun: 'fruit', color: '#FFA041',
          labels: ['Under 50 mm', '50–55 mm', '55–60 mm', '60–65 mm', '65–70 mm', '70–75 mm', '75–80 mm', 'Over 80 mm'], ticks: ['<50', '50', '55', '60', '65', '70', '75', '80+'],
          mid: [47.5, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5, 82.5], share: [3, 7, 15, 24, 23, 15, 9, 4] }] },
      { id: 'growth', name: 'Growth', color: '#33B433', main: 0,
        det: [{ name: 'Growth', noun: 'growth', color: '#33B433', base: 2.4 }, { name: 'No growth', noun: 'no growth', color: '#FFC836', base: 0.55 }],
        meas: [{ id: 'glen', label: 'Growth length', det: 0, mult: 1, unit: 'cm', noun: 'growth', color: '#33B433',
          labels: lenL, ticks: ['0', '5', '10', '15', '20', '25', '30', '40+'], mid: [2.5, 7.5, 12.5, 17.5, 22.5, 27.5, 35, 45], share: [10, 18, 24, 20, 13, 8, 5, 2] }] }
    ];
    return this._C;
  }
  // the company's ranches; x/y place each ranch's label on the region map (percent of the map image)
  ranches() {
    return [
      { name: 'Canyon Berries', crop: 0, nb: 14, ha: 86, sp: 0.9, dens: 4400, x: 19.4, y: 44, lag: 0, vars: ['Biloxi', 'Ventura'] },
      { name: 'Alto Cajabamba', crop: 0, nb: 9, ha: 52, sp: 0.9, dens: 4400, x: 79, y: 35, lag: 0, vars: ['Ventura', 'Emerald'] },
      { name: 'San Andrew', crop: 1, nb: 12, ha: 118, sp: 1.5, dens: 2200, x: 46, y: 59.4, lag: 0, vars: ['Red Globe', 'Sweet Globe'] },
      { name: 'Cascas Valley', crop: 1, nb: 8, ha: 64, sp: 1.5, dens: 2200, x: 26, y: 24, lag: 0, vars: ['Red Globe', 'Autumn Crisp'] },
      { name: 'Cerro Verde M2', crop: 2, nb: 11, ha: 210, sp: 4.5, dens: 560, x: 41.6, y: 69.1, lag: 0, vars: ['Tango', 'W. Murcott'] },
      { name: 'Cerro Verde M1', crop: 2, nb: 10, ha: 160, sp: 4.5, dens: 560, x: 44.3, y: 75.5, lag: 8, vars: ['W. Murcott'] },
      { name: 'Vivero Moche', crop: 3, nb: 6, ha: 14, sp: 0.3, dens: 26000, x: 61, y: 47, lag: 0, vars: ['Carrizo', 'Swingle'] },
      { name: 'Vivero Virú', crop: 3, nb: 5, ha: 9, sp: 0.3, dens: 26000, x: 36, y: 88, lag: 0, vars: ['Swingle', 'C-35'] }
    ];
  }
  // each block is scanned every 14 days; a ranch with a lag has had no scans in its last few days
  scanOn(r, b, d) {
    var R = this.ranches()[r];
    if (d > 0 || -d < R.lag) return false;
    var ph = Math.floor(this.h('ph', r, b) * 14);
    return ((-d - ph) % 14 + 14) % 14 === 0;
  }
  scanIn(r, b, e) { for (var d = Math.min(e, 0); d >= e - 6; d--) if (this.scanOn(r, b, d)) return d; return null; }
  lastBefore(r, e) {
    var R = this.ranches()[r];
    for (var d = Math.min(e - 7, 0); d >= e - 45; d--) for (var b = 0; b < R.nb; b++) if (this.scanOn(r, b, d)) return d;
    return null;
  }
  // variety shades of one colour: differ in lightness so stacked segments stay apart
  shade(hex, i, n) {
    var c = parseInt(hex.slice(1), 16), a = [c >> 16 & 255, c >> 8 & 255, c & 255];
    var t = n <= 1 ? 0 : -0.35 + 0.95 * i / (n - 1), to = t < 0 ? [22, 22, 22] : [255, 255, 255], k = Math.abs(t);
    return 'rgb(' + a.map(function (x, j) { return Math.round(x + (to[j] - x) * k); }).join(',') + ')';
  }
  dayDate(n) { return new Date(2026, 9, 20 + n, 12); }
  md(d) { return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getDate(); }
  wkLabel(e) {
    var a = this.dayDate(e - 6), b = this.dayDate(e);
    return a.getMonth() === b.getMonth() ? this.md(a) + ' – ' + b.getDate() : this.md(a) + ' – ' + this.md(b);
  }
  data(e) {
    this._D = this._D || {};
    if (this._D[e]) return this._D[e];
    var self = this, CR = this.crops();
    var out = this.ranches().map(function (R, r) {
      var C = CR[R.crop], rf = 0.82 + 0.36 * self.h('rf', r), blocks = [];
      for (var b = 0; b < R.nb; b++) {
        var sd = self.scanIn(r, b, e);
        if (sd == null) continue;
        var area = R.ha / R.nb * (0.8 + 0.4 * self.h('a', r, b));
        var plants = Math.round(area * R.dens * (0.92 + 0.08 * self.h('pl', r, b)));
        var seen = Math.round(plants * (0.84 + 0.15 * self.h('cov', r, b, sd)));
        var vName = R.vars[Math.floor(self.h('var', r, b) * R.vars.length)], vf = 0.85 + 0.3 * self.h('vf', vName);
        var bf = (0.85 + 0.3 * self.h('bf', r, b)) * vf;
        blocks.push({ r: r, b: b, v: vName, sd: sd, area: area, seen: seen, sp: R.sp, f: rf * bf,
          det: C.det.map(function (d, k) { return d.base * rf * bf * (0.88 + 0.24 * self.h(r, b, sd, k)) * (1 + 0.006 * sd); }) });
      }
      var last = blocks.length ? Math.max.apply(null, blocks.map(function (x) { return x.sd; })) : null;
      return { r: r, R: R, blocks: blocks, last: last, prev: blocks.length ? null : self.lastBefore(r, e) };
    });
    this._D[e] = out;
    return out;
  }

  renderVals() {
    var self = this, s = this.st(), CR0 = this.crops(), RS = this.ranches(), E = s.e, D0 = this.data(E);
    var add = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    // filters: nothing checked = everything; checking crops or varieties keeps only those.
    // Stages: blueberries have one group per variety (flowers + that variety's berry stages), grapes one group (shoots + clusters), growth one (growth / no growth).
    // the customer's own crops: everything else is hidden from the map, the cards and every filter
    var allow = self.props && self.props.allowedCrops, crOk = function (id) { return !allow || allow.indexOf(id) >= 0; };
    var cropOn = function (id) { return crOk(id) && (!s.cf || s.cf.indexOf(id) >= 0); };
    var varOn = function (v) { return !s.vf || s.vf.indexOf(v) >= 0; };
    var SF = s.sf || {}, anyStage = Object.keys(SF).length > 0;
    var VSTG = { Biloxi: [1, 0, 1, 1, 1], Ventura: [1, 1, 1, 0, 1], Emerald: [1, 0, 1, 0, 1] };
    var stageDefs = function (C0, ci) {
      var vs = []; RS.forEach(function (R) { if (R.crop === ci) R.vars.forEach(function (v) { if (vs.indexOf(v) < 0) vs.push(v); }); });
      if (C0.id === 'blueberry') return vs.map(function (v) {
        var opts = [];
        C0.det.forEach(function (d, k) { d.cls.forEach(function (c, i) { if (k === 1 && VSTG[v] && !VSTG[v][i]) return; opts.push({ id: k + '.' + i, k: k, i: i, label: c[0], meta: d.name }); }); });
        return { key: C0.id + ':' + v, v: v, label: C0.name + ' · ' + v, opts: opts };
      });
      if (C0.id === 'grapes') return [{ key: C0.id, label: C0.name, opts: [1, 2, 3, 4].map(function (k) { return { id: k + '.x', k: k, i: null, label: C0.det[k].name, meta: '' }; }) }];
      if (C0.id === 'growth') return [{ key: C0.id, label: C0.name, opts: C0.det.map(function (d, k) { return { id: k + '.x', k: k, i: null, label: d.name, meta: '' }; }) }];
      return [];
    };
    var SD = CR0.map(stageDefs);
    // factor per detection for one stage group's picks (null = this group has no picks)
    var gFactors = function (C0, g) {
      var sel = g && SF[g.key];
      if (!sel) return null;
      return C0.det.map(function (d, k) {
        var picked = g.opts.filter(function (o) { return o.k === k && sel.indexOf(o.id) >= 0; });
        if (!picked.length) return 0;
        if (picked[0].i == null) return 1;
        var avail = g.opts.filter(function (o) { return o.k === k; });
        return add(picked.map(function (o) { return d.mix[o.i]; })) / (add(avail.map(function (o) { return d.mix[o.i]; })) || 1);
      });
    };
    var CR = CR0.map(function (C0, ci0) {
      var groups = SD[ci0], picks = groups.filter(function (g) { return SF[g.key]; });
      var keep = C0.det.map(function (_, k) { return k; }), sn = [];
      if (anyStage) {
        keep = keep.filter(function (k) { return picks.some(function (g) { return gFactors(C0, g)[k] > 0; }); });
        picks.forEach(function (g) { sn.push(g.label + ': ' + g.opts.filter(function (o) { return SF[g.key].indexOf(o.id) >= 0; }).map(function (o) { return o.meta && C0.id === 'blueberry' ? o.label.toLowerCase() + ' ' + o.meta.toLowerCase() : o.label.toLowerCase(); }).join(', ')); });
      }
      var mk = keep.indexOf(C0.main);
      return Object.assign({}, C0, { det: keep.map(function (k) { return C0.det[k]; }), main: mk >= 0 ? mk : 0, keep: keep, groups: groups,
        hidden: !cropOn(C0.id) || !keep.length || !RS.some(function (R) { return R.crop === ci0 && R.vars.some(varOn); }),
        meas: C0.meas.filter(function (m) { return keep.indexOf(m.det) >= 0; }).map(function (m) { return Object.assign({}, m, { det: keep.indexOf(m.det) }); }),
        stageNote: sn.length ? 'Stage filter: ' + sn.join('; ') + '.' : '' });
    });
    var D = D0.map(function (x) {
      var C = CR[x.R.crop], C0 = CR0[x.R.crop], out = C.hidden || !x.R.vars.some(varOn);
      var bl = [];
      if (!out) x.blocks.forEach(function (bk) {
        if (!varOn(bk.v)) return;
        var f = C0.det.map(function () { return 1; });
        if (anyStage) {
          var g = C.groups.filter(function (gg) { return gg.v ? gg.v === bk.v : true; })[0], gf = gFactors(C0, g);
          if (!gf) return;
          f = gf;
        }
        bl.push(Object.assign({}, bk, { det: C.keep.map(function (k) { return bk.det[k] * f[k]; }) }));
      });
      if (anyStage && !out && !bl.length && !C.groups.some(function (g) { return SF[g.key] && x.R.vars.some(function (v) { return !g.v || g.v === v; }); })) out = true;
      return Object.assign({}, x, { out: out, blocks: bl, last: bl.length ? Math.max.apply(null, bl.map(function (bk) { return bk.sd; })) : null, prev: x.prev != null ? x.prev : (bl.length ? null : x.last) });
    });
    var set = function (o) { self.setState(o); };
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var num = function (v) { return Math.round(v).toLocaleString('en-US'); };
    var cap = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
    var U = s.unit, UW = U === 'plant' ? 'per plant' : U === 'meter' ? 'per meter' : 'in total';
    var uShort = U === 'plant' ? ' /plant' : U === 'meter' ? ' /m' : '';
    var fmt = function (v) {
      if (v == null) return '–';
      if (U === 'total') return num(v);
      var a = Math.abs(v);
      return a >= 100 ? num(v) : a >= 10 ? v.toFixed(1) : v.toFixed(2);
    };
    var compact = function (v) { return v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'M' : v >= 1e4 ? Math.round(v / 1e3) + 'K' : num(v); };
    var pct = function (from, to) { if (from == null || to == null || !from) return ''; var c = 100 * (to - from) / from; return (c >= 0 ? '+' : '−') + Math.abs(c).toFixed(1) + '%'; };
    var niceMax = function (m) { if (!(m > 0)) return 1; var p = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), f = m / p; return p * (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10); };
    var wk = this.wkLabel(E);
    // per plant / per meter / total from a block list
    var conv = function (n, list) {
      if (!list.length) return null;
      if (U === 'total') return n;
      var sn = sum(list.map(function (bk) { return bk.seen; }));
      if (U === 'plant') return n / sn;
      return n / sum(list.map(function (bk) { return bk.seen * bk.sp; }));
    };
    var cnt = function (list, k) { return sum(list.map(function (bk) { return bk.det[k] * bk.seen; })); };
    var val = function (list, ks) { return conv(sum(ks.map(function (k) { return cnt(list, k); })), list); };
    var measW = function (bk, m) { var n = m.share.length, c = (n - 1) / 2; return m.share.map(function (v, i) { return v * Math.max(0.05, 1 + 1.6 * (bk.f - 1) * (i - c) / n); }); };
    var measMass = function (list, m) {
      var mass = m.labels.map(function () { return 0; });
      list.forEach(function (bk) { var w = measW(bk, m), t = sum(w) || 1, c = bk.det[m.det] * bk.seen * m.mult; w.forEach(function (v, i) { mass[i] += c * v / t; }); });
      return mass;
    };
    var measAvg = function (list, m) { var ms = measMass(list, m), t = sum(ms); return t ? sum(ms.map(function (v, i) { return v * m.mid[i]; })) / t : null; };

    var TR = s.tr, ph = TR ? TR.ph : 0, trR = TR ? RS[TR.r] : null;
    var clearT = function () { (self._T || []).forEach(function (t) { clearTimeout(t); }); self._T = []; };
    // selecting a ranch: map zooms to it while the panel loads, then hands off to that ranch's summary
    if (!this._navRef) this._navRef = function (el) { if (el) self._nav = el; };
    var goRanch = function (r) {
      var R = RS[r], c = self.st();
      try { window.sessionStorage.setItem('app.companyToRanch', JSON.stringify({ crop: CR[R.crop].id, name: R.name, unit: c.unit, phase: c.phase, at: Date.now() })); } catch (e) {}
      if (self.props && self.props.onOpenRanch) self.props.onOpenRanch({ name: R.name, crop: CR[R.crop].id, unit: c.unit, phase: c.phase });
      setTimeout(function () { try { self.setState({ tr: null }); } catch (e) {} }, 400);
    };
    var startTr = function (r) {
      if (self.st().tr) return;
      clearT();
      var at = function (ms, fn) { self._T.push(setTimeout(fn, ms)); };
      set({ tr: { r: r, ph: 1 }, menu: null, hr: null });
      at(40, function () { set({ tr: { r: r, ph: 2 } }); });
      at(1000, function () { goRanch(r); });
    };

    // one card per detection; blueberries get one card per variety holding its flowers and berries
    var bVars = []; RS.forEach(function (R) { if (R.crop === 0) R.vars.forEach(function (v) { if (bVars.indexOf(v) < 0) bVars.push(v); }); });
    var defs = [{ ci: 1, ks: [0], name: 'Buds' }, { ci: 1, ks: [1, 2], name: 'Shoots' }, { ci: 1, ks: [3, 4], name: 'Clusters' }]
      .concat(bVars.map(function (v) { return { ci: 0, ks: [0, 1], v: v, name: 'Blueberry · ' + v }; }))
      .concat([{ ci: 2, ks: [0], name: 'Fruit' }, { ci: 2, ks: [1], name: 'Drops' }, { ci: 3, ks: [0], name: 'Growth' }, { ci: 3, ks: [1], name: 'No growth' }]);
    var vShare = function (r, v) { var R = RS[r], n = 0; for (var b = 0; b < R.nb; b++) if (R.vars[Math.floor(self.h('var', r, b) * R.vars.length)] === v) n++; return n; };
    var cards = [];
    // panel grouping (Painter menu): one card per crop, or one card per detection
    if (s.group === 'detection') defs.forEach(function (df) {
      var Cc = CR[df.ci];
      if (Cc.hidden || (df.v && !varOn(df.v))) return;
      var js = df.ks.map(function (k) { return Cc.keep.indexOf(k); }).filter(function (j) { return j >= 0; });
      if (!js.length) return;
      var det = js.map(function (j) { var d = Cc.det[j]; return d.name === 'Fallen' ? Object.assign({}, d, { name: 'Drops', noun: 'drops' }) : d; });
      var bi = det.map(function (d) { return d.name; }).indexOf('Berries');
      var C = { id: Cc.id, name: df.name, color: det[0].color, det: det, main: bi >= 0 ? bi : 0, stageNote: Cc.stageNote,
        meas: Cc.meas.filter(function (m) { return js.indexOf(m.det) >= 0; }).map(function (m) { return Object.assign({}, m, { det: js.indexOf(m.det) }); }) };
      var RR = D.filter(function (x) { return x.R.crop === df.ci && !x.out && (!df.v || x.R.vars.indexOf(df.v) >= 0); }).map(function (x) {
        var bl = x.blocks.filter(function (bk) { return !df.v || bk.v === df.v; }).map(function (bk) { return Object.assign({}, bk, { det: js.map(function (j) { return bk.det[j]; }) }); });
        var R2 = x.R;
        if (df.v) { var nv = vShare(x.r, df.v); R2 = Object.assign({}, x.R, { nb: nv, ha: x.R.ha * nv / x.R.nb }); }
        return Object.assign({}, x, { R: R2, blocks: bl, last: bl.length ? Math.max.apply(null, bl.map(function (bk) { return bk.sd; })) : null });
      });
      cards.push({ C: C, ci: df.ci, v: df.v || null, RR: RR });
    });
    else CR.forEach(function (C, ci) { if (!C.hidden) cards.push({ C: C, ci: ci, v: null, RR: D.filter(function (x) { return x.R.crop === ci && !x.out; }) }); });
    var openIdx = s.open != null && cards[s.open] ? s.open : null;
    var items = [], allL = [], allNb = 0;
    cards.forEach(function (cd, ci) {
      var C = cd.C, RR = cd.RR;
      var L = [].concat.apply([], RR.map(function (x) { return x.blocks; }));
      var nbTot = sum(RR.map(function (x) { return x.R.nb; })); allNb += nbTot;
      var rScan = RR.filter(function (x) { return x.blocks.length; });
      var haScan = sum(L.map(function (bk) { return bk.area; }));
      var open = openIdx === ci, dim = openIdx != null && !open;
      var allK = C.det.map(function (_, k) { return k; });
      var mainV = L.length ? val(L, allK) : null;
      var haTot = sum(RR.map(function (x) { return x.R.ha; }));
      // collapsed bar: each detection type's share of all detections
      var dTot = allK.map(function (k) { return cnt(L, k); }), dSum = sum(dTot) || 1;
      var mixSegs = C.det.map(function (d, k) { return { label: d.name, color: dim ? '#666666' : d.color, w: (100 * dTot[k] / dSum).toFixed(2) + '%', pct: L.length ? Math.round(100 * dTot[k] / dSum) + '%' : '–', sep: '1px solid #1C1C1C' }; });
      if (mixSegs.length) mixSegs[mixSegs.length - 1].sep = '0';
      if (!L.length) mixSegs.forEach(function (x) { x.w = '0%'; });
      var it = {
        name: C.name, open: open, expanded: open ? 'true' : 'false', headH: open ? '56px' : '50px',
        avg: mainV == null ? 'No scans' : Math.round(100 * haScan / (haTot || 1)) + '%', avgColor: mainV == null ? '#999999' : '#FFFFFF',
        unitLabel: mainV == null ? '' : 'of ha scanned',
        covText: Math.round(100 * haScan / (haTot || 1)) + '% of ha scanned', covHa: Math.round(haScan) + ' of ' + Math.round(haTot) + ' ha',
        mix: mixSegs, mixVis: open ? 'hidden' : 'visible',
        regionLabel: C.name + ' across all ranches',
        toggle: function () { set({ open: open ? null : ci, view: 'count', solo: null, vsolo: null, bh: null, tbl: false }); },
        views: [], stats: [], key: [], nBars: [], nYl: [], rows: [], tableHead: [], tableRows: [],
        isNear: false, isRows: false, isBars: false, isTable: false, bins: [], ticks: [], yLabels: [], miniOn: false, miniHead: [], miniRows: [], hasClear: false, nTipOn: false, showNote: false
      };
      it.cropHead = s.group === 'detection' && (ci === 0 || cards[ci - 1].ci !== cd.ci) ? CR[cd.ci].name : '';
      it.cropHeadTop = ci === 0 ? '0' : '8px';
      items.push(it);
      if (!open) return;

      var vlist = [['count', 'Count']].concat(C.meas.map(function (m) { var w = m.label.split(' ').pop(); return [m.id, w.charAt(0).toUpperCase() + w.slice(1)]; }));
      var view = 'count';
      vlist.forEach(function (v) { if (v[0] === s.view) view = s.view; });
      var m = view === 'count' ? null : C.meas.filter(function (x) { return x.id === view; })[0];
      it.views = vlist.map(function (v) {
        var on = v[0] === view;
        return { label: v[1], pressed: on ? 'true' : 'false', fg: on ? '#FFFFFF' : '#999999', line: on ? '#FFFFFF' : 'transparent',
          pick: function () { set({ view: v[0], solo: null, vsolo: null, bh: null }); } };
      });
      it.swapLabel = s.tbl ? 'Show as chart' : 'Show as table';
      it.swapIcon = s.tbl ? 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13' : 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19';
      it.swap = function () { set({ tbl: !self.st().tbl, bh: null }); };
      it.chartH = s.big ? '200px' : '128px'; it.tableH = s.big ? '420px' : '280px';

      var notes = [];
      if (C.stageNote) notes.push(C.stageNote);
      if (s.vf) { var cv = []; RR.forEach(function (x) { x.R.vars.forEach(function (v) { if (varOn(v) && cv.indexOf(v) < 0) cv.push(v); }); }); notes.push('Variety filter: ' + cv.join(', ') + '.'); }
      RR.forEach(function (x) { if (!x.blocks.length) notes.push(x.R.name + ' has no scans between ' + wk + (x.prev != null ? ' (last scanned ' + self.md(self.dayDate(x.prev)) + ').' : '.')); });
      if (m && m.note) notes.unshift(m.note);
      if (!L.length) {
        it.showNote = true; it.note = 'No ' + C.name.toLowerCase() + ' ranches were scanned between ' + wk + '. Pick another 7-day window.';
        it.hasStats = false; it.keyRow = false; return;
      }
      var solo = view === 'count' && s.solo != null && s.solo < C.det.length ? s.solo : null;
      var ks = C.det.map(function (_, k) { return k; }), shown = solo == null ? ks : [solo];
      var mkKey = function (label, color, k) {
        var can = k != null && C.det.length > 1, off = can && solo != null && solo !== k, only = can && solo === k;
        return { label: label, color: color, pressed: off ? 'false' : 'true', fg: only ? '#FFFFFF' : '#999999', swOp: off ? 0.25 : 1,
          cursor: can ? 'pointer' : 'default', border: can ? '0.5px solid #4D4D4D' : '0', pad: can ? '2px 8px' : '0',
          tip: can ? (only ? 'Show all again' : 'Show only ' + label) : label,
          pick: can ? function () { set({ solo: self.st().solo === k ? null : k, bh: null }); } : function () {} };
      };
      it.key = view === 'count' ? C.det.map(function (d, k) { return mkKey(d.name, d.color, k); }) : [mkKey(cap(m.noun), m.color, null)];
      it.hasClear = solo != null;
      it.clearSolo = function () { set({ solo: null, bh: null }); };
      var uName = UW, uCol = U === 'total' ? 'Total' : U === 'plant' ? 'Per plant' : 'Per meter';
      var tbl = null;

      var LONG = s.phase === 'long';
      if (LONG && U === 'total') notes.push('Total shows the summary of the whole selection. Switch to Per plant or Per meter to see distributions.');
      if (s.scope === 'summary' && LONG && U !== 'total') {
        // long term: distributions per plant or per meter (share of plants / row length), or share of measured for sizes
        var hv = s.bh, rangeLab = function (lo, hi) { var f = function (v) { return v >= 100 ? num(v) : v >= 10 ? String(Math.round(v)) : v.toFixed(1); }; return f(lo) + '–' + f(hi); };
        // count: each bar is stacked by detection type (each type's share of plants at that value); sizes: one measured type
        var isM = U === 'meter', base = isM ? 'row length' : 'plants', bLabel, stacks, cols, names, mxS, dfStats;
        if (view === 'count') {
          var KS = C.det.map(function (_, k) { return k; });
          var showK = function (k) { return solo == null || solo === k; };
          var xs = [];
          L.forEach(function (bk) { KS.forEach(function (k) { xs.push({ k: k, m: bk.det[k] / (isM ? bk.sp : 1), wt: isM ? bk.seen * bk.sp : bk.seen }); }); });
          var mxV = Math.max.apply(null, xs.filter(function (o) { return showK(o.k); }).map(function (o) { return o.m; }).concat([0.001])) * 1.7, NB = 18, bw = mxV / NB;
          var W = sum(L.map(function (bk) { return isM ? bk.seen * bk.sp : bk.seen; })) || 1;
          var bins = [];
          for (var q = 0; q < NB; q++) {
            var mid = (q + 0.5) * bw, st = KS.map(function () { return 0; });
            xs.forEach(function (o) { var sd = 0.3 * o.m, z = (mid - o.m) / sd; st[o.k] += o.wt * Math.exp(-0.5 * z * z) / (sd * 2.5066) * bw / W; });
            bins.push({ lo: q * bw, hi: (q + 1) * bw, st: st });
          }
          stacks = bins.map(function (b) { return b.st.map(function (v, k) { return showK(k) ? v : 0; }); });
          cols = C.det.map(function (d) { return d.color; }); names = C.det.map(function (d) { return d.name; });
          bLabel = function (q) { return rangeLab(bins[q].lo, bins[q].hi); };
          it.ticks = [0, 1, 2, 3, 4].map(function (k) { var v = mxV * k / 4; return { left: (k * 25) + '%', tx: k === 0 ? '0' : k === 4 ? '-100%' : '-50%', label: v >= 100 ? num(v) : v >= 10 ? String(Math.round(v)) : v.toFixed(1) }; });
          it.axis = isM ? 'Per meter' : 'Per plant';
          it.key = C.det.map(function (d, k) {
            var off = solo != null && solo !== k, only = solo === k;
            return { label: d.name, color: d.color, pressed: off ? 'false' : 'true', fg: only ? '#FFFFFF' : '#999999', swOp: off ? 0.25 : 1,
              cursor: 'pointer', border: '0.5px solid #4D4D4D', pad: '2px 8px', tip: only ? 'Show all again' : 'Show only ' + d.name,
              pick: function () { set({ solo: self.st().solo === k ? null : k, bh: null }); } };
          });
          it.hasClear = solo != null;
          dfStats = function () {
            var shown = KS.filter(showK);
            return shown.length === 1
              ? [{ k: 'Average', v: fmt(val(L, shown)) }, { k: 'Blocks scanned', v: L.length + ' of ' + nbTot }, { k: 'Area scanned', v: Math.round(haScan) + ' ha' }]
              : shown.slice(0, 3).map(function (k) { return { k: 'Average ' + C.det[k].noun, v: fmt(val(L, [k])) }; });
          };
        } else {
          var mm = measMass(L, m), TT = sum(mm) || 1;
          stacks = mm.map(function (v) { return [v / TT]; });
          cols = [m.color]; names = [cap(m.noun)];
          bLabel = function (q) { return m.labels[q]; };
          it.ticks = m.ticks.map(function (t, q) { return { left: (100 * (q + 0.5) / m.ticks.length).toFixed(2) + '%', tx: '-50%', label: t }; });
          it.axis = m.label + ' (' + m.unit + ')';
          notes.push('Size distributions are the same per plant or per meter. Switch to Total for measured counts by size.');
          dfStats = function (pk) { return [{ k: 'Average', v: (measAvg(L, m) || 0).toFixed(1) + ' ' + m.unit }, { k: 'Most common', v: m.labels[pk] }, { k: 'Measured', v: compact(TT) }]; };
        }
        var totals = stacks.map(sum);
        mxS = Math.max.apply(null, totals.concat([0.0001]));
        var pkT = 0; totals.forEach(function (v, q) { if (v > totals[pkT]) pkT = q; });
        it.bins = stacks.map(function (st, q) {
          var segs = [];
          st.forEach(function (v, k) { if (v > 0) segs.push({ h: (100 * v / mxS).toFixed(2) + '%', minH: v > 0.0005 ? '1px' : '0px', color: cols[k], sep: segs.length ? '1px solid #1C1C1C' : '0' }); });
          segs.reverse();
          return { segs: segs, op: hv == null || hv === q ? 1 : 0.3, colBg: hv === q ? 'rgba(255,255,255,0.08)' : 'transparent',
            aria: bLabel(q) + (view === 'count' ? ' ' + UW : '') + st.map(function (v, k) { return v > 0 ? ', ' + names[k] + ' ' + (100 * v).toFixed(1) + '%' : ''; }).join(''),
            enter: function () { if (self.st().bh !== q) set({ bh: q }); } };
        });
        it.yLabels = [{ t: (100 * mxS).toFixed(1) + '%', top: '0%' }, { t: (50 * mxS).toFixed(1) + '%', top: '50%' }];
        if (hv != null && stacks[hv]) {
          var hs = stacks[hv].map(function (v, k) { return { k: k, v: v }; }).filter(function (o) { return o.v > 0; }).sort(function (a, b) { return b.v - a.v; });
          it.stats = view === 'count'
            ? [{ k: 'Hovering', v: bLabel(hv) }].concat(hs.slice(0, 2).map(function (o) { return { k: names[o.k] + ' · share of ' + base, v: (100 * o.v).toFixed(1) + '%' }; }))
            : [{ k: 'Hovering', v: bLabel(hv) }, { k: 'Share measured', v: (100 * totals[hv]).toFixed(1) + '%' }, { k: 'Measured', v: compact(totals[hv] * TT) }];
        } else it.stats = dfStats(pkT);
        var tShow = names.map(function (_, k) { return stacks.some(function (st) { return st[k] > 0; }); });
        tbl = { label: it.axis, head: [{ t: view === 'count' ? cap(UW) : 'Size' }].concat(names.filter(function (_, k) { return tShow[k]; }).map(function (n) { return { t: n, align: 'right' }; })),
          rows: stacks.map(function (st, q) { return { q: q, st: st }; }).filter(function (o) { return totals[o.q] > 0.0005; }).map(function (o) {
            return [{ t: bLabel(o.q), color: '#999999' }].concat(o.st.filter(function (_, k) { return tShow[k]; }).map(function (v) { return { t: (100 * v).toFixed(1) + '%', align: 'right' }; }));
          }) };
        it.bLeave = function () { if (self.st().bh != null) set({ bh: null }); };
        it.isBars = true;
      } else if (s.scope === 'summary') {
        // whole values: one bar per detection, or per size bucket for a measurement
        var bars;
        if (view === 'count') {
          bars = C.det.map(function (d, k) { return { name: d.name, tick: d.name, v: val(L, [k]) || 0, color: d.color, off: solo != null && solo !== k, only: solo === k,
            tog: C.det.length > 1 ? function () { set({ solo: self.st().solo === k ? null : k, bh: null }); } : null }; });
          var sbV = shown.map(function (k) { return val(L, [k]); });
          it.stats = [{ k: 'Ranches scanned', v: rScan.length + ' of ' + RR.length }, { k: 'Blocks scanned', v: L.length + ' of ' + nbTot }, { k: 'Area scanned', v: Math.round(haScan) + ' ha' }];
          it.nAxis = '';
          tbl = { label: C.name + ' detections ' + uName, head: [{ t: 'Detection' }, { t: uCol, align: 'right' }, { t: 'Ranches', align: 'right' }],
            rows: C.det.map(function (d, k) { return [{ t: d.name, color: '#999999' }, { t: fmt(val(L, [k])), align: 'right' }, { t: String(rScan.length), align: 'right', color: '#999999' }]; }) };
        } else {
          var mass = measMass(L, m), tw = sum(mass), avgM = measAvg(L, m), pk = 0;
          mass.forEach(function (v, i) { if (v > mass[pk]) pk = i; });
          bars = m.labels.map(function (l, i) { return { name: l, tick: m.ticks[i], v: conv(mass[i], L) || 0, color: m.color }; });
          it.stats = [{ k: 'Average ' + m.label.toLowerCase(), v: avgM.toFixed(1) + ' ' + m.unit }, { k: 'Most common', v: m.labels[pk] }, { k: 'Measured', v: compact(tw) }];
          it.nAxis = m.label + ' (' + m.unit + ')';
          tbl = { label: it.nAxis, head: [{ t: 'Size' }, { t: uCol, align: 'right' }, { t: 'Share', align: 'right' }],
            rows: bars.map(function (b, i) { return [{ t: b.name, color: '#999999' }, { t: fmt(b.v), align: 'right' }, { t: (100 * mass[i] / (tw || 1)).toFixed(1) + '%', align: 'right' }]; }) };
        }
        var hiN = s.bh != null && bars[s.bh] ? s.bh : -1, nmx = niceMax(Math.max.apply(null, bars.map(function (b) { return b.v; }).concat([0.0001])));
        it.nBars = bars.map(function (b, i) {
          var dimB = b.off || (hiN >= 0 && hiN !== i);
          return { h: (100 * b.v / nmx).toFixed(2) + '%', color: b.color, op: dimB ? 0.3 : 1, tick: b.tick,
            bg: b.only ? 'rgba(255,255,255,0.12)' : (hiN === i ? 'rgba(255,255,255,0.08)' : 'transparent'), pressed: b.only ? 'true' : 'false',
            cursor: b.tog ? 'pointer' : 'default', aria: b.name + ': ' + fmt(b.v) + ' ' + uName,
            enter: function () { if (self.st().bh !== i) set({ bh: i }); }, pick: b.tog || function () {} };
        });
        var hb = hiN >= 0 ? bars[hiN] : null;
        it.nTipOn = !!hb; it.nTipName = hb ? hb.name : ''; it.nTipVal = hb ? fmt(hb.v) : ''; it.nTipColor = hb ? hb.color : 'transparent';
        it.nMarkTop = hb ? (100 - 100 * hb.v / nmx).toFixed(2) + '%' : '0%';
        it.nMove = function (ev) { var host = ev.currentTarget, tip = host && host.querySelector ? host.querySelector('[data-ntip]') : null; if (!tip) return; var rc = host.getBoundingClientRect(), x = ev.clientX - rc.left, y = ev.clientY - rc.top, flip = x > rc.width - 150; tip.style.left = (flip ? x - 12 : x + 12) + 'px'; tip.style.top = Math.max(0, y - 30) + 'px'; tip.style.transform = flip ? 'translateX(-100%)' : 'none'; };
        it.nYl = [1, 0.5].map(function (f) { return { top: (100 - f * 100) + '%', t: fmt(nmx * f) }; });
        it.nYlOp = hb ? 0.25 : 1;
        it.nLeave = function () { if (self.st().bh != null) set({ bh: null }); };
        it.isNear = true;
      } else {
        // ranches: one row per ranch of this crop; select a row to open that ranch
        var vals = RR.map(function (x) { return !x.blocks.length ? null : m ? measAvg(x.blocks, m) : val(x.blocks, shown); });
        var okV = vals.filter(function (v) { return v != null; });
        var rmx = Math.max.apply(null, okV.concat([0.0001])) * 1.08, avgAll;
        if (m) avgAll = measAvg(L, m);
        else avgAll = U === 'total' ? sum(okV) / (okV.length || 1) : val(L, shown);
        var vf = function (v) { return v == null ? '–' : m ? v.toFixed(1) + ' ' + m.unit : fmt(v); };
        var what = m ? 'Average ' + m.label.toLowerCase() : (solo == null ? 'All detections' : C.det[solo].name) + ' ' + uName;
        it.isRows = true;
        it.rowsCaption = what + ', by ranch';
        it.avgLeft = (100 * (avgAll || 0) / rmx).toFixed(2) + '%';
        it.avgText = (m || U !== 'total' ? 'Company average ' : 'Ranch average ') + vf(avgAll);
        it.rows = RR.map(function (x, q) {
          var v = vals[q], segs = [];
          if (v != null) {
            if (m) segs.push({ w: (100 * v / rmx).toFixed(2) + '%', fill: m.color, sep: '0' });
            else shown.forEach(function (k) { var kv = val(x.blocks, [k]); if (kv > 0) segs.push({ w: (100 * kv / rmx).toFixed(2) + '%', fill: C.det[k].color, sep: '1px solid #1C1C1C' }); });
            if (segs.length) segs[segs.length - 1].sep = '0';
          }
          var sub = v == null ? 'No scans' + (x.prev != null ? ' · last ' + self.md(self.dayDate(x.prev)) : '') : x.blocks.length + ' of ' + x.R.nb + ' blocks · ' + self.md(self.dayDate(x.last));
          return { label: x.R.name, sub: sub, segs: segs, val: vf(v), valColor: v == null ? '#999999' : '#FFFFFF',
            bg: s.hr === x.r ? 'rgba(255,255,255,0.08)' : 'transparent',
            aria: x.R.name + ': ' + (v == null ? 'no scans in this window' : vf(v)) + '. Open the ranch summary',
            enter: function () { if (self.st().hr !== x.r) set({ hr: x.r }); }, open: function () { startTr(x.r); } };
        });
        var hiQ = -1, loQ = -1;
        vals.forEach(function (v, q) { if (v == null) return; if (hiQ < 0 || v > vals[hiQ]) hiQ = q; if (loQ < 0 || v < vals[loQ]) loQ = q; });
        it.stats = [{ k: m || U !== 'total' ? 'Company average' : 'Ranch average', v: vf(avgAll) },
          { k: 'Highest · ' + RR[hiQ].R.name, v: vf(vals[hiQ]) }, { k: 'Lowest · ' + RR[loQ].R.name, v: vf(vals[loQ]) }];
        tbl = { label: it.rowsCaption, head: [{ t: 'Ranch' }, { t: 'Blocks', align: 'right' }, { t: 'Last scan', align: 'right' }, { t: m ? 'Average' : uCol, align: 'right' }, { t: 'Vs company', align: 'right' }],
          rows: RR.map(function (x, q) { return [{ t: x.R.name }, { t: x.blocks.length + '/' + x.R.nb, align: 'right', color: '#999999' }, { t: x.last != null ? self.md(self.dayDate(x.last)) : '–', align: 'right', color: '#999999' }, { t: vf(vals[q]), align: 'right' }, { t: vals[q] == null ? '–' : (pct(avgAll, vals[q]) || '0.0%'), align: 'right', color: '#999999' }]; }) };
      }

      // small table under every chart: each ranch with its average (or sum, for Total) per detection
      var mCols = m ? [{ t: 'Avg ' + m.label.toLowerCase() }, { t: 'Measured' }] : C.det.map(function (d) { return { t: d.name, color: d.color }; });
      var mCell = function (bl) {
        if (!bl.length) return mCols.map(function () { return '–'; });
        if (m) { var ms = sum(measMass(bl, m)); return [measAvg(bl, m).toFixed(1) + ' ' + m.unit, compact(ms)]; }
        return C.det.map(function (_, k) { return fmt(val(bl, [k])); });
      };
      it.miniCaption = m ? m.label + ' by ranch' : (U === 'total' ? 'Sum per detection, by ranch' : 'Average ' + UW + ' per detection, by ranch');
      it.miniCols = 'minmax(0, 1.5fr) repeat(' + mCols.length + ', minmax(0, 1fr))';
      it.miniHead = [{ t: 'Ranch', justify: 'flex-start', swDisp: 'none', color: 'transparent' }].concat(mCols.map(function (c) { return { t: c.t, justify: 'flex-end', swDisp: c.color ? 'block' : 'none', color: c.color || 'transparent' }; }));
      it.miniRows = RR.map(function (x) {
        var sc = x.blocks.length > 0;
        return { bg: s.hr === x.r ? 'rgba(255,255,255,0.06)' : 'transparent', enter: function () { if (self.st().hr !== x.r) set({ hr: x.r }); },
          cells: [{ t: x.R.name + (sc ? '' : ' · no scans'), align: 'left', color: sc ? '#FFFFFF' : '#999999', weight: 400 }].concat(mCell(x.blocks).map(function (t) { return { t: t, align: 'right', color: sc ? '#FFFFFF' : '#999999', weight: 400 }; })) };
      });
      it.miniRows.push({ bg: 'rgba(255,255,255,0.03)', enter: function () {},
        cells: [{ t: m || U !== 'total' ? 'All ranches' : 'All ranches (sum)', align: 'left', color: '#FFFFFF', weight: 500 }].concat(mCell(L).map(function (t) { return { t: t, align: 'right', color: '#FFFFFF', weight: 500 }; })) });
      it.miniOn = true;
      if (s.tbl && tbl) {
        it.miniOn = false;
        it.isNear = false; it.isRows = false; it.isBars = false; it.isTable = true;
        it.tableLabel = tbl.label;
        it.tableCols = 'minmax(0, 1.4fr) repeat(' + (tbl.head.length - 1) + ', minmax(0, 1fr))';
        it.tableHead = tbl.head.map(function (h) { return { t: h.t, align: h.align || 'left' }; });
        it.tableRows = tbl.rows.map(function (r) { return { cells: r.map(function (c) { return { t: c.t, align: c.align || 'left', color: c.color || '#FFFFFF' }; }) }; });
      }
      it.hasStats = it.stats.length > 0;
      it.keyRow = !it.isTable && it.key.length > 0;
      it.showNote = notes.length > 0; it.note = notes.join(' ');
    });

    // map labels: every ranch; while a card is open its ranches show that card's value and the rest step back
    var ocd = openIdx != null ? cards[openIdx] : null, oc = ocd ? ocd.C : null;
    var om = oc && s.view !== 'count' ? oc.meas.filter(function (x) { return x.id === s.view; })[0] : null;
    var oSolo = oc && !om && s.solo != null && s.solo < oc.det.length ? s.solo : null;
    var marks = D.map(function (x) {
      var R = x.R, C = CR[R.crop], scanned = x.blocks.length > 0, on = s.hr === x.r && !x.out;
      var inCrop = openIdx == null || (R.crop === ocd.ci && (!ocd.v || R.vars.indexOf(ocd.v) >= 0));
      var ocx = ocd ? ocd.RR.filter(function (y) { return y.r === x.r; })[0] : null, ob = ocx ? ocx.blocks : [];
      var o = { name: R.name, x: R.x + '%', y: R.y + '%', scanned: scanned, hasVal: false, val: '', valU: '',
        z: on ? 6 : 2, lift: on ? '-4px' : '0px', op: TR ? 0 : (inCrop ? 1 : 0.4), pe: TR ? 'none' : 'auto',
        border: on ? '#999999' : 'rgba(255,255,255,0.14)', pad: on ? '7px 12px' : '6px 12px',
        showMeta: on, fg: scanned ? '#FFFFFF' : '#999999', miniOn: false, mbins: [], mleg: [], miniCap: '', miniMax: '',
        meta: scanned ? C.name + ' · ' + x.blocks.length + ' of ' + R.nb + ' blocks · ' + self.md(self.dayDate(x.last)) : 'No scans ' + wk + (x.prev != null ? ' · last ' + self.md(self.dayDate(x.prev)) : ''),
        enter: function () { if (self.st().hr !== x.r) set({ hr: x.r }); },
        leave: function () { if (self.st().hr === x.r) set({ hr: null }); },
        pick: function () { startTr(x.r); } };
      if (oc && inCrop && ob.length) {
        o.hasVal = true;
        if (om) { o.val = measAvg(ob, om).toFixed(1); o.valU = ' ' + om.unit; }
        else { var v = val(ob, [oSolo == null ? oc.main : oSolo]); o.val = U === 'total' ? compact(v) : fmt(v); o.valU = uShort; }
      }
      // long term: hovering a scanned ranch shows a small distribution of its detections, stacked by type
      if (on && scanned && s.phase === 'long' && !TR) {
        var isMm = U === 'meter', NBm = 14;
        var pts = [];
        x.blocks.forEach(function (bk) { C.det.forEach(function (d, k) { pts.push({ k: k, m: bk.det[k] / (isMm ? bk.sp : 1), wt: isMm ? bk.seen * bk.sp : bk.seen }); }); });
        var mxm = Math.max.apply(null, pts.map(function (q) { return q.m; }).concat([0.001])) * 1.5, bwm = mxm / NBm, Wm = sum(x.blocks.map(function (bk) { return isMm ? bk.seen * bk.sp : bk.seen; })) || 1;
        var mst = [];
        for (var q = 0; q < NBm; q++) { var md = (q + 0.5) * bwm, st = C.det.map(function () { return 0; }); pts.forEach(function (pt) { var sd = 0.3 * pt.m, z = (md - pt.m) / sd; st[pt.k] += pt.wt * Math.exp(-0.5 * z * z) / (sd * 2.5066) * bwm / Wm; }); mst.push(st); }
        var mtop = Math.max.apply(null, mst.map(sum).concat([0.0001]));
        o.mbins = mst.map(function (st) { var segs = []; st.forEach(function (v, k) { if (v > 0.0005) segs.push({ h: (100 * v / mtop).toFixed(2) + '%', color: C.det[k].color, sep: segs.length ? '1px solid #161616' : '0' }); }); segs.reverse(); return { segs: segs }; });
        var f2 = function (v) { return v >= 100 ? num(v) : v >= 10 ? v.toFixed(1) : v.toFixed(2); };
        var bl = x.blocks, sn = sum(bl.map(function (bk) { return isMm ? bk.seen * bk.sp : bk.seen; }));
        o.mleg = C.det.map(function (d, k) { return { label: d.name, color: d.color, v: f2(cnt(bl, k) / sn) }; });
        o.miniCap = 'Detections ' + (isMm ? 'per meter' : 'per plant');
        o.miniMax = f2(mxm);
        o.miniOn = true;
      }
      if (x.out) { o.op = 0; o.pe = 'none'; }
      o.aria = R.name + ', ' + C.name + ': ' + (scanned ? x.blocks.length + ' of ' + R.nb + ' blocks scanned, last ' + self.md(self.dayDate(x.last)) : 'no scans between ' + wk) + (o.hasVal ? ', ' + o.val + o.valU : '') + '. Open the ranch summary';
      return o;
    });
    var mapNoun = !oc ? 'ranch' : om ? 'average ' + om.label.toLowerCase() : oc.det[oSolo == null ? oc.main : oSolo].noun + ' ' + UW;

    // calendar: pick a start day; the window covers 7 days (clamped to today)
    var TD = this.today(), endD = this.dayDate(E);
    var mBase = new Date(endD.getFullYear(), endD.getMonth() + s.cm, 1, 12);
    var lead = (mBase.getDay() + 6) % 7, dimN = new Date(mBase.getFullYear(), mBase.getMonth() + 1, 0, 12).getDate();
    var winFor = function (start) { return Math.min(start + 6, TD); };
    var preview = s.ch != null, bE = preview ? winFor(s.ch) : E, bS = bE - 6;
    var cntIn = function (e2) { return self.data(e2).filter(function (x) { return x.blocks.length; }).length; };
    var day0 = this.dayDate(0).getTime();
    var calDays = [];
    for (var i = 0; i < lead; i++) calDays.push({ isDay: false, isFuture: false, band: 'transparent', bandR: '0', n: '' });
    for (var dd = 1; dd <= dimN; dd++) (function (dd) {
      var dt = new Date(mBase.getFullYear(), mBase.getMonth(), dd, 12), n = Math.round((dt.getTime() - day0) / 864e5), col = (lead + dd - 1) % 7;
      if (n > TD) { calDays.push({ isDay: false, isFuture: true, band: 'transparent', bandR: '0', n: String(dd) }); return; }
      var inB = n >= bS && n <= bE, isS = n === bS, isE = n === bE, endP = (isS || isE) && !preview;
      var Lr = inB && (isS || col === 0 || dd === 1), Rr = inB && (isE || col === 6 || dd === dimN);
      var anyScan = false;
      for (var r = 0; r < RS.length && !anyScan; r++) for (var b = 0; b < RS[r].nb; b++) if (self.scanOn(r, b, n)) { anyScan = true; break; }
      calDays.push({ isDay: true, isFuture: false, n: String(dd),
        band: inB ? (preview ? 'rgba(255,255,255,0.08)' : 'rgba(130,187,65,0.18)') : 'transparent',
        bandR: (Lr ? 8 : 0) + 'px ' + (Rr ? 8 : 0) + 'px ' + (Rr ? 8 : 0) + 'px ' + (Lr ? 8 : 0) + 'px',
        bg: endP ? '#82BB41' : (preview && (isS || isE) ? '#404040' : 'transparent'), fg: endP ? '#161616' : '#FFFFFF', weight: endP ? 600 : 400,
        dot: anyScan ? (endP ? '#161616' : '#999999') : 'transparent',
        pressed: inB && !preview ? 'true' : 'false',
        aria: self.md(dt) + (anyScan ? ', has scans' : '') + '. Select to show ' + self.wkLabel(winFor(n)),
        enter: function () { if (self.st().ch !== n) set({ ch: n }); },
        pick: function () { set({ e: winFor(n), ch: null, cm: 0, bh: null }); } });
    })(dd);
    var calMonth = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][mBase.getMonth()] + ' ' + mBase.getFullYear();

    var tog = function (mn) { return function () { set({ menu: self.st().menu === mn ? null : mn, cm: 0, ch: null }); }; };
    var opt = function (label, meta, on, pick) { return { label: label, meta: meta, pressed: on ? 'true' : 'false', bg: on ? '#333333' : 'transparent', weight: on ? 500 : 400, pick: pick }; };
    var ranchGroups = CR.map(function (C, ci) {
      var RR = D.filter(function (x) { return x.R.crop === ci && !x.out; });
      return { label: C.name, meta: RR.filter(function (x) { return x.blocks.length; }).length + ' of ' + RR.length + ' scanned',
        opts: RR.map(function (x) {
          var sc = x.blocks.length > 0;
          return { label: x.R.name, meta: sc ? 'Scanned ' + self.md(self.dayDate(x.last)) : 'No scans this week', dot: sc ? '#82BB41' : 'transparent', dotBorder: sc ? '0' : '1px solid #666666',
            pick: function () { startTr(x.r); } };
        }) };
    }).filter(function (g) { return g.opts.length; });

    // filter bar: nothing checked by default; checking items keeps only those
    var chk = function (on) { return { pressed: on ? 'true' : 'false', boxBorder: on ? '#82BB41' : '#666666', boxBg: on ? '#82BB41' : 'transparent', checkVis: on ? 'visible' : 'hidden' }; };
    var togList = function (cur, v, on) { var l = (cur || []).slice(); l = on ? l.filter(function (x) { return x !== v; }) : l.concat([v]); return l.length ? l : null; };
    var cropOpts = CR0.map(function (C0, ci) {
      if (!crOk(C0.id)) return null;
      var on = !!s.cf && s.cf.indexOf(C0.id) >= 0;
      return Object.assign(chk(on), { label: C0.name, meta: RS.filter(function (R) { return R.crop === ci; }).length + ' ranches',
        pick: function () { set({ cf: togList(self.st().cf, C0.id, on), solo: null, bh: null }); } });
    }).filter(Boolean);
    var varGroups = CR0.map(function (C0, ci) { return { C0: C0, ci: ci }; }).filter(function (o) { return cropOn(o.C0.id); }).map(function (o, gi) {
      var vs = []; RS.forEach(function (R) { if (R.crop === o.ci) R.vars.forEach(function (v) { if (vs.indexOf(v) < 0) vs.push(v); }); });
      var nOn = s.vf ? vs.filter(function (v) { return s.vf.indexOf(v) >= 0; }).length : 0;
      return { label: o.C0.name, meta: nOn ? nOn + ' of ' + vs.length : '', sep: gi ? '1px solid #333333' : '0',
        opts: vs.map(function (v) {
          var on = !!s.vf && s.vf.indexOf(v) >= 0;
          return Object.assign(chk(on), { label: v, meta: RS.filter(function (R) { return R.vars.indexOf(v) >= 0; }).length + ' ranches',
            pick: function () { set({ vf: togList(self.st().vf, v, on), solo: null, bh: null }); } });
        }) };
    });
    var nStage = 0, stageGroups = [];
    CR0.forEach(function (C0, ci) {
      if (!cropOn(C0.id) || !RS.some(function (R) { return R.crop === ci && R.vars.some(varOn); })) return;
      SD[ci].forEach(function (g) {
        if (g.v && !varOn(g.v)) return;
        var sel = SF[g.key] || [];
        nStage += sel.length;
        stageGroups.push({ label: g.label, meta: sel.length ? sel.length + ' of ' + g.opts.length : '', sep: stageGroups.length ? '1px solid #333333' : '0',
          opts: g.opts.map(function (o) {
            var on = sel.indexOf(o.id) >= 0;
            return Object.assign(chk(on), { label: o.label, meta: o.meta, pick: function () {
              var cur = Object.assign({}, self.st().sf || {}), list = (cur[g.key] || []).slice();
              list = on ? list.filter(function (q) { return q !== o.id; }) : list.concat([o.id]);
              if (list.length) cur[g.key] = list; else delete cur[g.key];
              set({ sf: Object.keys(cur).length ? cur : null, solo: null, bh: null });
            } });
          }) });
      });
    });

    var unitOpts = [['plant', 'Per plant', 'Average per plant'], ['meter', 'Per meter', 'Average per meter of row'], ['total', 'Total', 'All detections']].map(function (u) { return opt(u[1], u[2], s.unit === u[0], function () { set({ unit: u[0], menu: null, bh: null }); }); });
    var scopes = [['summary', 'Summary'], ['ranches', 'Ranches']].map(function (o) { var on = s.scope === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', cls: on ? 'ui-default' : 'ui-seg', fg: on ? '#FFFFFF' : '#999999', pick: function () { set({ scope: o[0], bh: null, hr: null }); } }; });
    var PWc = s.big ? 'min(760px, calc(100% - 32px))' : 'min(500px, calc(100% - 32px))';
    var rScanAll = D.filter(function (x) { return !x.out && x.blocks.length; }).length, rIn = D.filter(function (x) { return !x.out; });
    var anyFilter = !!(s.cf || s.vf || s.sf);
    var footL = [].concat.apply([], rIn.map(function (x) { return x.blocks; }));
    var trM = TR ? marks[TR.r] : null;
    return {
      navExpanded: false, navUploads: 3, navGo: function () {},
      ranchName: trR ? trR.name : 'All ranches',
      toggleRanch: tog('ranch'), toggleDate: tog('date'), toggleUnit: tog('unit'),
      ranchExpanded: s.menu === 'ranch' ? 'true' : 'false', dateExpanded: s.menu === 'date' ? 'true' : 'false', unitExpanded: s.menu === 'unit' ? 'true' : 'false',
      mRanch: s.menu === 'ranch', mDate: s.menu === 'date', mUnit: s.menu === 'unit',
      ranchGroups: ranchGroups, unitOpts: unitOpts, scopes: scopes,
      menuOpen: !!s.menu, closeMenu: function () { set({ menu: null, ch: null }); },
      weekLabel: wk, weekButton: E === TD ? 'Last 7 days' : wk,
      calMonth: calMonth, calDays: calDays, calDow: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(function (t) { return { t: t }; }),
      calPrev: function () { set({ cm: self.st().cm - 1, ch: null }); }, calNext: function () { set({ cm: self.st().cm + 1, ch: null }); },
      calLeave: function () { if (self.st().ch != null) set({ ch: null }); },
      calLast7: function () { set({ e: TD, ch: null, cm: 0, bh: null }); },
      calRange: this.wkLabel(bE) + (preview ? '' : ' · 7 days'),
      calCaption: cntIn(bE) + ' of ' + RS.length + ' ranches scanned' + (preview ? '. Select to show this window.' : '. Select a start day to move the 7-day window. Dots mark days with scans.'),
      unitButton: U === 'plant' ? 'Per plant' : U === 'meter' ? 'Per meter' : 'Total',
      navRef: this._navRef,
      fitZ: s.big ? 0.8 : 1, mapZ: TR && ph >= 2 ? 2.6 : 1, zox: trR ? trR.x + '%' : '50%', zoy: trR ? trR.y + '%' : '50%',
      mapAria: 'Region map of all ranches' + (oc ? ', labels show ' + mapNoun : ''),
      marks: marks, leaveMap: function () { if (self.st().hr != null) set({ hr: null }); },
      leaveRows: function () { if (self.st().hr != null) set({ hr: null }); },
      loadOn: !!TR && ph >= 2, bodyDisp: TR && ph >= 2 ? 'none' : 'flex',
      trTitle: trR ? trR.name + ' · ' + CR[trR.crop].name : '',
      skCards: [{ w1: '60%', w2: '40%', w3: '82%' }, { w1: '48%', w2: '34%', w3: '64%' }, { w1: '56%', w2: '38%', w3: '74%' }],
      trDone: !!TR && ph === 4, trDoneLabel: trR ? trR.name + ' is ready' : '',
      trBack: function () { clearT(); set({ tr: null }); },
      togglePanelMenu: tog('pmenu'), mPanelMenu: s.menu === 'pmenu', panelMenuExpanded: s.menu === 'pmenu' ? 'true' : 'false',
      panelMenuBg: s.menu === 'pmenu' ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent',
      phaseNote: s.phase === 'long' ? 'Long term: per plant and per meter show distributions. Total shows the summary of the whole selection.' : 'Near term: whole values per detection. Distributions arrive later.',
      groupOpts: [['crop', 'Crop'], ['detection', 'Detection']].map(function (o) {
        var on = s.group === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400,
          pick: function () { set({ group: o[0], open: null, view: 'count', solo: null, bh: null, tbl: false }); } };
      }),
      phaseOpts: [['near', 'Near term'], ['long', 'Long term']].map(function (o) {
        var on = s.phase === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400,
          pick: function () { set({ phase: o[0], view: 'count', solo: null, vsolo: null, bh: null, tbl: false }); } };
      }),
      toggleMin: function () { set({ min: !self.st().min, menu: null }); }, minLabel: s.min ? 'Expand overview' : 'Collapse overview', bodyExpanded: s.min ? 'false' : 'true',
      toggleBig: function () { set({ big: !self.st().big }); }, bigPressed: s.big ? 'true' : 'false', bigLabel: s.big ? 'Narrow the panel' : 'Widen the panel',
      showBody: !s.min, showMinLine: s.min, minLine: rScanAll + ' of ' + rIn.length + ' ranches · ' + wk, headPadB: s.min ? '20px' : '16px',
      panelW: s.min ? 'auto' : PWc,
      isEmpty: !footL.length, emptyText: anyFilter ? 'Nothing matches these filters between ' + wk + '. Clear a filter or pick another 7-day window.' : 'No ranches were scanned between ' + wk + '. Pick another 7-day window.',
      items: items,
      footPlants: compact(sum(footL.map(function (bk) { return bk.seen; }))) + ' plants seen',
      footArea: Math.round(sum(footL.map(function (bk) { return bk.area; }))) + ' of ' + sum(rIn.map(function (x) { return x.R.ha; })) + ' ha scanned',
      footBlocksN: footL.length, footBlocksTot: sum(rIn.map(function (x) { return x.R.nb; })),
      footPlantsN: Math.round(sum(footL.map(function (bk) { return bk.seen; }))),
      footRanches: rScanAll + ' of ' + rIn.length,
      filterLeft: s.min ? 'auto' : 'calc(' + PWc + ' + 32px)', filterRight: s.min ? '16px' : 'auto',
      toggleCrop: tog('crop'), mCrop: s.menu === 'crop', cropExpanded: s.menu === 'crop' ? 'true' : 'false', cropOpts: cropOpts,
      cropValue: !s.cf ? 'All' : s.cf.length === 1 ? CR0.filter(function (C) { return C.id === s.cf[0]; })[0].name : s.cf.length + ' selected', cropBorder: s.cf ? '#999999' : '#4D4D4D',
      cropCanReset: !!s.cf, cropReset: function () { set({ cf: null, solo: null }); },
      toggleVar: tog('var'), mVar: s.menu === 'var', varExpanded: s.menu === 'var' ? 'true' : 'false', varGroups: varGroups,
      varValue: !s.vf ? 'All' : s.vf.length === 1 ? s.vf[0] : s.vf.length + ' selected', varBorder: s.vf ? '#999999' : '#4D4D4D',
      varCanReset: !!s.vf, varReset: function () { set({ vf: null, solo: null }); },
      hasStage: stageGroups.length > 0, toggleStage: tog('stage'), mStage: s.menu === 'stage', stageExpanded: s.menu === 'stage' ? 'true' : 'false', stageGroups: stageGroups,
      stageValue: nStage ? nStage + ' selected' : 'All', stageBorder: nStage ? '#999999' : '#4D4D4D',
      stageCanReset: nStage > 0, stageReset: function () { set({ sf: null, solo: null }); }
    };
  }
}

export default function CompanyOverview({ onOpenRanch, initialState, allowedCrops }: { allowedCrops?: string[]; onOpenRanch?: (r: { name: string; crop: string; unit: string; phase: string }) => void; initialState?: any }) {
  const logic = useMemo(() => new Component(), []);
  const [state, setStateRaw] = useState<any>({ group: 'detection', ...initialState });
  logic.props = { onOpenRanch, allowedCrops };
  logic.state = state;
  logic.setState = (o: any) => { logic.state = { ...logic.state, ...o }; setStateRaw(logic.state); };
  const v = logic.renderVals();
  return (
    <>
      <style>{CSS}</style>
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100vh", minHeight: "640px", overflow: "hidden", background: "#161616", color: "#FFFFFF", fontFamily: "Inter, Helvetica, Arial, sans-serif", fontSize: "14px", lineHeight: "1.25rem", WebkitFontSmoothing: "antialiased" }}>
        <AppNavigation />
        <div style={{ position: "relative", flex: "1 1 auto", minWidth: "0", margin: "8px 8px 8px 0", borderRadius: "16px", overflow: "hidden", background: "#05060A" }}>
          {v.menuOpen ? (
            <>
              <button type="button" onClick={v.closeMenu} aria-label="Close menu" style={{ position: "absolute", inset: "0", zIndex: "3", width: "100%", height: "100%", padding: "0", border: "0", background: "transparent", cursor: "default" }} />
            </>
          ) : null}
          <div style={{ position: "absolute", top: "0", bottom: "0", right: "0", height: "100%", aspectRatio: "1384 / 1433", transformOrigin: "100% 50%", transform: `scale(${v.fitZ})`, transition: "transform 0.45s cubic-bezier(0.2, 0, 0, 1)" }}>
            <div role="group" aria-label={v.mapAria} onMouseLeave={v.leaveMap} style={{ position: "absolute", inset: "0", transformOrigin: `${v.zox} ${v.zoy}`, transform: `scale(${v.mapZ})`, transition: "transform 0.8s cubic-bezier(0.65, 0, 0.35, 1)" }}>
              <div className="region-map" aria-hidden="true" style={{ position: "absolute", inset: "0" }} />
              {(v.marks || []).map((m, m_i) => (
                <React.Fragment key={m_i}>
                  <div style={{ position: "absolute", left: m.x, top: m.y, zIndex: m.z, transform: `translate(-50%, -50%) translateY(${m.lift})`, opacity: m.op, transition: "opacity 0.3s ease, transform 0.15s ease" }}>
                    <button type="button" onClick={m.pick} onMouseEnter={m.enter} onMouseLeave={m.leave} onFocus={m.enter} onBlur={m.leave} aria-label={m.aria} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px", padding: m.pad, border: `0.5px solid ${m.border}`, borderRadius: "8px", background: "rgba(22,22,22,0.88)", boxShadow: "0 6px 16px rgba(0,0,0,0.45)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", color: m.fg, textAlign: "left", whiteSpace: "nowrap", cursor: "pointer", pointerEvents: m.pe }}>
                      {m.scanned ? (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", top: "-4px", right: "-4px", width: "10px", height: "10px", boxSizing: "border-box", borderRadius: "5px", border: "2px solid #161616", background: "#82BB41" }} />
                        </>
                      ) : null}
                      <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}>
                        <span>
                          {m.name}
                        </span>
                        {m.hasVal ? (
                          <>
                            <span style={{ fontWeight: "600", color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
                              {m.val}
                              <span style={{ fontWeight: "400", color: "#999999" }}>
                                {m.valU}
                              </span>
                            </span>
                          </>
                        ) : null}
                      </span>
                      {m.showMeta ? (
                        <>
                          <span style={{ fontSize: "12px", lineHeight: "16px", color: "#BFBFBF", fontVariantNumeric: "tabular-nums" }}>
                            {m.meta}
                          </span>
                        </>
                      ) : null}
                      {m.miniOn ? (
                        <>
                          <span style={{ display: "flex", flexDirection: "column", gap: "4px", width: "220px", padding: "8px 0 2px" }}>
                            <span style={{ fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                              {m.miniCap}
                            </span>
                            <span aria-hidden="true" style={{ display: "flex", alignItems: "stretch", gap: "1px", height: "48px", borderBottom: "1px solid #404040" }}>
                              {(m.mbins || []).map((mb, mb_i) => (
                                <React.Fragment key={mb_i}>
                                  <span style={{ flex: "1 1 0", minWidth: "0", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                                    {(mb.segs || []).map((sg, sg_i) => (
                                      <React.Fragment key={sg_i}>
                                        <span style={{ display: "block", flex: "none", boxSizing: "border-box", height: sg.h, background: sg.color, borderTop: sg.sep }} />
                                      </React.Fragment>
                                    ))}
                                  </span>
                                </React.Fragment>
                              ))}
                            </span>
                            <span aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", lineHeight: "16px", color: "#999999", fontVariantNumeric: "tabular-nums" }}>
                              <span>
                                {"0"}
                              </span>
                              <span>
                                {m.miniMax}
                              </span>
                            </span>
                            <span style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "12px", lineHeight: "16px", color: "#BFBFBF", fontVariantNumeric: "tabular-nums" }}>
                              {(m.mleg || []).map((lg, lg_i) => (
                                <React.Fragment key={lg_i}>
                                  <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                    <span aria-hidden="true" style={{ width: "8px", height: "8px", flex: "none", borderRadius: "2px", background: lg.color }} />
                                    {lg.label}
                                    <span style={{ color: "#FFFFFF" }}>
                                      {lg.v}
                                    </span>
                                  </span>
                                </React.Fragment>
                              ))}
                            </span>
                          </span>
                        </>
                      ) : null}
                    </button>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Map legend" style={{ position: "absolute", bottom: "24px", right: "24px", display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px", border: "0.5px solid #4D4D4D", borderRadius: "10px", background: "rgba(28,28,28,0.9)", fontSize: "12px", lineHeight: "16px", color: "#FFFFFF" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "4px", background: "#82BB41" }} />
              <span>
                {"Scanned "}{v.weekLabel}
              </span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "#BFBFBF" }}>
              <span aria-hidden="true" style={{ width: "8px", height: "8px", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #666666" }} />
              <span>
                {"No scans in this window"}
              </span>
            </span>
          </div>
          <div role="group" aria-label="Filters" style={{ position: "absolute", top: "16px", zIndex: "6", left: v.filterLeft, right: v.filterRight, display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <span style={{ position: "relative", display: "inline-flex" }}>
              <button type="button" onClick={v.toggleCrop} aria-expanded={v.cropExpanded} aria-haspopup="true" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 14px", border: `0.5px solid ${v.cropBorder}`, borderRadius: "10px", background: "#1C1C1C", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", whiteSpace: "nowrap", cursor: "pointer" }}>
                <span>
                  {"Crop"}
                </span>
                <span style={{ color: "#999999", fontWeight: "400" }}>
                  {v.cropValue}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 9L12 17L20 9" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
              {v.mCrop ? (
                <>
                  <div role="group" aria-label="Crop" className="ui-scroll" style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", zIndex: "20", minWidth: "260px", maxHeight: "520px", overflowY: "auto", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px", padding: "4px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                    <div style={{ padding: "8px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                      {"Crops in this company"}
                    </div>
                    {(v.cropOpts || []).map((o, o_i) => (
                      <React.Fragment key={o_i}>
                        <button type="button" onClick={o.pick} role="menuitemcheckbox" aria-checked={o.pressed} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "36px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#FFFFFF", fontSize: "14px", textAlign: "left", whiteSpace: "nowrap", cursor: "pointer" }}>
                          <span style={{ width: "16px", height: "16px", flex: "none", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${o.boxBorder}`, borderRadius: "4px", background: o.boxBg }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ visibility: o.checkVis }}>
                              <path d="M5 12.5L10 17.5L19 7" />
                            </svg>
                          </span>
                          <span style={{ flex: "1 1 auto" }}>
                            {o.label}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                    {v.cropCanReset ? (
                      <>
                        <button type="button" onClick={v.cropReset} style={{ minHeight: "32px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#999999", fontSize: "14px", textAlign: "left", cursor: "pointer" }}>
                          {"Clear crops"}
                        </button>
                      </>
                    ) : null}
                  </div>
                </>
              ) : null}
            </span>
            <span style={{ position: "relative", display: "inline-flex" }}>
              <button type="button" onClick={v.toggleVar} aria-expanded={v.varExpanded} aria-haspopup="true" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 14px", border: `0.5px solid ${v.varBorder}`, borderRadius: "10px", background: "#1C1C1C", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", whiteSpace: "nowrap", cursor: "pointer" }}>
                <span>
                  {"Variety"}
                </span>
                <span style={{ color: "#999999", fontWeight: "400" }}>
                  {v.varValue}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M4 9L12 17L20 9" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
              {v.mVar ? (
                <>
                  <div role="group" aria-label="Variety" className="ui-scroll" style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", zIndex: "20", minWidth: "260px", maxHeight: "520px", overflowY: "auto", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px", padding: "4px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                    {(v.varGroups || []).map((g, g_i) => (
                      <React.Fragment key={g_i}>
                        <div role="group" aria-label={g.label} style={{ display: "flex", flexDirection: "column", gap: "2px", paddingBottom: "4px" }}>
                          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", padding: "8px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                            <span>
                              {g.label}
                            </span>
                            <span>
                              {g.meta}
                            </span>
                          </div>
                          {(g.opts || []).map((o, o_i) => (
                            <React.Fragment key={o_i}>
                              <button type="button" onClick={o.pick} role="menuitemcheckbox" aria-checked={o.pressed} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "36px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#FFFFFF", fontSize: "14px", textAlign: "left", whiteSpace: "nowrap", cursor: "pointer" }}>
                                <span style={{ width: "16px", height: "16px", flex: "none", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${o.boxBorder}`, borderRadius: "4px", background: o.boxBg }}>
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ visibility: o.checkVis }}>
                                    <path d="M5 12.5L10 17.5L19 7" />
                                  </svg>
                                </span>
                                <span style={{ flex: "1 1 auto" }}>
                                  {o.label}
                                </span>
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                      </React.Fragment>
                    ))}
                    {v.varCanReset ? (
                      <>
                        <button type="button" onClick={v.varReset} style={{ minHeight: "32px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#999999", fontSize: "14px", textAlign: "left", cursor: "pointer" }}>
                          {"Clear varieties"}
                        </button>
                      </>
                    ) : null}
                  </div>
                </>
              ) : null}
            </span>
            {v.hasStage ? (
              <>
                <span style={{ position: "relative", display: "inline-flex" }}>
                  <button type="button" onClick={v.toggleStage} aria-expanded={v.stageExpanded} aria-haspopup="true" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 14px", border: `0.5px solid ${v.stageBorder}`, borderRadius: "10px", background: "#1C1C1C", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", whiteSpace: "nowrap", cursor: "pointer" }}>
                    <span>
                      {"Stage"}
                    </span>
                    <span style={{ color: "#999999", fontWeight: "400" }}>
                      {v.stageValue}
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                      <path d="M4 9L12 17L20 9" fill="none" stroke="currentColor" strokeWidth="1" />
                    </svg>
                  </button>
                  {v.mStage ? (
                    <>
                      <div role="group" aria-label="Stage" className="ui-scroll" style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", zIndex: "20", minWidth: "260px", maxHeight: "520px", overflowY: "auto", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px", padding: "4px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                        {(v.stageGroups || []).map((g, g_i) => (
                          <React.Fragment key={g_i}>
                            <div role="group" aria-label={g.label} style={{ display: "flex", flexDirection: "column", gap: "2px", paddingBottom: "4px" }}>
                              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", padding: "8px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                                <span>
                                  {g.label}
                                </span>
                                <span>
                                  {g.meta}
                                </span>
                              </div>
                              {(g.opts || []).map((o, o_i) => (
                                <React.Fragment key={o_i}>
                                  <button type="button" onClick={o.pick} role="menuitemcheckbox" aria-checked={o.pressed} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "36px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#FFFFFF", fontSize: "14px", textAlign: "left", whiteSpace: "nowrap", cursor: "pointer" }}>
                                    <span style={{ width: "16px", height: "16px", flex: "none", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${o.boxBorder}`, borderRadius: "4px", background: o.boxBg }}>
                                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ visibility: o.checkVis }}>
                                        <path d="M5 12.5L10 17.5L19 7" />
                                      </svg>
                                    </span>
                                    <span style={{ flex: "1 1 auto" }}>
                                      {o.label}
                                    </span>
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </React.Fragment>
                        ))}
                        {v.stageCanReset ? (
                          <>
                            <button type="button" onClick={v.stageReset} style={{ minHeight: "32px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#999999", fontSize: "14px", textAlign: "left", cursor: "pointer" }}>
                              {"Clear stages"}
                            </button>
                          </>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                </span>
              </>
            ) : null}
          </div>
          <section aria-label="Company overview" style={{ position: "absolute", top: "16px", left: "16px", zIndex: "5", width: v.panelW, maxHeight: "calc(100% - 32px)", boxSizing: "border-box", display: "flex", flexDirection: "column", background: "#161616", border: "1px solid #333333", borderRadius: "20px", overflow: "visible" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: `20px 16px ${v.headPadB} 24px` }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", minWidth: "0" }}>
                <h1 style={{ margin: "0", fontSize: "16px", lineHeight: "24px", fontWeight: "500", minWidth: "0" }}>
                  <span style={{ position: "relative", display: "inline-flex" }}>
                    <button type="button" onClick={v.toggleRanch} aria-expanded={v.ranchExpanded} aria-haspopup="menu" aria-label={`Choose a ranch, now ${v.ranchName}`} style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "26px", padding: "0 4px", marginLeft: "-4px", border: "0", borderRadius: "6px", background: "transparent", color: "#FFFFFF", fontSize: "16px", fontWeight: "500", whiteSpace: "nowrap", cursor: "pointer" }}>
                      <span style={{ fontSize: "18px" }}>
                        {v.ranchName}
                      </span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M17 15L12 20L7 15M17 9L12 4L7 9" fill="none" stroke="currentColor" strokeWidth="1" />
                      </svg>
                    </button>
                    {v.mRanch ? (
                      <>
                        <div role="menu" aria-label="Ranch" className="ui-scroll" style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", zIndex: "20", minWidth: "280px", maxHeight: "520px", overflowY: "auto", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px", padding: "4px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                          <button type="button" onClick={v.closeMenu} role="menuitemradio" aria-checked="true" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "36px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "#333333", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", textAlign: "left", whiteSpace: "nowrap", cursor: "pointer" }}>
                            <span>
                              {"All ranches"}
                            </span>
                            <span style={{ fontSize: "12px", fontWeight: "400", color: "#999999" }}>
                              {"Company overview"}
                            </span>
                          </button>
                          {(v.ranchGroups || []).map((g, g_i) => (
                            <React.Fragment key={g_i}>
                              <div role="group" aria-label={g.label} style={{ display: "flex", flexDirection: "column", gap: "2px", marginTop: "4px" }}>
                                <div style={{ padding: "6px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                                  {g.label}
                                </div>
                                {(g.opts || []).map((o, o_i) => (
                                  <React.Fragment key={o_i}>
                                    <button type="button" onClick={o.pick} role="menuitem" className="ui-ghost" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "36px", padding: "6px 10px", border: "0", borderRadius: "6px", background: "transparent", color: "#FFFFFF", fontSize: "14px", textAlign: "left", whiteSpace: "nowrap", cursor: "pointer" }}>
                                      <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                        <span aria-hidden="true" style={{ width: "8px", height: "8px", flex: "none", boxSizing: "border-box", borderRadius: "4px", background: o.dot, border: o.dotBorder }} />
                                        {o.label}
                                      </span>
                                    </button>
                                  </React.Fragment>
                                ))}
                              </div>
                            </React.Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </span>
                </h1>
                {v.showMinLine ? (
                  <>
                    <div style={{ marginTop: "4px", fontSize: "14px", lineHeight: "20px", color: "#999999", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
                      {v.minLine}
                    </div>
                  </>
                ) : null}
              </div>
              <div style={{ display: "flex", gap: "2px", flex: "none", marginTop: "-5px" }}>
                <button type="button" onClick={v.toggleMin} aria-expanded={v.bodyExpanded} aria-label={v.minLabel} title={v.minLabel} className="ui-ghost" style={{ width: "32px", height: "32px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3.75" y="4.5" width="16.5" height="15" rx="3" />
                    <path d="M9.75 4.5V19.5" />
                  </svg>
                </button>
                {v.showBody ? (
                  <>
                    <button type="button" aria-label="Download this overview" title="Download this overview" className="ui-ghost" style={{ width: "32px", height: "32px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 21H3M6 11L12 17L18 11M12 17V3" fill="none" stroke="currentColor" strokeWidth="1" />
                      </svg>
                    </button>
                    <button type="button" onClick={v.toggleBig} aria-pressed={v.bigPressed} aria-label={v.bigLabel} title={v.bigLabel} className="ui-ghost" style={{ width: "32px", height: "32px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M13.7778 10.2222L20 4M20 9.33333V4H14.6667M10.2222 13.7778L4 20M4 14.6667L4 20H9.33333" fill="none" stroke="currentColor" strokeWidth="1" />
                      </svg>
                    </button>
                    <span style={{ position: "relative", display: "inline-flex" }}>
                      <button type="button" onClick={v.togglePanelMenu} aria-expanded={v.panelMenuExpanded} aria-haspopup="menu" aria-label="Panel options" title="Panel options" style={{ width: "32px", height: "32px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: v.panelMenuBg, color: "#FFFFFF", cursor: "pointer" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 3C7 3 3 6.6 3 11.2C3 15.6 6.8 19 11.2 19H12.6C13.5 19 14 19.8 13.6 20.6C13.2 21.3 13.8 22 14.6 21.8C18.4 21 21 17.6 21 13.5C21 7.7 17 3 12 3Z" />
                          <circle cx="7.5" cy="11" r="1.2" />
                          <circle cx="10.5" cy="7" r="1.2" />
                          <circle cx="15" cy="7.5" r="1.2" />
                          <circle cx="17.5" cy="11.5" r="1.2" />
                        </svg>
                      </button>
                      {v.mPanelMenu ? (
                        <>
                          <div role="menu" aria-label="Panel options" style={{ position: "absolute", top: "calc(100% + 6px)", right: "0", zIndex: "20", minWidth: "236px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px", padding: "4px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                            <div style={{ padding: "8px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                              {"Design phase"}
                            </div>
                            <div role="group" aria-label="Design phase" style={{ display: "flex", gap: "2px", margin: "0 6px 4px", padding: "2px", borderRadius: "10px", background: "#262626" }}>
                              {(v.phaseOpts || []).map((o, o_i) => (
                                <React.Fragment key={o_i}>
                                  <button type="button" onClick={o.pick} aria-pressed={o.pressed} style={{ flex: "1 1 0", minHeight: "30px", padding: "2px 8px", border: "0", borderRadius: "8px", background: o.bg, color: o.fg, fontSize: "12px", fontWeight: o.weight, whiteSpace: "nowrap", cursor: "pointer" }}>
                                    {o.label}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                            <div style={{ padding: "0 10px 6px", fontSize: "12px", lineHeight: "16px", color: "#999999", whiteSpace: "normal", maxWidth: "220px" }}>
                              {v.phaseNote}
                            </div>
                            <div style={{ padding: "8px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                              {"Group panel by"}
                            </div>
                            <div role="group" aria-label="Group panel by" style={{ display: "flex", gap: "2px", margin: "0 6px 6px", padding: "2px", borderRadius: "10px", background: "#262626" }}>
                              {(v.groupOpts || []).map((o, o_i) => (
                                <React.Fragment key={o_i}>
                                  <button type="button" onClick={o.pick} aria-pressed={o.pressed} style={{ flex: "1 1 0", minHeight: "30px", padding: "2px 8px", border: "0", borderRadius: "8px", background: o.bg, color: o.fg, fontSize: "12px", fontWeight: o.weight, whiteSpace: "nowrap", cursor: "pointer" }}>
                                    {o.label}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </span>
                  </>
                ) : null}
              </div>
            </div>
            {v.showBody ? (
              <>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", padding: "0 24px 8px" }}>
                  <span style={{ position: "relative", display: "inline-flex" }}>
                    <button type="button" onClick={v.toggleDate} aria-expanded={v.dateExpanded} aria-haspopup="dialog" aria-label={`Choose the 7-day window, now ${v.weekLabel}`} className="ui-default" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "8px 14px", border: "0.5px solid #4D4D4D", borderRadius: "10px", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", whiteSpace: "nowrap", cursor: "pointer" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                        <rect x="3" y="4" width="18" height="17" rx="3" />
                        <path d="M3 9H21M8 2.5V5.5M16 2.5V5.5" />
                      </svg>
                      <span style={{ fontVariantNumeric: "tabular-nums" }}>
                        {v.weekButton}
                      </span>
                    </button>
                    {v.mDate ? (
                      <>
                        <div role="dialog" aria-label="Choose a 7-day window" style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", zIndex: "20", width: "300px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px", padding: "12px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <button type="button" onClick={v.calPrev} aria-label="Previous month" className="ui-ghost" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M15 4L7 12L15 20" />
                              </svg>
                            </button>
                            <span aria-live="polite" style={{ fontSize: "14px", fontWeight: "500" }}>
                              {v.calMonth}
                            </span>
                            <button type="button" onClick={v.calNext} aria-label="Next month" className="ui-ghost" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#FFFFFF", cursor: "pointer" }}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M9 4L17 12L9 20" />
                              </svg>
                            </button>
                          </div>
                          <div onMouseLeave={v.calLeave} style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", rowGap: "2px" }}>
                            {(v.calDow || []).map((dw, dw_i) => (
                              <React.Fragment key={dw_i}>
                                <span aria-hidden="true" style={{ paddingBottom: "4px", fontSize: "12px", color: "#999999", textAlign: "center" }}>
                                  {dw.t}
                                </span>
                              </React.Fragment>
                            ))}
                            {(v.calDays || []).map((cd, cd_i) => (
                              <React.Fragment key={cd_i}>
                                <span style={{ height: "36px", display: "flex", alignItems: "center", justifyContent: "center", background: cd.band, borderRadius: cd.bandR }}>
                                  {cd.isDay ? (
                                    <>
                                      <button type="button" onClick={cd.pick} onMouseEnter={cd.enter} onFocus={cd.enter} aria-label={cd.aria} aria-pressed={cd.pressed} style={{ width: "36px", height: "36px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", padding: "0", border: "0", borderRadius: "8px", background: cd.bg, color: cd.fg, fontSize: "13px", fontWeight: cd.weight, fontVariantNumeric: "tabular-nums", cursor: "pointer" }}>
                                        <span style={{ lineHeight: "16px" }}>
                                          {cd.n}
                                        </span>
                                        <span style={{ width: "4px", height: "4px", borderRadius: "2px", background: cd.dot }} />
                                      </button>
                                    </>
                                  ) : null}
                                  {cd.isFuture ? (
                                    <>
                                      <span title="No scans yet" style={{ fontSize: "13px", color: "#4D4D4D", fontVariantNumeric: "tabular-nums" }}>
                                        {cd.n}
                                      </span>
                                    </>
                                  ) : null}
                                </span>
                              </React.Fragment>
                            ))}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", paddingTop: "8px", borderTop: "1px solid #333333" }}>
                            <span style={{ fontSize: "14px", fontWeight: "500", fontVariantNumeric: "tabular-nums" }}>
                              {v.calRange}
                            </span>
                            <span style={{ fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                              {v.calCaption}
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button type="button" onClick={v.calLast7} className="ui-default" style={{ flex: "1 1 0", padding: "8px 14px", border: "0.5px solid #4D4D4D", borderRadius: "10px", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", cursor: "pointer" }}>
                              {"Last 7 days"}
                            </button>
                            <button type="button" onClick={v.closeMenu} style={{ flex: "1 1 0", padding: "8px 14px", border: "0.5px solid #B4D68D", borderRadius: "10px", background: "linear-gradient(180deg, #82BB41 0%, #4E7027 100%)", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", cursor: "pointer" }}>
                              {"Done"}
                            </button>
                          </div>
                        </div>
                      </>
                    ) : null}
                  </span>
                  <span style={{ position: "relative", display: "inline-flex" }}>
                    <button type="button" onClick={v.toggleUnit} aria-expanded={v.unitExpanded} aria-haspopup="menu" aria-label={`Count: ${v.unitButton}`} className="ui-default" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "8px 14px", border: "0.5px solid #4D4D4D", borderRadius: "10px", color: "#FFFFFF", fontSize: "14px", fontWeight: "500", lineHeight: "20px", whiteSpace: "nowrap", cursor: "pointer" }}>
                      <span>
                        {v.unitButton}
                      </span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
                        <path d="M4 9L12 17L20 9" fill="none" stroke="currentColor" strokeWidth="1" />
                      </svg>
                    </button>
                    {v.mUnit ? (
                      <>
                        <div role="menu" aria-label="Count" style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", zIndex: "20", minWidth: "220px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px", padding: "4px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                          <div style={{ padding: "8px 10px 4px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                            {"Count"}
                          </div>
                          {(v.unitOpts || []).map((o, o_i) => (
                            <React.Fragment key={o_i}>
                              <button type="button" onClick={o.pick} role="menuitemradio" aria-checked={o.pressed} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "36px", padding: "6px 10px", border: "0", borderRadius: "6px", background: o.bg, color: "#FFFFFF", fontSize: "14px", fontWeight: o.weight, textAlign: "left", whiteSpace: "nowrap", cursor: "pointer" }}>
                                <span>
                                  {o.label}
                                </span>
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </span>
                  <div role="group" aria-label="Summarize by" style={{ display: "flex", gap: "2px", padding: "2px", border: "0.5px solid #4D4D4D", borderRadius: "10px", background: "#1C1C1C" }}>
                    {(v.scopes || []).map((sc, sc_i) => (
                      <React.Fragment key={sc_i}>
                        <button type="button" onClick={sc.pick} aria-pressed={sc.pressed} className={sc.cls} style={{ padding: "6px 12px", border: "0", borderRadius: "8px", color: sc.fg, fontSize: "14px", fontWeight: "500", lineHeight: "20px", whiteSpace: "nowrap", cursor: "pointer" }}>
                          {sc.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {v.showBody ? (
              <>
                {v.loadOn ? (
                  <>
                    <div role="status" aria-busy="true" style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px 24px 20px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 2px 4px" }}>
                        <span style={{ fontSize: "14px", fontWeight: "500", color: "#FFFFFF" }}>
                          {v.trTitle}
                        </span>
                        <span style={{ fontSize: "12px", color: "#999999" }}>
                          {"Loading ranch summary\u2026"}
                        </span>
                      </div>
                      {(v.skCards || []).map((sk, sk_i) => (
                        <React.Fragment key={sk_i}>
                          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "190px minmax(0, 1fr)", alignItems: "center", columnGap: "20px", padding: "18px 24px", border: "1px solid #333333", borderRadius: "10px", background: "#1C1C1C" }}>
                            <span style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                              <span className="sk" style={{ display: "block", height: "14px", width: sk.w1 }} />
                              <span className="sk" style={{ display: "block", height: "10px", width: sk.w2 }} />
                            </span>
                            <span className="sk" style={{ display: "block", height: "12px", width: sk.w3 }} />
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                <div className="ui-scroll" style={{ flex: "1 1 auto", minHeight: "0", display: v.bodyDisp, flexDirection: "column", overflowY: "auto", overflowX: "hidden", borderRadius: "0 0 20px 20px" }}>
                  {v.isEmpty ? (
                    <>
                      <div style={{ margin: "12px 24px 4px", padding: "16px", border: "1px dashed #4D4D4D", borderRadius: "10px", color: "#999999", fontSize: "14px" }}>
                        {v.emptyText}
                      </div>
                    </>
                  ) : null}
                  <ul style={{ listStyle: "none", margin: "0", padding: "12px 24px", display: "flex", flexDirection: "column", gap: "8px", flex: "none" }}>
                    {(v.items || []).map((item, item_i) => (
                      <React.Fragment key={item_i}>
                        {item.cropHead ? (
                          <li role="presentation" style={{ marginTop: item.cropHeadTop, fontSize: "14px", lineHeight: "20px", color: "#999999" }}>
                            {item.cropHead}
                          </li>
                        ) : null}
                        <li style={{ background: "#1C1C1C", border: "1px solid #333333", borderRadius: "10px", padding: "0 24px" }}>
                          <button type="button" onClick={item.toggle} aria-expanded={item.expanded} style={{ width: "100%", boxSizing: "border-box", minHeight: item.headH, display: "grid", gridTemplateColumns: "190px minmax(0, 1fr)", alignItems: "center", columnGap: "20px", padding: "16px 0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "14px", textAlign: "left", cursor: "pointer" }}>
                            <span style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                              <span style={{ fontWeight: "500", fontSize: "16px", lineHeight: "24px" }}>
                                {item.name}
                              </span>
                              <span style={{ display: "flex", alignItems: "baseline", gap: "6px", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                                <span style={{ fontSize: "14px", lineHeight: "20px", color: item.avgColor }}>
                                  {item.avg}
                                </span>
                                <span style={{ fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                                  {item.unitLabel}
                                </span>
                              </span>
                            </span>
                            <span style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                              <span aria-hidden="true" style={{ display: "flex", height: "6px", borderRadius: "3px", background: "#262626", overflow: "hidden", visibility: item.mixVis }}>
                                {(item.mix || []).map((mx, mx_i) => (
                                  <React.Fragment key={mx_i}>
                                    <span style={{ display: "block", flex: "none", boxSizing: "border-box", height: "100%", width: mx.w, background: mx.color, borderRight: mx.sep }} />
                                  </React.Fragment>
                                ))}
                              </span>
                            </span>
                          </button>
                          {item.open ? (
                            <>
                              <div role="region" aria-label={item.regionLabel} style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "0 0 20px" }}>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", minHeight: "32px" }}>
                                  <div role="group" aria-label="Measurement" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                                    {(item.views || []).map((v, v_i) => (
                                      <React.Fragment key={v_i}>
                                        <button type="button" onClick={v.pick} aria-pressed={v.pressed} style={{ minHeight: "32px", padding: "4px 0", border: "0", borderBottom: `1.5px solid ${v.line}`, background: "transparent", color: v.fg, fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap", cursor: "pointer" }}>
                                          {v.label}
                                        </button>
                                      </React.Fragment>
                                    ))}
                                  </div>
                                  <button type="button" onClick={item.swap} aria-label={item.swapLabel} title={item.swapLabel} className="ui-ghost" style={{ marginLeft: "auto", width: "32px", height: "32px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#999999", cursor: "pointer" }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <path d={item.swapIcon} />
                                    </svg>
                                  </button>
                                </div>
                                {item.hasStats ? (
                                  <>
                                    <dl aria-live="polite" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", margin: "0" }}>
                                      {(item.stats || []).map((sx, sx_i) => (
                                        <React.Fragment key={sx_i}>
                                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", minWidth: "0" }}>
                                            <dt style={{ fontSize: "12px", color: "#999999", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                              {sx.k}
                                            </dt>
                                            <dd title={sx.v} style={{ margin: "0", fontSize: "16px", fontWeight: "500", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                              {sx.v}
                                            </dd>
                                          </div>
                                        </React.Fragment>
                                      ))}
                                    </dl>
                                  </>
                                ) : null}
                                {item.keyRow ? (
                                  <>
                                    <div role="group" aria-label="Chart legend" style={{ display: "flex", alignItems: "center", gap: "4px", flexWrap: "wrap", fontSize: "12px", color: "#999999" }}>
                                      {(item.key || []).map((k, k_i) => (
                                        <React.Fragment key={k_i}>
                                          <button type="button" onClick={k.pick} aria-pressed={k.pressed} title={k.tip} style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "24px", padding: k.pad, border: k.border, borderRadius: "6px", background: "transparent", color: k.fg, fontSize: "12px", cursor: k.cursor }}>
                                            <span style={{ width: "8px", height: "8px", borderRadius: "2px", flex: "none", background: k.color, opacity: k.swOp }} />
                                            <span>
                                              {k.label}
                                            </span>
                                          </button>
                                        </React.Fragment>
                                      ))}
                                      {item.hasClear ? (
                                        <>
                                          <button type="button" onClick={item.clearSolo} className="ui-default" style={{ flex: "none", marginLeft: "auto", minHeight: "24px", padding: "2px 10px", border: "0.5px solid #4D4D4D", borderRadius: "8px", color: "#FFFFFF", fontSize: "12px", fontWeight: "500", cursor: "pointer" }}>
                                            {"Show all"}
                                          </button>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}
                                {item.isNear ? (
                                  <>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                      <div onMouseMove={item.nMove} style={{ position: "relative", height: item.chartH, borderBottom: "1px solid #404040" }}>
                                        <div aria-hidden="true" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", pointerEvents: "none" }}>
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block" }} />
                                        </div>
                                        <div onMouseLeave={item.nLeave} style={{ position: "absolute", top: "0", bottom: "0", left: "52px", right: "52px", display: "flex", alignItems: "stretch", justifyContent: "center", gap: "8px" }}>
                                          {(item.nBars || []).map((b, b_i) => (
                                            <React.Fragment key={b_i}>
                                              <button type="button" onMouseEnter={b.enter} onFocus={b.enter} onBlur={item.nLeave} onClick={b.pick} aria-pressed={b.pressed} aria-label={b.aria} style={{ flex: "1 1 0", minWidth: "0", maxWidth: "72px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0", border: "0", borderRadius: "4px 4px 0 0", background: b.bg, cursor: b.cursor }}>
                                                <span style={{ display: "block", flex: "none", width: "100%", height: b.h, background: b.color, opacity: b.op }} />
                                              </button>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                        <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", zIndex: "1" }}>
                                          {(item.nYl || []).map((yl, yl_i) => (
                                            <React.Fragment key={yl_i}>
                                              <span style={{ position: "absolute", right: "0", top: yl.top, paddingTop: "2px", fontSize: "12px", lineHeight: "16px", color: "#999999", opacity: item.nYlOp, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                                                {yl.t}
                                              </span>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                        {item.nTipOn ? (
                                          <>
                                            <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: item.nMarkTop, zIndex: "2", pointerEvents: "none", borderTop: "1px dashed #FFFFFF", opacity: "0.6" }} />
                                            <span aria-hidden="true" style={{ position: "absolute", right: "0", top: item.nMarkTop, zIndex: "3", transform: "translateY(-50%)", padding: "1px 6px", borderRadius: "4px", background: "#FFFFFF", color: "#161616", fontSize: "12px", lineHeight: "16px", fontWeight: "500", fontVariantNumeric: "tabular-nums", pointerEvents: "none", whiteSpace: "nowrap" }}>
                                              {item.nTipVal}
                                            </span>
                                            <span data-ntip="1" role="tooltip" style={{ position: "absolute", left: "50%", top: "0", zIndex: "4", display: "flex", alignItems: "center", gap: "6px", padding: "4px 8px", border: "1px solid #333333", borderRadius: "6px", background: "#262626", color: "#FFFFFF", fontSize: "12px", lineHeight: "16px", pointerEvents: "none", whiteSpace: "nowrap" }}>
                                              <span style={{ width: "8px", height: "8px", flex: "none", borderRadius: "2px", background: item.nTipColor }} />
                                              {item.nTipName}
                                            </span>
                                          </>
                                        ) : null}
                                      </div>
                                      <div aria-hidden="true" style={{ display: "flex", gap: "8px", justifyContent: "center", padding: "0 52px", fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                                        {(item.nBars || []).map((b, b_i) => (
                                          <React.Fragment key={b_i}>
                                            <span style={{ flex: "1 1 0", minWidth: "0", maxWidth: "72px", textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                              {b.tick}
                                            </span>
                                          </React.Fragment>
                                        ))}
                                      </div>
                                      {item.nAxis ? (
                                        <>
                                          <div style={{ marginTop: "6px", fontSize: "14px", color: "#999999", textAlign: "center" }}>
                                            {item.nAxis}
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}
                                {item.isBars ? (
                                  <>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                      <div style={{ position: "relative", height: item.chartH, borderBottom: "1px solid #404040" }}>
                                        <div aria-hidden="true" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", pointerEvents: "none" }}>
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block", borderTop: "1px dotted #4D4D4D" }} />
                                          <span style={{ display: "block" }} />
                                        </div>
                                        <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", zIndex: "1" }}>
                                          {(item.yLabels || []).map((yl, yl_i) => (
                                            <React.Fragment key={yl_i}>
                                              <span style={{ position: "absolute", right: "0", top: yl.top, paddingTop: "2px", fontSize: "12px", lineHeight: "16px", color: "#999999", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                                                {yl.t}
                                              </span>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                        <div onMouseLeave={item.bLeave} style={{ position: "absolute", inset: "0", display: "flex", alignItems: "stretch" }}>
                                          {(item.bins || []).map((b, b_i) => (
                                            <React.Fragment key={b_i}>
                                              <button type="button" onMouseEnter={b.enter} onFocus={b.enter} onBlur={item.bLeave} aria-label={b.aria} style={{ flex: "1 1 0", minWidth: "0", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 0.5px", border: "0", background: b.colBg, cursor: "default" }}>
                                                {(b.segs || []).map((sg, sg_i) => (
                                                  <React.Fragment key={sg_i}>
                                                    <span style={{ display: "block", flex: "none", width: "100%", boxSizing: "border-box", height: sg.h, minHeight: sg.minH, borderTop: sg.sep, background: sg.color, opacity: b.op }} />
                                                  </React.Fragment>
                                                ))}
                                              </button>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                      </div>
                                      <div aria-hidden="true" style={{ position: "relative", height: "16px", fontSize: "12px", color: "#999999", fontVariantNumeric: "tabular-nums" }}>
                                        {(item.ticks || []).map((t, t_i) => (
                                          <React.Fragment key={t_i}>
                                            <span style={{ position: "absolute", top: "0", left: t.left, transform: `translateX(${t.tx})`, whiteSpace: "nowrap" }}>
                                              {t.label}
                                            </span>
                                          </React.Fragment>
                                        ))}
                                      </div>
                                      <div style={{ marginTop: "6px", fontSize: "14px", color: "#999999", textAlign: "center" }}>
                                        {item.axis}
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                                {item.isRows ? (
                                  <>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                      <div style={{ fontSize: "12px", color: "#999999" }}>
                                        {item.rowsCaption}
                                      </div>
                                      <div onMouseLeave={v.leaveRows} style={{ display: "flex", flexDirection: "column" }}>
                                        {(item.rows || []).map((r, r_i) => (
                                          <React.Fragment key={r_i}>
                                            <button type="button" onMouseEnter={r.enter} onFocus={r.enter} onBlur={v.leaveRows} onClick={r.open} aria-label={r.aria} className="ui-row" style={{ display: "grid", gridTemplateColumns: "120px minmax(0, 1fr) 76px 16px", alignItems: "center", columnGap: "10px", width: "calc(100% + 12px)", margin: "0 -6px", boxSizing: "border-box", minHeight: "44px", padding: "4px 6px", border: "0", borderRadius: "6px", background: r.bg, color: "#FFFFFF", fontSize: "12px", textAlign: "left", cursor: "pointer" }}>
                                              <span style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
                                                <span style={{ fontSize: "12px", fontWeight: "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                                  {r.label}
                                                </span>
                                                <span style={{ fontSize: "12px", color: "#999999", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontVariantNumeric: "tabular-nums" }}>
                                                  {r.sub}
                                                </span>
                                              </span>
                                              <span style={{ position: "relative", display: "flex", height: "10px", borderRadius: "4px", background: "#262626" }}>
                                                {(r.segs || []).map((sg, sg_i) => (
                                                  <React.Fragment key={sg_i}>
                                                    <span style={{ display: "block", flex: "none", height: "100%", width: sg.w, background: sg.fill, borderRight: sg.sep, boxSizing: "border-box" }} />
                                                  </React.Fragment>
                                                ))}
                                                <span style={{ position: "absolute", top: "-4px", bottom: "-4px", left: item.avgLeft, width: "0", borderLeft: "1.5px dashed #FFFFFF" }} />
                                              </span>
                                              <span style={{ textAlign: "right", fontWeight: "500", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", color: r.valColor }}>
                                                {r.val}
                                              </span>
                                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M9 5L16 12L9 19" />
                                              </svg>
                                            </button>
                                          </React.Fragment>
                                        ))}
                                      </div>
                                      <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#999999", fontVariantNumeric: "tabular-nums" }}>
                                        <span style={{ width: "0", height: "14px", borderLeft: "1.5px dashed #FFFFFF" }} />
                                        <span>
                                          {item.avgText}
                                        </span>
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                                {item.miniOn ? (
                                  <>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                      <div role="table" aria-label={item.miniCaption} onMouseLeave={v.leaveRows} style={{ border: "1px solid #333333", borderRadius: "8px", overflow: "hidden" }}>
                                        <div role="row" style={{ display: "grid", gridTemplateColumns: item.miniCols, background: "#262626" }}>
                                          {(item.miniHead || []).map((th, th_i) => (
                                            <React.Fragment key={th_i}>
                                              <span role="columnheader" style={{ display: "flex", alignItems: "center", justifyContent: th.justify, gap: "6px", padding: "6px 10px", fontSize: "12px", lineHeight: "16px", color: "#999999", whiteSpace: "nowrap", overflow: "hidden" }}>
                                                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                                                  {th.t}
                                                </span>
                                              </span>
                                            </React.Fragment>
                                          ))}
                                        </div>
                                        {(item.miniRows || []).map((mr, mr_i) => (
                                          <React.Fragment key={mr_i}>
                                            <div role="row" onMouseEnter={mr.enter} style={{ display: "grid", gridTemplateColumns: item.miniCols, borderTop: "1px solid #333333", background: mr.bg }}>
                                              {(mr.cells || []).map((td, td_i) => (
                                                <React.Fragment key={td_i}>
                                                  <span role="cell" style={{ padding: "6px 10px", fontSize: "12px", lineHeight: "16px", fontWeight: td.weight, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textAlign: td.align, color: td.color }}>
                                                    {td.t}
                                                  </span>
                                                </React.Fragment>
                                              ))}
                                            </div>
                                          </React.Fragment>
                                        ))}
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                                {item.isTable ? (
                                  <>
                                    <div role="table" aria-label={item.tableLabel} className="ui-scroll" style={{ maxHeight: item.tableH, overflow: "auto", border: "1px solid #333333", borderRadius: "8px" }}>
                                      <div role="row" style={{ display: "grid", gridTemplateColumns: item.tableCols, position: "sticky", top: "0", background: "#262626" }}>
                                        {(item.tableHead || []).map((th, th_i) => (
                                          <React.Fragment key={th_i}>
                                            <span role="columnheader" style={{ padding: "7px 10px", fontSize: "12px", color: "#999999", textAlign: th.align, whiteSpace: "nowrap" }}>
                                              {th.t}
                                            </span>
                                          </React.Fragment>
                                        ))}
                                      </div>
                                      {(item.tableRows || []).map((tr, tr_i) => (
                                        <React.Fragment key={tr_i}>
                                          <div role="row" style={{ display: "grid", gridTemplateColumns: item.tableCols, borderTop: "1px solid #333333" }}>
                                            {(tr.cells || []).map((td, td_i) => (
                                              <React.Fragment key={td_i}>
                                                <span role="cell" style={{ padding: "5px 10px", fontSize: "14px", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textAlign: td.align, color: td.color }}>
                                                  {td.t}
                                                </span>
                                              </React.Fragment>
                                            ))}
                                          </div>
                                        </React.Fragment>
                                      ))}
                                    </div>
                                  </>
                                ) : null}
                                {item.showNote ? (
                                  <>
                                    <div style={{ fontSize: "12px", lineHeight: "16px", color: "#999999" }}>
                                      {item.note}
                                    </div>
                                  </>
                                ) : null}
                              </div>
                            </>
                          ) : null}
                        </li>
                      </React.Fragment>
                    ))}
                  </ul>
                  <RanchFooter
                    V={v}
                    scanned={v.footBlocksN}
                    totalBlocks={v.footBlocksTot}
                    plants={v.footPlantsN}
                    label="Company details"
                    leadRows={[{ label: "Ranches scanned", value: v.footRanches, icon: <path d="M3 20H21M5 20V9L12 4L19 9V20M9 20V14H15V20" /> }]}
                  />
                </div>
              </>
            ) : null}
          </section>
        </div>
      </div>
    </>
  );
}
