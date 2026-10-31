import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useStore } from '../store'
import { VIEWPOINTS } from '../data/sections'
import { teleport } from '../three/ExploreControls'
import { Orbit, Walk, Pointer } from './Icons'

const MODES = [
  ['orbit', 'Orbit', Orbit],
  ['walk', 'Walk', Walk],
  ['point', 'Point & walk', Pointer],
]
const HINTS = {
  orbit: 'Drag to orbit · scroll or pinch to zoom',
  walk: 'Click to look around · WASD to walk · Shift to run · ESC to stop',
  point: 'Click the floor to walk there · drag to look around',
}

export default function ExploreBar() {
  const mode = useStore((s) => s.mode)
  const nav = useStore((s) => s.nav)
  const setNav = useStore((s) => s.setNav)
  const isTouch = useStore((s) => s.isTouch)
  const ref = useRef()

  useEffect(() => {
    if (mode === 'explore') gsap.fromTo(ref.current, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', delay: 0.2 })
    else gsap.to(ref.current, { y: 40, autoAlpha: 0, duration: 0.35 })
  }, [mode])

  const go = (v) => {
    teleport.pending = v
    if (nav === 'orbit') setNav('point')
  }

  return (
    <div ref={ref} className="explore" style={{ visibility: 'hidden' }} aria-hidden={mode !== 'explore'}>
      <div className="segmented segmented--labels" role="radiogroup" aria-label="Navigation mode">
        {MODES.filter(([id]) => !(isTouch && id === 'walk')).map(([id, label, Icon]) => (
          <button key={id} role="radio" aria-checked={nav === id} className={`segmented__btn${nav === id ? ' is-active' : ''}`} onClick={() => setNav(id)}>
            <Icon /> <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="explore__spots">
        <span className="explore__go">Go to</span>
        {VIEWPOINTS.map((v) => (
          <button key={v.id} className="chip" onClick={() => go(v)}>{v.label}</button>
        ))}
      </div>
      <p className="explore__hint">{isTouch && nav === 'point' ? 'Tap the floor to walk there · drag to look around' : HINTS[nav]}</p>
    </div>
  )
}
