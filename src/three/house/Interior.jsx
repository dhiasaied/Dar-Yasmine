import { useMemo } from 'react'
import * as THREE from 'three'
import { M } from '../materials'
import { Block, Vase } from '../parts/Primitives'
import { PottedOlive } from '../parts/Plants'
import { openingShape } from '../geometry'

// Furnishing of the living pavilion (x -12.65 → -1.35, z -6.65 → 2.65).
export default function Interior() {
  return (
    <group>
      <Rug />
      <Sofa />
      <Banquette />
      <TrayTable position={[-7, 0, -2.3]} />
      <Pouf position={[-5.5, 0, -1.0]} />
      <Pouf position={[-8.4, 0, -0.8]} material={M.cushion} />
      <Niches />
      <PaintedChest />
      <Dining />
      <Lantern position={[-7, 3.05, -2.3]} big />
      <PottedOlive position={[-12.05, 0.02, -6.05]} scale={1.1} />
      <PottedOlive position={[-12.05, 0.02, 2.0]} scale={0.9} />
      <Vase kind="pot" position={[-1.9, 0.02, 1.9]} material={M.terracotta} scale={0.9} />
    </group>
  )
}

function Rug() {
  return (
    <mesh position={[-7, 0.03, -2.2]} rotation-x={-Math.PI / 2} material={M.kilim} receiveShadow>
      <planeGeometry args={[4.4, 3.2]} />
    </mesh>
  )
}

function Sofa() {
  const seats = [-8.8, -7.55, -6.3]
  return (
    <group>
      <Block from={[-9.05, 0.02, -4.95]} to={[-4.95, 0.1, -3.95]} material={M.woodDark} />
      <Block from={[-9.1, 0.1, -5.05]} to={[-4.9, 0.4, -3.9]} material={M.fabricDeep} />
      {seats.map((x) => (
        <Block key={x} from={[x, 0.4, -4.75]} to={[x + 1.2, 0.56, -3.92]} material={M.fabric} />
      ))}
      <Block from={[-9.1, 0.4, -5.05]} to={[-4.9, 0.98, -4.72]} material={M.fabricDeep} />
      {seats.map((x) => (
        <Block key={x} from={[x + 0.02, 0.56, -4.75]} to={[x + 1.18, 0.95, -4.5]} material={M.fabric} rotation-x={-0.12} />
      ))}
      <Block from={[-9.25, 0.1, -5.05]} to={[-9.05, 0.7, -3.9]} material={M.fabricDeep} />
      <Block from={[-4.95, 0.1, -5.05]} to={[-4.75, 0.7, -3.9]} material={M.fabricDeep} />
      {/* throw cushions */}
      <Cushion position={[-8.55, 0.78, -4.4]} rz={0.15} />
      <Cushion position={[-8.05, 0.76, -4.42]} rz={-0.1} material={M.kilim} />
      <Cushion position={[-5.45, 0.78, -4.4]} rz={-0.15} />
    </group>
  )
}

function Cushion({ position, rz = 0, material = M.cushion }) {
  return (
    <mesh position={position} rotation={[-0.25, 0, rz]} material={material} castShadow>
      <boxGeometry args={[0.48, 0.44, 0.14]} />
    </mesh>
  )
}

// Built-in plastered bench under the west window — the Tunisian dukkana.
function Banquette() {
  return (
    <group>
      <Block from={[-12.65, 0.02, -4.1]} to={[-11.95, 0.45, 0.1]} />
      <Block from={[-12.6, 0.45, -4.05]} to={[-11.95, 0.58, 0.05]} material={M.fabric} />
      <Cushion position={[-12.45, 0.82, -3.2]} rz={0} material={M.cushion} />
      <Cushion position={[-12.45, 0.82, -2.4]} rz={0} material={M.kilim} />
      <Cushion position={[-12.45, 0.82, -0.6]} rz={0} material={M.cushion} />
    </group>
  )
}

function TrayTable({ position }) {
  return (
    <group position={position}>
      <mesh position-y={0.44} material={M.brass} castShadow receiveShadow>
        <cylinderGeometry args={[0.68, 0.68, 0.035, 48]} />
      </mesh>
      <mesh position-y={0.465} material={M.brass}>
        <torusGeometry args={[0.66, 0.018, 6, 48]} />
      </mesh>
      {[0, Math.PI / 2].map((a) => (
        <group key={a} rotation-y={a}>
          <Block from={[-0.45, 0.02, -0.02]} to={[0.45, 0.42, 0.02]} material={M.woodDark} rotation-z={0} />
        </group>
      ))}
      {/* tea service */}
      <Vase kind="jar" material={M.brass} position={[0.1, 0.46, 0.05]} scale={0.6} />
      {[[-0.25, 0.15], [-0.15, -0.3], [0.32, -0.2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.5, z]} material={M.glass}>
          <cylinderGeometry args={[0.03, 0.025, 0.08, 10]} />
        </mesh>
      ))}
    </group>
  )
}

function Pouf({ position, material = M.leather }) {
  return (
    <mesh position={[position[0], 0.2, position[2]]} material={material} castShadow receiveShadow>
      <cylinderGeometry args={[0.32, 0.3, 0.38, 20]} />
    </mesh>
  )
}

// Arched niches behind the sofa holding ceramics.
function Niches() {
  const niche = useMemo(() => new THREE.ShapeGeometry(openingShape({ x: 0, y0: 0, w: 1.0, h: 2.0, type: 'round' }), 16), [])
  const items = [
    { x: -8.5, vases: [['amphora', 0.7, M.ceramic], ['bowl', 0.8, M.tile]] },
    { x: -7.0, vases: [['jar', 1.1, M.cushion], ['amphora', 0.55, M.terracotta]] },
    { x: -5.5, vases: [['bowl', 0.9, M.cushion], ['jar', 0.9, M.ceramic]] },
  ]
  return items.map(({ x, vases }) => (
    <group key={x}>
      <mesh geometry={niche} material={M.plasterShade} position={[x, 1.05, -6.64]} />
      <Block from={[x - 0.55, 1.0, -6.65]} to={[x + 0.55, 1.05, -6.42]} material={M.stoneWarm} />
      <Block from={[x - 0.48, 1.85, -6.65]} to={[x + 0.48, 1.89, -6.45]} material={M.wood} />
      <Vase kind={vases[0][0]} scale={vases[0][1]} material={vases[0][2]} position={[x - 0.12, 1.05, -6.55]} />
      <Vase kind={vases[1][0]} scale={vases[1][1]} material={vases[1][2]} position={[x + 0.1, 1.89, -6.55]} />
    </group>
  ))
}

// Hand-painted chest in the accent colour.
function PaintedChest() {
  return (
    <group>
      <Block from={[-11.7, 0.02, -6.65]} to={[-10.1, 1.0, -6.05]} material={M.accent} />
      <Block from={[-11.6, 0.15, -6.06]} to={[-10.95, 0.9, -6.03]} material={M.tile} />
      <Block from={[-10.85, 0.15, -6.06]} to={[-10.2, 0.9, -6.03]} material={M.tile} />
      <Block from={[-11.75, 1.0, -6.68]} to={[-10.05, 1.05, -6.0]} material={M.woodDark} />
      <Vase kind="amphora" material={M.terracotta} position={[-10.5, 1.05, -6.35]} scale={0.8} />
      <Vase kind="bowl" material={M.brass} position={[-11.2, 1.05, -6.35]} scale={0.7} />
    </group>
  )
}

function Dining() {
  const chairs = []
  for (const z of [-5.25, -4.5, -3.75]) {
    chairs.push({ x: -3.75, z, ry: Math.PI / 2 })
    chairs.push({ x: -1.95, z, ry: -Math.PI / 2 })
  }
  return (
    <group>
      <Block from={[-3.4, 0.72, -5.7]} to={[-2.3, 0.78, -3.3]} material={M.wood} />
      <Block from={[-3.3, 0.02, -5.5]} to={[-3.2, 0.72, -3.5]} material={M.woodDark} />
      <Block from={[-2.5, 0.02, -5.5]} to={[-2.4, 0.72, -3.5]} material={M.woodDark} />
      {chairs.map((c, i) => <Chair key={i} {...c} />)}
      <Vase kind="bowl" material={M.tile} position={[-2.85, 0.78, -4.5]} scale={1.1} />
      <Lantern position={[-2.85, 2.55, -5.0]} />
      <Lantern position={[-2.85, 2.55, -4.0]} />
    </group>
  )
}

function Chair({ x, z, ry }) {
  return (
    <group position={[x, 0, z]} rotation-y={ry}>
      <Block from={[-0.22, 0.44, -0.22]} to={[0.22, 0.5, 0.22]} material={M.wood} />
      <Block from={[-0.22, 0.02, -0.22]} to={[-0.19, 0.44, 0.22]} material={M.woodDark} />
      <Block from={[0.19, 0.02, -0.22]} to={[0.22, 0.44, 0.22]} material={M.woodDark} />
      <Block from={[-0.22, 0.5, -0.25]} to={[0.22, 0.95, -0.21]} material={M.woodDark} />
      <Block from={[-0.18, 0.5, -0.2]} to={[0.18, 0.56, 0.18]} material={M.fabric} />
    </group>
  )
}

// Pierced brass lantern hanging from the cedar ceiling.
const lanternProfile = [[0, -0.32], [0.05, -0.3], [0.17, -0.12], [0.2, 0.05], [0.14, 0.22], [0.05, 0.3], [0.02, 0.38]]
const lanternGeo = new THREE.LatheGeometry(lanternProfile.map(([x, y]) => new THREE.Vector2(x, y)), 12)
const lanternMat = new THREE.MeshStandardMaterial({ color: '#c49a4a', metalness: 1, roughness: 0.35, wireframe: true })
function Lantern({ position, big = false }) {
  const s = big ? 1.6 : 1
  return (
    <group position={position}>
      <mesh position-y={(4.15 - position[1]) / 2 + 0.2} material={M.iron}>
        <cylinderGeometry args={[0.008, 0.008, 4.15 - position[1] - 0.35, 4]} />
      </mesh>
      <mesh geometry={lanternGeo} material={lanternMat} scale={s} />
      <mesh material={M.lampGlow} scale={s}>
        <sphereGeometry args={[0.1, 12, 10]} />
      </mesh>
    </group>
  )
}
