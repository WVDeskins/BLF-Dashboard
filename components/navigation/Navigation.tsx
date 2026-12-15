'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { BarChart3, ChevronDown, Map, Package, PanelLeft, Settings, Sparkles, Upload, type LucideIcon } from 'lucide-react'
import type { Company, DataOption, NavSection } from '@/lib/navigation'
import { CompanyMenu } from './CompanyMenu'
import { DataFlyout } from './DataFlyout'
import { NavItem } from './NavItem'
import './navigation.css'

export interface NavigationProps {
  active: NavSection
  activeDataId?: string
  dataOptions?: DataOption[]
  onNavigate?: (id: string, href?: string) => void
  uploadsCount?: number
  defaultExpanded?: boolean
  expanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  companies: Company[]
  currentCompany: string
  onCompanyChange?: (code: string) => void
  user: { name: string; email: string }
  supportUrl: string
  onSignOut?: () => void
}

const STORAGE_KEY = 'nav-expanded'
const FLYOUT_CLOSE_DELAY = 150

const MAIN_ITEMS: { id: Exclude<NavSection, 'none'>; label: string; icon: LucideIcon }[] = [
  { id: 'map', label: 'Maps', icon: Map },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'uploads', label: 'Uploads', icon: Upload },
  { id: 'data', label: 'Data', icon: Package },
  { id: 'settings', label: 'Settings', icon: Settings },
]

function readStored(): boolean | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === null ? null : value === 'true'
  } catch {
    return null
  }
}

function writeStored(value: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value))
  } catch {}
}

function useExpanded(props: Pick<NavigationProps, 'expanded' | 'defaultExpanded' | 'onExpandedChange'>) {
  const controlled = props.expanded !== undefined
  const [internal, setInternal] = useState(props.defaultExpanded ?? false)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (!controlled) {
      const stored = readStored()
      if (stored !== null) setInternal(stored)
    }
    // Enable the width transition only after the stored width has been applied, so the page doesn't animate on load.
    const frame = requestAnimationFrame(() => setAnimate(true))
    return () => cancelAnimationFrame(frame)
  }, [controlled])

  const expanded = controlled ? Boolean(props.expanded) : internal
  const { onExpandedChange } = props
  const setExpanded = useCallback(
    (next: boolean) => {
      if (!controlled) {
        setInternal(next)
        writeStored(next)
      }
      onExpandedChange?.(next)
    },
    [controlled, onExpandedChange],
  )
  return { expanded, setExpanded, animate }
}

export function Navigation({
  active,
  activeDataId,
  dataOptions = [],
  onNavigate,
  uploadsCount = 3,
  defaultExpanded = false,
  expanded: expandedProp,
  onExpandedChange,
  companies,
  currentCompany,
  onCompanyChange,
  user,
  supportUrl,
  onSignOut,
}: NavigationProps) {
  const { expanded, setExpanded, animate } = useExpanded({ expanded: expandedProp, defaultExpanded, onExpandedChange })
  const onData = active === 'data'

  const [subOpen, setSubOpen] = useState(onData)
  const [flyout, setFlyout] = useState<{ open: boolean; focus: boolean }>({ open: false, focus: false })
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const dataItemRef = useRef<HTMLDivElement>(null)
  const dataButtonRef = useRef<HTMLButtonElement>(null)
  const subId = useId()
  const flyoutId = useId()

  useEffect(() => {
    if (onData) setSubOpen(true)
  }, [onData])

  useEffect(() => {
    if (expanded) setFlyout({ open: false, focus: false })
  }, [expanded])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!flyout.open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!dataItemRef.current?.contains(event.target as Node)) setFlyout({ open: false, focus: false })
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [flyout.open])

  const openFlyout = (focus: boolean) => {
    clearTimeout(closeTimer.current)
    setFlyout({ open: true, focus })
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setFlyout({ open: false, focus: false }), FLYOUT_CLOSE_DELAY)
  }
  const closeFlyout = (returnFocus: boolean) => {
    clearTimeout(closeTimer.current)
    setFlyout({ open: false, focus: false })
    if (returnFocus) dataButtonRef.current?.focus()
  }

  const pickData = (option: DataOption) => {
    closeFlyout(false)
    onNavigate?.('data', option.href)
  }

  const renderData = (item: (typeof MAIN_ITEMS)[number]) => {
    // With one crop there is nothing to choose, so Data goes straight to that crop's table.
    if (dataOptions.length <= 1) {
      return (
        <NavItem
          key={item.id}
          label={item.label}
          icon={item.icon}
          active={onData}
          onClick={() => onNavigate?.(item.id, dataOptions[0]?.href)}
        />
      )
    }
    if (expanded) {
      return (
        <NavItem
          key={item.id}
          label={item.label}
          icon={item.icon}
          sectionActive={onData}
          ariaExpanded={subOpen}
          trailing={<ChevronDown className="bfnav-chevron" data-open={subOpen} size={16} strokeWidth={1.25} aria-hidden="true" />}
          onClick={() => setSubOpen((v) => !v)}
        >
          <div className="bfnav-sub" data-open={subOpen} id={subId} inert={!subOpen}>
            <div className="bfnav-sub-inner">
              {dataOptions.map((option) => (
                <a
                  key={option.id}
                  href={option.href}
                  className="bfnav-subitem"
                  aria-current={onData && option.id === activeDataId ? 'page' : undefined}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return
                    event.preventDefault()
                    pickData(option)
                  }}
                >
                  {option.label}
                </a>
              ))}
            </div>
          </div>
        </NavItem>
      )
    }
    return (
      <NavItem
        key={item.id}
        ref={dataButtonRef}
        label={item.label}
        icon={item.icon}
        sectionActive={onData}
        hideTooltip={flyout.open}
        ariaExpanded={flyout.open}
        ariaHaspopup="menu"
        itemRef={dataItemRef}
        itemProps={{ onMouseEnter: () => openFlyout(false), onMouseLeave: scheduleClose }}
        onClick={(event) => (flyout.open && event.detail > 0 ? closeFlyout(false) : openFlyout(event.detail === 0))}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
            event.preventDefault()
            openFlyout(true)
          } else if (event.key === 'Escape' && flyout.open) {
            closeFlyout(true)
          }
        }}
      >
        {flyout.open && (
          <DataFlyout
            id={flyoutId}
            options={dataOptions}
            activeId={onData ? activeDataId : undefined}
            focusOnOpen={flyout.focus}
            onPick={pickData}
            onClose={closeFlyout}
            onMouseEnter={() => clearTimeout(closeTimer.current)}
            onMouseLeave={scheduleClose}
          />
        )}
      </NavItem>
    )
  }

  return (
    <nav
      aria-label="Main"
      className="bfnav"
      data-expanded={expanded ? 'true' : 'false'}
      data-animate={animate ? 'true' : 'false'}
    >
      <CompanyMenu
        expanded={expanded}
        companies={companies}
        currentCompany={currentCompany}
        onCompanyChange={onCompanyChange}
        user={user}
        supportUrl={supportUrl}
        onSignOut={onSignOut}
      />

      {MAIN_ITEMS.map((item) =>
        item.id === 'data' ? (
          renderData(item)
        ) : (
          <NavItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            active={active === item.id}
            badge={item.id === 'uploads' ? uploadsCount : undefined}
            onClick={() => onNavigate?.(item.id)}
          />
        ),
      )}

      <div className="bfnav-spacer" />

      <NavItem label="What's new" icon={Sparkles} onClick={() => onNavigate?.('whats-new')} />
      <NavItem
        label={expanded ? 'Collapse' : 'Expand'}
        icon={PanelLeft}
        ariaExpanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />
    </nav>
  )
}
