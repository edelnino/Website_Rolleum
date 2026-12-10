import { ArrowRight } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { LEARN_DND_DATA } from '../../../data/hub/homeAndLearnData'
import { PageMasthead } from '../EditorialPrimitives'
import { Accordion } from '../../ui/Accordion'
import { BevelButton } from '../../ui/BevelButton'

export function LearnDndPage() {
  const { locale, navigate } = useSite()
  const data = LEARN_DND_DATA[locale]

  const faqItems = data.mythsFaq.items.map((item, idx) => ({
    id: `learn-faq-${idx}`,
    title: item.q,
    content: <p className="text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">{item.a}</p>,
  }))

  return (
    <div>
      <PageMasthead title={data.title} lead={data.lead} />

      {/* Core Beginner Essays */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
          {data.sections.map((section) => (
            <div key={section.id} className="grid items-start gap-8 lg:grid-cols-12">
              <div className={section.image ? 'space-y-4 lg:col-span-7' : 'space-y-4 lg:col-span-9'}>
                <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)] sm:text-[1.75rem]">
                  {section.title}
                </h2>
                <p className="text-lg font-medium text-[var(--color-primary)]">{section.lead}</p>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.callout ? (
                  <aside className="mt-4 rounded-[8px] border-l-2 border-l-[var(--color-secondary)] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-4">
                    <p className="text-[13px] font-bold text-[var(--color-secondary)]">
                      {section.callout.label}
                    </p>
                    <p className="mt-1 text-[15px] text-[var(--color-on-surface)]">
                      {section.callout.text}
                    </p>
                  </aside>
                ) : null}
              </div>

              {section.image ? (
                <figure className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-5">
                  <img
                    src={section.image}
                    alt={section.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </figure>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* What Happens in a Session + Gameplay Loop */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Session Timeline */}
            <div className="space-y-5 lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {locale === 'en' ? 'Anatomy of a Typical Session' : 'Alur Satu Sesi Bermain'}
              </h2>
              <div className="space-y-4 border-l border-[var(--color-outline)] pl-5">
                {data.sessionTimeline.map((item) => (
                  <div key={item.phase} className="space-y-1">
                    <p className="text-[12px] font-bold text-[var(--color-primary)]">{item.phase}</p>
                    <h3 className="text-[17px] font-bold text-[var(--color-on-surface)]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Part Loop Examples */}
            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {locale === 'en' ? 'The 4-Step Conversation at the Table' : 'Siklus Percakapan 4 Langkah'}
              </h2>
              <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
                {data.gameplayLoop.map((step) => (
                  <div key={step.numeral} className="flex gap-4 p-5">
                    <span className="font-display w-8 shrink-0 text-lg font-bold text-[var(--color-primary)]">
                      {step.numeral}
                    </span>
                    <div>
                      <p className="text-[12px] font-bold text-[var(--color-secondary)]">
                        {step.actor}
                      </p>
                      <h3 className="text-[16px] font-bold text-[var(--color-on-surface)]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed italic text-[var(--color-on-surface-variant)]">
                        {step.example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Non-Playable Worked Dice Example */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-outline-variant)] pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--color-on-surface)] sm:text-2xl">
                  {data.diceExample.title}
                </h2>
                <p className="mt-1 text-[13px] font-medium text-[var(--color-secondary)]">
                  {data.diceExample.ruleDistinction}
                </p>
              </div>
            </div>

            <p className="mt-5 text-[16px] font-bold text-[var(--color-on-surface)]">
              {data.diceExample.scenario}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.diceExample.breakdown.map((step) => (
                <div
                  key={step.label}
                  className="rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-low)] p-4"
                >
                  <p className="text-[12px] font-bold text-[var(--color-on-surface-variant)]">
                    {step.label}
                  </p>
                  <p className="tabular-stats mt-1 text-xl font-bold text-[var(--color-primary)]">
                    {step.value}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--color-on-surface-variant)]">
                    {step.note}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.diceExample.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* Beginner Myths FAQ */}
      <section className="bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <h2 className="font-display text-2xl font-bold text-[var(--color-on-surface)]">
                {data.mythsFaq.title}
              </h2>
              <BevelButton variant="secondary" onClick={() => navigate('characters')}>
                <span>{locale === 'en' ? 'Next: Character Guide' : 'Lanjut: Panduan Karakter'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BevelButton>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqItems} defaultOpen={['learn-faq-0']} headingLevel={3} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
