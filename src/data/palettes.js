// Each palette drives both the 3D materials and the interface theme.
// accent  → painted shutters, doors, grilles, cushions and the UI accent
// fabric  → upholstery and the kilim field
// plaster → whitewash tint of every wall
// tile    → secondary ceramic / zellige tone
// ui      → interface surfaces
export const PALETTES = [
  {
    id: 'sidi-bou-said',
    name: 'Sidi Bou Saïd',
    note: 'Cobalt shutters on whitewash',
    colors: { accent: '#2160a8', fabric: '#e8dfcf', plaster: '#f7f3ec', tile: '#d9a441' },
    ui: { bg: '#0b1320', surface: '#111c2d', ink: '#f4efe6' },
  },
  {
    id: 'sahara',
    name: 'Sahara Dunes',
    note: 'Ochre, sand and caramel leather',
    colors: { accent: '#b5733a', fabric: '#cfae86', plaster: '#f4e8d7', tile: '#7c4a2b' },
    ui: { bg: '#18110b', surface: '#241a11', ink: '#f6eee3' },
  },
  {
    id: 'djerba',
    name: 'Djerba Olive',
    note: 'Olive groves and raw linen',
    colors: { accent: '#5d6b3a', fabric: '#dcd2b6', plaster: '#f3f0e6', tile: '#b07b3e' },
    ui: { bg: '#10130c', surface: '#1a1e13', ink: '#f1efe4' },
  },
  {
    id: 'carthage',
    name: 'Carthage Terracotta',
    note: 'Punic red with sea-green ceramics',
    colors: { accent: '#a5452d', fabric: '#e6cbac', plaster: '#f6ece1', tile: '#2f6d6a' },
    ui: { bg: '#190e0b', surface: '#261612', ink: '#f8eee6' },
  },
  {
    id: 'hammamet',
    name: 'Hammamet Nights',
    note: 'Deep teal, brass and charcoal',
    colors: { accent: '#125456', fabric: '#3a4850', plaster: '#ede7dd', tile: '#c99a3a' },
    ui: { bg: '#070d0e', surface: '#0f191a', ink: '#eef1ee' },
  },
]

export const SWATCHES = {
  accent: ['#2160a8', '#1b3f73', '#3d8fd1', '#125456', '#5d6b3a', '#b5733a', '#a5452d', '#2b2b2b'],
  fabric: ['#e8dfcf', '#cfae86', '#dcd2b6', '#e6cbac', '#3a4850', '#8d9a8a', '#b9867a', '#f2efe9'],
  plaster: ['#f7f3ec', '#ffffff', '#f4e8d7', '#efe6dc', '#ece4d4', '#e8eef2'],
  tile: ['#d9a441', '#7c4a2b', '#b07b3e', '#2f6d6a', '#c99a3a', '#1f3f6b', '#8b2f3a'],
}

export const COLOR_LABELS = {
  accent: 'Shutters & doors',
  fabric: 'Upholstery',
  plaster: 'Whitewash',
  tile: 'Ceramics',
}
