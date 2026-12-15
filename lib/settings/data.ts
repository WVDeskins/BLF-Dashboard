// Types and sample data for the settings mockup. Everything here is placeholder
// content; swap it for real API data when wiring this up.

import { BRAND } from "@/lib/brand";

export type Point = [number, number]; // map units, 1000 x 600 canvas

export type Role = "admin" | "editor" | "viewer";
export interface Member { id: string; name: string; email: string; role: Role }
export interface Block { id: string; name: string; crop: string; variety: string; plant: string; row: string; boundary: Point[] } // spacing stored in meters
export interface Ranch { id: string; name: string; blocks: Block[] }
export interface Variety { id: string; name: string; crop: string }
export interface ApiKey { id: string; name: string; full: string }
export type SignInMethod = "password" | "google" | "both";

export const CROPS = ["Citrus", "Blueberry"];

export const ROLES: { value: Role; label: string; desc: string }[] = [
  { value: "admin", label: "Admin", desc: "Can change company details." },
  { value: "editor", label: "Editor", desc: "Can update block and variety details." },
  { value: "viewer", label: "Viewer", desc: "Can view data only." },
];

export const seedMembers: Member[] = [
  { id: "ja", name: "Jordan Avery", email: "jordan.avery@cedarcreek.example", role: "admin" },
  { id: "pn", name: "Priya Nair", email: "priya.nair@cedarcreek.example", role: "editor" },
  { id: "mr", name: "Mateo Ruiz", email: "mateo.ruiz@cedarcreek.example", role: "viewer" },
];

export const seedRanches: Ranch[] = [
  {
    id: "nr", name: "North Ridge", blocks: [
      { id: "nr1", name: "Block 1", crop: "Citrus", variety: "Cara Cara", plant: "4.5", row: "6.5", boundary: [[120, 90], [460, 70], [480, 300], [140, 330]] },
      { id: "nr2", name: "Block 2", crop: "Citrus", variety: "Tango", plant: "4.5", row: "6.5", boundary: [[520, 80], [860, 110], [840, 340], [500, 310]] },
      { id: "nr3", name: "Block 3", crop: "Citrus", variety: "Cara Cara", plant: "5", row: "7", boundary: [] },
    ],
  },
  {
    id: "rb", name: "River Bend", blocks: [
      { id: "rb1", name: "East field", crop: "Blueberry", variety: "Duke", plant: "1", row: "3", boundary: [[560, 120], [900, 140], [880, 480], [540, 460]] },
      { id: "rb2", name: "West field", crop: "Blueberry", variety: "Legacy", plant: "1", row: "3", boundary: [[100, 140], [480, 120], [500, 470], [120, 490]] },
    ],
  },
  { id: "oh", name: "Orchard Hill", blocks: [] },
];

export const seedVarieties: Variety[] = [
  { id: "cc", name: "Cara Cara", crop: "Citrus" },
  { id: "tg", name: "Tango", crop: "Citrus" },
  { id: "dk", name: "Duke", crop: "Blueberry" },
  { id: "lg", name: "Legacy", crop: "Blueberry" },
];

export const seedKeys: ApiKey[] = [
  { id: "k1", name: "Superset export", full: "blf_8d2c7e19a0b54f6e9c3d1a7b5e204f2a" },
  { id: "k2", name: "Farm management sync", full: "blf_3f6a0d8e2b7c4195a6e1d0c9b8f791c7" },
];

export const ICON_COLORS = [
  { id: "green", name: "Green", hex: "#4e7027" },
  { id: "blue", name: "Blue", hex: "#295699" },
  { id: "cyan", name: "Cyan", hex: "#12777a" },
  { id: "purple", name: "Purple", hex: "#6f2392" },
  { id: "pink", name: "Pink", hex: "#994779" },
  { id: "orange", name: "Orange", hex: "#996027" },
  { id: "red", name: "Red", hex: "#821818" },
  { id: "grey", name: "Grey", hex: "#4d4d4d" },
];

/** Hex for a company's icon: a preset by id, or the custom hex when "custom" is chosen. */
export function iconHex(color: string, customHex: string | null): string {
  if (color === "custom" && customHex) return customHex;
  return (ICON_COLORS.find((c) => c.id === color) ?? ICON_COLORS[0]).hex;
}

export const NOTIFICATIONS = [
  { group: "Scans", items: [
    { id: "start", label: "Upload started", desc: "A scan begins uploading from a device." },
    { id: "error", label: "Upload error", desc: "A scan fails to upload and needs attention." },
    { id: "done", label: "Upload complete", desc: "A scan finishes uploading and starts processing." },
    { id: "view", label: "Scan ready to view", desc: "Processing is done and the scan is on the map." },
  ] },
  { group: "Reports", items: [
    { id: "report", label: "Report ready", desc: "A new report is available for your company." },
  ] },
  { group: `From ${BRAND}`, items: [
    { id: "company", label: "Company updates", desc: `News and announcements from ${BRAND}.` },
    { id: "feature", label: "Feature releases", desc: "New features and changes to the app." },
  ] },
] as const;

export const seedNotify: Record<string, { email: boolean; text: boolean }> = {
  start: { email: false, text: false },
  error: { email: true, text: true },
  done: { email: true, text: false },
  view: { email: true, text: false },
  report: { email: true, text: false },
  company: { email: true, text: false },
  feature: { email: false, text: false },
};

export const DEVICES = [
  { name: "MacBook Pro · Chrome", current: true, at: null as null | [number, number, number, string] },
  { name: "Windows PC · Edge", current: false, at: [2026, 10, 12, "4:15 PM"] as [number, number, number, string] },
  { name: "iPad · Safari", current: false, at: [2026, 10, 3, "9:02 AM"] as [number, number, number, string] },
];
