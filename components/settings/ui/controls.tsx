"use client";

import * as RC from "@radix-ui/react-checkbox";
import * as RT from "@radix-ui/react-tooltip";
import { Check, Info, Minus } from "lucide-react";
import clsx from "clsx";
import type { ReactNode, InputHTMLAttributes } from "react";

/** Checkbox in the primary color. Also used for toggles. 42px hit area. */
export function Checkbox({ checked, onChange, label, indeterminate }: {
  checked: boolean; onChange: (v: boolean) => void; label: string; indeterminate?: boolean;
}) {
  return (
    <RC.Root
      checked={indeterminate ? "indeterminate" : checked}
      onCheckedChange={(v) => onChange(v === true)}
      aria-label={label}
      className="group grid size-[42px] shrink-0 place-items-center rounded-full hover:bg-white/5"
    >
      <span className="grid size-[18px] place-items-center rounded-[3px] border-2 border-neutral-400 group-data-[state=checked]:border-brand-500 group-data-[state=checked]:bg-brand-500 group-data-[state=indeterminate]:border-brand-500 group-data-[state=indeterminate]:bg-brand-500">
        <RC.Indicator>
          {indeterminate ? <Minus className="size-3.5 text-neutral-950" strokeWidth={3} /> : <Check className="size-3.5 text-neutral-950" strokeWidth={3} />}
        </RC.Indicator>
      </span>
    </RC.Root>
  );
}

/** Info icon with a tooltip. It is focusable, so keyboard users can reach it. */
export function InfoTip({ text, label = "More information" }: { text: ReactNode; label?: string }) {
  return (
    <RT.Provider delayDuration={150}>
      <RT.Root>
        <RT.Trigger asChild>
          <button type="button" aria-label={label} className="inline-grid size-5 place-items-center rounded-full text-neutral-400 hover:text-white">
            <Info className="size-4" aria-hidden />
          </button>
        </RT.Trigger>
        <RT.Portal>
          <RT.Content sideOffset={6} className="settings-app z-[100] max-w-72 rounded-md bg-black px-3 py-2 text-xs leading-4 text-white shadow-none">
            {text}
            <RT.Arrow className="fill-black" />
          </RT.Content>
        </RT.Portal>
      </RT.Root>
    </RT.Provider>
  );
}

/** Text input built from the theme tokens. */
export function TextField({ label, error, id, className, ...input }: InputHTMLAttributes<HTMLInputElement> & {
  label: string; error?: string; id: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm leading-5">
      <span>{label}</span>
      <input
        id={id}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={clsx(
          "h-8 w-full rounded-ui bg-neutral-950 px-3 text-sm text-white outline-none focus:border-brand-300",
          error ? "border border-red-400" : "border-[0.5px] border-neutral-700",
          className,
        )}
        {...input}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </label>
  );
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return <span id={id} className="text-xs leading-4 text-red-300">{children}</span>;
}

/** A settings row: label + description on the left, control on the right. */
export function SettingRow({ label, description, children, className }: {
  label: ReactNode; description?: ReactNode; children?: ReactNode; className?: string;
}) {
  return (
    <div className={clsx("flex items-center justify-between gap-6 py-4", className)}>
      <div className="min-w-0 text-sm leading-5">
        <div>{label}</div>
        {description && <div className="text-neutral-400">{description}</div>}
      </div>
      {children && <div className="ml-auto flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  );
}

export function SectionHeading({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mt-8 mb-1 flex items-end justify-between gap-4 border-b border-divider pb-3">
      <h2 className="text-sm font-semibold leading-5">{children}</h2>
      {aside}
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="text-2xl font-semibold leading-7">{children}</h1>;
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" }) {
  return (
    <span className={clsx(
      "mr-1.5 inline-flex h-5 items-center rounded-md px-2 text-xs font-medium",
      tone === "brand" ? "bg-brand-900 text-brand-300" : "bg-neutral-850 text-white",
    )}>{children}</span>
  );
}

/** Table shell: header row on neutral-850, rows divided by the divider token. Scrolls sideways when narrow. */
export function DataTable({ columns, minWidth, children, header }: {
  columns: string; minWidth: number; children: ReactNode; header: ReactNode[];
}) {
  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth }}>
        <div role="row" className="grid items-center gap-3 whitespace-nowrap bg-neutral-850 px-4 py-2.5 text-sm leading-5 text-neutral-400" style={{ gridTemplateColumns: columns }}>
          {header.map((h, i) => <div role="columnheader" key={i}>{h}</div>)}
        </div>
        {children}
      </div>
    </div>
  );
}

export function DataRow({ columns, children }: { columns: string; children: ReactNode }) {
  return (
    <div role="row" className="grid items-center gap-3 border-b border-divider px-4 py-2 text-sm leading-5" style={{ gridTemplateColumns: columns }}>
      {children}
    </div>
  );
}

export function EmptyRow({ children }: { children: ReactNode }) {
  return <div className="border-b border-divider p-4 text-sm leading-5 text-neutral-400">{children}</div>;
}
