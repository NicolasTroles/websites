import type { BagScene } from './bagScene';

type GloveOptions = {
  box: HTMLElement;
  glove: HTMLElement;
  bag: BagScene;
  width: number;
  height: number;
  /** Distance from the glove centre to the knuckles, in px. */
  reach: number;
};

const OUT_MS = 85; // fast on the way in
const BACK_MS = 170; // slower on the way back, like a real jab
const MAX_LUNGE = 520;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Turns the mouse into a boxing glove over the bag scene. The glove follows
 * the pointer and always turns its knuckles toward the bag; a click throws
 * it at the bag, and the bag takes the hit from the side it came from.
 * Mouse only: touch keeps the plain tap-to-punch.
 */
export function attachGloveCursor({ box, glove, bag, width, height, reach }: GloveOptions) {
  let clientX = 0;
  let clientY = 0;
  let inside = false;
  let raf = 0;
  let angle = 0;
  let lunge: {
    start: number;
    dx: number;
    dy: number;
    hit: boolean;
    lands: boolean;
    side: number;
    frac: number;
    strength: number;
  } | null = null;

  const local = () => {
    const rect = box.getBoundingClientRect();
    return { mx: clientX - rect.left, my: clientY - rect.top };
  };

  /** Where the glove should land: the bag's surface at the pointer height. */
  const aimAt = (mx: number, my: number) => {
    const t = bag.screenTarget();
    const ty = clamp(my, t.top, t.bottom);
    const side = mx < t.x ? -1 : 1;
    return { t, ty, side, surfaceX: t.x + side * t.r * 0.9 };
  };

  const render = (now: number) => {
    raf = 0;
    const { mx, my } = local();
    const { t, ty } = aimAt(mx, my);

    // Knuckles toward the bag, turning along the shortest arc.
    const target = Math.atan2(ty - my, t.x - mx);
    let diff = target - angle;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    angle += diff * (lunge ? 0.5 : 0.25);

    let ox = 0;
    let oy = 0;
    if (lunge) {
      const p = now - lunge.start;
      let k: number;
      if (p < OUT_MS) {
        k = easeOut(p / OUT_MS);
      } else {
        if (!lunge.hit) {
          lunge.hit = true;
          if (lunge.lands) bag.punch(lunge.side, lunge.strength, lunge.frac);
        }
        k = 1 - easeInOut(Math.min(1, (p - OUT_MS) / BACK_MS));
        if (p >= OUT_MS + BACK_MS) lunge = null;
      }
      if (lunge) {
        ox = lunge.dx * k;
        oy = lunge.dy * k;
      }
    }

    // Mirror vertically when facing left so the thumb stays on top.
    const flip = Math.cos(angle) < 0 ? -1 : 1;
    glove.style.transform = `translate3d(${(mx + ox - width / 2).toFixed(1)}px, ${(my + oy - height / 2).toFixed(1)}px, 0) rotate(${angle.toFixed(3)}rad) scaleY(${flip})`;

    if (inside || lunge) raf = requestAnimationFrame(render);
  };

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clientX = e.clientX;
    clientY = e.clientY;
    if (!inside) {
      inside = true;
      glove.style.opacity = '1';
    }
    kick();
  };

  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    inside = false;
    glove.style.opacity = '0';
  };

  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || lunge) return;
    clientX = e.clientX;
    clientY = e.clientY;
    const { mx, my } = local();
    const { t, ty, side, surfaceX } = aimAt(mx, my);

    // Vector from the knuckles to the bag surface.
    const ax = surfaceX - mx;
    const ay = ty - my;
    const len = Math.hypot(ax, ay) || 1;
    const ux = ax / len;
    const uy = ay / len;
    let dist = len - reach;
    const lands = dist < MAX_LUNGE;
    // Already touching: a short pop so the click still reads as a punch.
    if (dist < 14) dist = 14;
    if (!lands) dist = 60;

    lunge = {
      start: performance.now(),
      dx: ux * dist,
      dy: uy * dist,
      hit: false,
      lands,
      side,
      frac: (ty - t.top) / Math.max(1, t.bottom - t.top),
      strength: 1 + Math.min(0.45, dist / 600),
    };
    kick();
  };

  const onScroll = () => {
    if (inside) kick();
  };

  box.addEventListener('pointermove', onMove);
  box.addEventListener('pointerleave', onLeave);
  box.addEventListener('pointerdown', onDown);
  window.addEventListener('scroll', onScroll, { passive: true });
  box.style.cursor = 'none';

  return () => {
    box.removeEventListener('pointermove', onMove);
    box.removeEventListener('pointerleave', onLeave);
    box.removeEventListener('pointerdown', onDown);
    window.removeEventListener('scroll', onScroll);
    box.style.cursor = '';
    if (raf) cancelAnimationFrame(raf);
  };
}
