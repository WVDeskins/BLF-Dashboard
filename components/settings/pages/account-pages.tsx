"use client";

import { Fragment } from "react";
import { Pencil, Plus } from "lucide-react";
import { Button, IconButton } from "@/components/settings/ui/button";
import { Checkbox, PageTitle, SectionHeading, SettingRow, Tag } from "@/components/settings/ui/controls";
import { Select, type Option } from "@/components/settings/ui/select";
import { DEVICES, NOTIFICATIONS } from "@/lib/settings/data";
import { copyText, useSettings } from "@/lib/settings/store";
import { areaFromHa, distanceText, fmtDate, fmtNum, lenText, sizeText, type Prefs } from "@/lib/settings/units";
import { useState } from "react";
import { BRAND } from "@/lib/brand";

const EMAIL = "jordan.avery@cedarcreek.example";

/* ---------------------------------- Profile --------------------------------- */

export function ProfilePage() {
  const { phone, signIn, setSignIn, setDialog, prefs } = useSettings();
  const [copied, setCopied] = useState(false);

  return (
    <section>
      <PageTitle>Profile</PageTitle>

      <SectionHeading>Account</SectionHeading>
      <SettingRow label="Name" description="Jordan Avery">
        <IconButton aria-label="Edit name"><Pencil aria-hidden /></IconButton>
      </SettingRow>
      <SettingRow
        label="Phone number"
        description={phone ? `${phone} · Used for text notifications.` : "Add a number to get text notifications."}
      >
        <IconButton aria-label={phone ? "Edit phone number" : "Add phone number"} onClick={() => setDialog({ kind: "phone" })}>
          {phone ? <Pencil aria-hidden /> : <Plus aria-hidden />}
        </IconButton>
      </SettingRow>

      <SectionHeading>Account security</SectionHeading>
      {signIn === "password" && (
        <>
          <SettingRow label="Sign-in method" description={<><Tag>Email and password</Tag>You sign in with your email and a password.</>}>
            <Button variant="outline" size="sm" onClick={() => setSignIn("both")}>Connect Google</Button>
          </SettingRow>
          <SettingRow label="Email" description={EMAIL}><Button variant="outline" size="sm">Change email</Button></SettingRow>
          <SettingRow label="Password" description="Use a password you don't use anywhere else."><Button variant="outline" size="sm">Change password</Button></SettingRow>
          <SettingRow label="Two-step verification" description="Ask for a code from your phone when you sign in."><Button variant="outline" size="sm">Set up</Button></SettingRow>
        </>
      )}
      {signIn === "google" && (
        <>
          <SettingRow label="Sign-in method" description={<><Tag>Google</Tag>You sign in with your Google account, {EMAIL}.<br />To disconnect Google, set a password first so you can still sign in.</>} />
          <SettingRow label="Email" description={<>{EMAIL}<br />Managed by your Google account.</>} />
          <SettingRow label="Password" description={`You sign in with Google, so there's no ${BRAND} password. Add one as a backup way to sign in.`}>
            <Button variant="outline" size="sm" onClick={() => setSignIn("both")}>Set a password</Button>
          </SettingRow>
          <SettingRow label="Two-step verification" description="Handled by your Google account's security settings." />
        </>
      )}
      {signIn === "both" && (
        <>
          <SettingRow label="Sign-in method" description={<><Tag>Google</Tag><Tag>Email and password</Tag>You can sign in either way.</>}>
            <Button variant="outline" size="sm" onClick={() => setSignIn("password")}>Disconnect Google</Button>
          </SettingRow>
          <SettingRow label="Email" description={<>{EMAIL}<br />Managed by your Google account.</>} />
          <SettingRow label="Password" description="Used when you sign in without Google."><Button variant="outline" size="sm">Change password</Button></SettingRow>
          <SettingRow label="Two-step verification" description="Applies when you sign in with your password. Google sign-in uses your Google security settings."><Button variant="outline" size="sm">Set up</Button></SettingRow>
        </>
      )}

      <SectionHeading>Devices</SectionHeading>
      {DEVICES.map((d) => (
        <SettingRow
          key={d.name}
          className="border-b border-neutral-850"
          label={<span className="flex items-center gap-2">{d.name}{d.current && <Tag tone="brand">This device</Tag>}</span>}
          description={d.at ? `Last signed in ${fmtDate(d.at[0], d.at[1], d.at[2], prefs)} at ${d.at[3]}` : "Active now"}
        />
      ))}
      <SettingRow label="Sign out everywhere" description="Signs you out of every device except this one.">
        <Button variant="outline" size="sm">Sign out of all devices</Button>
      </SettingRow>

      <SectionHeading>User ID</SectionHeading>
      <SettingRow label="usr_8f2k4m" description="Share this with Support when you ask for help.">
        {copied && <span role="status" className="text-xs text-brand-400">Copied</span>}
        <Button variant="outline" size="sm" aria-label="Copy user ID" onClick={async () => { await copyText("usr_8f2k4m"); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>Copy</Button>
      </SettingRow>

      <SectionHeading>Support</SectionHeading>
      <SettingRow label="Delete my account" description="Permanently removes your account. Company data stays with the company.">
        <Button variant="outline" size="sm">Delete account</Button>
      </SettingRow>
    </section>
  );
}

/* -------------------------------- Preferences ------------------------------- */

const opts = (list: [string, string][]): Option[] => list.map(([value, label]) => ({ value, label }));
const OPTIONS = {
  theme: opts([["dark", "Dark"], ["light", "Light"], ["system", "Match system"]]),
  home: opts([["recent", "Recent scans"], ["map", "Map"], ["reports", "Reports"], ["uploads", "Uploads"]]),
  navBar: opts([["open", "Open"], ["closed", "Closed"]]),
  maps: opts([["same", "Same tab"], ["new", "New tab"]]),
  lang: opts([["en", "English"], ["es", "Español"], ["fr", "Français"], ["pt", "Português"], ["ru", "Русский"], ["ja", "日本語"]]),
  value: opts([["plant", "Per plant"], ["area", "Per area"], ["block", "Per block"]]),
  date: opts([["ymd", "YYYY/MM/DD"], ["mdy", "MM/DD/YYYY"], ["dmy", "DD/MM/YYYY"]]),
  tz: opts([["pt", "Pacific Time (UTC−8)"], ["mt", "Mountain Time (UTC−7)"], ["ct", "Central Time (UTC−6)"], ["et", "Eastern Time (UTC−5)"], ["clt", "Chile Time (UTC−4)"], ["pet", "Peru Time (UTC−5)"]]),
  units: opts([["metric", "Metric"], ["imperial", "Imperial"], ["custom", "Custom"]]),
  distance: opts([["m", "Meters"], ["ft", "Feet"]]),
  size: opts([["mm", "Millimeters"], ["in_dec", "Inches (0.5)"], ["in_frac", "Inches (1/2)"]]),
  area: opts([["ha", "Hectares"], ["ac", "Acres"]]),
  length: opts([["cm", "Centimeters"], ["m", "Meters"], ["mm", "Millimeters"], ["in", "Inches"]]),
  number: opts([["comma", "1,000.00"], ["dot", "1.000,00"], ["space", "1 000,00"]]),
} satisfies Record<keyof Prefs, Option[]>;

export function PreferencesPage() {
  const { prefs, setPref, toggles, setToggles } = useSettings();
  const row = (key: keyof Prefs, label: string, description: string) => (
    <SettingRow label={label} description={description}>
      <Select aria-label={label} options={OPTIONS[key]} value={prefs[key]} onChange={(v) => setPref(key, v as never)} />
    </SettingRow>
  );
  const systemDesc = prefs.units === "custom"
    ? "Custom: you have changed individual units below. Pick Metric or Imperial to reset them."
    : "Sets every unit below at once. Change any one of them to customize.";

  return (
    <section>
      <PageTitle>Preferences</PageTitle>

      <SectionHeading>Appearance</SectionHeading>
      {row("theme", "Theme", `How ${BRAND} looks on this device.`)}
      {row("home", "Default page", "The page you land on after signing in.")}
      {row("navBar", "Navigation bar", "Whether the navigation starts open or closed.")}
      {row("maps", "Open maps", "Where a map opens when you choose a scan.")}

      <SectionHeading>Language and time</SectionHeading>
      {row("lang", "Language", "The language of the app and your reports.")}
      {row("value", "Default value", "How counts are shown on maps and reports.")}
      {row("date", "Date format", "The order of year, month and day.")}
      {row("tz", "Time zone", "Used for scan times and report dates.")}

      <SectionHeading>Measurements</SectionHeading>
      {row("units", "Unit system", systemDesc)}
      {row("distance", "Distance traveled", `Scan paths and distance covered. Example: ${distanceText(1250, prefs)}`)}
      {row("size", "Size", `Fruit and canopy sizes. Example: ${sizeText(64, prefs)}`)}
      {row("area", "Area", `Block and ranch sizes. Example: ${areaFromHa(12.5, prefs)}`)}
      {row("length", "Length", `Plant and row spacing. Example: ${lenText("4.5", prefs)}`)}
      {row("number", "Number format", `Separators in large numbers and decimals. Example: ${fmtNum(12500.75, 2, prefs.number)}`)}

      <SectionHeading>Privacy</SectionHeading>
      <SettingRow label="Cookie settings" description={`Choose which optional cookies ${BRAND} can use.`}>
        <Button variant="outline" size="sm">Manage cookies</Button>
      </SettingRow>
      <SettingRow label="Share session data" description={`Allow ${BRAND} to collect data on how you use the app during your sessions, to help improve it.`}>
        <Checkbox label="Share session data" checked={toggles.sessionData} onChange={(v) => setToggles((t) => ({ ...t, sessionData: v }))} />
      </SettingRow>
    </section>
  );
}

/* ------------------------------- Notifications ------------------------------ */

export function NotificationsPage() {
  const { notify, setNotify } = useSettings();
  const set = (id: string, ch: "email" | "text", v: boolean) => setNotify((n) => ({ ...n, [id]: { ...n[id], [ch]: v } }));
  const columns = (
    <div className="flex gap-2 text-xs font-medium leading-5 text-neutral-400">
      <span className="w-[42px] text-center">Email</span>
      <span className="w-[42px] text-center">Text</span>
    </div>
  );
  return (
    <section>
      <PageTitle>Notifications</PageTitle>
      {NOTIFICATIONS.map((g) => (
        <Fragment key={g.group}>
          <SectionHeading aside={columns}>{g.group}</SectionHeading>
          {g.items.map((it) => (
            <SettingRow key={it.id} label={it.label} description={it.desc}>
              <div className="flex gap-2">
                <Checkbox label={`${it.label} by email`} checked={notify[it.id].email} onChange={(v) => set(it.id, "email", v)} />
                <Checkbox label={`${it.label} by text`} checked={notify[it.id].text} onChange={(v) => set(it.id, "text", v)} />
              </div>
            </SettingRow>
          ))}
        </Fragment>
      ))}
    </section>
  );
}
