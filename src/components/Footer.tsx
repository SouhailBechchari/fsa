import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../lib/constants'

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-wrap py-16 md:py-20">
        <div className="grid gap-12 border-b border-paper/10 pb-12 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-16">
          <div className="max-w-[340px]">
            <img
              src="/assets/logo/fsa-logo-horizontal-blanc.svg"
              alt="Forma Santé Académie"
              width={163}
              height={40}
              className="h-10 w-auto"
              loading="lazy"
            />
            <p className="mt-6 text-[15px] leading-[1.8] text-paper/65">
              Formations aux métiers du conseil en santé, à Casablanca.
            </p>
            <a
              href="/programme/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[14px] font-semibold text-forest transition-all duration-300 hover:bg-cream"
            >
              Recevoir le programme
            </a>
          </div>

          <div>
            <h2 className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/45">Formations</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-paper/75">
              <li><a href="/formations/#delegue" className="transition-colors hover:text-paper">Délégué médical</a></li>
              <li><a href="/formations/#dermo" className="transition-colors hover:text-paper">Dermoconseillère</a></li>
              <li><a href="/pratique/" className="transition-colors hover:text-paper">La pratique</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/45">L'académie</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-paper/75">
              <li><a href="/fondatrice/" className="transition-colors hover:text-paper">La fondatrice</a></li>
              <li><a href="/questions/" className="transition-colors hover:text-paper">Questions</a></li>
              <li><a href="/acces/" className="transition-colors hover:text-paper">Accès</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/45">Contact</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-paper/75">
              <li>
                <a href={`tel:${PHONE_TEL}`} className="transition-colors hover:text-paper">{PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="break-words transition-colors hover:text-paper">{EMAIL}</a>
              </li>
              <li className="text-paper/60">7, Bd Abdelmoumen, Casablanca</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[13px] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Forma Santé Académie SARLAU</span>
          <span className="font-label text-[10px] uppercase tracking-[0.16em]">Casablanca, Maroc</span>
        </div>
      </div>
    </footer>
  )
}
