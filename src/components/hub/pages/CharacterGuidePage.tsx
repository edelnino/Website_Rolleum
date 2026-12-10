import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { CHARACTER_GUIDE_DATA } from '../../../data/hub/guidesData'
import { PageMasthead } from '../EditorialPrimitives'
import { BevelButton } from '../../ui/BevelButton'

export function CharacterGuidePage() {
  const { locale, navigate } = useSite()
  const data = CHARACTER_GUIDE_DATA[locale]
  const reduced = Boolean(useReducedMotion())
  const [selectedClassId, setSelectedClassId] = useState(data.classesSection.featured[0].id)

  const activeClass =
    data.classesSection.featured.find((c) => c.id === selectedClassId) ??
    data.classesSection.featured[0]

  return (
    <div>
      <PageMasthead title={data.title} lead={data.lead} />

      {/* 1. Character Classes (Asymmetric Interactive Spotlight + 12-Class Ledger) */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
              {data.classesSection.title}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.classesSection.subtitle}
            </p>
          </div>

          {/* Interactive Class Showcase (NOT a static grid — select starter archetype to study) */}
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {data.classesSection.featured.map((cls) => {
                const selected = cls.id === activeClass.id
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setSelectedClassId(cls.id)}
                    className={`flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-4 rounded-[8px] border p-4 text-left transition-colors ${
                      selected
                        ? 'border-[var(--color-primary)] bg-[var(--color-surface-high)]'
                        : 'border-[var(--color-outline-variant)] bg-[var(--color-surface)] hover:bg-[var(--color-state-hover)]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-lg font-bold text-[var(--color-on-surface)]">
                        {cls.name}
                      </p>
                      <p className="text-[13px] font-medium text-[var(--color-primary)]">
                        {cls.archetype}
                      </p>
                    </div>
                    <span className="tabular-stats rounded-[5px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] px-2.5 py-1 text-[12px] font-bold text-[var(--color-on-surface-variant)]">
                      {cls.hitDie}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeClass.id}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-6 overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6 sm:grid-cols-12"
                >
                  <div className="overflow-hidden rounded-[8px] border border-[var(--color-outline-variant)] sm:col-span-5">
                    <img
                      src={activeClass.image}
                      alt={activeClass.name}
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center space-y-4 sm:col-span-7">
                    <div>
                      <span className="text-[12px] font-bold text-[var(--color-secondary)]">
                        {activeClass.archetype}
                      </span>
                      <h3 className="font-display mt-1 text-2xl font-bold text-[var(--color-on-surface)]">
                        {activeClass.name}
                      </h3>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {activeClass.summary}
                    </p>
                    <dl className="grid grid-cols-2 gap-3 border-t border-[var(--color-outline-variant)] pt-4 text-[13px]">
                      <div>
                        <dt className="font-bold text-[var(--color-on-surface-variant)]">
                          {locale === 'en' ? 'Primary Ability' : 'Ability Utama'}
                        </dt>
                        <dd className="mt-0.5 font-bold text-[var(--color-primary)]">
                          {activeClass.primaryStat}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[var(--color-on-surface-variant)]">Hit Die</dt>
                        <dd className="tabular-stats mt-0.5 font-bold text-[var(--color-on-surface)]">
                          {activeClass.hitDie}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* 12 Core Classes Overview Ledger */}
          <div className="mt-10">
            <p className="text-[14px] font-bold text-[var(--color-on-surface)]">
              {data.classesSection.allTwelveNote}
            </p>
            <div className="mt-4 overflow-x-auto rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] text-[12px] font-bold text-[var(--color-on-surface-variant)]">
                  <tr>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3">{locale === 'en' ? 'Tabletop Archetype' : 'Peran Meja'}</th>
                    <th className="px-4 py-3">{locale === 'en' ? 'Signature Identity' : 'Ciri Khas'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-outline-variant)]">
                  {data.classesSection.allTwelve.map((row) => (
                    <tr key={row.name}>
                      <td className="px-4 py-2.5 font-bold text-[var(--color-on-surface)]">
                        {row.name}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-[var(--color-primary)]">
                        {row.role}
                      </td>
                      <td className="px-4 py-2.5 text-[var(--color-on-surface-variant)]">
                        {row.flavor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Species & 3. Backgrounds */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
              {data.speciesSection.title}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.speciesSection.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.speciesSection.featured.map((sp) => (
              <article
                key={sp.name}
                className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]"
              >
                <img
                  src={sp.image}
                  alt={sp.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
                <div className="p-4">
                  <h3 className="font-display text-lg font-bold text-[var(--color-on-surface)]">
                    {sp.name}
                  </h3>
                  <p className="mt-0.5 text-[12px] font-bold text-[var(--color-primary)]">
                    {sp.traits}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {sp.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] px-4 py-3 text-[14px] text-[var(--color-secondary)]">
            {data.speciesSection.note2024}
          </p>

          {/* 3. Backgrounds */}
          <div className="mt-12 grid gap-8 border-t border-[var(--color-outline-variant)] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.backgroundsSection.title}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.backgroundsSection.subtitle}
              </p>
            </div>
            <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-7">
              {data.backgroundsSection.points.map((pt) => (
                <div key={pt.title} className="p-5">
                  <h3 className="text-[16px] font-bold text-[var(--color-primary)]">{pt.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ability Scores & Modifier Conversion */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
                  {data.abilitiesSection.title}
                </h2>
                <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {data.abilitiesSection.subtitle}
                </p>
              </div>

              <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
                {data.abilitiesSection.scores.map((ab) => (
                  <div
                    key={ab.abbr}
                    className="grid gap-2 p-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-3 sm:col-span-4">
                      <span className="tabular-stats font-display inline-flex w-12 shrink-0 items-center justify-center rounded-[6px] border border-[var(--color-primary)]/45 bg-[var(--color-primary-container)] py-1 text-sm font-bold text-[var(--color-on-primary-container)]">
                        {ab.abbr}
                      </span>
                      <span className="text-[15px] font-bold text-[var(--color-on-surface)]">
                        {ab.name}
                      </span>
                    </div>
                    <p className="text-[14px] text-[var(--color-on-surface-variant)] sm:col-span-4">
                      {ab.governs}
                    </p>
                    <p className="text-[13px] italic text-[var(--color-secondary)] sm:col-span-4">
                      {ab.example}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modifier Reference Chart */}
            <aside className="rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6 lg:col-span-4">
              <h3 className="font-display text-lg font-bold text-[var(--color-on-surface)]">
                {locale === 'en' ? 'Score → Modifier Table' : 'Tabel Skor → Modifier'}
              </h3>
              <p className="mt-1 text-[12px] font-medium text-[var(--color-secondary)]">
                {data.abilitiesSection.modifierChartNote}
              </p>

              <table className="tabular-stats mt-4 w-full border-collapse text-left text-[14px]">
                <thead className="border-b border-[var(--color-outline-variant)] text-[12px] text-[var(--color-on-surface-variant)]">
                  <tr>
                    <th className="py-2">{locale === 'en' ? 'Ability Score' : 'Skor'}</th>
                    <th className="py-2 text-right">Modifier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-outline-variant)]">
                  {data.abilitiesSection.modifierRows.map((row) => (
                    <tr key={row.score}>
                      <td className="py-2 font-medium text-[var(--color-on-surface)]">
                        {row.score}
                      </td>
                      <td className="py-2 text-right font-bold text-[var(--color-primary)]">
                        {row.mod}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. Skills, 6. Equipment & 7. Progression */}
      <section className="bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
          {/* Skills */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.skillsEquipmentSection.skillsTitle}
              </h2>
              <p className="text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.skillsEquipmentSection.skillsBody}
              </p>
              <p className="rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] px-4 py-3 text-[14px] font-bold text-[var(--color-primary)]">
                {data.skillsEquipmentSection.proficiencyExample}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.progressionSection.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.progressionSection.body}
              </p>
            </div>
          </div>

          {/* Equipment Strip */}
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
              {data.skillsEquipmentSection.equipmentTitle}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {data.skillsEquipmentSection.equipmentItems.map((eq) => (
                <div
                  key={eq.name}
                  className="overflow-hidden rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]"
                >
                  <img
                    src={eq.image}
                    alt={eq.name}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-3.5">
                    <p className="text-[12px] font-bold text-[var(--color-primary)]">{eq.category}</p>
                    <h3 className="text-[15px] font-bold text-[var(--color-on-surface)]">
                      {eq.name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {eq.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tiers of Play + Next Navigation */}
          <div className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
            <div className="grid divide-y divide-[var(--color-outline-variant)] md:grid-cols-4 md:divide-x md:divide-y-0">
              {data.progressionSection.tiers.map((tier) => (
                <div key={tier.levels} className="p-5">
                  <p className="tabular-stats text-[12px] font-bold text-[var(--color-secondary)]">
                    {tier.levels}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold text-[var(--color-on-surface)]">
                    {tier.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {tier.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <BevelButton onClick={() => navigate('mechanics')}>
              <span>{locale === 'en' ? 'Next: Game Mechanics' : 'Lanjut: Mekanik Gim'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BevelButton>
          </div>
        </div>
      </section>
    </div>
  )
}
