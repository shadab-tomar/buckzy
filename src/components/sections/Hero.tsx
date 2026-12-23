"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { TickCircle, MoneySend } from "iconsax-reactjs";
import { hero } from "@/lib/content";
import { ArrowButton } from "@/components/ui/Button";
import { EASE } from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import Flag, { type FlagCode } from "@/components/ui/Flag";
import { INTRO_DONE } from "@/components/ui/components-preloaders-greetings";


const STEPS = [
  { label: "Payment initiated", time: "09:41:02" },
  { label: "Compliance screened", time: "09:41:03" },
  { label: "Funds delivered", time: "09:41:04" },
];

/** Route, FX and status timeline shown inside the hero glass card. */
function TransferDetails({ reduce }: { reduce: boolean }) {
  const d = (s: number) => (reduce ? 0 : s);
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: d(1.05) }}
      className="absolute inset-x-[5%] bottom-[calc(5%+92px)] rounded-[22px] border border-white/20 bg-white/10 p-4 backdrop-blur-md xl:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <Party flag="CA" code="CAD" place="Toronto" />
        <div className="relative h-px flex-1 bg-[linear-gradient(90deg,rgba(255,255,255,0.15),rgba(255,255,255,0.5),rgba(255,255,255,0.15))]">
          {!reduce && (
            <motion.span
              className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(120,170,255,0.9)]"
              animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
            />
          )}
        </div>
        <Party flag="IN" code="INR" place="Mumbai" right />
      </div>

      <ol className="relative mt-4 grid gap-3.5 pl-1">
        <span aria-hidden className="absolute bottom-2 left-[13px] top-2 w-px bg-white/15" />
        <motion.span
          aria-hidden
          className="absolute left-[13px] top-2 w-px origin-top bg-[#4ade80]"
          style={{ height: "calc(100% - 16px)" }}
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut", delay: d(1.5) }}
        />
        {STEPS.map((s, k) => (
          <motion.li
            key={s.label}
            initial={reduce ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: d(1.4 + k * 0.55) }}
            className="relative flex items-center gap-3 text-[13px]"
          >
            <motion.span
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 18, delay: d(1.5 + k * 0.55) }}
              className="relative z-10 grid size-[18px] place-items-center rounded-full bg-[#4ade80] text-navy"
            >
              <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.span>
            <span className="flex-1">{s.label}</span>
            <span className="tabular-nums text-white/55">{s.time}</span>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}

function Party({ flag, code, place, right }: { flag: FlagCode; code: string; place: string; right?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${right ? "flex-row-reverse text-right" : ""}`}>
      <Flag code={flag} className="size-9 ring-2 ring-white/30" />
      <span className="leading-tight">
        <span className="block text-[14px] font-semibold">{code}</span>
        <span className="block text-[11px] text-white/60">{place}</span>
      </span>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // The animated glass card and CTA mount once the first-view greeting curtain lifts (or at once).
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-run") || root.classList.contains("intro-done")) {
      // Syncing with the DOM class set by the pre-paint script, read once after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReady(true);
      return;
    }
    const go = () => setReady(true);
    window.addEventListener(INTRO_DONE, go, { once: true });
    return () => window.removeEventListener(INTRO_DONE, go);
  }, []);
  const words = hero.title.split(" ");

  useGSAP(
    () => {
      // The glass panel mounts only once the intro is done; wait for it.
      if (reduce || !ready) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      tl.to("[data-hero-img]", { scale: 1.12, yPercent: 8, ease: "none" }, 0)
        .to("[data-hero-glass]", { yPercent: -18, ease: "none" }, 0)
        .to("[data-hero-copy]", { yPercent: -30, opacity: 0.2, ease: "none" }, 0);
    },
    { scope: root, dependencies: [reduce, ready] },
  );

  return (
    <section ref={root} className="relative isolate h-[100svh] min-h-[680px] max-h-[960px] overflow-hidden bg-navy text-white">
      <div data-hero-img className="absolute inset-0 -z-10 will-change-transform">
        <Image
          src="/images/gen/hero.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[70%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,3,34,0.78)_0%,rgba(8,3,34,0.45)_45%,rgba(8,3,34,0.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/60 to-transparent" />
      </div>

      <div className="container-x relative flex h-full flex-col justify-center pb-10 pt-28 lg:block lg:pt-0">
        {/* Headline */}
        <div data-hero-copy className="lg:absolute lg:left-10 lg:top-[24%] lg:max-w-[600px]">
          <h1 className="t-display text-center lg:text-left" aria-label={hero.title}>
            {words.map((w, i) => (
              <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.06em] align-top">
                {/* CSS animation: plays on first paint, before hydration */}
                <span className="hero-word inline-block" style={{ ["--i" as string]: i }}>
                  {w}
                  {i < words.length - 1 ? "\u00a0" : ""}
                </span>
              </span>
            ))}
          </h1>
          <div className="hero-up mt-6 flex flex-col items-center gap-6 lg:hidden">
            <p className="max-w-[340px] text-center text-[16px] leading-[1.5] text-white/80">{hero.lead}</p>
            <ArrowButton>Talk to Sales</ArrowButton>
          </div>
        </div>

        {/* Glass payment panel */}
        {ready && (
        <motion.div
          data-hero-glass
          initial={reduce ? false : { opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.45 }}
          className="absolute left-1/2 top-[22%] hidden aspect-[41/61] w-[min(30vw,410px)] -translate-x-1/2 lg:block"
        >
          <div className="relative h-full w-full rounded-[32px] border border-white/40 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-[2px]">
            <motion.span
              initial={reduce ? false : { scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.6 }}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white text-brand shadow-lg"
            >
              <TickCircle size={20} color="currentColor" variant="Bold" />
            </motion.span>

            <motion.span
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1 }}
              className="absolute left-4 top-[22px] flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-[12px] font-medium backdrop-blur-md"
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#4ade80] opacity-70" />
                <span className="relative size-2 rounded-full bg-[#4ade80]" />
              </span>
              Live transfer
            </motion.span>

            <TransferDetails reduce={!!reduce} />

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 1.1 }}
              className="absolute inset-x-[5%] bottom-[5%] flex items-center gap-3 rounded-[20px] border border-white/25 bg-[linear-gradient(135deg,rgba(12,101,255,0.92),rgba(12,101,255,0.6))] p-4 shadow-[0_20px_40px_-12px_rgba(12,101,255,0.6)] backdrop-blur-md"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/20">
                <MoneySend size={22} color="#fff" variant="Bold" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium lg:text-[17px]">Payout to Mumbai</span>
                <span className="block text-[12px] text-white/70">Settled in real time</span>
              </span>
              <span className="text-[17px] font-semibold tabular-nums lg:text-[20px]">
                <CountUp to={1840.5} prefix="$" decimals={2} delay={1.2} />
              </span>
            </motion.div>
          </div>
        </motion.div>
        )}

        {/* Right lead + CTA (desktop) */}
        {ready && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          className="absolute bottom-[12%] right-10 hidden items-center gap-6 lg:flex"
        >
          <p className="max-w-[230px] text-[15px] leading-[1.45] text-white/85">{hero.lead}</p>
          <ArrowButton>Talk to Sales</ArrowButton>
        </motion.div>
        )}
      </div>
    </section>
  );
}
