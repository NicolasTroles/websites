/**
 * "A roda sendo recuperada" — the three.js scene behind the restoration track.
 *
 * Everything is procedural (no model files): a 10-spoke alloy wheel built from
 * a lathe-turned barrel + extruded spokes + a hub, merged into one mesh and
 * drawn by one custom shader that fakes a studio environment. The scroll
 * position through the track drives four stages of the wheel's life:
 *
 *   01 diagnóstico         corroded, dull, a crack on the lip, the rim wobbles
 *   02 desempeno e solda   the wobble settles; the crack glows under the torch
 *   03 preparação/pintura  corrosion dissolves away, graphite paint goes on
 *   04 diamantação         a lathe tool sweeps hub → rim; everything it has
 *                          passed over is mirror-bright with concentric grooves
 *
 * Direction matters: the progress is bound to the scroll *position*, so
 * scrolling up un-restores the wheel; and the scroll *velocity* spins the wheel
 * (down = forward, up = backward), leans the whole wheel the other way, and
 * throws sparks the other way. Scroll stopped = a slow idle spin.
 *
 * Loaded with a dynamic import() from Scene.tsx, only when the track is near
 * the viewport and only if WebGL + motion are allowed.
 */
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const wheelVertex = /* glsl */ `
varying vec3 vLocal;
varying vec3 vNL;
varying vec3 vNW;
varying vec3 vW;
void main() {
  vLocal = position;
  vNL = normal;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  vNW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const wheelFragment = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uSpin;
uniform float uBlast;
uniform float uPaint;
uniform float uCut;
uniform float uCutR;
uniform float uWeld;
uniform float uCrack;
uniform vec3 uCrackPos;

varying vec3 vLocal;
varying vec3 vNL;
varying vec3 vNW;
varying vec3 vW;

float hash(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
        mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
        mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

float fbm(vec3 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return s;
}

// A small dark studio: three soft boxes and a warm kicker, so metal has
// something to reflect.
vec3 studio(vec3 d) {
  vec3 c = vec3(0.018, 0.020, 0.024) + vec3(0.07, 0.08, 0.10) * smoothstep(0.0, 1.0, d.y);
  c += vec3(1.00, 0.96, 0.90) * smoothstep(0.90, 0.985, dot(d, normalize(vec3(-0.55, 0.65, 0.55)))) * 2.2;
  c += vec3(0.65, 0.78, 1.00) * smoothstep(0.86, 0.97, dot(d, normalize(vec3(0.85, 0.15, 0.50)))) * 1.3;
  c += vec3(1.00, 0.50, 0.22) * smoothstep(0.88, 0.98, dot(d, normalize(vec3(0.10, -0.55, 0.80)))) * 0.9;
  c += vec3(0.30) * smoothstep(0.30, 0.0, abs(d.y + 0.05)) * 0.35;
  return c;
}

void main() {
  vec3 N = normalize(vNW);
  vec3 V = normalize(cameraPosition - vW);
  vec3 L1 = normalize(vec3(-0.5, 0.7, 0.6));
  vec3 Rv = reflect(-V, N);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);

  float r = length(vLocal.xy);
  vec2 rad = vLocal.xy / max(r, 1e-4);
  float face = smoothstep(0.55, 0.85, vNL.z);

  // --- Bare satin aluminium -------------------------------------------------
  vec3 bare = vec3(0.62, 0.64, 0.67) *
    (0.10 + 0.55 * studio(normalize(mix(Rv, N, 0.65))) + 0.35 * max(dot(N, L1), 0.0));

  // --- Graphite paint, glossy -------------------------------------------------
  float spec = pow(max(dot(Rv, L1), 0.0), 90.0);
  vec3 paint = vec3(0.034, 0.036, 0.042) +
    studio(Rv) * (0.22 + 0.55 * fres) + vec3(1.0, 0.96, 0.92) * spec * 0.9;

  vec3 surf = mix(bare, paint, uPaint);

  // --- Diamond cut: concentric grooves tilt the normal along the radius -----
  float cs = cos(uSpin);
  float sn = sin(uSpin);
  vec2 radW = vec2(cs * rad.x - sn * rad.y, sn * rad.x + cs * rad.y);
  float groove = 0.5 + 0.5 * sin(r * 260.0);
  vec3 Nc = normalize(N + vec3(radW * (0.22 + 0.34 * groove), 0.0));
  vec3 cutCol = studio(reflect(-V, Nc)) * vec3(1.0, 1.0, 1.04) * 1.7 + 0.16 + 0.25 * groove;
  float cutMask = face * smoothstep(uCutR + 0.012, uCutR - 0.012, r) * smoothstep(0.0, 0.02, uCut);
  surf = mix(surf, cutCol, cutMask);

  // Glowing ring where the tool is cutting right now.
  float cutting = step(0.001, uCut) * (1.0 - step(0.999, uCut));
  surf += vec3(1.0, 0.42, 0.10) * exp(-pow((r - uCutR) * 60.0, 2.0)) * face * cutting * 1.6;

  // --- Wear: dull, scratched, scuffed aluminium; dissolves as prep progresses --
  float n1 = clamp((fbm(vLocal * 2.4 + 5.0) - 0.22) / 0.52, 0.0, 1.0);
  float haze = fbm(vLocal * 5.0 + 3.0);
  // Oxidised, matte grey-white base (no brown, no dirt colour).
  vec3 worn = mix(vec3(0.24, 0.25, 0.27), vec3(0.40, 0.41, 0.43), smoothstep(0.25, 0.75, haze));
  worn *= 0.55 + 0.75 * max(dot(N, L1), 0.0) + 0.30 * studio(normalize(mix(Rv, N, 0.8))).r;
  // Fine scratches at several angles: bright hairlines that catch the light...
  float sc = 0.0;
  for (int k = 0; k < 5; k++) {
    float ang = float(k) * 1.37 + 0.4;
    vec2 q = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * vLocal.xy;
    float line = vnoise(vec3(q.x * 2.2, q.y * (70.0 + 25.0 * float(k)), float(k) * 7.0));
    sc += smoothstep(0.86, 0.95, line) * (0.55 + 0.45 * vnoise(vec3(q * 6.0, 2.0)));
  }
  worn += vec3(0.42, 0.44, 0.47) * clamp(sc, 0.0, 1.0) * (0.30 + 0.65 * max(dot(N, L1), 0.0));
  // ...and a few deeper dark gouges.
  float gouge = smoothstep(0.93, 0.99, vnoise(vec3(vLocal.x * 3.0 + vLocal.y * 40.0, vLocal.y * 3.0 - vLocal.x * 28.0, 9.0)));
  worn *= 1.0 - 0.40 * gouge;
  // Curb rash: heavier scuffing on the outer lip and the spoke edges.
  float rash = smoothstep(0.90, 1.05, r) * smoothstep(0.35, 0.7, vnoise(vLocal * 38.0));
  worn = mix(worn, vec3(0.16, 0.16, 0.17), rash * 0.65);
  float corroded = smoothstep(uBlast, uBlast + 0.10, n1) * (1.0 - step(0.9995, uBlast));
  surf = mix(surf, worn, corroded);
  float blasting = step(0.001, uBlast) * (1.0 - step(0.999, uBlast));
  surf += vec3(0.85, 0.88, 0.95) * exp(-pow((n1 - uBlast) * 28.0, 2.0)) * blasting * 0.30;

  // --- Crack on the lip, and the weld glow that repairs it ------------------
  float d = length(vLocal - uCrackPos);
  float crack = smoothstep(0.06, 0.0, d) * (0.45 + 0.55 * vnoise(vLocal * 70.0));
  surf = mix(surf, vec3(0.005), crack * uCrack * 0.95);
  surf += vec3(1.0, 0.45, 0.10) * exp(-d * d * 140.0) * uWeld * 2.6;
  surf += vec3(1.0, 0.95, 0.80) * exp(-d * d * 1400.0) * uWeld * 3.0;

  // --- Details -------------------------------------------------------------
  float lug = 0.0;
  for (int k = 0; k < 5; k++) {
    float a = float(k) * 1.2566371 + 0.3;
    lug = max(lug, smoothstep(0.036, 0.028, length(vLocal.xy - 0.19 * vec2(cos(a), sin(a)))));
  }
  surf *= 1.0 - 0.9 * lug * face * step(r, 0.32);
  surf *= 1.0 - 0.55 * smoothstep(0.007, 0.0, abs(r - 0.10)) * face;
  surf *= mix(0.30, 1.0, smoothstep(-0.34, 0.20, vLocal.z)); // inside the barrel is darker

  // Tone map + gamma.
  surf = surf / (1.0 + surf * 0.55);
  gl_FragColor = vec4(pow(surf, vec3(1.0 / 2.2)), 1.0);
}
`;

const sparkVertex = /* glsl */ `
attribute float aLife;
uniform float uScale;
varying float vLife;
void main() {
  vLife = aLife;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uScale * (0.5 + aLife) / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const sparkFragment = /* glsl */ `
precision mediump float;
varying float vLife;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vLife;
  vec3 col = mix(vec3(1.0, 0.32, 0.05), vec3(1.0, 0.92, 0.62), vLife * vLife);
  gl_FragColor = vec4(col * a * 1.8, a);
}
`;

const smooth = (a: number, b: number, x: number) => {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Builds the whole wheel as ONE merged geometry in wheel-local space (axis = Z). */
function buildWheelGeometry(radialSegments: number) {
  const parts: BufferGeometry[] = [];

  // Barrel: a closed profile, lathe-turned. Points run "outward-normal on the
  // right", so the shell has consistent normals on both sides.
  const profile = [
    [0.84, -0.34],
    [1.0, -0.34],
    [1.05, -0.29],
    [1.05, -0.22],
    [0.98, -0.17],
    [0.98, 0.17],
    [1.05, 0.22],
    [1.05, 0.29],
    [1.0, 0.34],
    [0.84, 0.34],
    [0.84, -0.34],
  ].map(([x, y]) => new Vector2(x, y));
  const barrel = new LatheGeometry(profile, radialSegments);
  barrel.rotateX(Math.PI / 2); // lathe axis Y → wheel axis Z
  parts.push(barrel);

  // Spokes: five twin pairs, each a tapered bar that fans out from the hub.
  const spokeShape = new Shape();
  spokeShape.moveTo(0.14, -0.075);
  spokeShape.lineTo(0.93, -0.05);
  spokeShape.lineTo(0.93, 0.05);
  spokeShape.lineTo(0.14, 0.075);
  spokeShape.closePath();
  const spoke = new ExtrudeGeometry(spokeShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 1,
  });
  spoke.translate(0, 0, 0.2);
  for (let k = 0; k < 5; k++) {
    for (const side of [-1, 1]) {
      const g = spoke.clone();
      g.rotateZ((k * Math.PI * 2) / 5 + side * 0.11);
      parts.push(g);
    }
  }
  spoke.dispose();

  // Hub.
  const hub = new CylinderGeometry(0.27, 0.3, 0.2, 40, 1);
  hub.rotateX(Math.PI / 2);
  hub.translate(0, 0, 0.2);
  parts.push(hub);

  // Merge needs identical attributes and indexing.
  const flat = parts.map((g) => {
    const out = g.index ? g.toNonIndexed() : g;
    out.deleteAttribute('uv');
    if (out !== g) g.dispose();
    return out;
  });
  const merged = mergeGeometries(flat, false);
  flat.forEach((g) => g.dispose());
  return merged;
}

type SceneOptions = { track: HTMLElement; onReady?: () => void };

export function mountWheelScene(canvas: HTMLCanvasElement, { track, onReady }: SceneOptions) {
  const small = window.matchMedia('(max-width: 767px)').matches;
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !small,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  const dprCap = small ? 1.5 : 2;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 50);

  const anchor = new Group(); // placement + lean
  const spinner = new Group(); // spin around the axle
  anchor.add(spinner);
  scene.add(anchor);

  const crackLocal = new Vector3(Math.cos(0.9) * 0.93, Math.sin(0.9) * 0.93, 0.345);
  const wheelGeometry = buildWheelGeometry(small ? 64 : 112);
  const wheelMaterial = new ShaderMaterial({
    vertexShader: wheelVertex,
    fragmentShader: wheelFragment,
    uniforms: {
      uTime: { value: 0 },
      uSpin: { value: 0 },
      uBlast: { value: 0 },
      uPaint: { value: 0 },
      uCut: { value: 0 },
      uCutR: { value: 0.1 },
      uWeld: { value: 0 },
      uCrack: { value: 1 },
      uCrackPos: { value: crackLocal },
    },
    side: 2, // DoubleSide — the barrel is seen from both faces
  });
  const wheel = new Mesh(wheelGeometry, wheelMaterial);
  spinner.add(wheel);

  // Lathe tool for stage 04: a steel bar with a bright diamond tip.
  const tool = new Group();
  const toolBodyGeo = new BoxGeometry(0.07, 0.05, 0.55);
  toolBodyGeo.translate(0, 0, 0.275);
  const toolBodyMat = new MeshBasicMaterial({ color: 0x7a808a });
  const toolTipGeo = new SphereGeometry(0.03, 12, 8);
  const toolTipMat = new MeshBasicMaterial({ color: 0xfff3dc });
  tool.add(new Mesh(toolBodyGeo, toolBodyMat), new Mesh(toolTipGeo, toolTipMat));
  tool.visible = false;
  scene.add(tool);

  // Sparks (weld in stage 02, chips off the lathe in stage 04).
  const SPARKS = small ? 60 : 130;
  const sparkPos = new Float32Array(SPARKS * 3);
  const sparkVel = new Float32Array(SPARKS * 3);
  const sparkLife = new Float32Array(SPARKS);
  const sparkGeometry = new BufferGeometry();
  sparkGeometry.setAttribute('position', new BufferAttribute(sparkPos, 3));
  sparkGeometry.setAttribute('aLife', new BufferAttribute(sparkLife, 1));
  const sparkMaterial = new ShaderMaterial({
    vertexShader: sparkVertex,
    fragmentShader: sparkFragment,
    uniforms: { uScale: { value: 60 } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const sparks = new Points(sparkGeometry, sparkMaterial);
  sparks.frustumCulled = false;
  scene.add(sparks);
  let sparkCursor = 0;
  const emitter = new Vector3();
  const tmp = new Vector3();

  // --- sizing -------------------------------------------------------------
  let width = 1;
  let height = 1;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    const aspect = width / height;
    camera.aspect = aspect;
    // Fit a ~2.5 unit wide wheel even on a phone held upright.
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    // Wide screens also need room for the wheel to sit right of the text.
    const need = aspect > 1.25 ? 5.0 : 2.5;
    const dist = Math.max(5.4, need / (2 * tan * aspect));
    camera.position.set(0, 0, dist);
    camera.updateProjectionMatrix();
    const visH = 2 * dist * tan;
    const visW = visH * aspect;
    // Wide screens: wheel on the right (text sits on the left). Tall: wheel up top.
    anchor.position.x = aspect > 1.25 ? visW * 0.22 : 0;
    anchor.position.y = aspect < 0.95 ? visH * 0.2 : 0;
    sparkMaterial.uniforms.uScale.value = (height * dpr) / 14;
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // --- state ----------------------------------------------------------------
  let target = 0; // scroll progress through the track (0–1)
  let progress = 0; // smoothed
  let lastY = window.scrollY;
  let vel = 0; // smoothed scroll velocity, roughly −1…1
  let spin = 0;
  let running = false;
  let visible = false;
  let raf = 0;
  let last = performance.now();
  let ready = false;

  const readProgress = () => {
    const rect = track.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    target = MathUtils.clamp(-rect.top / total, 0, 1);
  };
  readProgress();
  progress = target;

  const emit = (count: number, dir: number, speed: number) => {
    for (let i = 0; i < count; i++) {
      const j = sparkCursor++ % SPARKS;
      sparkPos[j * 3] = emitter.x;
      sparkPos[j * 3 + 1] = emitter.y;
      sparkPos[j * 3 + 2] = emitter.z;
      // Mostly sideways along the spin direction, a little up, with scatter.
      sparkVel[j * 3] = dir * (0.6 + Math.random() * speed) + (Math.random() - 0.5) * 0.8;
      sparkVel[j * 3 + 1] = 0.3 + Math.random() * 0.9;
      sparkVel[j * 3 + 2] = (Math.random() - 0.2) * 0.9;
      sparkLife[j] = 0.7 + Math.random() * 0.3;
    }
  };

  const frame = (now: number) => {
    raf = 0;
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    // Scroll → progress (smoothed) and velocity (direction-aware).
    readProgress();
    progress += (target - progress) * (1 - Math.exp(-dt * 7));
    const dy = window.scrollY - lastY;
    lastY = window.scrollY;
    const velTarget = MathUtils.clamp(dy / Math.max(dt, 0.008) / 2200, -1, 1);
    vel += (velTarget - vel) * (1 - Math.exp(-dt * 5));

    const p = progress;
    const fix = smooth(0.3, 0.46, p);
    const weld = smooth(0.27, 0.31, p) * (1 - smooth(0.43, 0.48, p));
    const blast = smooth(0.5, 0.62, p);
    const paint = smooth(0.62, 0.72, p);
    const cut = smooth(0.76, 0.96, p);
    const cutR = MathUtils.lerp(0.1, 1.08, cut);

    // Spin: idle loop, pushed forward/back by the scroll direction.
    const idle = p > 0.25 && p < 0.5 ? 0.25 : 0.55;
    spin += (idle + vel * 7) * dt;
    spinner.rotation.z = spin;
    // A bent wheel wobbles: tilt in the wheel's own frame, gone after stage 02.
    wheel.rotation.x = 0.075 * (1 - fix);
    // Lean with the scroll direction.
    anchor.rotation.y = MathUtils.lerp(anchor.rotation.y, -0.5 + vel * 0.16, 1 - Math.exp(-dt * 5));
    anchor.rotation.x = MathUtils.lerp(anchor.rotation.x, 0.14 - vel * 0.07, 1 - Math.exp(-dt * 5));
    anchor.updateMatrixWorld(true);

    const u = wheelMaterial.uniforms;
    u.uTime.value += dt;
    u.uSpin.value = spin;
    u.uBlast.value = blast;
    u.uPaint.value = paint;
    u.uCut.value = cut;
    u.uCutR.value = cutR;
    u.uWeld.value = weld;
    u.uCrack.value = 1 - smooth(0.4, 0.48, p);

    // Lathe tool tracks the cutting radius.
    const toolOn = p > 0.74 && p < 0.985;
    tool.visible = toolOn;
    if (toolOn) {
      tmp.set(Math.cos(0.55) * cutR, Math.sin(0.55) * cutR, 0.31);
      anchor.localToWorld(tmp);
      tool.position.copy(tmp);
      tool.lookAt(tmp.x + Math.cos(0.55) * 0.7, tmp.y + Math.sin(0.55) * 0.7, tmp.z + 0.6);
    }

    // Sparks: from the torch (stage 02) or the tool tip (stage 04).
    const dirSign = vel < -0.05 ? -1 : 1;
    const burst = 0.25 + Math.abs(vel) * 1.6;
    if (weld > 0.05) {
      emitter.copy(crackLocal);
      wheel.localToWorld(emitter);
      emit(Math.round(weld * burst * 5 * (dt * 60)), dirSign, 1.6);
    } else if (toolOn) {
      emitter.copy(tool.position);
      emit(Math.round(burst * 3 * (dt * 60)), dirSign, 1.2);
    }
    for (let i = 0; i < SPARKS; i++) {
      if (sparkLife[i] <= 0) continue;
      sparkLife[i] -= dt * 1.4;
      if (sparkLife[i] <= 0) {
        sparkLife[i] = 0;
        sparkPos[i * 3 + 1] = -99; // park it out of view
        continue;
      }
      sparkVel[i * 3 + 1] -= 3.2 * dt;
      sparkPos[i * 3] += sparkVel[i * 3] * dt;
      sparkPos[i * 3 + 1] += sparkVel[i * 3 + 1] * dt;
      sparkPos[i * 3 + 2] += sparkVel[i * 3 + 2] * dt;
    }
    sparkGeometry.attributes.position.needsUpdate = true;
    sparkGeometry.attributes.aLife.needsUpdate = true;

    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady?.();
    }
    raf = requestAnimationFrame(frame);
  };

  const sync = () => {
    const should = visible && !document.hidden;
    if (should === running) return;
    running = should;
    if (running) {
      last = performance.now();
      lastY = window.scrollY;
      if (!raf) raf = requestAnimationFrame(frame);
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  // Pause when the track is off screen or the tab is hidden.
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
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
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      wheelGeometry.dispose();
      wheelMaterial.dispose();
      toolBodyGeo.dispose();
      toolBodyMat.dispose();
      toolTipGeo.dispose();
      toolTipMat.dispose();
      sparkGeometry.dispose();
      sparkMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
