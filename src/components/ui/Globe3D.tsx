"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Flag, { type FlagCode } from "./Flag";

export type GlobePoint = { id: string; label: string; loc: [number, number]; flag?: FlagCode; hub?: boolean };

const HUB: [number, number] = [43.6532, -79.3832]; // Toronto, Buckzy HQ

/**
 * WebGL globe (cobe, ~6 KB) with live corridors. The library is fetched only when the
 * globe nears the viewport, and the render loop stops whenever it is off-screen.
 */
export default function Globe3D({ points, className = "" }: { points: GlobePoint[]; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let globe: { update: (s: Record<string, unknown>) => void; destroy: () => void } | null = null;
    let raf = 0;
    let visible = false;
    let phi = -1.1; // start facing the Atlantic: Canada, UK, Europe, India all in view
    let theta = 0.28;
    let drag: { x: number; y: number; phi: number; theta: number } | null = null;
    let velocity = 0;
    let t0 = performance.now();
    let disposed = false;

    const others = points.filter((p) => !p.hub);
    const arcsAt = (t: number) =>
      others.map((p, i) => {
        const head = ((t / 2600 + i / others.length) % 1) * 1.6; // 0..1.6, so the tail clears the end
        return { from: HUB, to: p.loc, progress: [Math.max(0, head - 0.45), Math.min(1, head)] as [number, number] };
      });

    const size = () => {
      const w = el.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      return { width: w * dpr, height: w * dpr, devicePixelRatio: dpr };
    };

    const loop = (now: number) => {
      if (!globe) return;
      if (!drag) {
        if (!reduce) phi += 0.0018 + velocity;
        velocity *= 0.94;
      }
      globe.update({ phi, theta, arcs: reduce ? arcsAt(1300) : arcsAt(now - t0) });
      if (visible) raf = requestAnimationFrame(loop);
    };

    const start = async () => {
      if (!globe) {
        const { default: createGlobe } = await import("cobe");
        if (disposed) return;
        globe = createGlobe(cv, {
          ...size(),
          phi,
          theta,
          dark: 0,
          diffuse: 1.3,
          shading: 0.35,
          mapSamples: 20000,
          mapBrightness: 4,
          mapColor: [0.8, 0.88, 1],
          mapFade: 0.18,
          baseColor: [0.1, 0.34, 1],
          markerColor: [1, 1, 1],
          glowColor: [0.12, 0.38, 1],
          arcColor: [0.62, 0.82, 1],
          arcWidth: 0.6,
          arcHeight: 0.28,
          markerElevation: 0.01,
          markers: points.map((p) => ({ location: p.loc, size: p.hub ? 0.07 : 0.045, id: p.id })),
          arcs: arcsAt(0),
          opacity: 0.95,
        }) as unknown as typeof globe;
        t0 = performance.now();
        requestAnimationFrame(() => (cv.style.opacity = "1"));
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);

    const ro = new ResizeObserver(() => globe?.update(size()));
    ro.observe(el);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, phi, theta };
      cv.setPointerCapture(e.pointerId);
      cv.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const w = el.clientWidth || 1;
      const next = drag.phi + ((e.clientX - drag.x) / w) * Math.PI;
      velocity = (next - phi) * 0.25;
      phi = next;
      theta = Math.max(-0.5, Math.min(0.7, drag.theta + ((e.clientY - drag.y) / w) * 1.5));
    };
    const up = () => {
      drag = null;
      cv.style.cursor = "grab";
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      globe?.destroy();
    };
  }, [points]);

  return (
    <div ref={wrap} className={`relative aspect-square ${className}`}>
      <canvas
        ref={canvas}
        aria-label="Interactive globe showing Buckzy's live payment corridors. Drag to rotate."
        role="img"
        className="h-full w-full cursor-grab touch-pan-y opacity-0 transition-opacity duration-1000"
      />
      {points.map((p) => (
        <span
          key={p.id}
          className="globe-label pointer-events-none absolute flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 py-1 pl-1 pr-2.5 text-[11px] font-semibold text-navy shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] md:text-[12px]"
          style={
            {
              positionAnchor: `--cobe-${p.id}`,
              bottom: "anchor(top)",
              left: "anchor(center)",
              translate: "-50% -8px",
              opacity: `var(--cobe-visible-${p.id}, 0)`,
            } as CSSProperties
          }
        >
          {p.flag ? <Flag code={p.flag} className="size-4" /> : <span className="ml-1 size-2 rounded-full bg-brand" />}
          {p.label}
        </span>
      ))}
    </div>
  );
}
