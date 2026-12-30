const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const Heart = ({ filled }) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'}><path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.500 9C20.500 15 12 20 12 20Z" /></svg>
)
export const Arrow = ({ back }) => (
  <svg {...base} style={back ? { transform: 'scaleX(-1)' } : undefined}><path d="M4 12h16M14 6l6 6-6 6" /></svg>
)
export const WhatsAppIcon = () => (
  <svg {...base} width="28" height="28"><path d="M4 20l1.200-4.100A8.300 8.300 0 1 1 8.300 19Z" /><path d="M9 8.300c-.6 2.900 3.500 7 6.500 6.600l.8-1.600-2-1.200-.9.800c-1-.4-1.900-1.300-2.300-2.300l.8-.9-1.200-2Z" /></svg>
)
