import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlertCircle, ArrowRight, Crown, Shield, XCircle } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { COMPANION_PAGE_DATA } from '../../../data/hub/guidesData'
import { PageMasthead } from '../EditorialPrimitives'
import { BevelButton } from '../../ui/BevelButton'

export function CompanionPage() {
  const { theme, locale, navigate } = useSite()
  const data = COMPANION_PAGE_DATA[locale]
  const reduced = Boolean(useReducedMotion())
  const [roleTab, setRoleTab] = useState<'player' | 'dm'>('player')

  const activeFeatures =
    roleTab === 'player' ? data.perspectives.playerFeatures : data.perspectives.dmFeatures
  const activeScreens =
    roleTab === 'player' ? data.perspectives.playerScreens : data.perspectives.dmScreens

  return (
    <div>
      <PageMasthead
        title={data.title}
        lead={data.lead}
        aside={
          <div className="rounded-[8px] border border-[var(--color-primary)]/45 bg-[var(--color-surface)] p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[12px] font-bold text-[var(--color-primary)]">
                  {data.statusBanner.badge}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {data.statusBanner.text}
                </p>
              </div>
            </div>
          </div>
        }
      />

      {/* 1. Core Philosophy — Companion to the Table */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-3xl">
                {data.philosophy.title}
              </h2>
              {data.philosophy.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-6">
              {data.philosophy.principles.map((p) => (
                <div key={p.title} className="p-5">
                  <h3 className="text-[16px] font-bold text-[var(--color-primary)]">{p.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Player vs DM Experiences + Actual FigCraft Mockups */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-3xl">
                {data.perspectives.title}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.perspectives.subtitle}
              </p>
            </div>

            {/* Role Tab Switcher */}
            <div
              role="tablist"
              aria-label="Application perspective"
              className="inline-flex rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'player'}
                onClick={() => setRoleTab('player')}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[6px] px-4 py-1.5 text-[14px] font-bold transition-colors ${
                  roleTab === 'player'
                    ? 'bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)]'
                    : 'text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]'
                }`}
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>{data.perspectives.playerTabLabel}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'dm'}
                onClick={() => setRoleTab('dm')}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[6px] px-4 py-1.5 text-[14px] font-bold transition-colors ${
                  roleTab === 'dm'
                    ? 'bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]'
                    : 'text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]'
                }`}
              >
                <Crown className="h-4 w-4" aria-hidden="true" />
                <span>{data.perspectives.dmTabLabel}</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={roleTab}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="mt-8 grid items-start gap-8 lg:grid-cols-12"
            >
              <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-5">
                {activeFeatures.map((feat) => (
                  <div key={feat.name} className="p-5">
                    <h3 className="text-[16px] font-bold text-[var(--color-on-surface)]">
                      {feat.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {feat.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {activeScreens.map((screen) => {
                  const src = theme === 'dark' ? screen.imageDark : screen.imageLight
                  return (
                    <figure
                      key={screen.code}
                      className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]"
                    >
                      <img
                        src={src}
                        alt={`${screen.code} — ${screen.label}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full bg-[var(--color-surface-low)] object-contain p-2"
                      />
                      <figcaption className="border-t border-[var(--color-outline-variant)] px-4 py-2.5 text-[13px]">
                        <span className="font-bold text-[var(--color-primary)]">{screen.code}</span>
                        <span className="text-[var(--color-on-surface-variant)]">
                          {' '}
                          · {screen.label}
                        </span>
                      </figcaption>
                    </figure>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Honest MVP vs Post-Release Roadmap Boundary */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-3xl">
              {data.scopeTable.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.scopeTable.subtitle}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] text-[12px] font-bold text-[var(--color-on-surface-variant)]">
                <tr>
                  <th className="px-5 py-3.5">{data.scopeTable.columns[0]}</th>
                  <th className="px-5 py-3.5 text-[var(--color-primary)]">
                    {data.scopeTable.columns[1]}
                  </th>
                  <th className="px-5 py-3.5">{data.scopeTable.columns[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-outline-variant)]">
                {data.scopeTable.rows.map((row) => (
                  <tr key={row.area}>
                    <td className="px-5 py-3.5 font-bold text-[var(--color-on-surface)]">
                      {row.area}
                    </td>
                    <td className="px-5 py-3.5 text-[var(--color-on-surface)]">{row.mvp}</td>
                    <td className="px-5 py-3.5 text-[var(--color-on-surface-variant)]">
                      {row.later}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] p-6">
            <h3 className="text-[16px] font-bold text-[var(--color-on-surface)]">
              {data.scopeTable.excludedTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-[14px] text-[var(--color-on-surface-variant)]">
              {data.scopeTable.excludedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <XCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-error)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Next Learning Destination */}
      <section className="bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[10px] border border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.ctaSection.title}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.ctaSection.body}
              </p>
            </div>
            <BevelButton onClick={() => navigate('learn')}>
              <span>{data.ctaSection.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BevelButton>
          </div>
        </div>
      </section>
    </div>
  )
}
