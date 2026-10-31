import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import gsap from 'gsap'
import { sceneRefs, useStore } from '../store'
import { VIEWPOINTS } from '../data/sections'

// A teleport request from the UI, consumed by the first-person controller.
export const teleport = { pending: null }

const EYE = 1.65
const ORBIT_TARGET = new THREE.Vector3(0, 1.5, 0)

export default function ExploreControls() {
  const nav = useStore((s) => s.nav)
  return nav === 'orbit' ? <Orbit /> : <FirstPerson nav={nav} />
}

function Orbit() {
  const { camera } = useThree()
  const controls = useRef()
  useEffect(() => {
    // From eye level, rise to a vantage point before handing over to orbit.
    if (camera.position.y < 6 || camera.position.length() > 70) {
      const from = camera.position.clone()
      const to = new THREE.Vector3(24, 13, 30)
      const st = { t: 0 }
      gsap.to(st, {
        t: 1, duration: 1.6, ease: 'power3.inOut',
        onUpdate: () => {
          camera.position.lerpVectors(from, to, st.t)
          controls.current?.update()
        },
      })
    }
  }, [camera])
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={ORBIT_TARGET}
      enableDamping
      dampingFactor={0.06}
      minDistance={5}
      maxDistance={75}
      maxPolarAngle={Math.PI * 0.47}
      rotateSpeed={0.6}
    />
  )
}

// WASD walking with pointer-lock look ('walk') or click-to-walk with drag look ('point').
function FirstPerson({ nav }) {
  const { camera, gl } = useThree()
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const keys = useRef({})
  const drag = useRef(null)
  const ndc = useRef(new THREE.Vector2(9, 9))
  const marker = useRef()
  const flying = useRef(false)
  const frame = useRef(0)
  const t = useMemo(() => ({
    ray: new THREE.Raycaster(), v: new THREE.Vector3(), fwd: new THREE.Vector3(), right: new THREE.Vector3(),
    move: new THREE.Vector3(), origin: new THREE.Vector3(), normal: new THREE.Vector3(), q: new THREE.Quaternion(),
  }), [])

  const flyTo = (pos, look) => {
    flying.current = true
    const target = new THREE.Vector3(...pos)
    const lookAt = look ? new THREE.Vector3(...look) : null
    let yaw = euler.current.y, pitch = euler.current.x
    if (lookAt) {
      const d = lookAt.clone().sub(target)
      yaw = Math.atan2(-d.x, -d.z)
      pitch = Math.atan2(d.y, Math.hypot(d.x, d.z))
      // shortest rotation
      while (yaw - euler.current.y > Math.PI) yaw -= Math.PI * 2
      while (yaw - euler.current.y < -Math.PI) yaw += Math.PI * 2
    }
    const dist = camera.position.distanceTo(target)
    gsap.to(camera.position, { x: target.x, y: target.y, z: target.z, duration: THREE.MathUtils.clamp(dist / 4, 0.6, 2.2), ease: 'power2.inOut', overwrite: true, onComplete: () => { flying.current = false } })
    gsap.to(euler.current, { x: pitch, y: yaw, duration: 1.2, ease: 'power2.inOut', overwrite: true })
  }

  useEffect(() => {
    euler.current.setFromQuaternion(camera.quaternion, 'YXZ')
    euler.current.z = 0
    const inside = Math.abs(camera.position.x) < 30 && camera.position.z < 11 && camera.position.z > -20
    if (camera.position.y > 3 || !inside) {
      const v = VIEWPOINTS[0]
      flyTo(v.pos, v.look)
    }
    const el = gl.domElement
    const onDown = (e) => {
      drag.current = { x: e.clientX, y: e.clientY, moved: 0 }
    }
    const look = (dx, dy) => {
      euler.current.y -= dx * 0.0032
      euler.current.x = THREE.MathUtils.clamp(euler.current.x - dy * 0.0032, -1.3, 1.3)
    }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      ndc.current.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      if (document.pointerLockElement === el) return look(e.movementX, e.movementY)
      if (drag.current) {
        const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y
        drag.current.moved += Math.abs(dx) + Math.abs(dy)
        drag.current.x = e.clientX
        drag.current.y = e.clientY
        look(-dx * 0.9, -dy * 0.9)
      }
    }
    const onUp = (e) => {
      const d = drag.current
      drag.current = null
      if (!d || d.moved > 6) return
      if (nav === 'walk' && document.pointerLockElement !== el) {
        el.requestPointerLock?.()
        return
      }
      if (nav === 'point') {
        const r = el.getBoundingClientRect()
        ndc.current.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
        const hit = floorHit()
        if (hit) {
          // stop half a metre short so we never end up nose-to-wall
          t.v.set(hit.x - camera.position.x, 0, hit.z - camera.position.z)
          const len = t.v.length()
          if (len > 0.8) hit.addScaledVector(t.v.normalize(), -0.5)
          flyTo([hit.x, hit.y + EYE, hit.z])
        }
      }
    }
    const onKey = (e) => {
      if (e.target instanceof HTMLInputElement) return
      keys.current[e.code] = e.type === 'keydown'
    }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKey)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKey)
      if (document.pointerLockElement === el) document.exitPointerLock()
    }
  }, [nav]) // eslint-disable-line

  function floorHit() {
    if (!sceneRefs.colliders) return null
    t.ray.setFromCamera(ndc.current, camera)
    t.ray.far = 40
    const hits = t.ray.intersectObject(sceneRefs.colliders, true)
    for (const h of hits) {
      if (!h.object.visible || !h.face) continue
      t.normal.copy(h.face.normal).transformDirection(h.object.matrixWorld)
      if (t.normal.y < 0.6) return null
      if (h.point.y > 1.2 || h.point.y < -0.3) return null
      return h.point
    }
    return null
  }

  function blocked(dir, dist) {
    if (!sceneRefs.colliders) return false
    for (const h of [-1.2, -0.45]) {
      t.origin.copy(camera.position)
      t.origin.y += h
      t.ray.set(t.origin, dir)
      t.ray.far = dist + 0.35
      const hit = t.ray.intersectObject(sceneRefs.colliders, true)[0]
      if (hit) return true
    }
    return false
  }

  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    if (teleport.pending) {
      const v = teleport.pending
      teleport.pending = null
      flyTo(v.pos, v.look)
    }
    camera.quaternion.setFromEuler(euler.current)

    // keyboard movement
    const k = keys.current
    const f = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0)
    const s = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0)
    if ((f || s) && !flying.current) {
      t.fwd.set(-Math.sin(euler.current.y), 0, -Math.cos(euler.current.y))
      t.right.set(-t.fwd.z, 0, t.fwd.x)
      t.move.copy(t.fwd).multiplyScalar(f).addScaledVector(t.right, s).normalize()
      const step = (k.ShiftLeft || k.ShiftRight ? 5 : 2.6) * dt
      // slide along walls: try full move, then each axis
      const tryAxis = (x, z) => {
        if (!x && !z) return
        t.v.set(x, 0, z)
        const len = t.v.length()
        t.v.normalize()
        if (!blocked(t.v, len)) camera.position.addScaledVector(t.v, len)
      }
      t.v.copy(t.move)
      if (!blocked(t.v, step)) camera.position.addScaledVector(t.move, step)
      else {
        tryAxis(t.move.x * step, 0)
        tryAxis(0, t.move.z * step)
      }
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -32, 32)
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -22, 10.7)
      camera.position.y += (EYE - camera.position.y) * Math.min(1, dt * 6)
    }

    // floor marker for point & walk
    if (marker.current) {
      frame.current++
      if (nav === 'point' && frame.current % 2 === 0) {
        const hit = floorHit()
        marker.current.visible = !!hit
        if (hit) marker.current.position.set(hit.x, hit.y + 0.02, hit.z)
      } else if (nav !== 'point') marker.current.visible = false
    }
  })

  return (
    <mesh ref={marker} rotation-x={-Math.PI / 2} visible={false} renderOrder={10}>
      <ringGeometry args={[0.22, 0.3, 40]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.85} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
