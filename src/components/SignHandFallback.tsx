/**
 * Static 2D SVG open-palm hand illustration.
 * Shown while the 3D scene loads, when reduced motion is requested, or when WebGL is unavailable.
 */
export function SignHandFallback({ label = "Open palm hand illustration" }: { label?: string }) {
  return (
    <svg
      viewBox="0 0 240 280"
      width="240"
      height="280"
      role="img"
      aria-label={label}
      className="hand-fallback"
    >
      <defs>
        <linearGradient id="handPalmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="55%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <radialGradient id="handHalo" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="140" r="108" fill="url(#handHalo)" />
      <g fill="url(#handPalmGrad)" stroke="#f8fafc" strokeWidth="2.5" strokeLinejoin="round">
        {/* Wrist */}
        <rect x="86" y="210" width="68" height="46" rx="18" />
        {/* Palm */}
        <rect x="66" y="114" width="108" height="106" rx="34" />
        {/* Thumb */}
        <rect
          x="34"
          y="132"
          width="28"
          height="66"
          rx="14"
          transform="rotate(-28 48 165)"
        />
        {/* Index finger */}
        <rect x="68" y="34" width="23" height="90" rx="11.5" transform="rotate(-5 79.5 110)" />
        {/* Middle finger */}
        <rect x="97" y="20" width="24" height="102" rx="12" />
        {/* Ring finger */}
        <rect x="127" y="30" width="23" height="92" rx="11.5" transform="rotate(4 138.5 110)" />
        {/* Pinky finger */}
        <rect x="155" y="54" width="20" height="72" rx="10" transform="rotate(10 165 114)" />
      </g>
      {/* Subtle palm contour lines */}
      <path
        d="M84 166c18-10 48-10 70 0M92 186c16-6 36-6 52 2"
        fill="none"
        stroke="#0b1120"
        strokeOpacity="0.28"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
