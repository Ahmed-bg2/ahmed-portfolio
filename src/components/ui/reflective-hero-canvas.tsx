"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/ui/theme-provider";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_light;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);

    vec2 m = u_mouse * 2.0 - 1.0;
    m.x *= u_resolution.x / max(u_resolution.y, 1.0);

    float t = u_time * 0.16;

    // Flowing reflective light ribbons
    vec2 q = vec2(
      fbm(p * 1.15 + vec2(t, -t * 0.6)),
      fbm(p * 1.15 + vec2(-t * 0.7, t * 0.9) + vec2(5.2, 1.3))
    );
    float f = fbm(p * 1.45 + 1.85 * q + vec2(t * 0.4, 0.0));

    // Specular caustic ridge
    float ridge = pow(1.0 - abs(f * 2.0 - 1.0), 3.0);

    // Cursor reflection pool
    float distMouse = length(p - m);
    float pointerReflect = exp(-distMouse * distMouse * 2.1);

    // Dark mode: Option C Deep Ocean Teal-Navy + Warm Orange + Mint Teal
    vec3 darkBase = vec3(0.035, 0.106, 0.165);     // #091b2a
    vec3 darkMid  = vec3(0.063, 0.188, 0.278);     // #103047
    vec3 tealGlow = vec3(0.078, 0.722, 0.651);     // #14b8a6
    vec3 warmGlow = vec3(0.976, 0.451, 0.086);     // #f97316

    vec3 darkCol = mix(darkBase, darkMid, smoothstep(0.15, 0.85, f));
    darkCol += tealGlow * (ridge * 0.24 + smoothstep(0.55, 1.0, q.x) * 0.14);
    darkCol += warmGlow * (smoothstep(0.42, 0.95, q.y) * 0.17 + ridge * 0.11);
    darkCol += mix(tealGlow, warmGlow, 0.58) * pointerReflect * 0.24;

    // Light mode: Warm Alabaster + Soft Oceanic Mist + Gentle Coral Reflection
    vec3 lightBase = vec3(0.965, 0.969, 0.957);    // #f6f7f4
    vec3 lightTeal = vec3(0.84, 0.95, 0.94);
    vec3 lightWarm = vec3(0.99, 0.91, 0.85);

    vec3 lightCol = mix(lightBase, lightTeal, smoothstep(0.25, 0.85, f) * 0.7);
    lightCol = mix(lightCol, lightWarm, smoothstep(0.45, 0.92, q.y) * 0.55);
    lightCol = mix(lightCol, vec3(1.0, 0.96, 0.92), ridge * 0.35 + pointerReflect * 0.28);

    vec3 col = mix(darkCol, lightCol, u_light);

    // Subtle edge vignette into canvas color
    float edgeFade = smoothstep(0.0, 0.28, uv.y) * smoothstep(1.0, 0.72, uv.y);
    vec3 canvasBg = mix(darkBase, lightBase, u_light);
    col = mix(canvasBg, col, 0.45 + 0.55 * edgeFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ReflectiveHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const lightLoc = gl.getUniformLocation(program, "u_light");

    const mouse = { targetX: 0.72, targetY: 0.65, x: 0.72, y: 0.65 };
    let lightBlend = themeRef.current === "light" ? 1 : 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mouse.targetX = (e.clientX - rect.left) / rect.width;
      mouse.targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = (now - start) * 0.001;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      const targetLight = themeRef.current === "light" ? 1 : 0;
      lightBlend += (targetLight - lightBlend) * 0.1;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.uniform1f(lightLoc, lightBlend);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas via-canvas/75 to-transparent" />
    </div>
  );
}
