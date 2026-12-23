"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TickCircle } from "iconsax-reactjs";
import { footer } from "@/lib/content";
import { Logo } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { WordReveal, Reveal, EASE } from "@/components/ui/Reveal";

/** Link whose letters roll up one after another on hover. */
function LetterLink({ children, href = "#" }: { children: string; href?: string }) {
  return (
    <Link href={href} className="group relative inline-flex overflow-hidden text-[15px] text-white/60 hover:text-white" aria-label={children}>
      {children.split("").map((ch, i) => (
        <span key={i} aria-hidden className="relative inline-block">
          <span
            className="inline-block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 12}ms` }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
          <span
            className="absolute left-0 top-full inline-block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 12}ms` }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        </span>
      ))}
    </Link>
  );
}

export default function Footer() {
  const [done, setDone] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="container-x pt-20 md:pt-28">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-16 md:flex-row md:items-end md:pb-20">
          <WordReveal as="h2" text="Simplify cross-border payments and money movement" className="t-display max-w-[880px]" />
          <Reveal delay={0.2} className="flex shrink-0 gap-3">
            <Button href="mailto:customer.support@buckzy.net">Get Started Now</Button>
            <Button href="https://buckzy.net/signup/" variant="light">Developer Portal</Button>
          </Reveal>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.5fr]">
          <div>
            <Logo tone="white" className="!h-9" />
            <p className="mt-5 max-w-[260px] text-[14px] leading-[1.5] text-white/50">
              A cross-border payments network and embedded finance platform. Founded in 2018, headquartered in Canada.
            </p>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-[15px] font-medium">{col.title}</p>
              <ul className="mt-5 grid gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <LetterLink>{l}</LetterLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="text-[15px] font-medium">Subscribe to our newsletter</p>
            <p className="mt-2 text-[14px] text-white/50">News and insights on cross-border payments.</p>
            <form onSubmit={onSubmit} className="relative mt-5">
              <label htmlFor="nl-email" className="sr-only">Email address</label>
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.p
                    key="ok"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="flex h-14 items-center gap-2 text-[15px] text-white"
                    role="status"
                  >
                    <TickCircle size={20} color="#0c65ff" variant="Bold" /> Subscribed. Check your inbox.
                  </motion.p>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0, y: -8 }} className="flex h-14 items-center rounded-full bg-white/[0.07] p-1.5 pl-5 ring-1 ring-white/10 focus-within:ring-brand">
                    <input
                      id="nl-email"
                      type="email"
                      name="email"
                      spellCheck={false}
                      required
                      autoComplete="email"
                      placeholder="you@company.com…"
                      className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/35"
                    />
                    <button type="submit" className="h-full rounded-full bg-brand px-5 text-[14px] font-medium transition-colors hover:bg-brand-600">
                      Subscribe
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        <div className="grid gap-4 border-t border-white/10 py-10 text-[12px] leading-[1.6] text-white/60">
          <p>{footer.legal}</p>
          <p>{footer.custodian}</p>
          <div className="mt-4 flex flex-col justify-between gap-3 text-[13px] text-white/50 md:flex-row">
            <p>© 2026 Buckzy Payments, Inc. All rights reserved.</p>
            <div className="flex flex-wrap gap-5">
              <Link href="#" className="hover:text-white">Privacy Policy Canada</Link>
              <Link href="#" className="hover:text-white">Privacy Policy US</Link>
              <Link href="#" className="hover:text-white">Terms and Conditions</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
