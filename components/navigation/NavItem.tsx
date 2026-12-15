'use client'

import { forwardRef, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export const ICON_PROPS = { size: 20, strokeWidth: 1.25, 'aria-hidden': true } as const

interface NavItemProps {
  label: string
  icon: LucideIcon
  active?: boolean
  sectionActive?: boolean
  badge?: number
  trailing?: ReactNode
  tooltip?: string
  hideTooltip?: boolean
  ariaExpanded?: boolean
  ariaHaspopup?: 'menu' | 'true'
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void
  children?: ReactNode
  itemProps?: React.HTMLAttributes<HTMLDivElement>
  itemRef?: React.Ref<HTMLDivElement>
}

export const NavItem = forwardRef<HTMLButtonElement, NavItemProps>(function NavItem(
  {
    label,
    icon: Icon,
    active,
    sectionActive,
    badge,
    trailing,
    tooltip,
    hideTooltip,
    ariaExpanded,
    ariaHaspopup,
    onClick,
    onKeyDown,
    children,
    itemProps,
    itemRef,
  },
  ref,
) {
  const showBadge = typeof badge === 'number' && badge > 0
  return (
    <div ref={itemRef} className="bfnav-item" data-tip-off={hideTooltip ? 'true' : undefined} {...itemProps}>
      <button
        ref={ref}
        type="button"
        className="bfnav-row"
        data-active={active ? 'true' : undefined}
        data-section-active={sectionActive ? 'true' : undefined}
        aria-current={active ? 'page' : undefined}
        aria-expanded={ariaExpanded}
        aria-haspopup={ariaHaspopup}
        onClick={onClick}
        onKeyDown={onKeyDown}
      >
        <span className="bfnav-icon">
          <Icon {...ICON_PROPS} />
          {showBadge && <span className="bfnav-dot" aria-hidden="true" />}
        </span>
        <span className="bfnav-label">
          {label}
          {showBadge && <span className="sr-only-bfnav">{`, ${badge} new`}</span>}
        </span>
        {showBadge && (
          <span className="bfnav-trail" aria-hidden="true">
            <span className="bfnav-badge">{badge}</span>
          </span>
        )}
        {trailing && <span className="bfnav-trail">{trailing}</span>}
      </button>
      <span className="bfnav-tip" aria-hidden="true">
        {tooltip ?? label}
      </span>
      {children}
    </div>
  )
})

export function focusSibling(container: HTMLElement | null, selector: string, step: 1 | -1 | 'first' | 'last') {
  if (!container) return
  const items = Array.from(container.querySelectorAll<HTMLElement>(selector))
  if (items.length === 0) return
  const index = items.indexOf(document.activeElement as HTMLElement)
  let next: number
  if (step === 'first') next = 0
  else if (step === 'last') next = items.length - 1
  else next = index === -1 ? (step === 1 ? 0 : items.length - 1) : (index + step + items.length) % items.length
  items[next].focus()
}
