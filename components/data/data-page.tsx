'use client'

import { useCallback, useMemo, useState } from 'react'
import {
  CROPS,
  countColumnsFor,
  tabsFor,
  type CropId,
  type UnitMode,
  type ValueMode,
} from '@/lib/data/config'
import {
  UNIT_LABEL,
  buildColumns,
  buildMenu,
  hasCustomColumns,
  isVisible,
  type Overrides,
} from '@/lib/data/columns'
import { DATE_RANGES, filterRows, nextSort, sortRows, DEFAULT_SORT, type DateRangeId, type SortState } from '@/lib/data/query'
import { getScans } from '@/lib/data/sample-data'
import { buildCsv, csvFilename, downloadCsv } from '@/lib/data/csv'
import { Button, Icon, IconButton, Typography } from './kit'
import { FilterSelect, SearchField, SegmentedToggle, UnderlineTabs } from './controls'
import { ColumnsMenu } from './columns-menu'
import { DataTable } from './data-table'
import { DownloadDialog } from './download-dialog'

const PAGE_SIZE = 10

const UNIT_OPTIONS: { value: UnitMode; label: string }[] = [
  { value: 'total', label: UNIT_LABEL.total },
  { value: 'plant', label: UNIT_LABEL.plant },
  { value: 'meter', label: UNIT_LABEL.meter },
]
const MODE_OPTIONS: { value: ValueMode; label: string; ariaLabel: string }[] = [
  { value: 'pct', label: '%', ariaLabel: 'Show percentages' },
  { value: 'num', label: '#', ariaLabel: 'Show counts' },
]

export function DataPage({ cropId }: { cropId: CropId }) {
  const crop = CROPS[cropId]
  const allRows = useMemo(() => getScans(cropId), [cropId])

  const [variety, setVariety] = useState<string | null>(crop.splitByVariety ? crop.varieties[0] : null)
  const [search, setSearch] = useState('')
  const [ranch, setRanch] = useState('')
  const [block, setBlock] = useState('')
  const [range, setRange] = useState<DateRangeId>('30')
  const [unit, setUnit] = useState<UnitMode>('total')
  const [mode, setMode] = useState<ValueMode>('num')
  const [tab, setTab] = useState('count')
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const [sorts, setSorts] = useState<Record<string, SortState>>({})
  const [overrides, setOverrides] = useState<Overrides>({})
  const [downloadOpen, setDownloadOpen] = useState(false)

  const ctx = useMemo(() => ({ crop, variety: variety ?? crop.varieties[0], unit, mode }), [crop, variety, unit, mode])
  const tabs = useMemo(() => tabsFor(crop), [crop])

  const columnsByTab = useMemo(() => tabs.map((t) => buildColumns({ ...ctx, tabId: t.id })), [tabs, ctx])
  const allColumns = columnsByTab[Math.max(0, tabs.findIndex((t) => t.id === tab))]
  const visibleColumns = useMemo(() => allColumns.filter((c) => isVisible(c, overrides)), [allColumns, overrides])
  const menuSections = useMemo(() => buildMenu(allColumns, overrides), [allColumns, overrides])
  const customized = useMemo(() => hasCustomColumns(columnsByTab, overrides), [columnsByTab, overrides])

  const varietyRows = useMemo(
    () => (variety ? allRows.filter((r) => r.variety === variety) : allRows),
    [allRows, variety],
  )
  const ranchOptions = useMemo(
    () => [{ value: '', label: 'All ranches' }, ...[...new Set(varietyRows.map((r) => r.ranch))].sort().map((r) => ({ value: r, label: r }))],
    [varietyRows],
  )
  const blockOptions = useMemo(() => {
    const scoped = ranch ? varietyRows.filter((r) => r.ranch === ranch) : varietyRows
    return [
      { value: '', label: 'All blocks' },
      ...scoped.map((r) => ({ value: r.block, label: crop.splitByVariety ? r.block : `${r.block} · ${r.variety}` })),
    ]
  }, [varietyRows, ranch, crop.splitByVariety])

  const filtered = useMemo(
    () => filterRows(allRows, { variety, search, ranch, block, range }),
    [allRows, variety, search, ranch, block, range],
  )
  const sorted = useMemo(
    () => sortRows(filtered, allColumns, sorts[tab] ?? DEFAULT_SORT),
    [filtered, allColumns, sorts, tab],
  )

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount - 1)
  const pageRows = sorted.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE)
  const selectedRows = useMemo(() => sorted.filter((r) => selected.has(r.key)), [sorted, selected])
  const from = sorted.length === 0 ? 0 : safePage * PAGE_SIZE + 1
  const to = Math.min(sorted.length, (safePage + 1) * PAGE_SIZE)

  const rangeLabel = DATE_RANGES.find((r) => r.id === range)?.label ?? ''
  const filtersActive = Boolean(search.trim() || ranch || block)

  const updateFilter = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value)
    setPage(0)
  }

  const changeRanch = (value: string) => {
    setRanch(value)
    setBlock('')
    setPage(0)
  }

  const changeVariety = (id: string) => {
    setVariety(id)
    setRanch('')
    setBlock('')
    setPage(0)
    setSelected(new Set())
  }

  const toggleRow = useCallback((key: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (!next.delete(key)) next.add(key)
      return next
    })
  }, [])

  const togglePage = () => {
    setSelected((prev) => {
      const next = new Set(prev)
      const allSelected = pageRows.length > 0 && pageRows.every((r) => next.has(r.key))
      pageRows.forEach((r) => (allSelected ? next.delete(r.key) : next.add(r.key)))
      return next
    })
  }

  const changeColumns = (next: Overrides) => {
    setOverrides(next)
    setSorts({})
    setPage(0)
  }

  const exportDownload = (countIds: string[], distIds: string[]) => {
    const rows = selectedRows.length ? selectedRows : sorted
    const csv = buildCsv({ crop, rows, ctx: { crop, variety: ctx.variety, unit, mode }, overrides, countIds, distIds })
    downloadCsv(csvFilename(crop, variety, selectedRows.length > 0), csv)
    setDownloadOpen(false)
  }

  const scope = [
    selectedRows.length
      ? `${selectedRows.length} selected ${selectedRows.length === 1 ? 'row' : 'rows'}`
      : `All ${sorted.length} rows`,
    rangeLabel,
    UNIT_LABEL[unit],
    mode === 'pct' ? '%' : '#',
  ].join(' · ')

  const emptyMessage = filtersActive
    ? 'No scans match these filters. Clear the search or choose a different ranch or block.'
    : 'No scans in this date range. Choose a longer range to see earlier scans.'

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col">
      <header className="flex items-center justify-between gap-4">
        <Typography variant="h3" component="h1">
          {crop.title}
        </Typography>
        <Button variant="action" startIcon={<Icon name="Download" />} onClick={() => setDownloadOpen(true)}>
          Download
        </Button>
      </header>

      {crop.splitByVariety && variety && (
        <div className="mt-2">
          <UnderlineTabs
            label="Variety"
            bordered
            tabs={crop.varieties.map((v) => ({ id: v, label: v }))}
            value={variety}
            onChange={changeVariety}
          />
        </div>
      )}

      <div role="group" aria-label="Filters" className="mt-5 flex flex-wrap items-center justify-start gap-2">
        <SearchField
          value={search}
          onChange={updateFilter(setSearch)}
          placeholder="Search ranch, block or variety"
        />
        <FilterSelect label="Ranch" value={ranch} options={ranchOptions} onChange={changeRanch} searchable />
        <FilterSelect label="Block" value={block} options={blockOptions} onChange={updateFilter(setBlock)} searchable />
        <FilterSelect
          label="Date range"
          value={range}
          options={DATE_RANGES.map((r) => ({ value: r.id, label: r.label }))}
          onChange={(v) => updateFilter(setRange)(v as DateRangeId)}
        />
        <SegmentedToggle label="Count unit" value={unit} options={UNIT_OPTIONS} onChange={setUnit} />
        <SegmentedToggle label="Value type" value={mode} options={MODE_OPTIONS} onChange={setMode} />
      </div>

      <section aria-label={`${crop.title} table`} className="mt-4 rounded-[10px] border border-n800 bg-n900">
        <div className="flex items-center justify-between gap-4 px-4 pb-4 pt-2">
          <UnderlineTabs label="Table" tabs={tabs} value={tab} onChange={setTab} />
          <ColumnsMenu
            sections={menuSections}
            customized={customized}
            onToggle={(visKey, checked) => changeColumns({ ...overrides, [visKey]: checked })}
            onReset={() => changeColumns({})}
          />
        </div>
        <DataTable
          columns={visibleColumns}
          rows={pageRows}
          selected={selected}
          onToggleRow={toggleRow}
          onTogglePage={togglePage}
          sort={sorts[tab]}
          onSort={(col) => setSorts((prev) => ({ ...prev, [tab]: nextSort(prev[tab], col) }))}
          emptyMessage={emptyMessage}
        />
      </section>

      <nav aria-label="Pagination" className="mt-4 flex items-center gap-1">
        <IconButton
          variant="ghost"
          aria-label="Previous page"
          disabled={safePage === 0}
          onClick={() => setPage(safePage - 1)}
        >
          <Icon name="ChevronLeft" />
        </IconButton>
        <IconButton
          variant="ghost"
          aria-label="Next page"
          disabled={safePage >= pageCount - 1}
          onClick={() => setPage(safePage + 1)}
        >
          <Icon name="ChevronRight" />
        </IconButton>
        <p className="ml-2 text-n400" aria-live="polite">
          {sorted.length === 0 ? '0 results' : `${from}–${to} of ${sorted.length} results`}
          {selectedRows.length > 0 && (
            <span className="text-white">
              {' · '}
              {selectedRows.length} {selectedRows.length === 1 ? 'row' : 'rows'} selected
            </span>
          )}
        </p>
      </nav>

      {downloadOpen && (
        <DownloadDialog
          title={`Download ${crop.title}`}
          scope={scope}
          crop={crop}
          countColumns={countColumnsFor(crop, ctx.variety)}
          onClose={() => setDownloadOpen(false)}
          onDownload={exportDownload}
        />
      )}
    </div>
  )
}
