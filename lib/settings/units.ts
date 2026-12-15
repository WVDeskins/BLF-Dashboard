import type { Point } from "./data";

export interface Prefs {
  theme: string; home: string; navBar: string; maps: string;
  lang: string; value: string; date: string; tz: string;
  units: "metric" | "imperial" | "custom";
  distance: "m" | "ft";
  size: "mm" | "in_dec" | "in_frac";
  area: "ha" | "ac";
  length: "cm" | "m" | "mm" | "in";
  number: "comma" | "dot" | "space";
}

export const defaultPrefs: Prefs = {
  theme: "dark", home: "recent", navBar: "open", maps: "same",
  lang: "en", value: "plant", date: "ymd", tz: "pt",
  units: "metric", distance: "m", size: "mm", area: "ha", length: "m", number: "comma",
};

export const PRESETS = {
  metric: { distance: "m", size: "mm", length: "m", area: "ha" },
  imperial: { distance: "ft", size: "in_frac", length: "in", area: "ac" },
} as const;

/** Unit system name that matches the individual units, or "custom". */
export function systemFor(p: Pick<Prefs, "distance" | "size" | "length" | "area">): Prefs["units"] {
  for (const key of ["metric", "imperial"] as const) {
    const pr = PRESETS[key];
    if (pr.distance === p.distance && pr.size === p.size && pr.length === p.length && pr.area === p.area) return key;
  }
  return "custom";
}

export function fmtNum(n: number, dec: number, number: Prefs["number"]): string {
  const seps = number === "dot" ? { g: ".", d: "," } : number === "space" ? { g: " ", d: "," } : { g: ",", d: "." };
  const [whole, frac = ""] = Number(n).toFixed(dec).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, seps.g);
  const trimmed = frac.replace(/0+$/, "");
  return trimmed ? grouped + seps.d + trimmed : grouped;
}

const LEN = {
  cm: { f: 100, d: 0, abbr: "cm", word: "centimeters" },
  m: { f: 1, d: 2, abbr: "m", word: "meters" },
  mm: { f: 1000, d: 0, abbr: "mm", word: "millimeters" },
  in: { f: 39.3701, d: 1, abbr: "in", word: "inches" },
} as const;

export function lengthUnit(p: Prefs) { return LEN[p.length]; }

/** Meters (stored) -> number string in the chosen length unit, for form inputs. */
export function toLen(m: string, p: Prefs): string {
  const x = parseFloat(m); const li = LEN[p.length];
  if (isNaN(x)) return "";
  const k = Math.pow(10, li.d);
  return String(Math.round(x * li.f * k) / k);
}
/** Form input in the chosen length unit -> meters string for storage. */
export function fromLen(u: string, p: Prefs): string {
  const x = parseFloat(u); return isNaN(x) ? "" : String(x / LEN[p.length].f);
}
export function lenText(m: string, p: Prefs): string {
  const x = parseFloat(m); const li = LEN[p.length];
  return isNaN(x) ? "" : `${fmtNum(x * li.f, li.d, p.number)} ${li.abbr}`;
}

export function sizeText(mm: number, p: Prefs): string {
  if (p.size === "in_dec") return `${fmtNum(mm / 25.4, 1, p.number)} in`;
  if (p.size === "in_frac") {
    const inch = mm / 25.4; let whole = Math.floor(inch); let eighths = Math.round((inch - whole) * 8);
    if (eighths === 8) { whole += 1; eighths = 0; }
    let num = eighths, den = 8;
    while (num && num % 2 === 0) { num /= 2; den /= 2; }
    const frac = eighths ? `${whole ? " " : ""}${num}/${den}` : "";
    return `${whole || (eighths ? "" : "0")}${frac} in`;
  }
  return `${fmtNum(mm, 0, p.number)} mm`;
}

export function distanceText(m: number, p: Prefs): string {
  return p.distance === "ft" ? `${fmtNum(m * 3.28084, 0, p.number)} ft` : `${fmtNum(m, 0, p.number)} m`;
}

/** The boundary map is a placeholder, so it uses an assumed scale. */
export const MAP_M_PER_UNIT = 0.6;
export function areaM2(pts: Point[]): number {
  if (pts.length < 3) return 0;
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    a += pts[i][0] * pts[j][1] - pts[j][0] * pts[i][1];
  }
  return (Math.abs(a) / 2) * MAP_M_PER_UNIT * MAP_M_PER_UNIT;
}
export function areaFromHa(ha: number, p: Prefs): string {
  return p.area === "ac" ? `${fmtNum(ha * 2.47105, 1, p.number)} ac` : `${fmtNum(ha, 1, p.number)} ha`;
}
export function areaText(pts: Point[], p: Prefs): string { return areaFromHa(areaM2(pts) / 10000, p); }

export function fmtDate(y: number, m: number, d: number, p: Prefs): string {
  const mm = String(m).padStart(2, "0"), dd = String(d).padStart(2, "0");
  if (p.date === "mdy") return `${mm}/${dd}/${y}`;
  if (p.date === "dmy") return `${dd}/${mm}/${y}`;
  return `${y}/${mm}/${dd}`;
}

// Polygon helpers for SVG
export const polyPoints = (pts: Point[]) => pts.map((p) => `${p[0]},${p[1]}`).join(" ");
export const polyPath = (pts: Point[]) => (pts.length ? "M" + pts.map((p) => `${p[0]} ${p[1]}`).join(" L") + " Z" : "");
export const dotsPath = (pts: Point[]) => pts.map((p) => `M${p[0]} ${p[1]} h0`).join(" ");

// Color helpers
export function normHex(h: string): string | null {
  let x = String(h || "").trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(x)) x = x.split("").map((c) => c + c).join("");
  return /^[0-9a-fA-F]{6}$/.test(x) ? "#" + x.toUpperCase() : null;
}
export function contrastWithWhite(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const L = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return 1.05 / (L + 0.05);
}
