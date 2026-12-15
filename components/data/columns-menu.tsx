'use client'

import type { MenuSection } from '@/lib/data/columns'
import { Button, Checkbox, Icon, IconButton, Menu, Typography } from './kit'

export function ColumnsMenu({
  sections,
  customized,
  onToggle,
  onReset,
}: {
  sections: MenuSection[]
  customized: boolean
  onToggle: (visKey: string, checked: boolean) => void
  onReset: () => void
}) {
  return (
    <Menu
      width={280}
      maxHeight={460}
      trigger={
        <IconButton variant="outline" aria-label="Choose columns">
          <Icon name="Filter" />
          {customized && (
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-brand"
              style={{ width: 6, height: 6 }}
            />
          )}
        </IconButton>
      }
    >
      <div role="group" aria-label="Columns" className="p-2" style={{ outline: 'none' }}>
        <div className="flex h-9 items-center justify-between px-2">
          <Typography variant="body2" fontWeight="bold">
            Columns
          </Typography>
          <Button size="small" variant="ghost" onClick={onReset}>
            Reset
          </Button>
        </div>
        {sections.map((section) => (
          <section key={section.title} aria-label={section.title} className="mt-2">
            <div className="px-2 pb-1">
              <Typography variant="caption" color="text.secondary" fontWeight="medium">
                {section.title}
              </Typography>
            </div>
            {section.entries.map((entry) => (
              <label
                key={entry.visKey}
                className={`flex h-9 items-center gap-3 rounded-lg px-2 ${
                  entry.required ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-n850'
                }`}
              >
                <Checkbox
                  checked={entry.checked}
                  disabled={entry.required}
                  onChange={() => onToggle(entry.visKey, !entry.checked)}
                />
                <span className="min-w-0 flex-1 truncate">
                  <Typography variant="body2" component="span">
                    {entry.label}
                  </Typography>
                </span>
                {entry.note && (
                  <Typography variant="caption" component="span" color="text.secondary">
                    {entry.note}
                  </Typography>
                )}
              </label>
            ))}
          </section>
        ))}
      </div>
    </Menu>
  )
}
