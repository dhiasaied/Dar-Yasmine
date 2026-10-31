// One entry per scroll chapter. `cam` is where the camera rests while the
// chapter is on screen; the rig interpolates between them as you scroll.
// `camMobile` overrides the pose on portrait screens.
export const SECTIONS = [
  {
    id: 'home',
    nav: 'Residence',
    eyebrow: 'Sidi Bou Saïd · Tunisia',
    title: 'Dar Yasmine',
    body: 'A contemporary Mediterranean villa on the cliffs above the Gulf of Tunis — whitewashed volumes, cobalt shutters and an infinity pool that meets the horizon.',
    stats: [
      ['680 m²', 'Living space'],
      ['5', 'Suites'],
      ['2,400 m²', 'Clifftop plot'],
      ['14 m', 'Infinity pool'],
    ],
    cam: { pos: [29, 12.5, 34], target: [-9, 0.5, 1] },
    camMobile: { pos: [30, 15, 46], target: [-1, 0, 0] },
  },
  {
    id: 'facade',
    nav: 'Architecture',
    eyebrow: '01 — The Threshold',
    title: 'A door painted the colour of the sea',
    body: 'A horseshoe arch frames a hand-studded cedar door, set into limestone and lime plaster. Above it, a white qubba dome catches the last light of the day — a quiet nod to the medina, drawn with a modern hand.',
    cam: { pos: [5.2, 1.85, 10.6], target: [7.9, 2.15, 2.6] },
    camMobile: { pos: [6.2, 2.0, 12.5], target: [9.3, 2.3, 2.6] },
  },
  {
    id: 'courtyard',
    nav: 'Courtyard',
    eyebrow: '02 — Wast ed-Dar',
    title: 'Life gathers around the courtyard',
    body: 'Every room opens onto the wast ed-dar, the open-air heart of the Tunisian home. A zellige fountain murmurs beneath a century-old olive tree while the arcade keeps the summer heat at bay.',
    cam: { pos: [2, 1.8, 5.3], target: [2, 1.3, -3] },
    camMobile: { pos: [2, 1.9, 5.6], target: [2, 1.4, -3] },
  },
  {
    id: 'interior',
    nav: 'Interiors',
    eyebrow: '03 — The Living Pavilion',
    title: 'Living, unframed',
    body: 'Seven metres of glass slide into the walls, turning the salon into a loggia. Cedar beams, travertine floors, a Kairouan kilim and brass lanterns from the souks of the medina.',
    cam: { pos: [-2.6, 1.75, 1.9], target: [-8.5, 1.2, -4.6] },
    camMobile: { pos: [-2.4, 1.8, 2.3], target: [-8, 1.2, -4.2] },
  },
  {
    id: 'atelier',
    nav: 'Atelier',
    eyebrow: '04 — The Atelier',
    title: 'Make it yours',
    body: 'Choose the colours of the house. Shutters, upholstery, whitewash and ceramics update in real time — and so does this site.',
    customizer: true,
    cam: { pos: [-4.4, 1.55, 0.6], target: [-7.3, 0.7, -3.8] },
    camMobile: { pos: [-4.2, 1.7, 1.4], target: [-7.3, 0.7, -3.8] },
  },
  {
    id: 'terrace',
    nav: 'Terrace',
    eyebrow: '05 — The Horizon',
    title: 'Where the pool meets the Gulf',
    body: 'A fourteen-metre infinity pool spills over the cliff edge towards Bou Kornine. Travertine decks, a jasmine pergola and loungers made for long Mediterranean evenings.',
    cam: { pos: [-15.5, 3.3, 12.6], target: [-0.5, -0.2, 6.6] },
    camMobile: { pos: [-16.5, 4.4, 15], target: [-1, -0.3, 6.5] },
  },
  {
    id: 'contact',
    nav: 'Contact',
    eyebrow: '06 — Private Viewing',
    title: 'Visit Dar Yasmine',
    body: 'Viewings are arranged privately, in person or in this virtual tour with an advisor. Price on request.',
    contact: true,
    cam: { pos: [27, 25, 36], target: [-2, 0, 0] },
    camMobile: { pos: [30, 32, 48], target: [-2, 0, 0] },
  },
]

// Points of interest. `section` decides when they appear during the tour;
// in Explore mode they are all visible.
export const HOTSPOTS = [
  { id: 'door', section: 1, position: [9, 1.5, 3.35], title: 'Studded cedar door', text: 'Hand-forged nail heads trace a traditional pattern across solid cedar. The blue is mixed on site, like in the village above.' },
  { id: 'dome', section: 1, position: [9, 6.6, -2], title: 'The qubba', text: 'A lime-plastered dome crowns the entrance hall, keeping it cool and filling it with soft light.' },
  { id: 'shutters', section: 1, position: [11.6, 2.6, 3.35], title: 'Moucharabieh shutters', text: 'Louvred shutters and wrought-iron grilles filter the sun while letting the sea breeze through.', recolor: 'accent' },
  { id: 'fountain', section: 2, position: [2, 1.15, -0.75], title: 'Zellige fountain', text: 'Glazed tiles from Nabeul, cut and set by hand into an octagonal basin.', recolor: 'tile' },
  { id: 'olive', section: 2, position: [4.1, 2.9, 1.9], title: 'Century olive tree', text: 'Transplanted from a grove near Sfax, it shades the courtyard through the afternoon.' },
  { id: 'arcade', section: 2, position: [-0.2, 2.9, -4.5], title: 'The arcade', text: 'Round arches on slender piers — a shaded gallery linking every wing of the house.' },
  { id: 'kilim', section: 3, position: [-7, 0.15, -1.6], title: 'Kairouan kilim', text: 'Hand-woven wool in the geometric tradition of Kairouan. Its colours follow your palette.', recolor: 'fabric' },
  { id: 'lantern', section: 3, position: [-2.8, 2.8, -3.6], title: 'Brass lanterns', text: 'Pierced brass from the souk of Tunis casts a pattern of light across the dining table.' },
  { id: 'ceiling', section: 3, position: [-9.5, 4.05, -1], title: 'Cedar ceiling', text: 'Exposed cedar beams over a timber ceiling, oiled to a warm honey tone.' },
  { id: 'sofa', section: 4, position: [-7, 1.05, -4.4], title: 'Linen sofa', text: 'Low and deep in the Tunisian manner. Try another upholstery colour.', recolor: 'fabric' },
  { id: 'cushions', section: 4, position: [-9.3, 0.95, -2.4], title: 'Painted accents', text: 'Cushions, frames and grilles share one painted accent colour.', recolor: 'accent' },
  { id: 'pool', section: 5, position: [-2, 0.4, 9.9], title: 'Infinity edge', text: 'The water spills over a hidden weir, so the pool seems to pour straight into the Gulf of Tunis.' },
  { id: 'pergola', section: 5, position: [13, 3.6, 8], title: 'Jasmine pergola', text: 'Cedar slats on whitewashed piers, wrapped in jasmine and bougainvillea.' },
]

// Spots the Explore mode can teleport to.
export const VIEWPOINTS = [
  { id: 'living', label: 'Salon', pos: [-3.2, 1.65, 1.2], look: [-8, 1.2, -4] },
  { id: 'courtyard', label: 'Courtyard', pos: [0.1, 1.65, 1.9], look: [3.2, 1.1, -3.2] },
  { id: 'entrance', label: 'Entrance', pos: [9, 1.65, 7.5], look: [9, 2, 2] },
  { id: 'terrace', label: 'Pool deck', pos: [-11, 1.65, 4.2], look: [2, 0.8, 10] },
]
