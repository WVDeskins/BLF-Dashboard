import type { Metadata } from 'next'
import { DataShell } from '@/components/data/data-shell'
import './data.css'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = {
  title: `Scan data | ${BRAND}`,
  description: 'Review the most recent scan results for every block, by crop, in sortable and downloadable tables.',
}

export default function DataLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="data-app flex min-h-screen bg-n950 text-white">
      <DataShell>{children}</DataShell>
    </div>
  )
}
