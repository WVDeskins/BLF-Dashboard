"use client";

import { useState } from "react";
import { Check, Copy, Trash2 } from "lucide-react";
import { Button, IconButton } from "@/components/settings/ui/button";
import { Checkbox, DataRow, DataTable, EmptyRow, PageTitle, SettingRow, Tag } from "@/components/settings/ui/controls";
import { copyText, maskKey, useSettings, type Toggles } from "@/lib/settings/store";
import { BRAND } from "@/lib/brand";

/* ---------------------------------- API keys -------------------------------- */

export function ApiKeysPage() {
  const { keys, setDialog, setConfirm } = useSettings();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const cols = "minmax(0,1.4fr) minmax(0,1fr) 160px";

  async function copy(id: string, full: string) {
    await copyText(full);
    setCopiedId(id);
    setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 2000);
  }

  return (
    <section>
      <PageTitle>API keys</PageTitle>
      <div className="mt-4 flex"><Button size="sm" onClick={() => setDialog({ kind: "key" })}>Create key</Button></div>
      <div className="h-6" aria-hidden />
      <DataTable columns={cols} minWidth={520} header={["Name", "Key", ""]}>
        {keys.map((k) => (
          <DataRow key={k.id} columns={cols}>
            <div className="truncate">{k.name}</div>
            <div className="flex min-w-0 items-center gap-2 text-neutral-400">
              <span className="truncate tabular-nums">{maskKey(k.full)}</span>
              <IconButton variant="ghost" aria-label={copiedId === k.id ? `Copied ${k.name} key` : `Copy ${k.name} key`} onClick={() => copy(k.id, k.full)}>
                {copiedId === k.id ? <Check aria-hidden /> : <Copy aria-hidden />}
              </IconButton>
              {copiedId === k.id && <span role="status" className="whitespace-nowrap text-xs text-brand-400">Copied</span>}
            </div>
            <div className="flex justify-end">
              <IconButton aria-label={`Remove ${k.name}`} onClick={() => setConfirm({ type: "key", id: k.id, label: k.name })}><Trash2 aria-hidden /></IconButton>
            </div>
          </DataRow>
        ))}
        {keys.length === 0 && <EmptyRow>No API keys yet.</EmptyRow>}
      </DataTable>
      {/* Placeholder link: replace with the real API docs address. */}
      <p className="mt-4 text-sm leading-5"><a href="#api-documentation">Read the API documentation</a></p>
    </section>
  );
}

/* ------------------------------- Beta features ------------------------------ */

const BETA: { key: keyof Toggles; label: string; desc: string }[] = [
  { key: "ai", label: `${BRAND} AI assistant`, desc: "Ask questions about your scans and reports." },
  { key: "insights", label: "Insights in reports", desc: "Add a written summary to the top of each report." },
  { key: "mapSummary", label: "Map summary panel", desc: "See detection totals and distributions beside the density map." },
];

export function BetaPage() {
  const { toggles, setToggles } = useSettings();
  return (
    <section>
      <h1 className="flex items-center gap-2.5 text-2xl font-semibold leading-7">Beta features <Tag tone="brand">Beta</Tag></h1>
      <p className="mt-3 text-sm leading-5 text-neutral-400">Try features before they are released. Beta features may change or be removed, and can be turned off at any time.</p>
      <div className="h-4" aria-hidden />
      {BETA.map((b) => (
        <SettingRow key={b.key} label={b.label} description={b.desc}>
          <Checkbox label={b.label} checked={toggles[b.key]} onChange={(v) => setToggles((t) => ({ ...t, [b.key]: v }))} />
        </SettingRow>
      ))}
    </section>
  );
}

/* ------------------------------------ MCP ----------------------------------- */

export function McpPage() {
  const { toggles, setToggles } = useSettings();
  return (
    <section>
      <PageTitle>MCP</PageTitle>
      <div className="h-4" aria-hidden />
      <SettingRow label="Allow MCP connections" description="Let AI assistants you connect read your company's scans and reports.">
        <Checkbox label="Allow MCP connections" checked={toggles.mcp} onChange={(v) => setToggles((t) => ({ ...t, mcp: v }))} />
      </SettingRow>
      <SettingRow label="Server URL" description="[MCP SERVER URL]">
        <Button variant="outline" size="sm" aria-label="Copy server URL">Copy</Button>
      </SettingRow>
    </section>
  );
}
