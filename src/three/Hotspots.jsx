import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { HOTSPOTS } from '../data/sections'
import { sceneRefs, useStore } from '../store'
import { M } from './materials'

// Pulsing points of interest. Visibility (chapter, distance and occlusion)
// is toggled with classes so the hotspots never cause React re-renders.
export default function Hotspots() {
  const setHotspot = useStore((s) => s.setHotspot)
  const active = useStore((s) => s.hotspot)
  const els = useRef({})
  const { camera } = useThree()
  const t = useMemo(() => ({ ray: new THREE.Raycaster(), p: new THREE.Vector3(), dir: new THREE.Vector3(), frame: 0, occluded: {} }), [])

  useFrame(() => {
    const { mode, section } = useStore.getState()
    t.frame++
    const checkOcclusion = t.frame % 8 === 0 && sceneRefs.colliders
    for (const h of HOTSPOTS) {
      const el = els.current[h.id]
      if (!el) continue
      t.p.set(...h.position)
      const dist = camera.position.distanceTo(t.p)
      if (checkOcclusion) {
        t.dir.subVectors(t.p, camera.position).normalize()
        t.ray.set(camera.position, t.dir)
        t.ray.far = dist - 0.3
        const hit = t.ray.intersectObject(sceneRefs.colliders, true).find((i) => i.object.visible && i.object.material !== M.glass)
        t.occluded[h.id] = !!hit
      }
      const inChapter = mode === 'explore' ? dist < 16 : h.section === section
      const show = inChapter && !t.occluded[h.id]
      if (el.dataset.show !== String(show)) {
        el.dataset.show = String(show)
        el.classList.toggle('is-visible', show)
      }
    }
  })

  return HOTSPOTS.map((h) => (
    <Html key={h.id} position={h.position} center zIndexRange={[20, 0]}>
      <div className="hotspot-wrap" ref={(el) => (els.current[h.id] = el)}>
        <button
          className={`hotspot${active === h.id ? ' is-active' : ''}`}
          aria-label={h.title}
          onClick={(e) => {
            e.stopPropagation()
            setHotspot(active === h.id ? null : h.id)
          }}
        >
          <span className="hotspot__ring" />
          <span className="hotspot__dot" />
          <span className="hotspot__label">{h.title}</span>
        </button>
      </div>
    </Html>
  ))
}
