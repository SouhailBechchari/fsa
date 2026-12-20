import { FAQ_ITEMS, WA_LINK } from '../lib/constants'

export function FAQ() {
  return (
    <section className="section-pad bg-paper" id="questions" aria-labelledby="t-faq">
      <div className="container-wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-20">
          <div className="reveal lg:sticky lg:top-28 lg:self-start" data-reveal="left">
            <p className="label flex items-center gap-4 text-forest">
              <span className="inline-block h-px w-8 bg-forest/40" aria-hidden="true" />
              Questions
            </p>
            <h2
              id="t-faq"
              className="mt-5 text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink"
            >
              Avant de vous{' '}
              <span className="font-serif font-normal italic text-forest">lancer.</span>
            </h2>
            <p className="mt-6 max-w-[340px] text-[16px] leading-[1.85] text-inkSoft">
              Une autre question ? Écrivez-nous directement, nous vous répondons avec plaisir.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-[15px] font-semibold text-forest transition-colors hover:text-forestDark"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/8">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-forest">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.65-4.11-.14-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.23.55.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.55.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z" />
                </svg>
              </span>
              <span className="border-b border-forest/25 pb-0.5">Échanger sur WhatsApp</span>
            </a>
          </div>

          <div className="reveal reveal-delay-1 border-t border-ink/10" data-reveal="blur">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={idx} className="accordion group border-b border-ink/10">
                <summary className="flex items-start justify-between gap-6 py-6 text-left text-[17px] font-semibold leading-snug text-ink transition-colors hover:text-forest">
                  <span className="flex gap-5">
                    <span className="mt-0.5 font-label text-[11px] font-medium text-ink/30">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.q}</span>
                  </span>
                  <span className="accordion-icon mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/50" aria-hidden="true">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="accordion-body">
                  <div>
                    <div className="pb-7 pl-[3.25rem] pr-10 text-[15px] leading-[1.85] text-inkSoft">
                      {Array.isArray(item.a) ? (
                        <ol className="space-y-2">
                          {item.a.map((step, i) => (
                            <li key={i} className="flex gap-3">
                              <span className="font-label text-[11px] font-semibold text-forest/50">{i + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <p>{item.a}</p>
                      )}
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
