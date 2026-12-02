/**
 * "Cacho de castanhas" — a calm three.js scene behind the hero and manifesto.
 *
 * One cluster of real-looking nuts, built procedurally (no model files, no
 * photo downloads): each species has its own silhouette and its own surface.
 *
 *   - Brazil nut: the three-sided "orange segment" wedge — a broad curved
 *     back, two flatter faces, two ridges — with long grooves along its length
 *     and a pale scar at the tip.
 *   - Cashew: a curved kidney with a plump head and a tapering tail.
 *   - Almond: a flattened teardrop with a pointed tip and fine grooves.
 *   - Pumpkin seed: a flat, dark-green teardrop with a pale rim.
 *
 * The meshes are displaced with seeded noise, and the colour/bump maps are
 * painted at start-up onto small canvases from the same noise, so the cracks
 * on the colour line up with the grooves in the geometry. Image-based
 * lighting (a studio room) gives the shells their soft reflections.
 *
 * Nothing falls and nothing loops fast: the cluster turns slowly, like a
 * lazy-Susan. The scroll *position* sets its yaw (down turns it one way, up
 * turns it back), the scroll *velocity* adds a small smoothed tilt, and at
 * rest it just breathes. Everything is lerped and capped.
 *
 * Loaded with a dynamic import() from Scene.tsx, only when the band is near
 * the viewport and only if WebGL + motion are allowed.
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BufferGeometry,
  CanvasTexture,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  Object3D,
  Quaternion,
  Vector3,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// --- seeded noise ------------------------------------------------------------

function hash(ix: number, iy: number, seed: number) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 982451653)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Smooth value noise in [0,1]. `wrap` makes it tile every `wrap` cells in x. */
function vnoise(x: number, y: number, wrap: number, seed: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const w = (v: number) => ((v % wrap) + wrap) % wrap;
  const a = hash(w(x0), y0, seed);
  const b = hash(w(x0 + 1), y0, seed);
  const c = hash(w(x0), y0 + 1, seed);
  const d = hash(w(x0 + 1), y0 + 1, seed);
  return MathUtils.lerp(MathUtils.lerp(a, b, sx), MathUtils.lerp(c, d, sx), sy);
}

/** Long streaks: high frequency around the nut (u), low along it (v). */
function streaks(u: number, v: number, fu: number, fv: number, seed: number) {
  return (
    0.55 * vnoise(u * fu, v * fv, fu, seed) +
    0.3 * vnoise(u * fu * 2, v * fv * 2.3, fu * 2, seed + 7) +
    0.15 * vnoise(u * fu * 4, v * fv * 4.1, fu * 4, seed + 13)
  );
}

// --- body builder --------------------------------------------------------------

type Surface = (t: number, phi: number) => [number, number, number];

/** Sweeps a surface over t∈[-1,1] along the nut and φ∈[0,2π] around it. */
function buildBody(surface: Surface, nu: number, nv: number) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let j = 0; j <= nv; j++) {
    const v = j / nv;
    const t = -1 + 2 * v;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu;
      const [x, y, z] = surface(t, u * Math.PI * 2);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }
  const row = nu + 1;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * row + i;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// --- species -------------------------------------------------------------------

/** Brazil nut: three-sided wedge, grooved along its length. Length ≈ 2.5. */
export function brazilNut(seed: number) {
  return buildBody(
    (t, phi) => {
      const u = phi / (Math.PI * 2);
      const profile = Math.pow(Math.max(0, 1 - t * t), 0.4);

      // d = 0 at the centre of a face, ±π/3 at a ridge; faces at 90°, 210°, 330°.
      const d =
        ((((phi - Math.PI / 6) % ((Math.PI * 2) / 3)) + (Math.PI * 2) / 3) % ((Math.PI * 2) / 3)) -
        Math.PI / 3;
      const corner = (1 / Math.cos(d) - 1) / 1; // 0 on a face → 1 on a ridge
      let radius = 0.72 + 0.28 * Math.pow(Math.min(1, corner), 0.85);
      radius *= 1 + 0.14 * Math.max(0, Math.sin(phi)); // plumper back

      // Grooves running along the nut, plus coarser ridging.
      const groove = streaks(u, (t + 1) / 2, 48, 2.0, seed) - 0.5;
      const ridge = Math.abs(vnoise(u * 11, ((t + 1) / 2) * 5, 11, seed + 3) - 0.5);
      radius *= 1 + groove * 0.09 - ridge * 0.07;

      const r = radius * profile * 0.78;
      return [t * 1.15, r * Math.cos(phi), r * Math.sin(phi) * 0.95];
    },
    120,
    72,
  );
}

/** Cashew: plump head, tapering tail, bent into a kidney. */
export function cashew(seed: number) {
  const R = 1.5;
  return buildBody(
    (t, phi) => {
      const u = phi / (Math.PI * 2);
      const profile = Math.pow(Math.max(0, 1 - t * t), 0.62);
      const taper = 1.1 - 0.3 * smoothstep(-1, 1, t);
      const bump = (vnoise(u * 6, ((t + 1) / 2) * 3, 6, seed) - 0.5) * 0.05;
      const r = (profile * taper + bump * profile) * 0.64;
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * 0.9;
      const ang = t * 0.95;
      return [(R + y) * Math.sin(ang), (R + y) * Math.cos(ang) - R, z];
    },
    72,
    56,
  );
}

/** Almond: flattened teardrop with a pointed tip. */
export function almond(seed: number) {
  return buildBody(
    (t, phi) => {
      const u = phi / (Math.PI * 2);
      const profile = Math.pow(Math.max(0, 1 - t * t), 0.55);
      const tip = 1 - 0.5 * smoothstep(0.2, 1, t);
      const groove = streaks(u, (t + 1) / 2, 18, 1.2, seed) - 0.5;
      const r = profile * tip * 0.66 * (1 + groove * 0.07);
      return [t * 1.05, r * Math.cos(phi), r * Math.sin(phi) * 0.72];
    },
    80,
    56,
  );
}

/** Pumpkin seed (pepita): flat teardrop with a pointed tip and a raised rim. */
export function pumpkinSeed(seed: number) {
  return buildBody(
    (t, phi) => {
      const u = phi / (Math.PI * 2);
      const profile = Math.pow(Math.max(0, 1 - t * t), 0.6);
      const tip = 1 - 0.55 * smoothstep(0.25, 1, t);
      const wrinkle = vnoise(u * 8, ((t + 1) / 2) * 4, 8, seed) - 0.5;
      const r = profile * tip * 0.5 * (1 + wrinkle * 0.05);
      // Flat: thickness is ~28% of width, a bit puffier along the middle.
      const puff = 1 + 0.25 * Math.max(0, 1 - Math.abs(Math.cos(phi)) * 1.1);
      return [t * 0.95, r * Math.cos(phi), r * Math.sin(phi) * 0.3 * puff];
    },
    72,
    48,
  );
}

// --- surface maps ----------------------------------------------------------------

type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function paint(size: number, color: (u: number, v: number) => RGB) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b] = color(x / size, 1 - y / size);
      const k = (y * size + x) * 4;
      image.data[k] = r;
      image.data[k + 1] = g;
      image.data[k + 2] = b;
      image.data[k + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// Colours are sampled from the same noise as the geometry, so cracks line up.
export const brazilMap = (seed: number) =>
  paint(768, (u, v) => {
    const s = streaks(u, v, 48, 2.0, seed);
    const ridge = Math.abs(vnoise(u * 11, v * 5, 11, seed + 3) - 0.5);
    let c = mix([70, 42, 24], [112, 78, 48], MathUtils.clamp(s * 0.8 - 0.05, 0, 1));
    c = mix(c, [36, 20, 11], MathUtils.clamp(ridge * 2.2, 0, 0.5)); // dark in the cracks
    // Pale, dry scar at the tip (v≈0) and a faint one at the other end.
    c = mix(c, [196, 164, 120], (1 - smoothstep(0.0, 0.035, v)) * 0.55);
    c = mix(c, [150, 114, 78], (1 - smoothstep(0.0, 0.03, 1 - v)) * 0.4);
    return c;
  });

export const cashewMap = (seed: number) =>
  paint(256, (u, v) => {
    const s = vnoise(u * 5, v * 3, 5, seed) * 0.6 + streaks(u, v, 14, 1.5, seed) * 0.4;
    return mix([232, 208, 160], [196, 152, 92], MathUtils.clamp(s * 1.2 - 0.1, 0, 1));
  });

export const almondMap = (seed: number) =>
  paint(256, (u, v) => {
    const s = streaks(u, v, 18, 1.2, seed);
    let c = mix([128, 74, 36], [186, 124, 66], MathUtils.clamp(s * 1.3 - 0.15, 0, 1));
    c = mix(c, [216, 170, 110], smoothstep(0.55, 1, s) * 0.35);
    return c;
  });

export const pumpkinMap = (seed: number) =>
  paint(256, (u, v) => {
    const s = vnoise(u * 6, v * 4, 6, seed) * 0.6 + streaks(u, v, 16, 2.0, seed) * 0.4;
    let c = mix([58, 84, 30], [104, 134, 52], MathUtils.clamp(s * 1.2 - 0.1, 0, 1));
    // Pale, papery rim along the two edges of the flat body (u≈0 and u≈0.5).
    const edge = Math.min(Math.abs(u), Math.abs(u - 0.5), Math.abs(u - 1));
    c = mix(c, [214, 206, 150], 1 - smoothstep(0.015, 0.075, edge));
    c = mix(c, [178, 190, 110], (1 - smoothstep(0.0, 0.04, 1 - v)) * 0.5); // paler tip
    return c;
  });

// --- scene -----------------------------------------------------------------------

type Handle = { dispose: () => void };

export function mountNutScene(
  canvas: HTMLCanvasElement,
  opts: { track: HTMLElement; onReady?: () => void },
): Handle {
  const { track, onReady } = opts;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 0, 16);

  // Studio-room reflections + a warm key light from the upper left.
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.add(new AmbientLight('#ffe6c2', 0.35));
  const key = new DirectionalLight('#fff0d6', 2.4);
  key.position.set(-5, 7, 9);
  scene.add(key);

  const species = [
    {
      geometry: brazilNut(11),
      map: brazilMap(11),
      rough: 0.62,
      bump: 2.2,
      metal: 0,
    },
    { geometry: brazilNut(29), map: brazilMap(29), rough: 0.62, bump: 2.2, metal: 0 },
    { geometry: cashew(5), map: cashewMap(5), rough: 0.5, bump: 0.5, metal: 0 },
    { geometry: almond(17), map: almondMap(17), rough: 0.58, bump: 1.2, metal: 0 },
    { geometry: pumpkinSeed(23), map: pumpkinMap(23), rough: 0.42, bump: 0.9, metal: 0 },
  ].map((s) => ({
    ...s,
    material: new MeshStandardMaterial({
      map: s.map,
      bumpMap: s.map,
      bumpScale: s.bump,
      roughness: s.rough,
      metalness: s.metal,
      envMapIntensity: 0.9,
    }),
  }));

  // Collision proxies: each nut is a few spheres [x, y, z, radius] in its local
  // space, slightly generous. The pile is packed greedily so no two nuts ever
  // touch, and the cluster then turns as a rigid body, so they never cross.
  const proxies: [number, number, number, number][][] = [
    [
      [-0.72, 0, 0, 0.55],
      [0, 0, 0, 0.74],
      [0.72, 0, 0, 0.55],
    ], // Brazil nut
    [
      [-0.72, 0, 0, 0.55],
      [0, 0, 0, 0.74],
      [0.72, 0, 0, 0.55],
    ], // Brazil nut (2)
    [
      [-0.93, -0.32, 0, 0.52],
      [0, 0, 0, 0.62],
      [0.93, -0.32, 0, 0.42],
    ], // cashew
    [
      [-0.5, 0, 0, 0.45],
      [0.1, 0, 0, 0.52],
      [0.68, 0, 0, 0.3],
    ], // almond
    [
      [-0.3, 0, 0, 0.36],
      [0.3, 0, 0, 0.34],
    ], // pumpkin seed
  ];
  // Big nuts first, small ones fill the gaps.
  const recipe = [0, 1, 0, 1, 0, 1, 0, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4];

  const cluster = new Group();
  const placed: { x: number; y: number; z: number; r: number }[] = [];
  const GAP = 0.04;
  const BALL = 3.1;
  const probe = new Object3D();

  const spheresFor = (kind: number, scale: number) =>
    proxies[kind].map(([x, y, z, r]) => {
      const v = new Vector3(x, y, z).multiplyScalar(scale).applyQuaternion(probe.quaternion);
      return { v, r: r * scale };
    });

  for (const kind of recipe) {
    const sp = species[kind];
    const scale = MathUtils.randFloat(0.84, 1.04);
    let best: { pos: Vector3; quat: Quaternion; spheres: ReturnType<typeof spheresFor> } | null =
      null;
    let bestDist = Infinity;
    let valid = 0;

    for (let attempt = 0; attempt < 600 && valid < 30; attempt++) {
      probe.rotation.set(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
      );
      probe.updateMatrixWorld();
      // Random point inside the ball.
      const pos = new Vector3(
        MathUtils.randFloatSpread(2),
        MathUtils.randFloatSpread(2),
        MathUtils.randFloatSpread(2),
      );
      if (pos.lengthSq() > 1) continue;
      pos.multiplyScalar(BALL);

      const spheres = spheresFor(kind, scale);
      const clear = spheres.every(({ v, r }) => {
        const wx = pos.x + v.x;
        const wy = pos.y + v.y;
        const wz = pos.z + v.z;
        return placed.every((o) => Math.hypot(wx - o.x, wy - o.y, wz - o.z) > r + o.r + GAP);
      });
      if (!clear) continue;

      valid++;
      // Prefer the spot closest to the centre → a compact pile.
      const dist = pos.length();
      if (dist < bestDist) {
        bestDist = dist;
        best = { pos, quat: probe.quaternion.clone(), spheres };
      }
    }

    if (!best) continue; // no room left: skip rather than overlap
    const mesh = new Mesh(sp.geometry, sp.material);
    mesh.position.copy(best.pos);
    mesh.quaternion.copy(best.quat);
    mesh.scale.setScalar(scale);
    cluster.add(mesh);
    for (const { v, r } of best.spheres) {
      placed.push({ x: best.pos.x + v.x, y: best.pos.y + v.y, z: best.pos.z + v.z, r });
    }
  }
  scene.add(cluster);

  // --- sizing / placement ----------------------------------------------------
  let wide = true;
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wide = w / h > 1.1;
    cluster.scale.setScalar(wide ? 0.92 : 0.74);
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // --- scroll state ----------------------------------------------------------
  let lastY = window.scrollY;
  let rawDelta = 0;
  let velocity = 0;
  let progress = 0;
  let yaw = 0;
  let tilt = 0;

  const readTrack = () => {
    const rect = track.getBoundingClientRect();
    const span = Math.max(1, rect.height - window.innerHeight);
    progress = MathUtils.clamp(-rect.top / span, 0, 1);
  };
  const onScroll = () => {
    const y = window.scrollY;
    rawDelta += y - lastY;
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  readTrack();

  // --- loop, paused when off-screen or in a background tab -------------------
  let frame = 0;
  let running = false;
  let inView = true;
  let last = performance.now();
  let time = 0;
  let ready = false;

  const render = (now: number) => {
    frame = 0;
    if (!running) return;

    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;

    velocity = MathUtils.lerp(
      velocity,
      MathUtils.clamp(rawDelta, -60, 60),
      1 - Math.pow(0.002, dt),
    );
    rawDelta = 0;
    readTrack();

    // Position-bound yaw (reversible) + a whisper of constant turn.
    const targetYaw = progress * Math.PI * 1.1 + time * 0.05;
    yaw = MathUtils.lerp(yaw, targetYaw, 1 - Math.pow(0.02, dt));
    // Velocity tilt, small and capped: down leans forward, up leans back.
    tilt = MathUtils.lerp(
      tilt,
      MathUtils.clamp(velocity * 0.006, -0.22, 0.22),
      1 - Math.pow(0.01, dt),
    );

    cluster.rotation.y = yaw;
    cluster.rotation.x = tilt + Math.sin(time * 0.35) * 0.03;
    cluster.rotation.z = Math.sin(time * 0.27) * 0.025;

    // Home on the right on wide layouts, low and centred on phones.
    const homeX = wide ? 4.3 : 1.2;
    const homeY = wide ? 0 : -3.4;
    cluster.position.x = MathUtils.lerp(cluster.position.x, homeX + progress * 0.8, 0.06);
    cluster.position.y = MathUtils.lerp(
      cluster.position.y,
      homeY + Math.sin(time * 0.5) * 0.12,
      0.06,
    );

    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady?.();
    }
    frame = requestAnimationFrame(render);
  };

  const start = () => {
    if (running || !inView || document.hidden) return;
    running = true;
    last = performance.now();
    lastY = window.scrollY;
    rawDelta = 0;
    frame = requestAnimationFrame(render);
  };
  const stop = () => {
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  const viewObserver = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    },
    { rootMargin: '100px 0px' },
  );
  viewObserver.observe(track);

  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);
  start();

  return {
    dispose() {
      stop();
      viewObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onScroll);
      scene.remove(cluster);
      for (const sp of species) {
        sp.geometry.dispose();
        sp.map?.dispose();
        sp.material.dispose();
      }
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
