import { ArrowRight, BookOpen } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { MECHANICS_GUIDE_DATA } from '../../../data/hub/guidesData'
import { PageMasthead } from '../EditorialPrimitives'
import { BevelButton } from '../../ui/BevelButton'

export function GameMechanicsPage() {
  const { locale, navigate } = useSite()
  const data = MECHANICS_GUIDE_DATA[locale]

  return (
    <div>
      <PageMasthead
        title={data.title}
        lead={data.lead}
        aside={
          <div className="rounded-[8px] border border-[var(--color-secondary)]/40 bg-[var(--color-surface)] p-4">
            <div className="flex items-start gap-2.5">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" aria-hidden="true" />
              <p className="text-[13px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.educationalNotice}
              </p>
            </div>
          </div>
        }
      />

      {/* 1. Core D20 System Formula Diagram */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
              {data.coreD20.title}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.coreD20.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {data.coreD20.formulaParts.map((part) => (
              <div
                key={part.symbol}
                className="rounded-[10px] border border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-6"
              >
                <p className="tabular-stats font-display text-2xl font-bold text-[var(--color-primary)]">
                  {part.symbol}
                </p>
                <h3 className="mt-2 text-[16px] font-bold text-[var(--color-on-surface)]">
                  {part.label}
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {part.meaning}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {data.coreD20.targetTypes.map((tgt) => (
              <div
                key={tgt.code}
                className="flex items-start gap-4 rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] p-5"
              >
                <span className="tabular-stats font-display shrink-0 rounded-[6px] border border-[var(--color-outline)] bg-[var(--color-surface)] px-3 py-1.5 text-lg font-bold text-[var(--color-primary)]">
                  {tgt.code}
                </span>
                <div>
                  <h3 className="text-[16px] font-bold text-[var(--color-on-surface)]">
                    {tgt.name}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {tgt.usedFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dice Notation & 3. Ability Checks vs Saving Throws */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Dice Notation Table */}
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.diceNotation.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.diceNotation.subtitle}
              </p>

              <div className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
                <table className="tabular-stats w-full border-collapse text-left text-[14px]">
                  <thead className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] text-[12px] text-[var(--color-on-surface-variant)]">
                    <tr>
                      <th className="px-4 py-2.5">Die</th>
                      <th className="px-4 py-2.5">{locale === 'en' ? 'Range' : 'Rentang'}</th>
                      <th className="px-4 py-2.5">{locale === 'en' ? 'Common Role' : 'Penggunaan'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-outline-variant)]">
                    {data.diceNotation.dice.map((d) => (
                      <tr key={d.die}>
                        <td className="font-display px-4 py-2.5 font-bold text-[var(--color-primary)]">
                          {d.die}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-[var(--color-on-surface)]">
                          {d.range}
                        </td>
                        <td className="px-4 py-2.5 text-[var(--color-on-surface-variant)]">
                          {d.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[13px] font-bold text-[var(--color-secondary)]">
                {data.diceNotation.notationExample}
              </p>
            </div>

            {/* Checks vs Saves */}
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.checksVsSaves.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.checksVsSaves.subtitle}
              </p>

              <div className="space-y-4">
                <article className="rounded-[10px] border border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-5">
                  <h3 className="text-[17px] font-bold text-[var(--color-primary)]">
                    {data.checksVsSaves.abilityCheck.title}
                  </h3>
                  <p className="mt-1 text-[14px] font-bold text-[var(--color-on-surface)]">
                    {data.checksVsSaves.abilityCheck.trigger}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {data.checksVsSaves.abilityCheck.example}
                  </p>
                </article>

                <article className="rounded-[10px] border border-[var(--color-secondary)]/40 bg-[var(--color-surface)] p-5">
                  <h3 className="text-[17px] font-bold text-[var(--color-secondary)]">
                    {data.checksVsSaves.savingThrow.title}
                  </h3>
                  <p className="mt-1 text-[14px] font-bold text-[var(--color-on-surface)]">
                    {data.checksVsSaves.savingThrow.trigger}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {data.checksVsSaves.savingThrow.example}
                  </p>
                </article>

                <aside className="rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-4 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {data.checksVsSaves.advantageNote}
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AC, HP & Death Saves + 5. Initiative & Combat Turn */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
                {data.combatAnatomy.title}
              </h2>
              <p className="text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.combatAnatomy.subtitle}
              </p>

              <div className="space-y-4 divide-y divide-[var(--color-outline-variant)] rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-5">
                <div className="pb-4">
                  <h3 className="text-[16px] font-bold text-[var(--color-primary)]">
                    {data.combatAnatomy.acTitle}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {data.combatAnatomy.acBody}
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="text-[16px] font-bold text-[var(--color-hp-healthy)]">
                    {data.combatAnatomy.hpTitle}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {data.combatAnatomy.hpBody}
                  </p>
                </div>
                <div className="pt-4">
                  <h3 className="text-[16px] font-bold text-[var(--color-error)]">
                    {data.combatAnatomy.deathSaveTitle}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {data.combatAnatomy.deathSaveBody}
                  </p>
                </div>
              </div>
            </div>

            <figure className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-5">
              <img
                src={data.combatAnatomy.bannerImage}
                alt={data.combatAnatomy.title}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
            </figure>
          </div>

          {/* 5. Initiative & Turn Economy */}
          <div className="border-t border-[var(--color-outline-variant)] pt-12">
            <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
              {data.turnsAndInitiative.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.turnsAndInitiative.subtitle}
            </p>
            <p className="mt-3 text-[15px] font-bold text-[var(--color-primary)]">
              {data.turnsAndInitiative.initiativeSummary}
            </p>

            <div className="mt-6 grid divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] md:grid-cols-4 md:divide-x md:divide-y-0">
              {data.turnsAndInitiative.turnParts.map((part) => (
                <div key={part.part} className="p-5">
                  <h3 className="font-display text-lg font-bold text-[var(--color-on-surface)]">
                    {part.part}
                  </h3>
                  <p className="tabular-stats mt-0.5 text-[12px] font-bold text-[var(--color-secondary)]">
                    {part.limit}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {part.examples}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Conditions & Status Effects */}
      <section className="bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.conditionsSection.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.conditionsSection.subtitle}
              </p>
              <p className="rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-4 text-[14px] leading-relaxed text-[var(--color-secondary)]">
                {data.conditionsSection.ruleNote}
              </p>
            </div>

            <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-7">
              {data.conditionsSection.conditions.map((cond) => (
                <div key={cond.name} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="w-36 shrink-0 text-[15px] font-bold text-[var(--color-primary)]">
                    {cond.name}
                  </span>
                  <span className="text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {cond.effect}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <BevelButton onClick={() => navigate('player')}>
              <span>{locale === 'en' ? 'Next: Player Guide' : 'Lanjut: Panduan Pemain'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BevelButton>
          </div>
        </div>
      </section>
    </div>
  )
}
