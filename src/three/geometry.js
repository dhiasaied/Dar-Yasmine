import * as THREE from 'three'

// Planar UVs in metres so one shared texture tiles consistently on every
// box, wall and slab regardless of its size.
export function worldUV(geo, scale = 2) {
  const pos = geo.attributes.position
  const nor = geo.attributes.normal
  const uv = new Float32Array(pos.count * 2)
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(nor.getX(i)), ny = Math.abs(nor.getY(i)), nz = Math.abs(nor.getZ(i))
    let u, v
    if (ny >= nx && ny >= nz) { u = pos.getX(i); v = pos.getZ(i) }
    else if (nx >= nz) { u = pos.getZ(i); v = pos.getY(i) }
    else { u = pos.getX(i); v = pos.getY(i) }
    uv[i * 2] = u / scale
    uv[i * 2 + 1] = v / scale
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  return geo
}

// Traces an opening outline starting at its bottom-left corner, up the left
// side, over the top and down to the bottom-right corner.
// type: 'rect' | 'round' | 'horseshoe'
export function traceOpening(path, { x, y0 = 0, w, h, type = 'round' }) {
  const l = x - w / 2, r = x + w / 2
  if (type === 'rect') {
    path.lineTo(l, y0 + h)
    path.lineTo(r, y0 + h)
    path.lineTo(r, y0)
    return path
  }
  if (type === 'round') {
    const rad = w / 2, c = y0 + h - rad
    path.lineTo(l, c)
    path.absarc(x, c, rad, Math.PI, 0, true)
    path.lineTo(r, y0)
    return path
  }
  const a = 0.4
  const R = w / 2 / Math.cos(a)
  const c = y0 + h - R
  const ys = c - R * Math.sin(a)
  path.lineTo(l, ys)
  path.absarc(x, c, R, Math.PI + a, -a, true)
  path.lineTo(r, y0)
  return path
}

export function openingShape(o) {
  const s = new THREE.Shape()
  s.moveTo(o.x - o.w / 2, o.y0 ?? 0)
  traceOpening(s, o)
  return s
}

// A wall slab, centred on x, base at y = 0, centred in thickness.
// Openings touching the floor become notches; the rest become holes.
export function wallGeometry(width, height, depth, openings = []) {
  const hw = width / 2
  const shape = new THREE.Shape()
  shape.moveTo(-hw, 0)
  const doors = openings.filter((o) => !(o.y0 > 0)).sort((a, b) => a.x - b.x)
  for (const o of doors) {
    shape.lineTo(o.x - o.w / 2, 0)
    traceOpening(shape, { ...o, y0: 0 })
  }
  shape.lineTo(hw, 0)
  shape.lineTo(hw, height)
  shape.lineTo(-hw, height)
  for (const o of openings.filter((o) => o.y0 > 0)) {
    const p = new THREE.Path()
    p.moveTo(o.x - o.w / 2, o.y0)
    traceOpening(p, o)
    shape.holes.push(p)
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 18 })
  geo.translate(0, 0, -depth / 2)
  return worldUV(geo, 2)
}

// A ring that frames an opening: outer outline minus the opening itself.
export function frameGeometry(o, border = 0.12, depth = 0.1, bottom = false) {
  const outer = { ...o, w: o.w + border * 2, h: o.h + border, y0: (o.y0 ?? 0) - (bottom ? border : 0) }
  const s = openingShape(outer)
  const hole = new THREE.Path()
  hole.moveTo(o.x - o.w / 2, o.y0 ?? 0)
  traceOpening(hole, o)
  if (bottom) s.holes.push(hole)
  else {
    // Open at the bottom: build as outline minus inner, joined along the base
    const f = new THREE.Shape()
    f.moveTo(outer.x - outer.w / 2, outer.y0)
    traceOpening(f, outer)
    f.lineTo(o.x + o.w / 2, o.y0 ?? 0)
    // walk the inner opening backwards
    const pts = openingShape(o).getPoints(18).reverse()
    for (const p of pts) f.lineTo(p.x, p.y)
    const geo = new THREE.ExtrudeGeometry(f, { depth, bevelEnabled: false, curveSegments: 18 })
    geo.translate(0, 0, -depth / 2)
    return worldUV(geo, 2)
  }
  const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 18 })
  geo.translate(0, 0, -depth / 2)
  return worldUV(geo, 2)
}

// Height of the opening's top edge at horizontal offset dx from its centre.
export function openingTop(o, dx) {
  const y0 = o.y0 ?? 0
  if (o.type === 'rect') return y0 + o.h
  if (o.type === 'round') {
    const rad = o.w / 2
    return y0 + o.h - rad + Math.sqrt(Math.max(0, rad * rad - dx * dx))
  }
  const a = 0.4, R = o.w / 2 / Math.cos(a), c = y0 + o.h - R
  return c + Math.sqrt(Math.max(0, R * R - dx * dx))
}
