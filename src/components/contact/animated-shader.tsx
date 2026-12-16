"use client";

import { useEffect, useRef } from "react";

const vertexSource = `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragmentSource = `
  precision mediump float;
  uniform vec2 resolution;
  uniform float time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 4375.17);
  }

  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 local = fract(p);
    vec2 w = local * local * (3.0 - 2.0 * local);
    return mix(
      mix(hash(cell), hash(cell + vec2(1., 0.)), w.x),
      mix(hash(cell + vec2(0., 1.)), hash(cell + vec2(1., 1.)), w.x),
      w.y
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    float t = time * 0.10;
    vec2 p = uv * vec2(2.4, 2.8);
    p += 0.48 * vec2(
      noise(p + vec2(0.0, t)),
      noise(p + vec2(4.0, -t))
    );

    float ribbons = sin(7.0 * p.x / 2.4 + 3.2 * p.y / 2.8 + 1.8 * sin(p.y - t) + t);
    float warm = smoothstep(-0.7, 0.85, ribbons);
    float glow = smoothstep(0.25, 0.83, noise(p + vec2(t, 2.1)));
    vec3 plum = vec3(0.22, 0.065, 0.15);
    vec3 crimson = vec3(0.71, 0.13, 0.24);
    vec3 coral = vec3(0.99, 0.38, 0.28);
    vec3 pink = vec3(0.72, 0.20, 0.41);
    vec3 amber = vec3(0.75, 0.31, 0.14);

    vec3 color = mix(plum, crimson, warm);
    color = mix(color, coral, glow * (0.48 + 0.35 * uv.y));
    color = mix(color, pink, (1.0 - warm) * smoothstep(0.22, 0.95, uv.x) * 0.58);
    color = mix(color, amber, (1.0 - smoothstep(0.02, 0.45, uv.y)) * glow * 0.62);
    color += (hash(gl_FragCoord.xy) - 0.5) * 0.023;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export default function AnimatedShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false });
    if (!canvas || !gl) return;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    const buffer = gl.createBuffer();

    function release() {
      if (vertex) gl?.deleteShader(vertex);
      if (fragment) gl?.deleteShader(fragment);
      if (program) gl?.deleteProgram(program);
      if (buffer) gl?.deleteBuffer(buffer);
    }

    if (!vertex || !fragment || !program || !buffer) {
      release();
      return;
    }

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      release();
      return;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, "resolution");
    const time = gl.getUniformLocation(program, "time");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let visible = false;
    let lost = false;
    let frame: number | undefined;
    let lastFrame: number | undefined;
    let elapsed = 0;

    const draw = () => {
      if (lost || !visible || document.hidden) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, motion.matches ? 0 : elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.visibility = "visible";
    };

    const animate = (now: number) => {
      if (lastFrame !== undefined) elapsed += (now - lastFrame) / 1000;
      lastFrame = now;
      draw();
      frame = window.requestAnimationFrame(animate);
    };

    const sync = () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      lastFrame = undefined;
      if (lost || !visible || document.hidden) return;
      draw();
      if (!motion.matches) frame = window.requestAnimationFrame(animate);
    };

    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.round(entry.contentRect.width * ratio));
      canvas.height = Math.max(1, Math.round(entry.contentRect.height * ratio));
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const onContextLost = () => {
      lost = true;
      canvas.style.visibility = "hidden";
      sync();
    };

    resize.observe(canvas);
    intersection.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.style.visibility = "hidden";
      release();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none invisible absolute inset-0 -z-10 h-full w-full" />;
}
