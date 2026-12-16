// -----------------------------------------------------------------------------
// THREE.JS HERO STAGE
//
// What it draws (transparent canvas, so the page's big type can sit behind it):
//   1. Sandeep's cut-out portrait on a plane with a custom shader:
//      - INTRO: he "materialises" from the bottom up behind a glowing yellow
//        scan line with a noisy edge (uniform `reveal` 0 → 1, driven by GSAP).
//      - HOVER: a soft liquid ripple + slight colour split follows the mouse.
//   2. ~700 warm dust particles drifting up through the spotlight, some in
//      front of him and some behind (real depth, so they parallax).
//   3. The camera leans gently toward the mouse.
//
// Returns a controller so the React side (HomeHero.tsx) can animate the
// uniforms with GSAP and clean everything up on unmount.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  WebGLRenderer,
  type Texture,
} from "three";

type StageOptions = {
  canvas: HTMLCanvasElement;
  host: HTMLElement; // element that listens for the mouse
  photoSrc: string;
  photoAspect: number; // width / height
  reduceMotion: boolean;
};

export type StageController = {
  uniforms: {
    reveal: { value: number }; // 0 → 1 portrait materialises
    scroll: { value: number }; // 0 → 1 as the hero leaves the screen
  };
  ready: Promise<void>; // resolves when the photo texture has loaded
  dispose: () => void;
};

// ---- Portrait shader ---------------------------------------------------------
const portraitVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const portraitFragment = /* glsl */ `
  uniform sampler2D map;
  uniform float reveal;   // 0..1
  uniform float time;
  uniform vec2 mouse;     // mouse in the plane's UV space
  uniform float hover;    // 0..1 how strongly the ripple shows
  uniform float scroll;   // 0..1
  varying vec2 vUv;

  // Small value-noise, used for the ragged edge of the reveal line.
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    // ---- Liquid ripple around the mouse ----
    vec2 d = vUv - mouse;
    float dist = length(d * vec2(0.66, 1.0));
    float falloff = smoothstep(0.28, 0.0, dist) * hover;
    vec2 ripple = normalize(d + 1e-5) * sin(dist * 46.0 - time * 5.0) * 0.006 * falloff;
    vec2 uv = vUv + ripple;

    // ---- Slight RGB split where the ripple is ----
    float split = 0.004 * falloff;
    vec4 base = texture2D(map, uv);
    float r = texture2D(map, uv + vec2(split, 0.0)).r;
    float b = texture2D(map, uv - vec2(split, 0.0)).b;
    vec3 color = vec3(r, base.g, b);

    // Warm the shadows a touch so he sits in the spotlight, dim on scroll.
    color = mix(color, color * vec3(1.06, 1.0, 0.9), 0.5) * (1.0 - scroll * 0.35);

    // ---- Reveal: bottom-up with a noisy, glowing yellow edge ----
    float edge = reveal * 1.25 - 0.1;                // moving threshold
    float n = noise(vUv * vec2(18.0, 6.0) + time * 0.3) * 0.08;
    float h = vUv.y + n;
    float visible = smoothstep(edge, edge - 0.02, h);  // 1 below the line
    float glow = smoothstep(0.05, 0.0, abs(h - edge)) * (1.0 - step(1.0, reveal));
    color += vec3(0.96, 0.77, 0.0) * glow * 1.4;

    // Fade the lower part of the photo into the dark (the headline sits there).
    float bottomFade = smoothstep(0.02, 0.32, vUv.y);
    float alpha = base.a * max(visible, glow * base.a) * bottomFade;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

// ---- Dust particle shader -------------------------------------------------------
const dustVertex = /* glsl */ `
  attribute float seed;
  uniform float time;
  uniform float pixelRatio;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    // Drift upward and loop inside a 6-unit tall box, with a little sideways sway.
    p.y = mod(p.y + time * (0.05 + seed * 0.12) + 3.0, 6.0) - 3.0;
    p.x += sin(time * 0.4 + seed * 20.0) * 0.08;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + seed * 5.0) * pixelRatio * (3.0 / -mv.z);
    // Fade near the top/bottom of the box and twinkle slowly.
    vAlpha = smoothstep(3.0, 1.8, abs(p.y)) * (0.4 + 0.6 * (0.5 + 0.5 * sin(time * 1.5 + seed * 40.0)));
  }
`;

const dustFragment = /* glsl */ `
  uniform float intro;
  varying float vAlpha;
  void main() {
    // Soft round dot
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vAlpha * intro;
    gl_FragColor = vec4(1.0, 0.86, 0.55, a * 0.55);
  }
`;

export function mountHeroStage(options: StageOptions): StageController | undefined {
  const { canvas, host, photoSrc, photoAspect, reduceMotion } = options;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return undefined; // caller falls back to a plain <Image>
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0); // fully transparent background
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.z = 8;

  // ---- Portrait plane ----------------------------------------------------------
  const portraitUniforms = {
    map: { value: null as Texture | null },
    reveal: { value: reduceMotion ? 1 : 0 },
    time: { value: 0 },
    mouse: { value: new Vector2(0.5, 0.5) },
    hover: { value: 0 },
    scroll: { value: 0 },
  };
  const portraitGeometry = new PlaneGeometry(1, 1); // real size set in resize()
  const portraitMaterial = new ShaderMaterial({
    uniforms: portraitUniforms,
    vertexShader: portraitVertex,
    fragmentShader: portraitFragment,
    transparent: true,
  });
  const portrait = new Mesh(portraitGeometry, portraitMaterial);
  portrait.visible = false;
  scene.add(portrait);

  const ready = new Promise<void>((resolve) => {
    new TextureLoader().load(photoSrc, (texture) => {
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 8;
      portraitUniforms.map.value = texture;
      portrait.visible = true;
      resolve();
    });
  });

  // ---- Dust particles --------------------------------------------------------------
  const COUNT = window.innerWidth < 640 ? 350 : 700;
  const positions = new Float32Array(COUNT * 3);
  const seeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 7; // x
    positions[i * 3 + 1] = (Math.random() - 0.5) * 6; // y
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3; // z: in front of and behind him
    seeds[i] = Math.random();
  }
  const dustGeometry = new BufferGeometry();
  dustGeometry.setAttribute("position", new BufferAttribute(positions, 3));
  dustGeometry.setAttribute("seed", new BufferAttribute(seeds, 1));
  const dustUniforms = {
    time: { value: 0 },
    intro: { value: reduceMotion ? 1 : 0 },
    pixelRatio: { value: renderer.getPixelRatio() },
  };
  const dustMaterial = new ShaderMaterial({
    uniforms: dustUniforms,
    vertexShader: dustVertex,
    fragmentShader: dustFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const dust = new Points(dustGeometry, dustMaterial);
  scene.add(dust);

  // ---- Layout: portrait fills ~90% of the canvas height, standing on the bottom edge
  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // Size of the visible area at z = 0
    const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const visibleWidth = visibleHeight * camera.aspect;
    let planeHeight = visibleHeight * 0.9;
    let planeWidth = planeHeight * photoAspect;
    // Keep him from swallowing the screen: at most ~half the width on tablets
    // and desktops, almost full width on phones.
    const maxWidth = visibleWidth * (width >= 640 ? 0.52 : 0.98);
    if (planeWidth > maxWidth) {
      planeWidth = maxWidth;
      planeHeight = planeWidth / photoAspect;
    }
    portrait.scale.set(planeWidth, planeHeight, 1);
    portrait.position.y = -visibleHeight / 2 + planeHeight / 2;
    dust.scale.setScalar(Math.max(1, visibleWidth / 7));
  }

  // ---- Mouse: ripple position + camera lean, eased by GSAP ----------------------
  const lean = { x: 0, y: 0 };
  const leanX = gsap.quickTo(lean, "x", { duration: 1.4, ease: "power3.out" });
  const leanY = gsap.quickTo(lean, "y", { duration: 1.4, ease: "power3.out" });
  const mouseUv = portraitUniforms.mouse.value;
  const toU = gsap.quickTo(mouseUv, "x", { duration: 0.6, ease: "power3.out" });
  const toV = gsap.quickTo(mouseUv, "y", { duration: 0.6, ease: "power3.out" });

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType === "touch" || reduceMotion) return;
    const bounds = canvas.getBoundingClientRect();
    const nx = (event.clientX - bounds.left) / bounds.width; // 0..1 across canvas
    const ny = (event.clientY - bounds.top) / bounds.height;
    leanX(nx * 2 - 1);
    leanY(ny * 2 - 1);

    // Convert the mouse to the portrait's own UV coordinates for the ripple.
    const rect = portraitScreenRect(bounds);
    toU((event.clientX - rect.left) / rect.width);
    toV(1 - (event.clientY - rect.top) / rect.height);
    const inside =
      event.clientX > rect.left && event.clientX < rect.right && event.clientY > rect.top && event.clientY < rect.bottom;
    gsap.to(portraitUniforms.hover, { value: inside ? 1 : 0, duration: 0.6, ease: "power2.out", overwrite: true });
  }
  function onPointerLeave() {
    leanX(0);
    leanY(0);
    gsap.to(portraitUniforms.hover, { value: 0, duration: 0.6, overwrite: true });
  }

  // Where the portrait plane is on screen (in CSS pixels).
  function portraitScreenRect(bounds: DOMRect) {
    const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const pxPerUnit = bounds.height / visibleHeight;
    const w = portrait.scale.x * pxPerUnit;
    const h = portrait.scale.y * pxPerUnit;
    const left = bounds.left + bounds.width / 2 - w / 2;
    const top = bounds.bottom - h;
    return { left, top, width: w, height: h, right: left + w, bottom: top + h };
  }

  // ---- Frame loop on GSAP's ticker (paused while off screen) ---------------------
  function tick(time: number) {
    portraitUniforms.time.value = time;
    dustUniforms.time.value = reduceMotion ? 0 : time;
    // Particles appear together with the portrait
    dustUniforms.intro.value = Math.min(1, portraitUniforms.reveal.value * 1.4);
    // Camera leans with the mouse; dust (with depth) parallaxes against the flat portrait
    camera.position.x = lean.x * 0.25;
    camera.position.y = -lean.y * 0.12 - portraitUniforms.scroll.value * 0.6;
    camera.lookAt(0, -portraitUniforms.scroll.value * 0.6, 0);
    renderer.render(scene, camera);
  }
  let running = false;
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !running) {
      gsap.ticker.add(tick);
      running = true;
    } else if (!entry.isIntersecting && running) {
      gsap.ticker.remove(tick);
      running = false;
    }
  });
  visibility.observe(canvas);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  resize();
  host.addEventListener("pointermove", onPointerMove);
  host.addEventListener("pointerleave", onPointerLeave);

  return {
    uniforms: { reveal: portraitUniforms.reveal, scroll: portraitUniforms.scroll },
    ready,
    dispose() {
      if (running) gsap.ticker.remove(tick);
      visibility.disconnect();
      sizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      gsap.killTweensOf([lean, mouseUv, portraitUniforms.hover, portraitUniforms.reveal, portraitUniforms.scroll]);
      portraitUniforms.map.value?.dispose();
      portraitGeometry.dispose();
      portraitMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      renderer.dispose();
    },
  };
}
