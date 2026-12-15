import { CROPS, REFERENCE_TODAY, type CropId, type DistTable } from './config'

export interface Distribution {
  measured: number
  avg: number
  buckets: number[]
}

export interface BlockScan {
  key: string
  ranch: string
  block: string
  variety: string
  date: string
  plants: number
  meters: number
  scannedPct: number
  avgSpeedKmh: number
  exposureMs: number
  gainDb: number
  durationMin: number
  counts: Record<string, number | null>
  distributions: Record<string, Distribution>
}

const BLOCK_PREFIX: Record<string, string> = {
  'Oak Bend': 'OB',
  'Silver Ridge': 'SR',
  'Stone Creek': 'SC',
  'Vista Hills': 'VH',
  'Cedar Flats': 'CF',
  'North Ridge': 'NR',
  'Pine Lake': 'PL',
  Lakeview: 'LV',
  'Palm Bend': 'PB',
  'Sun Valley': 'SV',
  'Pine Hollow': 'PH',
  'Willow Creek': 'WC',
}

const ROWS_PER_TABLE: Record<CropId, number> = {
  grapes: 56,
  blueberries: 54,
  citrus: 52,
  growth: 52,
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hashSeed(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function isoDaysAgo(days: number) {
  const d = new Date(`${REFERENCE_TODAY}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() - days)
  return d.toISOString().slice(0, 10)
}

export function daysBetweenToday(iso: string) {
  const today = new Date(`${REFERENCE_TODAY}T00:00:00Z`).getTime()
  return Math.round((today - new Date(`${iso}T00:00:00Z`).getTime()) / 86400000)
}

function buildDistribution(d: DistTable, source: number, rand: () => number): Distribution {
  const fraction = d.withTotal ? 0.0004 + rand() * 0.0006 : 0.06 + rand() * 0.2
  const measured = Math.max(40, Math.round(source * fraction))
  const spanMax = d.start + d.step * (d.groups - 1)
  const mean = d.start + (0.25 + rand() * 0.4) * (spanMax - d.start + d.step)
  const spread = (d.step * d.groups) / 5.2
  const weights = Array.from({ length: d.groups }, (_, i) => {
    const mid = d.start + i * d.step + d.step / 2
    const z = (mid - mean) / spread
    return Math.exp(-0.5 * z * z) * (0.85 + rand() * 0.3) + 0.002
  })
  const total = weights.reduce((s, w) => s + w, 0)
  const buckets = weights.map((w) => Math.floor((w / total) * measured))
  const peak = weights.indexOf(Math.max(...weights))
  buckets[peak] += measured - buckets.reduce((s, n) => s + n, 0)
  const avg = buckets.reduce((s, n, i) => s + n * (d.start + i * d.step + d.step / 2), 0) / measured
  return { measured, avg: Math.round(avg * 10) / 10, buckets }
}

function buildRow(
  cropId: CropId,
  variety: string,
  ranch: string,
  block: string,
  rand: () => number,
): BlockScan {
  const crop = CROPS[cropId]
  const plants = Math.round(700 + rand() * 2300)
  const meters = Math.round(plants * (1.3 + rand() * 0.9))
  const detections = plants * (cropId === 'citrus' ? 14 + rand() * 12 : 16 + rand() * 12)

  const counts: Record<string, number | null> = {}
  const leaves = crop.counts.filter((c) => !c.sumOfGroup && !c.excludeFromShare)
  const active = leaves.filter((c) => !c.onlyVarieties || c.onlyVarieties.includes(variety))
  const rawWeights = active.map((c) => c.weight[0] + rand() * (c.weight[1] - c.weight[0]))
  const weightTotal = rawWeights.reduce((s, w) => s + w, 0)

  for (const c of crop.counts) counts[c.id] = null
  active.forEach((c, i) => {
    counts[c.id] = Math.round((rawWeights[i] / weightTotal) * detections)
  })

  for (const c of crop.counts) {
    if (!c.sumOfGroup) continue
    counts[c.id] = crop.counts
      .filter((x) => x.group === c.group && !x.sumOfGroup)
      .reduce((s, x) => s + (counts[x.id] ?? 0), 0)
  }

  if (cropId === 'grapes') counts.berries = Math.round((counts.clusters ?? 0) * (70 + rand() * 50))

  const distributions: Record<string, Distribution> = {}
  for (const d of crop.dists) distributions[d.id] = buildDistribution(d, counts[d.of] ?? 0, rand)

  return {
    key: `${cropId}:${variety}:${block}`,
    ranch,
    block,
    variety,
    date: isoDaysAgo(Math.floor(2 + rand() * 26)),
    plants,
    meters,
    scannedPct: Math.round(84 + rand() * 15),
    avgSpeedKmh: Math.round((3 + rand() * 3) * 10) / 10,
    exposureMs: Math.round((0.8 + rand() * 1.2) * 100) / 100,
    gainDb: Math.round(6 + rand() * 12),
    durationMin: Math.round(20 + rand() * 40),
    counts,
    distributions,
  }
}

function generate(cropId: CropId): BlockScan[] {
  const crop = CROPS[cropId]
  const rand = mulberry32(hashSeed(cropId))
  const rows: BlockScan[] = []
  const total = ROWS_PER_TABLE[cropId]
  const groups = crop.splitByVariety ? crop.varieties : [null]

  for (const fixedVariety of groups) {
    const perRanchCounter: Record<string, number> = {}
    for (let i = 0; i < total; i++) {
      const ranch = crop.ranches[i % crop.ranches.length]
      const prefix = BLOCK_PREFIX[ranch] ?? ranch.slice(0, 2).toUpperCase()
      const n = (perRanchCounter[ranch] = (perRanchCounter[ranch] ?? 0) + 1)
      const block = `${prefix}-${String(n).padStart(2, '0')}`
      const variety = fixedVariety ?? crop.varieties[Math.floor(rand() * crop.varieties.length)]
      rows.push(buildRow(cropId, variety, ranch, block, rand))
    }
  }

  return rows.sort((a, b) => a.ranch.localeCompare(b.ranch) || a.block.localeCompare(b.block, undefined, { numeric: true }))
}

const cache = new Map<CropId, BlockScan[]>()

export function getScans(cropId: CropId): BlockScan[] {
  let rows = cache.get(cropId)
  if (!rows) {
    rows = generate(cropId)
    cache.set(cropId, rows)
  }
  return rows
}
