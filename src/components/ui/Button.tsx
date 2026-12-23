import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "iconsax-reactjs";
import Magnetic from "./Magnetic";

type Variant = "primary" | "dark" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-600",
  dark: "bg-navy text-white hover:bg-navy-800",
  outline: "border border-[#d9d9d9] text-ink hover:border-ink bg-white",
  light: "bg-white text-ink hover:bg-brand-50",
};

export function Button({
  href = "#contact",
  children,
  variant = "primary",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full px-6 text-[15px] font-medium transition-[color,background-color,border-color,scale] duration-300 ease-out-expo active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
          {children}
        </span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
          {children}
        </span>
      </span>
    </Link>
  );
}

/** Dark pill with a circular blue arrow, as used in the hero. */
export function ArrowButton({ href = "#contact", children }: { href?: string; children: ReactNode }) {
  return (
    <Magnetic>
    <Link
      href={href}
      className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-[16px] font-medium text-white transition-[background-color,scale] duration-300 ease-out-expo hover:bg-navy active:scale-[0.97]"
    >
      {children}
      <span className="grid size-11 place-items-center overflow-hidden rounded-full bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-110">
        <span className="relative block size-5 overflow-hidden">
          <ArrowRight size={20} color="#fff" className="absolute inset-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-6" />
          <ArrowRight size={20} color="#fff" className="absolute inset-0 -translate-x-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-0" aria-hidden />
        </span>
      </span>
    </Link>
    </Magnetic>
  );
}
