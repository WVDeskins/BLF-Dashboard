import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SettingsProvider } from '@/lib/settings/store'
import './globals.css'

export const metadata: Metadata = {
  title: 'Block Summary',
  description: 'Scan summary panel over the density point map, with block and image summaries.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#161616',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" style={{ background: '#161616' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* The generated view references the "Inter" family by name in inline styles. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SettingsProvider>{children}</SettingsProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
