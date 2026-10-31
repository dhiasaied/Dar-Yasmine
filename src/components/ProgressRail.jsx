import { useStore } from '../store'
import { SECTIONS } from '../data/sections'
import { scrollToSection } from '../hooks/useSmoothScroll'

export default function ProgressRail() {
  const section = useStore((s) => s.section)
  const mode = useStore((s) => s.mode)
  if (mode !== 'tour') return null
  return (
    <>
      <nav className="rail" aria-label="Tour progress">
        {SECTIONS.map((s, i) => (
          <button key={s.id} className={`rail__dot${section === i ? ' is-active' : ''}`} onClick={() => scrollToSection(i)} aria-label={s.nav}>
            <span className="rail__label">{s.nav}</span>
          </button>
        ))}
      </nav>
      <div className="counter" aria-hidden="true">
        <span>{String(section + 1).padStart(2, '0')}</span>
        <i><b style={{ transform: `scaleX(${(section + 1) / SECTIONS.length})` }} /></i>
        <span>{String(SECTIONS.length).padStart(2, '0')}</span>
      </div>
    </>
  )
}
