import * as THREE from 'three'
import gsap from 'gsap'
import {
  plasterTexture, stoneTexture, woodTexture, gravelTexture, mosaicTexture, louverTexture,
  waterNormals, frondTexture, kilimTexture, zelligeTexture, paintKilim, paintZellige,
} from './textures'

// Shared material library. Every mesh in the villa points at one of these,
// so a palette change is a handful of colour tweens rather than a re-render.

const std = (o) => new THREE.MeshStandardMaterial(o)

const plasterMap = plasterTexture()
const stoneMap = stoneTexture()
const woodMap = woodTexture()
const gravelMap = gravelTexture()
const louverMap = louverTexture()

export const seaNormals = waterNormals(4)
seaNormals.repeat.set(420, 110)
export const poolNormals = waterNormals(9)
poolNormals.repeat.set(3, 3)

export const M = {
  plaster: std({ color: '#f7f3ec', map: plasterMap, roughness: 0.94 }),
  plasterShade: std({ color: '#e7ddd0', map: plasterMap, roughness: 0.95 }),
  stone: std({ map: stoneMap, roughness: 0.72 }),
  stoneWarm: std({ color: '#e6cfa6', map: stoneMap, roughness: 0.8 }),
  wood: std({ map: woodMap, roughness: 0.62 }),
  woodDark: std({ color: '#7a5a44', map: woodMap, roughness: 0.55 }),
  accent: std({ color: '#2160a8', roughness: 0.5 }),
  accentLouver: std({ color: '#2160a8', map: louverMap, roughness: 0.55 }),
  fabric: std({ color: '#e8dfcf', roughness: 1 }),
  fabricDeep: std({ color: '#cfc4b1', roughness: 1 }),
  cushion: std({ color: '#2160a8', roughness: 0.95 }),
  tile: std({ color: '#d9a441', roughness: 0.35 }),
  zellige: std({ map: zelligeTexture, roughness: 0.25, metalness: 0.05 }),
  kilim: std({ map: kilimTexture, roughness: 1 }),
  brass: std({ color: '#c49a4a', metalness: 1, roughness: 0.32 }),
  iron: std({ color: '#1d1f22', metalness: 0.6, roughness: 0.5 }),
  leather: std({ color: '#9b6a3f', roughness: 0.6 }),
  ceramic: std({ color: '#f1ebe0', roughness: 0.3 }),
  terracotta: std({ color: '#b5643c', roughness: 0.85 }),
  glass: new THREE.MeshPhysicalMaterial({
    color: '#cfe4ea', metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.18,
    envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide,
  }),
  windowDark: std({ color: '#26313a', roughness: 0.08, metalness: 0.5, emissive: '#ffb469', emissiveIntensity: 0 }),
  gravel: std({ map: gravelMap, roughness: 1 }),
  rock: std({ color: '#a59e92', map: gravelMap, roughness: 1, flatShading: true }),
  lawn: std({ color: '#a7bb7c', map: gravelMap, roughness: 1 }),
  mosaic: std({ map: mosaicTexture(), roughness: 0.3 }),
  pool: std({
    color: '#3cb3c2', roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.78,
    normalMap: poolNormals, normalScale: new THREE.Vector2(0.35, 0.35), emissive: '#1fc7e0', emissiveIntensity: 0,
  }),
  sea: std({
    color: '#1a5a80', roughness: 0.3, metalness: 0.05,
    normalMap: seaNormals, normalScale: new THREE.Vector2(0.1, 0.1),
  }),
  bark: std({ color: '#7d6d5c', roughness: 1, flatShading: true }),
  olive: std({ color: '#98a978', roughness: 0.9, flatShading: true }),
  oliveDark: std({ color: '#75875a', roughness: 0.9, flatShading: true }),
  cypress: std({ color: '#334a2b', roughness: 0.95, flatShading: true }),
  palmTrunk: std({ color: '#8a7354', roughness: 1, flatShading: true }),
  frond: std({ map: frondTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 }),
  dates: std({ color: '#c46d24', roughness: 0.6 }),
  bougainvillea: std({ color: '#c42b78', roughness: 0.85, flatShading: true }),
  leaf: std({ color: '#557a3a', roughness: 0.85, flatShading: true }),
  jasmine: std({ color: '#ffffff', roughness: 0.8, emissive: '#ffffff', emissiveIntensity: 0.05 }),
  lampGlow: new THREE.MeshBasicMaterial({ color: '#ffd59a', toneMapped: false }),
  hills: std({ color: '#8b9a83', roughness: 1, flatShading: true }),
  village: std({ color: '#f3efe8', map: plasterMap, roughness: 0.95 }),
  black: std({ color: '#141414', roughness: 0.4, metalness: 0.4 }),
}

// The sea texture scrolls slowly; called from the scene loop.
export function animateWater(dt) {
  seaNormals.offset.x += dt * 0.004
  seaNormals.offset.y += dt * 0.0025
  poolNormals.offset.x -= dt * 0.03
  poolNormals.offset.y += dt * 0.017
}

const tmp = new THREE.Color()
function tweenColor(material, value, duration = 0.9) {
  tmp.set(value)
  gsap.to(material.color, { r: tmp.r, g: tmp.g, b: tmp.b, duration, ease: 'power2.out', overwrite: true })
}

export function applyColors(colors, instant = false) {
  const d = instant ? 0 : 0.9
  tweenColor(M.accent, colors.accent, d)
  tweenColor(M.accentLouver, colors.accent, d)
  tweenColor(M.cushion, colors.accent, d)
  tweenColor(M.fabric, colors.fabric, d)
  tweenColor(M.fabricDeep, new THREE.Color(colors.fabric).multiplyScalar(0.82), d)
  tweenColor(M.plaster, colors.plaster, d)
  tweenColor(M.village, colors.plaster, d)
  tweenColor(M.plasterShade, new THREE.Color(colors.plaster).multiplyScalar(0.9), d)
  tweenColor(M.tile, colors.tile, d)
  paintKilim(colors)
  paintZellige(colors)
}
