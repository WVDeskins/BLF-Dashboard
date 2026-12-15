"use client";

import * as RD from "@radix-ui/react-dialog";
import { useState, type MouseEvent, type ReactNode } from "react";
import { MapPin, X } from "lucide-react";
import { Button, IconButton } from "@/components/settings/ui/button";
import type { Block, Point, Ranch } from "@/lib/settings/data";
import { useSettings } from "@/lib/settings/store";
import { areaText, dotsPath, lenText, polyPath, polyPoints } from "@/lib/settings/units";

/** Placeholder map: replace with the real satellite map (Mapbox, Google, etc.). */
function MapCanvas({ children, onClick, className = "" }: { children?: ReactNode; onClick?: (e: MouseEvent<SVGSVGElement>) => void; className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 600" preserveAspectRatio="none" onClick={onClick}
      className={`block h-full w-full rounded-ui bg-[#1f2a1a] ${onClick ? "cursor-crosshair" : ""} ${className}`}
    >
      <defs>
        <pattern id="rows" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <line x1="0" y1="0" x2="0" y2="24" stroke="#2c3a24" strokeWidth="8" />
        </pattern>
      </defs>
      <rect width="1000" height="600" fill="url(#rows)" />
      <path d="M0 540 C 260 500, 520 580, 1000 520" stroke="#3a3326" strokeWidth="18" fill="none" />
      {children}
    </svg>
  );
}

function Shell({ title, description, onClose, children, footer }: {
  title: string; description: string; onClose: () => void; children: ReactNode; footer: ReactNode;
}) {
  return (
    <RD.Root open onOpenChange={(o) => !o && onClose()}>
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 z-[60] bg-black/60" />
        <RD.Content className="settings-app fixed left-1/2 top-1/2 z-[60] flex max-h-[calc(100vh-48px)] w-[calc(100%-48px)] max-w-[960px] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-2xl border border-divider bg-paper p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <RD.Title className="truncate text-xl font-semibold leading-6">{title}</RD.Title>
              <RD.Description className="mt-1 text-sm leading-5 text-neutral-400">{description}</RD.Description>
            </div>
            <RD.Close asChild><IconButton variant="ghost" aria-label="Close"><X aria-hidden /></IconButton></RD.Close>
          </div>
          {children}
          <div className="flex flex-wrap items-center justify-end gap-2">{footer}</div>
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}

/** Click on the map to add corners. Needs at least 3 corners to save. */
export function BoundaryDrawer({ title, initial, others, onCancel, onSave }: {
  title: string; initial: Point[]; others: Point[][]; onCancel: () => void; onSave: (pts: Point[]) => void;
}) {
  const { prefs } = useSettings();
  const [pts, setPts] = useState<Point[]>(initial);
  const [error, setError] = useState(false);

  function add(e: MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - r.left) / r.width) * 1000);
    const y = Math.round(((e.clientY - r.top) / r.height) * 600);
    setPts((p) => [...p, [x, y]]);
    setError(false);
  }

  const hint = error
    ? <span className="text-[#e87e7e]">Add at least 3 corners to save the boundary.</span>
    : pts.length === 0 ? "Click the map to place the first corner."
    : pts.length < 3 ? `${pts.length} ${pts.length === 1 ? "corner" : "corners"}. Add ${3 - pts.length} more to close the shape.`
    : `${pts.length} corners · ${areaText(pts, prefs)}`;

  return (
    <Shell
      title={title} onClose={onCancel}
      description="Click the map to add corners. Other blocks on this ranch are shown dashed."
      footer={
        <>
          <span role="status" className="mr-auto text-sm leading-5 text-neutral-400">{hint}</span>
          <Button variant="outline" size="sm" disabled={!pts.length} onClick={() => setPts((p) => p.slice(0, -1))}>Undo</Button>
          <Button variant="outline" size="sm" disabled={!pts.length} onClick={() => setPts([])}>Clear</Button>
          <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
          <Button variant="action" size="sm" onClick={() => (pts.length >= 3 ? onSave(pts) : setError(true))}>Save boundary</Button>
        </>
      }
    >
      <div className="aspect-[5/3] w-full min-h-0">
        <MapCanvas onClick={add}>
          {others.filter((o) => o.length >= 3).map((o, i) => (
            <polygon key={i} points={polyPoints(o)} fill="none" stroke="#cccccc" strokeOpacity={0.6} strokeWidth={2} strokeDasharray="8 6" vectorEffect="non-scaling-stroke" />
          ))}
          {pts.length >= 3 && <path d={polyPath(pts)} fill="#7cb342" fillOpacity={0.25} stroke="#a5d66b" strokeWidth={2} vectorEffect="non-scaling-stroke" />}
          {pts.length > 0 && pts.length < 3 && <polyline points={polyPoints(pts)} fill="none" stroke="#a5d66b" strokeWidth={2} vectorEffect="non-scaling-stroke" />}
          <path d={dotsPath(pts)} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </MapCanvas>
      </div>
    </Shell>
  );
}

/** Read-only view of one block: its map outline and details. */
export function BlockView({ ranch, block, onClose, onEdit }: { ranch: Ranch; block: Block; onClose: () => void; onEdit: () => void }) {
  const { prefs } = useSettings();
  const drawn = block.boundary.length >= 3;
  const details: [string, string][] = [
    ["Ranch", ranch.name], ["Crop", block.crop], ["Variety", block.variety || "None"],
    ["Plant spacing", lenText(block.plant, prefs)], ["Row spacing", lenText(block.row, prefs)],
    ["Area", drawn ? areaText(block.boundary, prefs) : "No boundary yet"],
  ];
  return (
    <Shell
      title={block.name} onClose={onClose} description={`${ranch.name} · ${block.crop}`}
      footer={<><Button variant="outline" size="sm" onClick={onClose}>Close</Button><Button variant="default" size="sm" onClick={onEdit}>Edit block</Button></>}
    >
      <div className="grid min-h-0 gap-6 md:grid-cols-[minmax(0,1fr)_240px]">
        <div className="relative aspect-[5/3] w-full">
          <MapCanvas>
            {ranch.blocks.filter((b) => b.id !== block.id && b.boundary.length >= 3).map((b) => (
              <polygon key={b.id} points={polyPoints(b.boundary)} fill="none" stroke="#cccccc" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 6" vectorEffect="non-scaling-stroke" />
            ))}
            {drawn && <path d={polyPath(block.boundary)} fill="#7cb342" fillOpacity={0.3} stroke="#a5d66b" strokeWidth={2} vectorEffect="non-scaling-stroke" />}
          </MapCanvas>
          {!drawn && (
            <div className="absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-2 rounded-ui bg-black/70 px-5 py-4 text-center text-sm">
                <MapPin className="size-5 text-yellow-500" aria-hidden />
                This block has no boundary yet.
                <span className="text-neutral-400">Use Set up in the Boundary column to draw it.</span>
              </div>
            </div>
          )}
        </div>
        <dl className="text-sm leading-5">
          {details.map(([k, v]) => (
            <div key={k} className="border-b border-divider py-3">
              <dt className="text-neutral-400">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}
