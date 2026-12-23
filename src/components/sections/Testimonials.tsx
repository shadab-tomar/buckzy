"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QuoteUp } from "iconsax-reactjs";
import { testimonials } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-24 md:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeading title="What our partners are saying" lead="Customers and the people building Buckzy, in their own words." />

        <Reveal className="mt-14 md:mt-16">
          <ul className="flex flex-col gap-4 md:h-[440px] md:flex-row">
            {testimonials.map((t, i) => {
              const on = active === i;
              return (
                <li
                  key={t.name}
                  onMouseEnter={() => setActive(i)}
                  className={`relative overflow-hidden rounded-[24px] border border-line transition-[flex-grow,background-color] duration-700 ease-[var(--ease-out-expo)] md:basis-0 ${
                    on ? "bg-[linear-gradient(200deg,#ffffff_10%,#d6e5ff_100%)] md:grow-[2]" : "bg-white md:grow"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="flex h-full w-full flex-col p-6 text-left md:p-7"
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span>
                        <span className="block text-[20px] font-medium tracking-[-0.04em]">{t.name}</span>
                        <span className="t-sm block">{t.role}</span>
                      </span>
                      <span
                        className={`grid size-14 shrink-0 place-items-center rounded-full text-[17px] font-semibold transition-colors duration-700 ${
                          on ? "bg-brand text-white" : "bg-canvas text-ink/60"
                        }`}
                        aria-hidden
                      >
                        {initials(t.name)}
                      </span>
                    </span>

                    <QuoteUp
                      size={120}
                      color="currentColor"
                      variant="Bold"
                      className={`pointer-events-none absolute -bottom-4 right-4 hidden transition-colors md:block duration-700 ${on ? "text-brand/10" : "text-ink/[0.04]"}`}
                    />

                    <span className="mt-auto block pt-10 md:hidden">
                      <span className="block text-[17px] font-medium leading-[1.4] tracking-[-0.03em]">&ldquo;{t.quote}&rdquo;</span>
                    </span>
                    <AnimatePresence mode="wait">
                      {on && (
                        <motion.span
                          key={t.name}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
                          className="relative mt-auto hidden max-w-[480px] text-[20px] font-medium leading-[1.4] tracking-[-0.03em] md:block"
                        >
                          &ldquo;{t.quote}&rdquo;
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
