const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const Sun = () => (<svg {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>)
export const Sunset = () => (<svg {...base}><path d="M17 18a5 5 0 0 0-10 0" /><path d="M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M16 5l-4 4-4-4" /></svg>)
export const Moon = () => (<svg {...base}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>)
export const Palette = () => (<svg {...base}><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 22z" /><circle cx="7.5" cy="10.5" r="1.2" /><circle cx="12" cy="7" r="1.2" /><circle cx="16.5" cy="10.5" r="1.2" /></svg>)
export const Close = () => (<svg {...base}><path d="M18 6 6 18M6 6l12 12" /></svg>)
export const Cube = () => (<svg {...base}><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" /><path d="M3.3 7 12 12l8.7-5M12 22V12" /></svg>)
export const Orbit = () => (<svg {...base}><ellipse cx="12" cy="12" rx="10" ry="4" /><circle cx="12" cy="12" r="2.5" /></svg>)
export const Walk = () => (<svg {...base}><rect x="3" y="7" width="18" height="11" rx="2" /><path d="M7 11h.01M11 11h.01M15 11h.01M8 15h8" /></svg>)
export const Pointer = () => (<svg {...base}><circle cx="12" cy="17" r="4" /><path d="M12 13V3M9 6l3-3 3 3" /></svg>)
export const Arrow = () => (<svg {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>)
export const Logo = () => (
  <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M18 54V30a14 14 0 0 1 28 0v24" fill="none" stroke="var(--accent-light)" strokeWidth="4" />
    <path d="M26 54V34a6 6 0 0 1 12 0v20" fill="none" stroke="currentColor" strokeWidth="3" />
    <circle cx="32" cy="20" r="2.6" fill="var(--tile)" />
  </svg>
)
