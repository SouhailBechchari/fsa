import { useCallback, useRef, useState } from 'react'
import { useReveal } from './hooks/useReveal'
import { Preloader } from './components/Preloader'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Formations } from './components/Formations'
import { Practice } from './components/Practice'
import { Founder } from './components/Founder'
import { FAQ } from './components/FAQ'
import { Programme } from './components/Programme'
import { Access } from './components/Access'
import { Footer } from './components/Footer'
import { MobileBar } from './components/MobileBar'
import { ScrollProgress } from './components/ScrollProgress'
import { Marquee } from './components/Marquee'

export default function App() {
  const [ready, setReady] = useState(false)
  const [openingDone, setOpeningDone] = useState(false)
  // One clock shared by the loader 3D logo and the hero 3D logo.
  const startAt = useRef(performance.now()).current
  const revealHero = useCallback(() => setReady(true), [])
  const finishOpening = useCallback(() => setOpeningDone(true), [])
  useReveal()

  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      {!openingDone && (
        <Preloader startAt={startAt} onReveal={revealHero} onComplete={finishOpening} />
      )}

      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-paper"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero ready={ready} startAt={startAt} />

        <Marquee
          items={['Apprendre le métier', 'Pratiquer en situation', 'Prendre confiance', 'Entrer sur le terrain']}
          size="lg"
          variant="dark"
          speed={36}
          className="shadow-lift"
        />

        <Formations />

        <Marquee
          items={['Délégué médical · 4 à 6 mois', 'Dermoconseillère · 3 mois', 'Mises en situation', 'Certification']}
          direction="right"
          variant="cream"
          speed={40}
          separator={<span className="text-forest/40" aria-hidden="true">◆</span>}
        />

        <Practice />
        <Founder />

        <Marquee
          items={['300+ délégués formés', 'Depuis 2019', 'Casablanca', "Un accompagnement jusqu'au recrutement"]}
          variant="dark"
          speed={44}
          separator={<span className="text-goldLight/80" aria-hidden="true">✦</span>}
        />

        <FAQ />
        <Programme />
        <Access />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
