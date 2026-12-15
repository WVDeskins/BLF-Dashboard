"use client";

import { useRef, useState } from "react";
import { Check, ChevronDown, ChevronRight, CloudUpload, Copy, Pencil, Plus, Trash2 } from "lucide-react";
import clsx from "clsx";
import { Button, IconButton } from "@/components/settings/ui/button";
import { DataRow, DataTable, EmptyRow, InfoTip, PageTitle, SettingRow } from "@/components/settings/ui/controls";
import { RowMenu } from "@/components/settings/ui/overlays";
import { ICON_COLORS, ROLES, iconHex, type Block, type Ranch } from "@/lib/settings/data";
import { copyText, useSettings } from "@/lib/settings/store";
import { areaText, lenText } from "@/lib/settings/units";
import { BlockView, BoundaryDrawer } from "../map-views";

/* ---------------------------------- General --------------------------------- */

export function GeneralPage() {
  const { company, setCompany, setDialog } = useSettings();
  const [copied, setCopied] = useState(false);
  const tileColor = iconHex(company.color, company.customHex);
  const customSelected = company.color === "custom" && !!company.customHex;

  return (
    <section>
      <PageTitle>General</PageTitle>
      <div className="h-4" aria-hidden />
      <SettingRow label="Company name" description={company.name}>
        <IconButton aria-label="Edit company name" onClick={() => setDialog({ kind: "companyName" })}><Pencil aria-hidden /></IconButton>
      </SettingRow>
      <div className="flex items-center justify-between gap-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div aria-hidden className="grid size-10 shrink-0 place-items-center rounded-ui text-xs font-semibold" style={{ background: tileColor }}>{company.code}</div>
          <div className="text-sm leading-5">
            <div>Company emblem</div>
            <div className="text-neutral-400">Matches the company at the top of the navigation.</div>
          </div>
        </div>
        <Button variant="outline" size="sm">Upload</Button>
      </div>
      <div className="flex items-center justify-between gap-6 py-4">
        <div id="icon-color-label" className="shrink-0 text-sm leading-5">Emblem color</div>
        <div role="radiogroup" aria-labelledby="icon-color-label" className="ml-auto flex gap-2">
          {ICON_COLORS.map((c) => {
            const on = company.color === c.id;
            return (
              <button
                key={c.id} type="button" role="radio" aria-checked={on} aria-label={c.name}
                onClick={() => setCompany((co) => ({ ...co, color: c.id }))}
                className={clsx("size-7 rounded-lg", on ? "ring-2 ring-white ring-offset-2 ring-offset-paper" : "ring-1 ring-inset ring-white/10")}
                style={{ background: c.hex }}
              />
            );
          })}
          <button
            type="button" role="radio" aria-checked={customSelected}
            aria-label={company.customHex ? `Custom color ${company.customHex}, edit` : "Add a custom color"}
            onClick={() => setDialog({ kind: "customColor" })}
            className={clsx(
              "grid size-7 place-items-center rounded-lg text-neutral-400",
              company.customHex ? "" : "border border-dashed border-neutral-600",
              customSelected && "ring-2 ring-white ring-offset-2 ring-offset-paper",
            )}
            style={{ background: company.customHex ?? "transparent" }}
          >
            {!company.customHex && <Plus className="size-3.5" aria-hidden />}
          </button>
        </div>
      </div>
      <SettingRow label="Company code" description={company.code}>
        {copied && <span role="status" className="text-xs text-brand-400">Copied</span>}
        <IconButton aria-label="Copy company code" onClick={async () => { await copyText(company.code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
          {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
        </IconButton>
        <IconButton aria-label="Edit company code" onClick={() => setDialog({ kind: "companyCode" })}><Pencil aria-hidden /></IconButton>
      </SettingRow>
    </section>
  );
}

/* ---------------------------------- Members --------------------------------- */

export function MembersPage() {
  const { members, setDialog, setConfirm } = useSettings();
  const cols = "minmax(0,1.1fr) minmax(0,1.6fr) 130px 32px";
  return (
    <section>
      <PageTitle>Members</PageTitle>
      <div className="mt-4 flex"><Button size="sm" onClick={() => setDialog({ kind: "member" })}>Invite member</Button></div>
      <div className="h-6" aria-hidden />
      <DataTable
        columns={cols} minWidth={600}
        header={["Name", "Email", <span key="r" className="flex items-center gap-1.5">Role<InfoTip label="What each role can do" text={<>{ROLES.map((r) => <span key={r.value} className="block">{r.label}: {r.desc.toLowerCase()}</span>)}</>} /></span>, ""]}
      >
        {members.map((m) => (
          <DataRow key={m.id} columns={cols}>
            <div className="truncate">{m.name}</div>
            <div className="truncate text-neutral-400">{m.email}</div>
            <div className="text-neutral-400">{ROLES.find((r) => r.value === m.role)?.label}</div>
            <div className="flex justify-end">
              <RowMenu label={m.name} onEdit={() => setDialog({ kind: "member", editing: m })} onDelete={() => setConfirm({ type: "member", id: m.id, label: m.name })} />
            </div>
          </DataRow>
        ))}
        {members.length === 0 && <EmptyRow>No members yet.</EmptyRow>}
      </DataTable>
    </section>
  );
}

/* ------------------------------ Ranches & Blocks ---------------------------- */

export function RanchesPage() {
  const { ranches, setRanches, setDialog, setConfirm, prefs, openRanches: open, setOpenRanches: setOpen } = useSettings();
  const [files, setFiles] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [drawing, setDrawing] = useState<{ ranch: Ranch; block: Block } | null>(null);
  const [viewing, setViewing] = useState<{ ranchId: string; blockId: string } | null>(null);
  const cols = "minmax(0,1.2fr) minmax(0,0.8fr) minmax(0,1fr) 112px 112px 108px 32px";

  const viewed = viewing && ranches.find((r) => r.id === viewing.ranchId);
  const viewedBlock = viewed?.blocks.find((b) => b.id === viewing!.blockId);

  function saveBoundary(pts: Block["boundary"]) {
    if (!drawing) return;
    setRanches((rs) => rs.map((r) => (r.id !== drawing.ranch.id ? r : { ...r, blocks: r.blocks.map((b) => (b.id === drawing.block.id ? { ...b, boundary: pts } : b)) })));
    setDrawing(null);
  }

  return (
    <section>
      <PageTitle>Ranches &amp; Blocks</PageTitle>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={() => setDialog({ kind: "ranch" })}>Add ranch</Button>
        <input ref={fileRef} type="file" hidden multiple accept=".zip,.shp,.shx,.dbf,.prj" aria-label="Shape file" onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))} />
        <Button variant="outline" size="sm" onClick={() => { if (fileRef.current) { fileRef.current.value = ""; fileRef.current.click(); } }}>
          <CloudUpload className="size-4" aria-hidden />Upload shape file
        </Button>
        <InfoTip label="About shape files" text="Import ranch and block boundaries from a shapefile: a .zip, or a .shp with its .shx, .dbf and .prj files." />
        {files.length > 0 && <span role="status" className="text-sm text-neutral-400">Selected: {files.join(", ")}</span>}
      </div>

      <div className="mt-6 border-t border-divider">
        {ranches.map((r) => {
          const expanded = !!open[r.id];
          return (
            <div key={r.id} className="border-b border-divider">
              <div className="flex h-14 items-center gap-2">
                <h2 className="min-w-0 flex-1 text-base font-semibold leading-6">
                  <button
                    type="button" aria-expanded={expanded} onClick={() => setOpen((o) => ({ ...o, [r.id]: !expanded }))}
                    className="-ml-2 flex h-8 max-w-full items-center gap-2 rounded-ui px-2 text-left hover:bg-white/5"
                  >
                    {expanded ? <ChevronDown className="size-4 shrink-0 text-neutral-400" aria-hidden /> : <ChevronRight className="size-4 shrink-0 text-neutral-400" aria-hidden />}
                    <span className="truncate">{r.name} <span className="text-sm font-normal text-neutral-400">· {r.blocks.length === 1 ? "1 block" : `${r.blocks.length} blocks`}</span></span>
                  </button>
                </h2>
                <IconButton aria-label={`Edit ranch name ${r.name}`} onClick={() => setDialog({ kind: "ranch", editing: r })}><Pencil aria-hidden /></IconButton>
                <IconButton aria-label={`Remove ranch ${r.name}`} onClick={() => setConfirm({ type: "ranch", id: r.id, label: r.name, count: r.blocks.length })}><Trash2 aria-hidden /></IconButton>
              </div>
              {expanded && (
                <div className="flex flex-col gap-3 pb-4">
                  <div className="flex">
                    <Button variant="outline" size="sm" aria-label={`Add block to ${r.name}`} onClick={() => setDialog({ kind: "block", ranchId: r.id })}>Add block</Button>
                  </div>
                  {r.blocks.length > 0 ? (
                    <DataTable columns={cols} minWidth={720} header={["Block", "Crop", "Variety", "Plant spacing", "Row spacing", "Boundary", ""]}>
                      {r.blocks.map((b) => {
                        const drawn = b.boundary.length >= 3;
                        return (
                          <DataRow key={b.id} columns={cols}>
                            <div className="truncate">{b.name}</div>
                            <div className="text-neutral-400">{b.crop}</div>
                            <div className={clsx("truncate", b.variety ? "text-neutral-400" : "text-yellow-500")}>{b.variety || "No variety"}</div>
                            <div className="text-neutral-400">{lenText(b.plant, prefs)}</div>
                            <div className="text-neutral-400">{lenText(b.row, prefs)}</div>
                            <div>
                              <button
                                type="button" onClick={() => setDrawing({ ranch: r, block: b })}
                                aria-label={drawn ? `View boundary of ${b.name}, ${areaText(b.boundary, prefs)}` : `Set up boundary for ${b.name}`}
                                className={clsx("whitespace-nowrap underline underline-offset-[3px]", drawn ? "text-neutral-400" : "text-yellow-500")}
                              >
                                {drawn ? areaText(b.boundary, prefs) : "Set up"}
                              </button>
                            </div>
                            <div className="flex justify-end">
                              <RowMenu
                                label={b.name}
                                onEdit={() => setDialog({ kind: "block", ranchId: r.id, blockId: b.id })}
                                onView={() => setViewing({ ranchId: r.id, blockId: b.id })}
                                onMove={() => setDialog({ kind: "moveBlock", ranchId: r.id, blockId: b.id })}
                                onDelete={() => setConfirm({ type: "block", id: b.id, ranchId: r.id, label: b.name, ranchName: r.name })}
                              />
                            </div>
                          </DataRow>
                        );
                      })}
                    </DataTable>
                  ) : <EmptyRow>No blocks yet.</EmptyRow>}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {ranches.length === 0 && <div className="mt-6"><EmptyRow>No ranches yet.</EmptyRow></div>}

      {drawing && (
        <BoundaryDrawer
          title={`${drawing.block.name} · ${drawing.ranch.name}`}
          initial={drawing.block.boundary}
          others={drawing.ranch.blocks.filter((b) => b.id !== drawing.block.id).map((b) => b.boundary)}
          onCancel={() => setDrawing(null)}
          onSave={saveBoundary}
        />
      )}
      {viewed && viewedBlock && (
        <BlockView
          ranch={viewed} block={viewedBlock}
          onClose={() => setViewing(null)}
          onEdit={() => { setViewing(null); setDialog({ kind: "block", ranchId: viewed.id, blockId: viewedBlock.id }); }}
        />
      )}
    </section>
  );
}

/* --------------------------------- Varieties -------------------------------- */

export function VarietiesPage() {
  const { varieties, varietyUsage, setDialog, setConfirm } = useSettings();
  const cols = "minmax(0,1.6fr) minmax(0,1fr) 80px 32px";
  return (
    <section>
      <PageTitle>Varieties</PageTitle>
      <div className="mt-4 flex"><Button size="sm" onClick={() => setDialog({ kind: "variety" })}>Add variety</Button></div>
      <div className="h-6" aria-hidden />
      <DataTable columns={cols} minWidth={480} header={["Name", "Crop", "Blocks", ""]}>
        {varieties.map((v) => (
          <DataRow key={v.id} columns={cols}>
            <div className="truncate">{v.name}</div>
            <div className="text-neutral-400">{v.crop}</div>
            <div className="text-neutral-400">{varietyUsage[v.name] || 0}</div>
            <div className="flex justify-end">
              <RowMenu
                label={v.name}
                onEdit={() => setDialog({ kind: "variety", editing: v })}
                onDelete={() => setConfirm({ type: "variety", id: v.id, label: v.name, count: varietyUsage[v.name] || 0 })}
              />
            </div>
          </DataRow>
        ))}
        {varieties.length === 0 && <EmptyRow>No varieties yet.</EmptyRow>}
      </DataTable>
    </section>
  );
}

/* ---------------------------------- Stages ---------------------------------- */

export function StagesPage() {
  return (
    <section>
      <PageTitle>Stages</PageTitle>
    </section>
  );
}
