'use client'

import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import type { DataOption } from '@/lib/navigation'
import { focusSibling } from './NavItem'

const ITEM = '[role="menuitem"]'

interface DataFlyoutProps {
  id: string
  options: DataOption[]
  activeId?: string
  focusOnOpen: boolean
  onPick: (option: DataOption) => void
  onClose: (returnFocus: boolean) => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export function DataFlyout({ id, options, activeId, focusOnOpen, onPick, onClose, onMouseEnter, onMouseLeave }: DataFlyoutProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!focusOnOpen) return
    const current = ref.current?.querySelector<HTMLElement>(`${ITEM}[aria-current="page"]`)
    ;(current ?? ref.current?.querySelector<HTMLElement>(ITEM))?.focus()
  }, [focusOnOpen])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, 1 | -1 | 'first' | 'last'> = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' }
    if (event.key in keys) {
      event.preventDefault()
      focusSibling(ref.current, ITEM, keys[event.key])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose(true)
    } else if (event.key === 'Tab') {
      onClose(false)
    }
  }

  return (
    <div
      ref={ref}
      id={id}
      role="menu"
      aria-label="Data"
      className="bfnav-pop bfnav-flyout"
      onKeyDown={onKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="bfnav-caption" aria-hidden="true">
        Data
      </div>
      {options.map((option) => {
        const selected = option.id === activeId
        return (
          <a
            key={option.id}
            href={option.href}
            role="menuitem"
            tabIndex={-1}
            className="bfnav-mi"
            aria-current={selected ? 'page' : undefined}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return
              event.preventDefault()
              onPick(option)
            }}
          >
            <span className="bfnav-mi-name">{option.label}</span>
            {selected && <Check className="bfnav-check" size={16} strokeWidth={1.25} aria-hidden="true" />}
          </a>
        )
      })}
    </div>
  )
}
