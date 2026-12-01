/**
 * Flat refrigeration circuit, drawn in SVG. It is the always-present version
 * of the 3D scene: shown with reduced motion, without WebGL, or before the
 * three.js chunk arrives. Hot half in orange, cold half in ice blue.
 */
export function CircuitGraphic({ className = '' }: { className?: string }) {
  // Compressor (left) → condenser zig-zag (top) → expansion valve (right)
  // → evaporator zig-zag (bottom) → back to the compressor.
  const loop =
    'M120 360 V110 H210 V170 H290 V110 H370 V170 H450 V110 H530 V170 H610 V110 H690 V250 ' +
    'H690 V330 H610 V390 H530 V330 H450 V390 H370 V330 H290 V390 H210 V330 H120 Z';

  return (
    <svg
      viewBox="0 0 800 500"
      className={`circuit-svg ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="circuit-heat"
          x1="0"
          y1="90"
          x2="0"
          y2="410"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.38" stopColor="#ff6a13" />
          <stop offset="0.62" stopColor="#86d6f7" />
        </linearGradient>
      </defs>
      <path d={loop} stroke="url(#circuit-heat)" strokeWidth="14" opacity="0.9" />
      <path d={loop} stroke="#f4efe8" strokeWidth="3" opacity="0.55" className="flow" />
      {/* Compressor */}
      <rect
        x="84"
        y="340"
        width="72"
        height="64"
        rx="16"
        fill="#292420"
        stroke="#ff6a13"
        strokeWidth="5"
      />
      {/* Expansion valve */}
      <circle cx="690" cy="290" r="20" fill="#292420" stroke="#86d6f7" strokeWidth="5" />
    </svg>
  );
}
