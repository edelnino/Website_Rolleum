import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, BookOpen, Compass, Crown, Shield, Smartphone } from 'lucide-react'
import { useSite } from '../../../context/SiteContext'
import { HOME_DATA } from '../../../data/hub/homeAndLearnData'
import { BevelButton } from '../../ui/BevelButton'
import { HeroD20Canvas } from '../../three/HeroD20Wrapper'

export function HomePage() {
  const { theme, locale, navigate } = useSite()
  const data = HOME_DATA[locale]
  const reduced = Boolean(useReducedMotion())
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const heroBackdrop =
    theme === 'dark'
      ? '/assets/dungeon/scene_banner_dungeon_vault.webp'
      : '/assets/dungeon/ui_banner_home_tavern_vellum.jpg'

  const sanctuaryImg =
    theme === 'dark' ? data.whatIsDnd.imageDark : data.whatIsDnd.imageLight

  const mockupImg =
    theme === 'dark' ? data.companionIntro.mockupDark : data.companionIntro.mockupLight

  const leadTopic = data.exploreWorld.topics[0]
  const secondaryTopics = data.exploreWorld.topics.slice(1)

  return (
    <div>
      {/* 1. HERO — Cinematic Asymmetric Entrance with 3D D20 Centerpiece */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]"
      >
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { y: backdropY }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={heroBackdrop}
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="hero-radial-scrim absolute inset-0" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTAs */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-[0.02em] text-[var(--color-on-surface)] sm:text-5xl lg:text-[3.35rem]">
                {data.hero.headline}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-on-surface-variant)] sm:text-[1.2rem]">
                {data.hero.subcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <BevelButton onClick={() => navigate('learn')}>
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{data.hero.primaryCta}</span>
                </BevelButton>
                <BevelButton variant="secondary" onClick={() => navigate('companion')}>
                  <Smartphone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  <span>{data.hero.secondaryCta}</span>
                </BevelButton>
              </div>
            </motion.div>

            {/* Right 3D Sketchfab D20 Showcase (Obsidian & Burnished Brass) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-[10px] border border-[var(--color-primary)]/45 bg-[var(--color-surface)]/92 p-3">
                <div className="h-[320px] w-full sm:h-[380px] lg:h-[420px]">
                  <HeroD20Canvas />
                </div>
                <p className="border-t border-[var(--color-outline-variant)] px-3 pt-2.5 pb-1 text-center text-[13px] text-[var(--color-on-surface-variant)]">
                  {data.hero.d20Caption}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. WHAT IS D&D? — 7/5 Asymmetric Editorial Spread */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-[var(--color-on-surface)] sm:text-3xl">
                {data.whatIsDnd.title}
              </h2>
              <p className="text-lg leading-relaxed font-medium text-[var(--color-on-surface)]">
                {data.whatIsDnd.lead}
              </p>
              {data.whatIsDnd.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]"
                >
                  {p}
                </p>
              ))}

              <dl className="mt-6 space-y-4 border-t border-[var(--color-outline-variant)] pt-6">
                {data.whatIsDnd.keyPillars.map((pillar) => (
                  <div key={pillar.title}>
                    <dt className="text-[15px] font-bold text-[var(--color-primary)]">
                      {pillar.title}
                    </dt>
                    <dd className="mt-0.5 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {pillar.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-6">
              <img
                src={sanctuaryImg}
                alt={data.whatIsDnd.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="border-t border-[var(--color-outline-variant)] px-4 py-3 text-[13px] text-[var(--color-on-surface-variant)]">
                {data.whatIsDnd.imageCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. HOW D&D WORKS — Narrative Loop + Player vs DM */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-[var(--color-on-surface)] sm:text-3xl">
              {data.howItWorks.title}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.howItWorks.lead}
            </p>
          </div>

          {/* 4-Step Sequential Bar */}
          <ol className="mt-10 grid gap-0 divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] md:grid-cols-4 md:divide-x md:divide-y-0">
            {data.howItWorks.steps.map((item) => (
              <li key={item.step} className="p-6">
                <span className="tabular-stats font-display text-sm font-bold text-[var(--color-primary)]">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[var(--color-on-surface)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          {/* Two-Side Asymmetrical Role Dialogue */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <article className="rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-[var(--color-secondary)]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--color-on-surface)]">
                    {data.howItWorks.rolesSplit.playerTitle}
                  </h3>
                  <p className="text-[13px] font-bold text-[var(--color-secondary)]">
                    {data.howItWorks.rolesSplit.playerRole}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.howItWorks.rolesSplit.playerPoints.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-secondary)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[10px] border border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-3">
                <Crown className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--color-on-surface)]">
                    {data.howItWorks.rolesSplit.dmTitle}
                  </h3>
                  <p className="text-[13px] font-bold text-[var(--color-primary)]">
                    {data.howItWorks.rolesSplit.dmRole}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.howItWorks.rolesSplit.dmPoints.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 4. EXPLORE THE WORLD OF D&D — Editorial Topic Directory (Non-Card-Grid) */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-[var(--color-on-surface)] sm:text-3xl">
              {data.exploreWorld.title}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]">
              {data.exploreWorld.lead}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Lead Guide Entry (5 Cols) */}
            <button
              type="button"
              onClick={() => navigate(leadTopic.route)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] text-left transition-colors hover:border-[var(--color-primary)] lg:col-span-5"
            >
              <img
                src={leadTopic.image}
                alt={leadTopic.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[12px] font-bold text-[var(--color-primary)]">
                    {leadTopic.meta}
                  </span>
                  <h3 className="font-display mt-1.5 text-2xl font-bold text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)]">
                    {leadTopic.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                    {leadTopic.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--color-primary)]">
                  <span>{locale === 'en' ? 'Open Guide' : 'Buka Panduan'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Stacked Editorial Directory (7 Cols) */}
            <div className="divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-7">
              {secondaryTopics.map((topic) => (
                <button
                  key={topic.route}
                  type="button"
                  onClick={() => navigate(topic.route)}
                  className="group flex w-full cursor-pointer items-center gap-4 p-5 text-left transition-colors hover:bg-[var(--color-state-hover)] sm:p-6"
                >
                  <img
                    src={topic.image}
                    alt=""
                    loading="lazy"
                    className="h-16 w-20 shrink-0 rounded-[6px] border border-[var(--color-outline-variant)] object-cover object-top sm:h-20 sm:w-28"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[12px] font-bold text-[var(--color-secondary)]">
                      {topic.meta}
                    </span>
                    <h3 className="font-display mt-0.5 text-lg font-bold text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)] sm:text-xl">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {topic.summary}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--color-on-surface-variant)] group-hover:text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED LEARNING RESOURCES — Clean Publication Index */}
      <section className="border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-[var(--color-on-surface)]">
                  {data.featuredResources.title}
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-on-surface-variant)]">
                {data.featuredResources.lead}
              </p>
            </div>

            <div className="divide-y divide-[var(--color-outline-variant)] border-y border-[var(--color-outline-variant)] lg:col-span-8">
              {data.featuredResources.articles.map((article) => (
                <button
                  key={article.title}
                  type="button"
                  onClick={() => navigate(article.route)}
                  className="group flex w-full cursor-pointer flex-col gap-2 py-5 text-left transition-colors hover:bg-[var(--color-state-hover)] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div className="min-w-0 pr-4">
                    <div className="flex items-center gap-3 text-[12px] font-bold">
                      <span className="text-[var(--color-primary)]">{article.tag}</span>
                      <span className="text-[var(--color-on-surface-variant)]">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)]">
                      {article.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-on-surface-variant)]">
                      {article.excerpt}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. D&D COMPANION INTRODUCTION — Authentic App Preview */}
      <section className="bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <figure className="overflow-hidden rounded-[10px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] lg:col-span-6">
              <img
                src={mockupImg}
                alt={data.companionIntro.mockupCaption}
                loading="lazy"
                className="w-full object-cover"
              />
              <figcaption className="border-t border-[var(--color-outline-variant)] px-4 py-3 text-[13px] text-[var(--color-on-surface-variant)]">
                {data.companionIntro.mockupCaption}
              </figcaption>
            </figure>

            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-[var(--color-on-surface)] sm:text-3xl">
                {data.companionIntro.title}
              </h2>
              <p className="text-lg leading-relaxed font-medium text-[var(--color-on-surface)]">
                {data.companionIntro.lead}
              </p>
              {data.companionIntro.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-[16px] leading-relaxed text-[var(--color-on-surface-variant)]"
                >
                  {p}
                </p>
              ))}
              <ul className="space-y-2 border-t border-[var(--color-outline-variant)] pt-4 text-[15px] text-[var(--color-on-surface-variant)]">
                {data.companionIntro.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <BevelButton onClick={() => navigate('companion')}>
                  <span>{data.companionIntro.cta}</span>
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
