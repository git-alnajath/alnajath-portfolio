"use client";

import { useEffect, useRef, useState } from "react";

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform float u_intro;

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec3(1.7);
    a *= 0.5;
  }
  return v;
}

float map(vec3 p) {
  vec2 xz = rot(u_time * 0.11 + u_mouse.x * 0.35) * p.xz;
  p.xz = xz;
  vec2 yz = rot(u_time * 0.07 + u_mouse.y * 0.22) * p.yz;
  p.yz = yz;

  float d = length(p) - 1.0;
  float n = fbm(p * 2.35 + vec3(0.0, u_time * 0.16, 0.0));
  d += (n - 0.5) * 0.24;
  return d;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0015, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  vec3 ro = vec3(0.0, 0.0, mix(6.2, 3.55, u_intro) + u_scroll * 0.35);
  vec3 rd = normalize(vec3(uv, -1.45));
  vec2 rdxz = rot(u_mouse.x * 0.1) * rd.xz;
  rd.xz = rdxz;
  vec2 rdyz = rot(-u_mouse.y * 0.08) * rd.yz;
  rd.yz = rdyz;

  float t = 0.0;
  float hit = 0.0;
  for (int i = 0; i < 46; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    if (d < 0.0018) {
      hit = 1.0;
      break;
    }
    if (t > 5.5) break;
    t += d * 0.95;
  }

  vec3 col = mix(vec3(0.012, 0.012, 0.016), vec3(0.035, 0.038, 0.045), smoothstep(-1.0, 1.0, uv.y));
  col += vec3(0.07, 0.08, 0.09) * exp(-length(uv * vec2(0.75, 1.15)) * 1.7);

  if (hit > 0.5) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;
    float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6);

    vec3 l1 = normalize(vec3(0.8, 1.0, 0.7));
    vec3 l2 = normalize(vec3(-0.7, 0.3, 0.6));
    float d1 = max(dot(n, l1), 0.0);
    float d2 = max(dot(n, l2), 0.0);

    vec3 r = reflect(rd, n);
    float env = smoothstep(-0.6, 0.9, r.y);
    vec3 base = mix(vec3(0.02, 0.025, 0.03), vec3(0.6, 0.64, 0.68), env);
    vec3 irid = 0.5 + 0.5 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + fres * 1.8 + u_time * 0.08 + p.y * 0.15));

    col = base * (0.14 + 0.8 * d1) + irid * fres * 0.85;
    col += vec3(0.72, 1.0, 0.28) * pow(fres, 2.2) * 0.6;
    col += vec3(0.3, 0.6, 1.0) * d2 * 0.1;

    float spec = pow(max(dot(r, l1), 0.0), 46.0);
    col += vec3(1.0) * spec * 0.45;
  }

  float vig = smoothstep(1.45, 0.2, length(uv));
  col *= vig;
  col += (hash(vec3(gl_FragCoord.xy, u_time)) - 0.5) * 0.03;
  col *= 0.985 + 0.015 * sin(gl_FragCoord.y * 1.5);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function WebGLScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "default",
    });
    if (!gl) {
      setFailed(true);
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      setFailed(true);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uIntro = gl.getUniformLocation(program, "u_intro");

    let width = 1;
    let height = 1;
    let raf = 0;
    let lastDraw = 0;
    let inView = true;
    let running = true;
    let start = performance.now();
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scroll = 0;

    // Render at a lower internal resolution: the shader is soft and liquid, so
    // upscaling is invisible while cutting GPU fill cost dramatically.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      const rect = canvas.getBoundingClientRect();
      const quality = rect.width > 800 ? 0.72 : 1;
      width = Math.max(1, Math.floor(rect.width * dpr * quality));
      height = Math.max(1, Math.floor(rect.height * dpr * quality));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const onMouse = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      scroll = Math.min(1.2, window.scrollY / Math.max(1, window.innerHeight));
    };

    const draw = (now: number) => {
      resize();
      mouseX += (targetX - mouseX) * 0.08;
      mouseY += (targetY - mouseY) * 0.08;

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform1f(uScroll, scroll);
      const introT = reduce
        ? 1
        : Math.min(1, Math.max(0, (now - start) / 2200));
      gl.uniform1f(uIntro, 1 - Math.pow(1 - introT, 4));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    // Capped at ~30fps and paused when off-screen or hidden.
    const loop = (now: number) => {
      raf = 0;
      if (!running) return;
      if (inView && !document.hidden && now - lastDraw >= 32) {
        lastDraw = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };
    const startLoop = () => {
      if (!raf && running) raf = requestAnimationFrame(loop);
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduce) {
      draw(start);
    } else {
      startLoop();
    }

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!reduce) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Pause the shader while the hero is scrolled out of view.
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (inView && !reduce) startLoop();
        },
        { threshold: 0 }
      );
      io.observe(canvas);
    }

    return () => {
      running = false;
      stopLoop();
      io?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ display: failed ? "none" : "block" }}
      />
      {failed && (
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgba(216,255,79,0.14),transparent_60%),radial-gradient(50%_50%_at_70%_30%,rgba(110,231,249,0.12),transparent_65%),#050506]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/25 via-transparent to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/25 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(75%_65%_at_55%_45%,transparent_35%,rgba(5,5,6,0.7)_100%)]" />
    </div>
  );
}
