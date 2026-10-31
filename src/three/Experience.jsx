import { useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { useStore } from '../store'
import { animateWater } from './materials'
import Lighting from './Lighting'
import Villa from './Villa'
import CameraRig from './CameraRig'
import Hotspots from './Hotspots'
import ExploreControls from './ExploreControls'

const mobile = typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 760)

function Water() {
  useFrame((_, dt) => animateWater(Math.min(dt, 0.05)))
  return null
}

export default function Experience() {
  const mode = useStore((s) => s.mode)
  const [dpr, setDpr] = useState(mobile ? 1.25 : 1.75)
  return (
    <Canvas
      shadows
      dpr={dpr}
      camera={{ fov: 40, near: 0.1, far: 2200, position: [38, 16.5, 53] }}
      gl={{ antialias: true, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.shadowMap.autoUpdate = false
        gl.shadowMap.needsUpdate = true
      }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(mobile ? 1.5 : 2, d + 0.25))}
        flipflops={3}
      />
      <Lighting mobile={mobile} />
      <Villa />
      <Hotspots />
      <CameraRig />
      {mode === 'explore' && <ExploreControls />}
      <Water />
    </Canvas>
  )
}
