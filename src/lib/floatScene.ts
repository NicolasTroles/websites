/**
 * "Castanhas flutuantes" — a few real-looking nuts scattered down the page.
 *
 * ONE fixed, click-through canvas covers the viewport. Each decorative
 * `<NutSlot>` in the markup is just an empty box that reserves a spot; every
 * frame this scene reads the boxes' rectangles and draws a nut exactly there
 * (orthographic camera in CSS pixels), so the 3D objects ride along with the
 * page like ordinary content and can straddle section seams.
 *
 * Motion is scroll-driven and calm:
 *   - each nut's turn is bound to where its box sits in the viewport
 *     (reversible: scroll back and it turns back),
 *   - scroll velocity flicks a shared spin that decays on its own, like
 *     nudging a spinning-top,
 *   - at rest each nut breathes with a slow bob,
 *   - nuts grow in as their box enters the screen and shrink out as it leaves.
 *
 * Geometry and surfaces are the procedural nuts from nutScene.ts.
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PlaneGeometry,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
  type BufferGeometry,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  almond,
  almondMap,
  brazilMap,
  brazilNut,
  cashew,
  cashewMap,
  pumpkinMap,
  pumpkinSeed,
} from './nutScene';

type Handle = { dispose: () => void };
type Kind = 'brazil' | 'cashew' | 'almond' | 'pumpkin';

/** Nominal length of each model in its own units, to scale it to its box. */
const KINDS: Record<
  Kind,
  {
    len: number;
    make: () => { geometry: BufferGeometry; map: CanvasTexture | null };
    rough: number;
    bump: number;
    coat: number;
  }
> = {
  brazil: {
    len: 2.4,
    make: () => ({ geometry: brazilNut(11), map: brazilMap(11) }),
    rough: 0.62,
    bump: 2.2,
    coat: 0.08,
  },
  cashew: {
    len: 2.5,
    make: () => ({ geometry: cashew(5), map: cashewMap(5) }),
    rough: 0.5,
    bump: 0.5,
    coat: 0.35,
  },
  almond: {
    len: 2.2,
    make: () => ({ geometry: almond(17), map: almondMap(17) }),
    rough: 0.58,
    bump: 1.2,
    coat: 0.25,
  },
  pumpkin: {
    len: 1.95,
    make: () => ({ geometry: pumpkinSeed(23), map: pumpkinMap(23) }),
    rough: 0.42,
    bump: 0.9,
    coat: 0.5,
  },
};

const smooth = (a: number, b: number, x: number) => {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function mountFloatScene(canvas: HTMLCanvasElement, opts: { onReady?: () => void }): Handle {
  const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-nut]'));

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  // Orthographic camera in CSS pixels: (0,0) bottom-left, y up.
  const camera = new OrthographicCamera(0, 1, 1, 0, -3000, 3000);

  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.add(new AmbientLight('#ffe6c2', 0.35));
  const key = new DirectionalLight('#fff0d6', 2.6);
  key.position.set(-5, 7, 9);
  scene.add(key);
  // Cool fill from the right and a warm rim from behind: separates the nut
  // from the page and gives the shell its edge highlight.
  const fill = new DirectionalLight('#cfe0ff', 0.55);
  fill.position.set(7, -2, 5);
  scene.add(fill);
  const rim = new DirectionalLight('#ffd9a0', 1.4);
  rim.position.set(2, 5, -8);
  scene.add(rim);

  // Soft contact shadow, one blob per nut, thrown down and to the right
  // (the key light sits upper left).
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d');
  if (sctx) {
    const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(25,10,2,0.42)');
    g.addColorStop(0.55, 'rgba(25,10,2,0.22)');
    g.addColorStop(1, 'rgba(25,10,2,0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 128, 128);
  }
  const shadowTex = new CanvasTexture(shadowCanvas);
  const shadowGeo = new PlaneGeometry(1, 1);
  const shadowMat = new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });

  // Build only the species the page actually uses.
  const kit = new Map<
    Kind,
    { geometry: BufferGeometry; map: CanvasTexture | null; material: MeshPhysicalMaterial }
  >();
  const items = slots.flatMap((el, index) => {
    const kind = el.dataset.nut as Kind;
    const spec = KINDS[kind];
    if (!spec) return [];
    if (!kit.has(kind)) {
      const { geometry, map } = spec.make();
      const material = new MeshPhysicalMaterial({
        map,
        bumpMap: map,
        bumpScale: spec.bump,
        roughness: spec.rough,
        metalness: 0,
        envMapIntensity: 1.1,
        clearcoat: spec.coat,
        clearcoatRoughness: 0.45,
        sheen: 0.25,
        sheenColor: new Color('#ffe2b0'),
        sheenRoughness: 0.6,
      });
      kit.set(kind, { geometry, map, material });
    }
    const part = kit.get(kind)!;
    const mesh = new Mesh(part.geometry, part.material);
    mesh.visible = false;
    mesh.rotation.order = 'YXZ';
    scene.add(mesh);
    const shadow = new Mesh(shadowGeo, shadowMat);
    shadow.visible = false;
    shadow.renderOrder = -1;
    scene.add(shadow);
    const dir = Number(el.dataset.spin) || 1;
    return [
      {
        el,
        mesh,
        shadow,
        len: spec.len,
        dir,
        phase: index * 1.9 + 0.7,
        tilt: (((index * 37) % 11) / 11 - 0.5) * 1.1, // resting lean, per nut
        appear: 0,
      },
    ];
  });

  // --- sizing -----------------------------------------------------------------
  let w = 1;
  let h = 1;
  const resize = () => {
    w = canvas.clientWidth || window.innerWidth;
    h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.right = w;
    camera.top = h;
    camera.updateProjectionMatrix();
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // --- loop ---------------------------------------------------------------------
  let frame = 0;
  let running = false;
  let ready = false;
  let last = performance.now();
  let time = 0;
  let lastY = window.scrollY;
  let spin = 0;
  let spinVel = 0;

  const render = (now: number) => {
    frame = 0;
    if (!running) return;
    frame = requestAnimationFrame(render);

    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;

    // Scroll velocity flicks the spin; it then bleeds off by itself.
    const y = window.scrollY;
    const delta = MathUtils.clamp(y - lastY, -80, 80);
    lastY = y;
    spinVel = MathUtils.clamp(spinVel + delta * 0.004, -4, 4);
    spinVel *= Math.exp(-2.2 * dt);
    spin += spinVel * dt;

    let anyVisible = false;
    for (const item of items) {
      const rect = item.el.getBoundingClientRect();
      if (rect.width < 8) {
        item.mesh.visible = item.shadow.visible = false; // slot hidden at this breakpoint
        continue;
      }
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const fy = cy / h;

      // Grow in as the box enters the screen, shrink out as it leaves.
      const target = smooth(-0.2, 0.05, fy) * (1 - smooth(0.95, 1.2, fy));
      item.appear = MathUtils.lerp(item.appear, target, 1 - Math.pow(0.0005, dt));
      if (item.appear < 0.01) {
        item.mesh.visible = item.shadow.visible = false;
        continue;
      }
      anyVisible = true;

      const size = (rect.width / item.len) * item.appear;
      const bob = Math.sin(time * 0.8 + item.phase) * rect.height * 0.035;
      item.mesh.visible = true;
      item.mesh.position.set(cx, h - cy + bob, 0);
      item.mesh.scale.setScalar(size);
      // The shadow shrinks and fades as the nut bobs up, grows as it settles.
      const lift = 1 - (bob / (rect.height * 0.07 + 1)) * 0.5;
      item.shadow.visible = true;
      item.shadow.position.set(cx + size * 0.35, h - cy - size * 0.62, -200);
      item.shadow.scale.set(size * item.len * 1.05 * lift, size * item.len * 0.4 * lift, 1);
      shadowMat.opacity = 1;

      // Position-bound turn (reversible) + flick + a whisper of idle drift.
      const along = (fy - 0.5) * 2.6 * item.dir;
      item.mesh.rotation.y = item.phase + along + spin * item.dir + time * 0.1 * item.dir;
      item.mesh.rotation.x = item.tilt + Math.sin(time * 0.55 + item.phase) * 0.12 + spin * 0.35;
      item.mesh.rotation.z = item.tilt * 0.6;
    }

    if (anyVisible) renderer.render(scene, camera);
    else renderer.clear();
    if (!ready) {
      ready = true;
      opts.onReady?.();
    }
  };

  const start = () => {
    if (running || document.hidden) return;
    running = true;
    last = performance.now();
    lastY = window.scrollY;
    frame = requestAnimationFrame(render);
  };
  const stop = () => {
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);
  start();

  return {
    dispose() {
      stop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      for (const item of items) {
        scene.remove(item.mesh);
        scene.remove(item.shadow);
      }
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      for (const part of kit.values()) {
        part.geometry.dispose();
        part.map?.dispose();
        part.material.dispose();
      }
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
