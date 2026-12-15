"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { COMPANIES, cropsForCustomer, type Company } from "@/lib/navigation";
import {
  iconHex, seedKeys, seedMembers, seedNotify, seedRanches, seedVarieties,
  type ApiKey, type Member, type Ranch, type SignInMethod, type Variety,
} from "./data";
import { defaultPrefs, PRESETS, systemFor, type Prefs } from "./units";

export type ConfirmTarget =
  | { type: "ranch"; id: string; label: string; count: number }
  | { type: "block"; id: string; ranchId: string; label: string; ranchName: string }
  | { type: "variety"; id: string; label: string; count: number }
  | { type: "member"; id: string; label: string }
  | { type: "key"; id: string; label: string };

/** Which small modal is open, if any. Each carries what it is editing. */
export type DialogState =
  | { kind: "member"; editing?: Member }
  | { kind: "ranch"; editing?: Ranch }
  | { kind: "block"; ranchId: string; blockId?: string }
  | { kind: "moveBlock"; ranchId: string; blockId: string }
  | { kind: "companyName" }
  | { kind: "variety"; editing?: Variety }
  | { kind: "key" }
  | { kind: "phone" }
  | { kind: "companyCode" }
  | { kind: "customColor" }
  | null;

/** A company as the settings and the navigation company switcher both see it. */
export interface CompanyRecord { id: string; name: string; code: string; color: string; customHex: string | null }
export type CompanyDetails = Omit<CompanyRecord, "id">;

const SEED_COLORS: Record<string, string> = { MM: "green", BV: "purple", SC: "orange", BR: "blue", DM: "cyan", AV: "pink" };
const seedCompanies: CompanyRecord[] = COMPANIES.map((c) => ({ id: c.code, name: c.label, code: c.code, color: SEED_COLORS[c.code] ?? "green", customHex: null }));
const COMPANIES_KEY = "nav-companies";
const CURRENT_KEY = "nav-company";

export interface Toggles { sessionData: boolean; ai: boolean; insights: boolean; mapSummary: boolean; mcp: boolean }

function useSettingsState(initialSignIn: SignInMethod) {
  const [prefs, setPrefs] = useState<Prefs>(defaultPrefs);
  const [toggles, setToggles] = useState<Toggles>({ sessionData: false, ai: false, insights: false, mapSummary: false, mcp: false });
  const [notify, setNotify] = useState(seedNotify);
  const [members, setMembers] = useState<Member[]>(seedMembers);
  const [ranches, setRanches] = useState<Ranch[]>(seedRanches);
  const [varieties, setVarieties] = useState<Variety[]>(seedVarieties);
  const [keys, setKeys] = useState<ApiKey[]>(seedKeys);
  const [companies, setCompanies] = useState<CompanyRecord[]>(seedCompanies);
  const [currentId, setCurrentId] = useState(seedCompanies[0].id);
  const [openRanches, setOpenRanches] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);
  const [phone, setPhone] = useState("+1 555 014 2368");
  const [signIn, setSignIn] = useState<SignInMethod>(initialSignIn);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [confirm, setConfirm] = useState<ConfirmTarget | null>(null);

  // The navigation and the settings share one company record, so edits show in the sidebar straight away.
  // Kept in localStorage so the demo survives moving between pages, each of which mounts its own sidebar.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(COMPANIES_KEY) ?? "null") as CompanyRecord[] | null;
      if (Array.isArray(saved)) setCompanies((cur) => cur.map((c) => ({ ...c, ...saved.find((s) => s.id === c.id) })));
      const id = window.localStorage.getItem(CURRENT_KEY);
      if (id && seedCompanies.some((c) => c.id === id)) setCurrentId(id);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies));
      window.localStorage.setItem(CURRENT_KEY, currentId);
    } catch {}
  }, [hydrated, companies, currentId]);

  const current = companies.find((c) => c.id === currentId) ?? companies[0];
  const company: CompanyDetails = { name: current.name, code: current.code, color: current.color, customHex: current.customHex };
  // The code can be edited in Settings, so the crops follow the company id, which never changes.
  const crops = useMemo(() => cropsForCustomer(current.id), [current.id]);

  /** Update the company that is currently selected in the navigation. */
  function setCompany(update: (c: CompanyDetails) => CompanyDetails) {
    setCompanies((cs) => cs.map((c) => (c.id === current.id ? { ...c, ...update({ name: c.name, code: c.code, color: c.color, customHex: c.customHex }) } : c)));
  }

  const navCompanies = useMemo<Company[]>(
    () => companies.map((c) => ({ code: c.code, label: c.name, color: iconHex(c.color, c.customHex) })),
    [companies],
  );

  function selectCompany(code: string) {
    const next = companies.find((c) => c.code === code);
    if (next) setCurrentId(next.id);
  }

  /** Set one preference. Changing a single unit re-derives the unit system; picking a system applies its preset. */
  function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
    setPrefs((p) => {
      if (key === "units") {
        const preset = value === "metric" || value === "imperial" ? PRESETS[value as "metric" | "imperial"] : {};
        return { ...p, units: value as Prefs["units"], ...preset } as Prefs;
      }
      const next = { ...p, [key]: value } as Prefs;
      if (key === "distance" || key === "size" || key === "length" || key === "area") next.units = systemFor(next);
      return next;
    });
  }

  /** Blocks per variety name, used for the Varieties table and remove warnings. */
  const varietyUsage = useMemo(() => {
    const u: Record<string, number> = {};
    ranches.forEach((r) => r.blocks.forEach((b) => { if (b.variety) u[b.variety] = (u[b.variety] || 0) + 1; }));
    return u;
  }, [ranches]);

  function runConfirm(t: ConfirmTarget) {
    if (t.type === "ranch") setRanches((rs) => rs.filter((r) => r.id !== t.id));
    if (t.type === "block") setRanches((rs) => rs.map((r) => (r.id === t.ranchId ? { ...r, blocks: r.blocks.filter((b) => b.id !== t.id) } : r)));
    if (t.type === "member") setMembers((ms) => ms.filter((m) => m.id !== t.id));
    if (t.type === "key") setKeys((ks) => ks.filter((k) => k.id !== t.id));
    if (t.type === "variety") {
      setVarieties((vs) => vs.filter((v) => v.id !== t.id));
      // Blocks keep their crop but lose the removed variety.
      setRanches((rs) => rs.map((r) => ({ ...r, blocks: r.blocks.map((b) => (b.variety === t.label ? { ...b, variety: "" } : b)) })));
    }
    setConfirm(null);
  }

  return {
    prefs, setPref, toggles, setToggles, notify, setNotify,
    members, setMembers, ranches, setRanches, varieties, setVarieties, keys, setKeys,
    company, crops, ready: hydrated, setCompany, companies, navCompanies, selectCompany, openRanches, setOpenRanches, phone, setPhone, signIn, setSignIn,
    dialog, setDialog, confirm, setConfirm, runConfirm, varietyUsage,
  };
}

export type SettingsStore = ReturnType<typeof useSettingsState>;
const Ctx = createContext<SettingsStore | null>(null);

export function SettingsProvider({ children, signIn = "password" }: { children: ReactNode; signIn?: SignInMethod }) {
  const store = useSettingsState(signIn);
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useSettings(): SettingsStore {
  const s = useContext(Ctx);
  if (!s) throw new Error("useSettings must be used inside <SettingsProvider>");
  return s;
}

let seq = 0;
export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${++seq}`;

export function newApiKey(): string {
  const h = "0123456789abcdef"; let out = "";
  for (let i = 0; i < 32; i++) out += h[Math.floor(Math.random() * 16)];
  return "blf_" + out;
}
export const maskKey = (k: string) => (k ? "blf_••••••••" + k.slice(-4) : "");

export async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
  }
}
