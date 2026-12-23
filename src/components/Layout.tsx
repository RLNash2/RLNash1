import { useEffect, type ReactNode } from 'react'
import { ClosingBand } from './ClosingBand'
import { Footer } from './Footer'
import { Header } from './Header'
import { useCurrentPath } from './SiteLink'
import { startTracking } from '@/lib/track'

/** Pages that end without the consultation band: Contact already holds the form. */
const NO_BAND = ['/contact', '/privacy-policy']

export function Layout({ children }: { children: ReactNode }) {
  const path = useCurrentPath()
  // form_start events for GA4 (src/lib/track.ts). Safe to call on every page: it only starts once.
  useEffect(() => startTracking(), [])
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      {NO_BAND.includes(path) ? null : <ClosingBand />}
      <Footer />
    </>
  )
}
