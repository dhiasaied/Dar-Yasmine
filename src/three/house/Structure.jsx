import { useMemo } from 'react'
import * as THREE from 'three'
import { M } from '../materials'
import { Block, Wall, Parapet, Dome, FacadeWindow } from '../parts/Primitives'

// The villa shell. Units are metres; y = 0 is the ground floor / terrace.
// West wing: living pavilion · centre: courtyard + arcade · east wing: entrance with dome.
const H = 4.4 // storey height
const T = 0.35 // wall thickness
const SLAB = 4.78 // roof slab top
const HALF_PI = Math.PI / 2

const archWin = (x, extra = {}) => ({ x, y0: 1.3, w: 0.95, h: 1.9, type: 'round', fill: 'glass', grille: true, sill: true, ...extra })
const shutterWin = (x, extra = {}) => ({ x, y0: 1.0, w: 1.1, h: 1.8, type: 'rect', fill: 'glass', shutters: true, grille: true, sill: true, ...extra })

export default function Structure() {
  return (
    <group>
      <WestWing />
      <UpperFloor />
      <Courtyard />
      <EastWing />
    </group>
  )
}

function WestWing() {
  const mullions = [-12.65, -10.97, -9.29, -7.6]
  return (
    <group>
      {/* floor */}
      <Block from={[-13, -0.04, -7]} to={[-1, 0.02, 3]} material={M.stone} uv={2.4} cast={false} />
      {/* back wall with two arched windows */}
      <Wall w={12} h={H} position={[-7, 0, -7 + T / 2]} out={-1} openings={[archWin(-4.3), archWin(4.6)]} />
      {/* west wall with the large garden window */}
      <Wall w={10} h={H} position={[-13 + T / 2, 0, -2]} ry={HALF_PI} out={-1}
        openings={[{ x: 0, y0: 0.55, w: 1.9, h: 3.0, type: 'round', fill: 'glass', grille: true, sill: true, surround: 'stone' }]} />
      {/* east wall: horseshoe passage to the courtyard */}
      <Wall w={10} h={H} position={[-1 - T / 2, 0, -2]} ry={HALF_PI} out={1}
        openings={[{ x: 0, w: 1.6, h: 3.0, type: 'horseshoe', surround: 'stone' }, archWin(-3.2)]} />

      {/* south glass façade — the sliding panels are pocketed to the west */}
      <Block from={[-13, 3.6, 2.65]} to={[-1, H, 3]} />
      <Block from={[-13, 0, 2.65]} to={[-12.65, 3.6, 3]} />
      <Block from={[-1.4, 0, 2.65]} to={[-1, 3.6, 3]} />
      {mullions.map((x) => (
        <Block key={x} from={[x - 0.03, 0, 2.76]} to={[x + 0.03, 3.6, 2.86]} material={M.iron} />
      ))}
      <Block from={[-12.65, 0.02, 2.74]} to={[-7.6, 0.06, 2.88]} material={M.iron} />
      <Glass from={[-12.65, 0, 2.81]} to={[-7.6, 3.6, 2.81]} />
      <Glass from={[-12.6, 0, 2.7]} to={[-7.8, 3.6, 2.7]} />
      {/* bronze track for the open sliders */}
      <Block from={[-7.6, 0.0, 2.74]} to={[-1.4, 0.025, 2.88]} material={M.brass} cast={false} />

      {/* roof slab with deep sun overhang */}
      <Block from={[-13.25, H, -7.25]} to={[-0.8, SLAB, 3.65]} />
      <Parapet x0={-13.25} x1={-0.8} z0={-1} z1={3.65} y={SLAB} sides="sew" />
      <Parapet x0={-5} x1={-0.8} z0={-7.25} z1={-1} y={SLAB} sides="ne" />

      {/* cedar ceiling */}
      <Block from={[-12.65, H - 0.05, -6.65]} to={[-1.35, H - 0.01, 2.65]} material={M.wood} cast={false} uv={1.6} />
      <CeilingBeams x0={-12.3} x1={-1.6} z0={-6.65} z1={2.65} />
    </group>
  )
}

function Glass({ from, to }) {
  const w = to[0] - from[0], h = to[1] - from[1]
  return (
    <mesh position={[(from[0] + to[0]) / 2, from[1] + h / 2, from[2]]} material={M.glass}>
      <planeGeometry args={[w, h]} />
    </mesh>
  )
}

function CeilingBeams({ x0, x1, z0, z1 }) {
  const geo = useMemo(() => new THREE.BoxGeometry(0.15, 0.24, z1 - z0), [z0, z1])
  const xs = useMemo(() => {
    const out = []
    for (let x = x0; x <= x1; x += 0.82) out.push(x)
    return out
  }, [x0, x1])
  return xs.map((x) => (
    <mesh key={x} geometry={geo} material={M.woodDark} position={[x, H - 0.17, (z0 + z1) / 2]} receiveShadow />
  ))
}

function UpperFloor() {
  const y = SLAB
  const top = 8.2
  return (
    <group>
      <Block from={[-13, y, -7]} to={[-5, top, -1]} />
      <Block from={[-13.15, top, -7.15]} to={[-4.85, top + 0.25, -0.85]} />
      <Parapet x0={-13.15} x1={-4.85} z0={-7.15} z1={-0.85} y={top + 0.25} h={0.45} />
      {/* south face */}
      <FacadeWindow position={[-11.6, y + 0.9, -0.98]} />
      <FacadeWindow position={[-9.4, y + 0.9, -0.98]} />
      <FacadeWindow position={[-6.6, y + 0.2, -0.98]} w={1.25} h={2.5} type="horseshoe" shutters={false} grille sill={false} />
      {/* balcony for the arched door */}
      <Block from={[-7.5, y + 0.12, -1]} to={[-5.7, y + 0.2, -0.3]} material={M.stoneWarm} />
      {/* east, west and north faces */}
      <FacadeWindow position={[-4.98, y + 0.9, -4]} ry={HALF_PI} />
      <FacadeWindow position={[-13.02, y + 0.9, -4]} ry={-HALF_PI} />
      <FacadeWindow position={[-9, y + 1.1, -7.02]} ry={Math.PI} w={0.8} h={1.3} type="round" shutters={false} grille />
      {/* chimney-like light tower */}
      <Block from={[-12.6, top + 0.25, -6.6]} to={[-11.4, top + 1.3, -5.4]} />
    </group>
  )
}

function Courtyard() {
  return (
    <group>
      <Block from={[-1, -0.04, -7]} to={[5, 0.02, 3]} material={M.stone} uv={2.4} cast={false} />
      {/* back wall and arcade */}
      <Block from={[-1, 0, -7]} to={[5, H, -6.65]} />
      <Wall w={6} h={H} d={0.42} position={[2, 0, -4.5]} out={1}
        openings={[-1.95, 0, 1.95].map((x) => ({ x, w: 1.45, h: 3.05, type: 'round', surround: 'stone' }))} />
      <Block from={[-1, H - 0.05, -6.65]} to={[5, H - 0.01, -4.3]} material={M.wood} cast={false} uv={1.6} />
      <Block from={[-1, H, -7.25]} to={[5, SLAB, -4.25]} />
      <Parapet x0={-1} x1={5} z0={-7.25} z1={-4.25} y={SLAB} sides="ns" />
      {/* front wall with the great horseshoe gate */}
      <Wall w={6} h={3.6} position={[2, 0, 3 - T / 2]} out={1}
        openings={[{ x: 0, w: 2.2, h: 3.0, type: 'horseshoe', surround: 'stone' }]} />
      <Block from={[-1.05, 3.6, 2.6]} to={[5.05, 3.68, 3.05]} material={M.plasterShade} />
    </group>
  )
}

function EastWing() {
  return (
    <group>
      <Block from={[5, -0.04, -7]} to={[13, 0.02, 3]} material={M.stone} uv={2.4} cast={false} />
      {/* entrance façade */}
      <Wall w={8} h={H} position={[9, 0, 3 - T / 2]} out={1}
        openings={[
          { x: 0, w: 1.5, h: 2.75, type: 'horseshoe', fill: 'door', surround: 'stone' },
          shutterWin(-2.55),
          shutterWin(2.55),
        ]} />
      <Wall w={10} h={H} position={[13 - T / 2, 0, -2]} ry={HALF_PI} out={1} openings={[shutterWin(-2.6), shutterWin(2.6)]} />
      <Wall w={10} h={H} position={[5 + T / 2, 0, -2]} ry={HALF_PI} out={-1}
        openings={[
          { x: 0, w: 1.3, h: 2.7, type: 'round', fill: 'glass', frame: 'accent', surround: 'stone' },
          archWin(-3.2),
        ]} />
      <Block from={[5, 0, -7]} to={[13, H, -6.65]} />
      <Block from={[4.75, H, -7.25]} to={[13.25, SLAB, 3.25]} />
      <Parapet x0={4.75} x1={13.25} z0={-7.25} z1={3.25} y={SLAB} />
      <Dome position={[9, SLAB, -2]} r={1.75} drum={0.75} />
      {/* entrance steps */}
      <Block from={[7.9, -0.02, 3]} to={[10.1, 0.14, 3.8]} material={M.stoneWarm} />
      <Block from={[8.2, 0.14, 3]} to={[9.8, 0.26, 3.4]} material={M.stoneWarm} />
    </group>
  )
}
