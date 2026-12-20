import { useMemo } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { MobileBar } from '../components/MobileBar'
import { ProgrammeForm } from '../components/ProgrammeForm'
import { ScrollProgress } from '../components/ScrollProgress'
import { useReveal } from '../hooks/useReveal'
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WA_LINK, type ParcoursKey } from '../lib/constants'

export default function ProgrammePage() {
  useReveal()

  const initialParcours = useMemo<ParcoursKey | ''>(() => {
    const value = new URLSearchParams(window.location.search).get('formation')
    return value === 'delegue' || value === 'dermo' || value === 'indecis' ? value : ''
  }, [])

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

      <main id="contenu">
        <section className="relative isolate overflow-hidden bg-forestDark text-paper">
          <div className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full border border-goldLight/15" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-4 -top-8 h-[300px] w-[300px] rounded-full border border-goldLight/10" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-0 left-[8%] h-56 w-56 rounded-full bg-leaf/10 blur-3xl" aria-hidden="true" />

          <div className="container-wrap relative z-10 pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 md:pt-[calc(var(--header-h)+6rem)]">
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-3 text-[12px] text-paper/60">
              <a href="/" className="transition-colors hover:text-goldLight">Accueil</a>
              <span aria-hidden="true">/</span>
              <span className="text-paper/85">Programme</span>
            </nav>

            <p className="label mt-10 flex items-center gap-4 text-goldLight/90">
              <span className="inline-block h-px w-8 bg-goldLight/60" aria-hidden="true" />
              Demande de programme
            </p>
            <h1 className="mt-6 max-w-[900px] text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              Le programme qui vous{' '}
              <span className="font-serif font-normal italic text-goldLight">correspond.</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-[17px] leading-[1.8] text-paper/80 md:text-[19px]">
              Choisissez la formation, laissez vos coordonnées. Votre demande s'ouvre déjà rédigée
              dans WhatsApp : vous n'avez plus qu'à l'envoyer.
            </p>
          </div>
        </section>

        <section className="section-pad bg-cream/70" aria-labelledby="t-form-title">
          <div className="container-wrap">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:gap-16">
              <aside className="reveal" data-reveal="left">
                <p className="label flex items-center gap-4 text-forest">
                  <span className="inline-block h-px w-8 bg-forest/40" aria-hidden="true" />
                  Étape suivante
                </p>
                <h2 id="t-form-title" className="mt-5 text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
                  Ce que vous{' '}
                  <span className="font-serif font-normal italic text-forest">recevez.</span>
                </h2>
                <ul className="mt-8 space-y-4">
                  {[
                    'Le programme détaillé du parcours choisi',
                    'Le tarif et les prochaines dates',
                    'Une réponse directe sur WhatsApp',
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-[1.7] text-inkSoft">
                      <span className="mt-[0.6em] h-px w-5 flex-shrink-0 bg-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 space-y-4 border-t border-ink/10 pt-8">
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-[15px] text-ink transition-colors hover:text-forest">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-forest transition-colors group-hover:border-forest/25">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-forest">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.65-4.11-.14-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.23.55.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.55.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z" />
                      </svg>
                    </span>
                    <span>
                      <span className="block font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">WhatsApp</span>
                      <span className="font-semibold">Écrire directement</span>
                    </span>
                  </a>
                  <a href={`tel:${PHONE_TEL}`} className="block text-[15px] text-ink transition-colors hover:text-forest">
                    <span className="font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">Téléphone</span>
                    <span className="ml-3 font-semibold">{PHONE_DISPLAY}</span>
                  </a>
                  <a href={`mailto:${EMAIL}`} className="block break-all text-[14px] text-ink transition-colors hover:text-forest">
                    <span className="font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">E-mail</span>
                    <span className="ml-3 font-semibold">{EMAIL}</span>
                  </a>
                </div>

                <a href="/" className="mt-10 inline-flex items-center gap-2 text-[14px] font-medium text-forest transition-colors hover:text-forestDark">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M19 12H5M11 18l-6-6 6-6" />
                  </svg>
                  Retour à l'accueil
                </a>
              </aside>

              <div className="reveal" data-reveal="scale">
                <ProgrammeForm initialParcours={initialParcours} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBar />
    </div>
  )
}
