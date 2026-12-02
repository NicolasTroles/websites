/**
 * "Pó de farinha" — a three.js scene behind the hero and manifesto.
 *
 * About 16,000 specks of beige flour start out as a Brazil nut, turning
 * gently. As the page is scrolled down, the nut crumbles into a loose,
 * swirling cloud of flour dust — a nut ground to meal; scroll back up and the
 * dust gathers itself into the nut again.
 *
 *   - Everything is a single GPU `Points` draw call. Each speck has two
 *     positions — scattered (a swirl) and target (a point on the nut's
 *     surface) — and the vertex shader blends them with a per-speck delay,
 *     so the nut condenses out of the cloud instead of snapping into place.
 *   - The assembled nut is shaded per speck from its surface normal, so it
 *     reads as a lit, solid, powdery object — not a flat silhouette.
 *   - Scroll POSITION decides how assembled it is (fully reversible); scroll
 *     SPEED blows the specks about (a puff of wind in either direction); the
 *     pointer pushes the flour aside like a hand through it.
 *
 * Loaded with a dynamic import() from Scene.tsx, only when the band is near
 * the viewport and only if WebGL + motion are allowed.
 */
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';

// --- the nut (a Brazil-nut wedge, same silhouette as lib/nutScene.ts) -------------

const NUT_SCALE = 2.1;

function nutPoint(t: number, phi: number): [number, number, number] {
  const profile = Math.pow(Math.max(0, 1 - t * t), 0.4);
  const P = (Math.PI * 2) / 3;
  const d = ((((phi - Math.PI / 6) % P) + P) % P) - Math.PI / 3;
  const corner = 1 / Math.cos(d) - 1; // 0 on a face → 1 on a ridge
  let radius = 0.72 + 0.28 * Math.pow(Math.min(1, corner), 0.85);
  radius *= 1 + 0.14 * Math.max(0, Math.sin(phi));
  radius *= 1 + Math.sin(phi * 17 + t * 3) * 0.018 + Math.sin(phi * 31 - t * 5) * 0.01; // grooves
  const r = radius * profile * 0.78;
  return [
    t * 1.15 * NUT_SCALE,
    r * Math.cos(phi) * NUT_SCALE,
    r * Math.sin(phi) * 0.95 * NUT_SCALE,
  ];
}

/** Random points on the nut's surface, with outward normals. */
function sampleNut(count: number) {
  const target = new Float32Array(count * 3);
  const normal = new Float32Array(count * 3);
  const eps = 0.01;
  for (let i = 0; i < count; i++) {
    // Area-weighted along the length (the circumference follows the profile).
    let t = 0;
    for (let tries = 0; tries < 20; tries++) {
      t = MathUtils.randFloat(-0.995, 0.995);
      if (Math.random() < Math.pow(Math.max(0, 1 - t * t), 0.4) + 0.05) break;
    }
    const phi = Math.random() * Math.PI * 2;
    const p = nutPoint(t, phi);
    const pt = nutPoint(t + eps, phi);
    const pp = nutPoint(t, phi + eps);
    const a = [pt[0] - p[0], pt[1] - p[1], pt[2] - p[2]];
    const b = [pp[0] - p[0], pp[1] - p[1], pp[2] - p[2]];
    let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const len = Math.hypot(n[0], n[1], n[2]) || 1;
    n = n.map((v) => v / len);
    // Make sure it points outward (away from the axis).
    if (n[1] * p[1] + n[2] * p[2] < 0) n = n.map((v) => -v);

    const lift = MathUtils.randFloatSpread(0.05);
    target.set([p[0] + n[0] * lift, p[1] + n[1] * lift, p[2] + n[2] * lift], i * 3);
    normal.set(n, i * 3);
  }
  return { target, normal };
}

// --- shaders ----------------------------------------------------------------------

const vertexShader = /* glsl */ `
  attribute vec3 aScatter;
  attribute vec3 aTarget;
  attribute vec3 aNormal;
  attribute vec2 aRand; // x: seed, y: assemble delay
  uniform float uTime;
  uniform float uMix;     // 0 = cloud, 1 = nut (starts at 1)
  uniform float uYaw;
  uniform float uWind;
  uniform float uPx;
  uniform vec3 uPointer;  // world-space, z = 0 plane
  uniform float uPointerOn;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vColor;

  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  void main() {
    float seed = aRand.x;

    // Cloud: a slow swirl, faster near the middle, with a gentle bob.
    vec3 s = aScatter;
    float swirl = uTime * (0.10 + 0.08 * seed) + length(s.xz) * 0.22;
    s.xz = rot(swirl) * s.xz;
    s.y += sin(uTime * 0.4 + seed * 6.2831) * 0.35;

    // Nut: sways back and forth about the vertical, tilted a little.
    vec3 t = aTarget;
    vec3 n = aNormal;
    float yaw = uYaw + sin(uTime * 0.25) * 0.55; // sways, so the side profile stays readable
    t.xz = rot(yaw) * t.xz;
    n.xz = rot(yaw) * n.xz;
    t.xy = rot(0.42) * t.xy;
    n.xy = rot(0.42) * n.xy;

    // Each speck condenses at its own moment.
    float e = smoothstep(0.0, 1.0, clamp(uMix * 1.55 - aRand.y * 0.55, 0.0, 1.0));
    vec3 p = mix(s, t, e);

    // Powder shimmer, a bit stronger while it is still loose.
    float loose = 1.0 - 0.6 * e;
    p += 0.035 * loose * vec3(
      sin(uTime * 1.7 + seed * 41.0),
      cos(uTime * 1.3 + seed * 29.0),
      sin(uTime * 1.1 + seed * 23.0));

    // Scroll wind: specks drift off along their own random direction.
    vec3 dir = normalize(vec3(sin(seed * 91.0), cos(seed * 57.0), sin(seed * 33.0)) + 0.001);
    p += dir * uWind * (0.3 + 1.6 * seed) * (1.0 - 0.45 * e);

    vec4 wp = modelMatrix * vec4(p, 1.0);

    // Pointer: the flour parts around it.
    vec2 d = wp.xy - uPointer.xy;
    float dist = length(d);
    float push = (1.0 - smoothstep(0.0, 2.4, dist)) * uPointerOn;
    wp.xy += normalize(d + vec2(0.0001)) * push * 1.2;
    wp.z += push * 0.9;

    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.6, (0.05 + 0.045 * seed) * uPx / -mv.z);

    // Fake lighting from a key light up-left-front; stronger once assembled.
    vec3 wn = normalize(mat3(modelMatrix) * n);
    float lit = clamp(dot(wn, normalize(vec3(-0.5, 0.75, 0.6))), 0.0, 1.0);
    float shade = mix(1.0, 0.32 + 0.95 * lit, e);
    vColor = mix(uColorA, uColorB, seed) * shade;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    gl_FragColor = vec4(vColor, 1.0);
  }
`;

// --- scene ------------------------------------------------------------------------

type Handle = { dispose: () => void };

const smooth01 = (x: number) => {
  const t = MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

export function mountDustScene(
  canvas: HTMLCanvasElement,
  opts: { track: HTMLElement; onReady?: () => void },
): Handle {
  const { track, onReady } = opts;

  const small = window.innerWidth < 768;
  const COUNT = small ? 7000 : 16000;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 0, 16);

  // --- geometry: per-speck attributes -------------------------------------------
  const { target, normal } = sampleNut(COUNT);
  const scatter = new Float32Array(COUNT * 3);
  const rand = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) {
    // A fat, flattened ball of dust, denser toward the middle.
    const r = Math.pow(Math.random(), 0.55) * 3.7;
    const theta = Math.random() * Math.PI * 2;
    const y = MathUtils.randFloatSpread(2.0) * (1 - r / 7);
    scatter[i * 3] = Math.cos(theta) * r;
    scatter[i * 3 + 1] = y * 3.2;
    scatter[i * 3 + 2] = Math.sin(theta) * r * 0.8;
    rand[i * 2] = Math.random();
    rand[i * 2 + 1] = Math.random();
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(new Float32Array(COUNT * 3), 3));
  geometry.setAttribute('aScatter', new Float32BufferAttribute(scatter, 3));
  geometry.setAttribute('aTarget', new Float32BufferAttribute(target, 3));
  geometry.setAttribute('aNormal', new Float32BufferAttribute(normal, 3));
  geometry.setAttribute('aRand', new Float32BufferAttribute(rand, 2));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uMix: { value: 1 },
      uYaw: { value: 0 },
      uWind: { value: 0 },
      uPx: { value: 600 },
      uPointer: { value: new Vector3(99, 99, 0) },
      uPointerOn: { value: 0 },
      uColorA: { value: new Color('#c7a96f') },
      uColorB: { value: new Color('#f3e6c4') },
    },
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const rig = new Group();
  rig.add(points);
  scene.add(rig);

  // --- sizing / placement ----------------------------------------------------
  let wide = true;
  let halfW = 8;
  let halfH = 4.9;
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wide = w / h > 1.1;
    rig.scale.setScalar(wide ? 1 : 0.62);
    halfH = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
    material.uniforms.uPx.value =
      (h * renderer.getPixelRatio()) / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)));
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // --- input ------------------------------------------------------------------
  let lastY = window.scrollY;
  let rawDelta = 0;
  let velocity = 0;
  let progress = 0;
  let mixValue = 1;
  let pointerIdle = 99;
  const pointer = material.uniforms.uPointer.value as Vector3;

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
  const onPointer = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
    pointer.set((nx * 2 - 1) * halfW, (1 - ny * 2) * halfH, 0);
    pointerIdle = 0;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', onPointer, { passive: true });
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
    pointerIdle += dt;

    velocity = MathUtils.lerp(
      velocity,
      MathUtils.clamp(rawDelta, -80, 80),
      1 - Math.pow(0.004, dt),
    );
    rawDelta = 0;
    readTrack();

    // Dissolve follows the scroll position: a whole nut at the top of the page
    // that crumbles into flour dust as you scroll down (and re-forms going up).
    const targetMix = MathUtils.lerp(1, 0.1, smooth01(progress * 1.1));
    mixValue = MathUtils.lerp(mixValue, targetMix, 1 - Math.pow(0.12, dt));

    const u = material.uniforms;
    u.uTime.value = time;
    u.uMix.value = mixValue;
    u.uYaw.value = progress * Math.PI * 0.9;
    u.uWind.value = MathUtils.lerp(
      u.uWind.value,
      Math.min(1, Math.abs(velocity) / 22),
      1 - Math.pow(0.03, dt),
    );
    u.uPointerOn.value = MathUtils.lerp(
      u.uPointerOn.value,
      pointerIdle < 1.4 ? 1 : 0,
      1 - Math.pow(0.02, dt),
    );

    // Home on the right on wide layouts, low on phones.
    const homeX = wide ? 4.2 : 1.0;
    const homeY = wide ? -0.2 : -2.9;
    rig.position.x = MathUtils.lerp(rig.position.x, homeX, 0.06);
    rig.position.y = MathUtils.lerp(rig.position.y, homeY, 0.06);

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
      window.removeEventListener('pointermove', onPointer);
      scene.remove(rig);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
