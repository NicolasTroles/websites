import { useId } from 'react';

/**
 * Flat 10-spoke alloy wheel in SVG. Used as the hero art, the logo mark, and
 * the fallback for the 3D scene (reduced motion / no WebGL). Colours come from
 * CSS variables so the fallback can be tinted per restoration step.
 */
export function WheelGraphic({
  className = '',
  simple = false,
}: {
  className?: string;
  /** Logo-size version: no grooves, fewer details. */
  simple?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const spokes = Array.from({ length: 5 }, (_, k) => k * 72);

  return (
    <svg
      viewBox="-100 -100 200 200"
      className={`wheel-svg ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-face`} cx="35%" cy="30%" r="90%">
          <stop offset="0" stopColor="var(--wheel-face-hi)" />
          <stop offset="0.55" stopColor="var(--wheel-face)" />
          <stop offset="1" stopColor="#7a808a" />
        </radialGradient>
      </defs>

      {/* barrel */}
      <circle r="96" fill="var(--wheel-barrel)" />
      <circle r="90" fill="#0d0e10" />
      <circle r="96" fill="none" stroke={`url(#${id}-face)`} strokeWidth="5" />

      {/* twin spokes */}
      {spokes.flatMap((a) =>
        [-6.3, 6.3].map((off) => (
          <path
            key={`${a}${off}`}
            d="M16 -7 L88 -4.5 L88 4.5 L16 7 Z"
            fill={`url(#${id}-face)`}
            transform={`rotate(${a + off})`}
          />
        )),
      )}

      {/* hub */}
      <circle r="27" fill={`url(#${id}-face)`} />
      <circle r="12" fill="var(--wheel-hub)" />
      {!simple &&
        spokes.map((a) => (
          <circle
            key={`lug${a}`}
            r="3.2"
            fill="#0d0e10"
            cx={19 * Math.cos(((a + 18) * Math.PI) / 180)}
            cy={19 * Math.sin(((a + 18) * Math.PI) / 180)}
          />
        ))}
      {!simple &&
        [34, 48, 62, 76].map((r) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.12"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
        ))}
    </svg>
  );
}
