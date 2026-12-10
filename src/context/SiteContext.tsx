import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type ThemeMode = 'dark' | 'light'
export type Locale = 'en' | 'id'
export type KnowledgeRoute =
  | 'home'
  | 'learn'
  | 'characters'
  | 'mechanics'
  | 'player'
  | 'dm'
  | 'companion'

const VALID_ROUTES: KnowledgeRoute[] = [
  'home',
  'learn',
  'characters',
  'mechanics',
  'player',
  'dm',
  'companion',
]

function parseHashRoute(): KnowledgeRoute {
  if (typeof window === 'undefined') return 'home'
  const raw = window.location.hash.replace(/^#/, '').split('?')[0].toLowerCase()
  if (VALID_ROUTES.includes(raw as KnowledgeRoute)) {
    return raw as KnowledgeRoute
  }
  return 'home'
}

interface SiteContextValue {
  theme: ThemeMode
  toggleTheme: () => void
  setTheme: (mode: ThemeMode) => void
  locale: Locale
  setLocale: (lang: Locale) => void
  toggleLocale: () => void
  route: KnowledgeRoute
  navigate: (target: KnowledgeRoute) => void
}

const SiteContext = createContext<SiteContextValue | null>(null)

const THEME_KEY = 'rolleum-hub-theme'
const LOCALE_KEY = 'rolleum-hub-locale'

export function SiteProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = window.localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark'
  })

  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(LOCALE_KEY)
    if (saved === 'en' || saved === 'id') return saved
    return 'en'
  })

  const [route, setRoute] = useState<KnowledgeRoute>(() => parseHashRoute())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#12100E' : '#F3ECE0')
    }
    window.localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale)
    window.localStorage.setItem(LOCALE_KEY, locale)
  }, [locale])

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (target: KnowledgeRoute) => {
    setRoute(target)
    if (typeof window !== 'undefined') {
      const nextHash = `#${target}`
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash)
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  const setTheme = (mode: ThemeMode) => setThemeState(mode)
  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const setLocale = (lang: Locale) => setLocaleState(lang)
  const toggleLocale = () => setLocaleState((prev) => (prev === 'en' ? 'id' : 'en'))

  return (
    <SiteContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        locale,
        setLocale,
        toggleLocale,
        route,
        navigate,
      }}
    >
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used inside SiteProvider')
  return ctx
}
