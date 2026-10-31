import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Sky, Stars, Environment, Lightformer } from '@react-three/drei'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js'
import gsap from 'gsap'
import { useStore } from '../store'
import { M } from './materials'

RectAreaLightUniformsLib.init()

// Time-of-day presets. Every value is tweened, so switching is a smooth
// cinematic transition rather than a cut.
const PRESETS = {
  day: {
    sun: [38, 85, 46], skySun: [38, 85, 46], sunColor: '#fff4e2', sunInt: 2.7,
    hemiSky: '#cfe3ff', hemiGround: '#cbb38f', hemiInt: 0.7, fog: '#cddbe4',
    lamps: 0.6, windows: 0, pool: 0, fill: 1.4, exposure: 0.78, turbidity: 6, rayleigh: 1.2,
  },
  golden: {
    sun: [-62, 20, 44], skySun: [-62, 9, 44], sunColor: '#ffcf9e', sunInt: 3.4,
    hemiSky: '#ffe6cf', hemiGround: '#8d7560', hemiInt: 0.8, fog: '#e9c3a1',
    lamps: 3.2, windows: 0.35, pool: 0.05, fill: 1.8, exposure: 1.0, turbidity: 9, rayleigh: 2.6,
  },
  night: {
    sun: [-30, 70, -25], skySun: [-40, -18, 60], sunColor: '#9fb6ff', sunInt: 0.45,
    hemiSky: '#253760', hemiGround: '#0e1018', hemiInt: 0.38, fog: '#0f1828',
    lamps: 14, windows: 2.2, pool: 0.9, fill: 0.9, exposure: 1.15, turbidity: 2, rayleigh: 0.3,
  },
}

const ENV = {
  day: { top: '#ffffff', a: '#bcd8ff', b: '#ffe7c4', i: 1.6 },
  golden: { top: '#ffe2c2', a: '#ff9b5a', b: '#6f86c9', i: 1.4 },
  night: { top: '#20304f', a: '#2b3b66', b: '#ffb46b', i: 0.5 },
}

function makeState(p) {
  return {
    sun: new THREE.Vector3(...p.sun), skySun: new THREE.Vector3(...p.skySun), sunColor: new THREE.Color(p.sunColor),
    hemiSky: new THREE.Color(p.hemiSky), hemiGround: new THREE.Color(p.hemiGround), fog: new THREE.Color(p.fog),
    n: { sunInt: p.sunInt, hemiInt: p.hemiInt, lamps: p.lamps, windows: p.windows, pool: p.pool, fill: p.fill, exposure: p.exposure, turbidity: p.turbidity, rayleigh: p.rayleigh },
  }
}

export default function Lighting({ mobile }) {
  const time = useStore((s) => s.time)
  const { gl, scene } = useThree()
  const s = useMemo(() => makeState(PRESETS.golden), [])
  const sun = useRef(), hemi = useRef(), sky = useRef(), stars = useRef(), fill = useRef()
  const lamps = useRef([])
  const shadowDirty = useRef(30)

  useEffect(() => {
    const p = PRESETS[time]
    const d = 2.2, ease = 'power2.inOut'
    const to = (obj, vals) => gsap.to(obj, { ...vals, duration: d, ease, overwrite: true })
    const c = (col, hex) => { const t = new THREE.Color(hex); to(col, { r: t.r, g: t.g, b: t.b }) }
    to(s.sun, { x: p.sun[0], y: p.sun[1], z: p.sun[2] })
    to(s.skySun, { x: p.skySun[0], y: p.skySun[1], z: p.skySun[2] })
    c(s.sunColor, p.sunColor); c(s.hemiSky, p.hemiSky); c(s.hemiGround, p.hemiGround); c(s.fog, p.fog)
    to(s.n, { sunInt: p.sunInt, hemiInt: p.hemiInt, lamps: p.lamps, windows: p.windows, pool: p.pool, fill: p.fill, exposure: p.exposure, turbidity: p.turbidity, rayleigh: p.rayleigh })
    shadowDirty.current = Math.ceil(d * 60) + 10
  }, [time, s])

  useFrame(() => {
    const n = s.n
    sun.current.position.copy(s.sun).normalize().multiplyScalar(70)
    sun.current.color.copy(s.sunColor)
    sun.current.intensity = n.sunInt
    hemi.current.color.copy(s.hemiSky)
    hemi.current.groundColor.copy(s.hemiGround)
    hemi.current.intensity = n.hemiInt
    fill.current.intensity = n.fill
    for (const l of lamps.current) if (l) l.intensity = n.lamps * l.userData.k
    scene.fog.color.copy(s.fog)
    gl.toneMappingExposure = n.exposure
    const u = sky.current.material.uniforms
    u.sunPosition.value.copy(s.skySun)
    u.turbidity.value = n.turbidity
    u.rayleigh.value = n.rayleigh
    stars.current.visible = s.skySun.y < 0
    M.windowDark.emissiveIntensity = n.windows
    M.pool.emissiveIntensity = n.pool
    M.lampGlow.color.setRGB(1, 0.84, 0.6).multiplyScalar(0.6 + n.lamps * 0.15)
    // Shadows are static unless the sun is moving
    if (shadowDirty.current > 0) {
      gl.shadowMap.needsUpdate = true
      shadowDirty.current--
    }
  })

  const env = ENV[time]
  const lamp = (i, k) => (el) => { if (el) { el.userData.k = k; lamps.current[i] = el } }

  return (
    <>
      <fog attach="fog" args={['#e9c3a1', 90, 720]} />
      <Sky ref={sky} distance={450000} mieCoefficient={0.006} mieDirectionalG={0.86} />
      <Stars ref={stars} radius={420} depth={80} count={2500} factor={9} saturation={0} fade speed={0.4} />
      <directionalLight
        ref={sun}
        castShadow
        shadow-mapSize={mobile ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.035}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-camera-near={1}
        shadow-camera-far={180}
      />
      <hemisphereLight ref={hemi} />
      {/* soft skylight pouring through the glass façade */}
      <rectAreaLight ref={fill} position={[-7, 2.1, 2.55]} width={11} height={3.4} color="#fff1df" />
      <pointLight ref={lamp(0, 1.4)} position={[-7, 2.75, -2.3]} color="#ffbf7a" distance={11} decay={2} />
      <pointLight ref={lamp(1, 1)} position={[-2.85, 2.2, -4.5]} color="#ffbf7a" distance={8} decay={2} />
      <pointLight ref={lamp(2, 1.1)} position={[2, 2.6, -0.75]} color="#ffc68a" distance={10} decay={2} />
      <pointLight ref={lamp(3, 1.2)} position={[13, 2.6, 8]} color="#ffc68a" distance={10} decay={2} />
      <pointLight ref={lamp(4, 0.8)} position={[9, 3.1, 4.2]} color="#ffc68a" distance={8} decay={2} />
      <Environment key={time} resolution={128} frames={1}>
        <Lightformer form="rect" intensity={env.i * 2} color={env.top} position={[0, 20, 0]} rotation-x={Math.PI / 2} scale={[40, 40, 1]} />
        <Lightformer form="rect" intensity={env.i * 1.5} color={env.a} position={[-30, 6, 10]} rotation-y={Math.PI / 2} scale={[40, 10, 1]} />
        <Lightformer form="rect" intensity={env.i} color={env.b} position={[30, 6, -10]} rotation-y={-Math.PI / 2} scale={[40, 10, 1]} />
        <Lightformer form="rect" intensity={env.i * 0.8} color={env.a} position={[0, 4, 40]} scale={[60, 8, 1]} />
      </Environment>
    </>
  )
}
