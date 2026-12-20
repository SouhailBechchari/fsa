import type { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileBar } from './MobileBar'
import { ScrollProgress } from './ScrollProgress'
import { useReveal } from '../hooks/useReveal'

export function PageShell({ children }: { children: ReactNode }) {
  useReveal()
  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-paper"
      >
        Aller au contenu
      </a>
      <Header alwaysSolid />
      <main id="contenu">{children}</main>
      <Footer />
      <MobileBar />
    </div>
  )
}
