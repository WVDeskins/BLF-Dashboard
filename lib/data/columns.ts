import {
  bucketLabels,
  countColumnsFor,
  type CropConfig,
  type DistTable,
  type UnitMode,
  type ValueMode,
} from './config'
import type { BlockScan } from './sample-data'

export type ColumnSection = 'details' | 'detections' | 'measurement' | 'more'

export interface ColumnContext {
  crop: CropConfig
  variety: string
  tabId: string
  unit: UnitMode
  mode: ValueMode
}

export interface Cell {
  text: string
  /** 0–1 share of the row's strongest distribution group; drives the heatmap tint */
  tint?: number
  muted?: boolean
}

export interface ColumnDef {
  id: string
  /** key shared by columns that toggle together in the column picker */
  visKey: string
  label: string
  menuLabel: string
  note?: string
  kind: 'text' | 'date' | 'num'
  section: ColumnSection
  pin?: 'ranch' | 'block'
  width: number
  required?: boolean
  defaultVisible: boolean
  strong?: boolean
  value: (row: BlockScan) => string | number | null
  cell: (row: BlockScan) => Cell
  csv: (row: BlockScan) => string
}

export type Overrides = Record<string, boolean>

export const UNIT_LABEL: Record<UnitMode, string> = { total: 'Total', plant: 'Per plant', meter: 'Per meter' }

const widthFor = (label: string, min: number) => Math.max(min, Math.ceil(label.length * 7.5) + 56)

const NA: Cell = { text: '—', muted: true }

export const fmtInt = (n: number) => Math.round(n).toLocaleString('en-US')
const fmt1 = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const fmt2 = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function formatIsoDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]
  return `${month} ${d}, ${y}`
}

function scaleByUnit(raw: number, row: BlockScan, unit: UnitMode) {
  if (unit === 'plant') return raw / row.plants
  if (unit === 'meter') return raw / row.meters
  return raw
}

function formatByUnit(value: number, unit: UnitMode) {
  if (unit === 'plant') return fmt1(value)
  if (unit === 'meter') return fmt2(value)
  return fmtInt(value)
}

const plain = (n: number, unit: UnitMode) => (unit === 'plant' ? n.toFixed(1) : unit === 'meter' ? n.toFixed(2) : String(Math.round(n)))

export function isVisible(col: ColumnDef, overrides: Overrides) {
  if (col.required) return true
  return overrides[col.visKey] ?? col.defaultVisible
}

function detailColumns(ctx: ColumnContext): ColumnDef[] {
  const { crop } = ctx
  const coverage: ColumnDef = {
    id: 'coverage',
    visKey: 'coverage',
    label: '% of block scanned',
    menuLabel: '% of block scanned',
    kind: 'num',
    section: 'details',
    width: 150,
    defaultVisible: true,
    value: (r) => r.scannedPct,
    cell: (r) => ({ text: `${r.scannedPct}%`, muted: false }),
    csv: (r) => String(r.scannedPct),
  }

  const cols: ColumnDef[] = [
    {
      id: 'ranch',
      visKey: 'ranch',
      label: 'Ranch',
      menuLabel: 'Ranch',
      note: 'Always shown',
      kind: 'text',
      section: 'details',
      pin: 'ranch',
      width: 140,
      required: true,
      defaultVisible: true,
      value: (r) => r.ranch,
      cell: (r) => ({ text: r.ranch }),
      csv: (r) => r.ranch,
    },
    {
      id: 'block',
      visKey: 'block',
      label: 'Block',
      menuLabel: 'Block',
      note: 'Always shown',
      kind: 'text',
      section: 'details',
      pin: 'block',
      width: 100,
      required: true,
      defaultVisible: true,
      value: (r) => r.block,
      cell: (r) => ({ text: r.block }),
      csv: (r) => r.block,
    },
    {
      id: 'date',
      visKey: 'date',
      label: 'Scan date',
      menuLabel: 'Scan date',
      kind: 'date',
      section: 'details',
      width: 140,
      defaultVisible: true,
      value: (r) => r.date,
      cell: (r) => ({ text: formatIsoDate(r.date) }),
      csv: (r) => r.date,
    },
  ]

  if (!crop.splitByVariety) {
    cols.push({
      id: 'variety',
      visKey: 'variety',
      label: 'Variety',
      menuLabel: 'Variety',
      kind: 'text',
      section: 'details',
      width: 190,
      defaultVisible: true,
      value: (r) => r.variety,
      cell: (r) => ({ text: r.variety }),
      csv: (r) => r.variety,
    })
  }

  cols.push(coverage)
  return cols
}

function moreColumns(): ColumnDef[] {
  const make = (
    key: string,
    label: string,
    unitText: string,
    width: number,
    pick: (r: BlockScan) => number,
    format: (n: number) => string,
  ): ColumnDef => ({
    id: `more:${key}`,
    visKey: `more:${key}`,
    label,
    menuLabel: label,
    kind: 'num',
    section: 'more',
    width,
    defaultVisible: false,
    value: pick,
    cell: (r) => ({ text: `${format(pick(r))} ${unitText}` }),
    csv: (r) => format(pick(r)),
  })
  return [
    make('speed', 'Avg speed (km/h)', 'km/h', 150, (r) => r.avgSpeedKmh, (n) => n.toFixed(1)),
    make('exposure', 'Exposure (ms)', 'ms', 130, (r) => r.exposureMs, (n) => n.toFixed(2)),
    make('gain', 'Gain (dB)', 'dB', 110, (r) => r.gainDb, (n) => String(n)),
    make('duration', 'Scan duration (min)', 'min', 160, (r) => r.durationMin, (n) => String(n)),
  ]
}

function countTabColumns(ctx: ColumnContext): ColumnDef[] {
  const { crop, variety, unit, mode } = ctx
  const applicable = countColumnsFor(crop, variety)
  const shareIds = applicable.filter((c) => !c.sumOfGroup && !c.excludeFromShare).map((c) => c.id)
  const denominator = (r: BlockScan) => shareIds.reduce((s, id) => s + (r.counts[id] ?? 0), 0)

  return applicable.map((c) => {
    const asShare = mode === 'pct' && !c.excludeFromShare
    const numeric = (r: BlockScan): number | null => {
      const raw = r.counts[c.id]
      if (raw == null) return null
      if (asShare) {
        const denom = denominator(r)
        return denom ? (raw / denom) * 100 : 0
      }
      return scaleByUnit(raw, r, unit)
    }
    return {
      id: `count:${c.id}`,
      visKey: `count:${c.id}`,
      label: c.label,
      menuLabel: c.label,
      kind: 'num',
      section: 'detections',
      width: widthFor(c.label, 110),
      defaultVisible: true,
      strong: true,
      value: numeric,
      cell: (r) => {
        const v = numeric(r)
        if (v == null) return NA
        return { text: asShare ? `${fmt1(v)}%` : formatByUnit(v, unit) }
      },
      csv: (r) => {
        const v = numeric(r)
        if (v == null) return ''
        return asShare ? v.toFixed(1) : plain(v, unit)
      },
    }
  })
}

function distTabColumns(ctx: ColumnContext, dist: DistTable): ColumnDef[] {
  const { unit, mode } = ctx
  const key = (s: string) => `${dist.id}:${s}`
  const cols: ColumnDef[] = []
  const section: ColumnSection = 'measurement'

  if (dist.withTotal) {
    const label = `Total ${dist.ofLabel.toLowerCase()}`
    const total = (r: BlockScan) => {
      const raw = r.counts[dist.of]
      return raw == null ? null : scaleByUnit(raw, r, unit)
    }
    cols.push({
      id: key('total'),
      visKey: key('total'),
      label,
      menuLabel: label,
      kind: 'num',
      section,
      width: widthFor(label, 140),
      defaultVisible: true,
      strong: true,
      value: total,
      cell: (r) => {
        const v = total(r)
        return v == null ? NA : { text: formatByUnit(v, unit) }
      },
      csv: (r) => {
        const v = total(r)
        return v == null ? '' : plain(v, unit)
      },
    })
    const measurable = `Measurable ${dist.ofLabel.toLowerCase()}`
    cols.push({
      id: key('measured'),
      visKey: key('measured'),
      label: measurable,
      menuLabel: measurable,
      kind: 'num',
      section,
      width: widthFor(measurable, 150),
      defaultVisible: true,
      strong: true,
      value: (r) => r.distributions[dist.id].measured,
      cell: (r) => ({ text: fmtInt(r.distributions[dist.id].measured) }),
      csv: (r) => String(r.distributions[dist.id].measured),
    })
  } else {
    cols.push({
      id: key('measured'),
      visKey: key('measured'),
      label: 'Measured',
      menuLabel: 'Measured',
      kind: 'num',
      section,
      width: 120,
      defaultVisible: true,
      strong: true,
      value: (r) => r.distributions[dist.id].measured,
      cell: (r) => ({ text: fmtInt(r.distributions[dist.id].measured) }),
      csv: (r) => String(r.distributions[dist.id].measured),
    })
  }

  cols.push({
    id: key('avg'),
    visKey: key('avg'),
    label: `Avg (${dist.unit})`,
    menuLabel: `Avg (${dist.unit})`,
    kind: 'num',
    section,
    width: 110,
    defaultVisible: true,
    strong: true,
    value: (r) => r.distributions[dist.id].avg,
    cell: (r) => ({ text: r.distributions[dist.id].avg.toFixed(1) }),
    csv: (r) => r.distributions[dist.id].avg.toFixed(1),
  })

  const groupsKey = key('groups')
  bucketLabels(dist).forEach((label, i) => {
    const share = (r: BlockScan) => {
      const d = r.distributions[dist.id]
      return d.measured ? (d.buckets[i] / d.measured) * 100 : 0
    }
    const numeric = (r: BlockScan) => (mode === 'pct' ? share(r) : r.distributions[dist.id].buckets[i])
    cols.push({
      id: key(`bucket${i}`),
      visKey: groupsKey,
      label: `${label}`,
      menuLabel: `${dist.measure} groups (${dist.step} ${dist.unit})`,
      kind: 'num',
      section,
      width: 96,
      defaultVisible: true,
      value: numeric,
      cell: (r) => {
        const d = r.distributions[dist.id]
        const shares = d.buckets.map((b) => (d.measured ? b / d.measured : 0))
        const max = Math.max(...shares) || 1
        const text = mode === 'pct' ? `${fmt1(share(r))}%` : fmtInt(d.buckets[i])
        return { text, tint: shares[i] / max }
      },
      csv: (r) => (mode === 'pct' ? share(r).toFixed(1) : String(r.distributions[dist.id].buckets[i])),
    })
  })

  return cols
}

export function buildColumns(ctx: ColumnContext): ColumnDef[] {
  const tab =
    ctx.tabId === 'count'
      ? countTabColumns(ctx)
      : distTabColumns(ctx, ctx.crop.dists.find((d) => d.id === ctx.tabId) ?? ctx.crop.dists[0])
  const details = detailColumns(ctx)
  return [...details, ...moreColumns(), ...tab]
}

export interface MenuEntry {
  visKey: string
  label: string
  note?: string
  required?: boolean
  checked: boolean
}

export interface MenuSection {
  title: string
  entries: MenuEntry[]
}

export function buildMenu(columns: ColumnDef[], overrides: Overrides): MenuSection[] {
  const titles: Record<ColumnSection, string> = {
    details: 'Block details',
    detections: 'Detections',
    measurement: 'Measurement',
    more: 'More columns',
  }
  const order: ColumnSection[] = ['details', 'detections', 'measurement', 'more']
  return order
    .map((section) => {
      const seen = new Set<string>()
      const entries: MenuEntry[] = []
      for (const col of columns) {
        if (col.section !== section || seen.has(col.visKey)) continue
        seen.add(col.visKey)
        entries.push({
          visKey: col.visKey,
          label: col.menuLabel,
          note: col.note,
          required: col.required,
          checked: isVisible(col, overrides),
        })
      }
      return { title: titles[section], entries }
    })
    .filter((s) => s.entries.length > 0)
}

export function hasCustomColumns(columnsByTab: ColumnDef[][], overrides: Overrides) {
  return columnsByTab.some((cols) => cols.some((c) => !c.required && isVisible(c, overrides) !== c.defaultVisible))
}
