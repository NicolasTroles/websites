type Kind = 'alignment' | 'suspension' | 'brakes' | 'oil' | 'tires';

/**
 * Line illustrations for the service cards. Ink strokes with an ember accent
 * (ember-deep on paper keeps AA contrast). Decorative: the card text says it all.
 */
export function ServiceArt({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === 'alignment' && (
        <>
          <rect x="56" y="12" width="48" height="96" rx="18" />
          <rect x="44" y="24" width="9" height="22" rx="2" fill="currentColor" />
          <rect x="107" y="24" width="9" height="22" rx="2" fill="currentColor" />
          <rect x="44" y="76" width="9" height="22" rx="2" fill="currentColor" />
          <rect x="107" y="76" width="9" height="22" rx="2" fill="currentColor" />
          <g className="text-ember-deep" stroke="currentColor">
            <path d="M80 2v116" strokeDasharray="5 6" />
            <path d="M18 35h124M18 29v12M142 29v12" />
            <path d="M18 87h124M18 81v12M142 81v12" />
          </g>
        </>
      )}
      {kind === 'suspension' && (
        <>
          <rect x="62" y="6" width="36" height="9" rx="3" fill="currentColor" />
          <path d="M80 15v12" />
          <path d="M60 28l40 7-40 7 40 7-40 7 40 7-40 7" />
          <path d="M80 77v8" />
          <g className="text-ember-deep" stroke="currentColor">
            <rect x="70" y="85" width="20" height="26" rx="4" />
            <path d="M40 114h80" />
          </g>
        </>
      )}
      {kind === 'brakes' && (
        <>
          <circle cx="70" cy="60" r="46" />
          <circle cx="70" cy="60" r="15" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle
              key={a}
              cx={70 + 30 * Math.cos((a * Math.PI) / 180)}
              cy={60 + 30 * Math.sin((a * Math.PI) / 180)}
              r="4"
            />
          ))}
          <path
            className="text-ember-deep"
            stroke="currentColor"
            strokeWidth="12"
            d="M110 27A52 52 0 0 1 110 93"
          />
        </>
      )}
      {kind === 'oil' && (
        <>
          <path d="M80 10C80 10 50 48 50 74a30 30 0 0 0 60 0C110 48 80 10 80 10Z" />
          <path className="text-ember-deep" stroke="currentColor" d="M64 78a16 16 0 0 0 16 16" />
          <path d="M122 96h22M122 108h22" />
        </>
      )}
      {kind === 'tires' && (
        <>
          <circle cx="80" cy="60" r="50" strokeWidth="7" strokeDasharray="9 6" />
          <circle cx="80" cy="60" r="38" />
          <circle cx="80" cy="60" r="7" fill="currentColor" />
          <g className="text-ember-deep" stroke="currentColor">
            {[0, 72, 144, 216, 288].map((a) => (
              <path
                key={a}
                d={`M${80 + 9 * Math.cos((a * Math.PI) / 180)} ${60 + 9 * Math.sin((a * Math.PI) / 180)}L${80 + 34 * Math.cos((a * Math.PI) / 180)} ${60 + 34 * Math.sin((a * Math.PI) / 180)}`}
              />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
