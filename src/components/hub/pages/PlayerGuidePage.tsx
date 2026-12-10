import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { PLAYER_GUIDE_DATA } from '../../../data/hub/guidesData'
import { PageMasthead } from '../EditorialPrimitives'
import { BevelButton } from '../../ui/BevelButton'

export function PlayerGuidePage() {
  const { locale, navigate } = useSite()
  const data = PLAYER_GUIDE_DATA[locale]

  return (
    <div>
      <PageMasthead title={data.title} lead={data.lead} />

      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Editorial Pillars List (8 Cols) */}
            <div className="divide-y divide-[var(--color-outline-variant)] border-y border-[var(--color-outline-variant)] lg:col-span-8">
              {data.pillars.map((pillar) => (
                <article key={pillar.number} className="py-7">
                  <div className="flex items-baseline gap-4">
                    <span className="tabular-stats font-display text-lg font-bold text-[var(--color-primary)]">
                      {pillar.number}
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold text-[var(--color-on-surface)] sm:text-2xl">
                        {pillar.title}
                      </h2>
                      <p className="mt-1 text-[14px] font-bold text-[var(--color-secondary)]">
                        {pillar.subtitle}
                      </p>
                      <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                        {pillar.guidance.map((g) => (
                          <p key={g}>{g}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Sticky Spotlight Portrait & Session Zero Checklist (4 Cols) */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
                <img
                  src={data.spotlightImage}
                  alt="Kaelith tiefling adventurer illustration"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>

              <div className="rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-5">
                <h3 className="font-display text-lg font-bold text-[var(--color-on-surface)]">
                  {data.sessionZeroChecklist.title}
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {data.sessionZeroChecklist.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-10 flex justify-end">
            <BevelButton onClick={() => navigate('dm')}>
              <span>
                {locale === 'en' ? 'Next: Dungeon Master Guide' : 'Lanjut: Panduan Dungeon Master'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BevelButton>
          </div>
        </div>
      </section>
    </div>
  )
}
