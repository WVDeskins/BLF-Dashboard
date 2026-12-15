'use client'

import { useId, useState } from 'react'
import type { CropConfig, CountColumn } from '@/lib/data/config'
import { Button, Checkbox, Dialog, Icon, Typography } from './kit'

function CheckRow({
  label,
  note,
  checked,
  onChange,
}: {
  label: string
  note?: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex h-9 cursor-pointer items-center gap-3 rounded-lg px-1 hover:bg-n800">
      <Checkbox checked={checked} onChange={onChange} />
      <span className="min-w-0 flex-1 truncate">
        <Typography variant="body2" component="span">
          {label}
        </Typography>
      </span>
      {note && (
        <Typography variant="caption" component="span" color="text.secondary">
          {note}
        </Typography>
      )}
    </label>
  )
}

export function DownloadDialog({
  title,
  scope,
  crop,
  countColumns,
  onClose,
  onDownload,
}: {
  title: string
  scope: string
  crop: CropConfig
  countColumns: CountColumn[]
  onClose: () => void
  onDownload: (countIds: string[], distIds: string[]) => void
}) {
  const idBase = useId()
  const [countIds, setCountIds] = useState<string[]>(() => countColumns.map((c) => c.id))
  const [distIds, setDistIds] = useState<string[]>(() => crop.dists.map((d) => d.id))
  const [error, setError] = useState(false)

  const toggle = (list: string[], id: string, set: (next: string[]) => void) => {
    setError(false)
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  }

  const allCounts = countIds.length === countColumns.length
  const submit = () => {
    if (countIds.length + distIds.length === 0) {
      setError(true)
      return
    }
    onDownload(countIds, distIds)
  }

  return (
    <Dialog open onClose={onClose} title={title} maxWidth="sm">
      <div className="flex flex-col gap-4 px-6 pb-6 pt-4">
        <Typography variant="body2" color="text.secondary">
          {scope}
        </Typography>

        <div role="group" aria-labelledby={`${idBase}-count`} className="rounded-[10px] bg-n850 p-3">
          <div className="mb-1 flex items-center justify-between">
            <span id={`${idBase}-count`}>
              <Typography variant="caption" component="span" color="text.secondary" fontWeight="medium">
                Count
              </Typography>
            </span>
            <Button
              size="small"
              variant="ghost"
              onClick={() => {
                setError(false)
                setCountIds(allCounts ? [] : countColumns.map((c) => c.id))
              }}
            >
              {allCounts ? 'Clear all' : 'Select all'}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-x-3">
            {countColumns.map((c) => (
              <CheckRow
                key={c.id}
                label={c.label}
                checked={countIds.includes(c.id)}
                onChange={() => toggle(countIds, c.id, setCountIds)}
              />
            ))}
          </div>
        </div>

        {crop.dists.length > 0 && (
          <div role="group" aria-labelledby={`${idBase}-measurements`} className="rounded-[10px] bg-n850 p-3">
            <div id={`${idBase}-measurements`} className="mb-1">
              <Typography variant="caption" color="text.secondary" fontWeight="medium">
                Measurements
              </Typography>
            </div>
            {crop.dists.map((d) => (
              <CheckRow
                key={d.id}
                label={d.title}
                note={`${d.step} ${d.unit} groups`}
                checked={distIds.includes(d.id)}
                onChange={() => toggle(distIds, d.id, setDistIds)}
              />
            ))}
          </div>
        )}

        {error && (
          <div role="alert">
            <Typography variant="body2" color="error.main">
              Select at least one count or measurement to download.
            </Typography>
          </div>
        )}

        <div className="flex items-center justify-end gap-2">
          <Button variant="default" onClick={onClose}>
            Close
          </Button>
          <Button variant="action" startIcon={<Icon name="Download" />} onClick={submit}>
            Download CSV
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
