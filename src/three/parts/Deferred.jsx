import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

// Mounts its children a few frames after the first render, so the opening
// shot appears as fast as possible and off-screen detail streams in after.
export default function Deferred({ frames = 1, children }) {
  const [ready, setReady] = useState(false)
  const count = useRef(0)
  useFrame(() => {
    if (!ready && ++count.current > frames) setReady(true)
  })
  return ready ? children : null
}
