import CA from "country-flag-icons/react/3x2/CA";
import IN from "country-flag-icons/react/3x2/IN";
import IS from "country-flag-icons/react/3x2/IS";
import SE from "country-flag-icons/react/3x2/SE";
import LK from "country-flag-icons/react/3x2/LK";
import GB from "country-flag-icons/react/3x2/GB";

// SVG flags (emoji flags don't render on Windows). Only the countries buckzy.net names.
const FLAGS = { CA, IN, IS, SE, LK, GB } as const;
export type FlagCode = keyof typeof FLAGS;

export default function Flag({ code, className = "size-6" }: { code: FlagCode; className?: string }) {
  const F = FLAGS[code];
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-white/20 ${className}`}>
      <F aria-hidden className="-ml-[25%] block h-full w-[150%] max-w-none" />
    </span>
  );
}
