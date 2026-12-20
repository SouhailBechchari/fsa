import type { ReactNode } from 'react'

interface Props {
  items: string[]
  /** 'left' = défile vers la gauche, 'right' = vers la droite */
  direction?: 'left' | 'right'
  /** durée d'un cycle complet, en secondes */
  speed?: number
  variant?: 'dark' | 'cream' | 'outline'
  separator?: ReactNode
  className?: string
  size?: 'md' | 'lg'
}

/**
 * Bandeau infini, fluide et sans coupure : le contenu est dupliqué et la piste
 * glisse de -50 %. S'arrête au survol et respecte prefers-reduced-motion.
 */
export function Marquee({
  items,
  direction = 'left',
  speed = 32,
  variant = 'dark',
  separator,
  className = '',
  size = 'md',
}: Props) {
  const sep = separator ?? (
    <span className="text-gold/70" aria-hidden="true">✳</span>
  )

  const group = (
    <div className="marquee-group flex flex-shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex flex-shrink-0 items-center gap-8 px-8">
          <span className="whitespace-nowrap">{item}</span>
          <span aria-hidden="true">{sep}</span>
        </span>
      ))}
    </div>
  )

  const tone =
    variant === 'dark'
      ? 'bg-forestDark text-paper'
      : variant === 'cream'
        ? 'bg-cream text-ink'
        : 'bg-paper text-forest'

  return (
    <div
      className={`marquee ${tone} ${className}`}
      style={{ '--marquee-duration': `${speed}s` } as React.CSSProperties}
      aria-hidden="true"
    >
      <div
        className={`marquee-track ${direction === 'right' ? 'marquee-reverse' : ''} ${
          size === 'lg' ? 'marquee-lg' : ''
        }`}
      >
        {group}
        {group}
      </div>
    </div>
  )
}
