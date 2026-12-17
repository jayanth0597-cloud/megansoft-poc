// Large animated graphic built from the shapes of the Megan Soft "M" logo mark:
// two rounded diagonal bars, the grey diamond and the dot.
export default function BrandMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <linearGradient id="bm-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13b4e4" />
          <stop offset="1" stopColor="#6c86c8" />
        </linearGradient>
        <linearGradient id="bm-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c5ec4" />
          <stop offset="1" stopColor="#2a4aa6" />
        </linearGradient>
        <filter id="bm-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <circle className="ring" cx="250" cy="250" r="228" strokeWidth="1.5" />
      <circle className="ring" cx="250" cy="250" r="178" strokeWidth="1" style={{ animationDirection: 'reverse', animationDuration: '80s' }} />
      <g opacity=".55" filter="url(#bm-glow)">
        <rect x="150" y="120" width="70" height="270" rx="35" fill="#13b4e4" transform="rotate(-28 185 255)" />
      </g>
      <g className="bar1">
        <rect x="140" y="110" width="74" height="290" rx="37" fill="url(#bm-a)" transform="rotate(-28 177 255)" />
      </g>
      <g className="bar2">
        <rect x="266" y="92" width="80" height="310" rx="40" fill="url(#bm-b)" transform="rotate(-28 306 247)" />
      </g>
      <path d="M226 150 L250 196 L232 236 L208 190 Z" fill="#d5d9de" opacity=".9" />
      <circle className="dot" cx="118" cy="372" r="36" fill="url(#bm-a)" />
    </svg>
  )
}
