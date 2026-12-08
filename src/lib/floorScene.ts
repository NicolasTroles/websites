import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';

/**
 * A parquet (tacos) floor seen at a low angle, with a sanding line that
 * crosses it. Behind the line the floor is worn: grey, scratched, dull.
 * Ahead of it the wood is finished: warm, with a varnish reflection.
 *
 * The line follows the scroll position of the section (`--p` on the track),
 * so scrolling down sands forward and scrolling up un-sands. The speed and
 * direction of the scroll also tilt the line, lean the camera and push the
 * sawdust one way or the other.
 *
 * Everything is procedural: no textures to download.
 */

const FLOOR_VERT = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FLOOR_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vWorld;
  uniform float uP;
  uniform float uVel;
  uniform float uTime;
  uniform vec3 uFog;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    // Parquet: 2x2 cells, each with 4 strips, alternating direction.
    vec2 p = vWorld.xz * 0.55;
    vec2 id = floor(p);
    vec2 f = fract(p);
    float par = mod(id.x + id.y, 2.0);
    float across = par < 0.5 ? f.y : f.x;
    float along = par < 0.5 ? f.x : f.y;
    float strips = 4.0;
    float sid = floor(across * strips);
    float sf = fract(across * strips);
    float seed = hash(id * 7.31 + sid + par * 13.0);

    // Dark joints between strips and between cells.
    float joint = smoothstep(0.0, 0.07, sf) * smoothstep(1.0, 0.93, sf);
    joint *= smoothstep(0.0, 0.025, along) * smoothstep(1.0, 0.975, along);

    // Grain stretched along the strip.
    vec2 gp = vec2(along * 2.5 + seed * 20.0, (sid + sf) * 9.0);
    float grain = fbm(gp * vec2(1.0, 1.0));
    float rings = sin((gp.y + fbm(gp * 0.6) * 2.5) * 3.2) * 0.5 + 0.5;
    float tone = clamp(seed * 0.55 + grain * 0.35 + rings * 0.18, 0.0, 1.0);

    vec3 woodDark = vec3(0.32, 0.14, 0.06);
    vec3 woodLight = vec3(0.74, 0.40, 0.17);
    vec3 finished = mix(woodDark, woodLight, tone);

    // Worn: desaturated, patchy, with scratches.
    float lum = dot(finished, vec3(0.30, 0.59, 0.11));
    vec3 worn = mix(vec3(lum), vec3(0.50, 0.45, 0.40), 0.55) * 0.82;
    float blotch = fbm(vWorld.xz * 0.9 + 4.0);
    worn *= 0.7 + blotch * 0.55;
    float scratch = smoothstep(0.82, 1.0, noise(vec2(vWorld.x * 9.0 + vWorld.z * 2.0, vWorld.z * 55.0)));
    worn = mix(worn, vec3(0.78, 0.73, 0.66), scratch * 0.35);

    // The sanding line. It leans with the scroll direction.
    float a = 0.55 + uVel * 0.45;
    float t = vWorld.x * cos(a) + vWorld.z * sin(a);
    float edgeX = mix(-8.5, 8.5, uP);
    float wob = (fbm(vWorld.xz * 1.3 + uTime * 0.05) - 0.5) * 0.7;
    float d = t - (edgeX + wob);
    float done = 1.0 - smoothstep(-0.06, 0.06, d);

    // Varnish reflection on the finished side.
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vec3((tone - 0.5) * 0.10, 1.0, (grain - 0.5) * 0.10));
    vec3 L = normalize(vec3(2.0, 6.0, -14.0) - vWorld);
    vec3 R = reflect(-L, N);
    float spec = pow(max(dot(R, V), 0.0), 26.0);
    float sheen = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.35;
    finished += vec3(1.0, 0.82, 0.6) * (spec * 0.75 + sheen);

    vec3 col = mix(worn, finished, done);
    col *= mix(0.35, 1.0, joint);

    // Warm line where the sander is working.
    float glow = exp(-abs(d) * 9.0);
    col += vec3(1.0, 0.55, 0.22) * glow * (0.35 + abs(uVel) * 0.9);

    // Fade into the section background with distance.
    float dist = length(vWorld - cameraPosition);
    float fog = smoothstep(7.0, 22.0, dist);
    col = mix(col, uFog, fog);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const DUST_VERT = /* glsl */ `
  uniform float uDrift;
  uniform float uTime;
  uniform float uEdge;
  uniform float uVel;
  uniform float uScale;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 pos = position;
    pos.x = mod(pos.x + uDrift + 9.0, 18.0) - 9.0;
    pos.y = mod(pos.y + uTime * (0.05 + aSeed * 0.12), 4.5);
    pos.z += sin(uTime * 0.4 + aSeed * 40.0) * 0.25;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aSeed * 5.0) * uScale / -mv.z;
    float near = exp(-abs(pos.x - uEdge) * 0.45);
    vAlpha = 0.10 + near * (0.35 + abs(uVel) * 0.7);
  }
`;

const DUST_FRAG = /* glsl */ `
  precision highp float;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float soft = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(1.0, 0.78, 0.52), soft * vAlpha);
  }
`;

type Handle = { dispose: () => void };

export function mountFloorScene(
  canvas: HTMLCanvasElement,
  opts: { track: HTMLElement; onReady?: () => void },
): Handle {
  const { track, onReady } = opts;
  const small = window.matchMedia('(max-width: 767px)').matches;

  const renderer = new WebGLRenderer({
    canvas,
    antialias: !small,
    alpha: false,
    powerPreference: 'low-power',
  });
  renderer.setClearColor(0x1a0d07, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 2.1, 6.5);

  const floorMat = new ShaderMaterial({
    vertexShader: FLOOR_VERT,
    fragmentShader: FLOOR_FRAG,
    uniforms: {
      uP: { value: 0 },
      uVel: { value: 0 },
      uTime: { value: 0 },
      uFog: { value: [0.102, 0.051, 0.027] },
    },
  });
  const floorGeo = new PlaneGeometry(60, 60, 1, 1);
  const floor = new Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const count = small ? 260 : 700;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = Math.random() * 4.5;
    positions[i * 3 + 2] = -12 + Math.random() * 17;
    seeds[i] = Math.random();
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  dustGeo.setAttribute('aSeed', new Float32BufferAttribute(seeds, 1));
  const dustMat = new ShaderMaterial({
    vertexShader: DUST_VERT,
    fragmentShader: DUST_FRAG,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uDrift: { value: 0 },
      uTime: { value: 0 },
      uEdge: { value: 0 },
      uVel: { value: 0 },
      uScale: { value: 300 },
    },
  });
  const dust = new Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dustMat.uniforms.uScale.value = h * 0.55;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let smoothP = 0;
  let vel = 0;
  let drift = 0;
  let lastY = window.scrollY;
  let last = performance.now();
  let raf = 0;
  let running = false;
  let inView = false;
  let firstFrame = true;

  const frame = (now: number) => {
    raf = 0;
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    const y = window.scrollY;
    const target = MathUtils.clamp((y - lastY) / Math.max(dt * 1000, 1) / 2.2, -1, 1);
    lastY = y;
    vel = MathUtils.lerp(vel, target, 0.1);
    drift += vel * dt * 4 + dt * 0.15;

    const p = parseFloat(track.style.getPropertyValue('--p')) || 0;
    smoothP = MathUtils.lerp(smoothP, p, 1 - Math.pow(0.001, dt));

    const f = floorMat.uniforms;
    f.uP.value = smoothP;
    f.uVel.value = vel;
    f.uTime.value = now / 1000;

    const d = dustMat.uniforms;
    d.uDrift.value = drift;
    d.uTime.value = now / 1000;
    d.uEdge.value = MathUtils.lerp(-8.5, 8.5, smoothP);
    d.uVel.value = vel;

    // The camera follows the work and leans into the scroll direction.
    camera.position.x = MathUtils.lerp(-1.8, 1.8, smoothP);
    camera.position.z = 6.5 - smoothP * 1.4 + vel * 0.25;
    camera.position.y = 2.1 + vel * 0.12;
    camera.lookAt(camera.position.x * 0.6, 0, -3.5);
    camera.rotation.z += vel * -0.025;

    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      onReady?.();
    }
    raf = requestAnimationFrame(frame);
  };

  const sync = () => {
    const should = inView && !document.hidden;
    if (should && !running) {
      running = true;
      last = performance.now();
      lastY = window.scrollY;
      raf = requestAnimationFrame(frame);
    } else if (!should && running) {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { rootMargin: '100px 0px' },
  );
  io.observe(track);
  document.addEventListener('visibilitychange', sync);

  return {
    dispose() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', sync);
      floorGeo.dispose();
      floorMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
