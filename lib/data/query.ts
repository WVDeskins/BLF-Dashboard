import type { ColumnDef } from './columns'
import { daysBetweenToday, type BlockScan } from './sample-data'

export const DATE_RANGES = [
  { id: '7', label: 'Last 7 days', days: 7 },
  { id: '14', label: 'Last 14 days', days: 14 },
  { id: '30', label: 'Last 30 days', days: 30 },
  { id: '90', label: 'Last 90 days', days: 90 },
  { id: 'all', label: 'All time', days: null },
] as const

export type DateRangeId = (typeof DATE_RANGES)[number]['id']

export interface SortState {
  columnId: string
  dir: 'asc' | 'desc'
}

export const DEFAULT_SORT: SortState = { columnId: 'date', dir: 'desc' }

export interface RowFilters {
  variety: string | null
  search: string
  ranch: string
  block: string
  range: DateRangeId
}

export function filterRows(rows: BlockScan[], f: RowFilters): BlockScan[] {
  const days = DATE_RANGES.find((r) => r.id === f.range)?.days ?? null
  const needle = f.search.trim().toLowerCase()
  return rows.filter((r) => {
    if (f.variety && r.variety !== f.variety) return false
    if (f.ranch && r.ranch !== f.ranch) return false
    if (f.block && r.block !== f.block) return false
    if (days != null && daysBetweenToday(r.date) > days) return false
    if (needle && !`${r.ranch} ${r.block} ${r.variety}`.toLowerCase().includes(needle)) return false
    return true
  })
}

export function sortRows(rows: BlockScan[], columns: ColumnDef[], sort: SortState): BlockScan[] {
  const col = columns.find((c) => c.id === sort.columnId) ?? columns.find((c) => c.id === DEFAULT_SORT.columnId)
  if (!col) return rows
  const factor = sort.dir === 'asc' ? 1 : -1
  return rows
    .map((row, index) => ({ row, index, value: col.value(row) }))
    .sort((a, b) => {
      if (a.value == null && b.value == null) return a.index - b.index
      if (a.value == null) return 1
      if (b.value == null) return -1
      const diff =
        typeof a.value === 'number' && typeof b.value === 'number'
          ? a.value - b.value
          : String(a.value).localeCompare(String(b.value), undefined, { numeric: true })
      return diff === 0 ? a.index - b.index : diff * factor
    })
    .map((x) => x.row)
}

/** First click: numbers descending, text and dates ascending. A second click reverses. */
export function nextSort(current: SortState | undefined, col: ColumnDef): SortState {
  const active = current ?? DEFAULT_SORT
  if (active.columnId === col.id) return { columnId: col.id, dir: active.dir === 'asc' ? 'desc' : 'asc' }
  return { columnId: col.id, dir: col.kind === 'num' ? 'desc' : 'asc' }
}
