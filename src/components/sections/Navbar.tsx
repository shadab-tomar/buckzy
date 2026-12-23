"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowDown2, HamburgerMenu, CloseSquare, Login } from "iconsax-reactjs";
import { nav, signIn, type NavLink } from "@/lib/content";
import { Logo } from "@/components/ui/Primitives";
import { EASE } from "@/components/ui/Reveal";
import { useLenis } from "@/components/providers/SmoothScroll";

const SIGN_IN = "Sign in";

function Dropdown({ items, onPick, align = "center" }: { items: readonly NavLink[]; onPick: () => void; align?: "center" | "right" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.28, ease: EASE }}
      className={`absolute top-full w-[250px] pt-3 ${align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"}`}
    >
      <ul className="rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-24px_rgba(8,3,34,0.3)]">
        {items.map((sub) => (
          <li key={sub.label}>
            <Link
              href={sub.href}
              onClick={onPick}
              className="block rounded-xl px-3 py-2.5 text-[14px] text-ink/80 transition-[background-color,color,translate] duration-300 ease-out-expo hover:translate-x-1 hover:bg-canvas hover:text-ink"
            >
              {sub.label}
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > 400 && y > prev && !open && !menu);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  const light = !solid && !open;
  const linkTone = light ? "text-white/90 hover:text-white" : "text-ink/75 hover:text-ink";
  const close = () => setMenu(null);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: hidden ? "-110%" : 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid || open ? "bg-white/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav aria-label="Main" className="container-x flex h-[76px] items-center justify-between gap-4" onMouseLeave={close}>
          <Link href="/" aria-label="Buckzy home" className="relative block h-8 w-[80px] shrink-0">
            <Logo tone="white" preload className={`absolute inset-0 transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`} />
            <Logo tone="color" className={`absolute inset-0 transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`} />
          </Link>

          <ul className="hidden items-center lg:flex">
            {nav.map((item) => (
              <li key={item.label} className="relative" onMouseEnter={() => setMenu(item.items ? item.label : null)}>
                {item.items ? (
                  <button
                    type="button"
                    aria-expanded={menu === item.label}
                    onClick={() => setMenu(menu === item.label ? null : item.label)}
                    className={`flex items-center gap-1 rounded-full px-3 py-2 text-[14px] transition-colors xl:px-4 xl:text-[15px] ${linkTone}`}
                  >
                    <span className="nav-u">{item.label}</span>
                    <ArrowDown2 size={13} color="currentColor" className={`transition-transform duration-300 ${menu === item.label ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link href={item.href!} className={`block rounded-full px-3 py-2 text-[14px] transition-colors xl:px-4 xl:text-[15px] ${linkTone}`}>
                    <span className="nav-u">{item.label}</span>
                  </Link>
                )}
                <AnimatePresence>{item.items && menu === item.label && <Dropdown items={item.items} onPick={close} />}</AnimatePresence>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:block" onMouseEnter={() => setMenu(SIGN_IN)}>
              <button
                type="button"
                aria-expanded={menu === SIGN_IN}
                onClick={() => setMenu(menu === SIGN_IN ? null : SIGN_IN)}
                className="flex h-11 items-center gap-2 rounded-full bg-brand pl-4 pr-5 text-[15px] font-medium text-white transition-[background-color,scale] duration-300 ease-out-expo hover:bg-brand-600 active:scale-[0.97]"
              >
                <Login size={18} color="currentColor" />
                {SIGN_IN}
                <ArrowDown2 size={13} color="currentColor" className={`transition-transform duration-300 ${menu === SIGN_IN ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>{menu === SIGN_IN && <Dropdown items={signIn} onPick={close} align="right" />}</AnimatePresence>
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={`grid size-11 place-items-center rounded-full lg:hidden ${light ? "text-white" : "text-ink"}`}
            >
              {open ? <CloseSquare size={26} color="currentColor" /> : <HamburgerMenu size={26} color="currentColor" />}
            </button>
          </div>
        </nav>
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className={`h-[2px] origin-left bg-brand transition-opacity duration-500 ${solid && !open ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100svh - 76px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="overflow-hidden overscroll-contain bg-white lg:hidden"
          >
            <div className="container-x flex h-full flex-col overflow-y-auto pb-8 pt-2">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.06 + i * 0.04 }}
                  className="border-b border-line"
                >
                  {item.items ? (
                    <details className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between text-[22px] font-medium tracking-[-0.04em] [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ArrowDown2 size={18} color="currentColor" className="transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <ul className="mt-2 grid gap-1">
                        {item.items.map((sub) => (
                          <li key={sub.label}>
                            <Link href={sub.href} onClick={() => setOpen(false)} className="block py-1.5 text-[15px] text-muted">
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href!} onClick={() => setOpen(false)} className="block py-4 text-[22px] font-medium tracking-[-0.04em]">
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <div className="mt-auto grid gap-3 pt-8">
                {signIn.map((s, k) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    className={`grid h-12 place-items-center rounded-full text-[15px] font-medium ${
                      k === 0 ? "bg-brand text-white" : "border border-[#d9d9d9] text-ink"
                    }`}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
