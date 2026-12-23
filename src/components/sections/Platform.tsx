"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  MoneySend,
  MoneyRecive,
  ArrowSwapHorizontal,
  Card as CardIcon,
  UserTick,
  Book1,
  Wallet2,
  Receipt2,
  Bank,
  Chart21,
  TickCircle,
} from "iconsax-reactjs";
import { platform } from "@/lib/content";
import { SectionHeading, PhoneFrame } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";

const tiles = [
  { I: MoneySend, l: "Payouts" },
  { I: MoneyRecive, l: "Payins" },
  { I: ArrowSwapHorizontal, l: "FX" },
  { I: CardIcon, l: "Cards" },
  { I: null, l: "Buckzy" },
  { I: UserTick, l: "Onboarding" },
  { I: Book1, l: "Ledger" },
  { I: Wallet2, l: "Wallets" },
  { I: Receipt2, l: "Billing" },
  { I: Bank, l: "Accounts" },
  { I: Chart21, l: "Analytics" },
  { I: TickCircle, l: "Validation" },
];

export default function Platform() {
  const banner = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      gsap.fromTo(
        "[data-iso]",
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: banner.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((el, i) => {
        gsap.to(el, {
          z: 18 + (i % 3) * 10,
          duration: 2.4 + (i % 4) * 0.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: i * 0.15,
        });
      });
    },
    { scope: banner, dependencies: [reduce] },
  );

  return (
    <section id="platform" className="bg-white pb-24 md:pb-32 lg:pb-40">
      <div className="container-md">
        <SectionHeading title={platform.title} lead={platform.lead} />

        <Reveal className="mt-14 md:mt-16">
          <div ref={banner} className="relative h-[560px] overflow-hidden rounded-[24px] bg-brand md:h-[520px]">
            <div data-iso className="pointer-events-none absolute inset-0 [perspective:1400px] will-change-transform">
              <div
                className="absolute left-1/2 top-[-6%] grid w-[760px] -translate-x-[30%] grid-cols-4 gap-5 [transform-style:preserve-3d] md:left-[64%] md:top-[-30%] md:w-[860px] md:-translate-x-1/2"
                style={{ transform: "rotateX(52deg) rotateZ(-38deg)" }}
              >
                {tiles.map(({ I, l }, i) => (
                  <div
                    key={l}
                    data-tile
                    className={`flex aspect-[1.35] flex-col items-center justify-center gap-2 rounded-[22px] [transform-style:preserve-3d] ${
                      I ? (i % 3 === 1 ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-white text-ink") : "bg-[#3b82ff] ring-1 ring-white/40"
                    } shadow-[0_24px_40px_-14px_rgba(8,3,34,0.45)]`}
                  >
                    {I ? (
                      <>
                        <I size={30} color="currentColor" variant="Bulk" className={i % 3 === 1 ? "" : "text-brand"} />
                        <span className="text-[15px] font-semibold tracking-[-0.03em]">{l}</span>
                      </>
                    ) : (
                      <Image src="/images/brand/buckzy-white.png" alt="" width={269} height={108} className="h-10 w-auto" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,#0c65ff_38%,rgba(12,101,255,0)_100%)]" />
            <div className="absolute bottom-0 left-0 max-w-[420px] p-6 text-white md:p-8">
              <h3 className="text-[28px] font-medium leading-[1.2] tracking-[-0.04em] md:text-[32px]">{platform.banner.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.5] text-white/80">{platform.banner.lead}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {platform.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
              <div className="relative flex h-[400px] flex-col overflow-hidden rounded-[24px] border border-line bg-white ">
                <div className="p-6 pb-0">
                  <h3 className="t-h3">{c.title}</h3>
                  <p className="t-sm mt-2 max-w-[260px]">{c.lead}</p>
                </div>
                <div className="relative mt-6 flex-1">{[<SettleVisual key={0} />, <BulkVisual key={1} />, <FxVisual key={2} />][i]}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SettleVisual() {
  return (
    <div className="absolute inset-x-0 top-0 flex justify-center">
      <PhoneFrame dark className="w-[62%] max-w-[220px]">
        <div className="px-4 text-center">
          <p className="mt-2 text-[10px] text-white/60">Pay out</p>
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.3 }}
            className="mx-auto mt-4 grid size-12 place-items-center rounded-full bg-brand"
          >
            <TickCircle size={26} color="#fff" variant="Bold" />
          </motion.div>
          <p className="mt-3 text-[10px] text-white/60">Settled to wallet</p>
          <p className="text-[26px] font-semibold tracking-[-0.05em]">
            <CountUp to={120761} prefix="$" />
          </p>
          <div className="mt-3 rounded-xl bg-white/10 p-2 text-left text-[9px]">
            <div className="flex justify-between"><span className="text-white/60">Rate</span><span>1 USD = 83.12 INR</span></div>
            <div className="mt-1 flex justify-between"><span className="text-white/60">Destination fee</span><span>None</span></div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

function BulkVisual() {
  const rows = [
    ["Aarav Patel", "INR", "₹82,450"],
    ["Elin Svensson", "SEK", "kr 9,200"],
    ["Nimal Perera", "LKR", "Rs 310,000"],
    ["Sigrid Jónsdóttir", "ISK", "kr 145,000"],
    ["Omar Haddad", "AED", "AED 6,400"],
  ];
  return (
    <div className="absolute inset-x-6 top-0 overflow-hidden rounded-t-2xl border border-b-0 border-line bg-canvas p-3">
      <div className="flex items-center justify-between px-1 pb-2 text-[11px] text-muted">
        <span>Batch #BK-2207 · 5 recipients</span>
        <span className="rounded-full bg-brand px-2 py-0.5 text-white">Sending</span>
      </div>
      {rows.map(([n, c, v], i) => (
        <motion.div
          key={n}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.12 }}
          className="mt-1.5 flex items-center gap-2.5 rounded-xl bg-white px-2.5 py-2 text-[12px]"
        >
          <span className="grid size-7 place-items-center rounded-full bg-brand-50 text-[10px] font-semibold text-brand">{c}</span>
          <span className="flex-1 truncate font-medium">{n}</span>
          <span className="tabular-nums text-muted">{v}</span>
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.9 + i * 0.25 }}
          >
            <TickCircle size={16} color="#16a34a" variant="Bold" />
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

function FxVisual() {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <div className="absolute inset-x-0 top-0 flex justify-center">
      <PhoneFrame className="w-[62%] max-w-[220px]">
        <div className="px-4 text-center">
          <p className="text-[10px] font-semibold">Convert</p>
          <p className="mt-3 text-[9px] text-muted">CAD → EUR · spot</p>
          <p className="text-[28px] font-semibold tracking-[-0.05em]">
            €<CountUp to={8140} />
          </p>
          <p className="text-[9px] text-brand">Rate locked for 30s</p>
          <div className="mt-3 grid grid-cols-3 gap-x-3 gap-y-2">
            {keys.map((k) => (
              <span key={k} className="grid h-8 place-items-center rounded-full bg-canvas text-[14px] font-medium">
                {k}
              </span>
            ))}
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
