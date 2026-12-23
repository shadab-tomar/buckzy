"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Timer1, Shop, Brush2, Code1, TickCircle } from "iconsax-reactjs";
import { benefits } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const icons = [Timer1, Shop, Brush2, Code1];
const DURATION = 6000;

export default function Benefits() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => setI((v) => (v + 1) % benefits.items.length), DURATION);
    return () => clearTimeout(id);
  }, [i, reduce, paused]);

  const pick = (idx: number) => {
    setI(idx);
    // keep the chosen tab visible in the mobile scroller without moving the page
    const el = tabs.current[idx];
    const bar = el?.parentElement;
    if (el && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: el.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const n = benefits.items.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      pick((i + 1) % n);
      tabs.current[(i + 1) % n]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      pick((i - 1 + n) % n);
      tabs.current[(i - 1 + n) % n]?.focus();
    }
  };

  const item = benefits.items[i];
  const Icon = icons[i];

  return (
    <section
      id="benefits"
      className="bg-canvas py-24 md:py-32 lg:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container-x">
        <SectionHeading title={benefits.title} lead={benefits.lead} />

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:mt-16 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[360px_460px_1fr] xl:gap-14">
          <Reveal>
            <div
              role="tablist"
              aria-label="Buckzy benefits"
              aria-orientation="vertical"
              onKeyDown={onKey}
              className="no-scrollbar relative -mx-5 flex snap-x gap-3 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-3.5 lg:overflow-visible lg:px-0"
            >
              {benefits.items.map((b, idx) => {
                const on = idx === i;
                return (
                  <button
                    key={b.tab}
                    ref={(el) => {
                      tabs.current[idx] = el;
                    }}
                    id={`benefit-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="benefit-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => pick(idx)}
                    className={`relative h-[60px] shrink-0 snap-start overflow-hidden rounded-[16px] border px-5 text-left text-[16px] tracking-[-0.02em] transition-colors duration-500 lg:h-[72px] lg:w-full lg:px-6 lg:text-[18px] ${
                      on ? "border-navy text-white" : "border-line bg-white text-ink/75 hover:border-[#dcdcdc] hover:text-ink"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="benefit-active"
                        className="absolute inset-0 -z-0 bg-navy"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 36 }}
                      />
                    )}
                    <span className="relative">{b.tab}</span>
                    {on && !reduce && !paused && (
                      <motion.span
                        key={`bar-${i}`}
                        className="absolute bottom-0 left-0 h-[3px] bg-brand"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: DURATION / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-[460/600] w-full max-w-[460px] overflow-hidden rounded-[28px] border border-line bg-[linear-gradient(180deg,#ffffff_0%,#f1f6ff_55%,#d9e7ff_100%)]">
              <div className="absolute left-1/2 top-1/2 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/[0.08] bg-[radial-gradient(circle,rgba(12,101,255,0.06)_0%,transparent_70%)]" />
              <div className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/[0.08]" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="absolute inset-0 flex items-center justify-center p-6 md:p-8"
                >
                  {[<Launch key={0} />, <Shopfront key={1} />, <WhiteLabel key={2} />, <Apis key={3} />][i]}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div id="benefit-panel" role="tabpanel" aria-labelledby={`benefit-tab-${i}`} className="relative min-h-[300px] md:min-h-[320px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="max-w-[400px]"
                >
                  <span className="grid size-[64px] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#4a4a4a,#0e0e0e)] text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.55)]">
                    <Icon size={26} color="currentColor" variant="Bold" />
                  </span>
                  <h3 className="mt-6 text-[28px] font-medium leading-[1.15] tracking-[-0.04em] md:text-[34px]">{item.title}</h3>
                  <p className="t-lead mt-3">{item.body}</p>
                  <div className="mt-8">
                    <Button href="#contact">Learn More</Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-[320px] rounded-[24px] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(8,3,34,0.35)] md:p-6">{children}</div>;
}

function Launch() {
  const steps = ["Sandbox keys issued", "Onboarding module added", "Payouts connected", "Compliance review", "Go live"];
  return (
    <Panel>
      <p className="text-center text-[13px] font-semibold">Launch plan</p>
      <ul className="mt-4 grid gap-2.5">
        {steps.map((s, k) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + k * 0.12, duration: 0.5, ease: EASE }}
            className="flex items-center gap-3 rounded-xl bg-canvas px-3 py-2.5 text-[13px]"
          >
            <TickCircle size={18} color={k < 4 ? "#0c65ff" : "#c9c9c9"} variant={k < 4 ? "Bold" : "Linear"} />
            <span className={k < 4 ? "" : "text-muted"}>{s}</span>
          </motion.li>
        ))}
      </ul>
    </Panel>
  );
}

function Shopfront() {
  const items = ["Account verification", "Card issuing", "Card acquiring", "Multi-currency accounts", "Digital ledger", "Treasury"];
  return (
    <Panel>
      <p className="text-center text-[13px] font-semibold">Embedded Finance Marketplace</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {items.map((s, k) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + k * 0.08, type: "spring", stiffness: 260, damping: 18 }}
            className={`rounded-full px-3 py-2 text-[12px] font-medium ${k === 3 ? "bg-brand text-white" : "bg-canvas text-ink"}`}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </Panel>
  );
}

function WhiteLabel() {
  const [c, setC] = useState(0);
  const colors = ["#0c65ff", "#0e7c66", "#7c3aed", "#e11d48"];
  useEffect(() => {
    const id = setInterval(() => setC((v) => (v + 1) % colors.length), 1400);
    return () => clearInterval(id);
  }, [colors.length]);
  return (
    <Panel>
      <div className="flex items-center gap-2">
        <motion.span animate={{ backgroundColor: colors[c] }} className="size-7 rounded-lg" />
        <span className="text-[13px] font-semibold">Your Bank</span>
      </div>
      <p className="mt-5 text-[11px] text-muted">Available balance</p>
      <p className="text-[28px] font-semibold tracking-[-0.05em]">$48,210.00</p>
      <motion.div animate={{ backgroundColor: colors[c] }} className="mt-4 grid h-11 place-items-center rounded-full text-[13px] font-medium text-white">
        Send money abroad
      </motion.div>
      <div className="mt-4 flex justify-center gap-2">
        {colors.map((col, k) => (
          <span key={col} className={`size-4 rounded-full ring-2 ring-offset-2 ${k === c ? "ring-ink/30" : "ring-transparent"}`} style={{ background: col }} />
        ))}
      </div>
    </Panel>
  );
}

function Apis() {
  const eps = [
    ["POST", "/payouts"],
    ["POST", "/payins/request"],
    ["GET", "/accounts/balances"],
    ["POST", "/fx/quotes"],
    ["POST", "/kyc/validate"],
  ] as const;
  const [hot, setHot] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setHot((v) => (v + 1) % eps.length), 1100);
    return () => clearInterval(id);
  }, [eps.length]);
  return (
    <Panel>
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold tracking-[-0.02em]">API reference</p>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[12px] font-semibold text-brand">200+ APIs</span>
      </div>
      <ul className="mt-4 grid gap-2">
        {eps.map(([m, p], k) => (
          <motion.li
            key={p}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + k * 0.08, duration: 0.45, ease: EASE }}
            className="relative flex items-center gap-3 overflow-hidden rounded-xl bg-canvas px-3 py-2.5 text-[13px] font-medium tracking-[-0.01em]"
          >
            {k === hot && (
              <motion.span layoutId="api-hot" className="absolute inset-0 rounded-xl bg-brand-50 ring-1 ring-brand/20" transition={{ type: "spring", stiffness: 400, damping: 36 }} />
            )}
            <span className={`relative w-10 text-[11px] font-bold ${m === "GET" ? "text-[#16a34a]" : "text-brand"}`}>{m}</span>
            <span className="relative flex-1">{p}</span>
            {k === hot && (
              <motion.span initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} className="relative text-[11px] font-semibold text-[#16a34a]">
                200
              </motion.span>
            )}
          </motion.li>
        ))}
      </ul>
    </Panel>
  );
}
