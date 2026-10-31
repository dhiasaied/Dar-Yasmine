import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { SECTIONS } from '../data/sections'
import { scrollState, useStore } from '../store'

const curve = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal')

// Ease each segment so the camera lingers on every chapter and travels in between.
const DWELL = 0.16
function dwell(f) {
  const t = THREE.MathUtils.clamp((f - DWELL) / (1 - DWELL * 2), 0, 1)
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Scroll-driven cinematic camera used in Tour mode.
export default function CameraRig() {
  const { camera, size } = useThree()
  const mode = useStore((s) => s.mode)
  const paths = useMemo(() => ({
    wide: { pos: curve(SECTIONS.map((s) => s.cam.pos)), target: curve(SECTIONS.map((s) => s.cam.target)) },
    tall: {
      pos: curve(SECTIONS.map((s) => (s.camMobile || s.cam).pos)),
      target: curve(SECTIONS.map((s) => (s.camMobile || s.cam).target)),
    },
  }), [])
  const look = useRef(new THREE.Vector3(-3.5, 2.2, 0))
  const pointer = useRef({ x: 0, y: 0, sx: 0, sy: 0 })
  const intro = useRef({ k: 1 })
  const viewKey = useRef('')
  const tmp = useMemo(() => ({ pos: new THREE.Vector3(), target: new THREE.Vector3(), offset: new THREE.Vector3(14, 9, 22), right: new THREE.Vector3() }), [])

  // Opening drift-in: the scene is rendered immediately and glides into place.
  useEffect(() => {
    gsap.to(intro.current, { k: 0, duration: 3.2, ease: 'power3.out', delay: 0.05 })
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Re-sync the look-at point when coming back from Explore mode.
  useEffect(() => {
    if (mode !== 'tour') {
      camera.clearViewOffset()
      viewKey.current = ''
      return
    }
    const dir = new THREE.Vector3()
    camera.getWorldDirection(dir)
    look.current.copy(camera.position).addScaledVector(dir, 8)
  }, [mode, camera])

  useFrame((_, dt) => {
    if (mode !== 'tour') return
    const portrait = size.width < size.height * 0.95
    const path = portrait ? paths.tall : paths.wide

    // On portrait screens the copy sits at the bottom, so shift the
    // projection centre up and keep the subject in the clear upper half.
    const key = `${size.width}x${size.height}x${portrait}`
    if (viewKey.current !== key) {
      viewKey.current = key
      if (portrait) camera.setViewOffset(size.width, size.height, 0, size.height * 0.17, size.width, size.height)
      else camera.clearViewOffset()
    }
    const n = SECTIONS.length
    const p = THREE.MathUtils.clamp(scrollState.progress, 0, n - 1)
    const i = Math.min(Math.floor(p), n - 2)
    const t = (i + dwell(p - i)) / (n - 1)
    path.pos.getPoint(t, tmp.pos)
    path.target.getPoint(t, tmp.target)
    tmp.pos.addScaledVector(tmp.offset, intro.current.k)

    // gentle parallax that follows the pointer
    const ptr = pointer.current
    ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 3)
    ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 3)
    tmp.right.subVectors(tmp.target, tmp.pos).cross(camera.up).normalize()
    const amp = Math.min(1.2, tmp.pos.distanceTo(tmp.target) * 0.035)
    tmp.target.addScaledVector(tmp.right, ptr.sx * amp)
    tmp.target.y -= ptr.sy * amp * 0.5

    const k = 1 - Math.exp(-dt * 4)
    camera.position.lerp(tmp.pos, k)
    look.current.lerp(tmp.target, k)
    camera.lookAt(look.current)

    const fov = portrait ? 62 : size.width < 1100 ? 46 : 40
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov += (fov - camera.fov) * k
      camera.updateProjectionMatrix()
    }
  })

  return null
}
