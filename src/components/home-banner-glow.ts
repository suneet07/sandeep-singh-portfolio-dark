import { gsap } from "gsap";
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

export function mountBannerGlow(canvas: HTMLCanvasElement, banner: HTMLElement) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, powerPreference: "low-power" });
  } catch {
    return;
  }

  const pointer = new Vector2(0.5, 0.5);
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 2);
  camera.position.z = 1;
  const geometry = new PlaneGeometry(2, 2);
  const material = new ShaderMaterial({
    uniforms: { pointer: { value: pointer } },
    vertexShader: `
      varying vec2 point;
      void main() {
        point = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec2 pointer;
      varying vec2 point;

      float glow(vec2 center, vec2 scale) {
        vec2 delta = (point - center) * scale;
        return exp(-dot(delta, delta));
      }

      void main() {
        vec2 shift = (pointer - 0.5) * 0.26;
        vec3 color = vec3(0.025, 0.037, 0.071);
        color += vec3(0.04, 0.31, 0.59) * glow(vec2(0.28, 0.34) + shift, vec2(3.05, 3.75));
        color += vec3(0.14, 0.18, 0.34) * glow(vec2(0.82, 0.72) + shift, vec2(2.40, 2.85));
        color += vec3(0.02, 0.18, 0.20) * glow(vec2(0.89, 0.12) - shift, vec2(4.6, 4.5));
        color += vec3(0.09, 0.22, 0.30) * glow(pointer, vec2(5.8, 6.5));
        float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        gl_FragColor = vec4(color + (grain - 0.5) * 0.022, 1.0);
      }
    `,
  });
  scene.add(new Mesh(geometry, material));

  function render() {
    renderer.render(scene, camera);
  }

  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    render();
  }

  function moveGlow(x: number, y: number) {
    gsap.to(pointer, { x, y, duration: 0.65, overwrite: true, ease: "power2.out", onUpdate: render });
  }

  function followPointer(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const bounds = banner.getBoundingClientRect();
    moveGlow((event.clientX - bounds.left) / bounds.width, 1 - (event.clientY - bounds.top) / bounds.height);
  }

  function resetGlow() {
    moveGlow(0.5, 0.5);
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  banner.addEventListener("pointermove", followPointer);
  banner.addEventListener("pointerleave", resetGlow);

  return () => {
    observer.disconnect();
    banner.removeEventListener("pointermove", followPointer);
    banner.removeEventListener("pointerleave", resetGlow);
    gsap.killTweensOf(pointer);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.clear();
  };
}
