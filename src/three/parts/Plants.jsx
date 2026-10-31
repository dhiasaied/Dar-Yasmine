import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { M } from '../materials'
import { rng } from '../textures'

// Low-poly, flat-shaded vegetation built from a few shared geometries.

function jitteredIco(seed, amount = 0.18) {
  const g = new THREE.IcosahedronGeometry(1, 1)
  const r = rng(seed)
  const p = g.attributes.position
  const v = new THREE.Vector3()
  const map = new Map()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const k = v.toArray().map((n) => n.toFixed(3)).join()
    if (!map.has(k)) map.set(k, 1 + (r() - 0.5) * amount * 2)
    v.multiplyScalar(map.get(k))
    p.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

const G = {
  blobs: [jitteredIco(1), jitteredIco(2), jitteredIco(3)],
  small: new THREE.IcosahedronGeometry(1, 0),
  trunk: (() => {
    const g = new THREE.CylinderGeometry(0.13, 0.26, 2.2, 7, 4)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i)
      p.setX(i, p.getX(i) + Math.sin(y * 2.2) * 0.12)
      p.setZ(i, p.getZ(i) + Math.cos(y * 1.7) * 0.08)
    }
    g.translate(0, 1.1, 0)
    g.computeVertexNormals()
    return g
  })(),
  branch: new THREE.CylinderGeometry(0.05, 0.09, 1.4, 5).translate(0, 0.7, 0),
  cypress: new THREE.LatheGeometry(
    [[0, 0], [0.35, 0.2], [0.55, 1.2], [0.58, 2.6], [0.45, 4], [0.22, 5.2], [0, 5.8]].map(([x, y]) => new THREE.Vector2(x, y)),
    9,
  ),
  frond: (() => {
    const g = new THREE.PlaneGeometry(3, 0.9, 10, 1)
    g.translate(1.5, 0, 0)
    g.rotateX(-Math.PI / 2)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      p.setY(i, 0.5 * x - 0.22 * x * x)
    }
    g.computeVertexNormals()
    return g
  })(),
  leaf: (() => {
    const g = new THREE.ConeGeometry(0.06, 0.9, 4)
    g.translate(0, 0.45, 0)
    return g
  })(),
}

export function OliveTree({ position, scale = 1, seed = 1, rotation = 0 }) {
  const crowns = useMemo(() => {
    const r = rng(seed * 13)
    return Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 4 + r()
      const rad = i < 2 ? r() * 0.3 : 0.6 + r() * 0.9
      return {
        p: [Math.cos(a) * rad, 2.4 + r() * 1.1 - rad * 0.2, Math.sin(a) * rad],
        s: 0.42 + r() * 0.3,
        g: G.blobs[i % 3],
        m: r() > 0.45 ? M.olive : M.oliveDark,
      }
    })
  }, [seed])
  return (
    <group position={position} scale={scale} rotation-y={rotation}>
      <mesh geometry={G.trunk} material={M.bark} castShadow />
      <mesh geometry={G.branch} material={M.bark} position={[0, 1.8, 0]} rotation={[0.5, 0, 0.6]} castShadow />
      <mesh geometry={G.branch} material={M.bark} position={[0, 1.8, 0]} rotation={[-0.4, 0, -0.7]} castShadow />
      {crowns.map((c, i) => (
        <mesh key={i} geometry={c.g} material={c.m} position={c.p} scale={[c.s, c.s * 0.62, c.s]} castShadow />
      ))}
    </group>
  )
}

export function Cypress({ position, scale = 1 }) {
  return <mesh geometry={G.cypress} material={M.cypress} position={position} scale={scale} castShadow />
}

export function Palm({ position, height = 7, lean = [0.6, 0.2], seed = 1 }) {
  const { trunk, top } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(lean[0] * 0.2, height * 0.35, lean[1] * 0.2),
      new THREE.Vector3(lean[0] * 0.6, height * 0.7, lean[1] * 0.6),
      new THREE.Vector3(lean[0], height, lean[1]),
    ])
    const g = new THREE.TubeGeometry(curve, 14, 0.2, 7, false)
    return { trunk: g, top: curve.getPoint(1) }
  }, [height, lean[0], lean[1]]) // eslint-disable-line
  const fronds = useMemo(() => {
    const r = rng(seed * 7)
    return Array.from({ length: 12 }, (_, i) => ({
      ry: (i / 12) * Math.PI * 2 + r() * 0.3,
      rz: i % 2 ? 0.35 : -0.05 + r() * 0.2,
      s: 0.85 + r() * 0.3,
    }))
  }, [seed])
  return (
    <group position={position}>
      <mesh geometry={trunk} material={M.palmTrunk} castShadow />
      <group position={top}>
        {fronds.map((f, i) => (
          <group key={i} rotation-y={f.ry}>
            <mesh geometry={G.frond} material={M.frond} rotation-z={f.rz} scale={f.s} castShadow />
          </group>
        ))}
        <mesh material={M.dates} position={[0.2, -0.3, 0.1]} scale={[0.13, 0.2, 0.13]} geometry={G.blobs[0]} />
        <mesh material={M.dates} position={[-0.18, -0.32, -0.12]} scale={[0.12, 0.18, 0.12]} geometry={G.blobs[1]} />
        <mesh material={M.palmTrunk} position={[0, -0.1, 0]} scale={0.32} geometry={G.blobs[2]} />
      </group>
    </group>
  )
}

// Instanced cluster of blossoms / leaves — used for bougainvillea and jasmine.
export function Cluster({ position, spread = [1, 1, 0.4], count = 40, size = [0.07, 0.15], seed = 1, material = M.bougainvillea, leafRatio = 0.35 }) {
  const flowers = useRef()
  const leaves = useRef()
  const { a, b } = useMemo(() => {
    const r = rng(seed * 31)
    const a = [], b = []
    for (let i = 0; i < count; i++) {
      const s = size[0] + r() * (size[1] - size[0])
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3((r() - 0.5) * spread[0], (r() - 0.5) * spread[1], (r() - 0.5) * spread[2]),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 3, r() * 3, r() * 3)),
        new THREE.Vector3(s, s * 0.8, s),
      )
      ;(r() < leafRatio ? b : a).push(m)
    }
    return { a, b }
  }, [count, seed, spread[0], spread[1], spread[2]]) // eslint-disable-line
  useLayoutEffect(() => {
    a.forEach((m, i) => flowers.current.setMatrixAt(i, m))
    b.forEach((m, i) => leaves.current.setMatrixAt(i, m))
    flowers.current.instanceMatrix.needsUpdate = true
    leaves.current.instanceMatrix.needsUpdate = true
  }, [a, b])
  return (
    <group position={position}>
      <instancedMesh ref={flowers} args={[G.small, material, a.length]} castShadow />
      <instancedMesh ref={leaves} args={[G.small, M.leaf, b.length]} castShadow />
    </group>
  )
}

export function Agave({ position, scale = 1 }) {
  const leaves = useMemo(() => Array.from({ length: 11 }, (_, i) => ({ ry: (i / 11) * Math.PI * 2, rx: 0.5 + (i % 3) * 0.18 })), [])
  return (
    <group position={position} scale={scale}>
      {leaves.map((l, i) => (
        <group key={i} rotation-y={l.ry}>
          <mesh geometry={G.leaf} material={M.oliveDark} rotation-x={l.rx} scale={[2, 1, 0.6]} />
        </group>
      ))}
    </group>
  )
}

export function PottedOlive({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh material={M.terracotta} position-y={0.3} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.28, 0.6, 16]} />
      </mesh>
      <group position-y={0.58} scale={0.45}>
        <OliveTree position={[0, 0, 0]} seed={9} />
      </group>
    </group>
  )
}
