import { create } from 'zustand'
import { PALETTES } from './data/palettes'

// Continuous scroll progress lives outside React so the camera can read it
// every frame without re-rendering anything.
export const scrollState = { progress: 0 }

// Shared references to scene objects that controllers need to raycast against.
export const sceneRefs = { colliders: null }

const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export const useStore = create((set) => ({
  section: 0,
  setSection: (section) => set({ section }),

  hotspot: null,
  setHotspot: (hotspot) => set({ hotspot }),

  // 'tour' = scroll-driven cinematic, 'explore' = free navigation
  mode: 'tour',
  setMode: (mode) => set({ mode, hotspot: null }),
  nav: isTouch ? 'point' : 'orbit', // explore sub-mode: orbit | walk | point
  setNav: (nav) => set({ nav }),
  isTouch,

  time: 'golden',
  setTime: (time) => set({ time }),

  paletteId: PALETTES[0].id,
  colors: { ...PALETTES[0].colors },
  ui: { ...PALETTES[0].ui },
  applyPalette: (id) => {
    const p = PALETTES.find((x) => x.id === id)
    if (p) set({ paletteId: id, colors: { ...p.colors }, ui: { ...p.ui } })
  },
  setColor: (key, value) => set((s) => ({ paletteId: 'custom', colors: { ...s.colors, [key]: value } })),

  panelOpen: false,
  setPanelOpen: (panelOpen) => set({ panelOpen }),
}))
