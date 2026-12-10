import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { useSite } from '../../context/SiteContext'

const HeroD20Scene = lazy(() => import('./HeroD20Scene'))

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    )
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function StaticD20Fallback() {
  const { theme } = useSite()
  const sealSrc =
    theme === 'dark' ? '/assets/chrome/seal-d20-brass.png' : '/assets/chrome/seal-d20-bronze.png'

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6">
      <img
        src={sealSrc}
        alt="Burnished D20 emblem"
        className="h-44 w-44 object-contain opacity-95 drop-shadow-[0_12px_28px_rgba(212,168,83,0.22)] sm:h-52 sm:w-52"
      />
    </div>
  )
}

export function HeroD20Canvas() {
  const { theme } = useSite()
  const [webglSupported, setWebglSupported] = useState<boolean>(false)

  useEffect(() => {
    setWebglSupported(checkWebGLSupport())
  }, [])

  if (!webglSupported) {
    return <StaticD20Fallback />
  }

  return (
    <SceneErrorBoundary fallback={<StaticD20Fallback />}>
      <Suspense fallback={<StaticD20Fallback />}>
        <HeroD20Scene theme={theme} />
      </Suspense>
    </SceneErrorBoundary>
  )
}
