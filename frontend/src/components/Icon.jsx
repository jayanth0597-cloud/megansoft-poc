// Simple line icons (no external icon library needed).
const paths = {
  code: <><path d="M8 7l-5 5 5 5" /><path d="M16 7l5 5-5 5" /><path d="M14 4l-4 16" /></>,
  cloud: <path d="M7 18a5 5 0 01-.7-9.95A6 6 0 0118 9a4.5 4.5 0 01-.5 9z" />,
  data: <><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
  link: <><path d="M10 14a4.5 4.5 0 006.4 0l3-3a4.5 4.5 0 00-6.4-6.4l-1 1" /><path d="M14 10a4.5 4.5 0 00-6.4 0l-3 3a4.5 4.5 0 006.4 6.4l1-1" /></>,
  gov: <><path d="M3 10l9-6 9 6" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" /><path d="M3 20h18" /></>,
  people: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 4.5a3.5 3.5 0 010 7M18.5 14.8c1.7.8 2.7 2.6 3 5.2" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></>,
  shield: <><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" /><path d="M9 12l2 2 4-4" /></>,
  chart: <><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  car: <><path d="M5 16l1.5-5a2 2 0 012-1.4h7a2 2 0 012 1.4L19 16" /><rect x="3" y="16" width="18" height="4" rx="1.5" /><circle cx="7" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  phone: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6.5 15h4" /></>,
  health: <><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0112 6.6a4.8 4.8 0 019 2.2c0 6.2-9 11.7-9 11.7z" /><path d="M6.5 12h3l1.5-3 2 5 1.5-2h3" /></>,
  signal: <><path d="M12 11v10M8.5 21h7" /><circle cx="12" cy="9" r="2" /><path d="M7.8 13.2a6 6 0 010-8.4M16.2 4.8a6 6 0 010 8.4M5 16a10 10 0 010-14M19 2a10 10 0 010 14" /></>,
  cart: <><path d="M2.5 4h3l2.3 11h10l2.2-8H6.3" /><circle cx="9" cy="19.5" r="1.5" /><circle cx="16.5" cy="19.5" r="1.5" /></>,
  up: <path d="M6 15l6-6 6 6" />,
  chevron: <path d="M9 6l6 6-6 6" />,
  down: <path d="M6 9l6 6 6-6" />,
}

export default function Icon({ name, size = 26, stroke = 1.8, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
