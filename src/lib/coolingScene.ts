/**
 * "O circuito do frio" — the three.js scene behind the service track.
 *
 * Everything is procedural (no model files): a closed refrigeration circuit —
 * compressor, condenser coil (top), expansion valve, evaporator coil (bottom)
 * — drawn as one tube plus a stream of particles that travel along it. The
 * scroll position through the track tells the story of the service:
 *
 *   01 chamado           the circuit is stalled and grey, a fault glows red
 *   02 diagnóstico       a scanner pulse sweeps the tube looking for the fault
 *   03 orçamento         the fault is located and starts to cool down
 *   04 conserto e teste  the circuit comes alive: hot orange on the compressor
 *                        side, ice blue after the valve, frost on the coil
 *
 * Direction matters: the progress is bound to the scroll *position*, so
 * scrolling up un-repairs the circuit and rewinds the scanner; and the scroll
 * *velocity* pushes the refrigerant along the tube (down = forward, up =
 * backward) and leans the whole circuit the other way. Scroll stopped = the
 * flow idles (stalled while broken, steady once repaired).
 *
 * Loaded with a dynamic import() from Scene.tsx, only when the track is near
 * the viewport and only if WebGL + motion are allowed.
 */
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

// --- circuit geometry -------------------------------------------------------

const CIRCUIT_WIDTH = 7.4;
const TABLE = 1024;
const FAULT_U = 0.27; // where the "defect" sits along the tube (in the condenser)

function buildCurve() {
  const p: Vector3[] = [
    // compressor outlet, up the left side
    new Vector3(-3.2, -1.45, 0),
    new Vector3(-3.2, -0.2, 0.1),
    new Vector3(-3.2, 1.0, 0),
    // condenser: a zig-zag coil along the top
    new Vector3(-2.7, 1.55, 0.25),
    new Vector3(-1.9, 0.8, -0.1),
    new Vector3(-1.1, 1.55, 0.25),
    new Vector3(-0.3, 0.8, -0.1),
    new Vector3(0.5, 1.55, 0.25),
    new Vector3(1.3, 0.8, -0.1),
    new Vector3(2.1, 1.55, 0.25),
    new Vector3(2.85, 1.0, 0),
    // down the right side, through the expansion valve
    new Vector3(3.2, 0.45, 0),
    new Vector3(3.2, -0.1, 0),
    new Vector3(3.2, -0.55, 0),
    // evaporator: a zig-zag coil along the bottom, running back to the left
    new Vector3(2.65, -0.95, -0.2),
    new Vector3(2.0, -1.75, 0.2),
    new Vector3(1.2, -0.95, -0.2),
    new Vector3(0.4, -1.75, 0.2),
    new Vector3(-0.4, -0.95, -0.2),
    new Vector3(-1.2, -1.75, 0.2),
    new Vector3(-2.0, -0.95, -0.2),
    new Vector3(-2.6, -1.6, 0.1),
  ];
  return new CatmullRomCurve3(p, true, 'centripetal');
}

// --- shaders ----------------------------------------------------------------

// Temperature along the tube, 1 = hot, 0 = cold. The compressor pushes hot gas
// into the condenser (cools a little), the valve drops the pressure (cold),
// the evaporator stays cold and warms slightly back toward the compressor.
const heatFn = /* glsl */ `
float heat(float u) {
  float h = 1.0 - 0.42 * smoothstep(0.05, 0.47, u);
  h = mix(h, 0.06, smoothstep(0.47, 0.54, u));
  h = mix(h, 0.2, smoothstep(0.93, 1.0, u));
  return h;
}
`;

const ORANGE = 'vec3(1.0, 0.416, 0.075)';
const ICE = 'vec3(0.525, 0.839, 0.969)';

const tubeVertex = /* glsl */ `
varying float vU;
varying vec3 vN;
varying vec3 vV;
void main() {
  vU = uv.x;
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const tubeFragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uAlive;
uniform float uFault;
uniform float uScan;
uniform float uScanOn;
uniform float uFlow;
varying float vU;
varying vec3 vN;
varying vec3 vV;
${heatFn}
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(vV);

  vec3 live = mix(${ICE}, ${ORANGE}, heat(vU));
  vec3 dead = vec3(0.30, 0.275, 0.26);
  vec3 col = mix(dead, live, uAlive);

  // Pulses of refrigerant running under the surface.
  float stripe = 0.5 + 0.5 * sin((vU * 44.0 - uFlow) * 6.2831);
  col *= 1.0 + uAlive * 0.28 * (stripe - 0.5);

  // Fault: a red-hot spot that throbs while the circuit is broken.
  float df = (vU - ${FAULT_U.toFixed(3)});
  df = df - floor(df + 0.5);
  float fault = exp(-df * df * 900.0) * uFault;
  col += vec3(1.0, 0.18, 0.04) * fault * (0.9 + 0.35 * sin(uTime * 8.0));

  // Diagnostic scanner pulse.
  float ds = vU - uScan;
  ds = ds - floor(ds + 0.5);
  float scan = exp(-ds * ds * 700.0) * uScanOn;
  col += vec3(0.85, 0.94, 1.0) * scan * 0.9;

  // Cheap studio light + rim.
  float diff = max(dot(n, normalize(vec3(0.5, 0.8, 0.7))), 0.0);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 2.6);
  col = col * (0.42 + 0.7 * diff) + rim * mix(vec3(0.55, 0.65, 0.75), col, 0.45) * 0.45;

  gl_FragColor = vec4(col, 1.0);
}
`;

const flowVertex = /* glsl */ `
attribute float aU;
attribute float aSeed;
uniform float uAlive;
uniform float uPx;
varying vec3 vColor;
varying float vAlpha;
${heatFn}
void main() {
  vec3 live = mix(${ICE}, ${ORANGE}, heat(aU));
  vColor = mix(vec3(0.42, 0.38, 0.35), live, uAlive);
  vAlpha = mix(0.22, 0.95, uAlive);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = (3.6 + 3.2 * aSeed) * uPx * (10.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const flowFragment = /* glsl */ `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d) * vAlpha;
  gl_FragColor = vec4(vColor, a);
}
`;

const frostVertex = /* glsl */ `
attribute float aPhase;
uniform float uTime;
uniform float uFrost;
uniform float uPx;
varying float vA;
void main() {
  float tw = 0.5 + 0.5 * sin(uTime * 1.7 + aPhase * 6.2831);
  vA = uFrost * (0.25 + 0.75 * tw);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = (2.0 + 2.6 * tw) * uPx * (10.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const frostFragment = /* glsl */ `
precision mediump float;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vA;
  gl_FragColor = vec4(0.82, 0.94, 1.0, a);
}
`;

// --- helpers ----------------------------------------------------------------

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

type MountOptions = { track: HTMLElement; onReady?: () => void };

export function mountCoolingScene(canvas: HTMLCanvasElement, { track, onReady }: MountOptions) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 11);

  scene.add(new AmbientLight(0xffffff, 0.8));
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 6);
  scene.add(key);

  const root = new Group();
  scene.add(root);

  // Tube ---------------------------------------------------------------------
  const curve = buildCurve();
  const tubeGeometry = new TubeGeometry(curve, 900, 0.058, 12, true);
  const tubeMaterial = new ShaderMaterial({
    vertexShader: tubeVertex,
    fragmentShader: tubeFragment,
    uniforms: {
      uTime: { value: 0 },
      uAlive: { value: 0 },
      uFault: { value: 1 },
      uScan: { value: 0 },
      uScanOn: { value: 0 },
      uFlow: { value: 0 },
    },
  });
  root.add(new Mesh(tubeGeometry, tubeMaterial));

  // Parts --------------------------------------------------------------------
  const compressorMaterial = new MeshStandardMaterial({
    color: 0x3a332d,
    roughness: 0.5,
    metalness: 0.6,
    emissive: new Color(0xff2a08),
    emissiveIntensity: 0,
  });
  const compressor = new Mesh(new CylinderGeometry(0.36, 0.36, 0.85, 28), compressorMaterial);
  compressor.position.set(-3.2, -1.6, 0);
  root.add(compressor);

  const cap = new Mesh(
    new TorusGeometry(0.36, 0.05, 10, 32),
    new MeshStandardMaterial({ color: 0x6b5f55, roughness: 0.4, metalness: 0.7 }),
  );
  cap.rotation.x = Math.PI / 2;
  cap.position.set(-3.2, -1.2, 0);
  root.add(cap);

  const valveMaterial = new MeshStandardMaterial({
    color: 0x55606a,
    roughness: 0.35,
    metalness: 0.8,
    emissive: new Color(0x86d6f7),
    emissiveIntensity: 0,
  });
  const valve = new Mesh(new SphereGeometry(0.17, 20, 16), valveMaterial);
  valve.position.set(3.2, -0.1, 0);
  root.add(valve);

  // Refrigerant particles ----------------------------------------------------
  const small = window.innerWidth < 700;
  const flowCount = small ? 380 : 760;
  const table = curve.getSpacedPoints(TABLE);

  const flowPositions = new Float32Array(flowCount * 3);
  const flowU = new Float32Array(flowCount);
  const flowSeed = new Float32Array(flowCount);
  const flowBase = new Float32Array(flowCount);
  const flowJitter = new Float32Array(flowCount * 3);
  for (let i = 0; i < flowCount; i++) {
    flowBase[i] = Math.random();
    flowSeed[i] = Math.random();
    flowJitter[i * 3] = (Math.random() - 0.5) * 0.12;
    flowJitter[i * 3 + 1] = (Math.random() - 0.5) * 0.12;
    flowJitter[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
  }
  const flowGeometry = new BufferGeometry();
  flowGeometry.setAttribute('position', new BufferAttribute(flowPositions, 3));
  flowGeometry.setAttribute('aU', new BufferAttribute(flowU, 1));
  flowGeometry.setAttribute('aSeed', new BufferAttribute(flowSeed, 1));
  const flowMaterial = new ShaderMaterial({
    vertexShader: flowVertex,
    fragmentShader: flowFragment,
    uniforms: { uAlive: { value: 0 }, uPx: { value: 1 } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const flow = new Points(flowGeometry, flowMaterial);
  flow.frustumCulled = false;
  root.add(flow);

  // Frost around the evaporator (second half of the tube) --------------------
  const frostCount = small ? 120 : 260;
  const frostPositions = new Float32Array(frostCount * 3);
  const frostPhase = new Float32Array(frostCount);
  for (let i = 0; i < frostCount; i++) {
    const u = 0.52 + Math.random() * 0.42;
    const c = table[Math.floor(u * TABLE)];
    frostPositions[i * 3] = c.x + (Math.random() - 0.5) * 0.7;
    frostPositions[i * 3 + 1] = c.y + (Math.random() - 0.5) * 0.7;
    frostPositions[i * 3 + 2] = c.z + (Math.random() - 0.5) * 0.7;
    frostPhase[i] = Math.random();
  }
  const frostGeometry = new BufferGeometry();
  frostGeometry.setAttribute('position', new BufferAttribute(frostPositions, 3));
  frostGeometry.setAttribute('aPhase', new BufferAttribute(frostPhase, 1));
  const frostMaterial = new ShaderMaterial({
    vertexShader: frostVertex,
    fragmentShader: frostFragment,
    uniforms: { uTime: { value: 0 }, uFrost: { value: 0 }, uPx: { value: 1 } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const frost = new Points(frostGeometry, frostMaterial);
  frost.frustumCulled = false;
  root.add(frost);

  // Layout -------------------------------------------------------------------
  let wide = true;
  const layout = () => {
    const parent = canvas.parentElement;
    const w = Math.max(1, parent?.clientWidth ?? canvas.clientWidth);
    const h = Math.max(1, parent?.clientHeight ?? canvas.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    wide = w / h > 1.05;
    const visH = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    const visW = visH * camera.aspect;
    const fit = Math.min(1.08, (visW * (wide ? 0.52 : 0.94)) / CIRCUIT_WIDTH);
    root.scale.setScalar(fit);
    // Wide: circuit on the right, the step list on the left. Narrow: circuit
    // tucked into the lower part of the screen, under the heading.
    root.position.set(wide ? visW * 0.17 : 0, wide ? 0.1 : -visH * 0.08, 0);
    flowMaterial.uniforms.uPx.value = dpr * Math.max(0.6, fit);
    frostMaterial.uniforms.uPx.value = dpr * Math.max(0.6, fit);
  };
  layout();
  const resizeObserver = new ResizeObserver(layout);
  if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

  // Loop ---------------------------------------------------------------------
  let running = false;
  let inView = true;
  let frame = 0;
  let last = performance.now();
  let lastY = window.scrollY;
  let velocity = 0; // smoothed px per frame; + = scrolling down
  let phase = 0; // accumulated flow offset along the tube
  let readyFired = false;

  const progress = () => {
    const rect = track.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    return clamp01(-rect.top / total);
  };

  const render = (now: number) => {
    frame = 0;
    if (!running) return;

    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const y = window.scrollY;
    const delta = y - lastY;
    lastY = y;
    velocity = MathUtils.lerp(velocity, MathUtils.clamp(delta, -60, 60), 0.12);

    const p = progress();
    const alive = smooth(0.58, 0.9, p);
    const fault = 1 - smooth(0.46, 0.66, p);
    const scanOn = smooth(0.2, 0.28, p) * (1 - smooth(0.52, 0.6, p));
    const scan = (((p - 0.25) / 0.3) * 1.6) % 1;
    const frostLevel = smooth(0.72, 0.95, p);

    // Idle speed: nearly stalled while broken, steady once repaired. Scroll
    // adds to it in the direction of the scroll.
    phase += dt * (0.015 + 0.16 * alive) + velocity * 0.0042 * (0.35 + alive);

    const t = now / 1000;
    tubeMaterial.uniforms.uTime.value = t;
    tubeMaterial.uniforms.uAlive.value = alive;
    tubeMaterial.uniforms.uFault.value = fault;
    tubeMaterial.uniforms.uScan.value = scan < 0 ? scan + 1 : scan;
    tubeMaterial.uniforms.uScanOn.value = scanOn;
    tubeMaterial.uniforms.uFlow.value = phase * 44;
    flowMaterial.uniforms.uAlive.value = alive;
    frostMaterial.uniforms.uTime.value = t;
    frostMaterial.uniforms.uFrost.value = frostLevel;

    compressorMaterial.emissiveIntensity =
      0.1 + fault * (0.55 + 0.25 * Math.sin(t * 8)) + alive * 0.12;
    valveMaterial.emissiveIntensity = alive * 0.9;

    // Particles ride the tube; speed varies a little per particle.
    for (let i = 0; i < flowCount; i++) {
      let u = (flowBase[i] + phase * (0.85 + flowSeed[i] * 0.3)) % 1;
      if (u < 0) u += 1;
      const f = u * TABLE;
      const i0 = Math.floor(f);
      const k = f - i0;
      const a = table[i0];
      const b = table[Math.min(TABLE, i0 + 1)];
      const o = i * 3;
      flowPositions[o] = a.x + (b.x - a.x) * k + flowJitter[o];
      flowPositions[o + 1] = a.y + (b.y - a.y) * k + flowJitter[o + 1];
      flowPositions[o + 2] = a.z + (b.z - a.z) * k + flowJitter[o + 2];
      flowU[i] = u;
    }
    flowGeometry.attributes.position.needsUpdate = true;
    flowGeometry.attributes.aU.needsUpdate = true;

    // The whole circuit turns with progress and leans against the scroll.
    const lean = MathUtils.clamp(velocity * 0.006, -0.16, 0.16);
    const wobble = Math.sin(t * 0.4) * 0.03;
    root.rotation.y = MathUtils.lerp(
      root.rotation.y,
      (wide ? -0.5 : 0) + (p - 0.5) * 0.55 + wobble,
      0.06,
    );
    root.rotation.x = MathUtils.lerp(root.rotation.x, -lean + 0.08, 0.08);
    root.rotation.z = MathUtils.lerp(root.rotation.z, -lean * 0.5, 0.08);

    renderer.render(scene, camera);

    if (!readyFired) {
      readyFired = true;
      onReady?.();
    }
    frame = requestAnimationFrame(render);
  };

  const start = () => {
    if (running || !inView || document.hidden) return;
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

  // Stop when the track is off screen or the tab is hidden — a hidden scene
  // burning battery is the most common WebGL mistake.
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
      tubeGeometry.dispose();
      tubeMaterial.dispose();
      flowGeometry.dispose();
      flowMaterial.dispose();
      frostGeometry.dispose();
      frostMaterial.dispose();
      compressor.geometry.dispose();
      compressorMaterial.dispose();
      cap.geometry.dispose();
      (cap.material as MeshStandardMaterial).dispose();
      valve.geometry.dispose();
      valveMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
