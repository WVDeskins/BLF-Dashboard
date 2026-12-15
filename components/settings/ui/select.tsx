"use client";

import * as RS from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import clsx from "clsx";

export interface Option { value: string; label: string }

/**
 * Select. Trigger: grey gradient, 12px semibold label.
 * size "sm" is 2rem tall, for dense rows.
 */
export function Select({
  options, value, onChange, placeholder, size = "sm", invalid, className, ...aria
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  size?: "sm" | "md";
  invalid?: boolean;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}) {
  return (
    <RS.Root value={value || undefined} onValueChange={onChange}>
      <RS.Trigger
        {...aria}
        aria-invalid={invalid || undefined}
        className={clsx(
          "inline-flex shrink-0 items-center justify-between gap-2 rounded-ui border-[0.5px] border-neutral-700 bg-gradient-to-b from-neutral-750 to-neutral-800 text-xs font-semibold text-white",
          "hover:from-neutral-700 data-[placeholder]:text-neutral-400",
          size === "sm" ? "h-8 pl-3 pr-2" : "h-11 pl-4 pr-3",
          invalid && "ring-1 ring-red-400",
          className,
        )}
      >
        <RS.Value placeholder={placeholder} />
        <RS.Icon><ChevronDown className="size-4 text-white" aria-hidden /></RS.Icon>
      </RS.Trigger>
      <RS.Portal>
        <RS.Content
          position="popper"
          sideOffset={4}
          align="end"
          className="settings-app z-[100] max-h-60 min-w-48 overflow-hidden rounded-ui border border-neutral-800 bg-neutral-950 text-white"
        >
          <RS.Viewport className="py-1">
            {options.map((o) => (
              <RS.Item
                key={o.value}
                value={o.value}
                className="flex cursor-pointer select-none items-center justify-between gap-3 px-4 py-2.5 text-sm outline-none data-[highlighted]:bg-white/10"
              >
                <RS.ItemText>{o.label}</RS.ItemText>
                <RS.ItemIndicator><Check className="size-4 text-brand-500" aria-hidden /></RS.ItemIndicator>
              </RS.Item>
            ))}
          </RS.Viewport>
        </RS.Content>
      </RS.Portal>
    </RS.Root>
  );
}
