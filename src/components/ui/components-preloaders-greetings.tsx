"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";

export interface Greeting {
  text: string;
  language: string;
}

// Latin-script greetings so every frame renders in Plus Jakarta Sans.
const defaultGreetings: Greeting[] = [
  { text: "Hello", language: "English" },
  { text: "Bonjour", language: "French" },
  { text: "Hola", language: "Spanish" },
  { text: "Hej", language: "Swedish" },
  { text: "Halló", language: "Icelandic" },
  { text: "Olá", language: "Portuguese" },
];

export const INTRO_KEY = "bz-intro";
/** Fired on window when the curtain starts lifting, so the hero can begin its entrance. */
export const INTRO_DONE = "bz:intro-done";

/** Seconds each greeting holds the stage; the curtain lifts after the last one. Mirrored in globals.css. */
const STEP = 0.2;

/**
 * Full-screen greeting curtain, once per browser session. The whole sequence runs on CSS keyframes,
 * so it starts on first paint instead of waiting for JavaScript; this component only unlocks scroll,
 * tells the hero when to start, and removes the curtain afterwards. A pre-paint script in the layout
 * adds `intro-seen` to <html> on repeat views (or with reduced motion), and CSS hides it then.
 */
export default function GreetingPreloader({ greetings = defaultGreetings }: { greetings?: Greeting[] }) {
  const curtain = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const el = curtain.current;
    const root = document.documentElement;
    if (!el || !root.classList.contains("intro-run")) return;

    lenis?.stop();
    const lift = el.getAnimations().find((a) => (a as CSSAnimation).animationName === "curtain-lift") as CSSAnimation | undefined;
    const finish = () => {
      root.classList.add("intro-done");
      window.dispatchEvent(new Event(INTRO_DONE));
    };
    if (!lift) {
      finish();
      setGone(true);
      return;
    }
    // The CSS clock may already be part-way through when React hydrates.
    const delay = Number(lift.effect?.getTiming().delay ?? 0);
    const now = Number(lift.currentTime ?? 0);
    const t = window.setTimeout(finish, Math.max(0, delay - now + 250));
    lift.finished
      .then(() => {
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {}
        setGone(true);
      })
      .catch(() => {});
    return () => window.clearTimeout(t);
  }, [lenis]);

  useEffect(() => {
    if (gone) lenis?.start();
  }, [gone, lenis]);

  if (gone) return null;

  return (
    <div
      id="preloader"
      ref={curtain}
      role="status"
      aria-label="Loading Buckzy"
      className="preloader fixed inset-0 z-[11000] flex items-center justify-center bg-navy"
      style={{ ["--steps" as string]: greetings.length, ["--step" as string]: `${STEP}s` }}
    >
      <div className="relative flex h-16 w-72 items-center justify-center" aria-hidden>
        {greetings.map((g, i) => (
          <p
            key={g.text}
            lang={g.language === "English" ? "en" : undefined}
            className={`greet absolute flex items-center gap-3 text-[34px] font-medium tracking-[-0.04em] text-white md:text-[44px] ${
              i === greetings.length - 1 ? "greet-last" : ""
            }`}
            style={{ ["--i" as string]: i }}
          >
            <span className="size-2.5 rounded-full bg-brand" />
            {g.text}
          </p>
        ))}
      </div>
      {/* Curved trailing edge that flattens as the curtain lifts */}
      <div aria-hidden className="preloader-curve absolute left-[-10%] top-[calc(100%-1px)] h-[14vh] w-[120%] origin-top rounded-b-[50%] bg-navy" />
    </div>
  );
}
