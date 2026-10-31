import { useStore } from '../store'
import { SECTIONS } from '../data/sections'
import { scrollToSection } from '../hooks/useSmoothScroll'
import { Logo, Sun, Sunset, Moon, Palette, Cube, Close } from './Icons'

const TIMES = [
  ['day', 'Day', Sun],
  ['golden', 'Golden hour', Sunset],
  ['night', 'Night', Moon],
]

export default function Header() {
  const section = useStore((s) => s.section)
  const time = useStore((s) => s.time)
  const setTime = useStore((s) => s.setTime)
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const setPanelOpen = useStore((s) => s.setPanelOpen)
  const panelOpen = useStore((s) => s.panelOpen)

  const goTo = (i) => {
    setMode('tour')
    scrollToSection(i)
  }

  return (
    <header className="header">
      <button className="brand" onClick={() => goTo(0)} aria-label="Dar Yasmine — back to top">
        <Logo />
        <span className="brand__name">Dar Yasmine</span>
      </button>

      <nav className="nav" aria-label="Chapters">
        {SECTIONS.slice(1).map((s, i) => (
          <button key={s.id} className={`nav__link${section === i + 1 && mode === 'tour' ? ' is-active' : ''}`} onClick={() => goTo(i + 1)}>
            {s.nav}
          </button>
        ))}
      </nav>

      <div className="header__tools">
        <div className="segmented" role="radiogroup" aria-label="Time of day">
          {TIMES.map(([id, label, Icon]) => (
            <button key={id} role="radio" aria-checked={time === id} aria-label={label} title={label} className={`segmented__btn${time === id ? ' is-active' : ''}`} onClick={() => setTime(id)}>
              <Icon />
            </button>
          ))}
        </div>
        <button className={`icon-btn${panelOpen ? ' is-active' : ''}`} onClick={() => setPanelOpen(!panelOpen)} aria-label="Colour studio" title="Colour studio">
          <Palette />
        </button>
        <button className="btn btn--primary btn--explore" onClick={() => setMode(mode === 'tour' ? 'explore' : 'tour')}>
          {mode === 'tour' ? <Cube /> : <Close />}
          <span>{mode === 'tour' ? 'Explore 3D' : 'Exit'}</span>
        </button>
      </div>
    </header>
  )
}
