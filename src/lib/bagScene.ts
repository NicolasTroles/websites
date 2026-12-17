import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Points,
  Scene,
  ShaderMaterial,
  SpotLight,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Texture,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Heavy bag hanging from a chain, lit from above like a gym at night.
 *
 * The bag is a damped pendulum. Scrolling only leans it softly (down to the
 * right, up to the left), without moving the pendulum. A click or tap is the punch: it dents the leather
 * for a moment and knocks chalk dust off the side that was hit. Left alone
 * the bag settles into a slow idle sway.
 */

export type BagSceneOptions = {
  canvas: HTMLCanvasElement;
  /** Fewer particles and a lower pixel ratio on small screens. */
  lite: boolean;
  /** Font family string for the bag print (already loaded). */
  fontFamily: string;
};

export type BagScene = {
  resize: (width: number, height: number) => void;
  /**
   * Feed the current scroll position (the scene derives direction) and how
   * far its section has travelled through the viewport, 0..1.
   */
  scroll: (y: number, sectionProgress: number) => void;
  /** Direct hit, side: -1 from the left, 1 from the right. */
  /** heightFrac: where it landed, 0 top of the bag to 1 bottom. */
  punch: (side: number, strength?: number, heightFrac?: number) => void;
  /** Bag centre and radius in canvas pixels, for the glove cursor. */
  screenTarget: () => { x: number; y: number; r: number; top: number; bottom: number };
  start: () => void;
  stop: () => void;
  renderOnce: () => void;
  dispose: () => void;
};

const PIVOT_Y = 3.55;
const CHAIN_LENGTH = 1.25;
const BAG_TOP = -1.85; // relative to the pivot
const BAG_HEIGHT = 2.75;
const BAG_RADIUS = 0.66;
const GRAVITY_OVER_L = 3.2; // ω² of the pendulum, ~3.5 s period
const SCROLL_LEAN = 0.05; // max lean from scrolling, in radians (about 3 degrees)

function makeBagTexture(fontFamily: string): CanvasTexture {
  const w = 2048;
  const h = 1356; // matches the bag: circumference 4.15 x height 2.75
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Leather: red base with soft mottling so the light has something to catch.
  ctx.fillStyle = '#b8232a';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = 2 + Math.random() * 14;
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '255,90,90' : '60,0,8'},${0.03 + Math.random() * 0.05})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Navy bands top and bottom, white stitch lines along them.
  const band = (y: number, height: number) => {
    ctx.fillStyle = '#13214b';
    ctx.fillRect(0, y, w, height);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 10]);
    for (const sy of [y + 10, y + height - 10]) {
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(w, sy);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  };
  band(h * 0.1, h * 0.09);
  band(h * 0.83, h * 0.07);

  // Vertical seams.
  ctx.strokeStyle = 'rgba(40,0,6,0.45)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const x = (w / 4) * i + w / 8;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Print, twice around the bag so it reads from the front at rest.
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const cx of [w * 0.25, w * 0.75]) {
    ctx.font = `200px ${fontFamily}`;
    ctx.fillText('BILLY', cx, h * 0.42);
    ctx.font = `120px ${fontFamily}`;
    ctx.fillText('BOXING', cx, h * 0.6);
    ctx.font = `44px ${fontFamily}`;
    ctx.fillText('★  DESDE 2014  ★', cx, h * 0.72);
  }
  ctx.restore();

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Profile of the bag, rotated around Y by LatheGeometry. */
function bagProfile(): Vector2[] {
  const pts: Vector2[] = [];
  const r = BAG_RADIUS;
  const cap = 0.16;
  pts.push(new Vector2(0.001, 0));
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push(new Vector2(r - cap + Math.sin(a) * cap, cap - Math.cos(a) * cap));
  }
  for (let i = 1; i < 10; i++) {
    // Slight belly so it reads as stuffed leather, not a tube.
    const t = i / 10;
    pts.push(new Vector2(r + Math.sin(t * Math.PI) * 0.035, cap + t * (BAG_HEIGHT - cap * 2)));
  }
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push(new Vector2(r - cap + Math.cos(a) * cap, BAG_HEIGHT - cap + Math.sin(a) * cap));
  }
  pts.push(new Vector2(0.001, BAG_HEIGHT));
  return pts;
}

const dustVertex = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;
  uniform float uPixelRatio;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (8.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const dustFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

export function createBagScene({ canvas, lite, fontFamily }: BagSceneOptions): BagScene {
  const renderer = new WebGLRenderer({ canvas, antialias: !lite, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1.5 : 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envMap = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.35;

  const camera = new PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0.35, 8.4);

  // ---- Lights: hard top light, cold rim from behind, a red bounce.
  const spot = new SpotLight(0xfff1dc, 160, 20, Math.PI / 7, 0.55, 1.6);
  spot.position.set(1.2, 7.5, 3.5);
  const ambient = new AmbientLight(0x2a3a70, 0.6);
  const rim = new DirectionalLight(0x6e8cff, 2.2);
  rim.position.set(-4, 2, -5);
  const bounce = new PointLight(0xff3b3b, 6, 9, 2);
  bounce.position.set(3, -2, 2);
  scene.add(spot, ambient, rim, bounce);

  // ---- Rig: pivot → chain → swivel → straps → bag.
  const pivot = new Group();
  pivot.position.y = PIVOT_Y;
  scene.add(pivot);
  spot.target = pivot;

  const steel = new MeshStandardMaterial({ color: 0xa9b1c4, metalness: 1, roughness: 0.32 });
  const linkGeo = new TorusGeometry(0.085, 0.024, 8, 18);
  const links = Math.round(CHAIN_LENGTH / 0.13);
  for (let i = 0; i < links; i++) {
    const link = new Mesh(linkGeo, steel);
    link.scale.set(1, 1.55, 1);
    link.position.y = -i * 0.13;
    link.rotation.y = i % 2 ? Math.PI / 2 : 0;
    pivot.add(link);
  }
  const swivelY = -CHAIN_LENGTH - 0.02;
  const swivelGeo = new TorusGeometry(0.13, 0.035, 10, 24);
  const swivel = new Mesh(swivelGeo, steel);
  swivel.position.y = swivelY;
  pivot.add(swivel);

  const strapGeo = new CylinderGeometry(0.012, 0.012, 1, 6);
  strapGeo.translate(0, -0.5, 0);
  // Four straps from the swivel down to the rim of the top cap.
  const strapLen = Math.hypot(BAG_RADIUS * 0.72, swivelY - BAG_TOP);
  const tilt = Math.atan2(BAG_RADIUS * 0.72, swivelY - BAG_TOP);
  for (let i = 0; i < 4; i++) {
    const strap = new Mesh(strapGeo, steel);
    strap.position.y = swivelY;
    strap.scale.y = strapLen;
    strap.rotation.order = 'YXZ';
    strap.rotation.set(tilt, (i / 4) * Math.PI * 2 + Math.PI / 4, 0);
    pivot.add(strap);
  }

  const bagMap: Texture = makeBagTexture(fontFamily);
  const bagGeo = new LatheGeometry(bagProfile(), 64);
  bagGeo.translate(0, -BAG_HEIGHT, 0); // origin at the top cap
  const leather = new MeshStandardMaterial({
    map: bagMap,
    roughness: 0.5,
    metalness: 0.04,
  });
  const bagHolder = new Group();
  bagHolder.position.y = BAG_TOP;
  pivot.add(bagHolder);
  const bag = new Mesh(bagGeo, leather);
  bag.rotation.y = -Math.PI / 2; // first print faces the camera
  bagHolder.add(bag);

  // ---- Dust hanging in the light.
  const dustCount = lite ? 110 : 260;
  const dustPos = new Float32Array(dustCount * 3);
  const dustSize = new Float32Array(dustCount);
  const dustAlpha = new Float32Array(dustCount);
  const dustSeed = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 7;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    dustSize[i] = 2 + Math.random() * 5;
    dustAlpha[i] = 0.15 + Math.random() * 0.35;
    dustSeed[i] = Math.random() * 100;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aSize', new BufferAttribute(dustSize, 1));
  dustGeo.setAttribute('aAlpha', new BufferAttribute(dustAlpha, 1));
  const dustMat = new ShaderMaterial({
    vertexShader: dustVertex,
    fragmentShader: dustFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uColor: { value: new Color(0xffe6c7) },
      uPixelRatio: { value: renderer.getPixelRatio() },
    },
  });
  const dust = new Points(dustGeo, dustMat);
  scene.add(dust);

  // ---- Chalk burst at the impact point.
  const burstCount = lite ? 40 : 80;
  const burstPos = new Float32Array(burstCount * 3);
  const burstVel = new Float32Array(burstCount * 3);
  const burstSize = new Float32Array(burstCount);
  const burstAlpha = new Float32Array(burstCount);
  const burstLife = new Float32Array(burstCount);
  for (let i = 0; i < burstCount; i++) burstSize[i] = 3 + Math.random() * 6;
  const burstGeo = new BufferGeometry();
  burstGeo.setAttribute('position', new BufferAttribute(burstPos, 3));
  burstGeo.setAttribute('aSize', new BufferAttribute(burstSize, 1));
  burstGeo.setAttribute('aAlpha', new BufferAttribute(burstAlpha, 1));
  const burstMat = dustMat.clone();
  burstMat.uniforms.uColor.value = new Color(0xffffff);
  const burst = new Points(burstGeo, burstMat);
  scene.add(burst);
  let burstCursor = 0;

  // ---- State.
  let angleZ = 0.06; // swing in the screen plane
  let velZ = 0;
  let angleX = 0; // toward / away from the camera
  let velX = 0;
  let twist = 0;
  let twistVel = 0;
  let dent = 0; // squash after a hit, springs back
  let dentVel = 0;
  let flash = 0;

  let lastScrollY: number | null = null;
  let lean = 0; // soft tilt from scrolling, outside the pendulum
  let leanTarget = 0;
  let progress = 0; // -0.25..0.25: a short dolly while the section crosses the screen
  let camProgress = 0;
  let distScale = 1; // pulls the camera back on narrow boxes
  let viewW = 1;
  let viewH = 1;
  const probe = new Vector3();

  let raf = 0;
  let running = false;
  let last = 0;
  let elapsed = 0;

  const punch = (side: number, strength = 1, heightFrac = 0.35 + Math.random() * 0.25) => {
    const s = Math.min(1.6, strength);
    // A hit from the left (side -1) sends the bag right: +Z rotation is
    // counter-clockwise around the pivot, which moves the bottom right.
    velZ = Math.max(-0.8, Math.min(0.8, velZ - side * 0.7 * s));
    velX += (Math.random() - 0.3) * 0.25 * s;
    twistVel += side * (0.8 + Math.random() * 0.6) * s;
    dentVel += 4.5 * s;
    flash = Math.min(1, flash + 0.6 * s);

    // Chalk off the side that was hit, at the bag's current height.
    const frac = Math.max(0.05, Math.min(0.95, heightFrac));
    const worldY = PIVOT_Y + BAG_TOP - BAG_HEIGHT * frac;
    const hitX = Math.sin(angleZ) * (PIVOT_Y - worldY) + side * BAG_RADIUS;
    const n = Math.round(burstCount * 0.5);
    for (let k = 0; k < n; k++) {
      const i = burstCursor;
      burstCursor = (burstCursor + 1) % burstCount;
      burstPos[i * 3] = hitX;
      burstPos[i * 3 + 1] = worldY + (Math.random() - 0.5) * 0.5;
      burstPos[i * 3 + 2] = 0.4 + Math.random() * 0.3;
      burstVel[i * 3] = side * (0.6 + Math.random() * 1.8);
      burstVel[i * 3 + 1] = (Math.random() - 0.3) * 1.4;
      burstVel[i * 3 + 2] = (Math.random() - 0.2) * 1.2;
      burstLife[i] = 1;
    }
  };

  const step = (dt: number) => {
    elapsed += dt;

    // Pendulum, semi-implicit Euler. Damped so it settles in ~5 s.
    velZ += (-GRAVITY_OVER_L * Math.sin(angleZ) - 0.75 * velZ) * dt;
    angleZ = Math.max(-0.5, Math.min(0.5, angleZ + velZ * dt));
    velX += (-GRAVITY_OVER_L * Math.sin(angleX) - 0.9 * velX) * dt;
    angleX += velX * dt;
    twistVel += (-2.2 * twist - 1.1 * twistVel) * dt;
    twist += twistVel * dt;
    dentVel += (-180 * dent - 14 * dentVel) * dt;
    dent += dentVel * dt;
    flash = Math.max(0, flash - dt * 2.5);

    // Idle sway when nothing is happening.
    const idle = Math.sin(elapsed * 0.9) * 0.012;

    lean += (leanTarget - lean) * Math.min(1, dt * 3);
    leanTarget *= Math.max(0, 1 - dt * 2.5);

    pivot.rotation.z = angleZ + idle + lean;
    pivot.rotation.x = angleX;
    bagHolder.rotation.y = twist;
    const d = Math.max(-0.12, Math.min(0.12, dent * 0.05));
    bag.scale.set(1 - d, 1 + d * 0.4, 1 + d * 0.6);

    spot.intensity = 160 + flash * 120;
    bounce.intensity = 6 + flash * 10;

    // Camera eases in and down as the hero scrolls away.
    camProgress += (progress - camProgress) * Math.min(1, dt * 4);
    camera.position.z = (8.4 - camProgress * 1.8) * distScale;
    camera.position.y = 0.35 - camProgress * 1.2;
    camera.position.x = Math.sin(elapsed * 0.25) * 0.15;
    camera.lookAt(0, 0.05 - camProgress * 1.2, 0);

    // Dust drifts slowly and gets pushed by the swing.
    for (let i = 0; i < dustCount; i++) {
      const sd = dustSeed[i];
      dustPos[i * 3] += (Math.sin(elapsed * 0.3 + sd) * 0.02 + velZ * -0.01) * dt * 6;
      dustPos[i * 3 + 1] += Math.cos(elapsed * 0.2 + sd) * 0.02 * dt * 6;
      if (dustPos[i * 3] > 3.5) dustPos[i * 3] = -3.5;
      if (dustPos[i * 3] < -3.5) dustPos[i * 3] = 3.5;
    }
    dustGeo.attributes.position.needsUpdate = true;

    for (let i = 0; i < burstCount; i++) {
      if (burstLife[i] <= 0) {
        burstAlpha[i] = 0;
        continue;
      }
      burstLife[i] -= dt * 1.4;
      burstVel[i * 3 + 1] -= dt * 1.2;
      burstPos[i * 3] += burstVel[i * 3] * dt;
      burstPos[i * 3 + 1] += burstVel[i * 3 + 1] * dt;
      burstPos[i * 3 + 2] += burstVel[i * 3 + 2] * dt;
      burstAlpha[i] = Math.max(0, burstLife[i]) * 0.7;
    }
    burstGeo.attributes.position.needsUpdate = true;
    burstGeo.attributes.aAlpha.needsUpdate = true;
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    step(dt);
    renderer.render(scene, camera);
  };

  return {
    resize(width, height) {
      viewW = width;
      viewH = height;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep the whole bag in frame on narrow boxes.
      camera.fov = camera.aspect < 0.8 ? 40 : 34;
      distScale = camera.aspect < 0.8 ? 1.25 : 1;
      camera.updateProjectionMatrix();
      if (!running) renderer.render(scene, camera);
    },
    scroll(y, sectionProgress) {
      progress = (Math.max(0, Math.min(1, sectionProgress)) - 0.5) * 0.5;
      if (lastScrollY === null) {
        lastScrollY = y;
        return;
      }
      const delta = y - lastScrollY;
      lastScrollY = y;
      // Scroll never touches the physics: it only sets a small lean that
      // eases in and back out. Punches belong to the click.
      leanTarget = Math.max(-1, Math.min(1, delta / 80)) * SCROLL_LEAN;
    },
    punch,
    screenTarget() {
      bagHolder.updateWorldMatrix(true, false);
      const toPx = (y: number) => {
        probe.set(0, y, 0);
        bagHolder.localToWorld(probe);
        probe.project(camera);
        return { x: ((probe.x + 1) / 2) * viewW, y: ((1 - probe.y) / 2) * viewH };
      };
      const top = toPx(-BAG_HEIGHT * 0.08);
      const bottom = toPx(-BAG_HEIGHT * 0.92);
      const mid = toPx(-BAG_HEIGHT * 0.45);
      probe.set(0, -BAG_HEIGHT * 0.45, 0);
      bagHolder.localToWorld(probe);
      const dist = probe.distanceTo(camera.position);
      const r = (BAG_RADIUS / (2 * dist * Math.tan((camera.fov * Math.PI) / 360))) * viewH;
      return { x: mid.x, y: mid.y, r, top: top.y, bottom: bottom.y };
    },
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    renderOnce() {
      step(0);
      renderer.render(scene, camera);
    },
    dispose() {
      cancelAnimationFrame(raf);
      running = false;
      linkGeo.dispose();
      swivelGeo.dispose();
      strapGeo.dispose();
      bagGeo.dispose();
      steel.dispose();
      leather.dispose();
      bagMap.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      envMap.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
