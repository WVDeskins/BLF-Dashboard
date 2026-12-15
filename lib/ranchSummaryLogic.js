// Generated from the Claude Design prototype (RanchSummary.dc.html).
// All values the view uses come from renderVals().
import DCLogic from './dcLogic';
import { navigateSection } from './navigateSection';

export default class RanchSummaryLogic extends DCLogic {
  crops() { return ['blueberry', 'grapes', 'growth', 'citrus']; }
  // day numbers count from Oct 11 2026 (0); today is Oct 13 (2)
  today() { return 2; }
  st() {
    var s = this.state || {};
    var crop = (this.props && this.props.crop) || 'blueberry';
    var r = s.r == null ? Math.max(0, this.crops().indexOf(crop)) : s.r;
    var C = this.cfg(r);
    return {
      r: r, e: s.e == null ? 0 : s.e, cm: s.cm || 0, ch: s.ch == null ? null : s.ch,
      unit: s.unit || 'plant', scope: s.scope || 'ranch',
      open: s.open === undefined ? C.defOpen : s.open, view: s.view || 'count',
      solo: s.solo == null ? null : s.solo, tbl: !!s.tbl,
      hover: s.hover == null ? null : s.hover, hb: s.hb == null ? null : s.hb, pin: s.pin == null ? null : s.pin,
      menu: s.menu || null, vf: s.vf || null, sf: s.sf || null, big: !!s.big, min: !!s.min,
      phase: s.phase || (this.props && this.props.phase) || 'near', bh: s.bh == null ? null : s.bh
    };
  }
  h() {
    var str = Array.prototype.join.call(arguments, '|'), x = 2166136261;
    for (var i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619); }
    x ^= x >>> 13; x = Math.imul(x, 1274126177); x ^= x >>> 16;
    return (x >>> 0) / 4294967296;
  }
  hex(c) { var n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  rgb(a) { return 'rgb(' + a[0] + ',' + a[1] + ',' + a[2] + ')'; }
  ramp(color) {
    if (!color) return { lo: [36, 62, 48], mid: [130, 187, 65], hi: [241, 245, 154] };
    var c = this.hex(color);
    return { lo: this.mix(c, [21, 27, 23], 0.7), mid: c, hi: this.mix(c, [255, 255, 255], 0.55) };
  }
  rampAt(R, t) {
    t = Math.max(0, Math.min(1, t));
    return this.rgb(t < 0.5 ? this.mix(R.lo, R.mid, t * 2) : this.mix(R.mid, R.hi, (t - 0.5) * 2));
  }
  // ranch set-ups: one crop per ranch. Blueberry berries get one card per variety, each with its own stages.
  cfg(r) {
    if (!this._cfg) this._cfg = {};
    if (this._cfg[r]) return this._cfg[r];
    var BC = [['Green', '#33B433'], ['Yellow', '#FFC836'], ['Pink', '#FF91D5'], ['Purple', '#C761F6'], ['Blue', '#458FFF']];
    var lenL = ['0–5 cm', '5–10 cm', '10–15 cm', '15–20 cm', '20–25 cm', '25–30 cm', '30–40 cm', 'Over 40 cm'], lenT = ['0', '5', '10', '15', '20', '25', '30', '40+'], lenM = [2.5, 7.5, 12.5, 17.5, 22.5, 27.5, 35, 45];
    var R = [
      { name: 'Pine Hollow Farms', crop: 'blueberry', cropName: 'Blueberries', spacing: 0.9, density: 4400, ha: 64, defOpen: null,
        varieties: { Duke: { berry: [1, 0, 1, 1, 1] }, Emerald: { berry: [1, 0, 1, 0, 1] }, Legacy: { berry: [1, 1, 1, 0, 1] } },
        blockVar: ['Duke', 'Duke', 'Legacy', 'Emerald', 'Legacy', 'Emerald', 'Duke', 'Duke', 'Legacy', 'Emerald', 'Duke'],
        det: [
          { id: 'flower', name: 'Flowers', noun: 'flowers', color: '#FF91D5', base: 240, fold: true, cls: [['Open', '#FF91D5'], ['Closed', '#FFD3EE'], ['Petalfall', '#9E5A85']], mix: [45, 35, 20] },
          { id: 'berry', name: 'Berries', noun: 'berries', color: '#458FFF', base: 180, cls: BC, mix: [34, 10, 16, 14, 26], byVar: true, views: [['count', 'Count'], ['dia', 'Diameter']] }
        ],
        defs: { dia: { detId: 'berry', labels: ['4–7 mm', '8–12 mm', '13–17 mm', '18–22 mm', '23–29 mm', '29–35 mm'], ticks: ['4–7', '8–12', '13–17', '18–22', '23–29', '29–35'], mid: [5.5, 10, 15, 20, 26, 32], share: [8, 22, 30, 24, 12, 4], mix: [[85, 10, 5, 0, 0], [70, 15, 10, 5, 0], [45, 12, 15, 15, 13], [22, 5, 12, 20, 41], [8, 2, 5, 20, 65], [3, 0, 2, 15, 80]], unit: 'mm', title: 'Berry diameter', axis: 'Berry diameter by stage' } } },
      { name: 'Valley Vineyard', crop: 'grapes', cropName: 'Grapes', spacing: 1.5, density: 2200, ha: 118, defOpen: null,
        varieties: { 'Cabernet Sauvignon': {}, Merlot: {}, Chardonnay: {} },
        blockVar: ['Cabernet Sauvignon', 'Cabernet Sauvignon', 'Merlot', 'Chardonnay', 'Merlot', 'Cabernet Sauvignon', 'Chardonnay', 'Merlot', 'Cabernet Sauvignon', 'Chardonnay', 'Merlot'],
        det: [
          { id: 'bud', name: 'Buds', noun: 'buds', color: '#FFC836', base: 28 },
          { id: 'shoot', name: 'Shoots', noun: 'shoots', color: '#FF91D5', base: 22, cls: [['Shoots', '#FF91D5'], ['Early shoots', '#FFC6E9']], mix: [72, 28], views: [['count', 'Count'], ['len', 'Length']] },
          { id: 'cluster', name: 'Clusters', noun: 'clusters', color: '#33B433', base: 31, cls: [['Clusters', '#33B433'], ['Early clusters', '#A3DCA3']], mix: [80, 20], views: [['count', 'Count'], ['bdia', 'Berries']] },
          // berries live inside Clusters (Berries tab = berry diameter distribution); no card of their own
          { id: 'berry', name: 'Berries', noun: 'berries', color: '#C761F6', base: 1850, hidden: true }
        ],
        defs: {
          len: { detId: 'shoot', measured: 0, labels: lenL, ticks: lenT, mid: lenM, share: [4, 9, 16, 21, 19, 14, 11, 6], unit: 'cm', title: 'Shoot length', axis: 'Shoot length', note: 'Early shoots have no length measurement, so only shoots are shown.' },
          bdia: { detId: 'cluster', srcId: 'berry', color: '#C761F6', noun: 'berries', labels: ['Under 8 mm', '8–10 mm', '10–12 mm', '12–14 mm', '14–16 mm', '16–18 mm', 'Over 18 mm'], ticks: ['<8', '8', '10', '12', '14', '16', '18+'], mid: [7, 9, 11, 13, 15, 17, 19], share: [6, 14, 24, 26, 17, 9, 4], unit: 'mm', title: 'Berry diameter', axis: 'Berry diameter' },
          dia: { detId: 'berry', labels: ['Under 8 mm', '8–10 mm', '10–12 mm', '12–14 mm', '14–16 mm', '16–18 mm', 'Over 18 mm'], ticks: ['<8', '8', '10', '12', '14', '16', '18+'], mid: [7, 9, 11, 13, 15, 17, 19], share: [6, 14, 24, 26, 17, 9, 4], unit: 'mm', title: 'Berry diameter', axis: 'Berry diameter' }
        } },
      { name: 'Riverbend Nursery', crop: 'growth', cropName: 'Nursery', spacing: 0.3, density: 26000, ha: 22, defOpen: null,
        varieties: { Carrizo: {}, Swingle: {}, 'C-35': {} },
        blockVar: ['Carrizo', 'Carrizo', 'Swingle', 'C-35', 'Swingle', 'Carrizo', 'C-35', 'Swingle', 'Carrizo', 'C-35', 'Swingle'],
        det: [
          { id: 'growth', name: 'Growth', noun: 'growth', color: '#33B433', base: 2.4, views: [['count', 'Count'], ['glen', 'Length']] },
          { id: 'nogrowth', name: 'No growth', noun: 'no growth', color: '#FFC836', base: 0.55 }
        ],
        defs: { glen: { detId: 'growth', labels: lenL, ticks: lenT, mid: lenM, share: [10, 18, 24, 20, 13, 8, 5, 2], unit: 'cm', title: 'Growth length', axis: 'Growth length' } } },
      { name: 'Sunridge Groves', crop: 'citrus', cropName: 'Citrus', spacing: 4.5, density: 560, ha: 210, defOpen: null,
        varieties: { Valencia: {}, Navel: {}, Hamlin: {} },
        blockVar: ['Valencia', 'Valencia', 'Navel', 'Hamlin', 'Navel', 'Valencia', 'Hamlin', 'Navel', 'Valencia', 'Hamlin', 'Navel'],
        det: [
          { id: 'fruit', name: 'Fruit', noun: 'fruit', color: '#FFA041', base: 420, views: [['count', 'Count'], ['fdia', 'Diameter']] },
          { id: 'fallen', name: 'Fallen', noun: 'fallen fruit', color: '#C761F6', base: 18 }
        ],
        defs: { fdia: { detId: 'fruit', labels: ['Under 50 mm', '50–55 mm', '55–60 mm', '60–65 mm', '65–70 mm', '70–75 mm', '75–80 mm', 'Over 80 mm'], ticks: ['<50', '50', '55', '60', '65', '70', '75', '80+'], mid: [47.5, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5, 82.5], share: [3, 7, 15, 24, 23, 15, 9, 4], unit: 'mm', title: 'Fruit diameter', axis: 'Fruit diameter' } } }
    ];
    var out = R[r] || R[0];
    // one summary card per detection; a by-variety detection becomes one card per variety with only that variety's stages
    var cards = [];
    out.det.forEach(function (d) {
      var cls = d.cls || [[d.name, d.color]], mix = d.mix || [100];
      var vs = d.byVar ? Object.keys(out.varieties) : [null];
      vs.forEach(function (v) {
        var tr = v && out.varieties[v][d.id];
        var idx = cls.map(function (_, i) { return i; }).filter(function (i) { return !tr || !!tr[i]; });
        var missing = cls.filter(function (_, i) { return tr && !tr[i]; }).map(function (x) { return x[0]; });
        var card = { id: d.id + (v ? '-' + v : ''), baseId: d.id, variety: v, name: v ? (out.varWithDet ? d.name + ' · ' + v : v) : d.name, noun: v ? v + ' ' + d.noun : d.noun,
          color: d.color, base: d.base, views: d.views, hidden: !!d.hidden, cls: idx.map(function (i) { return cls[i]; }), mix: idx.map(function (i) { return mix[i]; }), missing: missing, defs: {} };
        (d.views || []).forEach(function (vw) {
          var df = out.defs[vw[0]];
          if (df && (df.detId === d.id || df.detId === '*')) card.defs[vw[0]] = Object.assign({}, df, { mix: df.mix ? df.mix.map(function (row) { return idx.map(function (i) { return row[i]; }); }) : null });
        });
        cards.push(card);
      });
    });
    out.cards = cards;
    // near term, by-variety crops: one card per variety holding every detection (flowers + that variety's berry stages).
    // Measurements (diameter) only apply to the berry stages.
    if (out.det.some(function (d) { return d.byVar; })) {
      var foldIds = out.det.filter(function (d) { return d.fold; }).map(function (d) { return d.id; });
      var solo = [];
      cards.forEach(function (c, i) {
        if (c.variety || foldIds.indexOf(c.baseId) >= 0) return;
        solo.push(Object.assign({}, c, { id: 'n-' + c.id, parts: [{ i: i, off: 0 }] }));
      });
      out.nearCards = solo.concat(Object.keys(out.varieties).map(function (v) {
        var parts = cards.map(function (c, i) { return { c: c, i: i }; }).filter(function (o) { return o.c.variety === v || (!o.c.variety && foldIds.indexOf(o.c.baseId) >= 0); });
        var cls = [], offs = [];
        // flower classes get their own pink-grey family so they don't clash with the berry Pink stage
        var FLC = { Open: '#FFD3EE', Closed: '#C9B6C2', Petalfall: '#9E5A85' };
        parts.forEach(function (o) { offs.push(cls.length); cls = cls.concat(o.c.variety ? o.c.cls : o.c.cls.map(function (x) { return [x[0], FLC[x[0]] || x[1]]; })); });
        var bj = 0; parts.forEach(function (o, j) { if (o.c.variety) bj = j; });
        var bp = parts[bj].c, off = offs[bj], folded = parts.filter(function (o) { return !o.c.variety; }).map(function (o) { return o.c.name; });
        var card = { id: 'var-' + v, baseId: bp.baseId, variety: v, name: bp.name, noun: folded.length ? v + ' detections' : bp.noun, color: bp.color, views: bp.views,
          cls: cls, mix: cls.map(function () { return 1; }), missing: bp.missing, defs: {},
          parts: parts.map(function (o, j) { return { i: o.i, off: offs[j] }; }) };
        Object.keys(bp.defs).forEach(function (k) {
          var df = bp.defs[k], pad = function (row) { var rr = cls.map(function () { return 0; }); row.forEach(function (x, q) { rr[off + q] = x; }); return rr; };
          card.defs[k] = Object.assign({}, df, { mix: df.mix ? df.mix.map(pad) : null, mset: bp.cls.map(function (_, q) { return off + q; }),
            note: folded.length ? (out.crop === 'blueberry' ? 'Flowers have no diameter, so only berry stages are measured.' : folded.join(', ') + ' have no ' + df.title.toLowerCase() + ' measurement, so only ' + bp.noun + ' are measured.') : df.note });
        });
        return card;
      }));
    }
    this._cfg[r] = out;
    return out;
  }
  // ranch layout: 11 blocks on a 100 x 100 grid drawn at 3:2
  geo() {
    return [
      [[0, 4], [24, 0], [24, 32], [0, 32]], [[25, 0], [47, 0], [47, 32], [25, 32]], [[48, 0], [72, 2], [72, 32], [48, 32]], [[73, 2], [100, 6], [100, 32], [73, 32]],
      [[0, 33], [30, 33], [30, 64], [2, 64]], [[31, 33], [58, 33], [58, 64], [31, 64]], [[59, 33], [79, 33], [79, 64], [59, 64]], [[80, 33], [100, 33], [98, 64], [80, 64]],
      [[2, 65], [38, 65], [38, 96], [6, 92]], [[39, 65], [70, 65], [70, 100], [39, 98]], [[71, 65], [96, 65], [90, 100], [71, 100]]
    ];
  }
  // each block is scanned every 14 days; phase = days before Oct 11 of its latest scan
  phase(b) { return [8, 1, 3, 10, 0, 5, 12, 2, 7, 13, 9][b]; }
  scanOn(b, d) { return d <= 0 && ((-d - this.phase(b)) % 14 + 14) % 14 === 0; }
  scanIn(b, e) { for (var d = Math.min(e, 0); d >= e - 6; d--) if (this.scanOn(b, d)) return d; return null; }
  dayDate(n) { return new Date(2026, 9, 11 + n, 12); }
  md(d) { return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getDate(); }
  wkLabel(e) {
    var a = this.dayDate(e - 6), b = this.dayDate(e);
    return a.getMonth() === b.getMonth() ? this.md(a) + ' – ' + b.getDate() : this.md(a) + ' – ' + this.md(b);
  }
  polyArea(p) { var a = 0; for (var i = 0; i < p.length; i++) { var j = (i + 1) % p.length; a += p[i][0] * 1.5 * p[j][1] - p[j][0] * 1.5 * p[i][1]; } return Math.abs(a) / 2; }
  data(r, e) {
    var key = r + ':' + e;
    this._D = this._D || {};
    if (this._D[key]) return this._D[key];
    var self = this, C = this.cfg(r), G = this.geo();
    var totA = G.reduce(function (a, p) { return a + self.polyArea(p); }, 0);
    var blocks = G.map(function (poly, b) {
      var sd = self.scanIn(b, e), scanned = sd != null, vName = C.blockVar[b];
      var area = self.polyArea(poly) / totA * C.ha;
      var plants = Math.round(area * C.density * (0.92 + 0.08 * self.h(r, b, 'pl')));
      var cov = scanned ? 0.84 + 0.15 * self.h(r, b, sd, 'cov') : 0, seen = Math.round(plants * cov);
      var bf = 0.7 + 0.6 * self.h(r, b, 'bf'), wf = 1 + 0.005 * (sd || 0);
      var det = C.cards.map(function (c) {
        var na = !!c.variety && c.variety !== vName;
        var sh = c.mix.map(function (m, k) { return m * (0.75 + 0.5 * self.h(r, b, sd, c.baseId, k)); }), t = sh.reduce(function (a, x) { return a + x; }, 0) || 1;
        return { na: na, mean: na ? 0 : c.base * bf * wf * (0.85 + 0.3 * self.h(r, b, sd, c.baseId, 'm')), cls: sh.map(function (x) { return x / t; }), bf: bf };
      });
      // near-term variety cards are built from the same numbers: flowers + that variety's berries
      var ndet = C.nearCards ? C.nearCards.map(function (nc) {
        var na = false, mean = 0, raw = nc.cls.map(function () { return 0; }), nbf = bf;
        nc.parts.forEach(function (p) {
          var x = det[p.i];
          if (x.na) { na = true; return; }
          mean += x.mean; x.cls.forEach(function (f, q) { raw[p.off + q] += f * x.mean; });
        });
        return { na: na, mean: na ? 0 : mean, cls: raw.map(function (rv) { return mean ? rv / mean : 0; }), bf: nbf };
      }) : null;
      return { b: b, name: 'Block ' + (b + 1), variety: vName, scanned: scanned, day: sd, date: scanned ? self.dayDate(sd) : null, cov: cov, plants: plants, seen: seen, area: area, det: det, ndet: ndet, poly: poly };
    });
    this._D[key] = { blocks: blocks };
    return this._D[key];
  }

  renderVals() {
    var self = this, s = this.st(), C = this.cfg(s.r), E = s.e, D = this.data(s.r, E), P = this.data(s.r, E - 7);
    // near term on by-variety ranches: swap to the combined variety cards (flowers folded into each variety)
    if (s.phase === 'near' && C.nearCards) {
      C = Object.assign({}, C, { cards: C.nearCards });
      var swapDet = function (DD) { return { blocks: DD.blocks.map(function (bk) { return Object.assign({}, bk, { det: bk.ndet }); }) }; };
      D = swapDet(D); P = swapDet(P);
    }
    var U = s.unit, UW = U === 'plant' ? 'per plant' : U === 'meter' ? 'per meter' : 'total', UX = U === 'meter' ? 'per meter' : 'per plant';
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var num = function (v) { return Math.round(v).toLocaleString('en-US'); };
    var fmt = function (v) {
      if (v == null) return '–';
      if (U === 'total') return num(v);
      var a = Math.abs(v);
      return a >= 100 ? num(v) : a >= 10 ? v.toFixed(1) : v.toFixed(2);
    };
    var compact = function (v) { return v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'M' : v >= 1e4 ? Math.round(v / 1e3) + 'K' : num(v); };
    var pct = function (from, to) { if (from == null || to == null || !from) return ''; var c = 100 * (to - from) / from; return (c >= 0 ? '+' : '−') + Math.abs(c).toFixed(1) + '%'; };
    var cap = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
    var set = function (o) { self.setState(o); };
    var vNames = Object.keys(C.varieties);
    var inF = function (bk) { return !s.vf || s.vf.indexOf(bk.variety) >= 0; };
    var S = D.blocks.filter(function (bk) { return bk.scanned && inF(bk); });
    var SP = P.blocks.filter(function (bk) { return bk.scanned && inF(bk); });
    var varOK = function (c) { return !c.variety || !s.vf || s.vf.indexOf(c.variety) >= 0; };
    // once any stage is picked, only cards with picked stages show (and only those stages)
    var anyStage = !!(s.sf && Object.keys(s.sf).length);
    var visCard = function (c) { return !c.hidden && varOK(c) && (!anyStage || !!s.sf[c.id]); };
    // a measurement can read another detection's data (grape berry diameter shown inside Clusters)
    var defDet = function (df, di) { if (!df.srcId) return di; for (var q = 0; q < C.cards.length; q++) if (C.cards[q].baseId === df.srcId) return q; return di; };
    var openIdx = s.open != null && C.cards[s.open] && visCard(C.cards[s.open]) ? s.open : null;

    // stage filter: per card, the stages picked in the Stage menu (none picked = all stages)
    var MK = function (di) { var c = C.cards[di], sel = s.sf && s.sf[c.id]; return sel && sel.length ? c.cls.map(function (_, k) { return sel.indexOf(k) >= 0; }) : null; };
    var shareOf = function (bk, di) { var M = MK(di), x = bk.det[di]; if (!M) return 1; return sum(x.cls.map(function (f, k) { return M[k] ? f : 0; })); };
    var bv = function (bk, di, ci) {
      var x = bk.det[di];
      if (x.na) return null;
      var pp = x.mean * (ci == null ? shareOf(bk, di) : x.cls[ci]);
      return U === 'plant' ? pp : U === 'meter' ? pp / C.spacing : pp * bk.seen;
    };
    var agg = function (list, di, ci) {
      var nm = 0, dn = 0, n = 0;
      list.forEach(function (bk) { var x = bk.det[di]; if (x.na) return; n++; nm += x.mean * (ci == null ? shareOf(bk, di) : x.cls[ci]) * bk.seen; dn += bk.seen; });
      if (!n) return null;
      return U === 'total' ? nm : U === 'plant' ? nm / dn : nm / dn / C.spacing;
    };
    var ordW = function (bk, def, ci, raw) {
      var n = def.share.length, c = (n - 1) / 2, x = bk.det[def.det], M = raw ? null : MK(def.det);
      return def.share.map(function (v, i) {
        var wv = v * Math.max(0.05, 1 + 1.6 * (x.bf - 1) * (i - c) / n);
        if (raw || !def.mix) return wv;
        var t = sum(def.mix[i]);
        if (ci != null) wv = t ? wv * def.mix[i][ci] / t : 0;
        else if (M) wv = t ? wv * sum(def.mix[i].map(function (m, k) { return M[k] ? m : 0; })) / t : 0;
        return wv;
      });
    };
    var ordSplit = function (def, i) { var M = MK(def.det), r = def.mix[i].map(function (v, k) { return !M || M[k] ? v : 0; }), t = sum(r) || 1; return r.map(function (v) { return v / t; }); };
    var ordAvg = function (bk, def, ci) {
      if (bk.det[def.det].na) return null;
      var w = ordW(bk, def, ci), t = sum(w);
      if (!t) return null;
      return sum(w.map(function (v, i) { return v * def.mid[i]; })) / t;
    };
    var ordCount = function (bk, def, ci) {
      var x = bk.det[def.det];
      if (x.na) return 0;
      var base = x.mean * bk.seen * (def.measured != null ? x.cls[def.measured] : def.mset ? sum(def.mset.map(function (q) { return x.cls[q]; })) : 1);
      if (def.mix && (ci != null || MK(def.det))) return base * sum(ordW(bk, def, ci)) / (sum(ordW(bk, def, null, true)) || 1);
      return base;
    };
    var hist = function (di, ci, list) {
      var d = C.cards[di], k = U === 'meter' ? 1 / C.spacing : 1, M = MK(di);
      var xs = list.map(function (bk) {
        var x = bk.det[di], sh = shareOf(bk, di);
        return { bk: bk, sh: sh || 1, m: x.mean * (ci == null ? sh : x.cls[ci]) * k, wt: U === 'meter' ? bk.seen * C.spacing : bk.seen };
      });
      var mx = Math.max.apply(null, xs.map(function (o) { return o.m; }).concat([0.001])) * 1.7, NB = 18, bw = mx / NB, W = sum(xs.map(function (o) { return o.wt; })) || 1;
      var bins = [];
      for (var i = 0; i < NB; i++) {
        var mid = (i + 0.5) * bw, st = d.cls.map(function () { return 0; });
        xs.forEach(function (o) {
          var sd = 0.3 * o.m, z = (mid - o.m) / sd, mass = o.wt * Math.exp(-0.5 * z * z) / (sd * 2.5066) * bw;
          d.cls.forEach(function (_, cc) { st[cc] += ci == null ? (M && !M[cc] ? 0 : mass * o.bk.det[di].cls[cc] / o.sh) : (cc === ci ? mass : 0); });
        });
        bins.push({ lo: i * bw, hi: (i + 1) * bw, stack: st, tot: sum(st) });
      }
      return { bins: bins, W: W, mx: mx };
    };
    var rangeLab = function (lo, hi) { var f = function (v) { return v >= 100 ? num(v) : v >= 10 ? String(Math.round(v)) : v.toFixed(1); }; return f(lo) + '–' + f(hi); };
    var priorLabel = this.wkLabel(E - 7);

    var act = s.hover;
    var items = [];
    // near term: whole values (no distributions). Collapsed cards show one bar split by class, scaled to the largest card
    var NEAR = s.phase === 'near', NEARh = NEAR && s.scope === 'ranch';
    var niceMax = function (m) { if (!(m > 0)) return 1; var p = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), f = m / p; return p * (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10); };
    var HB = {}, HBmx = 0;
    if (NEARh) C.cards.forEach(function (c, ci) {
      if (!visCard(c)) return;
      var M = MK(ci), o = c.cls.map(function (x, k) { return { t: M && !M[k] ? 0 : (agg(S, ci, k) || 0), color: x[1] }; });
      o.tot = sum(o.map(function (x) { return x.t; })); HB[ci] = o; if (o.tot > HBmx) HBmx = o.tot;
    });
    C.cards.forEach(function (d, di) {
      if (!visCard(d)) return;
      var open = openIdx === di;
      var L = S.filter(function (bk) { return !bk.det[di].na; });
      var avg = agg(S, di, null), prev = agg(SP, di, null);
      var it = {
        name: d.name, noun: d.noun, open: open, expanded: open ? 'true' : 'false',
        headColor: openIdx != null && !open ? '#666666' : d.color, headH: open ? '56px' : '50px',
        avg: fmt(avg), unitLabel: UW, delta: pct(prev, avg), deltaTitle: 'Change vs ' + priorLabel,
        sparkVis: open || !L.length ? 'hidden' : 'visible', sparkOp: '0.22', sparkLine: 'M0 24', sparkArea: 'M0 24',
        regionLabel: d.name + ' across the ranch',
        toggle: function () { set({ open: open ? null : di, view: 'count', solo: null, hover: null, tbl: false }); },
        views: [], modes: [], stats: [], key: [], bins: [], ticks: [], yLabels: [], rows: [], tableHead: [], tableRows: [],
        isBars: false, isRows: false, isTable: false, hasViews: false, showNote: false, hasClear: false
      };
      items.push(it);
      it.hbOn = NEARh; it.spOn = !NEARh; it.hbSegs = [];
      if (NEARh && HB[di]) {
        var hbo = HB[di], dimC = openIdx != null && !open;
        it.hbSegs = hbo.filter(function (x) { return x.t > 0; }).map(function (x, q, arr) { return { w: (100 * x.t / (HBmx || 1)).toFixed(2) + '%', color: dimC ? '#666666' : x.color, op: dimC ? 0.6 : 1, sep: q < arr.length - 1 ? '1px solid #1C1C1C' : '0' }; });
      }
      if (L.length) {
        if (s.scope === 'ranch') {
          var H0 = hist(di, null, L), pm = Math.max.apply(null, H0.bins.map(function (b) { return b.tot; })) || 1;
          it.sparkLine = H0.bins.map(function (b, q) { return (q ? 'L' : 'M') + (q * 72 / (H0.bins.length - 1)).toFixed(1) + ' ' + (22 - 20 * b.tot / pm).toFixed(1); }).join(' ');
          it.sparkArea = it.sparkLine + ' L72 24 L0 24 Z';
        } else {
          var vs = L.map(function (bk) { return bv(bk, di, null); }), vm = Math.max.apply(null, vs) || 1, path = '';
          vs.forEach(function (v, q) { var x0 = q * 72 / vs.length + 1, x1 = (q + 1) * 72 / vs.length - 1, y = 24 - 22 * v / vm; path += 'M' + x0.toFixed(1) + ' 24V' + y.toFixed(1) + 'H' + x1.toFixed(1) + 'V24Z'; });
          it.sparkArea = path; it.sparkOp = '0.8';
          if (U === 'total') { it.avg = fmt(sum(vs)); it.unitLabel = 'total'; }
          else { it.avg = fmt(Math.min.apply(null, vs)) + '–' + fmt(vm); it.unitLabel = UW + ', by block'; }
        }
      }
      if (!open) return;
      if (!L.length) { it.showNote = true; it.note = (d.variety ? 'No ' + d.variety + ' blocks' : 'No blocks in this view') + ' were scanned between ' + self.wkLabel(E) + '. Pick another 7-day window.'; return; }

      var vlist = d.views || [['count', 'Count']], view = 'count';
      vlist.forEach(function (v) { if (v[0] === s.view && (v[0] === 'count' || d.defs[v[0]])) view = s.view; });
      var def = view !== 'count' ? Object.assign({}, d.defs[view], { det: defDet(d.defs[view], di) }) : null;
      it.hasViews = true;
      it.views = vlist.map(function (v) {
        var on = v[0] === view;
        return { label: v[1], pressed: on ? 'true' : 'false', fg: on ? '#FFFFFF' : '#999999', line: on ? '#FFFFFF' : 'transparent',
          pick: function () { set({ view: v[0], hover: null, solo: null }); } };
      });
      // one icon swaps chart and table
      it.swapLabel = s.tbl ? 'Show as chart' : 'Show as table';
      it.swapIcon = s.tbl ? 'M3 20H21M6 17V11M11 17V5M16 17V8M21 17V13' : 'M3 5H21V19H3ZM3 10H21M3 14.5H21M9 5V19';
      it.swap = function () { set({ tbl: !self.st().tbl, hover: null, bh: null }); };

      var canSolo = d.cls.length > 1 && (view === 'count' || (def && def.mix));
      var SM = MK(di), inSM = function (ci) { return !SM || SM[ci]; };
      var solo = canSolo && s.solo != null && s.solo < d.cls.length && inSM(s.solo) ? s.solo : null;
      var keyCls = def && !def.mix ? [def.measured != null ? d.cls[def.measured] : [def.title, def.color || d.color]] : null;
      it.key = (keyCls || d.cls).map(function (x, ci) {
        if (!keyCls && !inSM(ci)) return null;
        var can = !keyCls && canSolo, off = solo != null && solo !== ci, only = solo === ci;
        return { label: x[0], color: x[1], pressed: off ? 'false' : 'true', fg: only ? '#FFFFFF' : '#999999', swOp: off ? 0.25 : 1,
          cursor: can ? 'pointer' : 'default', border: can ? '0.5px solid #4D4D4D' : '0', pad: can ? '2px 8px' : '0',
          tip: can ? (only ? 'Show all again' : 'Show only ' + x[0]) : x[0],
          pick: can ? function () { set({ solo: self.st().solo === ci ? null : ci, hover: null }); } : function () {} };
      }).filter(function (k) { return k; });
      it.hasClear = solo != null;
      it.clearSolo = function () { set({ solo: null, hover: null }); };
      var soloName = solo != null ? d.cls[solo][0] : null, mName = soloName ? soloName + ' ' + d.noun : d.noun;
      var notes = [];
      if (SM) notes.push('Stage filter: showing ' + d.cls.filter(function (_, ci) { return SM[ci]; }).map(function (x) { return x[0].toLowerCase(); }).join(', ') + ' only.');
      if (d.missing && d.missing.length) notes.push(d.variety + ' has no ' + d.missing.map(function (m) { return m.toLowerCase(); }).join(' or ') + ' ' + (C.stageWord || 'stage') + ', so ' + (d.missing.length > 1 ? 'they aren’t' : 'it isn’t') + ' shown.');
      if (def && def.note) notes.push(def.note);
      if (d.baseId === 'shoot' && view === 'count') notes.push('Early shoots are counted separately from shoots and have no length measurement.');
      if (d.baseId === 'cluster') notes.push('Early clusters are very small clusters, or clusters without measurable berries. They are counted separately from clusters.');

      it.chartH = s.big ? '220px' : '128px'; it.tableH = s.big ? '420px' : '280px';
      var tbl = null;

      if (s.scope === 'ranch' && view === 'count') {
        var H = hist(di, solo, L), mx = Math.max.apply(null, H.bins.map(function (b) { return b.tot; })) || 1;
        var showCls = d.cls.map(function (_, ci) { return inSM(ci) && (solo == null || solo === ci); });
        it.isBars = true;
        it.bins = H.bins.map(function (b, q) {
          var segs = [];
          b.stack.forEach(function (v, ci) { if (showCls[ci]) segs.push({ h: (100 * v / mx).toFixed(2) + '%', minH: v > 0 ? '1px' : '0px', fill: d.cls[ci][1], sepTop: segs.length && v > 0 ? '1px solid #1C1C1C' : '0' }); });
          segs.reverse();
          return { segs: segs, op: act == null || act === q ? 1 : 0.3, colBg: act === q ? 'rgba(255,255,255,0.08)' : 'transparent',
            aria: rangeLab(b.lo, b.hi) + ' ' + d.noun + ' ' + UX + ': ' + (100 * b.tot / H.W).toFixed(1) + '% of ' + (U === 'meter' ? 'row length' : 'plants'),
            enter: function () { if (self.st().hover !== q) set({ hover: q }); } };
        });
        it.yLabels = [{ t: (100 * mx / H.W).toFixed(1) + '%', top: '0%' }, { t: (50 * mx / H.W).toFixed(1) + '%', top: '50%' }];
        it.ticks = [0, 1, 2, 3, 4].map(function (k) { var v = H.mx * k / 4; return { left: (k * 25) + '%', tx: k === 0 ? '0' : k === 4 ? '-100%' : '-50%', label: v >= 100 ? num(v) : v >= 10 ? String(Math.round(v)) : v.toFixed(1) }; });
        it.axis = cap(mName) + ' ' + UX + ', share of ' + (U === 'meter' ? 'row length' : 'plants');
        if (act != null && H.bins[act]) {
          var b = H.bins[act], top = -1, tv = 0;
          b.stack.forEach(function (v, ci) { if (showCls[ci] && v > tv) { tv = v; top = ci; } });
          it.stats = [{ k: 'Hovering', v: rangeLab(b.lo, b.hi) + ' ' + UX }, { k: 'Share of ' + (U === 'meter' ? 'row length' : 'plants'), v: (100 * b.tot / H.W).toFixed(1) + '%' },
            d.cls.length > 1 && solo == null ? { k: 'Mostly', v: top >= 0 ? d.cls[top][0] : '–' } : { k: 'Blocks', v: String(L.length) }];
        }
        tbl = { label: d.name + ' distribution', head: [{ t: cap(UX) }, { t: 'Share', align: 'right' }].concat(d.cls.length > 1 ? d.cls.filter(function (_, ci) { return showCls[ci]; }).map(function (x) { return { t: x[0], align: 'right' }; }) : []),
          rows: H.bins.filter(function (b) { return b.tot / H.W > 0.0005; }).map(function (b) {
            return [{ t: rangeLab(b.lo, b.hi) }, { t: (100 * b.tot / H.W).toFixed(1) + '%', align: 'right' }].concat(d.cls.length > 1 ? b.stack.filter(function (_, ci) { return showCls[ci]; }).map(function (v) { return { t: b.tot ? (100 * v / b.tot).toFixed(0) + '%' : '–', align: 'right', color: '#999999' }; }) : []);
          }) };
      } else if (s.scope === 'ranch' && def) {
        var NBo = def.labels.length, mass = def.labels.map(function () { return d.cls.map(function () { return 0; }); });
        L.forEach(function (bk) {
          var w = ordW(bk, def, def.mix ? solo : null), t = sum(w) || 1, cnt = ordCount(bk, def, def.mix ? solo : null);
          w.forEach(function (v, i) {
            var m = cnt * v / t;
            if (def.mix) { var sp = ordSplit(def, i); sp.forEach(function (f, k) { if (solo == null) mass[i][k] += m * f; else if (k === solo) mass[i][k] += m; }); }
            else mass[i][def.measured != null ? def.measured : 0] += m;
          });
        });
        var tots = mass.map(sum), TT = sum(tots) || 1, mo = Math.max.apply(null, tots) || 1;
        it.isBars = true;
        it.bins = mass.map(function (st, q) {
          var segs = [];
          st.forEach(function (v, ci) { if (v > 0) segs.push({ h: (100 * v / mo).toFixed(2) + '%', minH: '1px', fill: def.cat ? def.colors[q] : def.mix ? d.cls[ci][1] : (keyCls ? keyCls[0][1] : d.color), sepTop: segs.length ? '1px solid #1C1C1C' : '0' }); });
          segs.reverse();
          return { segs: segs, op: act == null || act === q ? 1 : 0.3, colBg: act === q ? 'rgba(255,255,255,0.08)' : 'transparent',
            aria: def.labels[q] + ': ' + (100 * tots[q] / TT).toFixed(1) + '% of measured ' + d.noun, enter: function () { if (self.st().hover !== q) set({ hover: q }); } };
        });
        it.yLabels = [{ t: (100 * mo / TT).toFixed(1) + '%', top: '0%' }, { t: (50 * mo / TT).toFixed(1) + '%', top: '50%' }];
        it.ticks = def.ticks.map(function (t, i) { return { left: (100 * (i + 0.5) / NBo).toFixed(2) + '%', tx: '-50%', label: t }; });
        it.axis = (soloName ? soloName + ' — ' : '') + def.axis + (def.unit ? ' (' + def.unit + ')' : '') + ', share of measured';
        var cum = 0, med = 0, pk = 0;
        tots.forEach(function (v, i) { if (cum < TT / 2 && cum + v >= TT / 2) med = i; cum += v; if (v > tots[pk]) pk = i; });
        it.stats = act != null && tots[act] != null ? [{ k: 'Hovering', v: def.labels[act] }, { k: 'Share measured', v: (100 * tots[act] / TT).toFixed(1) + '%' }, { k: 'Measured', v: compact(tots[act]) }]
          : def.cat ? [{ k: 'Most common', v: def.labels[pk] }, { k: 'Share ' + def.labels[pk].toLowerCase(), v: (100 * tots[pk] / TT).toFixed(1) + '%' }, { k: 'Measured', v: compact(TT) }]
          : [{ k: 'Median', v: def.labels[med] }, { k: 'Most common', v: def.labels[pk] }, { k: 'Measured', v: compact(TT) }];
        tbl = { label: def.title + ' distribution', head: [{ t: def.title }, { t: 'Share', align: 'right' }, { t: 'Measured', align: 'right' }],
          rows: tots.map(function (v, i) { return [{ t: def.labels[i] }, { t: (100 * v / TT).toFixed(1) + '%', align: 'right' }, { t: num(v), align: 'right', color: '#999999' }]; }) };
      } else if (def && def.cat) {
        // blocks scope, categorical measurement (color): each block's mix as one stacked bar; value = most common
        var allW = def.labels.map(function () { return 0; });
        it.isRows = true;
        it.rowsCaption = def.title + ' mix, by block';
        it.avgLeft = '-20px';
        it.rows = L.map(function (bk, q) {
          var w = ordW(bk, def, null), tw2 = sum(w) || 1, mxi = 0, cnt = ordCount(bk, def, null);
          w.forEach(function (x, i) { allW[i] += cnt * x / tw2; if (x > w[mxi]) mxi = i; });
          var hl = s.hb === bk.b || s.pin === bk.b || act === q;
          return { label: bk.name, sub: bk.variety + ' · ' + self.md(bk.date), val: def.labels[mxi], valColor: '#FFFFFF',
            segs: w.map(function (x, i, arr) { return { w: (100 * x / tw2).toFixed(2) + '%', fill: def.colors[i], sep: i < arr.length - 1 ? '1px solid #1C1C1C' : '0' }; }),
            bg: hl ? 'rgba(255,255,255,0.08)' : 'transparent', pressed: s.pin === bk.b ? 'true' : 'false',
            aria: bk.name + ', ' + bk.variety + ': most common ' + def.labels[mxi],
            enter: function () { var c = self.st(); if (c.hover !== q || c.hb !== bk.b) set({ hover: q, hb: bk.b }); },
            pin: function () { set({ pin: self.st().pin === bk.b ? null : bk.b }); } };
        });
        var ta = sum(allW) || 1, pkA = 0; allW.forEach(function (x, i) { if (x > allW[pkA]) pkA = i; });
        it.avgText = 'Most common across the ranch: ' + def.labels[pkA];
        it.stats = [{ k: 'Most common', v: def.labels[pkA] }, { k: 'Share ' + def.labels[pkA].toLowerCase(), v: (100 * allW[pkA] / ta).toFixed(1) + '%' }, { k: 'Blocks', v: String(L.length) }];
        it.key = def.labels.map(function (l, i) { return { label: l, color: def.colors[i], pressed: 'true', fg: '#999999', swOp: 1, cursor: 'default', border: '0', pad: '0', tip: l, pick: function () {} }; });
        tbl = { label: it.rowsCaption, head: [{ t: 'Block' }, { t: 'Variety' }].concat(def.labels.map(function (l) { return { t: l, align: 'right' }; })),
          rows: L.map(function (bk) { var w = ordW(bk, def, null), tw2 = sum(w) || 1; return [{ t: bk.name }, { t: bk.variety, color: '#999999' }].concat(w.map(function (x) { return { t: Math.round(100 * x / tw2) + '%', align: 'right' }; })); }) };
      } else {
        // blocks scope: one row per scanned block of this card
        var isOrd = !!def;
        var vals = L.map(function (bk) { return isOrd ? ordAvg(bk, def, def.mix ? solo : null) : bv(bk, di, solo); });
        var rmx = Math.max.apply(null, vals.concat([0.0001])) * 1.08, avgAll;
        if (isOrd) { var ws = 0, wsum = 0; L.forEach(function (bk, q) { var c = ordCount(bk, def, def.mix ? solo : null); ws += vals[q] * c; wsum += c; }); avgAll = wsum ? ws / wsum : null; }
        else avgAll = U === 'total' ? sum(vals) / vals.length : agg(L, di, solo);
        var vf2 = function (v) { return v == null ? '–' : isOrd ? v.toFixed(1) + ' ' + def.unit : fmt(v); };
        it.isRows = true;
        it.rowsCaption = (isOrd ? 'Average ' + def.title.toLowerCase() : cap(mName) + ' ' + UW) + ', by block';
        it.avgLeft = (100 * (avgAll || 0) / rmx).toFixed(2) + '%';
        it.avgText = 'Ranch ' + (U === 'total' && !isOrd ? 'block average ' : 'average ') + vf2(avgAll);
        it.rows = L.map(function (bk, q) {
          var v = vals[q], segs = [];
          if (isOrd || d.cls.length === 1 || solo != null) segs.push({ w: (100 * v / rmx).toFixed(2) + '%', fill: solo != null ? d.cls[solo][1] : (keyCls ? keyCls[0][1] : d.color), sep: '0' });
          else d.cls.forEach(function (x, ci) { var f = inSM(ci) ? bk.det[di].cls[ci] / (shareOf(bk, di) || 1) : 0; if (f > 0) segs.push({ w: (100 * v * f / rmx).toFixed(2) + '%', fill: x[1], sep: '1px solid #1C1C1C' }); });
          if (segs.length) segs[segs.length - 1].sep = '0';
          var hl = s.hb === bk.b || s.pin === bk.b || act === q;
          return { label: bk.name, sub: bk.variety + ' · ' + self.md(bk.date), segs: segs, val: vf2(v), valColor: '#FFFFFF',
            bg: hl ? 'rgba(255,255,255,0.08)' : 'transparent', pressed: s.pin === bk.b ? 'true' : 'false',
            aria: bk.name + ', ' + bk.variety + ', scanned ' + self.md(bk.date) + ': ' + vf2(v) + (isOrd ? '' : ' ' + UW),
            enter: function () { var c = self.st(); if (c.hover !== q || c.hb !== bk.b) set({ hover: q, hb: bk.b }); },
            pin: function () { set({ pin: self.st().pin === bk.b ? null : bk.b }); } };
        });
        var hiQ = 0, loQ = 0;
        vals.forEach(function (v, q) { if (v > vals[hiQ]) hiQ = q; if (v < vals[loQ]) loQ = q; });
        if (act != null && L[act]) it.stats = [{ k: 'Block', v: L[act].name }, { k: isOrd ? 'Average' : cap(UW), v: vf2(vals[act]) }, { k: 'Vs ranch', v: pct(avgAll, vals[act]) || '0.0%' }];
        else it.stats = [{ k: 'Ranch ' + (U === 'total' && !isOrd ? 'block avg' : 'average'), v: vf2(avgAll) }, { k: 'Highest · ' + L[hiQ].name, v: vf2(vals[hiQ]) }, { k: 'Lowest · ' + L[loQ].name, v: vf2(vals[loQ]) }];
        tbl = { label: it.rowsCaption, head: [{ t: 'Block' }, { t: 'Variety' }, { t: 'Scanned' }, { t: isOrd ? 'Average' : cap(UW), align: 'right' }, { t: 'Vs ranch', align: 'right' }],
          rows: L.map(function (bk, q) { return [{ t: bk.name }, { t: bk.variety, color: '#999999' }, { t: self.md(bk.date), color: '#999999' }, { t: vf2(vals[q]), align: 'right' }, { t: pct(avgAll, vals[q]) || '0.0%', align: 'right', color: '#999999' }]; }) };
      }

      if (!it.stats.length && view === 'count') {
        var hi = null, lo = null;
        L.forEach(function (bk) { var v = bv(bk, di, solo); if (!hi || v > hi.v) hi = { bk: bk, v: v }; if (!lo || v < lo.v) lo = { bk: bk, v: v }; });
        it.stats = [{ k: U === 'total' ? 'Ranch total' : 'Ranch average', v: fmt(agg(L, di, solo)) }, { k: 'Highest · ' + hi.bk.name, v: fmt(hi.v) }, { k: 'Lowest · ' + lo.bk.name, v: fmt(lo.v) }];
      }
      if (NEARh) {
        // near term card: whole values per class (count) or per size bucket (measurements), same chart for every detection
        var nCls = [], nLegend = null, uName = U === 'total' ? 'in total' : UW;
        var seenL = sum(L.map(function (bk) { return bk.seen; })) || 1;
        var conv = function (n) { return U === 'total' ? n : U === 'plant' ? n / seenL : n / seenL / C.spacing; };
        if (view === 'count') {
          d.cls.forEach(function (x, ci) {
            if (!inSM(ci)) return;
            nCls.push({ name: x[0], segs: [{ v: agg(L, di, ci) || 0, color: x[1], name: x[0] }], off: solo != null && solo !== ci, only: solo === ci,
              tog: d.cls.length > 1 ? function () { set({ solo: self.st().solo === ci ? null : ci, bh: null, hover: null }); } : null });
          });
          it.stats = [];
          it.nAxis = cap(d.noun) + ' ' + uName + (nCls.length > 1 ? ', by class' : '');
        } else {
          var nm2 = def.labels.map(function () { return d.cls.map(function () { return 0; }); });
          L.forEach(function (bk) {
            var w = ordW(bk, def, def.mix ? solo : null), t = sum(w) || 1, cnt = ordCount(bk, def, def.mix ? solo : null);
            w.forEach(function (v, i) {
              var m = cnt * v / t;
              if (def.mix) ordSplit(def, i).forEach(function (f, k) { if (solo == null) nm2[i][k] += m * f; else if (k === solo) nm2[i][k] += m; });
              else nm2[i][def.measured != null ? def.measured : 0] += m;
            });
          });
          var segK = d.cls.map(function (_, k) { return k; }).filter(function (k) { return nm2.some(function (r) { return r[k] > 0; }); });
          def.labels.forEach(function (l, i) {
            nCls.push({ name: l, segs: segK.map(function (k) { return { v: conv(nm2[i][k]), color: def.cat ? def.colors[i] : def.mix ? d.cls[k][1] : (keyCls ? keyCls[0][1] : d.color), name: d.cls[k][0] }; }) });
          });
          var tw = sum(nm2.map(sum)), avgM = tw ? sum(nm2.map(function (r, i) { return sum(r) * def.mid[i]; })) / tw : 0;
          var pkN = 0; nm2.forEach(function (r, i) { if (sum(r) > sum(nm2[pkN])) pkN = i; });
          it.stats = def.cat ? [{ k: 'Most common', v: def.labels[pkN] }, { k: 'Measured', v: num(tw) }] : [{ k: 'Average ' + def.title.toLowerCase(), v: avgM.toFixed(1) + ' ' + def.unit }, { k: 'Measured', v: num(tw) }];
          it.nAxis = cap(def.mset && C.crop === 'blueberry' ? d.variety + ' berries' : (def.noun || d.noun)) + ' ' + uName + ', by ' + def.title.toLowerCase() + (def.unit ? ' (' + def.unit + ')' : '');
          nLegend = def.cat ? def.labels.map(function (l, i) { return { label: l, color: def.colors[i] }; }) : def.mix ? segK.map(function (k) { return { label: d.cls[k][0], color: d.cls[k][1], ci: k }; }) : [{ label: keyCls ? keyCls[0][0] : def.title, color: keyCls ? keyCls[0][1] : d.color }];
        }
        nCls.forEach(function (c) { c.v = sum(c.segs.map(function (g) { return g.v; })); });
        var nfm = function (v) { return U === 'total' || v >= 100 ? num(v) : v >= 10 ? v.toFixed(1) : v.toFixed(2); };
        var hiN = s.bh != null && nCls[s.bh] ? s.bh : -1, nmx = niceMax(Math.max.apply(null, nCls.map(function (c) { return c.v; }).concat([0.0001])));
        it.nBars = nCls.map(function (c, i) {
          var dim = c.off || (hiN >= 0 && hiN !== i);
          return { op: dim ? 0.3 : 1, bg: c.only ? 'rgba(255,255,255,0.12)' : (hiN === i ? 'rgba(255,255,255,0.08)' : 'transparent'), pressed: c.only ? 'true' : 'false',
            aria: c.name + ': ' + nfm(c.v) + ' ' + uName,
            segs: c.segs.filter(function (g) { return g.v > 0; }).reverse().map(function (g, j) { return { h: (100 * g.v / nmx).toFixed(2) + '%', color: g.color, sep: j ? '1px solid #1C1C1C' : '0' }; }),
            enter: function () { if (self.st().bh !== i) set({ bh: i }); }, pick: c.tog || function () {} };
        });
        var hcN = hiN >= 0 ? nCls[hiN] : null;
        it.nTipOn = !!hcN; it.nTipName = hcN ? hcN.name : ''; it.nTipVal = hcN ? nfm(hcN.v) : ''; it.nTipColor = hcN ? (hcN.segs.length > 1 ? '#999999' : hcN.segs[0].color) : 'transparent';
        it.nMarkTop = hcN ? (100 - 100 * hcN.v / nmx).toFixed(2) + '%' : '0%';
        it.nMove = function (e) { var host = e.currentTarget, tip = host && host.querySelector ? host.querySelector('[data-ntip]') : null; if (!tip) return; var rc = host.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top, flip = x > rc.width - 150; tip.style.left = (flip ? x - 12 : x + 12) + 'px'; tip.style.top = Math.max(0, y - 30) + 'px'; tip.style.transform = flip ? 'translateX(-100%)' : 'none'; };
        it.nYl = [1, 0.5].map(function (f) { return { top: (100 - f * 100) + '%', t: nfm(nmx * f) }; });
        it.nYlOp = hcN ? 0.25 : 1;
        it.nLeave = function () { if (self.st().bh != null) set({ bh: null }); };
        var mkKey = function (k) {
          var can = !!k.tog, off = !!k.off, only = !!k.only;
          return { label: k.label, color: k.color, pressed: off ? 'false' : 'true', fg: only ? '#FFFFFF' : '#999999', swOp: off ? 0.25 : 1,
            cursor: can ? 'pointer' : 'default', border: can ? '0.5px solid #4D4D4D' : '0', pad: can ? '2px 8px' : '0',
            tip: can ? (only ? 'Show all again' : 'Show only ' + k.label) : k.label, pick: k.tog || function () {} };
        };
        it.key = (nLegend ? nLegend.map(function (k) {
          var ci = k.ci; if (ci == null || !def || !def.mix) return k;
          return { label: k.label, color: k.color, off: solo != null && solo !== ci, only: solo === ci, tog: function () { set({ solo: self.st().solo === ci ? null : ci, bh: null }); } };
        }) : nCls.map(function (c) { return { label: c.name, color: c.segs[0].color, off: c.off, only: c.only, tog: c.tog }; })).map(mkKey);
        it.isNear = true; it.isBars = false; it.isRows = false;
        var multi = nCls.length && nCls[0].segs.length > 1, first = view === 'count' ? 'Class' : 'Size';
        var uCol = U === 'total' ? 'Total' : U === 'plant' ? 'Per plant' : 'Per meter';
        if (multi) {
          tbl = { label: it.nAxis, head: [{ t: first }].concat(nCls[0].segs.map(function (g) { return { t: g.name, align: 'right' }; })).concat([{ t: U === 'total' ? 'Total' : 'All', align: 'right' }]),
            rows: nCls.map(function (c) { return [{ t: c.name, color: '#999999' }].concat(c.segs.map(function (g) { return { t: nfm(g.v), align: 'right' }; })).concat([{ t: nfm(c.v), align: 'right' }]); }) };
        } else {
          var tsN = sum(nCls.map(function (c) { return c.v; }));
          tbl = { label: it.nAxis, head: [{ t: first }, { t: uCol, align: 'right' }].concat(nCls.length > 1 ? [{ t: 'Share', align: 'right' }] : []),
            rows: nCls.map(function (c) { return [{ t: c.name, color: '#999999' }, { t: nfm(c.v), align: 'right' }].concat(nCls.length > 1 ? [{ t: Math.round(100 * c.v / (tsN || 1)) + '%', align: 'right' }] : []); }) };
          if (nCls.length > 1) tbl.rows.push([{ t: 'All' }, { t: nfm(tsN), align: 'right' }, { t: '100%', align: 'right' }]);
        }
      }
      it.isNear = !!it.isNear && !s.tbl;
      if (s.tbl && tbl) {
        it.isBars = false; it.isRows = false; it.isTable = true;
        var n = tbl.head.length;
        it.tableLabel = tbl.label;
        it.tableCols = 'minmax(0, 1.4fr) repeat(' + (n - 1) + ', minmax(0, 1fr))';
        it.tableHead = tbl.head.map(function (h) { return { t: h.t, align: h.align || 'left' }; });
        it.tableRows = tbl.rows.map(function (r) { return { cells: r.map(function (c) { return { t: c.t, align: c.align || 'left', color: c.color || '#FFFFFF' }; }) }; });
      }
      it.hasStats = it.stats.length > 0;
      it.keyRow = !it.isTable && it.key.length > 0;
      it.showNote = notes.length > 0; it.note = notes.join(' ');
    });

    // map: whole blocks coloured; all detections while every card is collapsed, the open card otherwise
    var allDet = openIdx == null;
    var md0 = allDet ? null : C.cards[openIdx];
    var mdef = null, msolo = null;
    if (!allDet) {
      if (s.view !== 'count' && md0.defs[s.view] && !md0.defs[s.view].cat) mdef = Object.assign({}, md0.defs[s.view], { det: defDet(md0.defs[s.view], openIdx) });
      var canS = md0.cls.length > 1 && (!mdef || mdef.mix);
      msolo = canS && s.solo != null && s.solo < md0.cls.length ? s.solo : null;
    }
    var mapVal = function (bk) {
      if (allDet) {
        var t = 0, any = false;
        C.cards.forEach(function (c, ci) { if (!(c.hidden ? varOK(c) && !anyStage : visCard(c))) return; var v = bv(bk, ci, null); if (v != null) { t += v; any = true; } });
        return any ? t : null;
      }
      if (mdef) return ordAvg(bk, mdef, mdef.mix ? msolo : null);
      return bv(bk, openIdx, msolo);
    };
    var mvals = S.map(mapVal).filter(function (v) { return v != null; });
    var mlo = mvals.length ? Math.min.apply(null, mvals) : 0, mhi = mvals.length ? Math.max.apply(null, mvals) : 1;
    if (mhi - mlo < 1e-9) mhi = mlo + 1;
    var mColor = allDet ? null : (msolo != null ? md0.cls[msolo][1] : (mdef && mdef.measured != null ? md0.cls[mdef.measured][1] : (mdef && mdef.color) || md0.color)), RP = this.ramp(mColor);
    var mUnitShort = mdef ? ' ' + mdef.unit : U === 'plant' ? ' / plant' : U === 'meter' ? ' / m' : '';
    var mFmt = function (v) { return mdef ? v.toFixed(1) : U === 'total' ? compact(v) : fmt(v); };
    var mNoun = allDet ? 'all detections' : (msolo != null ? md0.cls[msolo][0].toLowerCase() + ' ' + md0.noun : md0.noun);
    var blocks = D.blocks.map(function (bk) {
      var xs = bk.poly.map(function (p) { return p[0]; }), ys = bk.poly.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), w = x1 - x0, hh = y1 - y0;
      var rel = bk.poly.map(function (p) { return [(p[0] - x0) / w * 100, (p[1] - y0) / hh * 100]; });
      var cx = sum(rel.map(function (p) { return p[0]; })) / rel.length, cy = sum(rel.map(function (p) { return p[1]; })) / rel.length;
      var on = s.hb === bk.b, pinned = s.pin === bk.b;
      var o = { x: x0 + '%', y: y0 + '%', w: w + '%', h: hh + '%', cx: cx.toFixed(1) + '%', cy: cy.toFixed(1) + '%',
        clip: 'polygon(' + rel.map(function (p) { return p[0].toFixed(2) + '% ' + p[1].toFixed(2) + '%'; }).join(', ') + ')',
        path: 'M' + rel.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join(' L') + ' Z',
        l1: bk.name, l2: '', l2u: '', l2w: 600, l2c: '#FFFFFF', hasLabel: true, showMeta: false, meta: '',
        // hovered block's label lifts; the others shrink back while something is hovered
        z: on || pinned ? 5 : 1, labZ: 1, labLift: on ? '-6px' : '0px', labPad: on || pinned ? '6px 10px' : '3px 8px',
        labScale: s.hb != null && !on ? 0.8 : 1, labOp: s.hb != null && !on && !pinned ? 0.6 : 1,
        stroke: pinned || on ? '#FFFFFF' : 'rgba(255,255,255,0.32)', sw: pinned ? 2.5 : on ? 2 : 1, pressed: pinned ? 'true' : 'false', tip: bk.name + ' · ' + bk.variety,
        enter: function () { if (self.st().hb !== bk.b) set({ hb: bk.b }); },
        pick: function () { set({ pin: self.st().pin === bk.b ? null : bk.b, menu: null }); } };
      if (!bk.scanned) {
        // no scans in this window: boundary only
        var lastD = null;
        for (var ld = Math.min(E - 7, 0); ld >= E - 7 - 20; ld--) if (self.scanOn(bk.b, ld)) { lastD = ld; break; }
        var lastTxt = lastD == null ? 'No earlier scans' : 'Last scanned ' + self.md(self.dayDate(lastD));
        o.fill = 'rgba(0,0,0,0.25)'; o.hasLabel = on || pinned;
        o.l2 = lastTxt; o.l2w = 400; o.l2c = '#BFBFBF';
        o.aria = bk.name + ', ' + bk.variety + ': no scans between ' + self.wkLabel(E) + '. ' + lastTxt;
        return o;
      }
      var v = inF(bk) ? mapVal(bk) : null;
      if (v == null) {
        o.fill = 'rgba(255,255,255,0.03)'; o.l2 = bk.variety; o.l2w = 400; o.l2c = '#999999';
        o.aria = bk.name + ', ' + bk.variety + ': not part of ' + (!inF(bk) ? 'the variety filter' : md0 ? md0.name : 'the selected stages');
      } else {
        // value colour plus a subtle repeating dot texture
        o.base = self.rampAt(RP, (v - mlo) / (mhi - mlo));
        o.fill = 'radial-gradient(rgba(0,0,0,0.22) 0.9px, transparent 1.3px) 0 0 / 6px 6px, ' + o.base;
        o.l2 = mFmt(v); o.l2u = mUnitShort;
        o.aria = bk.name + ', ' + bk.variety + ': ' + mFmt(v) + mUnitShort + ' ' + mNoun + ', ' + Math.round(bk.cov * 100) + '% of block scanned on ' + self.md(bk.date);
      }
      o.showMeta = on || pinned;
      o.meta = Math.round(bk.cov * 100) + '% scanned · ' + self.md(bk.date);
      return o;
    });
    var lgName = mdef ? 'Average ' + mdef.title.toLowerCase() + ' (' + mdef.unit + ')' : cap(mNoun) + ' ' + UW;

    // calendar: pick a start day; the window covers 7 days (clamped to today)
    var TD = this.today(), endD = this.dayDate(E);
    var mBase = new Date(endD.getFullYear(), endD.getMonth() + s.cm, 1, 12);
    var lead = (mBase.getDay() + 6) % 7, dim = new Date(mBase.getFullYear(), mBase.getMonth() + 1, 0, 12).getDate();
    var winFor = function (start) { var e2 = Math.min(start + 6, TD); return e2; };
    var preview = s.ch != null, bE = preview ? winFor(s.ch) : E, bS = bE - 6;
    var cntIn = function (e2) { var n = 0; for (var b = 0; b < 11; b++) if (self.scanIn(b, e2) != null && (!s.vf || s.vf.indexOf(C.blockVar[b]) >= 0)) n++; return n; };
    var day0 = this.dayDate(0).getTime();
    var calDays = [];
    for (var i = 0; i < lead; i++) calDays.push({ isDay: false, isFuture: false, band: 'transparent', bandR: '0', n: '' });
    for (var dd = 1; dd <= dim; dd++) (function (dd) {
      var dt = new Date(mBase.getFullYear(), mBase.getMonth(), dd, 12), n = Math.round((dt.getTime() - day0) / 864e5), col = (lead + dd - 1) % 7;
      if (n > TD) { calDays.push({ isDay: false, isFuture: true, band: 'transparent', bandR: '0', n: String(dd) }); return; }
      var inB = n >= bS && n <= bE, isS = n === bS, isE = n === bE, endP = (isS || isE) && !preview;
      var Lr = inB && (isS || col === 0 || dd === 1), Rr = inB && (isE || col === 6 || dd === dim);
      var anyScan = false; for (var b = 0; b < 11; b++) if (self.scanOn(b, n)) anyScan = true;
      calDays.push({ isDay: true, isFuture: false, n: String(dd),
        band: inB ? (preview ? 'rgba(255,255,255,0.08)' : 'rgba(130,187,65,0.18)') : 'transparent',
        bandR: (Lr ? 8 : 0) + 'px ' + (Rr ? 8 : 0) + 'px ' + (Rr ? 8 : 0) + 'px ' + (Lr ? 8 : 0) + 'px',
        bg: endP ? '#82BB41' : (preview && (isS || isE) ? '#404040' : 'transparent'), fg: endP ? '#161616' : '#FFFFFF', weight: endP ? 600 : 400,
        dot: anyScan ? (endP ? '#161616' : '#999999') : 'transparent',
        pressed: inB && !preview ? 'true' : 'false',
        aria: self.md(dt) + (anyScan ? ', has scans' : '') + '. Select to show ' + self.wkLabel(winFor(n)),
        enter: function () { if (self.st().ch !== n) set({ ch: n }); },
        pick: function () { set({ e: winFor(n), ch: null, cm: 0, hover: null }); } });
    })(dd);
    var calMonth = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][mBase.getMonth()] + ' ' + mBase.getFullYear();

    // header menus
    var tog = function (m) { return function () { set({ menu: self.st().menu === m ? null : m, cm: 0, ch: null }); }; };
    var opt = function (label, meta, on, pick, fg) { return { label: label, meta: meta, pressed: on ? 'true' : 'false', bg: on ? '#333333' : 'transparent', weight: on ? 500 : 400, fg: fg || '#FFFFFF', pick: pick }; };
    var ranchOpts = this.crops().map(function (_, r) { var c = self.cfg(r); return opt(c.name, c.cropName, r === s.r, function () { set({ r: r, menu: null, open: undefined, view: 'count', solo: null, vf: null, sf: null, pin: null, hb: null, hover: null, tbl: false }); }); });
    var blockOpts = [opt('All blocks', 'Ranch summary', s.pin == null, function () { set({ pin: null, menu: null }); })].concat(D.blocks.map(function (bk) {
      return opt(bk.name + ' · ' + bk.variety, bk.scanned ? 'Scanned ' + self.md(bk.date) : 'No scans in window', s.pin === bk.b, function () { set({ pin: bk.b, menu: null }); }, bk.scanned ? '#FFFFFF' : '#999999');
    }));
    var unitOpts = [['plant', 'Per plant', 'Average per plant'], ['meter', 'Per meter', 'Average per meter of row'], ['total', 'Total', 'All detections']].map(function (u) { return opt(u[1], u[2], s.unit === u[0], function () { set({ unit: u[0], menu: null, hover: null }); }); });
    var scopes = [['ranch', 'Ranch'], ['blocks', 'Blocks']].map(function (o) { var on = s.scope === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', cls: on ? 'ui-default' : 'ui-seg', fg: on ? '#FFFFFF' : '#999999', pick: function () { set({ scope: o[0], hover: null }); } }; });
    // stage filter: one list per card with stages (each blueberry variety has its own), nothing picked by default
    var nSel = 0;
    var stageGroups = C.cards.map(function (c, ci) { return { c: c, ci: ci }; }).filter(function (o) { return o.c.cls.length > 1 && varOK(o.c); }).map(function (o, gi) {
      var sel = (s.sf && s.sf[o.c.id]) || [];
      nSel += sel.length;
      return { label: o.c.name, meta: sel.length ? sel.length + ' of ' + o.c.cls.length : 'All', sep: gi ? '1px solid #333333' : '0',
        opts: o.c.cls.map(function (x, k) {
          var on = sel.indexOf(k) >= 0;
          return { label: x[0], color: x[1], pressed: on ? 'true' : 'false', boxBorder: on ? '#82BB41' : '#666666', boxBg: on ? '#82BB41' : 'transparent', checkVis: on ? 'visible' : 'hidden',
            pick: function () {
              var cur = Object.assign({}, self.st().sf || {}), list = (cur[o.c.id] || []).slice();
              list = on ? list.filter(function (q) { return q !== k; }) : list.concat([k]).sort();
              if (list.length) cur[o.c.id] = list; else delete cur[o.c.id];
              set({ sf: Object.keys(cur).length ? cur : null, solo: null, hover: null });
            } };
        }) };
    });
    var varOpts = vNames.map(function (v) {
      var on = !s.vf || s.vf.indexOf(v) >= 0;
      return { label: v, meta: D.blocks.filter(function (bk) { return bk.variety === v; }).length + ' blocks · ' + D.blocks.filter(function (bk) { return bk.variety === v && bk.scanned; }).length + ' scanned', pressed: on ? 'true' : 'false', bg: 'transparent',
        boxBorder: on ? '#82BB41' : '#666666', boxBg: on ? '#82BB41' : 'transparent', checkVis: on ? 'visible' : 'hidden',
        pick: function () {
          var cur = self.st().vf || vNames.slice(), nx = on ? cur.filter(function (x) { return x !== v; }) : cur.concat([v]);
          set({ vf: nx.length === vNames.length ? null : nx, hover: null, solo: null });
        } };
    });

    var PWc = s.big ? 'min(760px, calc(100% - 32px))' : 'min(500px, calc(100% - 32px))';
    var seenAll = sum(S.map(function (bk) { return bk.seen; })), haAll = sum(S.map(function (bk) { return bk.area; }));
    var pinBk = s.pin != null ? D.blocks[s.pin] : null, pinSub = '';
    if (pinBk) {
      if (!pinBk.scanned) pinSub = 'No scans between ' + this.wkLabel(E);
      else { var pv = inF(pinBk) ? mapVal(pinBk) : null; pinSub = 'Scanned ' + this.md(pinBk.date) + ' · ' + Math.round(pinBk.cov * 100) + '% of ' + pinBk.area.toFixed(1) + ' ha' + (pv == null ? '' : ' · ' + mFmt(pv) + mUnitShort + ' ' + (mdef ? '' : mNoun)); }
    }

    return {
      navExpanded: false, navUploads: 3, navGo: navigateSection,
      ranchName: C.name, cropName: C.cropName,
      toggleRanch: tog('ranch'), toggleBlock: tog('block'), toggleDate: tog('date'), toggleUnit: tog('unit'), toggleVar: tog('var'),
      ranchExpanded: s.menu === 'ranch' ? 'true' : 'false', blockExpanded: s.menu === 'block' ? 'true' : 'false', dateExpanded: s.menu === 'date' ? 'true' : 'false', unitExpanded: s.menu === 'unit' ? 'true' : 'false', varExpanded: s.menu === 'var' ? 'true' : 'false',
      mRanch: s.menu === 'ranch', mBlock: s.menu === 'block', mDate: s.menu === 'date', mUnit: s.menu === 'unit', mVar: s.menu === 'var',
      ranchOpts: ranchOpts, blockOpts: blockOpts, unitOpts: unitOpts, varOpts: varOpts, scopes: scopes,
      menuOpen: !!s.menu, closeMenu: function () { set({ menu: null, ch: null }); },
      weekLabel: this.wkLabel(E),
      calMonth: calMonth, calDays: calDays, calDow: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(function (t) { return { t: t }; }),
      calPrev: function () { set({ cm: self.st().cm - 1, ch: null }); }, calNext: function () { set({ cm: self.st().cm + 1, ch: null }); },
      calLeave: function () { if (self.st().ch != null) set({ ch: null }); },
      calLast7: function () { set({ e: TD, ch: null, cm: 0, hover: null }); },
      calRange: this.wkLabel(bE) + (preview ? '' : ' · 7 days'),
      calCaption: cntIn(bE) + ' of 11 blocks scanned' + (preview ? '. Select to show this window.' : '. Select a start day to move the 7-day window. Dots mark days with scans.'),
      unitButton: U === 'plant' ? 'Per plant' : U === 'meter' ? 'Per meter' : 'Total',
      varValue: !s.vf ? 'All' : s.vf.length === 1 ? s.vf[0] : s.vf.length + ' of ' + vNames.length, varBorder: s.vf ? '#999999' : '#4D4D4D',
      togglePanelMenu: tog('pmenu'), mPanelMenu: s.menu === 'pmenu', panelMenuExpanded: s.menu === 'pmenu' ? 'true' : 'false',
      panelMenuBg: s.menu === 'pmenu' ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent',
      phaseNote: NEAR ? 'Near term: whole values per detection. Distributions arrive later.' : 'Long term: distributions for every detection.',
      phaseOpts: [['near', 'Near term'], ['long', 'Long term']].map(function (o) {
        var on = s.phase === o[0];
        return { label: o[1], pressed: on ? 'true' : 'false', bg: on ? 'linear-gradient(180deg, #404040 0%, #333333 100%)' : 'transparent', fg: on ? '#FFFFFF' : '#999999', weight: on ? 600 : 400,
          pick: function () { set({ phase: o[0], open: null, view: 'count', solo: null, bh: null, hover: null, tbl: false }); } };
      }),
      hasStage: stageGroups.length > 0, stageGroups: stageGroups, toggleStage: tog('stage'), mStage: s.menu === 'stage', stageExpanded: s.menu === 'stage' ? 'true' : 'false',
      stageValue: nSel ? nSel + ' selected' : 'All', stageBorder: nSel ? '#999999' : '#4D4D4D', stageCanReset: nSel > 0, stageReset: function () { set({ sf: null, solo: null }); },
      varCanReset: !!s.vf, varReset: function () { set({ vf: null, solo: null }); },
      toggleMin: function () { set({ min: !self.st().min, menu: null }); }, minLabel: s.min ? 'Expand summary' : 'Collapse summary', bodyExpanded: s.min ? 'false' : 'true',
      toggleBig: function () { set({ big: !self.st().big }); }, bigPressed: s.big ? 'true' : 'false', bigLabel: s.big ? 'Narrow the panel' : 'Widen the panel',
      showBody: !s.min, showMinLine: s.min, minLine: S.length + ' of 11 blocks · ' + this.wkLabel(E), headPadB: s.min ? '20px' : '16px',
      panelW: s.min ? 'auto' : PWc,
      mapLeft: s.min ? '48px' : 'calc(' + PWc + ' + 56px)', mapTop: s.min ? '150px' : '80px',
      filterLeft: s.min ? 'auto' : 'calc(' + PWc + ' + 32px)', filterRight: s.min ? '80px' : 'auto',
      mapAria: C.name + ' block map, coloured by ' + lgName,
      blocks: blocks, leaveMap: function () { if (self.st().hb != null) set({ hb: null }); },
      legendTitle: lgName, legendRamp: 'linear-gradient(90deg, ' + this.rgb(RP.lo) + ', ' + this.rgb(RP.mid) + ', ' + this.rgb(RP.hi) + ')',
      legendLo: mvals.length ? mFmt(mlo) + mUnitShort : '–', legendHi: mvals.length ? mFmt(mhi) + mUnitShort : '–',
      hasPin: !!pinBk, pinLabel: pinBk ? pinBk.name + ' · ' + pinBk.variety : '', pinSub: pinSub, clearPin: function () { set({ pin: null }); },
      isEmpty: !S.length, emptyText: (s.vf ? 'None of the selected varieties were' : 'No blocks were') + ' scanned between ' + this.wkLabel(E) + '. Pick another 7-day window.',
      items: items, leave: function () { var c = self.st(); if (c.hover != null || c.hb != null) set({ hover: null, hb: null }); },
      footBlocks: S.length + ' of 11 blocks scanned', footPlants: num(seenAll) + ' plants seen',
      footBlocksTip: S.length + ' of 11 blocks scanned, ' + this.wkLabel(E), footPlantsTip: num(seenAll) + ' plants seen across scanned blocks',
      showTools: true, showPalette: true, footArea: haAll.toFixed(1) + ' ha scanned'
    };
  }
}
