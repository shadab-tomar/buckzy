import type { CSSProperties } from "react";
/**
 * Lightweight "rotating" globe: a dot-matrix texture scrolls horizontally
 * inside a shaded sphere. Pure CSS, GPU friendly, no canvas.
 */
export default function Globe({ className = "", speed = 40 }: { className?: string; speed?: number }) {
  return (
    <div className={`aspect-square ${className}`}>
     <div className="relative h-full w-full">
      <div className="absolute -inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(12,101,255,0.55)_0%,rgba(12,101,255,0)_65%)] blur-2xl" />
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#5b95ff_0%,#0c65ff_35%,#0638a8_70%,#04195a_100%)]">
        <div
          className="absolute inset-y-0 left-0 w-[200%] animate-marquee opacity-90"
          style={
            {
              "--marquee-duration": `${speed}s`,
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.85) 1.3px, transparent 1.6px)",
              backgroundSize: "14px 14px",
              maskImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200'><g fill='black'><path d='M40 40c30-18 70-14 92 4 10 8 4 26-12 30-20 6-14 30-34 34-22 4-40-10-46-30-4-14-12-30 0-38z'/><path d='M120 110c18-4 34 8 36 26 2 22-14 46-30 54-12 6-20-8-18-22 2-16-10-26-4-40 2-8 8-16 16-18z'/><path d='M190 36c22-10 52-8 66 6 8 8 0 20-14 22-12 2-10 16-22 20-16 6-34 0-38-16-2-12-4-26 8-32z'/><path d='M206 92c18-6 40 0 46 16 6 18-6 42-22 52-14 8-26-2-28-18-2-14-10-24-6-36 2-6 4-12 10-14z'/><path d='M262 40c34-14 82-10 104 10 12 12 2 30-18 32-18 2-26 18-46 18-24 0-44-14-48-34-2-12-4-20 8-26z'/><path d='M320 128c16-4 34 4 36 18 2 14-14 24-30 22-14-2-22-12-18-26 2-8 6-12 12-14z'/></g></svg>\")",
              maskSize: "50% 100%",
              maskRepeat: "repeat-x",
              WebkitMaskImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200'><g fill='black'><path d='M40 40c30-18 70-14 92 4 10 8 4 26-12 30-20 6-14 30-34 34-22 4-40-10-46-30-4-14-12-30 0-38z'/><path d='M120 110c18-4 34 8 36 26 2 22-14 46-30 54-12 6-20-8-18-22 2-16-10-26-4-40 2-8 8-16 16-18z'/><path d='M190 36c22-10 52-8 66 6 8 8 0 20-14 22-12 2-10 16-22 20-16 6-34 0-38-16-2-12-4-26 8-32z'/><path d='M206 92c18-6 40 0 46 16 6 18-6 42-22 52-14 8-26-2-28-18-2-14-10-24-6-36 2-6 4-12 10-14z'/><path d='M262 40c34-14 82-10 104 10 12 12 2 30-18 32-18 2-26 18-46 18-24 0-44-14-48-34-2-12-4-20 8-26z'/><path d='M320 128c16-4 34 4 36 18 2 14-14 24-30 22-14-2-22-12-18-26 2-8 6-12 12-14z'/></g></svg>\")",
              WebkitMaskSize: "50% 100%",
              WebkitMaskRepeat: "repeat-x",
            } as CSSProperties
          }
        />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_70%_75%,rgba(4,25,90,0.75)_0%,rgba(4,25,90,0)_60%)]" />
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(255,255,255,0.25),inset_-20px_-30px_60px_rgba(2,10,40,0.6)]" />
      </div>
     </div>
    </div>
  );
}
