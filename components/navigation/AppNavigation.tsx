'use client'

import { useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { NAV_USER, SECTION_ROUTES, SUPPORT_URL, UPLOADS_COUNT, activeFromPath, dataOptionsFor } from '@/lib/navigation'
import { SettingsModal } from '@/components/settings/settings-modal'
import { useSettings } from '@/lib/settings/store'
import { Navigation } from './Navigation'

// The one sidebar used by every page (Maps, Data, and later Reports and Recent scans).
// The Settings item opens the settings modal on top of the current page instead of navigating.
// The company switcher reads from the settings store, so editing the company in Settings updates the sidebar.
// Change the look in Navigation.tsx / navigation.css and the routes or data in lib/navigation.ts.
function NavigationShell() {
  const pathname = usePathname()
  const router = useRouter()
  const { active, activeDataId } = activeFromPath(pathname)
  const { company, crops, navCompanies, selectCompany } = useSettings()
  const dataOptions = useMemo(() => dataOptionsFor(crops), [crops])
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <>
      <Navigation
        active={settingsOpen ? 'settings' : active}
        activeDataId={activeDataId}
        dataOptions={dataOptions}
        uploadsCount={UPLOADS_COUNT}
        onNavigate={(id, href) => {
          if (id === 'settings') {
            setSettingsOpen(true)
            return
          }
          const target = href ?? SECTION_ROUTES[id]
          if (target && target !== pathname) router.push(target)
        }}
        companies={navCompanies}
        currentCompany={company.code}
        onCompanyChange={selectCompany}
        user={NAV_USER}
        supportUrl={SUPPORT_URL}
      />
      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  )
}

export function AppNavigation() {
  return <NavigationShell />
}
