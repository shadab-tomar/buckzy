"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TickCircle } from "iconsax-reactjs";
import { plans } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

type Audience = (typeof plans.audiences)[number];

export default function Plans() {
  const [aud, setAud] = useState<Audience>("Businesses");
  const tiers = plans.tiers[aud];

  return (
    <section className="bg-canvas pb-24 md:pb-32 lg:pb-40">
      <div className="container-md">
        <SectionHeading title={plans.title} lead={plans.lead} />

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <div role="tablist" aria-label="Audience" className="flex rounded-full border border-line bg-white p-1">
            {plans.audiences.map((a) => (
              <button
                key={a}
                type="button"
                role="tab"
                aria-selected={aud === a}
                onClick={() => setAud(a)}
                className="relative h-10 rounded-full px-5 text-[15px]"
              >
                {aud === a && <motion.span layoutId="aud-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ duration: 0.5, ease: EASE }} />}
                <span className={`relative transition-colors duration-300 ${aud === a ? "text-white" : "text-ink"}`}>{a}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 md:mt-12">
          <div className="mx-auto grid max-w-[480px] gap-4 lg:max-w-none lg:grid-cols-3 lg:gap-0">
            {tiers.map((t, idx) => (
              <div
                key={t.name}
                className={`flex flex-col rounded-[20px] lg:rounded-none ${
                  t.highlight
                    ? "z-10 bg-white shadow-[0_30px_60px_-30px_rgba(8,3,34,0.25)] lg:-my-3 lg:rounded-[20px]"
                    : `bg-surface ${idx === 0 ? "lg:rounded-l-[20px]" : "lg:rounded-r-[20px]"}`
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={aud + t.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: EASE, delay: idx * 0.06 }}
                    className="flex flex-1 flex-col"
                  >
                    <div className="border-b border-line p-6 md:p-7">
                      <h3 className="text-[22px] font-medium tracking-[-0.04em]">{t.name}</h3>
                      <p className="t-sm mt-2 min-h-[40px]">{t.desc}</p>
                      <p className="mt-6 text-[52px] font-medium leading-none tracking-[-0.05em] md:text-[56px]">{t.stat}</p>
                      <p className="t-sm mt-2">{t.statLabel}</p>
                      <Button href="#contact" variant={t.highlight ? "primary" : "outline"} className="mt-6 w-full">
                        {t.cta}
                      </Button>
                    </div>
                    <div className="p-6 md:p-7">
                      <p className="text-[15px] font-medium">What you get</p>
                      <ul className="mt-4 grid gap-3">
                        {t.features.map((f) => (
                          <li key={f} className="flex items-center gap-2.5 text-[14px] text-body">
                            <TickCircle size={16} color="#595959" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
