import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from '../store'
import { scrollToSection } from '../hooks/useSmoothScroll'
import { PresetGrid, ColorRow } from './PalettePicker'
import { Arrow, Cube } from './Icons'

gsap.registerPlugin(ScrollTrigger)

export default function Section({ s, index }) {
  const ref = useRef()
  const hero = index === 0

  useEffect(() => {
    const el = ref.current
    const items = el.querySelectorAll('.reveal')
    const show = () => gsap.to(items, { opacity: 1, y: 0, stagger: 0.07, duration: 1.1, ease: 'power3.out', overwrite: true, delay: 0.1 })
    const hide = () => gsap.to(items, { opacity: 0, y: -24, duration: 0.45, ease: 'power2.in', overwrite: true })
    const ctx = gsap.context(() => {
      if (hero) {
        // Entrance choreography — runs on the first frame, no preloader.
        const tl = gsap.timeline({ delay: 0.15 })
        tl.from(el.querySelectorAll('.hero__letter'), { yPercent: 110, opacity: 0, duration: 1.4, stagger: 0.045, ease: 'expo.out' })
          .from(items, { opacity: 0, y: 30, stagger: 0.08, duration: 1, ease: 'power3.out' }, 0.5)
      } else {
        gsap.set(items, { opacity: 0, y: 40 })
      }
      ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 40%',
        onToggle: (self) => (self.isActive ? show() : hide()),
      })
    }, el)
    return () => ctx.revert()
  }, [hero])

  return (
    <section id={`section-${s.id}`} ref={ref} className={`chapter chapter--${s.id}`}>
      <div className={`panel${hero ? ' panel--hero' : ''}`}>
        <p className="eyebrow reveal">{s.eyebrow}</p>
        {hero ? (
          <h1 className="hero__title" aria-label={s.title}>
            {s.title.split(' ').map((word, w) => (
              <span key={w} className="hero__word" aria-hidden="true">
                {word.split('').map((c, i) => <span key={i} className="hero__letter">{c}</span>)}
              </span>
            ))}
          </h1>
        ) : (
          <h2 className="panel__title reveal">{s.title}</h2>
        )}
        <p className="panel__body reveal">{s.body}</p>

        {s.stats && (
          <dl className="stats reveal">
            {s.stats.map(([v, l]) => (
              <div key={l}><dt>{v}</dt><dd>{l}</dd></div>
            ))}
          </dl>
        )}
        {hero && <HeroActions />}
        {s.customizer && <Customizer />}
        {s.contact && <Contact />}
      </div>
      {hero && <ScrollCue />}
    </section>
  )
}

function HeroActions() {
  const setMode = useStore((st) => st.setMode)
  return (
    <div className="actions reveal">
      <button className="btn btn--primary" onClick={() => scrollToSection(1)}>
        Begin the tour <Arrow />
      </button>
      <button className="btn btn--ghost" onClick={() => setMode('explore')}>
        <Cube /> Walk through it
      </button>
    </div>
  )
}

function ScrollCue() {
  return (
    <div className="scroll-cue" aria-hidden="true">
      <span>Scroll</span>
      <i />
    </div>
  )
}

function Customizer() {
  const setPanelOpen = useStore((st) => st.setPanelOpen)
  return (
    <div className="customizer reveal">
      <PresetGrid compact />
      <ColorRow k="fabric" />
      <button className="btn btn--ghost btn--small" onClick={() => setPanelOpen(true)}>Open the full colour studio <Arrow /></button>
    </div>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  if (sent) {
    return (
      <div className="contact reveal">
        <p className="contact__thanks">Shukran — thank you. An advisor will contact you within one business day to arrange your private viewing.</p>
      </div>
    )
  }
  return (
    <form className="contact reveal" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className="contact__grid">
        <label><span>Name</span><input required name="name" autoComplete="name" placeholder="Your name" /></label>
        <label><span>Email</span><input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
      </div>
      <label><span>Preferred date</span><input type="date" name="date" /></label>
      <button className="btn btn--primary" type="submit">Request a viewing <Arrow /></button>
      <p className="fine">Ref. DY-2026 · Sidi Bou Saïd, Tunis · Price on request</p>
    </form>
  )
}
