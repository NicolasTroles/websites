import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  FogExp2,
  FrontSide,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Path,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

/**
 * A night street, walked by scrolling. It continues the hero photo: buildings on
 * both sides, wet cobblestones, and at the far end the house of the Maldonado
 * logo (gable roof under a golden arc), whose door opens on arrival.
 *
 * Scrolling down walks forward: windows light up ahead, the lens widens a little.
 * Scrolling up walks back: windows go out and the lens tightens. Nothing is
 * rendered while the scroll is at rest.
 */

const STREET_END = 128;
const HOUSE_Z = -162;
const WALK = 143;
const LAMP_GAP = 16;
const LAMP_X = 5.1;
const ARC_RADIUS = 7.6;

const SKY = /* glsl */ `
  vec3 sky(vec3 dir) {
    float h = abs(dir.y);
    vec3 c = mix(vec3(0.085, 0.125, 0.165), vec3(0.010, 0.020, 0.042), smoothstep(0.0, 0.62, h));
    return c + vec3(0.09, 0.055, 0.02) * exp(-h * 9.0);
  }
  vec3 haze(vec3 color, vec3 toPoint, float density) {
    float d = length(toPoint);
    return mix(sky(toPoint / max(d, 0.001)), color, exp(-d * d * density * density));
  }
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
`;

const OUTPUT = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

const buildingVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uMirror;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying float vSeed;
  varying float vHeight;
  void main() {
    vec4 world = instanceMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormalW = normal;
    vSeed = aSeed;
    vHeight = instanceMatrix[1][1];
    world.y *= uMirror;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const buildingFragment = /* glsl */ `
  uniform float uMirror;
  uniform float uWalk;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying float vSeed;
  varying float vHeight;
  ${SKY}

  float pane(vec2 f, vec2 lo, vec2 hi, vec2 w) {
    vec2 a = smoothstep(lo - w, lo + w, f) * (1.0 - smoothstep(hi - w, hi + w, f));
    return a.x * a.y;
  }

  void main() {
    vec3 seen = vec3(vWorld.x, vWorld.y * uMirror, vWorld.z);
    float u = abs(vNormalW.x) > 0.5 ? vWorld.z : vWorld.x;
    float v = vWorld.y;
    vec3 warm = mix(vec3(1.0, 0.50, 0.15), vec3(1.0, 0.68, 0.34), fract(vSeed * 7.3));

    // Walls: slate, warmed by the street near the ground.
    vec3 wall = mix(vec3(0.016, 0.026, 0.038), vec3(0.036, 0.040, 0.046), fract(vSeed * 3.7));
    float lamp = abs(mod(-vWorld.z, ${LAMP_GAP.toFixed(1)}) - ${(LAMP_GAP / 2).toFixed(1)});
    float glow = exp(-lamp * lamp * 0.05) * exp(-pow(v - 4.0, 2.0) * 0.045) * step(0.5, abs(vNormalW.x));
    vec3 color = wall + vec3(0.30, 0.15, 0.045) * glow * 0.55;

    if (abs(vNormalW.y) < 0.5) {
      float ahead = -vWorld.z - uWalk;
      float awake = smoothstep(62.0, 14.0, ahead);

      if (v > 4.4) {
        vec2 size = vec2(1.5 + 1.3 * fract(vSeed * 5.1), 3.1);
        vec2 grid = vec2(u, v - 4.4) / size;
        vec2 cell = floor(grid);
        vec2 f = fract(grid);
        vec2 w = max(fwidth(grid), vec2(0.012));
        if (uMirror < 0.0) w.y = max(w.y, 0.22);
        float far = smoothstep(0.35, 0.9, max(w.x, w.y));
        float mask = mix(pane(f, vec2(0.09, 0.16), vec2(0.91, 0.90), min(w, vec2(0.3))), 0.55, far);
        float roof = step(v, vHeight - 1.0);
        float h = hash(cell + vSeed * 91.0);
        float lit = smoothstep(0.0, 0.07, mix(0.07, 0.46, awake) - h);
        lit = mix(lit, mix(0.07, 0.42, awake), far);

        vec3 glass = vec3(0.012, 0.040, 0.055) + vec3(0.02, 0.05, 0.06) * f.y;
        float tone = hash(cell.yx + vSeed * 17.0);
        vec3 room = mix(warm, vec3(0.42, 0.62, 0.66), step(0.80, tone) * 0.85);
        room *= 0.30 + 0.75 * tone;
        // A curtain on some of the windows, light pooling near the ceiling.
        float curtain = step(0.55, hash(cell + 4.0)) * step(f.x, 0.28 + 0.3 * tone);
        room *= (1.0 - 0.55 * curtain) * mix(0.55, 1.15, f.y);
        color = mix(color, mix(glass, room, lit), mask * roof);
      } else {
        // Shop fronts at street level, as in the photo.
        vec2 grid = vec2(u / 3.6, v / 4.4);
        vec2 cell = floor(grid);
        vec2 f = fract(grid);
        vec2 w = max(fwidth(grid), vec2(0.006));
        float mask = pane(f, vec2(0.07, 0.07), vec2(0.93, 0.80), min(w, vec2(0.3)));
        float mull = 1.0 - 0.7 * (1.0 - smoothstep(0.008, 0.02 + w.x, abs(f.x - 0.5)));
        float h = hash(vec2(cell.x, vSeed * 53.0));
        float open = smoothstep(0.0, 0.1, mix(0.28, 0.78, awake) - h);
        float shelf = 0.88 + 0.12 * hash(floor(vec2(u * 2.6, v * 1.7)) + vSeed);
        vec3 inside = warm * (0.22 + 0.95 * smoothstep(0.0, 0.8, f.y)) * shelf * 0.95;
        color = mix(color, mix(vec3(0.010, 0.022, 0.030), inside, open), mask * mull);
      }
    }

    gl_FragColor = vec4(haze(color, seen - cameraPosition, 0.0125), 1.0);
    ${OUTPUT}
  }
`;

const groundVertex = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const groundFragment = /* glsl */ `
  uniform float uArrive;
  varying vec3 vWorld;
  ${SKY}
  void main() {
    vec3 toPoint = vWorld - cameraPosition;
    float facing = -normalize(toPoint).y;

    // Cobblestones in a running bond.
    vec2 p = vWorld.xz / vec2(0.42, 0.27);
    p.x += 0.5 * mod(floor(p.y), 2.0);
    vec2 cell = floor(p);
    vec2 f = abs(fract(p) - 0.5);
    vec2 w = fwidth(p);
    float near = 1.0 - smoothstep(0.25, 0.9, max(w.x, w.y));
    float joint = max(smoothstep(0.36, 0.47, f.x), smoothstep(0.34, 0.47, f.y)) * near;
    float stone = mix(0.5, hash(cell), near);

    vec2 lamp = vec2(abs(vWorld.x) - ${LAMP_X.toFixed(1)}, mod(-vWorld.z, ${LAMP_GAP.toFixed(1)}) - ${(LAMP_GAP / 2).toFixed(1)});
    float street = step(-${STREET_END.toFixed(1)}, vWorld.z);
    float pool = exp(-dot(lamp, lamp) * 0.16) * street;
    vec2 door = (vWorld.xz - vec2(0.0, ${(HOUSE_Z + 6).toFixed(1)})) / vec2(2.2 + 0.22 * max(vWorld.z - ${HOUSE_Z.toFixed(1)}, 0.0), 9.0);
    float spill = exp(-dot(door, door)) * uArrive;

    vec3 color = vec3(0.014, 0.020, 0.028) * (0.6 + 0.8 * stone);
    color += vec3(1.0, 0.52, 0.17) * (pool * 0.16 + spill * 0.26) * (0.35 + 0.95 * stone);
    color *= 1.0 - 0.75 * joint;

    // Wet stone: the reflection below shows through more at grazing angles.
    float mirror = mix(0.62, 0.16, smoothstep(0.02, 0.5, facing));
    mirror *= mix(1.0, 0.35 + 1.0 * stone, near) * (1.0 - 0.85 * joint);
    float d = length(toPoint);
    float fade = exp(-d * d * 0.00016);
    gl_FragColor = vec4(mix(sky(normalize(toPoint)), color, fade), 1.0 - clamp(mirror, 0.0, 0.8));
    ${OUTPUT}
  }
`;

const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 pos = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = pos.xyww;
  }
`;
const skyFragment = /* glsl */ `
  varying vec3 vDir;
  ${SKY}
  void main() {
    gl_FragColor = vec4(sky(normalize(vDir)), 1.0);
    ${OUTPUT}
  }
`;

const glowVertex = /* glsl */ `
  attribute float aSize;
  attribute float aBeacon;
  uniform float uScale;
  uniform float uMirror;
  uniform float uArrive;
  varying float vPower;
  void main() {
    vec4 view = viewMatrix * vec4(position.x, position.y * uMirror, position.z, 1.0);
    float d = -view.z;
    vPower = mix(exp(-d * d * 0.00012), 0.42 - 0.2 * uArrive, aBeacon) * (uMirror < 0.0 ? 0.6 : 1.0);
    vPower *= smoothstep(1.0, 5.0, d);
    gl_PointSize = aSize * uScale / max(d, 0.1);
    gl_Position = projectionMatrix * view;
  }
`;
const glowFragment = /* glsl */ `
  varying float vPower;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float halo = pow(max(1.0 - r, 0.0), 2.6);
    gl_FragColor = vec4(vec3(1.0, 0.60, 0.24) * halo * vPower * 0.85, 1.0);
    ${OUTPUT}
  }
`;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (a: number, b: number, n: number) => {
  const t = clamp01((n - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Small seeded generator, so the street is the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function layoutBuildings() {
  const random = seeded(52097);
  const boxes: { x: number; z: number; w: number; h: number; d: number }[] = [];
  for (const side of [-1, 1]) {
    // Front row, starting behind the camera so the edges of the frame are filled.
    let z = 12;
    while (z > -STREET_END) {
      const d = 9 + random() * 7;
      const w = 11 + random() * 4;
      const setback = random() * 0.9;
      boxes.push({
        x: side * (7 + setback + w / 2),
        z: z - d / 2,
        w,
        h: 11 + random() * 17,
        d: d - 0.35,
      });
      z -= d;
    }
    // Towers behind it.
    for (let i = 0; i < 13; i += 1) {
      boxes.push({
        x: side * (27 + random() * 16),
        z: 4 - i * 15 - random() * 8,
        w: 11 + random() * 6,
        h: 30 + random() * 34,
        d: 10 + random() * 5,
      });
    }
  }
  // Skyline behind the house, so the square at the end is not empty.
  for (let i = 0; i < 17; i += 1) {
    boxes.push({
      x: -88 + i * 11 + random() * 4,
      z: -205 - random() * 22,
      w: 9 + random() * 4,
      h: 8 + random() * 20 + (Math.abs(i - 8) > 3 ? 10 : 0),
      d: 10,
    });
  }
  return boxes;
}

function buildHouse() {
  const house = new Group();
  const wall = new MeshStandardMaterial({ color: '#b9b6ae', roughness: 0.9 });
  const gold = new MeshStandardMaterial({
    color: '#d9a441',
    roughness: 0.45,
    emissive: '#c98a26',
    emissiveIntensity: 0.22,
  });
  const light = new MeshBasicMaterial({ color: '#ffcf87' });
  const dark = new MeshStandardMaterial({ color: '#142334', roughness: 0.6 });

  // Gabled front with holes for the door and two windows.
  const front = new Shape();
  front.moveTo(-3.9, 0);
  front.lineTo(3.9, 0);
  front.lineTo(3.9, 3.5);
  front.lineTo(0, 6.5);
  front.lineTo(-3.9, 3.5);
  front.closePath();
  const hole = (x: number, y: number, w: number, h: number) => {
    const path = new Path();
    path.moveTo(x, y);
    path.lineTo(x, y + h);
    path.lineTo(x + w, y + h);
    path.lineTo(x + w, y);
    path.closePath();
    front.holes.push(path);
  };
  hole(-0.75, 0.02, 1.5, 2.6);
  hole(-2.95, 1, 1.4, 1.4);
  hole(1.55, 1, 1.4, 1.4);
  hole(-0.55, 3.9, 1.1, 1.1);
  const facade = new Mesh(new ExtrudeGeometry(front, { depth: 0.35, bevelEnabled: false }), wall);
  house.add(facade);

  const body = new Mesh(new BoxGeometry(7.7, 3.5, 6), wall);
  body.position.set(0, 1.75, -3.35);
  house.add(body);
  // Lit rooms behind the openings: ground floor and attic.
  for (const [y, w, h] of [
    [1.6, 6.4, 3.1],
    [4.4, 1.5, 1.4],
  ]) {
    const lit = new Mesh(new PlaneGeometry(w, h), light);
    lit.position.set(0, y, -0.02);
    house.add(lit);
  }

  // Garden: hedges along the front and two round trees.
  const leaf = new MeshStandardMaterial({ color: '#28503f', roughness: 1, flatShading: true });
  const trunk = new MeshStandardMaterial({ color: '#33261c', roughness: 1 });
  for (const side of [-1, 1]) {
    const hedge = new Mesh(new BoxGeometry(5.6, 0.75, 0.8), leaf);
    hedge.position.set(side * 4.9, 0.37, 1.5);
    house.add(hedge);
    const tree = new Group();
    const stem = new Mesh(new BoxGeometry(0.28, 2.4, 0.28), trunk);
    stem.position.y = 1.2;
    const crown = new Mesh(new IcosahedronGeometry(1.75, 1), leaf);
    crown.position.y = 3.5;
    crown.scale.y = 1.2;
    tree.add(stem, crown);
    tree.position.set(side * 9.6, 0, side < 0 ? -1.5 : -3);
    tree.scale.setScalar(side < 0 ? 0.9 : 1.15);
    house.add(tree);
  }

  // Chevron roof, thick as in the logo.
  const chevron = new Shape();
  chevron.moveTo(-5, 3);
  chevron.lineTo(0, 6.85);
  chevron.lineTo(5, 3);
  chevron.lineTo(5, 3.95);
  chevron.lineTo(0, 7.8);
  chevron.lineTo(-5, 3.95);
  chevron.closePath();
  const roof = new Mesh(new ExtrudeGeometry(chevron, { depth: 7.4, bevelEnabled: false }), gold);
  roof.position.z = -6.4;
  house.add(roof);

  // Window crosses.
  const bar = new BoxGeometry(1, 1, 1);
  const addBar = (x: number, y: number, w: number, h: number) => {
    const mesh = new Mesh(bar, dark);
    mesh.position.set(x, y, 0.2);
    mesh.scale.set(w, h, 0.08);
    house.add(mesh);
  };
  for (const [x, y, s] of [
    [-2.25, 1.7, 1.4],
    [2.25, 1.7, 1.4],
    [0, 4.45, 1.1],
  ]) {
    addBar(x, y, 0.08, s);
    addBar(x, y, s, 0.08);
  }

  const hinge = new Group();
  hinge.position.set(-0.75, 0, 0.3);
  const door = new Mesh(new BoxGeometry(1.5, 2.6, 0.09), dark);
  door.position.set(0.75, 1.32, 0);
  const knob = new Mesh(new SphereGeometry(0.075, 12, 8), gold);
  knob.position.set(1.32, 1.25, 0.1);
  hinge.add(door, knob);
  house.add(hinge);

  const step = new Mesh(new BoxGeometry(2.6, 0.16, 1.2), wall);
  step.position.set(0, 0.08, 0.95);
  house.add(step);

  // The golden arc of the logo, drawn as you approach. Fog-free: it is the
  // first thing seen at the end of the street.
  const arcPoints = Array.from({ length: 49 }, (_, i) => {
    const a = Math.PI - (i / 48) * Math.PI;
    return new Vector3(Math.cos(a) * ARC_RADIUS, 1.6 + Math.sin(a) * ARC_RADIUS, 0);
  });
  const arcGeometry = new TubeGeometry(new CatmullRomCurve3(arcPoints), 120, 0.15, 8);
  const arc = new Mesh(arcGeometry, new MeshBasicMaterial({ color: '#f0b448', fog: false }));
  arc.position.z = -2;
  house.add(arc);

  return { house, hinge, arcGeometry };
}

export function mountStreetScene(
  canvas: HTMLCanvasElement,
  { track, onReady }: { track: HTMLElement; onReady: () => void },
) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  const scene = new Scene();
  scene.fog = new FogExp2(new Color(0.12, 0.135, 0.15), 0.011);
  const camera = new PerspectiveCamera(60, 1, 0.1, 400);

  const uWalk = { value: 0 };
  const uArrive = { value: 0 };
  const uScale = { value: 1 };

  // Sky
  const skyMesh = new Mesh(
    new SphereGeometry(1, 32, 24),
    new ShaderMaterial({
      vertexShader: skyVertex,
      fragmentShader: skyFragment,
      side: BackSide,
      depthWrite: false,
    }),
  );
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -1;
  scene.add(skyMesh);

  // Buildings and their reflection
  const boxes = layoutBuildings();
  const unit = new BoxGeometry(1, 1, 1);
  unit.translate(0, 0.5, 0);
  unit.setAttribute(
    'aSeed',
    new InstancedBufferAttribute(
      new Float32Array(boxes.map((_, i) => ((i * 0.618034) % 1) + 0.013)),
      1,
    ),
  );
  const matrix = new Matrix4();
  for (const mirror of [1, -1]) {
    const mesh = new InstancedMesh(
      unit,
      new ShaderMaterial({
        vertexShader: buildingVertex,
        fragmentShader: buildingFragment,
        uniforms: { uWalk, uMirror: { value: mirror } },
        side: mirror < 0 ? DoubleSide : FrontSide,
      }),
      boxes.length,
    );
    boxes.forEach((b, i) => {
      matrix.makeScale(b.w, b.h, b.d).setPosition(b.x, 0, b.z);
      mesh.setMatrixAt(i, matrix);
    });
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  // Lamps
  const lamps: Vector3[] = [];
  for (let z = LAMP_GAP / 2; z < STREET_END; z += LAMP_GAP) {
    lamps.push(new Vector3(-LAMP_X, 5, -z), new Vector3(LAMP_X, 5, -z));
  }
  const pole = new BoxGeometry(0.09, 5, 0.09);
  pole.translate(0, 2.5, 0);
  const poles = new InstancedMesh(
    pole,
    new MeshStandardMaterial({ color: '#0b1119', roughness: 0.7 }),
    lamps.length,
  );
  const bulbs = new InstancedMesh(
    new SphereGeometry(0.17, 12, 10),
    new MeshBasicMaterial({ color: '#ffd9a0' }),
    lamps.length,
  );
  lamps.forEach((lamp, i) => {
    poles.setMatrixAt(i, matrix.makeTranslation(lamp.x, 0, lamp.z));
    bulbs.setMatrixAt(i, matrix.makeTranslation(lamp.x, lamp.y + 0.1, lamp.z));
  });
  poles.frustumCulled = false;
  bulbs.frustumCulled = false;
  scene.add(poles, bulbs);

  const glowGeometry = new BufferGeometry();
  const glows = [
    ...lamps.map((p) => ({ p: new Vector3(p.x, p.y + 0.1, p.z), size: 3.6, beacon: 0 })),
    { p: new Vector3(0, 1.8, HOUSE_Z + 1), size: 15, beacon: 1 },
  ];
  glowGeometry.setAttribute(
    'position',
    new Float32BufferAttribute(
      glows.flatMap((g) => [g.p.x, g.p.y, g.p.z]),
      3,
    ),
  );
  glowGeometry.setAttribute(
    'aSize',
    new Float32BufferAttribute(
      glows.map((g) => g.size),
      1,
    ),
  );
  glowGeometry.setAttribute(
    'aBeacon',
    new Float32BufferAttribute(
      glows.map((g) => g.beacon),
      1,
    ),
  );
  for (const mirror of [1, -1]) {
    const points = new Points(
      glowGeometry,
      new ShaderMaterial({
        vertexShader: glowVertex,
        fragmentShader: glowFragment,
        uniforms: { uScale, uArrive, uMirror: { value: mirror } },
        blending: AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    points.frustumCulled = false;
    points.renderOrder = mirror < 0 ? 1 : 3;
    scene.add(points);
  }

  // Wet cobblestones over the reflections
  const ground = new Mesh(
    new PlaneGeometry(160, 330),
    new ShaderMaterial({
      vertexShader: groundVertex,
      fragmentShader: groundFragment,
      uniforms: { uArrive },
      transparent: true,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.z = -120;
  ground.renderOrder = 2;
  scene.add(ground);

  // House
  const { house, hinge, arcGeometry } = buildHouse();
  house.position.z = HOUSE_Z;
  const reflection = house.clone();
  reflection.scale.y = -1;
  const mirroredHinge = reflection.children[house.children.indexOf(hinge)];
  scene.add(house, reflection);
  scene.add(new HemisphereLight('#8fb0cc', '#2a2018', 0.75));
  const porch = new PointLight('#ffb866', 0, 34, 1.5);
  porch.position.set(0, 2.6, HOUSE_Z + 6.5);
  scene.add(porch);
  const arcIndexCount = arcGeometry.index?.count ?? 0;

  let width = 0;
  let height = 0;
  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 768 ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    uScale.value = renderer.getPixelRatio() * height * 0.9;
  };

  let target = 0;
  let current = -1;
  let speed = 0;
  let look = 0;
  let lookTarget = 0;
  let frame = 0;
  let last = 0;
  let visible = true;
  let ready = false;

  const readScroll = () => {
    const rect = track.getBoundingClientRect();
    target = clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
  };

  const draw = () => {
    const walk =
      smooth(0, 1, clamp01((current - 0.02) / 0.84)) * 0.5 + clamp01((current - 0.02) / 0.84) * 0.5;
    const arrive = smooth(0.7, 0.92, current);
    const portrait = camera.aspect < 1;
    // Portrait screens stop a little earlier, so the whole arc fits.
    const distance = walk * (portrait ? WALK - 7 : WALK);
    uWalk.value = distance;
    uArrive.value = arrive;

    const narrow = width < 900;
    // Footsteps, only while moving along the street.
    const bob = Math.sin(distance * 1.25) * 0.035 * (1 - arrive);
    camera.position.set(look * 0.5, 1.75 + bob + arrive * 0.5, -distance);
    camera.rotation.set(
      0.06 + arrive * (narrow ? 0.02 : 0.05),
      -look * 0.045,
      -look * 0.004 - speed * 0.12,
    );
    camera.fov = (portrait ? 72 : 60) + Math.max(-7, Math.min(9, speed * 420));

    // On arrival the house slides above the text on phones. On desktop
    // the vanishing point moves right as soon as the text comes in.
    const sx = narrow
      ? 0
      : -(0.09 * smooth(0.12, 0.2, current) + 0.11 * smooth(0.5, 0.68, current)) * width;
    const sy = narrow ? 0.17 * arrive * height : 0;
    camera.setViewOffset(width, height, sx, sy, width, height);

    hinge.rotation.y = -1.85 * smooth(0.8, 0.95, current);
    mirroredHinge.rotation.y = hinge.rotation.y;
    porch.intensity = 6 + 15 * arrive;
    arcGeometry.setDrawRange(0, Math.floor((arcIndexCount * smooth(0.3, 0.86, current)) / 48) * 48);

    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    frame = 0;
    const dt = Math.min(0.25, (now - last) / 1000 || 0.016);
    last = now;
    const before = current;
    current += (target - current) * (1 - Math.exp(-dt * 7));
    if (Math.abs(target - current) < 0.00004) current = target;
    speed += ((current - before) / dt / 60 - speed) * (1 - Math.exp(-dt * 8));
    look += (lookTarget - look) * (1 - Math.exp(-dt * 4));
    draw();
    if (!ready) {
      ready = true;
      onReady();
    }
    const moving =
      current !== target || Math.abs(speed) > 0.00002 || Math.abs(lookTarget - look) > 0.002;
    if (moving) wake();
  };
  const wake = () => {
    if (frame || !visible || document.hidden) return;
    frame = requestAnimationFrame(tick);
  };

  const onScroll = () => {
    readScroll();
    wake();
  };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    lookTarget = (event.clientX / window.innerWidth) * 2 - 1;
    wake();
  };
  const onResize = () => {
    resize();
    onScroll();
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      last = performance.now();
      onScroll();
    }
  });
  const sizer = new ResizeObserver(onResize);

  resize();
  readScroll();
  current = target;
  observer.observe(track);
  sizer.observe(canvas);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', wake);
  wake();

  return {
    dispose() {
      cancelAnimationFrame(frame);
      visible = false;
      observer.disconnect();
      sizer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', wake);
      scene.traverse((object) => {
        if (object instanceof Mesh || object instanceof Points) {
          object.geometry.dispose();
          for (const material of [object.material].flat()) material.dispose();
        }
        if (object instanceof InstancedMesh) object.dispose();
      });
      renderer.dispose();
    },
  };
}
