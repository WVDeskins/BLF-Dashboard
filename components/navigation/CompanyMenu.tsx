'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, Info, LifeBuoy, LogOut, Search, UserRound } from 'lucide-react'
import type { Company } from '@/lib/navigation'
import { focusSibling } from './NavItem'

const ITEM = '.bfnav-mi:not([data-static="true"])'
const MENU_ICON = { size: 16, strokeWidth: 1.25, 'aria-hidden': true } as const

interface CompanyMenuProps {
  expanded: boolean
  companies: Company[]
  currentCompany: string
  onCompanyChange?: (code: string) => void
  user: { name: string; email: string }
  supportUrl: string
  onSignOut?: () => void
}

function CompanyTile({ company }: { company?: Company }) {
  return (
    <span
      className="bfnav-tile"
      aria-hidden="true"
      style={company?.color && !company.logoUrl ? { background: company.color, color: '#ffffff' } : undefined}
    >
      {company?.logoUrl ? <img src={company.logoUrl} alt="" /> : company?.code}
    </span>
  )
}

export function CompanyMenu({
  expanded,
  companies,
  currentCompany,
  onCompanyChange,
  user,
  supportUrl,
  onSignOut,
}: CompanyMenuProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const menuId = useId()

  const current = companies.find((c) => c.code === currentCompany) ?? companies[0]
  const others = useMemo(() => {
    const q = query.trim().toLowerCase()
    return companies.filter(
      (c) => c.code !== current?.code && (!q || c.label.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)),
    )
  }, [companies, current, query])
  const q = query.trim().toLowerCase()
  const showCurrent = Boolean(current && (!q || current.label.toLowerCase().includes(q) || current.code.toLowerCase().includes(q)))

  const close = (returnFocus: boolean) => {
    setOpen(false)
    setQuery('')
    if (returnFocus) triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    searchRef.current?.focus()
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const pick = (code: string) => {
    if (code !== current?.code) onCompanyChange?.(code)
    close(true)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      focusSibling(popRef.current, ITEM, event.key === 'ArrowDown' ? 1 : -1)
    }
  }

  const companyItem = (company: Company) => {
    const selected = company.code === current?.code
    return (
      <button
        key={company.code}
        type="button"
        role="menuitemradio"
        aria-checked={selected}
        className="bfnav-mi"
        onClick={() => pick(company.code)}
      >
        <span className="bfnav-mi-name">{company.label}</span>
        <span className="bfnav-mi-code">{company.code}</span>
        {selected && <Check className="bfnav-check" {...MENU_ICON} />}
      </button>
    )
  }

  return (
    <div ref={rootRef} className="bfnav-item" data-tip-off={open ? 'true' : undefined}>
      <button
        ref={triggerRef}
        type="button"
        className="bfnav-row bfnav-company"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${current?.label ?? 'Company'}, switch company or account`}
        onClick={() => (open ? close(false) : setOpen(true))}
      >
        <CompanyTile company={current} />
        <span className="bfnav-label">{current?.label}</span>
        <span className="bfnav-trail">
          <ChevronDown className="bfnav-chevron" data-open={open} {...MENU_ICON} />
        </span>
      </button>
      <span className="bfnav-tip" aria-hidden="true">
        {current?.label}
      </span>

      {open && (
        <div
          ref={popRef}
          id={menuId}
          className="bfnav-pop"
          data-place={expanded ? 'below' : 'right'}
          role="menu"
          aria-label="Company and account"
          onKeyDown={onKeyDown}
        >
          <label className="bfnav-search">
            <Search {...MENU_ICON} />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or code"
              aria-label="Search companies by name or code"
            />
          </label>

          <div className="bfnav-list" role="group" aria-label="Companies">
            {showCurrent && current && companyItem(current)}
            {showCurrent && others.length > 0 && <div className="bfnav-divider" role="separator" />}
            {others.map(companyItem)}
            {!showCurrent && others.length === 0 && <p className="bfnav-empty">No companies match</p>}
          </div>

          <div className="bfnav-divider" role="separator" />

          <a
            className="bfnav-mi"
            role="menuitem"
            href={supportUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Support (opens in a new tab)"
            onClick={() => close(false)}
          >
            <LifeBuoy {...MENU_ICON} />
            <span className="bfnav-mi-name">Support</span>
            <ArrowUpRight size={14} strokeWidth={1.25} aria-hidden="true" />
          </a>
          <div className="bfnav-mi" data-static="true">
            <UserRound {...MENU_ICON} />
            <span className="bfnav-mi-name" title={user.email}>
              <span className="sr-only-bfnav">Signed in as </span>
              {user.email}
            </span>
            <span className="bfnav-hint" tabIndex={0} aria-label="The account you're signed in with">
              <Info {...MENU_ICON} />
              <span className="bfnav-hint-pop" aria-hidden="true">
                {"The account you're signed in with"}
              </span>
            </span>
          </div>
          <button
            type="button"
            role="menuitem"
            className="bfnav-mi"
            onClick={() => {
              close(false)
              onSignOut?.()
            }}
          >
            <LogOut {...MENU_ICON} />
            <span className="bfnav-mi-name">Sign out</span>
          </button>
        </div>
      )}
    </div>
  )
}
