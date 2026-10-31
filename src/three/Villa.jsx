import { useLayoutEffect, useRef } from 'react'
import Deferred from './parts/Deferred'
import { sceneRefs } from '../store'
import Structure from './house/Structure'
import Interior from './house/Interior'
import { CourtyardGarden, Terrace, Landscape } from './house/Outdoor'

// Everything walkable / collidable lives under one group so the explore
// controllers and hotspot occlusion can raycast against it.
export default function Villa() {
  const ref = useRef()
  useLayoutEffect(() => {
    sceneRefs.colliders = ref.current
    return () => { sceneRefs.colliders = null }
  }, [])
  return (
    <group ref={ref}>
      <Structure />
      <Deferred>
        <Interior />
      </Deferred>
      <CourtyardGarden />
      <Terrace />
      <Landscape />
    </group>
  )
}
