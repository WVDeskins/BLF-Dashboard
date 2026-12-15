"use client";

import * as RD from "@radix-ui/react-dialog";
import { useState, type ComponentType } from "react";
import {
  Building2, FlaskConical, Inbox, Info, KeyRound, LayoutGrid, Rows3, Settings, Share2, Sprout, User, X, type LucideIcon,
} from "lucide-react";
import clsx from "clsx";
import { IconButton } from "@/components/settings/ui/button";
import { NotificationsPage, PreferencesPage, ProfilePage } from "./pages/account-pages";
import { GeneralPage, MembersPage, RanchesPage, StagesPage, VarietiesPage } from "./pages/company-pages";
import { ApiKeysPage, BetaPage, McpPage } from "./pages/feature-pages";
import { SettingsDialogs } from "./dialogs";
import "./settings.css";

export type SettingsPageId =
  | "profile" | "preferences" | "notifications"
  | "general" | "members" | "ranches" | "varieties" | "stages"
  | "api" | "beta" | "mcp";

const NAV: { group: string; items: { id: SettingsPageId; label: string; icon: LucideIcon; page: ComponentType }[] }[] = [
  { group: "Account", items: [
    { id: "profile", label: "Profile", icon: User, page: ProfilePage },
    { id: "preferences", label: "Preferences", icon: Settings, page: PreferencesPage },
    { id: "notifications", label: "Notifications", icon: Inbox, page: NotificationsPage },
  ] },
  { group: "Company", items: [
    { id: "general", label: "General", icon: Info, page: GeneralPage },
    { id: "members", label: "Members", icon: Building2, page: MembersPage },
    { id: "ranches", label: "Ranches & Blocks", icon: LayoutGrid, page: RanchesPage },
    { id: "varieties", label: "Varieties", icon: Sprout, page: VarietiesPage },
    { id: "stages", label: "Stages", icon: Rows3, page: StagesPage },
  ] },
  { group: "Features", items: [
    { id: "api", label: "API keys", icon: KeyRound, page: ApiKeysPage },
    { id: "beta", label: "Beta features", icon: FlaskConical, page: BetaPage },
    { id: "mcp", label: "MCP", icon: Share2, page: McpPage },
  ] },
];

/**
 * Settings modal. Open it from the settings cog in the primary navigation.
 * Must be rendered inside <SettingsProvider>. Clicking outside or pressing Escape closes it.
 */
export function SettingsModal({ open, onOpenChange, initialPage = "profile" }: {
  open: boolean; onOpenChange: (open: boolean) => void; initialPage?: SettingsPageId;
}) {
  const [page, setPage] = useState<SettingsPageId>(initialPage);
  const current = NAV.flatMap((g) => g.items).find((i) => i.id === page)!;
  const Page = current.page;

  return (
    <RD.Root open={open} onOpenChange={onOpenChange}>
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 z-40 bg-black/60" />
        <RD.Content
          aria-describedby={undefined}
          className="settings-app fixed left-1/2 top-1/2 z-40 flex h-[min(calc(100vh-96px),800px)] w-[calc(100%-48px)] max-w-[1120px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-divider bg-paper text-white"
        >
          <RD.Title className="sr-only">Settings</RD.Title>
          <nav aria-label="Settings sections" className="flex w-60 shrink-0 flex-col gap-6 overflow-y-auto bg-neutral-1000 px-3 py-6">
            {NAV.map((g) => (
              <div key={g.group}>
                <div className="px-3 pb-2 text-xs font-medium leading-4 text-neutral-400">{g.group}</div>
                <ul className="flex flex-col gap-0.5">
                  {g.items.map(({ id, label, icon: Icon }) => {
                    const active = id === page;
                    return (
                      <li key={id}>
                        <button
                          type="button" aria-current={active ? "page" : undefined} onClick={() => setPage(id)}
                          className={clsx("flex h-9 w-full items-center gap-2.5 rounded-ui px-3 text-left text-sm leading-5", active ? "bg-neutral-850" : "text-neutral-200 hover:bg-white/5")}
                        >
                          <Icon className={clsx("size-4 shrink-0", active ? "text-brand-500" : "text-neutral-400")} aria-hidden />
                          {label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="relative min-w-0 flex-1 overflow-y-auto" style={{ padding: "40px 56px 48px 40px" }}>
            <RD.Close asChild>
              <IconButton variant="ghost" aria-label="Close settings" className="absolute right-4 top-4"><X aria-hidden /></IconButton>
            </RD.Close>
            <Page key={page} />
          </div>
          <SettingsDialogs />
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}
