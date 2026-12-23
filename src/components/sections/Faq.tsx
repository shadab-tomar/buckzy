"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Add } from "iconsax-reactjs";
import { faqs } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white pb-24 md:pb-32 lg:pb-40">
      <div className="container-sm">
        <SectionHeading title="Commonly asked questions" />
        <ul className="mt-12 md:mt-14">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.05} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left text-[18px] font-medium tracking-[-0.03em] md:text-[22px]"
                  >
                    {f.q}
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE }} className="shrink-0">
                      <Add size={26} color="currentColor" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`faq-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="t-lead max-w-[680px] pb-7">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-12 flex flex-col items-center gap-4 rounded-[24px] bg-canvas p-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="text-[20px] font-medium tracking-[-0.04em]">Have a different question?</p>
            <p className="t-sm mt-1">Reach the Buckzy team directly.</p>
          </div>
          <Button href="#contact" variant="dark">Ask Something</Button>
        </Reveal>
      </div>
    </section>
  );
}
