import { useEffect, useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { useStore } from './store'
import { SECTIONS } from './data/sections'
import { applyColors } from './three/materials'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Experience from './three/Experience'
import Header from './components/Header'
import Section from './components/Section'
import ProgressRail from './components/ProgressRail'
import HotspotCard from './components/HotspotCard'
import ColorPanel from './components/ColorPanel'
import ExploreBar from './components/ExploreBar'

const lighten = (hex, k) => '#' + new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), k).getHexString()

export default function App() {
  const colors = useStore((s) => s.colors)
  const ui = useStore((s) => s.ui)
  const first = useRef(true)

  useSmoothScroll()

  // 3D materials follow the palette (instant on first paint, tweened after)
  useLayoutEffect(() => {
    applyColors(colors, first.current)
  }, [colors])

  // …and so does the interface
  useEffect(() => {
    const root = document.documentElement
    const vars = {
      '--accent': colors.accent,
      '--accent-light': lighten(colors.accent, 0.5),
      '--tile': colors.tile,
      '--bg': ui.bg,
      '--surface': ui.surface,
      '--ink': ui.ink,
    }
    if (first.current) {
      Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
      first.current = false
    } else {
      gsap.to(root, { ...vars, duration: 0.9, ease: 'power2.out' })
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ui.bg)
  }, [colors, ui])

  return (
    <>
      <div className="canvas-wrap">
        <Experience />
      </div>
      <div className="shade" />
      <Header />
      <main className="content">
        {SECTIONS.map((s, i) => <Section key={s.id} s={s} index={i} />)}
      </main>
      <ProgressRail />
      <HotspotCard />
      <ColorPanel />
      <ExploreBar />
    </>
  )
}
