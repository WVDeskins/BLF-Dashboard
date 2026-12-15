'use client'

import { useRef, useState } from 'react'
import type { ColumnDef } from '@/lib/data/columns'
import type { BlockScan } from '@/lib/data/sample-data'
import { DEFAULT_SORT, type SortState } from '@/lib/data/query'
import { Checkbox, Icon } from './kit'

const CHECK_WIDTH = 40
const RANCH_LEFT = CHECK_WIDTH
const BLOCK_LEFT = CHECK_WIDTH + 140
const SCROLL_SHADOW = '6px 0 8px -4px rgba(0,0,0,.6)'
const HOVER_OVERLAY = 'group-hover:[background-image:linear-gradient(rgba(255,255,255,.04),rgba(255,255,255,.04))]'

function pinStyle(col: ColumnDef, scrolled: boolean): React.CSSProperties | undefined {
  if (col.pin === 'ranch') return { position: 'sticky', left: RANCH_LEFT }
  if (col.pin === 'block') {
    return { position: 'sticky', left: BLOCK_LEFT, boxShadow: scrolled ? SCROLL_SHADOW : undefined }
  }
  return undefined
}

function HeaderCheckbox({
  pageRows,
  selected,
  onToggle,
}: {
  pageRows: BlockScan[]
  selected: Set<string>
  onToggle: () => void
}) {
  const count = pageRows.filter((r) => selected.has(r.key)).length
  const all = pageRows.length > 0 && count === pageRows.length
  return (
    <Checkbox
      checked={all}
      indeterminate={count > 0 && !all}
      onChange={onToggle}
      disabled={pageRows.length === 0}
      inputProps={{ 'aria-label': 'Select all rows on this page' }}
    />
  )
}

export function DataTable({
  columns,
  rows,
  selected,
  onToggleRow,
  onTogglePage,
  sort,
  onSort,
  emptyMessage,
}: {
  columns: ColumnDef[]
  rows: BlockScan[]
  selected: Set<string>
  onToggleRow: (key: string) => void
  onTogglePage: () => void
  sort: SortState | undefined
  onSort: (col: ColumnDef) => void
  emptyMessage: string
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const activeSort = sort ?? DEFAULT_SORT
  const minWidth = CHECK_WIDTH + columns.reduce((sum, c) => sum + c.width, 0)

  return (
    <div
      ref={scrollRef}
      onScroll={(event) => setScrolled(event.currentTarget.scrollLeft > 0)}
      className="overflow-x-auto rounded-b-[10px]"
    >
      <table className="w-full table-fixed text-sm" style={{ minWidth }}>
        <colgroup>
          <col style={{ width: CHECK_WIDTH }} />
          {columns.map((col) => (
            <col key={col.id} style={{ width: col.width }} />
          ))}
          <col />
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky left-0 z-[3] h-10 bg-n850 pl-4 align-middle"
              style={{ width: CHECK_WIDTH }}
            >
              <HeaderCheckbox pageRows={rows} selected={selected} onToggle={onTogglePage} />
            </th>
            {columns.map((col) => {
              const isActive = activeSort.columnId === col.id
              const ariaSort = isActive ? (activeSort.dir === 'asc' ? 'ascending' : 'descending') : 'none'
              const sortIconName = isActive ? (activeSort.dir === 'asc' ? 'SortAsc' : 'SortDesc') : 'Sort'
              return (
                <th
                  key={col.id}
                  scope="col"
                  aria-sort={ariaSort}
                  className={`h-10 bg-n850 align-middle ${col.pin ? 'z-[3]' : ''}`}
                  style={pinStyle(col, scrolled)}
                >
                  <button
                    type="button"
                    onClick={() => onSort(col)}
                    className={`flex h-10 w-full items-center gap-1 px-4 text-xs font-medium leading-4 whitespace-nowrap transition-colors hover:text-white ${
                      col.kind === 'num' ? 'justify-end' : ''
                    } ${isActive ? 'text-white' : 'text-n400'}`}
                  >
                    <span>{col.label}</span>
                    <Icon name={sortIconName} size={14} color={isActive ? '#ffffff' : '#666666'} aria-hidden="true" />
                  </button>
                </th>
              )
            })}
            <th scope="col" className="h-10 bg-n850" aria-hidden="true" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const isSelected = selected.has(row.key)
            const rowBg = isSelected ? 'bg-n850' : 'bg-n900'
            const repeatedRanch = index > 0 && rows[index - 1].ranch === row.ranch
            return (
              <tr key={row.key} className="group" aria-selected={isSelected}>
                <td
                  className={`sticky left-0 z-[2] border-b border-n850 py-3 pl-4 align-middle ${rowBg} ${HOVER_OVERLAY}`}
                >
                  <Checkbox
                    checked={isSelected}
                    onChange={() => onToggleRow(row.key)}
                    inputProps={{ 'aria-label': `Select ${row.ranch} ${row.block}` }}
                  />
                </td>
                {columns.map((col) => {
                  const cell = col.cell(row)
                  const muted = cell.muted || (col.pin === 'ranch' && repeatedRanch)
                  const tint = cell.tint == null ? undefined : `rgba(130,187,65,${(0.06 + 0.4 * cell.tint).toFixed(3)})`
                  const style = pinStyle(col, scrolled)
                  return (
                    <td
                      key={col.id}
                      className={`border-b border-n850 px-4 py-3 align-middle whitespace-nowrap tabular-nums transition-colors ${rowBg} ${HOVER_OVERLAY} ${
                        col.pin ? 'z-[2] underline underline-offset-4' : ''
                      } ${col.kind === 'num' ? 'text-right' : ''} ${col.strong ? 'font-medium' : ''} ${
                        muted ? 'text-n600' : 'text-white'
                      }`}
                      style={tint ? { ...style, boxShadow: `inset 0 0 0 999px ${tint}` } : style}
                    >
                      {cell.text}
                    </td>
                  )
                })}
                <td className={`border-b border-n850 ${rowBg} ${HOVER_OVERLAY}`} aria-hidden="true" />
              </tr>
            )
          })}
        </tbody>
      </table>
      {rows.length === 0 && <p className="px-4 py-16 text-center text-n400">{emptyMessage}</p>}
    </div>
  )
}
