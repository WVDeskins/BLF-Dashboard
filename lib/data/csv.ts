import { buildColumns, isVisible, type ColumnContext, type Overrides } from './columns'
import type { CropConfig } from './config'
import type { BlockScan } from './sample-data'

const escapeCell = (value: string) => (/[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value)

export interface CsvRequest {
  crop: CropConfig
  rows: BlockScan[]
  ctx: Omit<ColumnContext, 'tabId'>
  overrides: Overrides
  /** count column ids (without the `count:` prefix) chosen in the dialog */
  countIds: string[]
  /** distribution table ids chosen in the dialog */
  distIds: string[]
}

export function buildCsv({ crop, rows, ctx, overrides, countIds, distIds }: CsvRequest): string {
  const lines: string[][] = [['Crop', 'Variety', 'Ranch', 'Block', 'Scan date', 'Table', 'Column', 'Value']]
  const countTabLabel = 'Count'

  const sections: { table: string; tabId: string; accept: (colId: string, visKey: string) => boolean }[] = []
  if (countIds.length) {
    sections.push({
      table: countTabLabel,
      tabId: 'count',
      accept: (colId) => countIds.some((id) => colId === `count:${id}`),
    })
  }
  for (const dist of crop.dists) {
    if (distIds.includes(dist.id)) {
      sections.push({ table: dist.tab, tabId: dist.id, accept: (colId) => colId.startsWith(`${dist.id}:`) })
    }
  }

  for (const row of rows) {
    const lead = [crop.label, row.variety, row.ranch, row.block, row.date]
    const metaColumns = buildColumns({ ...ctx, tabId: 'count' }).filter(
      (c) => (c.id === 'coverage' || c.section === 'more') && isVisible(c, overrides),
    )
    for (const col of metaColumns) lines.push([...lead, 'Scan', col.label, col.csv(row)])

    for (const section of sections) {
      const columns = buildColumns({ ...ctx, tabId: section.tabId })
      for (const col of columns) {
        const isTabColumn = col.section === 'detections' || col.section === 'measurement'
        if (!isTabColumn || !isVisible(col, overrides) || !section.accept(col.id, col.visKey)) continue
        const columnLabel = col.section === 'measurement' && col.id.includes(':bucket') ? `${col.label} ${distUnit(crop, section.tabId)}` : col.label
        lines.push([...lead, section.table, columnLabel, col.csv(row)])
      }
    }
  }

  return `\uFEFF${lines.map((line) => line.map(escapeCell).join(',')).join('\r\n')}\r\n`
}

function distUnit(crop: CropConfig, tabId: string) {
  return crop.dists.find((d) => d.id === tabId)?.unit ?? ''
}

export function csvFilename(crop: CropConfig, variety: string | null, selectedOnly: boolean) {
  const parts = ['data', crop.id]
  if (crop.splitByVariety && variety) parts.push(variety.toLowerCase().replace(/\s+/g, '-'))
  if (selectedOnly) parts.push('selected')
  return `${parts.join('-')}.csv`
}

export function downloadCsv(filename: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
