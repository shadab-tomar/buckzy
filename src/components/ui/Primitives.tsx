import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal, WordReveal } from "./Reveal";

export function Logo({
  tone = "color",
  className = "",
  preload = false,
}: {
  tone?: "color" | "white";
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={tone === "white" ? "/images/brand/buckzy-white.png" : "/images/brand/buckzy-color.png"}
      alt="Buckzy"
      width={269}
      height={108}
      className={`h-8 w-auto ${className}`}
      preload={preload}
    />
  );
}

export function SectionHeading({
  title,
  lead,
  tone = "dark",
  className = "",
}: {
  title: string;
  lead?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`mx-auto flex max-w-[720px] flex-col items-center text-center ${className}`}>
      <WordReveal text={title} className={`t-h2 ${tone === "light" ? "text-white" : "text-ink"}`} />
      {lead && (
        <Reveal delay={0.15} y={16}>
          <p className={`t-lead mt-4 max-w-[560px] ${tone === "light" ? "!text-white/55" : ""}`}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Realistic phone shell: titanium bezel, dynamic island, status bar. */
export function PhoneFrame({
  children,
  className = "",
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`relative aspect-[9/19] rounded-[44px] bg-[#1b1b1f] p-[7px] shadow-[0_30px_60px_-20px_rgba(8,3,34,0.45),inset_0_0_0_1.5px_#3a3a40] ${className}`}
    >
      <div className={`relative h-full w-full overflow-hidden rounded-[38px] ${dark ? "bg-navy text-white" : "bg-white text-ink"}`}>
        <div className="flex h-11 items-center justify-between px-6 pt-1 text-[11px] font-semibold">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2.5 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[1.5px]">
              {[4, 6, 8, 10].map((h) => (
                <span key={h} className="w-[2.5px] rounded-sm bg-current" style={{ height: h }} />
              ))}
            </span>
            <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-current p-[1px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-current" />
            </span>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative overflow-hidden rounded-[24px] border border-line bg-white ${className}`}>{children}</div>;
}
