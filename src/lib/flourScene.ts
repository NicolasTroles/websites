/**
 * "Farinha no pote" — a three.js scene behind the hero and manifesto.
 *
 * A wooden scoop hangs above a glass jar and pours a thin, steady stream of
 * beige flour into it. The flour lands on a heap that grows as the page is
 * scrolled, and every landing lifts a soft puff of dust.
 *
 *   - Grains: ~900 pooled points, simulated on the CPU (gravity, a little air
 *     turbulence, collision with the heap and the jar wall).
 *   - Dust: ~140 big, soft, short-lived sprites born at the impact point.
 *   - Jar: a glass cylinder lit by a studio-room environment (reflections),
 *     with a kraft label painted on a canvas and a thick glass base.
 *   - Flour in the jar: a column + a conical heap, both with a painted grain
 *     texture; the heap's profile matches the collision test for the grains,
 *     so they really land on what you see.
 *
 * Direction matters, but gently, and is fully reversible:
 *   - the scroll POSITION sets how full the jar is: scrolling DOWN fills it,
 *     scrolling UP lets the level sink back (smoothed, never a snap);
 *   - the scroll VELOCITY pours the flour: the scoop tips and a stream falls
 *     only while the page scrolls down, thicker the faster you go; at rest
 *     (or scrolling up) the scoop sits upright and nothing falls; scrolling
 *     UP drains the jar: flour lifts off the heap and flies back to the scoop.
 *
 * Loaded with a dynamic import() from Scene.tsx, only when the band is near
 * the viewport and only if WebGL + motion are allowed.
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Points,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  Color,
  Vector3,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// --- tiny seeded noise (for the painted textures) -------------------------------

function hash(ix: number, iy: number, seed: number) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 982451653)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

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

type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function toTexture(canvas: HTMLCanvasElement) {
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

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
  return toTexture(canvas);
}

/** Beige flour: warm base, soft clumps, fine speckle. */
const flourMap = () =>
  paint(256, (u, v) => {
    const clump = vnoise(u * 8, v * 8, 8, 3) * 0.6 + vnoise(u * 24, v * 24, 24, 9) * 0.4;
    const speck = hash(Math.floor(u * 256), Math.floor(v * 256), 5);
    let c = mix([226, 205, 166], [240, 226, 192], clump);
    c = mix(c, [200, 176, 136], speck > 0.93 ? 0.6 : 0);
    return c;
  });

/** Wood grain running along the handle (u around, v along). */
const woodMap = () =>
  paint(256, (u, v) => {
    const grain = vnoise(u * 6, v * 40, 6, 21) * 0.6 + vnoise(u * 12, v * 90, 12, 33) * 0.4;
    return mix([150, 98, 54], [196, 140, 82], grain);
  });

/** Kraft-paper label for the jar. */
function labelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#d8bd92';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2500; i++) {
    ctx.fillStyle = `rgba(90,60,30,${Math.random() * 0.07})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  ctx.strokeStyle = '#3d2112';
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, 456, 456);
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, 424, 424);
  ctx.fillStyle = '#2b1609';
  ctx.textAlign = 'center';
  ctx.font = 'italic 600 112px Georgia, "Times New Roman", serif';
  ctx.fillText('Farinha', 256, 238);
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText('NATURAL · A GRANEL', 256, 300);
  ctx.fillStyle = '#3f6310';
  ctx.fillRect(176, 330, 160, 4);
  ctx.fillStyle = '#2b1609';
  ctx.font = '600 30px Georgia, serif';
  ctx.fillText('Castanha Brasil', 256, 392);
  return toTexture(canvas);
}

// --- particle shader ------------------------------------------------------------

const vertexShader = /* glsl */ `
  attribute float size;
  attribute float alpha;
  uniform float uPx;
  varying float vAlpha;
  void main() {
    vAlpha = alpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.0, size * uPx / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uSoft;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = (1.0 - smoothstep(uSoft, 1.0, d)) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

function makePoints(count: number, color: string, soft: number) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute('size', new Float32BufferAttribute(new Float32Array(count), 1));
  geometry.setAttribute('alpha', new Float32BufferAttribute(new Float32Array(count), 1));
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: { uPx: { value: 600 }, uColor: { value: new Color(color) }, uSoft: { value: soft } },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return { points, geometry, material };
}

// --- scene ---------------------------------------------------------------------

type Handle = { dispose: () => void };

// Jar, in rig-local units.
const R_OUT = 1.6;
const R_IN = 1.5;
const BASE_Y = -4.2;
const JAR_H = 3.6;
const FLOOR_Y = BASE_Y + 0.2;
const INNER_H = 3.15;
const R_HEAP = R_IN - 0.02;
const PEAK = 0.5;
const JAR_TOP = BASE_Y + JAR_H;

const GRAINS = 900;
const DUST = 140;

const smooth01 = (x: number) => {
  const t = MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

export function mountFlourScene(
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

  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.add(new AmbientLight('#ffe6c2', 0.4));
  const key = new DirectionalLight('#fff0d6', 2.2);
  key.position.set(-5, 7, 9);
  scene.add(key);

  const rig = new Group();
  scene.add(rig);

  // --- jar -------------------------------------------------------------------
  const glassMat = new MeshPhysicalMaterial({
    color: '#dcefe6',
    transparent: true,
    opacity: 0.2,
    roughness: 0.04,
    metalness: 0,
    envMapIntensity: 1.7,
    side: DoubleSide,
    depthWrite: false,
  });
  const glass = new Mesh(new CylinderGeometry(R_OUT, R_OUT, JAR_H, 72, 1, true), glassMat);
  glass.position.y = BASE_Y + JAR_H / 2;
  glass.renderOrder = 3;
  rig.add(glass);

  const baseMat = new MeshPhysicalMaterial({
    color: '#8fb7a0',
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    envMapIntensity: 1.5,
    depthWrite: false,
  });
  const base = new Mesh(new CylinderGeometry(R_OUT, R_OUT, 0.2, 72), baseMat);
  base.position.y = BASE_Y + 0.1;
  base.renderOrder = 3;
  rig.add(base);

  const rimGeometry = new TorusGeometry(R_OUT - 0.02, 0.07, 18, 72);
  const rim = new Mesh(rimGeometry, glassMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = JAR_TOP;
  rim.renderOrder = 3;
  rig.add(rim);

  const label = labelTexture();
  const labelMat = new MeshStandardMaterial({ map: label, roughness: 0.9 });
  const labelMesh = new Mesh(
    new CylinderGeometry(R_OUT + 0.015, R_OUT + 0.015, 1.5, 48, 1, true, -0.78, 1.56),
    labelMat,
  );
  labelMesh.position.y = BASE_Y + 1.5;
  rig.add(labelMesh);

  // --- flour in the jar ---------------------------------------------------------
  const fMap = flourMap();
  const flourMat = new MeshStandardMaterial({
    map: fMap,
    bumpMap: fMap,
    bumpScale: 1.4,
    roughness: 0.95,
    color: '#d9bf8c',
  });
  const columnGeometry = new CylinderGeometry(R_IN - 0.02, R_IN - 0.02, 1, 72);
  columnGeometry.translate(0, 0.5, 0);
  const column = new Mesh(columnGeometry, flourMat);
  column.position.y = FLOOR_Y;
  rig.add(column);

  // Conical heap: a hemisphere with a (1-ρ²)^0.9 profile (same as the collision
  // test below), roughened with noise so it reads as loose powder.
  const heapGeometry = new SphereGeometry(1, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2);
  {
    const pos = heapGeometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const rho = Math.min(1, Math.hypot(x, z));
      const wobble = (vnoise(x * 5 + 7, z * 5 + 7, 1000, 4) - 0.5) * 0.06 * (1 - rho * rho);
      pos.setY(i, Math.pow(Math.max(0, 1 - rho * rho), 0.9) + wobble);
    }
    heapGeometry.computeVertexNormals();
  }
  const heap = new Mesh(heapGeometry, flourMat);
  heap.scale.set(R_HEAP, PEAK, R_HEAP);
  rig.add(heap);

  // --- scoop ------------------------------------------------------------------
  const wMap = woodMap();
  const woodMat = new MeshStandardMaterial({
    map: wMap,
    roughness: 0.6,
    side: DoubleSide,
  });
  const scoop = new Group();
  const BOWL_R = 0.62;
  const bowl = new Mesh(
    new SphereGeometry(BOWL_R, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    woodMat,
  );
  scoop.add(bowl);
  const lipRing = new Mesh(new TorusGeometry(BOWL_R, 0.045, 12, 48), woodMat);
  lipRing.rotation.x = Math.PI / 2;
  scoop.add(lipRing);
  const handle = new Mesh(new CylinderGeometry(0.075, 0.105, 1.7, 20), woodMat);
  handle.rotation.z = Math.PI / 2;
  handle.position.set(BOWL_R + 0.75, 0.02, 0);
  scoop.add(handle);
  const knob = new Mesh(new SphereGeometry(0.13, 20, 14), woodMat);
  knob.position.set(BOWL_R + 1.6, 0.02, 0);
  scoop.add(knob);
  scoop.position.set(BOWL_R * 0.41, 2.6, 0.05); // lip ends up above the jar centre
  rig.add(scoop);

  // --- particles ---------------------------------------------------------------
  const grains = makePoints(GRAINS, '#efdfba', 0.55);
  grains.points.renderOrder = 1;
  rig.add(grains.points);
  const dust = makePoints(DUST, '#f2e6c8', 0.0);
  dust.points.renderOrder = 2;
  rig.add(dust.points);

  const gPos = grains.geometry.attributes.position as Float32BufferAttribute;
  const gSize = grains.geometry.attributes.size as Float32BufferAttribute;
  const gAlpha = grains.geometry.attributes.alpha as Float32BufferAttribute;
  const gVel = new Float32Array(GRAINS * 3);
  const gOn = new Uint8Array(GRAINS);

  const dPos = dust.geometry.attributes.position as Float32BufferAttribute;
  const dSize = dust.geometry.attributes.size as Float32BufferAttribute;
  const dAlpha = dust.geometry.attributes.alpha as Float32BufferAttribute;
  const dVel = new Float32Array(DUST * 3);
  const dLife = new Float32Array(DUST); // 0..1, >=1 means free
  const dMax = new Float32Array(DUST);
  const dS0 = new Float32Array(DUST);
  const dA0 = new Float32Array(DUST);
  dLife.fill(1);
  let dustCursor = 0;

  // --- sizing / placement ----------------------------------------------------
  let wide = true;
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wide = w / h > 1.1;
    rig.scale.setScalar(wide ? 0.82 : 0.56);
    const px = (h * renderer.getPixelRatio()) / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)));
    grains.material.uniforms.uPx.value = px;
    dust.material.uniforms.uPx.value = px;
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // --- scroll state ----------------------------------------------------------
  let lastY = window.scrollY;
  let rawDelta = 0;
  let velocity = 0;
  let progress = 0;
  let fill = -1; // 0..1 of the jar's inner height, eased toward its target (-1 = unset)
  let pour = 0;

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

  // --- simulation ------------------------------------------------------------
  const lip = new Vector3();
  let spawnAcc = 0;
  let returnAcc = 0;
  let dustAcc = 0;

  const heapTop = (r: number, fillH: number) => {
    const rho = Math.min(1, r / R_HEAP);
    return FLOOR_Y + fillH + PEAK * Math.pow(Math.max(0, 1 - rho * rho), 0.9);
  };

  const emitDust = (x: number, y: number, z: number) => {
    const i = dustCursor;
    dustCursor = (dustCursor + 1) % DUST;
    dPos.setXYZ(i, x, y, z);
    dVel[i * 3] = MathUtils.randFloatSpread(0.5);
    dVel[i * 3 + 1] = MathUtils.randFloat(0.25, 0.6);
    dVel[i * 3 + 2] = MathUtils.randFloatSpread(0.5);
    dLife[i] = 0;
    dMax[i] = MathUtils.randFloat(1.8, 3.2);
    dS0[i] = MathUtils.randFloat(0.25, 0.45);
    dA0[i] = MathUtils.randFloat(0.035, 0.07);
  };

  const spawnGrain = (rz: number) => {
    for (let i = 0; i < GRAINS; i++) {
      if (gOn[i]) continue;
      gOn[i] = 1;
      gPos.setXYZ(
        i,
        lip.x + MathUtils.randFloatSpread(0.1),
        lip.y + MathUtils.randFloatSpread(0.04),
        lip.z + MathUtils.randFloatSpread(0.1),
      );
      // Leaves the lip heading slightly outward, then gravity takes over.
      gVel[i * 3] = -Math.sin(rz) * 0.25 + MathUtils.randFloatSpread(0.18);
      gVel[i * 3 + 1] = -0.2 - Math.random() * 0.4;
      gVel[i * 3 + 2] = MathUtils.randFloatSpread(0.14);
      gSize.setX(i, MathUtils.randFloat(0.07, 0.13));
      gAlpha.setX(i, MathUtils.randFloat(0.75, 1));
      return;
    }
  };

  // Scrolling up: flour lifts off the heap and flies back up into the scoop.
  const spawnReturn = (fillH: number) => {
    for (let i = 0; i < GRAINS; i++) {
      if (gOn[i]) continue;
      gOn[i] = 2;
      const x = MathUtils.randFloatSpread(0.5);
      const z = MathUtils.randFloatSpread(0.5);
      const y = heapTop(Math.hypot(x, z), fillH) + 0.04;
      gPos.setXYZ(i, x, y, z);
      const dx = lip.x - x + MathUtils.randFloatSpread(0.3);
      const dy = lip.y - y;
      const dz = lip.z - z;
      const len = Math.hypot(dx, dy, dz) || 1;
      const speed = MathUtils.randFloat(4.5, 6.5);
      gVel[i * 3] = (dx / len) * speed;
      gVel[i * 3 + 1] = (dy / len) * speed;
      gVel[i * 3 + 2] = (dz / len) * speed;
      gSize.setX(i, MathUtils.randFloat(0.07, 0.13));
      gAlpha.setX(i, MathUtils.randFloat(0.6, 0.9));
      return;
    }
  };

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

    // Jar level: position-bound (reversible) + a slow creep while at rest.
    // Jar level follows the scroll position only (reversible): the flour never
    // creeps up on its own. First frame snaps to the target, no drift on load.
    const target = MathUtils.clamp(MathUtils.lerp(0.08, 0.84, smooth01(progress)), 0.04, 0.84);
    fill = fill < 0 ? target : MathUtils.lerp(fill, target, 1 - Math.pow(0.05, dt));
    const fillH = fill * INNER_H;
    column.scale.y = Math.max(0.001, fillH);
    heap.position.y = FLOOR_Y + fillH;

    // Pouring only happens while the page scrolls DOWN: `pourNow` is 0 at rest
    // and when scrolling up, 1 at a brisk scroll. The scoop tips forward with it
    // and rights itself when the scrolling stops.
    const pourNow = MathUtils.clamp((velocity - 1) / 14, 0, 1);
    pour = MathUtils.lerp(pour, pourNow, 1 - Math.pow(0.04, dt));
    const rz = 0.5 + 0.65 * pour + Math.sin(time * 0.7) * 0.01;
    scoop.rotation.z = rz;
    // Keep the lip hovering over the jar centre whatever the tilt.
    scoop.position.x = BOWL_R * Math.cos(rz);
    scoop.position.y = 2.5 + BOWL_R * Math.sin(rz) + Math.sin(time * 0.6) * 0.03;
    lip.set(
      scoop.position.x - BOWL_R * Math.cos(rz),
      scoop.position.y - BOWL_R * Math.sin(rz),
      scoop.position.z,
    );

    // Stream: thicker the faster you scroll down; nothing at rest.
    const rate = pourNow > 0.02 && pour > 0.3 ? 40 + 300 * pourNow : 0;
    spawnAcc = rate > 0 ? Math.min(spawnAcc + rate * dt, 24) : 0;
    while (spawnAcc >= 1) {
      spawnGrain(rz);
      spawnAcc -= 1;
    }

    // Scrolling up drains the jar: grains fly back from the heap to the scoop.
    const upNow = MathUtils.clamp((-velocity - 1) / 14, 0, 1);
    const upRate = upNow > 0.02 ? 40 + 300 * upNow : 0;
    returnAcc = upRate > 0 ? Math.min(returnAcc + upRate * dt, 24) : 0;
    while (returnAcc >= 1) {
      spawnReturn(fillH);
      returnAcc -= 1;
    }

    // Grains.
    let landings = 0;
    for (let i = 0; i < GRAINS; i++) {
      if (!gOn[i]) continue;
      const k = i * 3;
      if (gOn[i] === 2) {
        // Returning grain: straight flight to the lip, no gravity.
        const rx = gPos.getX(i) + gVel[k] * dt;
        const ry = gPos.getY(i) + gVel[k + 1] * dt;
        const rzp = gPos.getZ(i) + gVel[k + 2] * dt;
        if (ry >= lip.y - 0.05) {
          gOn[i] = 0;
          gAlpha.setX(i, 0);
        } else {
          gPos.setXYZ(i, rx, ry, rzp);
        }
        continue;
      }
      gVel[k + 1] -= 7.5 * dt;
      // A breath of air turbulence so the stream isn't a ruler-straight line.
      gVel[k] += Math.sin(time * 3 + gPos.getY(i) * 2.2 + i) * 0.35 * dt;
      gVel[k + 2] += Math.cos(time * 2.6 + gPos.getY(i) * 1.9 + i * 1.3) * 0.35 * dt;

      let x = gPos.getX(i) + gVel[k] * dt;
      const y = gPos.getY(i) + gVel[k + 1] * dt;
      let z = gPos.getZ(i) + gVel[k + 2] * dt;

      let r = Math.hypot(x, z);
      if (y < JAR_TOP && r > R_IN - 0.06) {
        const s = (R_IN - 0.06) / r;
        x *= s;
        z *= s;
        gVel[k] *= -0.2;
        gVel[k + 2] *= -0.2;
        r = R_IN - 0.06;
      }

      if (y <= heapTop(r, fillH)) {
        gOn[i] = 0;
        gAlpha.setX(i, 0);
        landings++;
        if (landings % 25 === 0) emitDust(x, y + 0.05, z);
        continue;
      }
      gPos.setXYZ(i, x, y, z);
    }
    grains.geometry.attributes.position.needsUpdate = true;
    grains.geometry.attributes.alpha.needsUpdate = true;
    grains.geometry.attributes.size.needsUpdate = true;

    // A steady, faint haze at the impact point even between landings.
    dustAcc += dt * rate * 0.012;
    while (dustAcc >= 1) {
      emitDust(
        MathUtils.randFloatSpread(0.25),
        heapTop(0.1, fillH) + 0.05,
        MathUtils.randFloatSpread(0.25),
      );
      dustAcc -= 1;
    }

    // Dust.
    for (let i = 0; i < DUST; i++) {
      if (dLife[i] >= 1) {
        dAlpha.setX(i, 0);
        continue;
      }
      dLife[i] += dt / dMax[i];
      const k = i * 3;
      dVel[k] *= 0.985;
      dVel[k + 1] *= 0.985;
      dVel[k + 2] *= 0.985;
      let x = dPos.getX(i) + dVel[k] * dt;
      const y = Math.min(JAR_TOP - 0.1, dPos.getY(i) + dVel[k + 1] * dt);
      let z = dPos.getZ(i) + dVel[k + 2] * dt;
      const r = Math.hypot(x, z);
      if (r > R_IN - 0.1) {
        const s = (R_IN - 0.1) / r;
        x *= s;
        z *= s;
      }
      dPos.setXYZ(i, x, y, z);
      const life = dLife[i];
      dSize.setX(i, dS0[i] * (1 + life * 2.2));
      dAlpha.setX(i, dA0[i] * Math.pow(1 - life, 1.3) * smooth01(life * 12));
    }
    dust.geometry.attributes.position.needsUpdate = true;
    dust.geometry.attributes.alpha.needsUpdate = true;
    dust.geometry.attributes.size.needsUpdate = true;

    // Rig: home on the right on wide layouts, low on phones; a slow turn that
    // follows the scroll position (reversible) for a touch of depth.
    const homeX = wide ? 4.6 : 1.3;
    const homeY = wide ? -0.35 : -1.4;
    rig.position.x = MathUtils.lerp(rig.position.x, homeX, 0.06);
    rig.position.y = MathUtils.lerp(rig.position.y, homeY, 0.06);
    rig.rotation.y = (progress - 0.5) * 0.4;
    rig.rotation.x = 0.05;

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
      scene.remove(rig);
      for (const g of [
        glass.geometry,
        base.geometry,
        rimGeometry,
        labelMesh.geometry,
        columnGeometry,
        heapGeometry,
        bowl.geometry,
        lipRing.geometry,
        handle.geometry,
        knob.geometry,
        grains.geometry,
        dust.geometry,
      ]) {
        g.dispose();
      }
      for (const m of [
        glassMat,
        baseMat,
        labelMat,
        flourMat,
        woodMat,
        grains.material,
        dust.material,
      ]) {
        m.dispose();
      }
      label?.dispose();
      fMap?.dispose();
      wMap?.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
