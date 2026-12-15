"use client";

import { useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/settings/ui/button";
import { FieldError, TextField } from "@/components/settings/ui/controls";
import { ConfirmDialog, FormDialog } from "@/components/settings/ui/overlays";
import { Select } from "@/components/settings/ui/select";
import { CROPS, ROLES, iconHex, type Point, type Role } from "@/lib/settings/data";
import { newApiKey, newId, useSettings, type ConfirmTarget, type DialogState } from "@/lib/settings/store";
import { areaText, contrastWithWhite, fromLen, lengthUnit, normHex, polyPath, toLen } from "@/lib/settings/units";
import { BoundaryDrawer } from "./map-views";

type Errors = Record<string, string | undefined>;
const has = (e: Errors) => Object.values(e).some(Boolean);

/** Renders whichever small modal is open, plus the remove confirmation. */
export function SettingsDialogs() {
  const { dialog, setDialog, confirm, setConfirm, runConfirm, company } = useSettings();
  const close = () => setDialog(null);
  const k = dialogKey(dialog);
  return (
    <>
      {dialog?.kind === "member" && <MemberDialog key={k} d={dialog} onClose={close} />}
      {dialog?.kind === "ranch" && <RanchDialog key={k} d={dialog} onClose={close} />}
      {dialog?.kind === "moveBlock" && <MoveBlockDialog key={k} d={dialog} onClose={close} />}
      {dialog?.kind === "companyName" && <CompanyNameDialog key={k} onClose={close} />}
      {dialog?.kind === "block" && <BlockDialog key={k} d={dialog} onClose={close} />}
      {dialog?.kind === "variety" && <VarietyDialog key={k} d={dialog} onClose={close} />}
      {dialog?.kind === "key" && <KeyDialog key={k} onClose={close} />}
      {dialog?.kind === "phone" && <PhoneDialog key={k} onClose={close} />}
      {dialog?.kind === "companyCode" && <CodeDialog key={k} onClose={close} />}
      {dialog?.kind === "customColor" && <ColorDialog key={k} onClose={close} />}
      {confirm && (
        <ConfirmDialog open {...confirmCopy(confirm, company.name)} onCancel={() => setConfirm(null)} onConfirm={() => runConfirm(confirm)} />
      )}
    </>
  );
}

function dialogKey(d: DialogState) {
  if (!d) return "none";
  if (d.kind === "ranch") return `ranch-${d.editing?.id ?? "new"}`;
  if (d.kind === "moveBlock") return `move-${d.ranchId}-${d.blockId}`;
  if (d.kind === "member" || d.kind === "variety") return `${d.kind}-${d.editing?.id ?? "new"}`;
  if (d.kind === "block") return `block-${d.ranchId}-${d.blockId ?? "new"}`;
  return d.kind;
}

function confirmCopy(t: ConfirmTarget, companyName: string): { title: string; body: string; cta: string } {
  switch (t.type) {
    case "ranch":
      return { title: `Remove ${t.label}?`, cta: "Remove ranch", body: t.count ? `This removes the ranch and its ${t.count === 1 ? "1 block" : `${t.count} blocks`}, including their boundaries. This can’t be undone.` : "This removes the ranch. This can’t be undone." };
    case "block":
      return { title: `Remove ${t.label}?`, cta: "Remove block", body: `This removes the block and its boundary from ${t.ranchName}. This can’t be undone.` };
    case "variety":
      return { title: `Remove ${t.label}?`, cta: "Remove variety", body: t.count ? `${t.count === 1 ? "1 block uses" : `${t.count} blocks use`} this variety. ${t.count === 1 ? "It" : "They"} will keep their crop but have no variety until you pick a new one.` : "No blocks use this variety. This can’t be undone." };
    case "member":
      return { title: `Remove ${t.label}?`, cta: "Remove member", body: `${t.label} will lose access to ${companyName}. You can invite them again later.` };
    case "key":
      return { title: `Delete ${t.label}?`, cta: "Delete key", body: "Any tool using this key will stop working. This can’t be undone." };
  }
}

/* --------------------------------- Member --------------------------------- */

function MemberDialog({ d, onClose }: { d: Extract<DialogState, { kind: "member" }>; onClose: () => void }) {
  const { setMembers, company } = useSettings();
  const e0 = d.editing;
  const [name, setName] = useState(e0?.name ?? "");
  const [email, setEmail] = useState(e0?.email ?? "");
  const [role, setRole] = useState<Role | "">(e0?.role ?? "");
  const [err, setErr] = useState<Errors>({});

  function submit() {
    const e: Errors = {
      name: name.trim() ? undefined : "Enter a name.",
      email: !email.trim() ? "Enter an email address." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? undefined : "Enter an email address like name@company.com.",
      role: role ? undefined : "Choose a role.",
    };
    setErr(e);
    if (has(e)) return;
    const m = { id: e0?.id ?? newId("m"), name: name.trim(), email: email.trim(), role: role as Role };
    setMembers((ms) => (e0 ? ms.map((x) => (x.id === e0.id ? m : x)) : [...ms, m]));
    onClose();
  }

  return (
    <FormDialog open onClose={onClose} title={e0 ? "Edit member" : "Invite member"} cta={e0 ? "Save changes" : "Send invite"} onSubmit={submit}
      hint={e0 ? undefined : `They’ll get an email with a link to join ${company.name}.`}>
      <TextField id="m-name" label="Name" value={name} onChange={(e) => setName(e.target.value)} error={err.name} autoFocus />
      <TextField id="m-email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={err.email} />
      <div className="flex flex-col gap-1.5 text-sm leading-5">
        <span id="m-role-label">Role</span>
        <Select aria-labelledby="m-role-label" aria-describedby="m-role-help" size="sm" className="w-full" placeholder="Choose a role" invalid={!!err.role}
          options={ROLES.map((r) => ({ value: r.value, label: r.label }))} value={role} onChange={(v) => { setRole(v as Role); setErr((x) => ({ ...x, role: undefined })); }} />
        {err.role && <FieldError id="m-role-error">{err.role}</FieldError>}
        <ul id="m-role-help" className="mt-1 flex flex-col gap-1 text-xs leading-4">
          {ROLES.map((r) => (
            <li key={r.value} className={r.value === role ? "text-white" : "text-neutral-400"}>
              <span className="font-semibold">{r.label}:</span> {r.desc}
            </li>
          ))}
        </ul>
      </div>
    </FormDialog>
  );
}

/* ---------------------------------- Ranch --------------------------------- */

function RanchDialog({ d, onClose }: { d: Extract<DialogState, { kind: "ranch" }>; onClose: () => void }) {
  const { setRanches } = useSettings();
  const e0 = d.editing;
  const [name, setName] = useState(e0?.name ?? "");
  const [err, setErr] = useState<string>();
  function submit() {
    if (!name.trim()) return setErr("Enter a ranch name.");
    if (e0) setRanches((rs) => rs.map((r) => (r.id === e0.id ? { ...r, name: name.trim() } : r)));
    else setRanches((rs) => [...rs, { id: newId("r"), name: name.trim(), blocks: [] }]);
    onClose();
  }
  return (
    <FormDialog open onClose={onClose} title={e0 ? "Edit ranch name" : "Add ranch"} cta={e0 ? "Save name" : "Add ranch"} onSubmit={submit} hint={e0 ? undefined : "You can add blocks once the ranch is created."}>
      <TextField id="r-name" label="Ranch name" value={name} onChange={(e) => setName(e.target.value)} error={err} autoFocus />
    </FormDialog>
  );
}

/* ------------------------------- Move block ------------------------------- */

function MoveBlockDialog({ d, onClose }: { d: Extract<DialogState, { kind: "moveBlock" }>; onClose: () => void }) {
  const { ranches, setRanches, setOpenRanches } = useSettings();
  const from = ranches.find((r) => r.id === d.ranchId);
  const block = from?.blocks.find((b) => b.id === d.blockId);
  const [target, setTarget] = useState("");
  const [err, setErr] = useState<string>();
  if (!from || !block) return null;

  const targets = ranches.filter((r) => r.id !== from.id);
  function submit() {
    if (!target) return setErr("Choose a ranch to move this block to.");
    setRanches((rs) => rs.map((r) => {
      if (r.id === from!.id) return { ...r, blocks: r.blocks.filter((b) => b.id !== block!.id) };
      if (r.id === target) return { ...r, blocks: [...r.blocks, block!] };
      return r;
    }));
    setOpenRanches((o) => ({ ...o, [target]: true }));
    onClose();
  }

  return (
    <FormDialog open onClose={onClose} title={`Move ${block.name}`} cta="Move block" onSubmit={submit}
      hint={`Currently in ${from.name}. Its crop, variety, spacing and boundary move with it.`}>
      <div className="flex flex-col gap-1.5 text-sm leading-5">
        <span id="mv-ranch-label">New ranch</span>
        {targets.length > 0 ? (
          <Select aria-labelledby="mv-ranch-label" size="sm" className="w-full" placeholder="Choose a ranch" invalid={!!err}
            options={targets.map((r) => ({ value: r.id, label: r.name }))} value={target}
            onChange={(v) => { setTarget(v); setErr(undefined); }} />
        ) : (
          <div className="flex h-8 items-center rounded-ui border-[0.5px] border-neutral-700 px-3 text-neutral-400">No other ranches. Add one first.</div>
        )}
        {err && <FieldError id="mv-ranch-error">{err}</FieldError>}
      </div>
    </FormDialog>
  );
}

/* ---------------------------------- Block --------------------------------- */

function BlockDialog({ d, onClose }: { d: Extract<DialogState, { kind: "block" }>; onClose: () => void }) {
  const { ranches, setRanches, varieties, prefs } = useSettings();
  const ranch = ranches.find((r) => r.id === d.ranchId);
  const editing = ranch?.blocks.find((b) => b.id === d.blockId);
  const unit = lengthUnit(prefs);
  const [name, setName] = useState(editing?.name ?? "");
  const [crop, setCrop] = useState(editing?.crop ?? "");
  const [variety, setVariety] = useState(editing?.variety ?? "");
  const [plant, setPlant] = useState(editing ? toLen(editing.plant, prefs) : "");
  const [row, setRow] = useState(editing ? toLen(editing.row, prefs) : "");
  const [boundary, setBoundary] = useState<Point[]>(editing?.boundary ?? []);
  const [drawing, setDrawing] = useState(false);
  const [err, setErr] = useState<Errors>({});
  if (!ranch) return null;

  const cropVarieties = varieties.filter((v) => v.crop === crop);
  const spacingErr = (v: string, label: string) => (!v.trim() ? `Enter the ${label}.` : !(parseFloat(v) > 0) ? `Enter a ${label} greater than 0.` : undefined);

  function submit() {
    const e: Errors = {
      name: name.trim() ? undefined : "Enter a block name.",
      crop: crop ? undefined : "Choose a crop.",
      variety: variety ? undefined : !crop ? "Choose a crop first, then a variety." : cropVarieties.length ? "Choose a variety." : `Add a ${crop.toLowerCase()} variety in Varieties first.`,
      plant: spacingErr(plant, "plant spacing"),
      row: spacingErr(row, "row spacing"),
    };
    setErr(e);
    if (has(e)) return;
    const b = { id: editing?.id ?? newId("b"), name: name.trim(), crop, variety, plant: fromLen(plant, prefs), row: fromLen(row, prefs), boundary };
    setRanches((rs) => rs.map((r) => (r.id !== ranch!.id ? r : { ...r, blocks: editing ? r.blocks.map((x) => (x.id === editing.id ? b : x)) : [...r.blocks, b] })));
    onClose();
  }

  const drawn = boundary.length >= 3;
  return (
    <>
      <FormDialog open onClose={onClose} title={editing ? "Edit block" : `Add block to ${ranch.name}`} cta={editing ? "Save block" : "Add block"} onSubmit={submit}
        hint={`Spacing is in ${unit.word}. Change units in Preferences.`}>
        <TextField id="b-name" label="Block name" value={name} onChange={(e) => setName(e.target.value)} error={err.name} autoFocus />
        <div className="flex flex-col gap-1.5 text-sm leading-5">
          <span id="b-crop-label">Crop</span>
          <Select aria-labelledby="b-crop-label" size="sm" className="w-full" placeholder="Choose a crop" invalid={!!err.crop}
            options={CROPS.map((c) => ({ value: c, label: c }))} value={crop}
            onChange={(v) => { if (v !== crop) setVariety(""); setCrop(v); setErr((x) => ({ ...x, crop: undefined, variety: undefined })); }} />
          {err.crop && <FieldError id="b-crop-error">{err.crop}</FieldError>}
        </div>
        <div className="flex flex-col gap-1.5 text-sm leading-5">
          <span id="b-var-label">Variety</span>
          {crop && cropVarieties.length > 0 ? (
            <Select aria-labelledby="b-var-label" size="sm" className="w-full" placeholder="Choose a variety" invalid={!!err.variety}
              options={cropVarieties.map((v) => ({ value: v.name, label: v.name }))} value={variety}
              onChange={(v) => { setVariety(v); setErr((x) => ({ ...x, variety: undefined })); }} />
          ) : (
            <div className={clsx("flex h-8 items-center rounded-ui border-[0.5px] px-3 text-neutral-400", err.variety ? "border-red-400" : "border-neutral-700")}>
              {crop ? `No ${crop.toLowerCase()} varieties yet` : "Choose a crop first"}
            </div>
          )}
          {err.variety && <FieldError id="b-var-error">{err.variety}</FieldError>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <TextField id="b-plant" label={`Plant spacing (${unit.abbr})`} inputMode="decimal" value={plant} onChange={(e) => setPlant(e.target.value)} error={err.plant} />
          <TextField id="b-row" label={`Row spacing (${unit.abbr})`} inputMode="decimal" value={row} onChange={(e) => setRow(e.target.value)} error={err.row} />
        </div>
        <div className="flex flex-col gap-1.5 text-sm leading-5">
          <span>Boundary <span className="text-neutral-400">(optional)</span></span>
          <div className="flex items-center gap-3 rounded-ui border-[0.5px] border-neutral-700 p-2">
            <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden className="h-12 w-20 shrink-0 rounded bg-[#1f2a1a]">
              {drawn && <path d={polyPath(boundary)} fill="#7cb342" fillOpacity={0.35} stroke="#a5d66b" strokeWidth={2} vectorEffect="non-scaling-stroke" />}
            </svg>
            <span className="min-w-0 flex-1 text-neutral-400">{drawn ? areaText(boundary, prefs) : "Not drawn yet"}</span>
            <Button variant="outline" size="sm" onClick={() => setDrawing(true)}>{drawn ? "Edit on map" : "Draw on map"}</Button>
          </div>
        </div>
      </FormDialog>
      {drawing && (
        <BoundaryDrawer
          title={`${name.trim() || "New block"} · ${ranch.name}`}
          initial={boundary}
          others={ranch.blocks.filter((b) => b.id !== editing?.id).map((b) => b.boundary)}
          onCancel={() => setDrawing(false)}
          onSave={(p) => { setBoundary(p); setDrawing(false); }}
        />
      )}
    </>
  );
}

/* --------------------------------- Variety -------------------------------- */

function VarietyDialog({ d, onClose }: { d: Extract<DialogState, { kind: "variety" }>; onClose: () => void }) {
  const { varieties, setVarieties, setRanches, varietyUsage } = useSettings();
  const e0 = d.editing;
  const [name, setName] = useState(e0?.name ?? "");
  const [crop, setCrop] = useState(e0?.crop ?? "");
  const [err, setErr] = useState<Errors>({});
  const used = e0 ? varietyUsage[e0.name] || 0 : 0;

  function submit() {
    const n = name.trim();
    const e: Errors = {
      name: !n ? "Enter a variety name." : varieties.some((v) => v.id !== e0?.id && v.name.toLowerCase() === n.toLowerCase()) ? "A variety with this name already exists." : undefined,
      crop: crop ? undefined : "Choose a crop.",
    };
    setErr(e);
    if (has(e)) return;
    if (e0) {
      setVarieties((vs) => vs.map((v) => (v.id === e0.id ? { ...v, name: n, crop } : v)));
      // Keep blocks in step: rename, or clear the variety where the crop no longer matches.
      setRanches((rs) => rs.map((r) => ({
        ...r, blocks: r.blocks.map((b) => (b.variety !== e0.name ? b : b.crop === crop ? { ...b, variety: n } : { ...b, variety: "" })),
      })));
    } else {
      setVarieties((vs) => [...vs, { id: newId("v"), name: n, crop }]);
    }
    onClose();
  }

  return (
    <FormDialog open onClose={onClose} title={e0 ? "Edit variety" : "Add variety"} cta={e0 ? "Save changes" : "Add variety"} onSubmit={submit}
      hint={e0 && used ? `Used by ${used === 1 ? "1 block" : `${used} blocks`}. Renaming updates them; changing the crop removes it from blocks of the old crop.` : undefined}>
      <TextField id="v-name" label="Variety name" value={name} onChange={(e) => setName(e.target.value)} error={err.name} autoFocus />
      <div className="flex flex-col gap-1.5 text-sm leading-5">
        <span id="v-crop-label">Crop</span>
        <Select aria-labelledby="v-crop-label" size="sm" className="w-full" placeholder="Choose a crop" invalid={!!err.crop}
          options={CROPS.map((c) => ({ value: c, label: c }))} value={crop} onChange={(v) => { setCrop(v); setErr((x) => ({ ...x, crop: undefined })); }} />
        {err.crop && <FieldError id="v-crop-error">{err.crop}</FieldError>}
      </div>
    </FormDialog>
  );
}

/* ---------------------------------- Small --------------------------------- */

function KeyDialog({ onClose }: { onClose: () => void }) {
  const { setKeys } = useSettings();
  const [name, setName] = useState("");
  const [err, setErr] = useState<string>();
  function submit() {
    if (!name.trim()) return setErr("Enter a name so you can tell keys apart.");
    setKeys((ks) => [...ks, { id: newId("k"), name: name.trim(), full: newApiKey() }]);
    onClose();
  }
  return (
    <FormDialog open onClose={onClose} title="Create API key" cta="Create key" onSubmit={submit} hint="Name the key after the tool that will use it.">
      <TextField id="k-name" label="Key name" placeholder="e.g. Superset export" value={name} onChange={(e) => setName(e.target.value)} error={err} autoFocus />
    </FormDialog>
  );
}

function PhoneDialog({ onClose }: { onClose: () => void }) {
  const { phone, setPhone } = useSettings();
  const [value, setValue] = useState(phone);
  const [err, setErr] = useState<string>();
  function submit() {
    const digits = value.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) return setErr("Enter a phone number with 7 to 15 digits, including the country code.");
    setPhone(value.trim());
    onClose();
  }
  return (
    <FormDialog open onClose={onClose} title={phone === "" ? "Add phone number" : "Edit phone number"} cta="Save number" onSubmit={submit} hint="Used for text notifications.">
      <TextField id="p-phone" label="Phone number" type="tel" autoComplete="tel" value={value} onChange={(e) => setValue(e.target.value)} error={err} autoFocus />
    </FormDialog>
  );
}

function CompanyNameDialog({ onClose }: { onClose: () => void }) {
  const { company, setCompany } = useSettings();
  const [value, setValue] = useState(company.name);
  const [err, setErr] = useState<string>();
  function submit() {
    const v = value.trim();
    if (!v) return setErr("Enter a company name.");
    setCompany((c) => ({ ...c, name: v }));
    onClose();
  }
  return (
    <FormDialog open onClose={onClose} title="Edit company name" cta="Save name" onSubmit={submit} hint="Shown in the company switcher at the top of the navigation.">
      <TextField id="c-name" label="Company name" value={value} onChange={(e) => setValue(e.target.value)} error={err} autoFocus />
    </FormDialog>
  );
}

function CodeDialog({ onClose }: { onClose: () => void }) {
  const { company, setCompany, companies } = useSettings();
  const [value, setValue] = useState(company.code);
  const [err, setErr] = useState<string>();
  function submit() {
    const v = value.trim();
    if (!/^[A-Za-z0-9]{2,5}$/.test(v)) return setErr("Use 2 to 5 letters or numbers.");
    const code = v.toUpperCase();
    if (companies.some((c) => c.code !== company.code && c.code === code)) return setErr("Another company already uses this code.");
    setCompany((c) => ({ ...c, code }));
    onClose();
  }
  return (
    <FormDialog open onClose={onClose} title="Edit company code" cta="Save code" onSubmit={submit} hint="Shown on the company icon when there’s no logo.">
      <TextField id="c-code" label="Company code" maxLength={5} className="uppercase" value={value} onChange={(e) => setValue(e.target.value)} error={err} autoFocus />
    </FormDialog>
  );
}

function ColorDialog({ onClose }: { onClose: () => void }) {
  const { company, setCompany } = useSettings();
  const [value, setValue] = useState(company.customHex ?? "#");
  const [err, setErr] = useState<string>();
  const hex = normHex(value);
  const ratio = hex ? contrastWithWhite(hex) : null;

  function submit() {
    if (!hex) return setErr("Enter a hex color like #2f6b4f.");
    if (ratio! < 4.5) return setErr("This color is too light for white text. Pick a darker color.");
    setCompany((c) => ({ ...c, color: "custom", customHex: hex }));
    onClose();
  }
  return (
    <FormDialog open onClose={onClose} title="Custom icon color" cta="Use color" onSubmit={submit} hint="The company code is shown in white, so the color needs enough contrast.">
      <div className="flex items-end gap-3">
        <div className="min-w-0 flex-1">
          <TextField id="cc-hex" label="Hex color" value={value} onChange={(e) => { setValue(e.target.value); setErr(undefined); }} error={err} autoFocus />
        </div>
        <input type="color" aria-label="Pick a color" value={hex ?? "#000000"} onChange={(e) => { setValue(e.target.value); setErr(undefined); }}
          className={clsx("h-8 w-10 shrink-0 cursor-pointer rounded-ui border-[0.5px] border-neutral-700 bg-transparent", err && "mb-[22px]")} />
      </div>
      <div className="flex items-center gap-3 text-sm leading-5">
        <div aria-hidden className="grid size-10 place-items-center rounded-ui text-xs font-semibold" style={{ background: hex ?? iconHex(company.color, company.customHex) }}>{company.code}</div>
        <span className="text-neutral-400">
          {ratio === null ? "Preview appears when the hex is valid." : `Contrast ${ratio.toFixed(1)}:1 · ${ratio >= 4.5 ? "Readable" : "Too light"}`}
        </span>
      </div>
    </FormDialog>
  );
}
