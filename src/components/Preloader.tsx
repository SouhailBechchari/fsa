import { lazy, Suspense, useEffect, useState } from 'react'

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
)

/**
 * Cinematic opening: two forest panels hold the logo, then split open to
 * reveal the hero. No progress bar, no steps — just a quick reveal.
 */
export function Preloader({
  startAt,
  onReveal,
  onComplete,
}: {
  /** same clock as the hero scene, so the object keeps its exact rotation */
  startAt: number
  onReveal: () => void
  onComplete: () => void
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(() => {
      setOpen(true)
      onReveal() // hero starts animating while the panels are still opening
    }, reduced ? 80 : 900)
    return () => window.clearTimeout(id)
  }, [onReveal])

  useEffect(() => {
    if (!open) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(onComplete, reduced ? 140 : 1000)
    return () => window.clearTimeout(id)
  }, [open, onComplete])

  return (
    <div
      className={`fsa-opening ${open ? 'fsa-opening-out' : ''}`}
      role="status"
      aria-label="Ouverture du site"
    >
      <div className="fsa-opening-panel fsa-opening-top" aria-hidden="true" />
      <div className="fsa-opening-panel fsa-opening-bottom" aria-hidden="true" />
      <div className="fsa-opening-center">
        {/* The very same 3D logo that will continue in the hero. */}
        <div className="fsa-opening-3d" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene3D mode="intro" startAt={startAt} className="h-full w-full" />
          </Suspense>
        </div>
        <img
          src="/assets/logo/fsa-logo-horizontal-blanc.svg"
          alt="Forma Santé Académie"
          className="fsa-opening-logo"
          width={220}
          height={48}
        />
        <span className="fsa-opening-line" aria-hidden="true" />
        <span className="fsa-opening-caption">Forma Santé Académie · Casablanca</span>
      </div>
    </div>
  )
}
