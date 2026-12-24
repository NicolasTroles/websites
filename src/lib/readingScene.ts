import {
  DirectionalLight,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
  type Texture,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * A tarot reading driven by scroll. A fan of face-down cards waits in the hero;
 * each panel of the track draws one card from the fan and turns it over, and
 * the last panel lays the four consultations side by side.
 *
 * Scroll position decides the pose (so scrolling up puts the cards back), and
 * scroll velocity opens the fan going down, closes it going up, and spins the
 * compass behind it either way.
 */

const CARD_W = 1.73;
const CARD_H = 3;
const FACES = ['star', 'justice', 'hermit', 'moon', 'world'] as const;
type Face = (typeof FACES)[number];

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };
type Layout = { wide: boolean; w: number; h: number };
type Card = { group: Group; slot: number; service: number; star: boolean };

const FACE_DOWN = Math.PI;
const FAN_COUNT = 11;
const MIDDLE = (FAN_COUNT - 1) / 2;
/** Fan slot of each service card, in reading order. */
const SERVICE_SLOTS = [2, 8, 3, 7];
const LAST_STAGE = SERVICE_SLOTS.length + 1;

function cardShape(w: number, h: number, r: number) {
  const x = w / 2;
  const y = h / 2;
  const shape = new Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.quadraticCurveTo(x, -y, x, -y + r);
  shape.lineTo(x, y - r);
  shape.quadraticCurveTo(x, y, x - r, y);
  shape.lineTo(-x + r, y);
  shape.quadraticCurveTo(-x, y, -x, y - r);
  shape.lineTo(-x, -y + r);
  shape.quadraticCurveTo(-x, -y, -x + r, -y);
  return shape;
}

/** ShapeGeometry writes positions into the UVs; bring them back to 0..1. */
function normalizeUv(geometry: BufferGeometry) {
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) / CARD_W + 0.5, uv.getY(i) / CARD_H + 0.5);
  }
  return geometry;
}

function fanPose(slot: number, layout: Layout, stage: number, spread: number): Pose {
  const { wide, w, h } = layout;
  const drawing = stage > 0;
  // Small tablets show the whole fan, so it opens less to stay clear of the title.
  const step = (wide ? 0.132 : w > h * 0.55 ? 0.09 : 0.115) * spread;
  const angle = (slot - MIDDLE) * step;
  const base = wide ? MathUtils.clamp(w * 0.076, 0.66, 1) : 0.6;
  const scale = drawing ? base * 0.88 : base;
  const radius = (wide ? 3.5 : 4.4) * scale;
  const cx = wide ? w * 0.245 : 0;
  // While a card is being read the fan waits below it (desktop) or behind it.
  const cy = wide ? (drawing ? -h * 0.46 : -h * 0.08) : drawing ? h * 0.24 : h * 0.195;
  return {
    x: cx + Math.sin(angle) * radius,
    y: cy + (Math.cos(angle) - 1) * radius,
    z: (drawing ? -2.2 : -0.4) + slot * 0.05,
    rx: 0,
    ry: FACE_DOWN,
    rz: -angle,
    s: scale,
  };
}

function poseAt(card: Card, stage: number, layout: Layout, spread: number): Pose {
  const { wide, w, h } = layout;
  const fan = fanPose(card.slot, layout, stage, spread);

  if (stage === 0) {
    if (!card.star) return fan;
    return { ...fan, y: fan.y + (wide ? 0.75 : 0.42), z: 1, ry: 0, rz: 0.04, s: fan.s * 1.04 };
  }

  if (stage === LAST_STAGE) {
    if (card.service < 0) return { ...fan, y: -h * 1.1 };
    const gap = wide ? Math.min(w * 0.17, 2.3) : w * 0.235;
    const i = card.service - 1.5;
    return {
      x: i * gap,
      y: (wide ? -h * 0.165 : h * 0.13) - Math.abs(i) * 0.08,
      z: 0,
      rx: 0,
      ry: 0,
      rz: -i * 0.035,
      s: wide ? Math.min((gap * 0.88) / CARD_W, 1.12) : (gap * 0.9) / CARD_W,
    };
  }

  if (card.service === stage - 1) {
    return wide
      ? { x: w * 0.245, y: 0.12, z: 1.2, rx: 0, ry: -0.2, rz: 0.03, s: 1.52 }
      : { x: 0, y: h * 0.185, z: 1, rx: 0, ry: -0.14, rz: 0.03, s: 0.82 };
  }
  return fan;
}

const smooth = (t: number) => MathUtils.smoothstep(t, 0.12, 0.88);

export function mountReadingScene(
  canvas: HTMLCanvasElement,
  { track, onReady }: { track: HTMLElement; onReady: () => void },
) {
  const small = window.innerWidth < 768;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.z = 14;

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.3;
  room.dispose();
  pmrem.dispose();

  const key = new DirectionalLight('#fff1d8', 1.4);
  key.position.set(-3, 5, 8);
  // The lamp follows the pointer and makes the gold foil glint.
  const lamp = new PointLight('#ffb765', 16, 0, 2);
  lamp.position.set(3, 2, 5);
  scene.add(key, lamp);

  const disposables: { dispose: () => void }[] = [environment];
  const loader = new TextureLoader();
  const load = async (name: string, color: boolean): Promise<Texture> => {
    const texture = await loader.loadAsync(`/cards/${name}.webp`);
    if (color) texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    disposables.push(texture);
    return texture;
  };

  const cardMaterial = async (name: Face | 'back') => {
    const [map, metalnessMap] = await Promise.all([load(name, true), load(`${name}-foil`, false)]);
    const material = new MeshStandardMaterial({ map, metalnessMap, metalness: 0.85, roughness: 1 });
    // Matte paper, polished gold: roughness follows the same foil mask.
    material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <metalnessmap_fragment>',
        '#include <metalnessmap_fragment>\nroughnessFactor = mix(0.82, 0.3, texelMetalness.b);',
      );
    };
    disposables.push(material);
    return material;
  };

  const world = new Group();
  scene.add(world);
  const cards: Card[] = [];
  let compass: Mesh | undefined;

  let disposed = false;
  let ready = false;
  let visible = true;
  let frame = 0;
  let layout: Layout = { wide: true, w: 1, h: 1 };
  let stops: number[] = [0];
  let progress = 0;
  let shownProgress = 0;
  let lastScroll = window.scrollY;
  let velocity = 0;
  let spin = 0;
  let lastTime = 0;
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };

  const build = async () => {
    const [back, compassMap, ...faces] = await Promise.all([
      cardMaterial('back'),
      load('compass', true),
      ...FACES.map(cardMaterial),
    ]);
    if (disposed) return;

    const shape = cardShape(CARD_W, CARD_H, 0.11);
    const face = normalizeUv(new ShapeGeometry(shape, 6));
    const body = new ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false, curveSegments: 6 });
    body.translate(0, 0, -0.01);
    const edge = new MeshStandardMaterial({ color: '#d8c49a', roughness: 0.8 });
    disposables.push(face, body, edge);

    for (let slot = 0; slot < FAN_COUNT; slot++) {
      const service = SERVICE_SLOTS.indexOf(slot);
      const star = slot === MIDDLE;
      const group = new Group();
      group.rotation.copy(new Euler(0, 0, 0, 'ZYX'));

      const front = new Mesh(face, faces[service >= 0 ? service + 1 : 0] as Material);
      front.position.z = 0.013;
      const reverse = new Mesh(face, back);
      reverse.position.z = -0.013;
      reverse.rotation.y = Math.PI;
      group.add(new Mesh(body, edge), front, reverse);
      world.add(group);
      cards.push({ group, slot, service, star });
    }

    const plane = new PlaneGeometry(1, 1);
    const compassMaterial = new MeshBasicMaterial({
      map: compassMap,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      side: DoubleSide,
    });
    disposables.push(plane, compassMaterial);
    compass = new Mesh(plane, compassMaterial);
    compass.renderOrder = -1;
    scene.add(compass);

    ready = true;
    resize();
    shownProgress = progress;
    render(performance.now());
    onReady();
    start();
  };

  const measure = () => {
    const top = track.getBoundingClientRect().top + window.scrollY;
    stops = [...track.querySelectorAll<HTMLElement>('[data-scene-panel]')].map(
      (panel) => panel.getBoundingClientRect().top + window.scrollY - top,
    );
  };

  const readScroll = () => {
    const y = -track.getBoundingClientRect().top;
    let i = 0;
    while (i < stops.length - 1 && y >= stops[i + 1]) i++;
    const next = stops[i + 1];
    const inside = next === undefined ? 0 : (y - stops[i]) / (next - stops[i]);
    progress = Math.max(0, Math.min(LAST_STAGE, i + inside));
  };

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    const h = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    // Matches the lg breakpoint, where the panels switch to two columns.
    layout = { wide: window.innerWidth >= 1024, w: h * camera.aspect, h };
    measure();
    readScroll();
  }

  function render(now: number) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const time = now / 1000;

    const scroll = window.scrollY;
    const pushed = MathUtils.clamp((scroll - lastScroll) / 60, -1, 1);
    lastScroll = scroll;
    velocity = MathUtils.damp(velocity, pushed, 5, dt);
    readScroll();
    shownProgress = MathUtils.damp(shownProgress, progress, 7, dt);
    eased.x = MathUtils.damp(eased.x, pointer.x, 4, dt);
    eased.y = MathUtils.damp(eased.y, pointer.y, 4, dt);

    const from = Math.min(Math.floor(shownProgress), LAST_STAGE - 1);
    const t = smooth(shownProgress - from);
    const spread = 1 + velocity * 0.32;

    for (const card of cards) {
      const a = poseAt(card, from, layout, spread);
      const b = poseAt(card, from + 1, layout, spread);
      const mix = (k: keyof Pose) => a[k] + (b[k] - a[k]) * t;
      const turning = Math.abs(a.ry - b.ry) > 1;
      const lift = turning ? Math.sin(t * Math.PI) * 1.4 : 0;
      const bob = Math.sin(time * 0.8 + card.slot * 0.55);

      card.group.position.set(mix('x'), mix('y') + bob * 0.035, mix('z') + lift);
      card.group.rotation.set(
        mix('rx') + velocity * 0.4,
        mix('ry') + (card.star || card.service >= 0 ? Math.sin(time * 0.6 + card.slot) * 0.05 : 0),
        mix('rz') + bob * 0.006,
      );
      card.group.scale.setScalar(mix('s'));
    }

    world.rotation.set(-eased.y * 0.06, eased.x * 0.1, 0);
    lamp.position.set((layout.wide ? layout.w * 0.2 : 0) + eased.x * 4, 1.5 + eased.y * 3, 5);

    if (compass) {
      spin += dt * 0.02 + velocity * dt * 1.6;
      const size = layout.wide ? layout.h * 1.45 : layout.w * 1.5;
      const center = MathUtils.smoothstep(shownProgress, LAST_STAGE - 1, LAST_STAGE);
      compass.scale.setScalar(size);
      compass.position.set(
        layout.wide ? layout.w * 0.23 * (1 - center) : 0,
        layout.wide ? 0 : layout.h * 0.2,
        -3.5,
      );
      compass.rotation.z = -spin - shownProgress * 0.4;
    }

    renderer.render(scene, camera);
  }

  const loop = (now: number) => {
    render(now);
    frame = requestAnimationFrame(loop);
  };
  function start() {
    if (frame || !ready || !visible || document.hidden) return;
    lastTime = performance.now();
    lastScroll = window.scrollY;
    frame = requestAnimationFrame(loop);
  }
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
  };
  const onVisibility = () => (document.hidden ? stop() : start());

  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  inView.observe(canvas);
  const resizer = new ResizeObserver(resize);
  resizer.observe(canvas);
  resizer.observe(track);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  const dispose = () => {
    disposed = true;
    stop();
    inView.disconnect();
    resizer.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    disposables.forEach((item) => item.dispose());
    renderer.dispose();
  };

  // If an image fails to load the static cards in the page simply stay.
  build().catch(dispose);

  return { dispose };
}
