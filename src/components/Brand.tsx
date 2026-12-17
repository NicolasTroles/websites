import Image from 'next/image';

/** The studio's own logo, the same picture used on its Instagram profile. */
export function Crest({ size = 44 }: { size?: number }) {
  return (
    <Image
      src="/logo-billy.jpg"
      alt=""
      width={size}
      height={size}
      className="ring-chalk/20 shrink-0 rounded-full ring-2"
    />
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-3">
      <Crest />
      <span className="flex flex-col leading-none">
        <span className="text-mist text-[0.65rem] font-semibold tracking-[0.3em] uppercase">
          Studio
        </span>
        <span className="font-display text-xl tracking-wide uppercase">Billy Boxing</span>
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.56-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.04.72C5.78.72.68 5.81.68 12.07c0 2 .52 3.95 1.52 5.67L.58 23.62l6.02-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.09 11.36-11.35 0-3.03-1.18-5.88-3.33-8.03z" />
    </svg>
  );
}
