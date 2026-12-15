"use client";

import * as RD from "@radix-ui/react-dialog";
import * as DM from "@radix-ui/react-dropdown-menu";
import { ArrowRightLeft, EllipsisVertical, Eye, Pencil, Trash2 } from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { Button, IconButton } from "./button";

/**
 * Small modal used for every add/edit form. Clicking outside or pressing Escape closes it.
 * The submit button is always enabled; forms show field errors on submit instead.
 */
export function FormDialog({ open, onClose, title, hint, cta, onSubmit, children }: {
  open: boolean; onClose: () => void; title: string; hint?: ReactNode; cta: string;
  onSubmit: () => void; children: ReactNode;
}) {
  function submit(e: FormEvent) { e.preventDefault(); onSubmit(); }
  return (
    <RD.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <RD.Content className="settings-app fixed left-1/2 top-1/2 z-50 w-[calc(100%-48px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-divider bg-paper p-6 text-white">
          <form onSubmit={submit} noValidate className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <RD.Title className="text-xl font-semibold leading-6">{title}</RD.Title>
              {hint ? <RD.Description className="text-sm leading-5 text-neutral-400">{hint}</RD.Description> : <RD.Description className="sr-only">{title}</RD.Description>}
            </div>
            <div className="flex flex-col gap-4">{children}</div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
              <Button variant="action" size="sm" type="submit">{cta}</Button>
            </div>
          </form>
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}

/** Destructive confirmation. Focus starts on Cancel so Enter never deletes by accident. */
export function ConfirmDialog({ open, title, body, cta, onCancel, onConfirm }: {
  open: boolean; title: string; body: string; cta: string; onCancel: () => void; onConfirm: () => void;
}) {
  return (
    <RD.Root open={open} onOpenChange={(o) => !o && onCancel()}>
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <RD.Content role="alertdialog" className="settings-app fixed left-1/2 top-1/2 z-50 w-[calc(100%-48px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-divider bg-paper p-6 text-white">
          <div className="flex items-start gap-3">
            <div aria-hidden className="grid size-8 shrink-0 place-items-center rounded-ui bg-red-900 text-red-300"><Trash2 className="size-4" /></div>
            <div className="flex min-w-0 flex-col gap-1">
              <RD.Title className="break-words text-xl font-semibold leading-6">{title}</RD.Title>
              <RD.Description className="text-sm leading-5 text-neutral-400">{body}</RD.Description>
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <RD.Close asChild><Button variant="outline" size="sm" autoFocus>Cancel</Button></RD.Close>
            <Button variant="danger" size="sm" onClick={onConfirm}>{cta}</Button>
          </div>
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}

/** Row overflow menu (vertical dots) with Edit, optional View and Move, and Delete. */
export function RowMenu({ label, onEdit, onView, onMove, onDelete }: {
  label: string; onEdit: () => void; onView?: () => void; onMove?: () => void; onDelete: () => void;
}) {
  const item = "flex cursor-pointer select-none items-center gap-2.5 px-4 py-2.5 text-sm outline-none data-[highlighted]:bg-white/10 [&_svg]:size-4";
  return (
    <DM.Root modal={false}>
      <DM.Trigger asChild>
        <IconButton variant="ghost" aria-label={`Actions for ${label}`}><EllipsisVertical aria-hidden /></IconButton>
      </DM.Trigger>
      <DM.Portal>
        <DM.Content align="end" sideOffset={4} className="settings-app z-[100] w-44 rounded-ui border border-divider bg-neutral-950 py-1 text-white">
          <DM.Item className={item} onSelect={onEdit}><Pencil aria-hidden />Edit</DM.Item>
          {onView && <DM.Item className={item} onSelect={onView}><Eye aria-hidden />View</DM.Item>}
          {onMove && <DM.Item className={item} onSelect={onMove}><ArrowRightLeft aria-hidden />Move</DM.Item>}
          <DM.Separator className="my-1 h-px bg-divider" />
          <DM.Item className={`${item} text-red-300`} onSelect={onDelete}><Trash2 aria-hidden />Delete</DM.Item>
        </DM.Content>
      </DM.Portal>
    </DM.Root>
  );
}
