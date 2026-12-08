/** House with a parquet floor inside, redrawn in SVG from the client's logo. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="brand-floor">
          <rect x="30" y="46" width="42" height="42" />
        </clipPath>
      </defs>
      <path d="M6 48 50 10l44 38h-9L50 19 15 48Z" fill="currentColor" />
      <rect x="27" y="14" width="8" height="18" fill="currentColor" />
      <g clipPath="url(#brand-floor)" stroke="currentColor" strokeWidth="6" fill="none">
        <path d="M24 60 56 28M30 70 62 38M36 80 68 48M42 90 74 58" />
        <path d="M44 62h28M44 72h28M44 82h28" strokeWidth="5" />
      </g>
    </svg>
  );
}

export function Brand({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className={`h-9 w-9 ${dark ? 'text-glow' : 'text-copper'}`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.65rem] font-bold tracking-tight ${dark ? 'text-paper' : 'text-ink'}`}
        >
          Lixamento
        </span>
        <span
          className={`font-display text-[0.8rem] font-semibold tracking-[0.32em] ${dark ? 'text-glow' : 'text-copper'}`}
        >
          CURITIBA
        </span>
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.96l-.31-.19-3.1.89.9-3.02-.2-.32A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.9c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.88 4.45 3.92 2.2.87 2.65.7 3.13.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.1-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.04-.15.17-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.3-.78-.69-1.3-1.55-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.07-.13-.58-1.4-.8-1.92-.2-.5-.42-.43-.58-.44h-.5Z" />
    </svg>
  );
}
