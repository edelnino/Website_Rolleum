import { useSite } from '../../context/SiteContext'
import { HUB_NAV_DATA } from '../../data/hub/navigationData'

export function HubFooter() {
  const { theme, locale, navigate } = useSite()
  const nav = HUB_NAV_DATA[locale]
  const sealSrc =
    theme === 'dark' ? '/assets/chrome/seal-d20-brass.png' : '/assets/chrome/seal-d20-bronze.png'

  return (
    <footer className="border-t border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={sealSrc} alt="" aria-hidden="true" className="h-8 w-8 object-contain" />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.05em] text-[var(--color-on-surface)]">
                  {nav.brandName}
                </p>
                <p className="text-[13px] font-medium text-[var(--color-on-surface-variant)]">
                  {nav.brandSubtitle}
                </p>
              </div>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {nav.footer.tagline}
            </p>
            <p className="inline-flex items-center rounded-[6px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] px-3 py-1 text-[12px] font-bold text-[var(--color-primary)]">
              {nav.footer.statusBadge}
            </p>
          </div>

          {/* Hub Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-[14px] font-bold text-[var(--color-on-surface)]">
              {nav.footer.sectionsHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-[14px]">
              {nav.navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigate(item.id)}
                    className="cursor-pointer text-[var(--color-on-surface-variant)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Open Licensing & Credits */}
          <div className="space-y-3 md:col-span-4">
            <h2 className="text-[14px] font-bold text-[var(--color-on-surface)]">
              {nav.footer.attributionsHeading}
            </h2>
            <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {nav.footer.attributions.map((attr) => (
                <li key={attr}>{attr}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-outline-variant)] pt-6 text-[13px] text-[var(--color-on-surface-variant)]">
          {nav.footer.disclaimer}
        </div>
      </div>
    </footer>
  )
}
