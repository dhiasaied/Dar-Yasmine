import * as THREE from 'three'

// All textures are painted procedurally on canvases at start-up: nothing is
// downloaded, so the scene can render on the very first frame.

export function rng(seed = 1) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function canvas(w, h = w) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function toTexture(c, { srgb = true, repeat = [1, 1] } = {}) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat[0], repeat[1])
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.anisotropy = 8
  return t
}

const hex = (c) => '#' + new THREE.Color(c).getHexString()
function shade(color, amount) {
  const c = new THREE.Color(color)
  if (amount > 0) c.lerp(new THREE.Color('#ffffff'), amount)
  else c.lerp(new THREE.Color('#000000'), -amount)
  return hex(c)
}

export function plasterTexture() {
  const c = canvas(256)
  const g = c.getContext('2d')
  const r = rng(7)
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 60; i++) {
    const x = r() * 256, y = r() * 256, rad = 20 + r() * 50
    const grd = g.createRadialGradient(x, y, 0, x, y, rad)
    grd.addColorStop(0, `rgba(170,150,120,${0.025 + r() * 0.03})`)
    grd.addColorStop(1, 'rgba(170,150,120,0)')
    g.fillStyle = grd
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2)
  }
  for (let i = 0; i < 5000; i++) {
    g.fillStyle = `rgba(90,80,70,${r() * 0.05})`
    g.fillRect(r() * 256, r() * 256, 1, 1)
  }
  return toTexture(c)
}

export function stoneTexture() {
  // Travertine slabs, 4 x 4 per tile (one tile = 2.4 m)
  const S = 512, n = 4, cell = S / n
  const c = canvas(S)
  const g = c.getContext('2d')
  const r = rng(3)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const k = 0.93 + r() * 0.1
      g.fillStyle = `rgb(${232 * k | 0},${220 * k | 0},${200 * k | 0})`
      g.fillRect(i * cell, j * cell, cell, cell)
      for (let v = 0; v < 14; v++) {
        g.strokeStyle = `rgba(160,130,95,${0.05 + r() * 0.08})`
        g.lineWidth = 0.5 + r() * 1.5
        const y = j * cell + r() * cell
        g.beginPath()
        g.moveTo(i * cell, y)
        g.bezierCurveTo(i * cell + cell * 0.3, y + (r() - 0.5) * 8, i * cell + cell * 0.7, y + (r() - 0.5) * 8, i * cell + cell, y + (r() - 0.5) * 6)
        g.stroke()
      }
      for (let p = 0; p < 30; p++) {
        g.fillStyle = `rgba(120,95,70,${0.15 + r() * 0.2})`
        g.beginPath()
        g.ellipse(i * cell + r() * cell, j * cell + r() * cell, 0.6 + r() * 2.4, 0.4 + r(), 0, 0, Math.PI * 2)
        g.fill()
      }
    }
  }
  g.strokeStyle = 'rgba(150,130,105,0.55)'
  g.lineWidth = 2
  for (let i = 0; i <= n; i++) {
    g.beginPath(); g.moveTo(i * cell, 0); g.lineTo(i * cell, S); g.stroke()
    g.beginPath(); g.moveTo(0, i * cell); g.lineTo(S, i * cell); g.stroke()
  }
  return toTexture(c)
}

export function woodTexture() {
  const S = 512
  const c = canvas(S)
  const g = c.getContext('2d')
  const r = rng(11)
  const planks = 6, pw = S / planks
  for (let p = 0; p < planks; p++) {
    const k = 0.85 + r() * 0.25
    g.fillStyle = `rgb(${156 * k | 0},${104 * k | 0},${64 * k | 0})`
    g.fillRect(p * pw, 0, pw, S)
    for (let l = 0; l < 26; l++) {
      g.strokeStyle = `rgba(70,40,20,${0.06 + r() * 0.12})`
      g.lineWidth = 0.6 + r() * 1.6
      const x0 = p * pw + r() * pw
      g.beginPath()
      g.moveTo(x0, 0)
      for (let y = 0; y <= S; y += 32) g.lineTo(x0 + Math.sin(y * 0.02 + l) * 2.5 + (r() - 0.5) * 1.5, y)
      g.stroke()
    }
    g.fillStyle = 'rgba(40,22,10,0.5)'
    g.fillRect(p * pw, 0, 1.5, S)
  }
  return toTexture(c)
}

export function gravelTexture() {
  const S = 256
  const c = canvas(S)
  const g = c.getContext('2d')
  const r = rng(21)
  g.fillStyle = '#c9b18d'
  g.fillRect(0, 0, S, S)
  for (let i = 0; i < 9000; i++) {
    const k = r()
    g.fillStyle = k < 0.33 ? 'rgba(235,220,195,0.6)' : k < 0.66 ? 'rgba(150,125,95,0.45)' : 'rgba(185,160,125,0.6)'
    g.fillRect(r() * S, r() * S, 1 + r() * 2.5, 1 + r() * 2.5)
  }
  return toTexture(c)
}

export function mosaicTexture() {
  const S = 256, n = 16, cell = S / n
  const c = canvas(S)
  const g = c.getContext('2d')
  const r = rng(5)
  g.fillStyle = '#e8f3f2'
  g.fillRect(0, 0, S, S)
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = r()
    g.fillStyle = k < 0.5 ? '#8fd0d6' : k < 0.8 ? '#6cbcc8' : k < 0.95 ? '#b7e3e3' : '#ffffff'
    g.fillRect(i * cell + 1, j * cell + 1, cell - 2, cell - 2)
  }
  return toTexture(c)
}

export function louverTexture() {
  const c = canvas(64, 256)
  const g = c.getContext('2d')
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, 64, 256)
  for (let y = 0; y < 256; y += 16) {
    const grd = g.createLinearGradient(0, y, 0, y + 16)
    grd.addColorStop(0, '#ffffff')
    grd.addColorStop(0.7, '#cfcfcf')
    grd.addColorStop(1, '#6a6a6a')
    g.fillStyle = grd
    g.fillRect(4, y, 56, 16)
  }
  g.fillStyle = '#e6e6e6'
  g.fillRect(0, 0, 4, 256)
  g.fillRect(60, 0, 4, 256)
  return toTexture(c)
}

// Tileable normal map built from integer-frequency sine waves.
export function waterNormals(seed = 1) {
  const S = 256
  const c = canvas(S)
  const g = c.getContext('2d')
  const img = g.createImageData(S, S)
  const r = rng(seed)
  const waves = Array.from({ length: 9 }, () => ({
    kx: Math.round((r() - 0.5) * 14) || 1,
    ky: Math.round((r() - 0.5) * 14) || 2,
    a: 0.4 + r(),
    p: r() * Math.PI * 2,
  }))
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S
      let dx = 0, dy = 0
      for (const w of waves) {
        const cs = Math.cos(Math.PI * 2 * (w.kx * u + w.ky * v) + w.p) * w.a
        dx += cs * w.kx
        dy += cs * w.ky
      }
      const nx = -dx * 0.06, ny = -dy * 0.06, nz = 1
      const l = Math.hypot(nx, ny, nz)
      const i = (y * S + x) * 4
      img.data[i] = (nx / l * 0.5 + 0.5) * 255
      img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255
      img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255
      img.data[i + 3] = 255
    }
  }
  g.putImageData(img, 0, 0)
  return toTexture(c, { srgb: false })
}

export function frondTexture() {
  const W = 256, H = 64
  const c = canvas(W, H)
  const g = c.getContext('2d')
  g.clearRect(0, 0, W, H)
  g.lineCap = 'round'
  for (let x = 6; x < W - 4; x += 5) {
    const t = x / W
    const len = (1 - t * 0.8) * 28 * Math.sin(Math.min(1, t * 6) * Math.PI * 0.5)
    g.strokeStyle = t < 0.5 ? '#4f6b2c' : '#5f7a33'
    g.lineWidth = 2.6
    g.beginPath(); g.moveTo(x, H / 2); g.lineTo(x + 10, H / 2 - len); g.stroke()
    g.beginPath(); g.moveTo(x, H / 2); g.lineTo(x + 10, H / 2 + len); g.stroke()
  }
  g.strokeStyle = '#7a6a3a'
  g.lineWidth = 3
  g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke()
  const t = toTexture(c)
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
  return t
}

// ---- Palette-driven textures (repainted when the user changes colours) ----

const kilimCanvas = typeof document !== 'undefined' ? canvas(512, 384) : null
export const kilimTexture = kilimCanvas ? toTexture(kilimCanvas) : null

export function paintKilim({ accent, fabric, tile }) {
  const g = kilimCanvas.getContext('2d')
  const W = 512, H = 384
  const cream = '#efe6d4'
  const deep = shade(accent, -0.45)
  g.fillStyle = shade(fabric, -0.08)
  g.fillRect(0, 0, W, H)
  // Borders
  g.fillStyle = deep
  g.fillRect(0, 0, W, 34); g.fillRect(0, H - 34, W, 34)
  g.fillStyle = tile
  for (let x = 0; x < W; x += 24) {
    g.beginPath(); g.moveTo(x, 34); g.lineTo(x + 12, 46); g.lineTo(x + 24, 34); g.fill()
    g.beginPath(); g.moveTo(x, H - 34); g.lineTo(x + 12, H - 46); g.lineTo(x + 24, H - 34); g.fill()
  }
  g.fillStyle = cream
  for (let x = 6; x < W; x += 24) { g.fillRect(x, 14, 12, 6); g.fillRect(x, H - 20, 12, 6) }
  // Field of lozenges
  const rows = 3, cols = 6
  const cw = W / cols, ch = (H - 110) / rows
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const cx = cw * (i + 0.5), cy = 55 + ch * (j + 0.5)
      const odd = (i + j) % 2
      g.fillStyle = odd ? deep : tile
      g.beginPath(); g.moveTo(cx, cy - ch * 0.46); g.lineTo(cx + cw * 0.42, cy); g.lineTo(cx, cy + ch * 0.46); g.lineTo(cx - cw * 0.42, cy); g.fill()
      g.fillStyle = cream
      g.beginPath(); g.moveTo(cx, cy - ch * 0.26); g.lineTo(cx + cw * 0.24, cy); g.lineTo(cx, cy + ch * 0.26); g.lineTo(cx - cw * 0.24, cy); g.fill()
      g.fillStyle = odd ? tile : accent
      g.beginPath(); g.moveTo(cx, cy - ch * 0.12); g.lineTo(cx + cw * 0.11, cy); g.lineTo(cx, cy + ch * 0.12); g.lineTo(cx - cw * 0.11, cy); g.fill()
    }
  }
  // Woven texture
  for (let y = 0; y < H; y += 3) {
    g.fillStyle = 'rgba(0,0,0,0.05)'
    g.fillRect(0, y, W, 1)
  }
  kilimTexture.needsUpdate = true
}

const zelligeCanvas = typeof document !== 'undefined' ? canvas(256) : null
export const zelligeTexture = zelligeCanvas ? toTexture(zelligeCanvas) : null

export function paintZellige({ accent, tile }) {
  const g = zelligeCanvas.getContext('2d')
  const S = 256, n = 4, cell = S / n
  g.fillStyle = '#f4efe6'
  g.fillRect(0, 0, S, S)
  const star = (cx, cy, rad, color) => {
    g.fillStyle = color
    for (let k = 0; k < 2; k++) {
      g.save(); g.translate(cx, cy); g.rotate(k * Math.PI / 4)
      g.fillRect(-rad * 0.7, -rad * 0.7, rad * 1.4, rad * 1.4)
      g.restore()
    }
  }
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= n; j++) {
      star(i * cell, j * cell, cell * 0.36, accent)
      star(i * cell, j * cell, cell * 0.18, '#f4efe6')
      star(i * cell, j * cell, cell * 0.1, tile)
      if (i < n && j < n) {
        const cx = (i + 0.5) * cell, cy = (j + 0.5) * cell
        g.fillStyle = tile
        g.beginPath(); g.moveTo(cx, cy - cell * 0.2); g.lineTo(cx + cell * 0.2, cy); g.lineTo(cx, cy + cell * 0.2); g.lineTo(cx - cell * 0.2, cy); g.fill()
        g.fillStyle = shade(accent, -0.35)
        g.fillRect(cx - 3, cy - 3, 6, 6)
      }
    }
  }
  g.strokeStyle = 'rgba(120,110,95,0.35)'
  g.lineWidth = 1
  for (let i = 0; i <= S; i += cell / 2) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, S); g.stroke()
    g.beginPath(); g.moveTo(0, i); g.lineTo(S, i); g.stroke()
  }
  zelligeTexture.needsUpdate = true
}
