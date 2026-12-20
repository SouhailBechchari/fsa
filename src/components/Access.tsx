import { ADDRESS_LINES, ADDRESS_NOTE, EMAIL, MAPS_DIRECTIONS, MAPS_EMBED, PHONE_DISPLAY, PHONE_TEL, WA_LINK } from '../lib/constants'

export function Access() {
  return (
    <section className="section-pad bg-paper" id="acces" aria-labelledby="t-acces">
      <div className="container-wrap">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:items-stretch">
          <div className="reveal relative min-h-[360px] overflow-hidden bg-sage/30" data-reveal="right">
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
              <p className="max-w-[260px] text-[14px] leading-[1.7] text-ink/45">
                Le plan est en cours de chargement. S'il ne s'affiche pas, utilisez le bouton « Ouvrir l'itinéraire ».
              </p>
            </div>
            <iframe
              title="Plan : Capital Office Center, 7 boulevard Abdelmoumen, Casablanca"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 h-full min-h-[360px] w-full border-0 grayscale-[15%] contrast-[0.95]"
            />
          </div>

          <div className="reveal reveal-delay-1 flex flex-col justify-center py-2" data-reveal="left">
            <p className="label flex items-center gap-4 text-forest">
              <span className="inline-block h-px w-8 bg-forest/40" aria-hidden="true" />
              Accès
            </p>
            <h2
              id="t-acces"
              className="mt-5 text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink"
            >
              Nous{' '}
              <span className="font-serif font-normal italic text-forest">trouver</span>
            </h2>

            <div className="mt-8 space-y-1 text-[17px] leading-[1.8] text-ink">
              <p className="font-semibold">{ADDRESS_LINES[0]}</p>
              <p className="text-inkSoft">{ADDRESS_LINES[1]}</p>
              <p className="text-inkSoft">
                7<sup className="text-[0.7em]">e</sup> étage, N° 138, Casablanca
              </p>
            </div>
            <p className="mt-3 text-[14px] text-ink/55">{ADDRESS_NOTE}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Ouvrir l'itinéraire
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn-outline">
                Appeler
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.65-4.11-.14-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.23.55.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.55.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z" />
                </svg>
                WhatsApp
              </a>
            </div>

            <p className="mt-10 border-t border-ink/10 pt-6 text-[14px] leading-[1.75] text-inkSoft">
              Vous représentez un laboratoire ?{' '}
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent('Partenariat laboratoire : Forma Santé Académie')}`}
                className="font-medium text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest/60"
              >
                Écrivez-nous au sujet d'un partenariat
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
