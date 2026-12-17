/**
 * Boxing glove seen from the side, knuckles pointing right (+x), thumb up.
 * The cursor hotspot is the centre of the box; the punching surface sits
 * GLOVE_REACH px to the right of it.
 */
export const GLOVE_W = 136;
export const GLOVE_H = 102;
export const GLOVE_REACH = 56;

export function GloveSvg() {
  return (
    <svg
      viewBox="0 0 120 90"
      width={GLOVE_W}
      height={GLOVE_H}
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.45))' }}
    >
      <defs>
        <radialGradient id="glove-leather" cx="0.62" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ff5a5f" />
          <stop offset="0.45" stopColor="#cf2a2f" />
          <stop offset="1" stopColor="#7a1216" />
        </radialGradient>
        <linearGradient id="glove-cuff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9cfdf" />
        </linearGradient>
      </defs>
      {/* Cuff */}
      <rect x="3" y="24" width="40" height="46" rx="7" fill="url(#glove-cuff)" />
      <rect x="13" y="24" width="9" height="46" fill="#13214b" />
      <path d="M28 30h10M28 38h10M28 46h10M28 54h10M28 62h10" stroke="#9aa3b9" strokeWidth="2" />
      {/* Fist */}
      <path
        d="M38 22C48 5 96 0 112 22c10 16 8 42-8 56-16 12-50 10-66-4-6-6-8-40 0-52z"
        fill="url(#glove-leather)"
      />
      {/* Thumb lying along the top */}
      <path
        d="M44 34c8-14 34-16 46-6-6 8-30 12-46 6z"
        fill="#a81d22"
        stroke="#7a1216"
        strokeWidth="1.2"
      />
      {/* Knuckle seam and shine */}
      <path
        d="M100 18c12 14 12 40-2 56"
        fill="none"
        stroke="rgba(40,0,6,0.35)"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <ellipse cx="86" cy="20" rx="15" ry="5" fill="#fff" opacity="0.28" />
    </svg>
  );
}
