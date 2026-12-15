'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'

// Filter-bar controls: every control is 34px tall, 14/20 Inter,
// 10px radius, 1px border, flat, with a 2px #82bb41 focus outline (see app/data/data.css).

const ICON = { size: 16, strokeWidth: 1.25, 'aria-hidden': true } as const

export function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <label className="ui-field flex h-[34px] w-[300px] min-w-[180px] items-center gap-2 rounded-[10px] border border-n800 bg-n1000 px-3 text-n400 transition-colors hover:border-n750 max-sm:basis-full">
      <Search {...ICON} className="shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-sm leading-5 text-white outline-none placeholder:text-n400"
      />
    </label>
  )
}

export interface Option {
  value: string
  label: string
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
  searchable,
}: {
  label: string
  value: string
  options: Option[]
  onChange: (value: string) => void
  searchable?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const baseId = useId()
  const listId = `${baseId}-list`

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value))
  const current = options[selectedIndex]
  const needle = query.trim().toLowerCase()
  const visible = needle ? options.filter((o) => o.label.toLowerCase().includes(needle)) : options
  const active = Math.min(activeIndex, Math.max(0, visible.length - 1))

  useEffect(() => {
    if (!open) return
    if (searchable) searchRef.current?.focus()
    else listRef.current?.focus()
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, searchable])

  useEffect(() => {
    if (open) document.getElementById(`${baseId}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, baseId])

  const openList = () => {
    setQuery('')
    setActiveIndex(selectedIndex)
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const choose = (index: number) => {
    const option = visible[index]
    if (option && option.value !== value) onChange(option.value)
    close()
  }

  const onTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openList()
    }
  }

  const onListKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const typing = event.target instanceof HTMLInputElement
    const last = visible.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
    }
    if (!typing) {
      moves.Home = 0
      moves.End = last
    }
    if (event.key in moves) {
      event.preventDefault()
      setActiveIndex(moves[event.key])
    } else if (event.key === 'Enter' || (event.key === ' ' && !typing)) {
      event.preventDefault()
      if (visible.length > 0) choose(active)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}, ${current?.label ?? ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        data-state={open ? 'open' : 'closed'}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onTriggerKeyDown}
        className="inline-flex h-[34px] items-center gap-2 whitespace-nowrap rounded-[10px] border border-solid border-n750 bg-n800 pl-3 pr-2.5 text-sm font-medium leading-5 text-white transition-colors hover:bg-[#3a3a3a] data-[state=open]:bg-n750"
      >
        {current?.label}
        <ChevronDown {...ICON} className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className={`absolute left-0 top-[calc(100%+4px)] z-40 flex min-w-full flex-col overflow-hidden rounded-[10px] border border-solid border-n800 bg-n900 ${
            searchable ? 'w-60' : ''
          }`}
        >
          {searchable && (
            <label className="ui-field m-1 mb-0 flex h-8 shrink-0 items-center gap-2 rounded-lg border border-n800 bg-n1000 px-2.5 text-n400">
              <Search {...ICON} className="shrink-0" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={onListKeyDown}
                placeholder={`Search ${label.toLowerCase()}`}
                aria-label={`Search ${label.toLowerCase()}`}
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={visible.length ? `${baseId}-${active}` : undefined}
                className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-sm leading-5 text-white outline-none placeholder:text-n400"
              />
            </label>
          )}
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-label={label}
            aria-activedescendant={visible.length ? `${baseId}-${active}` : undefined}
            onKeyDown={onListKeyDown}
            className="flex max-h-72 flex-col overflow-y-auto p-1 outline-none"
          >
            {visible.length === 0 && <li className="px-3 py-2 text-sm leading-5 text-n400">No matches</li>}
            {visible.map((option, index) => {
              const selected = option.value === value
              const highlighted = index === active
              return (
                <li
                  key={option.value || '__all__'}
                  id={`${baseId}-${index}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => choose(index)}
                  className={`flex h-9 shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg px-3 text-sm leading-5 ${
                    highlighted ? 'bg-n850 text-white' : selected ? 'text-white' : 'text-n300'
                  }`}
                >
                  <span className="flex-1">{option.label}</span>
                  {selected && <Check {...ICON} className="shrink-0 text-brand" />}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

export function SegmentedToggle<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string; ariaLabel?: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex h-[34px] shrink-0 items-center gap-0.5 rounded-[10px] border border-solid border-n800 bg-n1000 p-0.5"
    >
      {options.map((option) => {
        const pressed = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={pressed}
            aria-label={option.ariaLabel}
            onClick={() => onChange(option.value)}
            className={`h-7 min-w-8 whitespace-nowrap rounded-lg px-3 text-center text-sm font-medium leading-5 transition-colors duration-[120ms] ${
              pressed ? 'bg-n800 text-white' : 'text-n400 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function UnderlineTabs({
  label,
  tabs,
  value,
  onChange,
  bordered,
}: {
  label: string
  tabs: { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
  bordered?: boolean
}) {
  const idBase = useId()
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((t) => t.id === value)
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    else return
    event.preventDefault()
    onChange(tabs[next].id)
    requestAnimationFrame(() => document.getElementById(`${idBase}-${tabs[next].id}`)?.focus())
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`flex h-10 items-stretch gap-6 ${bordered ? '[border-bottom:1px_solid_#333333]' : ''}`}
    >
      {tabs.map((tab) => {
        const selected = tab.id === value
        return (
          <button
            key={tab.id}
            id={`${idBase}-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`relative whitespace-nowrap text-sm font-medium leading-5 transition-colors ${
              selected ? 'text-white' : 'text-n400 hover:text-white'
            }`}
          >
            {tab.label}
            {selected && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-white" aria-hidden="true" />}
          </button>
        )
      })}
    </div>
  )
}
