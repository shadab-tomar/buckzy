"use client";

import { useEffect, useRef, useState } from "react";

/* ---- gl core ---- */
/* A WebGL2 context, shaders, photos as textures, a subdivided plane to bend, and a frame loop that
   only runs while something moves and the carousel is on screen. uv (0, 0) is the photo's top left. */

type GL = WebGL2RenderingContext;
type Program = { program: WebGLProgram; u: (name: string) => WebGLUniformLocation | null };
type Photo = { tex: WebGLTexture; w: number; h: number; ready: boolean; img: HTMLImageElement };

function getGL(canvas: HTMLCanvasElement): GL | null {
  return canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function compile(gl: GL, vertex: string, fragment: string): Program {
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) console.error(gl.getProgramInfoLog(program));
  const cache = new Map<string, WebGLUniformLocation | null>();
  return {
    program,
    u: (name) => {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
      return cache.get(name)!;
    },
  };
}

function planeVertices(columns = 1, rows = columns) {
  const out: number[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const [x0, y0, x1, y1] = [x / columns, y / rows, (x + 1) / columns, (y + 1) / rows];
      out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
    }
  }
  return new Float32Array(out);
}

function loadPhoto(gl: GL, src: string, onReady: () => void): Photo {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  const photo: Photo = { tex, w: 1, h: 1, ready: false, img: new Image() };
  photo.img.crossOrigin = "anonymous";
  photo.img.decoding = "async";
  photo.img.onload = async () => {
    await photo.img.decode().catch(() => {});
    if (gl.isContextLost() || !photo.img.onload) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo.img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    Object.assign(photo, { w: photo.img.naturalWidth, h: photo.img.naturalHeight, ready: true });
    onReady();
  };
  photo.img.src = src;
  return photo;
}

function disposePhoto(gl: GL, photo: Photo) {
  photo.img.onload = null;
  gl.deleteTexture(photo.tex);
}

function fitCanvas(canvas: HTMLCanvasElement, maxDpr = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width === w && canvas.height === h) return false;
  canvas.width = w;
  canvas.height = h;
  return true;
}

/** Runs `frame` each animation frame while `el` is on screen; sleeps once `frame` returns false until `wake()`. */
function frameLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0;
  let last = 0;
  let onScreen = true;
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    raf = frame(dt, now) && onScreen && !document.hidden ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  };
  const wake = () => {
    if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    wake();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", wake);
  return {
    wake,
    stop: () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
    },
  };
}

function watchContext(canvas: HTMLCanvasElement, onRestore: () => void) {
  const lost = (e: Event) => e.preventDefault();
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", onRestore);
  return () => {
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", onRestore);
  };
}

const coverGLSL = `
vec2 cover(vec2 uv, vec2 box, vec2 img) {
  float rb = box.x / box.y;
  float ri = img.x / img.y;
  vec2 s = rb > ri ? vec2(1.0, ri / rb) : vec2(rb / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}`;

/* ---- smear carousel ---- */

export type SmearItem = { src: string; alt: string; title?: string; caption?: string };

export type SmearCarouselProps = {
  items: SmearItem[];
  /** How far the cards smear out into the edges, 0 to 1. */
  smear?: number;
  /** How far they open up and down as they smear, 0 to 1. */
  flare?: number;
  /** How far the cards beside the middle one sink back, 0 to 1. */
  depth?: number;
  /** Distance between card centres, as a share of a card's width. */
  spacing?: number;
  /** Corner radius of a resting card, in CSS pixels. */
  radius?: number;
  /** Seconds between automatic moves; leave out to move only on request. */
  autoplay?: number;
  /** Accessible name of the carousel region. */
  label?: string;
  className?: string;
};

const COLUMNS = 72;
const ROWS = 12;

/* Past a point on each side, each vertex is pushed outward by the cube of how far it is into that
   zone, so a card's outer edge runs away faster than its inner edge and stretches into streaks. */
const vertex = `#version 300 es
in vec2 aPos;
uniform vec2 uView;
uniform vec2 uCard;
uniform float uCenter;
uniform float uScale;
uniform float uStart;
uniform float uPush;
uniform float uFlare;
out vec2 vUv;
out vec2 vLocal;
out float vT;
out float vStretch;
void main() {
  vec2 local = (aPos - 0.5) * uCard * uScale;
  float hw = uView.x * 0.5;
  float nx = (uCenter + local.x) / hw;
  float t = max(0.0, abs(nx) - uStart) / (1.0 - uStart);
  float x = sign(nx) * (abs(nx) + uPush * t * t * t);
  float y = local.y * (1.0 + uFlare * t * t) / (uView.y * 0.5);
  gl_Position = vec4(x, -y, 0.0, 1.0);
  vUv = aPos;
  vLocal = local;
  vT = t;
  vStretch = 1.0 + 3.0 * uPush * t * t / (1.0 - uStart);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vLocal;
in float vT;
in float vStretch;
uniform sampler2D uImage;
uniform vec2 uImageSize;
uniform vec2 uCard;
uniform float uScale;
uniform float uRadius;
uniform float uPx;
uniform float uSmearBlur;
out vec4 outColor;
${coverGLSL}
void main() {
  vec2 uv = cover(vUv, uCard, uImageSize);
  float blur = clamp((vStretch - 1.0) * 0.014, 0.0, 0.2) * uSmearBlur;
  vec2 dx = dFdx(uv);
  vec2 dy = dFdy(uv);
  float autoLod = max(0.0, log2(max(length(dx * uImageSize), length(dy * uImageSize))));
  vec3 c;
  if (blur > 0.0006) {
    c = vec3(0.0);
    float total = 0.0;
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    float lod = max(autoLod, log2(blur * uImageSize.x / 15.0) - 1.0);
    for (int k = 0; k < 16; k++) {
      float f = (float(k) + jitter) / 15.0 - 0.5;
      float wgt = 1.0 - abs(f);
      c += textureLod(uImage, uv + vec2(f * blur, 0.0), lod).rgb * wgt;
      total += wgt;
    }
    c /= total;
  } else {
    c = textureGrad(uImage, uv, dx, dy).rgb;
  }
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, 1.0 + 0.4 * min(vT, 1.0));
  vec2 q = abs(vLocal) - (uCard * uScale * 0.5 - uRadius);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float w = 1.0 / uPx + vT * vT * 70.0;
  float a = clamp((0.5 / uPx - d) / w, 0.0, 1.0);
  outColor = vec4(c * a, a);
}`;

const mod = (n: number, m: number) => ((n % m) + m) % m;

type Engine = { step: (dir: number) => void; go: (index: number) => void };

/**
 * A looping row of photos that smear into the edges. Drag or throw it, swipe sideways on a trackpad,
 * click a card or use the arrow keys; it always settles with a card in the middle. Without WebGL, or
 * with reduced motion, it's a plain scrolling row.
 */
export function SmearCarousel({
  items,
  smear = 0.35,
  flare = 0.4,
  depth = 0,
  spacing = 1.1,
  radius = 14,
  autoplay,
  label = "Photos",
  className = "",
}: SmearCarouselProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const [active, setActive] = useState(0);
  const [plain, setPlain] = useState(false);
  const [restored, setRestored] = useState(0);
  const settings = useRef({ smear, flare, depth, spacing, radius });
  useEffect(() => {
    settings.current = { smear, flare, depth, spacing, radius };
    wakeRef.current?.();
  }, [smear, flare, depth, spacing, radius]);

  useEffect(() => {
    const el = canvas.current;
    const host = box.current;
    if (!el || !host || !items.length) return;
    const gl = getGL(el);
    if (!gl || prefersReducedMotion()) {
      setPlain(true);
      return;
    }
    const unwatch = watchContext(el, () => setRestored((n) => n + 1));
    const n = items.length;
    const slots = n * Math.ceil(9 / n);

    const program = compile(gl, vertex, fragment);
    const plane = planeVertices(COLUMNS, ROWS);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, plane, gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program.program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    let wake = () => {};
    // Draw each photo once into one pixel as it arrives, so the GPU upload never lands mid-throw.
    const warm = (photo: Photo) => {
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.viewport(0, 0, 1, 1);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, photo.tex);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
      wake();
    };
    const photos: Photo[] = items.map((it) => {
      const photo = loadPhoto(gl, it.src, () => warm(photo));
      return photo;
    });

    const row = { pos: 0, target: 0, vel: 0 };
    let drag: { x: number; t: number; moved: number; id: number } | null = null;
    let wheelSnap = 0;
    let view = { w: 1, h: 1, dpr: 1 };
    let shown = 0;

    const measure = () => {
      const cardH = Math.min(view.h * 0.54, view.w * 0.62 * 1.25);
      const cardW = cardH * 0.8;
      const pitch = cardW * settings.current.spacing;
      return { cardW, cardH, pitch, start: Math.min(0.85, Math.max(0.3, pitch / (view.w / 2) + 0.1)) };
    };
    const sink = (off: number) => 1 - settings.current.depth * 0.55 * Math.exp(-((Math.abs(off) - 1) ** 2) / 0.22);
    const push = () => settings.current.smear * 1.6 + Math.min(1, Math.abs(row.vel) / 7) * 0.7;
    const bend = (x: number, start: number) => {
      const nx = x / (view.w / 2);
      const t = Math.max(0, Math.abs(nx) - start) / (1 - start);
      return { x: Math.sign(nx) * (Math.abs(nx) + push() * t ** 3) * (view.w / 2), t };
    };

    const cards = () => {
      const m = measure();
      const list = [];
      for (let k = 0; k < slots; k++) {
        const off = mod(k - row.pos + slots / 2, slots) - slots / 2;
        const center = off * m.pitch;
        if (Math.abs(center) > view.w * 1.2 + m.cardW) continue;
        const s = sink(off);
        const t = Math.max(0, Math.abs(center / (view.w / 2)) - m.start) / (1 - m.start);
        list.push({ k, off, center, s, near: s + t * t });
      }
      return list.sort((a, b) => a.near - b.near);
    };

    const resize = () => {
      fitCanvas(el);
      view = { w: el.clientWidth, h: el.clientHeight, dpr: el.width / Math.max(1, el.clientWidth) };
      wake();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const draw = () => {
      const m = measure();
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.uniform2f(program.u("uView"), view.w, view.h);
      gl.uniform2f(program.u("uCard"), m.cardW, m.cardH);
      gl.uniform1f(program.u("uStart"), m.start);
      gl.uniform1f(program.u("uPush"), push());
      gl.uniform1f(program.u("uFlare"), settings.current.flare * 3);
      gl.uniform1f(program.u("uRadius"), settings.current.radius);
      gl.uniform1f(program.u("uPx"), view.dpr);
      gl.uniform1f(program.u("uSmearBlur"), 0.6 + settings.current.smear * 0.8);
      gl.uniform1i(program.u("uImage"), 0);
      gl.activeTexture(gl.TEXTURE0);
      for (const c of cards()) {
        const photo = photos[c.k % n];
        if (!photo.ready) continue;
        gl.uniform1f(program.u("uCenter"), c.center);
        gl.uniform1f(program.u("uScale"), c.s);
        gl.uniform2f(program.u("uImageSize"), photo.w, photo.h);
        gl.bindTexture(gl.TEXTURE_2D, photo.tex);
        gl.drawArrays(gl.TRIANGLES, 0, plane.length / 2);
      }
      gl.bindVertexArray(null);
    };

    const frame = (dt: number, now: number) => {
      if (wheelSnap && now > wheelSnap) {
        row.target = Math.round(row.target);
        wheelSnap = 0;
      }
      if (!drag) {
        // Critically damped spring: quick, no overshoot.
        const k = 70;
        const acc = k * (row.target - row.pos) - 2 * Math.sqrt(k) * row.vel;
        row.vel += acc * dt;
        row.pos += row.vel * dt;
      }
      const settled = !drag && !wheelSnap && Math.abs(row.target - row.pos) < 0.0004 && Math.abs(row.vel) < 0.002;
      if (settled) {
        row.pos = row.target;
        row.vel = 0;
      }
      const index = mod(Math.round(row.pos), slots) % n;
      if (index !== shown) {
        shown = index;
        setActive(index);
      }
      draw();
      return !settled;
    };

    const loop = frameLoop(host, frame);
    wake = loop.wake;
    wakeRef.current = wake;

    engine.current = {
      step: (dir) => {
        row.target = Math.round(row.target) + dir;
        wake();
      },
      go: (index) => {
        const here = Math.round(row.target);
        let best = Infinity;
        for (let k = 0; k < slots; k++) {
          if (k % n !== index) continue;
          const off = mod(k - here + slots / 2, slots) - slots / 2;
          if (Math.abs(off) < Math.abs(best)) best = off;
        }
        row.target = here + best;
        wake();
      },
    };

    const localX = (e: PointerEvent) => e.clientX - el.getBoundingClientRect().left - view.w / 2;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
      drag = { x: e.clientX, t: performance.now(), moved: 0, id: e.pointerId };
      row.vel = 0;
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const now = performance.now();
      const dt = Math.max(1, now - drag.t) / 1000;
      const dx = e.clientX - drag.x;
      const d = -dx / measure().pitch;
      row.pos += d;
      row.target = row.pos;
      row.vel = row.vel * 0.5 + (d / dt) * 0.5;
      drag.moved += Math.abs(dx);
      Object.assign(drag, { x: e.clientX, t: now });
      wake();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const click = drag.moved < 6;
      if (performance.now() - drag.t > 90) row.vel = 0;
      drag = null;
      if (click) {
        const m = measure();
        const x = localX(e);
        const y = e.clientY - el.getBoundingClientRect().top - view.h / 2;
        const hit = cards()
          .reverse()
          .find((c) => {
            const left = bend(c.center - (m.cardW * c.s) / 2, m.start).x;
            const right = bend(c.center + (m.cardW * c.s) / 2, m.start).x;
            const t = bend(c.center, m.start).t;
            return x >= Math.min(left, right) && x <= Math.max(left, right) && Math.abs(y) <= ((m.cardH * c.s) / 2) * (1 + settings.current.flare * 3 * t * t);
          });
        row.target = Math.round(row.pos) + (hit ? Math.round(hit.off) : 0);
      } else {
        row.target = Math.round(row.pos + row.vel * 0.32);
      }
      wake();
    };
    // Sideways swipes only: vertical wheel keeps scrolling the page (the carousel sits mid-page).
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !e.deltaX) return;
      e.preventDefault();
      row.target += (e.deltaX * (e.deltaMode === 1 ? 16 : 1)) / measure().pitch;
      wheelSnap = performance.now() + 160;
      wake();
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      loop.stop();
      ro.disconnect();
      unwatch();
      engine.current = null;
      wakeRef.current = null;
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
      photos.forEach((p) => disposePhoto(gl, p));
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program.program);
    };
  }, [items, restored]);

  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!autoplay || paused || plain) return;
    const id = window.setInterval(() => engine.current?.step(1), autoplay * 1000);
    return () => window.clearInterval(id);
  }, [autoplay, paused, plain]);

  const item = items[active];

  if (plain) {
    return (
      <div className={`no-scrollbar flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-[10vw] ${className}`}>
        {items.map((it) => (
          <figure key={it.src} className="w-[min(62vw,22rem)] shrink-0 snap-center">
            {/* eslint-disable-next-line @next/next/no-img-element -- any picture source */}
            <img src={it.src} alt={it.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" style={{ borderRadius: radius }} />
            {it.title && <figcaption className="mt-3 text-lg font-medium">{it.title}</figcaption>}
            {it.caption && <p className="mt-1 text-sm opacity-60">{it.caption}</p>}
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={box}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") engine.current?.step(1);
        if (e.key === "ArrowLeft") engine.current?.step(-1);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      // Size queries let the caption sit under the middle card wherever the carousel is placed.
      style={{ containerType: "size" }}
      className={`relative overflow-hidden outline-none select-none focus-visible:ring-2 focus-visible:ring-brand/60 ${className}`}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />

      <ul className="sr-only">
        {items.map((it, i) => (
          <li key={it.src}>
            <button type="button" onClick={() => engine.current?.go(i)}>
              Show {it.title ?? it.alt}
            </button>
          </li>
        ))}
      </ul>

      <div className="pointer-events-none absolute inset-x-0 top-[calc(50%+min(27cqh,38.75cqw)+1.25rem)] flex flex-col items-center px-6 text-center">
        <div aria-live="polite" className="overflow-hidden">
          <p className="sr-only">{`${item.alt}, ${active + 1} of ${items.length}`}</p>
          <p aria-hidden="true" key={active} className="animate-[smear-title_0.7s_cubic-bezier(0.22,1,0.36,1)_both] text-2xl font-medium tracking-[-0.04em] md:text-3xl">
            {item.title ?? item.alt}
          </p>
        </div>
        {item.caption && (
          <p aria-hidden="true" key={`c-${active}`} className="mt-1.5 animate-[smear-caption_0.7s_ease_0.1s_both] text-sm opacity-60 md:text-[15px]">
            {item.caption}
          </p>
        )}
        <div className="pointer-events-auto mt-4 flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => engine.current?.step(-1)}
            className="grid size-9 place-items-center rounded-full border border-current/20 transition-[background-color,scale] duration-300 hover:bg-current/10 active:scale-90"
          >
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="min-w-14 text-xs font-medium tabular-nums opacity-60">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            aria-label="Next"
            onClick={() => engine.current?.step(1)}
            className="grid size-9 place-items-center rounded-full border border-current/20 transition-[background-color,scale] duration-300 hover:bg-current/10 active:scale-90"
          >
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <style>{`@keyframes smear-title{from{transform:translateY(100%)}}@keyframes smear-caption{from{opacity:0;transform:translateY(6px)}}`}</style>
    </div>
  );
}

export default SmearCarousel;
