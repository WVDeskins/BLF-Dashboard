'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AppNavigation } from '@/components/navigation/AppNavigation'
import { dataOptionsFor } from '@/lib/navigation'
import { useSettings } from '@/lib/settings/store'

export function DataShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { crops, ready } = useSettings()

  // A customer only reaches the tables for its own crops. Anything else, including the bare /data
  // route or a crop switched away by the company switcher, lands on the customer's first crop.
  const options = dataOptionsFor(crops)
  const current = pathname?.split('/')[2]
  const allowed = options.some((option) => option.id === current)
  const fallback = options[0]?.href

  useEffect(() => {
    if (ready && !allowed && fallback) router.replace(fallback)
  }, [ready, allowed, fallback, router])

  return (
    <>
      <AppNavigation />
      <main className="h-screen min-w-0 flex-1 overflow-y-auto px-12 py-6">{ready && allowed ? children : null}</main>
    </>
  )
}
