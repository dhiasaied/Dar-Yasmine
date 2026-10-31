import { useMemo } from 'react'
import Deferred from '../parts/Deferred'
import * as THREE from 'three'
import { M } from '../materials'
import { Block, Vase } from '../parts/Primitives'
import { worldUV } from '../geometry'
import { OliveTree, Palm, Cypress, Cluster, Agave, PottedOlive } from '../parts/Plants'

const mountainMat = new THREE.MeshStandardMaterial({ color: '#8496a8', roughness: 1, flatShading: true })

export function CourtyardGarden() {
  return (
    <group>
      {/* zellige carpet and fountain */}
      <mesh position={[2, 0.025, -0.75]} rotation-x={-Math.PI / 2} material={M.zellige} receiveShadow>
        <planeGeometry args={[3.6, 3.6]} />
      </mesh>
      <Fountain position={[2, 0, -0.75]} />
      {/* olive tree in a stone ring */}
      <mesh position={[4.15, 0.15, 1.85]} material={M.stoneWarm} receiveShadow castShadow>
        <cylinderGeometry args={[0.65, 0.7, 0.3, 24]} />
      </mesh>
      <OliveTree position={[4.15, 0.25, 1.85]} scale={0.8} seed={4} />
      <PottedOlive position={[-0.2, 0.02, 2.0]} scale={0.7} />
      <Vase kind="pot" material={M.terracotta} position={[-0.3, 0.02, -3.7]} scale={1.1} />
      <Vase kind="amphora" material={M.terracotta} position={[4.4, 0.02, -3.8]} scale={1.6} />
      <Agave position={[-0.3, 0.6, -3.7]} scale={0.7} />
      {/* bougainvillea over the gate */}
      <Cluster position={[3.6, 3.6, 2.85]} spread={[2.6, 1.0, 0.9]} count={170} seed={1} size={[0.07, 0.15]} />
      <Cluster position={[4.6, 2.6, 3.15]} spread={[0.9, 2.2, 0.35]} count={90} seed={2} size={[0.07, 0.15]} />
      <Cluster position={[-0.4, 3.7, 2.9]} spread={[1.2, 0.7, 0.8]} count={80} seed={3} size={[0.07, 0.15]} />
    </group>
  )
}

function Fountain({ position }) {
  return (
    <group position={position}>
      <mesh position-y={0.28} material={M.zellige} castShadow receiveShadow>
        <cylinderGeometry args={[1.1, 1.15, 0.56, 8]} />
      </mesh>
      <mesh position-y={0.58} material={M.stoneWarm} castShadow>
        <cylinderGeometry args={[1.2, 1.2, 0.07, 8]} />
      </mesh>
      <mesh position-y={0.52} material={M.pool}>
        <cylinderGeometry args={[1.0, 1.0, 0.04, 8]} />
      </mesh>
      <mesh position-y={0.85} material={M.stoneWarm} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 0.7, 12]} />
      </mesh>
      <Vase kind="bowl" material={M.stoneWarm} position-y={1.15} scale={1.4} />
      <mesh position-y={1.32} material={M.pool}>
        <coneGeometry args={[0.05, 0.25, 8, 1, true]} />
      </mesh>
    </group>
  )
}

export function Terrace() {
  return (
    <group>
      {/* travertine decks around the pool cut-out */}
      <Block from={[-16, -0.04, 3]} to={[16, 0.02, 5.5]} material={M.stone} uv={2.4} cast={false} />
      <Block from={[-16, -0.04, 5.5]} to={[-9.1, 0.02, 11]} material={M.stone} uv={2.4} cast={false} />
      <Block from={[5.1, -0.04, 5.5]} to={[16, 0.02, 11]} material={M.stone} uv={2.4} cast={false} />
      <Pool />
      <Balustrade x0={-16} x1={-9.1} />
      <Balustrade x0={5.1} x1={16} />
      <Pergola />
      <Lounger position={[-12.4, 0, 7.6]} />
      <Lounger position={[-14.2, 0, 7.6]} />
      <Parasol position={[-13.3, 0, 9.2]} />
      <Palm position={[-15.2, 0, 4.2]} height={7.5} lean={[-0.6, 0.4]} seed={1} />
      <Palm position={[17.4, 0, 10]} height={8.5} lean={[0.8, 0.5]} seed={2} />
      <Palm position={[14.4, 0, 3.8]} height={6.4} lean={[0.3, -0.4]} seed={3} />
      <Vase kind="pot" material={M.terracotta} position={[6.6, 0.02, 3.7]} scale={1.1} />
      <Agave position={[6.6, 0.7, 3.7]} scale={0.8} />
      <Vase kind="pot" material={M.terracotta} position={[11.4, 0.02, 3.7]} scale={1.1} />
      <Agave position={[11.4, 0.7, 3.7]} scale={0.8} />
    </group>
  )
}

function Pool() {
  const x0 = -9.1, x1 = 5.1, z0 = 5.5, z1 = 11, depth = -1.6
  return (
    <group>
      <Block from={[x0, depth - 0.1, z0]} to={[x1, depth, z1]} material={M.mosaic} uv={1} cast={false} />
      <Block from={[x0, depth, z0 - 0.06]} to={[x1, 0.02, z0]} material={M.mosaic} uv={1} cast={false} />
      <Block from={[x0 - 0.06, depth, z0]} to={[x0, 0.02, z1]} material={M.mosaic} uv={1} cast={false} />
      <Block from={[x1, depth, z0]} to={[x1 + 0.06, 0.02, z1]} material={M.mosaic} uv={1} cast={false} />
      {/* infinity weir sits just below the water line */}
      <Block from={[x0, depth, z1 - 0.12]} to={[x1, -0.09, z1]} material={M.stoneWarm} cast={false} />
      <mesh position={[(x0 + x1) / 2, -0.06, (z0 + z1) / 2 + 0.02]} rotation-x={-Math.PI / 2} material={M.pool}>
        <planeGeometry args={[x1 - x0, z1 - z0 + 0.04]} />
      </mesh>
      {/* water spilling down the cliff face */}
      <mesh position={[(x0 + x1) / 2, -0.55, z1 + 0.02]} material={M.pool}>
        <planeGeometry args={[x1 - x0, 0.95]} />
      </mesh>
      {/* collider so walkers do not fall in */}
      <mesh position={[(x0 + x1) / 2, 0.6, (z0 + z1) / 2]} visible={false}>
        <boxGeometry args={[x1 - x0, 1.2, z1 - z0]} />
      </mesh>
    </group>
  )
}

function Balustrade({ x0, x1 }) {
  return (
    <group>
      <mesh position={[(x0 + x1) / 2, 0.55, 10.95]} material={M.glass}>
        <planeGeometry args={[x1 - x0, 1.05]} />
      </mesh>
      <Block from={[x0, 1.06, 10.92]} to={[x1, 1.1, 10.98]} material={M.brass} />
    </group>
  )
}

function Pergola() {
  const posts = [[8.2, 4.4], [13.8, 4.4], [8.2, 9.4], [13.8, 9.4]]
  const slats = useMemo(() => {
    const out = []
    for (let x = 8.1; x <= 13.9; x += 0.42) out.push(x)
    return out
  }, [])
  const slatGeo = useMemo(() => new THREE.BoxGeometry(0.08, 0.16, 5.6), [])
  // Placed east of the pool, clear of the entrance door's sight line.
  return (
    <group position={[2.0, 0, 1.2]}>
      {posts.map(([x, z]) => <Block key={x + ',' + z} from={[x - 0.16, 0, z - 0.16]} to={[x + 0.16, 3.0, z + 0.16]} />)}
      <Block from={[7.9, 3.0, 4.25]} to={[14.1, 3.24, 4.55]} material={M.woodDark} />
      <Block from={[7.9, 3.0, 9.25]} to={[14.1, 3.24, 9.55]} material={M.woodDark} />
      {slats.map((x) => <mesh key={x} geometry={slatGeo} material={M.wood} position={[x, 3.32, 6.9]} castShadow />)}
      <Cluster position={[9.4, 3.45, 5.0]} spread={[2.4, 0.4, 1.6]} count={140} seed={5} material={M.jasmine} size={[0.04, 0.09]} leafRatio={0.6} />
      <Cluster position={[13.7, 2.3, 9.4]} spread={[0.7, 2.6, 0.6]} count={110} seed={6} />
      <Cluster position={[12.4, 3.42, 8.2]} spread={[2.6, 0.4, 2.2]} count={150} seed={7} />
      {/* lounge set facing the sea */}
      <Block from={[9.0, 0.02, 5.6]} to={[13.0, 0.42, 6.6]} material={M.plaster} />
      <Block from={[9.05, 0.42, 5.65]} to={[12.95, 0.56, 6.55]} material={M.fabric} />
      <Block from={[9.0, 0.42, 5.6]} to={[13.0, 0.95, 5.85]} material={M.fabric} />
      <mesh position={[10.2, 0.8, 5.95]} rotation-x={0.3} material={M.cushion} castShadow><boxGeometry args={[0.5, 0.45, 0.14]} /></mesh>
      <mesh position={[11.9, 0.8, 5.95]} rotation-x={0.3} material={M.kilim} castShadow><boxGeometry args={[0.5, 0.45, 0.14]} /></mesh>
      <mesh position={[11, 0.2, 7.8]} material={M.brass} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.04, 40]} />
      </mesh>
      <Block from={[10.6, 0.02, 7.7]} to={[11.4, 0.18, 7.9]} material={M.woodDark} />
    </group>
  )
}

function Lounger({ position }) {
  return (
    <group position={position}>
      <Block from={[-0.38, 0.02, -1]} to={[0.38, 0.3, 1]} material={M.wood} />
      <Block from={[-0.35, 0.3, -0.35]} to={[0.35, 0.4, 1]} material={M.fabric} />
      <mesh position={[0, 0.62, -0.62]} rotation-x={-0.9} material={M.fabric} castShadow>
        <boxGeometry args={[0.7, 0.1, 0.75]} />
      </mesh>
    </group>
  )
}

function Parasol({ position }) {
  return (
    <group position={position}>
      <mesh position-y={1.25} material={M.woodDark}><cylinderGeometry args={[0.03, 0.03, 2.5, 8]} /></mesh>
      <mesh position-y={2.45} material={M.fabric} castShadow>
        <coneGeometry args={[1.6, 0.55, 12, 1, true]} />
      </mesh>
    </group>
  )
}

// ---------------------------------------------------------------- landscape

export function Landscape() {
  return (
    <group>
      {/* clifftop plateau */}
      <Block from={[-90, -7, -70]} to={[90, 0, 3]} material={M.lawn} uv={4} cast={false} />
      <Block from={[-90, -7, 3]} to={[-16, 0, 11]} material={M.lawn} uv={4} cast={false} />
      <Block from={[16, -7, 3]} to={[90, 0, 11]} material={M.lawn} uv={4} cast={false} />
      <Block from={[-16, -7, 3]} to={[16, -1.7, 11]} material={M.rock} uv={4} cast={false} />
      <Block from={[-16, -1.7, 3]} to={[-9.16, -0.04, 11]} material={M.rock} uv={4} cast={false} />
      <Block from={[5.16, -1.7, 3]} to={[16, -0.04, 11]} material={M.rock} uv={4} cast={false} />
      <Block from={[-9.1, -1.7, 3]} to={[5.1, -0.04, 5.44]} material={M.rock} uv={4} cast={false} />
      {/* gravel walk around the house */}
      <Block from={[-16, -0.03, -9]} to={[16, 0.012, 3]} material={M.gravel} uv={4} cast={false} />
      <CliffFace />
      <Sea />
      <Garden />
      <Deferred frames={2}><Village /></Deferred>
      <Mountains />
    </group>
  )
}

function CliffFace() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(180, 7.6, 140, 10)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i)
      const fromTop = (3.8 - y) / 7.6
      const n = Math.sin(x * 0.7 + y * 0.9) * 0.4 + Math.sin(x * 2.3 + y * 1.7) * 0.25 + Math.cos(x * 0.23 + y * 0.8) * 0.6 + Math.sin(x * 5.1 - y * 3.3) * 0.12
      p.setZ(i, Math.max(0, fromTop * 1.6 + n * Math.min(1, fromTop * 2.5)))
    }
    g.computeVertexNormals()
    return worldUV(g, 4)
  }, [])
  return <mesh geometry={geo} material={M.rock} position={[0, -4.0, 11]} receiveShadow />
}

function Sea() {
  return (
    <mesh position={[0, -6.4, 300]} rotation-x={-Math.PI / 2} material={M.sea}>
      <planeGeometry args={[2400, 640]} />
    </mesh>
  )
}

function Garden() {
  const olives = [[-19, -3, 1], [-22, 4, 2], [19, -2, 3], [22, 5, 5], [-17, -12, 6], [20, -11, 7]]
  const cypresses = useMemo(() => {
    const out = []
    for (let x = -20; x <= 20; x += 3.2) out.push([x + Math.sin(x) * 0.4, 0, -11 - Math.cos(x) * 0.5])
    return out
  }, [])
  return (
    <group>
      {olives.map(([x, z, s]) => <OliveTree key={s} position={[x, 0, z]} seed={s} scale={1.2 + (s % 3) * 0.15} rotation={s} />)}
      {cypresses.map((p, i) => <Cypress key={i} position={p} scale={1 + (i % 3) * 0.15} />)}
      <Palm position={[17.5, 0, -4]} height={9} lean={[0.4, 0.6]} seed={4} />
      <Palm position={[-17.5, 0, -6]} height={8} lean={[-0.5, 0.3]} seed={5} />
      <Agave position={[-17, 0, 9]} />
      <Agave position={[18, 0, 8]} scale={1.2} />
      {/* bougainvillea along the east wing */}
      <Cluster position={[13.3, 2.2, 0]} spread={[0.5, 3.4, 3]} count={160} seed={8} size={[0.07, 0.15]} />
      <Cluster position={[-13.3, 2.8, -6]} spread={[0.5, 2.6, 2.2]} count={120} seed={9} size={[0.07, 0.15]} />
    </group>
  )
}

// Whitewashed cubes of the village climbing the hill behind the villa.
const hillHeight = (x, z) => {
  const e = Math.exp(-((x + 150) ** 2) / 5200 - ((z + 150) ** 2) / 4200)
  return e * (34 + Math.sin(x * 0.08) * 3 + Math.cos(z * 0.11) * 2)
}

function Village() {
  const { hill, houses } = useMemo(() => {
    const hill = new THREE.PlaneGeometry(320, 240, 64, 48)
    hill.rotateX(-Math.PI / 2)
    hill.translate(-140, 0, -140)
    const p = hill.attributes.position
    const h = hillHeight
    for (let i = 0; i < p.count; i++) p.setY(i, h(p.getX(i), p.getZ(i)) - 0.3)
    hill.computeVertexNormals()
    const houses = []
    let s = 17
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < 140; i++) {
      const x = -215 + r() * 140, z = -215 + r() * 130
      const w = 4 + r() * 5, d = 4 + r() * 5, ht = 3 + r() * 4
      houses.push({ x, z, y: h(x, z) - 0.6, w, d, ht: ht + 0.6, blue: r() > 0.55 })
    }
    return { hill, houses }
  }, [])
  const body = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.village, houses.length)
    const shut = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.accent, houses.length)
    const mat = new THREE.Matrix4()
    houses.forEach((hh, i) => {
      mat.compose(new THREE.Vector3(hh.x, hh.y + hh.ht / 2, hh.z), new THREE.Quaternion(), new THREE.Vector3(hh.w, hh.ht, hh.d))
      m.setMatrixAt(i, mat)
      const sx = hh.blue ? 1.1 : 0.0001
      mat.compose(new THREE.Vector3(hh.x + 0.6, hh.y + 1.1, hh.z + hh.d / 2 + 0.03), new THREE.Quaternion(), new THREE.Vector3(sx, 1.9, 0.08))
      shut.setMatrixAt(i, mat)
    })
    m.castShadow = true
    m.receiveShadow = true
    return { m, shut }
  }, [houses])
  return (
    <group>
      <mesh geometry={hill} material={M.hills} receiveShadow />
      <primitive object={body.m} />
      <primitive object={body.shut} />
      {/* square Tunisian minaret */}
      <group position={[-128, hillHeight(-128, -150) - 0.5, -150]}>
        <Block from={[-2, 0, -2]} to={[2, 18, 2]} material={M.village} />
        <Block from={[-2.4, 18, -2.4]} to={[2.4, 18.6, 2.4]} material={M.village} />
        <Block from={[-1.3, 18.6, -1.3]} to={[1.3, 22, 1.3]} material={M.village} />
        <mesh position-y={22.9} material={M.accent}><sphereGeometry args={[1.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      </group>
    </group>
  )
}

// Hazy ridge across the gulf with the twin peaks of Bou Kornine.
function Mountains() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(1400, 90, 140, 6)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i)
      // x is mirrored by the rotation below, so peaks at +x appear on the left
      const ridge = 20 + Math.sin(x * 0.012) * 9 + Math.sin(x * 0.043) * 4 + 50 * Math.exp(-((x - 160) ** 2) / 900) + 42 * Math.exp(-((x - 205) ** 2) / 700)
      p.setY(i, -45 + ((y + 45) / 90) * ridge)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return <mesh geometry={geo} material={mountainMat} position={[0, 38.4, 560]} rotation-y={Math.PI} />
}
