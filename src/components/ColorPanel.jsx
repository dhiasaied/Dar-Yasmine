import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useStore } from '../store'
import { PresetGrid, ColorRow } from './PalettePicker'
import { Close } from './Icons'

export default function ColorPanel() {
  const open = useStore((s) => s.panelOpen)
  const setOpen = useStore((s) => s.setPanelOpen)
  const ref = useRef()

  useEffect(() => {
    const el = ref.current
    if (open) {
      gsap.to(el, { x: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out' })
      gsap.fromTo(el.querySelectorAll('.stagger > *'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.6, ease: 'power3.out', delay: 0.1 })
    } else {
      gsap.to(el, { x: '105%', autoAlpha: 0, duration: 0.5, ease: 'power3.in' })
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  return (
    <aside ref={ref} className="studio" aria-label="Colour studio" aria-hidden={!open} style={{ transform: 'translateX(105%)', visibility: 'hidden' }}>
      <div className="studio__head">
        <div>
          <p className="eyebrow">Colour studio</p>
          <h2 className="studio__title">Paint the house</h2>
        </div>
        <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close colour studio"><Close /></button>
      </div>
      <div className="studio__body stagger">
        <p className="muted">Palettes recolour the villa and this website together.</p>
        <PresetGrid />
        <p className="eyebrow studio__sub">Fine-tune</p>
        {['accent', 'fabric', 'plaster', 'tile'].map((k) => <ColorRow key={k} k={k} />)}
      </div>
    </aside>
  )
}
