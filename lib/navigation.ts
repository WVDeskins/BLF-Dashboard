// App-wide navigation config. Every page renders <AppNavigation />, which reads from here,
// so adding a route, data option or company only needs a change in this file.

import type { CropId } from '@/lib/data/config'
import { BRAND, SUPPORT_URL } from '@/lib/brand'

export type NavSection = 'map' | 'reports' | 'uploads' | 'data' | 'settings' | 'none'

export interface DataOption {
  id: string
  label: string
  href: string
}

export interface Company {
  code: string
  label: string
  logoUrl?: string
  /** Hex background for the company tile. Falls back to the navigation brand green when unset. */
  color?: string
}

export const DATA_OPTIONS: DataOption[] = [
  { id: 'grapes', label: 'Grapes', href: '/data/grapes' },
  { id: 'blueberries', label: 'Blueberries', href: '/data/blueberries' },
  { id: 'citrus', label: 'Citrus', href: '/data/citrus' },
  { id: 'growth', label: 'Growth / No growth', href: '/data/growth' },
]

// Sections without a page yet are left out; the item still renders but does not navigate.
export const SECTION_ROUTES: Partial<Record<string, string>> = {
  map: '/',
  data: DATA_OPTIONS[0].href,
}

export const COMPANIES: Company[] = [
  { code: 'MM', label: 'Monte Mesa Farms' },
  { code: 'BV', label: 'Bella Vista Vineyards' },
  { code: 'SC', label: 'Sun Coast Citrus' },
  { code: 'BR', label: 'Blue Ridge Berries' },
  { code: 'DM', label: `${BRAND} Demo` },
  { code: 'AV', label: 'Allegheny Vine Nursery' },
]

// The crops each customer is set up for. A customer only sees the data tables and the map
// detections for these crops. Keyed by the company's original code, which never changes.
export const ALL_CROPS: CropId[] = ['grapes', 'blueberries', 'citrus', 'growth']

export const CUSTOMER_CROPS: Record<string, CropId[]> = {
  DM: ALL_CROPS,
  MM: ['grapes', 'blueberries'],
  BV: ['grapes'],
  SC: ['citrus'],
  BR: ['blueberries'],
  AV: ['growth'],
}

export function cropsForCustomer(code: string): CropId[] {
  return CUSTOMER_CROPS[code] ?? ALL_CROPS
}

export function dataOptionsFor(crops: CropId[]): DataOption[] {
  return DATA_OPTIONS.filter((option) => crops.includes(option.id as CropId))
}

// The map prototype names blueberries "blueberry"; every other crop id matches the data pages.
export function mapCropIds(crops: CropId[]): string[] {
  return crops.map((crop) => (crop === 'blueberries' ? 'blueberry' : crop))
}

export const NAV_USER = { name: 'Will Deskins', email: 'will@example.com' }

export { SUPPORT_URL }

export const UPLOADS_COUNT = 3

export function activeFromPath(pathname: string | null): { active: NavSection; activeDataId?: string } {
  if (!pathname || pathname === '/') return { active: 'map' }
  const [, section, sub] = pathname.split('/')
  if (section === 'data') return { active: 'data', activeDataId: sub }
  if (section === 'reports' || section === 'uploads' || section === 'settings') return { active: section }
  return { active: 'none' }
}
