import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { SiteProvider, useSite } from './context/SiteContext'
import { HUB_NAV_DATA } from './data/hub/navigationData'
import { HubNavbar } from './components/hub/HubNavbar'
import { HubFooter } from './components/hub/HubFooter'
import { HomePage } from './components/hub/pages/HomePage'
import { LearnDndPage } from './components/hub/pages/LearnDndPage'
import { CharacterGuidePage } from './components/hub/pages/CharacterGuidePage'
import { GameMechanicsPage } from './components/hub/pages/GameMechanicsPage'
import { PlayerGuidePage } from './components/hub/pages/PlayerGuidePage'
import { DungeonMasterPage } from './components/hub/pages/DungeonMasterPage'
import { CompanionPage } from './components/hub/pages/CompanionPage'

function KnowledgeHubShell() {
  const { locale, route } = useSite()
  const nav = HUB_NAV_DATA[locale]
  const reduced = Boolean(useReducedMotion())

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-on-surface)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[var(--color-primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[var(--color-on-primary)]"
      >
        {nav.skipToContent}
      </a>

      <HubNavbar />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {route === 'home' ? <HomePage /> : null}
            {route === 'learn' ? <LearnDndPage /> : null}
            {route === 'characters' ? <CharacterGuidePage /> : null}
            {route === 'mechanics' ? <GameMechanicsPage /> : null}
            {route === 'player' ? <PlayerGuidePage /> : null}
            {route === 'dm' ? <DungeonMasterPage /> : null}
            {route === 'companion' ? <CompanionPage /> : null}
          </motion.div>
        </AnimatePresence>
      </main>

      <HubFooter />
    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <KnowledgeHubShell />
      </SiteProvider>
    </MotionConfig>
  )
}

export default App
