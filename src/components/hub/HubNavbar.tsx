import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Languages, Menu, Moon, Sun, X } from 'lucide-react'
import { useSite } from '../../context/SiteContext'
import { HUB_NAV_DATA } from '../../data/hub/navigationData'

export function HubNavbar() {
  const { theme, toggleTheme, locale, toggleLocale, route, navigate } = useSite()
  const [mobileOpen, setMobileOpen] = useState(false)
  const reduced = Boolean(useReducedMotion())
  const nav = HUB_NAV_DATA[locale]

  const sealSrc =
    theme === 'dark' ? '/assets/chrome/seal-d20-brass.png' : '/assets/chrome/seal-d20-bronze.png'

  const handleNav = (id: typeof route) => {
    navigate(id)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left"
        >
          <img src={sealSrc} alt="" aria-hidden="true" className="h-8 w-8 object-contain" />
          <div className="leading-tight">
            <span className="font-display block text-[17px] font-bold tracking-[0.06em] text-[var(--color-on-surface)]">
              {nav.brandName}
            </span>
            <span className="hidden text-[12px] font-medium text-[var(--color-on-surface-variant)] sm:block">
              {nav.brandSubtitle}
            </span>
          </div>
        </button>

        {/* Desktop 7-Destination Editorial Nav */}
        <nav aria-label="Main knowledge navigation" className="hidden items-center gap-1 xl:flex">
          {nav.navItems.map((item) => {
            const active = route === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative cursor-pointer px-3 py-2 text-[14px] transition-colors ${
                  active
                    ? 'font-bold text-[var(--color-primary)]'
                    : 'font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]'
                }`}
              >
                <span>{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId="hub-nav-underline"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 36 }
                    }
                    className="absolute right-3 bottom-0.5 left-3 h-[2px] bg-[var(--color-primary)]"
                  />
                ) : null}
              </button>
            )
          })}
        </nav>

        {/* Compact Tablet Nav (lg to xl) */}
        <nav
          aria-label="Tablet knowledge navigation"
          className="hidden items-center gap-0.5 lg:flex xl:hidden"
        >
          {nav.navItems.map((item) => {
            const active = route === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative cursor-pointer px-2.5 py-2 text-[13px] transition-colors ${
                  active
                    ? 'font-bold text-[var(--color-primary)]'
                    : 'font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]'
                }`}
              >
                <span>{item.shortLabel}</span>
                {active ? (
                  <span className="absolute right-2 bottom-0.5 left-2 h-[2px] bg-[var(--color-primary)]" />
                ) : null}
              </button>
            )
          })}
        </nav>

        {/* Controls: Language + Theme + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={nav.localeLabel}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] px-2.5 py-1.5 text-[13px] font-bold text-[var(--color-on-surface)] transition-colors hover:border-[var(--color-primary)]"
          >
            <Languages className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? nav.themeLabel.toLight : nav.themeLabel.toDark}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] text-[var(--color-on-surface)] transition-colors hover:border-[var(--color-primary)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? nav.menuToggle.close : nav.menuToggle.open}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] text-[var(--color-on-surface)] hover:border-[var(--color-primary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:px-6">
              {nav.navItems.map((item) => {
                const active = route === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-[8px] px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                      active
                        ? 'border border-[var(--color-primary)]/45 bg-[var(--color-surface-high)] font-bold text-[var(--color-primary)]'
                        : 'font-medium text-[var(--color-on-surface)] hover:bg-[var(--color-state-hover)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
