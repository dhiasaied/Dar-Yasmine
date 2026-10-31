import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { M } from '../materials'
import { worldUV, wallGeometry, frameGeometry, openingShape, traceOpening, openingTop } from '../geometry'

const key = (a) => a.map((n) => n.toFixed(3)).join(',')

// Axis-aligned box defined by two corners — the workhorse of the architecture.
export function Block({ from, to, material = M.plaster, cast = true, receive = true, uv = 2, ...props }) {
  const size = [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
  const center = [(to[0] + from[0]) / 2, (to[1] + from[1]) / 2, (to[2] + from[2]) / 2]
  const geo = useMemo(() => worldUV(new THREE.BoxGeometry(...size), uv), [key(size), uv]) // eslint-disable-line
  return <mesh geometry={geo} position={center} material={material} castShadow={cast} receiveShadow={receive} {...props} />
}

export function Parapet({ x0, x1, z0, z1, y, h = 0.6, t = 0.22, sides = 'nesw', material = M.plaster }) {
  return (
    <group>
      {sides.includes('n') && <Block from={[x0, y, z0]} to={[x1, y + h, z0 + t]} material={material} />}
      {sides.includes('s') && <Block from={[x0, y, z1 - t]} to={[x1, y + h, z1]} material={material} />}
      {sides.includes('w') && <Block from={[x0, y, z0]} to={[x0 + t, y + h, z1]} material={material} />}
      {sides.includes('e') && <Block from={[x1 - t, y, z0]} to={[x1, y + h, z1]} material={material} />}
      {/* coping */}
      {sides.includes('n') && <Block from={[x0 - 0.04, y + h, z0 - 0.04]} to={[x1 + 0.04, y + h + 0.06, z0 + t + 0.04]} material={M.plasterShade} cast={false} />}
      {sides.includes('s') && <Block from={[x0 - 0.04, y + h, z1 - t - 0.04]} to={[x1 + 0.04, y + h + 0.06, z1 + 0.04]} material={M.plasterShade} cast={false} />}
      {sides.includes('w') && <Block from={[x0 - 0.04, y + h, z0 - 0.04]} to={[x0 + t + 0.04, y + h + 0.06, z1 + 0.04]} material={M.plasterShade} cast={false} />}
      {sides.includes('e') && <Block from={[x1 - t - 0.04, y + h, z0 - 0.04]} to={[x1 + 0.04, y + h + 0.06, z1 + 0.04]} material={M.plasterShade} cast={false} />}
    </group>
  )
}

// A plastered wall with arched / rectangular openings and their fillings.
// `out` = +1 when the exterior faces local +z.
export function Wall({ w, h, d = 0.35, position, ry = 0, openings = [], out = 1, material = M.plaster }) {
  const geo = useMemo(() => wallGeometry(w, h, d, openings), [w, h, d, JSON.stringify(openings)]) // eslint-disable-line
  return (
    <group position={position} rotation-y={ry}>
      <mesh geometry={geo} material={material} castShadow receiveShadow />
      {openings.map((o, i) => <OpeningFill key={i} o={o} d={d} out={out} />)}
    </group>
  )
}

function insetRing(o, inset, depth) {
  const s = openingShape(o)
  const p = new THREE.Path()
  const inner = { ...o, x: o.x, y0: (o.y0 ?? 0) + inset, w: o.w - inset * 2, h: o.h - inset * 2 }
  p.moveTo(inner.x - inner.w / 2, inner.y0)
  traceOpening(p, inner)
  s.holes.push(p)
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 18 })
  g.translate(0, 0, -depth / 2)
  return g
}

export function OpeningFill({ o, d, out = 1 }) {
  const fill = o.fill
  const glass = useMemo(() => (fill && fill !== 'door' ? new THREE.ShapeGeometry(openingShape(o), 18) : null), [o, fill])
  const frame = useMemo(() => (fill && fill !== 'door' ? insetRing(o, 0.06, 0.08) : null), [o, fill])
  const surround = useMemo(() => (o.surround ? frameGeometry(o, 0.16, 0.08, (o.y0 ?? 0) > 0) : null), [o])
  const zOut = out * (d / 2 + 0.03)
  return (
    <group>
      {glass && <mesh geometry={glass} material={fill === 'dark' ? M.windowDark : M.glass} position-z={fill === 'dark' ? out * 0.02 : 0} />}
      {frame && <mesh geometry={frame} material={o.frame === 'dark' ? M.iron : M.accent} castShadow />}
      {surround && <mesh geometry={surround} material={o.surround === 'tile' ? M.tile : M.stoneWarm} position-z={zOut - out * 0.02} castShadow receiveShadow />}
      {(fill === 'grille' || o.grille) && <Grille o={o} z={out * 0.06} />}
      {o.shutters && <Shutters o={o} z={zOut} out={out} />}
      {fill === 'door' && <Door o={o} out={out} />}
      {o.sill && (
        <Block from={[o.x - o.w / 2 - 0.12, (o.y0 ?? 0) - 0.07, -d / 2 - 0.02]} to={[o.x + o.w / 2 + 0.12, (o.y0 ?? 0), d / 2 + 0.1]} material={M.stoneWarm} />
      )}
    </group>
  )
}

function Grille({ o, z }) {
  const geo = useMemo(() => {
    const parts = []
    const y0 = o.y0 ?? 0
    const n = Math.max(3, Math.round(o.w / 0.17))
    for (let i = 1; i < n; i++) {
      const dx = -o.w / 2 + (i * o.w) / n
      const top = openingTop(o, dx) - 0.02
      const g = new THREE.CylinderGeometry(0.014, 0.014, top - y0, 6)
      g.translate(o.x + dx, y0 + (top - y0) / 2, 0)
      parts.push(g)
    }
    for (const t of [0.22, 0.6]) {
      const y = y0 + o.h * t
      const g = new THREE.BoxGeometry(o.w, 0.03, 0.03)
      g.translate(o.x, y, 0)
      parts.push(g)
    }
    // small rings between bars, a typical Tunisian grille motif
    for (let i = 0; i < n; i++) {
      const dx = -o.w / 2 + ((i + 0.5) * o.w) / n
      const g = new THREE.TorusGeometry(o.w / n / 2 - 0.01, 0.01, 4, 12)
      g.translate(o.x + dx, y0 + o.h * 0.41, 0)
      parts.push(g)
    }
    return mergeGeometries(parts.map((p) => p.toNonIndexed()))
  }, [o])
  return <mesh geometry={geo} material={M.accent} position-z={z} castShadow />
}

function Shutters({ o, z, out }) {
  const y0 = o.y0 ?? 0
  const lw = o.w / 2
  const geo = useMemo(() => new THREE.BoxGeometry(lw, o.h, 0.04), [lw, o.h])
  const a = 2.72
  return (
    <group position={[0, y0, z]}>
      <group position-x={o.x - o.w / 2} rotation-y={-out * a}>
        <mesh geometry={geo} material={M.accentLouver} position={[lw / 2, o.h / 2, 0]} castShadow />
      </group>
      <group position-x={o.x + o.w / 2} rotation-y={out * a}>
        <mesh geometry={geo} material={M.accentLouver} position={[-lw / 2, o.h / 2, 0]} castShadow />
      </group>
    </group>
  )
}

function Door({ o, out }) {
  const slab = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(openingShape(o), { depth: 0.09, bevelEnabled: false, curveSegments: 20 })
    g.translate(0, 0, -0.045)
    return g
  }, [o])
  const studs = useRef()
  const points = useMemo(() => {
    const pts = []
    const y0 = o.y0 ?? 0
    const inner = { ...o, y0: y0 + 0.12, w: o.w - 0.24, h: o.h - 0.24 }
    const s = openingShape(inner)
    const outline = s.getSpacedPoints(64)
    for (const p of outline) if (p.y > y0 + 0.15) pts.push([p.x, p.y])
    const cy = y0 + o.h * 0.62
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      pts.push([o.x + Math.cos(a) * 0.2, cy + Math.sin(a) * 0.2])
    }
    for (let y = y0 + 0.35; y < cy - 0.25; y += 0.11) {
      pts.push([o.x - 0.2, y], [o.x + 0.2, y])
    }
    for (let x = -0.3; x <= 0.31; x += 0.1) pts.push([o.x + x, y0 + 0.3])
    return pts
  }, [o])
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    points.forEach(([x, y], i) => {
      m.makeTranslation(x, y, out * 0.05)
      studs.current.setMatrixAt(i, m)
    })
    studs.current.instanceMatrix.needsUpdate = true
  }, [points, out])
  return (
    <group>
      <mesh geometry={slab} material={M.accent} castShadow receiveShadow />
      <mesh position={[o.x, (o.y0 ?? 0) + o.h / 2 - 0.1, out * 0.047]} material={M.iron}>
        <boxGeometry args={[0.02, o.h - 0.25, 0.01]} />
      </mesh>
      <instancedMesh ref={studs} args={[undefined, undefined, points.length]} material={M.black}>
        <sphereGeometry args={[0.022, 8, 6]} />
      </instancedMesh>
      <mesh position={[o.x + 0.18, (o.y0 ?? 0) + 1.15, out * 0.075]} material={M.brass}>
        <torusGeometry args={[0.06, 0.012, 8, 20]} />
      </mesh>
    </group>
  )
}

// Window applied onto the face of a solid volume.
export function FacadeWindow({ position, ry = 0, w = 1.1, h = 1.6, type = 'rect', shutters = true, grille = false, sill = true }) {
  const o = useMemo(() => ({ x: 0, y0: 0.0001, w, h, type, fill: 'dark', shutters: shutters && type === 'rect', grille, sill, surround: type !== 'rect' }), [w, h, type, shutters, grille, sill])
  return (
    <group position={position} rotation-y={ry}>
      <OpeningFill o={o} d={0.04} out={1} />
    </group>
  )
}

export function Dome({ position, r = 1.6, drum = 0.7 }) {
  return (
    <group position={position}>
      <mesh position-y={drum / 2} material={M.plaster} castShadow receiveShadow>
        <cylinderGeometry args={[r, r, drum, 40]} />
      </mesh>
      <mesh position-y={drum} material={M.plaster} castShadow receiveShadow>
        <sphereGeometry args={[r, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position-y={drum + r + 0.15} material={M.brass}>
        <sphereGeometry args={[0.1, 16, 12]} />
      </mesh>
      <mesh position-y={drum + r + 0.05} material={M.brass}>
        <cylinderGeometry args={[0.02, 0.05, 0.25, 8]} />
      </mesh>
    </group>
  )
}

const vaseProfiles = {
  amphora: [[0, 0], [0.12, 0], [0.17, 0.1], [0.2, 0.25], [0.17, 0.42], [0.08, 0.52], [0.07, 0.6], [0.1, 0.64]],
  bowl: [[0, 0], [0.08, 0], [0.16, 0.06], [0.22, 0.16], [0.24, 0.2]],
  jar: [[0, 0], [0.1, 0], [0.16, 0.08], [0.18, 0.2], [0.12, 0.3], [0.08, 0.32], [0.09, 0.36]],
  pot: [[0, 0], [0.32, 0], [0.42, 0.55], [0.46, 0.62], [0.44, 0.66]],
}
const vaseGeos = {}
export function Vase({ kind = 'amphora', scale = 1, material = M.ceramic, ...props }) {
  if (!vaseGeos[kind]) vaseGeos[kind] = new THREE.LatheGeometry(vaseProfiles[kind].map(([x, y]) => new THREE.Vector2(x, y)), 20)
  return <mesh geometry={vaseGeos[kind]} material={material} scale={scale} castShadow receiveShadow {...props} />
}
