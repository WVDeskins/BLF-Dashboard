export type CropId = 'grapes' | 'blueberries' | 'citrus' | 'growth'
export type UnitMode = 'total' | 'plant' | 'meter'
export type ValueMode = 'pct' | 'num'

export interface CountColumn {
  id: string
  label: string
  group?: 'Flowers' | 'Berries'
  sumOfGroup?: boolean
  onlyVarieties?: string[]
  excludeFromShare?: boolean
  /** relative share of detections used by the sample-data generator */
  weight: [number, number]
}

export interface DistTable {
  id: string
  tab: string
  title: string
  /** count column id the measurements are drawn from */
  of: string
  ofLabel: string
  measure: 'Length' | 'Diameter'
  unit: 'cm' | 'mm'
  start: number
  step: 4
  groups: number
  openLow?: boolean
  withTotal?: boolean
}

export interface CropConfig {
  id: CropId
  title: string
  label: string
  splitByVariety?: boolean
  varieties: string[]
  ranches: string[]
  counts: CountColumn[]
  dists: DistTable[]
}

export const REFERENCE_TODAY = '2026-10-23'

export const CROP_ORDER: CropId[] = ['grapes', 'blueberries', 'citrus', 'growth']

export const CROPS: Record<CropId, CropConfig> = {
  grapes: {
    id: 'grapes',
    title: 'Grape Data',
    label: 'Grapes',
    varieties: ['Cabernet Sauvignon', 'Chardonnay', 'Merlot', 'Pinot Noir'],
    ranches: ['Oak Bend', 'Silver Ridge', 'Stone Creek', 'Vista Hills'],
    counts: [
      { id: 'buds', label: 'Buds', weight: [0.33, 0.43] },
      { id: 'earlyShoots', label: 'Early shoots', weight: [0.07, 0.1] },
      { id: 'shoots', label: 'Shoots', weight: [0.14, 0.2] },
      { id: 'earlyClusters', label: 'Early clusters', weight: [0.05, 0.085] },
      { id: 'clusters', label: 'Clusters', weight: [0.2, 0.3] },
      { id: 'berries', label: 'Berries', excludeFromShare: true, weight: [0, 0] },
    ],
    dists: [
      {
        id: 'shootLength',
        tab: 'Shoot length',
        title: 'Shoot length',
        of: 'shoots',
        ofLabel: 'Shoots',
        measure: 'Length',
        unit: 'cm',
        start: 0,
        step: 4,
        groups: 7,
      },
      {
        id: 'berryDiameter',
        tab: 'Berry diameter',
        title: 'Berry diameter',
        of: 'berries',
        ofLabel: 'Berries',
        measure: 'Diameter',
        unit: 'mm',
        start: 0,
        step: 4,
        groups: 6,
        withTotal: true,
      },
    ],
  },
  blueberries: {
    id: 'blueberries',
    title: 'Blueberry Data',
    label: 'Blueberries',
    splitByVariety: true,
    varieties: ['Bluecrop', 'Duke', 'Legacy'],
    ranches: ['Cedar Flats', 'North Ridge', 'Pine Lake'],
    counts: [
      { id: 'flower1', label: 'Flower stage 1', group: 'Flowers', weight: [0.12, 0.2] },
      { id: 'flower2', label: 'Flower stage 2', group: 'Flowers', weight: [0.1, 0.18] },
      { id: 'flower3', label: 'Flower stage 3', group: 'Flowers', weight: [0.06, 0.12] },
      { id: 'flowersTotal', label: 'All flowers', group: 'Flowers', sumOfGroup: true, weight: [0, 0] },
      { id: 'green', label: 'Green', group: 'Berries', weight: [0.2, 0.3] },
      { id: 'yellow', label: 'Yellow', group: 'Berries', onlyVarieties: ['Legacy'], weight: [0.05, 0.1] },
      { id: 'pink', label: 'Pink', group: 'Berries', weight: [0.1, 0.17] },
      { id: 'blue', label: 'Blue', group: 'Berries', weight: [0.08, 0.16] },
      { id: 'berriesTotal', label: 'All berries', group: 'Berries', sumOfGroup: true, weight: [0, 0] },
    ],
    dists: [
      {
        id: 'berryDiameter',
        tab: 'Diameter',
        title: 'Berry diameter',
        of: 'berriesTotal',
        ofLabel: 'Berries',
        measure: 'Diameter',
        unit: 'mm',
        start: 0,
        step: 4,
        groups: 6,
      },
    ],
  },
  citrus: {
    id: 'citrus',
    title: 'Citrus Data',
    label: 'Citrus',
    varieties: ['Hamlin', 'Valencia'],
    ranches: ['Lakeview', 'Palm Bend', 'Sun Valley'],
    counts: [
      { id: 'tree', label: 'Tree', weight: [0.8, 0.9] },
      { id: 'drops', label: 'Drops', weight: [0.1, 0.2] },
    ],
    dists: [
      {
        id: 'treeDiameter',
        tab: 'Diameter',
        title: 'Fruit diameter',
        of: 'tree',
        ofLabel: 'Tree fruit',
        measure: 'Diameter',
        unit: 'mm',
        start: 40,
        step: 4,
        groups: 11,
        openLow: true,
      },
    ],
  },
  growth: {
    id: 'growth',
    title: 'Vine Nursery Data',
    label: 'Growth / No growth',
    varieties: ['Variety A', 'Variety B'],
    ranches: ['Pine Hollow', 'Willow Creek'],
    counts: [
      { id: 'growth', label: 'Growth', weight: [0.55, 0.8] },
      { id: 'noGrowth', label: 'No growth', weight: [0.2, 0.45] },
    ],
    dists: [
      {
        id: 'growthLength',
        tab: 'Growth length',
        title: 'Growth length',
        of: 'growth',
        ofLabel: 'Growth',
        measure: 'Length',
        unit: 'cm',
        start: 0,
        step: 4,
        groups: 8,
      },
      {
        id: 'noGrowthLength',
        tab: 'No growth length',
        title: 'No growth length',
        of: 'noGrowth',
        ofLabel: 'No growth',
        measure: 'Length',
        unit: 'cm',
        start: 0,
        step: 4,
        groups: 8,
      },
    ],
  },
}

export function isCropId(value: string): value is CropId {
  return (CROP_ORDER as string[]).includes(value)
}

export function tabsFor(crop: CropConfig): { id: string; label: string }[] {
  return [{ id: 'count', label: 'Count' }, ...crop.dists.map((d) => ({ id: d.id, label: d.tab }))]
}

/** Bucket labels such as `0–4`, `≥24` or `<44`. */
export function bucketLabels(d: DistTable): string[] {
  return Array.from({ length: d.groups }, (_, i) => {
    if (d.openLow && i === 0) return `<${d.start + d.step}`
    const lo = d.start + i * d.step
    return i === d.groups - 1 ? `≥${lo}` : `${lo}–${lo + d.step}`
  })
}

export function countColumnsFor(crop: CropConfig, variety: string): CountColumn[] {
  return crop.counts.filter((c) => !c.onlyVarieties || c.onlyVarieties.includes(variety))
}
