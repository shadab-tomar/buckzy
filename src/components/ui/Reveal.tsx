"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  blur?: boolean;
  as?: "div" | "li" | "span";
};

/** Rise + fade once on scroll. Blur is opt-in: animating filter repaints and can stutter. */
export function Reveal({ delay = 0, y = 28, blur = false, as = "div", children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = (as === "li" ? motion.li : as === "span" ? motion.span : motion.div) as typeof motion.div;
  return (
    <Comp
      initial={reduce ? false : blur ? { opacity: 0, y, filter: "blur(10px)" } : { opacity: 0, y }}
      whileInView={blur ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Splits a heading into words that rise in sequence. */
export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-top">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: reduce ? { y: 0 } : { y: "105%", opacity: 0 },
              show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE, delay: delay + i * stagger } },
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
