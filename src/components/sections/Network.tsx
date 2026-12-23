"use client";

import { useRef } from "react";
import type { ComponentType } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Global, Bank, EmptyWallet, Receipt2, Card, Coin1, Convert } from "iconsax-reactjs";
import { network } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import Flag, { type FlagCode } from "@/components/ui/Flag";
import Globe3D, { type GlobePoint } from "@/components/ui/Globe3D";

type IconT = ComponentType<{ size?: number; color?: string; variant?: "Bulk" | "Bold" | "Linear" }>;
type Chip = { label: string; flag?: FlagCode; icon?: IconT };

const FLAGS: Record<string, FlagCode> = {
  India: "IN",
  Iceland: "IS",
  Sweden: "SE",
  "Sri Lanka": "LK",
  Canada: "CA",
  "United Kingdom": "GB",
};
const METHOD_ICONS: Record<string, IconT> = {
  "Bank accounts": Bank,
  Wallets: EmptyWallet,
  Billers: Receipt2,
  Cards: Card,
  "12+ currencies": Coin1,
  "50+ FX pairs": Convert,
};

const toChips = (row: readonly string[]): Chip[] =>
  row.map((label) => ({ label, flag: FLAGS[label], icon: FLAGS[label] ? undefined : (METHOD_ICONS[label] ?? Global) }));

// Countries named on buckzy.net, plus one point per named region.
const POINTS: GlobePoint[] = [
  { id: "ca", label: "Canada", loc: [43.6532, -79.3832], flag: "CA", hub: true },
  { id: "gb", label: "United Kingdom", loc: [51.5072, -0.1276], flag: "GB" },
  { id: "is", label: "Iceland", loc: [64.1466, -21.9426], flag: "IS" },
  { id: "se", label: "Sweden", loc: [59.3293, 18.0686], flag: "SE" },
  { id: "in", label: "India", loc: [19.076, 72.8777], flag: "IN" },
  { id: "lk", label: "Sri Lanka", loc: [6.9271, 79.8612], flag: "LK" },
  { id: "me", label: "Middle East", loc: [25.2048, 55.2708] },
  { id: "af", label: "Africa", loc: [-1.2921, 36.8219] },
  { id: "ap", label: "Asia-Pacific", loc: [1.3521, 103.8198] },
];

export default function Network() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const rows = [toChips(network.rows[0]), toChips(network.rows[1]), toChips(network.rows[2]), toChips([...network.rows[0]].reverse())];

  useGSAP(
    () => {
      if (reduce) return;
      gsap.fromTo(
        "[data-globe]",
        { yPercent: 30, scale: 0.86 },
        { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } },
      );
    },
    { scope: root, dependencies: [reduce] },
  );

  return (
    <section id="network" ref={root} className="relative overflow-hidden bg-navy pt-24 text-white md:pt-32 lg:pt-40">
      <div className="container-x">
        <SectionHeading title={network.title} lead={network.lead} tone="light" />
      </div>

      <div className="relative mt-14 h-[520px] md:mt-16 md:h-[640px] lg:h-[700px]">
        <div className="group absolute inset-x-0 top-0 grid gap-3 md:gap-4">
          {rows.map((row, r) => {
            const items = [...row, ...row, ...row, ...row];
            return (
              <div key={r} className="overflow-hidden">
                <ul
                  className={`flex w-max gap-3 group-hover:[animation-play-state:paused] md:gap-4 ${r % 2 ? "animate-marquee-rev" : "animate-marquee"}`}
                  style={{ ["--marquee-duration" as string]: `${55 + r * 8}s` }}
                  aria-hidden={r > 0}
                >
                  {items.map((c, k) => {
                    const Icon = c.icon;
                    return (
                      <li
                        key={k}
                        aria-hidden={k >= row.length || undefined}
                        className="flex h-12 shrink-0 items-center gap-3 rounded-full border border-white/[0.06] bg-white/[0.06] pl-2 pr-5 text-[16px] text-white/80 md:h-[60px] md:pl-2.5 md:pr-6 md:text-[21px]"
                      >
                        {c.flag ? (
                          <Flag code={c.flag} className="size-8 md:size-10" />
                        ) : (
                          Icon && (
                            <span className="grid size-8 place-items-center rounded-full bg-brand/15 text-[#5b9bff] md:size-10">
                              <Icon size={20} color="currentColor" variant="Bold" />
                            </span>
                          )
                        )}
                        {c.label}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[14%] bg-gradient-to-l from-navy to-transparent" />

        <div data-globe className="absolute left-1/2 top-[14%] w-[min(100vw,700px)] -translate-x-1/2 will-change-transform">
          {/* soft halo so the globe lifts off the chips */}
          <div aria-hidden className="absolute inset-[-6%] rounded-full bg-[radial-gradient(circle,rgba(12,101,255,0.6)_0%,rgba(12,101,255,0.22)_40%,transparent_62%)]" />
          <Globe3D points={POINTS} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-navy to-transparent" />
      </div>
    </section>
  );
}
