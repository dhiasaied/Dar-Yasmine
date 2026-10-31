import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useStore } from '../store'
import { HOTSPOTS } from '../data/sections'
import { ColorRow } from './PalettePicker'
import { Close } from './Icons'

export default function HotspotCard() {
  const id = useStore((s) => s.hotspot)
  const setHotspot = useStore((s) => s.setHotspot)
  const [shown, setShown] = useState(null)
  const ref = useRef()

  useEffect(() => {
    if (id) {
      setShown(HOTSPOTS.find((h) => h.id === id))
      gsap.fromTo(ref.current, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out' })
    } else {
      gsap.to(ref.current, { y: 20, autoAlpha: 0, duration: 0.3, ease: 'power2.in' })
    }
  }, [id])

  return (
    <div ref={ref} className="poi-card" role="dialog" aria-live="polite" style={{ visibility: 'hidden' }}>
      {shown && (
        <>
          <button className="icon-btn poi-card__close" onClick={() => setHotspot(null)} aria-label="Close"><Close /></button>
          <p className="eyebrow">Point of interest</p>
          <h3>{shown.title}</h3>
          <p className="muted">{shown.text}</p>
          {shown.recolor && <ColorRow k={shown.recolor} />}
        </>
      )}
    </div>
  )
}
