import { site } from '@/config/site.config';

/** A pair of nuts, echoing the acorns on the shop's logo. Decorative. */
export function NutMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M9.5 9.5c-3.8 1.3-5.7 5.2-4.4 9.3 1.2 3.7 4.9 5.9 8.4 4.7 3.4-1.2 5.1-5 4-8.8-1.1-3.5-4.5-6.4-8-5.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 10.5c3.1-.9 6.5 1 7.7 4.4 1.3 3.7-.3 7.4-3.4 8.5-3.1 1.1-6.4-.9-7.6-4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10 9.8c.5-2.6 2-4.4 4.3-5.2M20.2 10.4c.2-2 1.2-3.6 3-4.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Wordmark drawn in code. TODO: swap for the client's real logo file (the
 * round chestnut-brown seal with the green ring) when a high-resolution
 * version arrives.
 */
export function Brand({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="bg-chestnut-2 text-leaf ring-leaf grid h-10 w-10 shrink-0 place-items-center rounded-full ring-2">
        <NutMark className="h-6 w-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="display text-cream text-[1.3rem] tracking-[-0.01em]">{site.brand}</span>
        <span className="tag text-leaf mt-1 text-[0.56rem] tracking-[0.2em]">Granel &amp; Cia</span>
      </span>
    </span>
  );
}

/** lucide no longer ships brand marks, so this one is drawn here. Decorative. */
export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.17l-.3-.18-3.07.89.9-2.99-.2-.31a8.2 8.2 0 1 1 6.92 3.76Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
