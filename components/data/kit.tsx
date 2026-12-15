'use client'

// Small component kit for the Data area, built on Radix, Base UI and lucide.
// Styling follows the app's dark theme tokens (see app/data/data.css).

import * as React from 'react'
import { forwardRef, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from 'react'
import * as RC from '@radix-ui/react-checkbox'
import * as RD from '@radix-ui/react-dialog'
import { Popover } from '@base-ui/react/popover'
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
  Download,
  Minus,
  SlidersHorizontal,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/* ---------- Icon ---------- */

const ICONS: Record<string, LucideIcon> = {
  Filter: SlidersHorizontal,
  Download,
  ChevronLeft,
  ChevronRight,
  Sort: ChevronsUpDown,
  SortAsc: ChevronUp,
  SortDesc: ChevronDown,
}

export function Icon({
  name,
  size = 16,
  color = 'currentColor',
  className,
}: {
  name: keyof typeof ICONS | string
  size?: number
  color?: string
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}) {
  const Glyph = ICONS[name]
  if (!Glyph) return null
  return <Glyph aria-hidden="true" width={size} height={size} color={color} strokeWidth={1.75} className={cn('shrink-0', className)} />
}

/* ---------- Buttons ---------- */

type Variant = 'action' | 'default' | 'outline' | 'ghost'

const VARIANTS: Record<Variant, string> = {
  action:
    'border-[0.5px] border-[#b4d68d] bg-gradient-to-b from-brand to-[#4e7027] text-white hover:from-brand-400 hover:to-[#689634]',
  default: 'border-[0.5px] border-[#4d4d4d] bg-gradient-to-b from-n750 to-n800 text-white hover:from-[#4d4d4d] hover:to-n750',
  outline: 'border-[0.5px] border-[#4d4d4d] bg-transparent text-white hover:bg-white/5',
  ghost: 'border-0 bg-transparent text-white hover:bg-white/5',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'small' | 'medium'
  startIcon?: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'default', size = 'medium', startIcon, className, type = 'button', children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-medium transition-colors',
        'disabled:pointer-events-none disabled:opacity-40',
        size === 'small' ? 'h-8 px-2.5 text-sm' : 'h-[38px] px-4 text-sm',
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {startIcon}
      {children}
    </button>
  )
})

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  'aria-label': string
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = 'outline', className, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'relative inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] transition-colors',
        'disabled:pointer-events-none disabled:opacity-30',
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  )
})

/* ---------- Typography ---------- */

const TYPE: Record<string, string> = {
  h3: 'text-2xl font-semibold leading-8',
  h4: 'text-xl font-semibold leading-7',
  body1: 'text-base leading-6',
  body2: 'text-sm leading-5',
  caption: 'text-xs leading-4',
}

const TONE: Record<string, string> = {
  'text.secondary': 'text-n400',
  'error.main': 'text-red-300',
}

const WEIGHT = { regular: 'font-normal', medium: 'font-medium', bold: 'font-semibold' }

export function Typography({
  variant = 'body2',
  component,
  color,
  fontWeight,
  id,
  className,
  children,
}: {
  variant?: 'h3' | 'h4' | 'body1' | 'body2' | 'caption'
  component?: keyof React.JSX.IntrinsicElements
  color?: string
  fontWeight?: keyof typeof WEIGHT
  id?: string
  className?: string
  children?: ReactNode
}) {
  const Tag = (component ?? (variant.startsWith('h') ? variant : 'p')) as React.ElementType
  return (
    <Tag id={id} className={cn(TYPE[variant], color && TONE[color], fontWeight && WEIGHT[fontWeight], className)}>
      {children}
    </Tag>
  )
}

/* ---------- Checkbox ---------- */

export function Checkbox({
  checked = false,
  indeterminate = false,
  disabled,
  onChange,
  inputProps,
}: {
  checked?: boolean
  indeterminate?: boolean
  disabled?: boolean
  onChange?: () => void
  inputProps?: { 'aria-label'?: string }
}) {
  return (
    <RC.Root
      checked={indeterminate ? 'indeterminate' : checked}
      disabled={disabled}
      onCheckedChange={() => onChange?.()}
      aria-label={inputProps?.['aria-label']}
      className={cn(
        'm-[3px] grid size-[18px] shrink-0 place-items-center rounded-[3px] border-2 border-n400 transition-colors',
        'data-[state=checked]:border-brand data-[state=checked]:bg-brand',
        'data-[state=indeterminate]:border-brand data-[state=indeterminate]:bg-brand',
        'disabled:cursor-not-allowed disabled:data-[state=checked]:border-n600 disabled:data-[state=checked]:bg-n600',
      )}
    >
      <RC.Indicator>
        {indeterminate ? (
          <Minus className="size-3.5 text-n950" strokeWidth={3} />
        ) : (
          <Check className="size-3.5 text-n950" strokeWidth={3} />
        )}
      </RC.Indicator>
    </RC.Root>
  )
}

/* ---------- Menu (popover) ---------- */

export function Menu({
  trigger,
  width = 280,
  maxHeight = 460,
  children,
}: {
  trigger: ReactElement
  width?: number
  maxHeight?: number
  children?: ReactNode
}) {
  return (
    <Popover.Root>
      <Popover.Trigger render={trigger} />
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={4} className="z-50">
          <Popover.Popup
            className="data-app overflow-y-auto rounded-[10px] border border-n800 bg-n900 shadow-[0_8px_24px_rgba(0,0,0,0.45)] outline-none"
            style={{ width, maxHeight }}
          >
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

/* ---------- Dialog ---------- */

const DIALOG_WIDTH = { xs: 444, sm: 600, md: 900, lg: 1200, xl: 1536 }

export function Dialog({
  open,
  onClose,
  title,
  maxWidth = 'sm',
  children,
}: {
  open: boolean
  onClose?: () => void
  title?: string
  fullWidth?: boolean
  maxWidth?: keyof typeof DIALOG_WIDTH
  children?: ReactNode
}) {
  return (
    <RD.Root open={open} onOpenChange={(next) => !next && onClose?.()}>
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <RD.Content
          aria-describedby={undefined}
          className="data-app fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 rounded-[12px] border border-n800 bg-n900 shadow-[0_16px_48px_rgba(0,0,0,0.6)] outline-none"
          style={{ maxWidth: DIALOG_WIDTH[maxWidth] }}
        >
          <div className="flex items-start justify-between gap-4 px-6 pt-5">
            {title ? (
              <RD.Title className="text-base font-semibold leading-6">{title}</RD.Title>
            ) : (
              <RD.Title className="sr-only">Dialog</RD.Title>
            )}
            {onClose && (
              <RD.Close aria-label="Close" className="grid size-7 place-items-center rounded-md text-n400 hover:bg-white/5 hover:text-white">
                <X className="size-4" />
              </RD.Close>
            )}
          </div>
          {children}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  )
}
