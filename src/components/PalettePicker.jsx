import { useStore } from '../store'
import { PALETTES, SWATCHES, COLOR_LABELS } from '../data/palettes'

export function PresetGrid({ compact = false }) {
  const paletteId = useStore((s) => s.paletteId)
  const applyPalette = useStore((s) => s.applyPalette)
  return (
    <div className={`presets${compact ? ' presets--compact' : ''}`}>
      {PALETTES.map((p) => (
        <button key={p.id} className={`preset${paletteId === p.id ? ' is-active' : ''}`} onClick={() => applyPalette(p.id)} aria-pressed={paletteId === p.id}>
          <span className="preset__dots">
            {Object.values(p.colors).map((c, i) => <i key={i} style={{ background: c }} />)}
          </span>
          <span className="preset__text">
            <strong>{p.name}</strong>
            {!compact && <small>{p.note}</small>}
          </span>
        </button>
      ))}
    </div>
  )
}

export function ColorRow({ k }) {
  const value = useStore((s) => s.colors[k])
  const setColor = useStore((s) => s.setColor)
  return (
    <div className="color-row">
      <div className="color-row__head">
        <span>{COLOR_LABELS[k]}</span>
        <label className="color-row__custom" style={{ background: value }} title="Custom colour">
          <input type="color" value={value} onChange={(e) => setColor(k, e.target.value)} aria-label={`Custom ${COLOR_LABELS[k]} colour`} />
        </label>
      </div>
      <div className="swatches">
        {SWATCHES[k].map((c) => (
          <button key={c} className={`swatch${value.toLowerCase() === c ? ' is-active' : ''}`} style={{ background: c }} onClick={() => setColor(k, c)} aria-label={`${COLOR_LABELS[k]} ${c}`} />
        ))}
      </div>
    </div>
  )
}
