import { Suspense, useEffect, useMemo, useRef, type MutableRefObject, type PointerEvent } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, useGLTF } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'
import * as THREE from 'three'
import type { ThemeMode } from '../../context/SiteContext'

interface ObsidianMaps {
  map: THREE.CanvasTexture
  roughnessMap: THREE.CanvasTexture
  metalnessMap: THREE.CanvasTexture
  emissiveMap: THREE.CanvasTexture
}

/**
 * Derives Warm Obsidian body + Antique Gold/Bronze number PBR maps from the original
 * GLB baseColorTexture using an adaptive luminance histogram so numbers pop cleanly
 * without modifying original geometry or UVs.
 */
function buildObsidianGoldMaps(sourceTexture: THREE.Texture | null): ObsidianMaps | null {
  const image = sourceTexture?.image as
    | HTMLImageElement
    | HTMLCanvasElement
    | ImageBitmap
    | undefined
  if (!image || !('width' in image) || !image.width || !image.height) {
    return null
  }

  const width = image.width
  const height = image.height

  const srcCanvas = document.createElement('canvas')
  srcCanvas.width = width
  srcCanvas.height = height
  const srcCtx = srcCanvas.getContext('2d')
  if (!srcCtx) return null
  srcCtx.drawImage(image as CanvasImageSource, 0, 0, width, height)
  const srcData = srcCtx.getImageData(0, 0, width, height).data

  // Compute histogram to locate median body luminance vs minority numeral luminance
  let darkPixels = 0
  let lightPixels = 0
  for (let i = 0; i < srcData.length; i += 4) {
    const lum = (0.299 * srcData[i] + 0.587 * srcData[i + 1] + 0.114 * srcData[i + 2]) / 255
    if (lum < 0.5) darkPixels++
    else lightPixels++
  }
  const majorityIsDark = darkPixels >= lightPixels

  const createCanvas = () => {
    const c = document.createElement('canvas')
    c.width = width
    c.height = height
    return { canvas: c, ctx: c.getContext('2d')! }
  }

  const colorOut = createCanvas()
  const roughOut = createCanvas()
  const metalOut = createCanvas()
  const emissiveOut = createCanvas()

  const colorImg = colorOut.ctx.createImageData(width, height)
  const roughImg = roughOut.ctx.createImageData(width, height)
  const metalImg = metalOut.ctx.createImageData(width, height)
  const emissiveImg = emissiveOut.ctx.createImageData(width, height)

  for (let i = 0; i < srcData.length; i += 4) {
    const lum = (0.299 * srcData[i] + 0.587 * srcData[i + 1] + 0.114 * srcData[i + 2]) / 255
    const rawRatio = majorityIsDark ? lum : 1 - lum
    // Smooth threshold around 0.25..0.58 to isolate engraved numerals crisply
    const goldMask = Math.min(1, Math.max(0, (rawRatio - 0.24) / 0.34))

    // Warm Obsidian (#15120F) -> Antique Burnished Gold (#E5B85C)
    colorImg.data[i] = Math.round(21 + (229 - 21) * goldMask)
    colorImg.data[i + 1] = Math.round(18 + (184 - 18) * goldMask)
    colorImg.data[i + 2] = Math.round(15 + (92 - 15) * goldMask)
    colorImg.data[i + 3] = srcData[i + 3]

    // Satin carved stone (0.36) -> polished engraved gold (0.18)
    const roughByte = Math.round(92 + (46 - 92) * goldMask)
    roughImg.data[i] = roughByte
    roughImg.data[i + 1] = roughByte
    roughImg.data[i + 2] = roughByte
    roughImg.data[i + 3] = 255

    // Obsidian sheen (0.24) -> metallic gold (0.94)
    const metalByte = Math.round(62 + (240 - 62) * goldMask)
    metalImg.data[i] = metalByte
    metalImg.data[i + 1] = metalByte
    metalImg.data[i + 2] = metalByte
    metalImg.data[i + 3] = 255

    // Subtle warm glow strictly on numerals
    emissiveImg.data[i] = Math.round(220 * goldMask)
    emissiveImg.data[i + 1] = Math.round(170 * goldMask)
    emissiveImg.data[i + 2] = Math.round(74 * goldMask)
    emissiveImg.data[i + 3] = 255
  }

  colorOut.ctx.putImageData(colorImg, 0, 0)
  roughOut.ctx.putImageData(roughImg, 0, 0)
  metalOut.ctx.putImageData(metalImg, 0, 0)
  emissiveOut.ctx.putImageData(emissiveImg, 0, 0)

  const configureTex = (canvas: HTMLCanvasElement, isSrgb: boolean) => {
    const tex = new THREE.CanvasTexture(canvas)
    tex.flipY = sourceTexture ? sourceTexture.flipY : false
    tex.wrapS = sourceTexture ? sourceTexture.wrapS : THREE.ClampToEdgeWrapping
    tex.wrapT = sourceTexture ? sourceTexture.wrapT : THREE.ClampToEdgeWrapping
    tex.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
    tex.anisotropy = 4
    tex.needsUpdate = true
    return tex
  }

  return {
    map: configureTex(colorOut.canvas, true),
    roughnessMap: configureTex(roughOut.canvas, false),
    metalnessMap: configureTex(metalOut.canvas, false),
    emissiveMap: configureTex(emissiveOut.canvas, true),
  }
}

function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(212, 168, 83, 0.56)')
  grad.addColorStop(0.45, 'rgba(212, 168, 83, 0.18)')
  grad.addColorStop(1, 'rgba(212, 168, 83, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function GoldenParticles({ reduced }: { reduced: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 42

  const { positions, glowTex } = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.4
      const radius = 1.68 + (i % 7) * 0.14
      const y = ((i % 9) - 4) * 0.24
      arr[i * 3] = Math.cos(angle) * radius
      arr[i * 3 + 1] = y
      arr[i * 3 + 2] = Math.sin(angle) * radius
    }
    return { positions: arr, glowTex: createSoftGlowTexture() }
  }, [])

  useEffect(() => {
    return () => {
      glowTex.dispose()
    }
  }, [glowTex])

  useFrame((state, delta) => {
    if (reduced || !pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.14
    pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.08
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={glowTex}
        color="#F0C76B"
        size={0.17}
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

interface DragSpinState {
  isDragging: boolean
  lastX: number
  lastY: number
  movedDistance: number
  pendingYaw: number
  pendingPitch: number
  inertiaYaw: number
  inertiaPitch: number
}

const WORLD_UP = new THREE.Vector3(0, 1, 0)
const WORLD_RIGHT = new THREE.Vector3(1, 0, 0)

function ObsidianD20Mesh({
  pointerOffset,
  dragSpin,
  reduced,
  theme,
}: {
  pointerOffset: MutableRefObject<{ x: number; y: number }>
  dragSpin: MutableRefObject<DragSpinState>
  reduced: boolean
  theme: ThemeMode
}) {
  const gltf = useGLTF('/assets/models/d20_black.glb')
  const groupRef = useRef<THREE.Group>(null)
  const qYaw = useMemo(() => new THREE.Quaternion(), [])
  const qPitch = useMemo(() => new THREE.Quaternion(), [])
  const initializedRef = useRef(false)

  const { normalizedScene, derivedMaps, auraTexture } = useMemo(() => {
    const clone = gltf.scene.clone(true)
    let maps: ObsidianMaps | null = null

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        const origMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
        const std = origMat as THREE.MeshStandardMaterial | undefined
        const sourceMap = std?.map ?? null

        if (!maps && sourceMap) {
          maps = buildObsidianGoldMaps(sourceMap)
        }

        const nextMat = new THREE.MeshStandardMaterial({
          map: maps?.map ?? sourceMap,
          roughnessMap: maps?.roughnessMap ?? null,
          metalnessMap: maps?.metalnessMap ?? null,
          emissiveMap: maps?.emissiveMap ?? null,
          emissive: new THREE.Color('#D4A853'),
          emissiveIntensity: theme === 'dark' ? 0.38 : 0.22,
          roughness: maps ? 1.0 : 0.36,
          metalness: maps ? 1.0 : 0.28,
          envMapIntensity: theme === 'dark' ? 1.45 : 1.15,
        })

        mesh.material = nextMat
        mesh.castShadow = false
        mesh.receiveShadow = false
      }
    })

    // Normalize bounding box: d20_black.glb's FBX node carries a 100x scale matrix.
    // Compute world bounds after transforms and fit cleanly to ~2.15 units diameter at origin.
    clone.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(clone)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)

    const maxDim = Math.max(size.x, size.y, size.z) || 1
    const fitScale = 2.15 / maxDim
    clone.scale.multiplyScalar(fitScale)
    clone.position.set(-center.x * fitScale, -center.y * fitScale, -center.z * fitScale)

    return {
      normalizedScene: clone,
      derivedMaps: maps as ObsidianMaps | null,
      auraTexture: createSoftGlowTexture(),
    }
  }, [gltf.scene, theme])

  useEffect(() => {
    return () => {
      derivedMaps?.map.dispose()
      derivedMaps?.roughnessMap.dispose()
      derivedMaps?.metalnessMap.dispose()
      derivedMaps?.emissiveMap.dispose()
      auraTexture.dispose()
      normalizedScene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
          else mat?.dispose()
        }
      })
    }
  }, [normalizedScene, derivedMaps, auraTexture])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    if (!initializedRef.current) {
      groupRef.current.rotation.set(0.28, 0.52, 0.06)
      initializedRef.current = true
    }

    const spin = dragSpin.current
    const safeDelta = Math.min(delta, 0.05)

    // Consume 1:1 pointer drag displacement immediately
    const dragYaw = spin.pendingYaw
    const dragPitch = spin.pendingPitch
    spin.pendingYaw = 0
    spin.pendingPitch = 0

    // Decay throw inertia (quickly while held still, smoothly after flick release)
    if (reduced) {
      spin.inertiaYaw = 0
      spin.inertiaPitch = 0
    } else {
      const dampingRate = spin.isDragging ? 10 : 2.4
      const damping = Math.exp(-dampingRate * safeDelta)
      spin.inertiaYaw *= damping
      spin.inertiaPitch *= damping
      if (Math.abs(spin.inertiaYaw) < 0.0004) spin.inertiaYaw = 0
      if (Math.abs(spin.inertiaPitch) < 0.0004) spin.inertiaPitch = 0
    }

    const totalYaw =
      dragYaw +
      (spin.isDragging ? 0 : spin.inertiaYaw) +
      (!reduced && !spin.isDragging ? safeDelta * 0.28 + pointerOffset.current.x * 0.0028 : 0)
    const totalPitch =
      dragPitch +
      (spin.isDragging ? 0 : spin.inertiaPitch) +
      (!reduced && !spin.isDragging ? pointerOffset.current.y * 0.0022 : 0)

    if (totalYaw !== 0) {
      qYaw.setFromAxisAngle(WORLD_UP, totalYaw)
      groupRef.current.quaternion.premultiply(qYaw)
    }
    if (totalPitch !== 0) {
      qPitch.setFromAxisAngle(WORLD_RIGHT, totalPitch)
      groupRef.current.quaternion.premultiply(qPitch)
    }

    if (reduced) {
      groupRef.current.position.y = 0
      return
    }

    const t = state.clock.elapsedTime
    const scrollProgress = Math.min(1, (typeof window !== 'undefined' ? window.scrollY : 0) / 700)
    groupRef.current.position.y = Math.sin(t * 1.25) * 0.08 - scrollProgress * 0.14
  })

  return (
    <>
      <sprite position={[0, 0, -1.1]} scale={[4.6, 4.6, 1]}>
        <spriteMaterial
          map={auraTexture}
          transparent
          opacity={theme === 'dark' ? 0.72 : 0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      <group ref={groupRef}>
        <primitive object={normalizedScene} />
      </group>
    </>
  )
}

export default function HeroD20Scene({ theme }: { theme: ThemeMode }) {
  const reduced = Boolean(useReducedMotion())
  const pointerOffset = useRef({ x: 0, y: 0 })
  const dragSpin = useRef<DragSpinState>({
    isDragging: false,
    lastX: 0,
    lastY: 0,
    movedDistance: 0,
    pendingYaw: 0,
    pendingPitch: 0,
    inertiaYaw: 0,
    inertiaPitch: 0,
  })

  const releaseDrag = (e?: PointerEvent<HTMLDivElement>) => {
    if (!dragSpin.current.isDragging) return
    const wasTap = dragSpin.current.movedDistance < 5
    dragSpin.current.isDragging = false
    if (e && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    // Gentle spin impulse on quick click/tap without moving far
    if (wasTap && !reduced) {
      dragSpin.current.inertiaYaw += 0.16
      dragSpin.current.inertiaPitch += 0.06
    }
  }

  return (
    <div
      role="img"
      aria-label="Interactive 3D Obsidian and Brass D20 die — drag or click to spin 360 degrees"
      className="h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
      onPointerDown={(e) => {
        dragSpin.current.isDragging = true
        dragSpin.current.lastX = e.clientX
        dragSpin.current.lastY = e.clientY
        dragSpin.current.movedDistance = 0
        dragSpin.current.pendingYaw = 0
        dragSpin.current.pendingPitch = 0
        dragSpin.current.inertiaYaw = 0
        dragSpin.current.inertiaPitch = 0
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        if (rect.width && rect.height && !reduced) {
          pointerOffset.current = {
            x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
            y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
          }
        }

        if (!dragSpin.current.isDragging) return
        const dx = e.clientX - dragSpin.current.lastX
        const dy = e.clientY - dragSpin.current.lastY
        dragSpin.current.lastX = e.clientX
        dragSpin.current.lastY = e.clientY
        dragSpin.current.movedDistance += Math.hypot(dx, dy)

        const stepYaw = dx * 0.012
        const stepPitch = dy * 0.012
        dragSpin.current.pendingYaw += stepYaw
        dragSpin.current.pendingPitch += stepPitch
        dragSpin.current.inertiaYaw = THREE.MathUtils.clamp(
          dragSpin.current.inertiaYaw * 0.35 + stepYaw * 0.85,
          -0.42,
          0.42,
        )
        dragSpin.current.inertiaPitch = THREE.MathUtils.clamp(
          dragSpin.current.inertiaPitch * 0.35 + stepPitch * 0.85,
          -0.42,
          0.42,
        )
      }}
      onPointerUp={(e) => releaseDrag(e)}
      onPointerCancel={(e) => releaseDrag(e)}
      onPointerLeave={() => {
        pointerOffset.current = { x: 0, y: 0 }
        if (!dragSpin.current.isDragging) return
        dragSpin.current.isDragging = false
      }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 4.3], fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={theme === 'dark' ? 0.55 : 0.8} color="#F2EAE0" />
        <directionalLight position={[3.2, 4.0, 3.8]} intensity={2.6} color="#FFF1D6" />
        <directionalLight position={[-3.5, 2.5, -2.6]} intensity={3.4} color="#D4A853" />
        <pointLight position={[0, -2.5, 2.2]} intensity={1.3} color="#D4A853" />
        <pointLight position={[2.2, -1.5, -1.5]} intensity={0.9} color="#68A88B" />

        <Environment resolution={128}>
          <Lightformer
            form="ring"
            intensity={2.6}
            color="#F7DFA8"
            position={[0, 3, 2]}
            rotation={[Math.PI / 3, 0, 0]}
            scale={[5, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#D4A853"
            position={[-4, 1, -3]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[6, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.0}
            color="#68A88B"
            position={[4, -2, 1]}
            rotation={[0, -Math.PI / 3, 0]}
            scale={[5, 3, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ObsidianD20Mesh
            pointerOffset={pointerOffset}
            dragSpin={dragSpin}
            reduced={reduced}
            theme={theme}
          />
        </Suspense>
        <GoldenParticles reduced={reduced} />
      </Canvas>
    </div>
  )
}
