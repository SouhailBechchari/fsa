import { useEffect, useState } from 'react'

const NAV = [
  { label: 'Formations', href: '/formations/' },
  { label: 'La pratique', href: '/pratique/' },
  { label: 'La fondatrice', href: '/fondatrice/' },
  { label: 'Questions', href: '/questions/' },
  { label: 'Accès', href: '/acces/' },
]

export function Header({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  const solid = alwaysSolid || scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
        solid
          ? 'bg-paper/95 backdrop-blur-md shadow-[0_1px_0_rgba(31,36,25,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container-wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <a
          href="/"
          aria-label="Forma Santé Académie, accueil"
          className="relative z-10 flex-shrink-0"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              setOpen(false)
            }
          }}
        >
          <img
            src="/assets/logo/fsa-logo-horizontal-couleur.svg"
            alt="Forma Santé Académie"
            className={`h-9 w-auto transition-opacity duration-300 ${solid ? 'opacity-100' : 'opacity-0'}`}
            width={155}
            height={38}
          />
          <img
            src="/assets/logo/fsa-logo-horizontal-blanc.svg"
            alt=""
            aria-hidden="true"
            className={`absolute left-0 top-0 h-9 w-auto transition-opacity duration-300 ${solid ? 'opacity-0' : 'opacity-100'}`}
            width={155}
            height={38}
          />
        </a>

        <button
          type="button"
          className={`relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold lg:hidden transition-colors ${
            solid ? 'text-ink border border-ink/15' : 'text-paper border border-paper/30'
          }`}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-4">
            <span className={`absolute left-0 top-0 block h-px w-4 transition-all duration-300 ${solid ? 'bg-ink' : 'bg-paper'} ${open ? 'top-[6px] rotate-45' : ''}`} />
            <span className={`absolute left-0 top-[6px] block h-px w-4 transition-all duration-300 ${solid ? 'bg-ink' : 'bg-paper'} ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 top-[12px] block h-px w-4 transition-all duration-300 ${solid ? 'bg-ink' : 'bg-paper'} ${open ? 'top-[6px] -rotate-45' : ''}`} />
          </span>
          <span>{open ? 'Fermer' : 'Menu'}</span>
        </button>

        <nav
          id="site-menu"
          aria-label="Navigation principale"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-8 border-t border-ink/10 bg-paper px-5 pb-8 pt-6 shadow-soft lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <ul className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-7">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`nav-link text-[15px] font-medium transition-colors duration-200 ${
                      active
                        ? solid ? 'text-forest' : 'text-paper'
                        : solid ? 'text-ink/75 hover:text-forest' : 'text-paper/85 hover:text-paper'
                    }`}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            href="/programme/"
            className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[14px] font-semibold transition-all duration-300 ease-smooth ${
              solid
                ? 'bg-forest text-paper hover:bg-forestDark'
                : 'bg-paper text-forest hover:bg-cream'
            }`}
            onClick={() => setOpen(false)}
          >
            Recevoir le programme
          </a>
        </nav>
      </div>
    </header>
  )
}
