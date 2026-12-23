"use client";

import { useEffect, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Add, ArrowSwapHorizontal, MoneyRecive, More, TickCircle } from "iconsax-reactjs";
import { capabilities } from "@/lib/content";
import { SectionHeading, PhoneFrame } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";

export default function Capabilities() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || !inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 3800);
    return () => clearInterval(id);
  }, [paused, inView, reduce]);

  const visuals = [<PayoutVisual key="p" />, <PayinVisual key="i" />, <AccountsVisual key="a" />];

  return (
    <section id="products" className="bg-white pb-24 pt-16 md:pb-32 md:pt-20 lg:pb-40 lg:pt-24">
      <div className="container-md">
        <SectionHeading title={capabilities.title} lead={capabilities.lead} />
        <div
          ref={ref}
          className="mx-auto mt-14 grid max-w-[480px] gap-4 md:mt-16 lg:max-w-none lg:grid-cols-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="tablist"
          aria-label="Product capabilities"
        >
          {capabilities.tabs.map((label, i) => {
            const on = active === i;
            return (
              <Reveal key={label} delay={i * 0.1} className="flex flex-col gap-3">
                <div
                  className={`relative aspect-[336/345] overflow-hidden rounded-[24px] border border-line transition-colors duration-700 ${
                    on ? "bg-[linear-gradient(180deg,#d6e5ff_0%,#f4f8ff_45%,#fafafa_100%)]" : "bg-canvas"
                  }`}
                  onMouseEnter={() => setActive(i)}
                >
                  {visuals[i]}
                </div>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className="relative h-14 overflow-hidden rounded-full border border-line bg-white px-5 text-left text-[16px] font-medium"
                >
                  {on && (
                    <motion.span
                      layoutId="cap-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  )}
                  <span className={`relative transition-colors duration-500 ${on ? "text-white" : "text-ink"}`}>{label}</span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PayoutVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6">
      <div className="relative flex w-full max-w-[250px] items-center justify-between">
        <Currency code="CAD" color="#ff4b3e" />
        <svg viewBox="0 0 160 60" className="absolute left-1/2 top-1/2 h-14 w-[60%] -translate-x-1/2 -translate-y-[70%]" aria-hidden>
          <path d="M4 50 C 50 -10, 110 -10, 156 50" fill="none" stroke="#0c65ff" strokeOpacity=".25" strokeWidth="2" strokeDasharray="4 6" />
          <motion.circle
            r="5"
            fill="#0c65ff"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
            style={{ offsetPath: "path('M4 50 C 50 -10, 110 -10, 156 50')" }}
          />
        </svg>
        <Currency code="INR" color="#0c65ff" />
      </div>
      <div className="w-full max-w-[250px] rounded-2xl border border-line bg-white p-4 shadow-[0_16px_40px_-20px_rgba(8,3,34,0.25)]">
        <div className="flex items-center justify-between text-[12px] text-muted">
          <span>Payout delivered</span>
          <span className="flex items-center gap-1 text-[#16a34a]">
            <TickCircle size={14} color="currentColor" variant="Bold" /> Settled
          </span>
        </div>
        <p className="mt-2 text-[26px] font-semibold tracking-[-0.04em]">
          <CountUp to={152300} prefix="₹" />
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-50">
          <motion.div
            className="h-full rounded-full bg-brand"
            initial={{ width: "8%" }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 1.8, ease: EASE }}
          />
        </div>
        <p className="mt-2 text-[11px] text-muted">To bank account · 4 seconds</p>
      </div>
    </div>
  );
}

function Currency({ code, color }: { code: string; color: string }) {
  return (
    <span className="relative z-10 flex flex-col items-center gap-1.5">
      <span className="grid size-14 place-items-center rounded-full bg-white text-[13px] font-semibold shadow-[0_10px_30px_-10px_rgba(8,3,34,0.3)]" style={{ color }}>
        {code}
      </span>
    </span>
  );
}

function PayinVisual() {
  return (
    <div className="absolute inset-x-0 top-[9%] flex justify-center">
      <PhoneFrame className="w-[58%] max-w-[210px]">
        <div className="px-4">
          <div className="flex items-center justify-between">
            <span className="size-6 rounded-full bg-[linear-gradient(135deg,#0c65ff,#080322)]" />
            <span className="text-[11px] font-semibold">Buckzy</span>
            <span className="size-6" />
          </div>
          <p className="mt-4 text-[9px] text-muted">Total collected</p>
          <p className="text-[24px] font-semibold tracking-[-0.05em]">
            <CountUp to={120761} prefix="$" />
          </p>
          <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[7px] text-muted">
            {[
              { I: Add, l: "Collect" },
              { I: MoneyRecive, l: "Request" },
              { I: ArrowSwapHorizontal, l: "Convert" },
              { I: More, l: "More", dark: true },
            ].map(({ I, l, dark }) => (
              <span key={l} className="flex flex-col items-center gap-1">
                <span className={`grid size-8 place-items-center rounded-full ${dark ? "bg-ink text-white" : "border border-line text-ink"}`}>
                  <I size={13} color="currentColor" />
                </span>
                {l}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[8px] text-muted">Transactions</p>
          {[
            ["Invoice #1042", "+$3,617"],
            ["Card acquiring", "+$842"],
          ].map(([a, b]) => (
            <div key={a} className="mt-1.5 flex items-center justify-between rounded-lg bg-canvas px-2 py-1.5 text-[9px]">
              <span className="font-medium">{a}</span>
              <span className="font-semibold text-[#16a34a]">{b}</span>
            </div>
          ))}
        </div>
      </PhoneFrame>
    </div>
  );
}

function AccountsVisual() {
  const rows = [
    ["USD", "US Dollar", "48,210.00", "#0c65ff"],
    ["EUR", "Euro", "12,904.50", "#080322"],
    ["GBP", "British Pound", "9,380.12", "#ff4b3e"],
    ["CAD", "Canadian Dollar", "31,075.00", "#7e7e7e"],
  ];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
      <p className="mb-3 text-[12px] text-muted">Master account · 12+ currencies</p>
      <div className="relative w-full max-w-[250px] overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_16px_40px_-20px_rgba(8,3,34,0.25)]">
        {rows.map(([c, n, v, col]) => (
          <div key={c} className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="grid size-8 place-items-center rounded-full text-[10px] font-semibold text-white" style={{ background: col }}>
              {c}
            </span>
            <span className="flex-1 text-[12px]">
              <span className="block font-medium">{n}</span>
              <span className="block text-[10px] text-muted">Sub-account</span>
            </span>
            <span className="text-[12px] font-semibold tabular-nums">{v}</span>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 animate-scan bg-[linear-gradient(180deg,transparent,rgba(12,101,255,0.14))] [animation-duration:3.2s]">
          <span className="absolute inset-x-0 bottom-0 h-[2px] bg-brand" />
        </div>
      </div>
    </div>
  );
}
