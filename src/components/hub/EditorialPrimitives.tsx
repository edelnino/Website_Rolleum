import type { ReactNode } from 'react'
import { useSite } from '../../context/SiteContext'

export function PageMasthead({
  title,
  lead,
  aside,
}: {
  title: string
  lead: string
  aside?: ReactNode
}) {
  const { theme } = useSite()
  const dividerSrc =
    theme === 'dark'
      ? '/assets/chrome/divider-sym-scroll-brass.png'
      : '/assets/chrome/divider-sym-scroll-bronze.png'

  return (
    <header className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-9'}>
            <h1 className="font-display text-3xl leading-[1.12] font-bold tracking-[0.02em] text-[var(--color-on-surface)] sm:text-4xl lg:text-[2.65rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {lead}
            </p>
          </div>
          {aside ? <div className="lg:col-span-4">{aside}</div> : null}
        </div>
        <img
          src={dividerSrc}
          alt=""
          aria-hidden="true"
          className="mt-8 h-3 w-48 object-contain object-left opacity-80"
        />
      </div>
    </header>
  )
}

export function ScrollDivider() {
  const { theme } = useSite()
  const dividerSrc =
    theme === 'dark'
      ? '/assets/chrome/divider-sym-scroll-brass.png'
      : '/assets/chrome/divider-sym-scroll-bronze.png'

  return (
    <div className="flex items-center justify-center py-2" aria-hidden="true">
      <img src={dividerSrc} alt="" className="h-3.5 w-44 object-contain opacity-65" />
    </div>
  )
}
