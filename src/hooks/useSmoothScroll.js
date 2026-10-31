import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SECTIONS } from '../data/sections'
import { scrollState, useStore } from '../store'

gsap.registerPlugin(ScrollTrigger)

export const smooth = { lenis: null }

// Lenis smooth scrolling, synced with GSAP's ticker and ScrollTrigger.
// Scroll progress is mapped to a chapter index for the camera rig.
export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.4 })
    smooth.lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const last = SECTIONS.length - 1
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        scrollState.progress = self.progress * last
        const s = Math.round(scrollState.progress)
        const state = useStore.getState()
        if (s !== state.section) {
          state.setSection(s)
          if (state.hotspot) state.setHotspot(null)
        }
      },
    })

    // Pause smooth scrolling while exploring freely
    const unsub = useStore.subscribe((s, prev) => {
      if (s.mode === prev.mode) return
      if (s.mode === 'explore') lenis.stop()
      else lenis.start()
      document.documentElement.classList.toggle('is-exploring', s.mode === 'explore')
    })

    return () => {
      unsub()
      st.kill()
      gsap.ticker.remove(tick)
      lenis.destroy()
      smooth.lenis = null
    }
  }, [])
}

export function scrollToSection(index) {
  const el = document.getElementById(`section-${SECTIONS[index].id}`)
  if (!el) return
  if (smooth.lenis) smooth.lenis.scrollTo(el, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'smooth' })
}
