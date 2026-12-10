import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { DUNGEON_MASTER_DATA } from '../../../data/hub/guidesData'
import { PageMasthead } from '../EditorialPrimitives'
import { BevelButton } from '../../ui/BevelButton'

export function DungeonMasterPage() {
  const { theme, locale, navigate } = useSite()
  const data = DUNGEON_MASTER_DATA[locale]
  const reduced = Boolean(useReducedMotion())
  const [activeCreature, setActiveCreature] = useState(data.bestiarySection.entries[0].name)

  const selectedCreature =
    data.bestiarySection.entries.find((e) => e.name === activeCreature) ??
    data.bestiarySection.entries[0]

  const bannerImg =
    theme === 'dark' ? data.campaignCraft.bannerDark : data.campaignCraft.bannerLight

  return (
    <div>
      <PageMasthead title={data.title} lead={data.lead} />

      {/* 1. Core DM Craft Principles */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {data.principles.map((p) => (
              <article
                key={p.number}
                className="rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6"
              >
                <span className="tabular-stats font-display text-sm font-bold text-[var(--color-primary)]">
                  {p.number}
                </span>
                <h2 className="font-display mt-1.5 text-xl font-bold text-[var(--color-on-surface)]">
                  {p.title}
                </h2>
                <p className="mt-2 text-[15px] font-medium text-[var(--color-on-surface)]">
                  {p.summary}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {p.practicalTip}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Bestiary Encounter Lessons (Interactive Specimen Selector) */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
              {data.bestiarySection.title}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.bestiarySection.subtitle}
            </p>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {data.bestiarySection.entries.map((entry) => {
                const active = entry.name === selectedCreature.name
                return (
                  <button
                    key={entry.name}
                    type="button"
                    onClick={() => setActiveCreature(entry.name)}
                    className={`flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] border p-4 text-left transition-colors ${
                      active
                        ? 'border-[var(--color-primary)] bg-[var(--color-surface-high)]'
                        : 'border-[var(--color-outline-variant)] bg-[var(--color-surface)] hover:bg-[var(--color-state-hover)]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-lg font-bold text-[var(--color-on-surface)]">
                        {entry.name}
                      </p>
                      <p className="text-[13px] font-bold text-[var(--color-secondary)]">
                        {entry.role}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.article
                  key={selectedCreature.name}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-6 overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6 sm:grid-cols-12"
                >
                  <div className="overflow-hidden rounded-[8px] border border-[var(--color-outline-variant)] sm:col-span-5">
                    <img
                      src={selectedCreature.image}
                      alt={selectedCreature.name}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center space-y-3 sm:col-span-7">
                    <span className="text-[12px] font-bold text-[var(--color-primary)]">
                      {selectedCreature.role}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                      {selectedCreature.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {selectedCreature.lesson}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Building Sustainable Campaigns */}
      <section className="bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <figure className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-6">
              <img
                src={bannerImg}
                alt={data.campaignCraft.title}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>

            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-3xl">
                {data.campaignCraft.title}
              </h2>
              <ul className="space-y-3 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.campaignCraft.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <BevelButton onClick={() => navigate('companion')}>
                  <span>
                    {locale === 'en'
                      ? 'Next: How D&D Companion Helps'
                      : 'Lanjut: Peran D&D Companion'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BevelButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
