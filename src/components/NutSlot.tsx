/**
 * Reserves a spot for a decorative 3D nut (drawn by FloatField on its fixed
 * canvas). The box's width is the nut's length; give it a size and a position
 * with `className`. `spin` flips the turning direction (1 or -1).
 */
export function NutSlot({
  kind,
  className = '',
  spin = 1,
}: {
  kind: 'brazil' | 'cashew' | 'almond' | 'pumpkin';
  className?: string;
  spin?: 1 | -1;
}) {
  return (
    <span
      aria-hidden="true"
      data-nut={kind}
      data-spin={spin}
      className={`pointer-events-none absolute block ${className}`}
    />
  );
}
