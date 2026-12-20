import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WA_LINK } from '../lib/constants'

export function Programme() {
  return (
    <section className="section-pad bg-cream/70" id="programme" aria-labelledby="t-programme">
      <div className="container-wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
          <div className="reveal" data-reveal="left">
            <p className="label flex items-center gap-4 text-forest">
              <span className="inline-block h-px w-8 bg-forest/40" aria-hidden="true" />
              Programme
            </p>
            <h2
              id="t-programme"
              className="mt-5 text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink"
            >
              Recevoir le{' '}
              <span className="font-serif font-normal italic text-forest">programme</span>
            </h2>
            <p className="mt-6 max-w-[420px] text-[17px] leading-[1.85] text-inkSoft">
              Programme détaillé, tarif et prochaines dates du parcours de votre choix.
            </p>

            <div className="mt-10 space-y-5 border-t border-ink/10 pt-8">
              <p className="text-[14px] font-medium text-ink/70">Vous préférez en parler directement ?</p>
              <a href={`tel:${PHONE_TEL}`} className="group flex items-center gap-4 text-[15px] text-ink transition-colors hover:text-forest">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-forest transition-colors group-hover:border-forest/20">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">Téléphone</span>
                  <span className="font-semibold">{PHONE_DISPLAY}</span>
                </span>
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-[15px] text-ink transition-colors hover:text-forest">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-forest transition-colors group-hover:border-forest/20">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-forest">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.65-4.11-.14-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.23.55.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.55.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">WhatsApp</span>
                  <span className="font-semibold">Écrire sur WhatsApp</span>
                </span>
              </a>
            </div>
          </div>

          <div className="reveal" data-reveal="scale">
            <div className="relative overflow-hidden bg-forestDark p-8 text-paper md:p-12">
              <div className="spin-slow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed border-goldLight/20" aria-hidden="true" />
              <div className="spin-slower pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-dashed border-goldLight/15" aria-hidden="true" />

              <p className="label flex items-center gap-4 text-goldLight/90">
                <span className="inline-block h-px w-8 bg-goldLight/60" aria-hidden="true" />
                Étape suivante
              </p>
              <h3 className="mt-6 max-w-[520px] text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em]">
                Une page pour <span className="font-serif font-normal italic text-goldLight">demander le programme</span>
              </h3>
              <p className="mt-5 max-w-[500px] text-[16px] leading-[1.8] text-paper/75">
                Choisissez votre parcours, laissez vos coordonnées : votre demande est préparée et s'ouvre directement dans WhatsApp.
              </p>

              <ul className="mt-8 space-y-3 text-[14px] text-paper/80">
                {['Programme détaillé et tarif', 'Prochaines dates de démarrage', 'Réponse directe sur WhatsApp'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-goldLight" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <a href="/programme/" className="btn-cream mt-10">
                Remplir le formulaire
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <p className="mt-4 text-[12px] text-ink/45">Formulaire sans compte, sans mot de passe.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
