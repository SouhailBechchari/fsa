import { lazy, Suspense, useRef } from 'react'
import { useParallax } from '../hooks/useParallax'

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
)

// Prefetch while the preloader is running so the hero 3D scene starts instantly.
void import('./HeroScene3D')

const TITLE_1 = ['Apprenez', 'le', 'métier.']
const TITLE_2 = ['Prenez', 'confiance', 'sur', 'le', 'terrain.']

export function Hero({ ready = true, startAt }: { ready?: boolean; startAt?: number }) {
  let wordIndex = 0
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, 0.12)

  return (
    <section
      className={`relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forestDark text-paper ${
        ready ? 'hero-ready' : ''
      }`}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div ref={parallaxRef} className="absolute -inset-y-10 inset-x-0">
        <picture className="block h-full w-full">
          <source
            media="(max-width: 860px)"
            type="image/webp"
            srcSet="/assets/images/classe-portrait-560.webp 560w, /assets/images/classe-portrait-721.webp 721w"
            sizes="100vw"
          />
          <source media="(max-width: 860px)" srcSet="/assets/images/classe-portrait-560.jpg" />
          <source
            type="image/webp"
            srcSet="/assets/images/classe-1000.webp 1000w, /assets/images/classe-1568.webp 1568w"
            sizes="100vw"
          />
          <img
            src="/assets/images/classe-1280.jpg"
            alt="La salle de cours de l'académie : rangées de tables, grandes fenêtres lumineuses, étagères de soins et logo de l'académie au mur"
            className="hero-breathe h-full w-full object-cover object-[center_35%]"
            width={1280}
            height={819}
            decoding="async"
          />
        </picture>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#16281c]/92 via-[#1a2e20]/68 to-[#1a2e20]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16281c]/82 via-[#1a2e20]/10 to-[#1a2e20]/35" />
        <div className="absolute inset-y-0 left-0 w-full max-w-[980px] bg-gradient-to-r from-[#16281c]/45 to-transparent" />
      </div>

      {/* 3D scene starts exactly when the preloader lifts */}
      {ready && (
        <Suspense fallback={null}>
          <HeroScene3D
            startAt={startAt}
            className="hero-3d pointer-events-none absolute right-[-16%] top-[6%] z-[1] h-[34%] w-[74%] opacity-40 sm:right-[-8%] sm:top-[9%] sm:h-[38%] sm:w-[62%] sm:opacity-50 md:right-[2%] md:top-1/2 md:h-[70%] md:w-[52%] md:-translate-y-1/2 md:opacity-95 lg:right-[5%] lg:h-[86%] lg:w-[50%] lg:opacity-100"
          />
        </Suspense>
      )}

      <div className="container-wrap relative z-10 pb-12 pt-32 md:pb-16 md:pt-36">
        <div className="max-w-[620px] [perspective:1000px] lg:max-w-[640px] xl:max-w-[700px]">
          <p
            className="hero-enter label mb-6 flex items-center gap-2 text-[9px] tracking-[0.12em] text-goldLight/90 sm:gap-4 sm:text-[11px] sm:tracking-label"
            style={{ animationDelay: '0.15s' }}
          >
            <span className="inline-block h-px w-5 flex-shrink-0 bg-goldLight/70 sm:w-8" aria-hidden="true" />
            <span className="whitespace-nowrap">
              Forma Santé Académie <span className="mx-0.5 text-paper/40">·</span> Casablanca
            </span>
          </p>

          <h1 className="text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.02em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
            <span className="block">
              {TITLE_1.map((word) => (
                <span key={word} className="hero-word inline-block" style={{ animationDelay: `${0.25 + wordIndex++ * 0.09}s` }}>
                  {word}&nbsp;
                </span>
              ))}
            </span>
            <span className="mt-2 block font-serif text-[1.05em] font-normal italic text-goldLight">
              {TITLE_2.map((word) => (
                <span key={word} className="hero-word inline-block" style={{ animationDelay: `${0.25 + wordIndex++ * 0.09}s` }}>
                  {word}&nbsp;
                </span>
              ))}
            </span>
          </h1>

          <p className="hero-enter mt-8 max-w-[580px] text-[17px] leading-[1.75] text-paper/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] md:text-[19px]" style={{ animationDelay: '1.15s' }}>
            Deux formations professionnelles :{' '}
            <span className="font-semibold text-paper">délégué médical</span> et{' '}
            <span className="font-semibold text-paper">dermoconseillère</span>.
            Ouvertes dès le bac, à horaires flexibles.
          </p>

          <div className="hero-enter mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: '1.35s' }}>
            <a href="/programme/" className="btn-cream">
              Recevoir le programme
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="/formations/"
              className="group inline-flex items-center gap-3 text-[15px] font-semibold text-paper/90 transition-colors hover:text-paper"
            >
              <span className="border-b border-paper/35 pb-0.5 transition-colors group-hover:border-paper/80">
                Découvrir les formations
              </span>
            </a>
          </div>
        </div>

        <div className="hero-enter mt-16 flex items-center gap-4 text-paper/55 md:mt-20" style={{ animationDelay: '1.6s' }}>
          <span className="scroll-cue block h-10 w-px bg-goldLight/60" aria-hidden="true" />
          <span className="font-label text-[10px] uppercase tracking-[0.25em]">Défiler</span>
        </div>
      </div>
    </section>
  )
}
