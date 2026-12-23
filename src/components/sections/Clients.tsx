import Image from "next/image";
import { clients } from "@/lib/content";

// Server component: pure CSS marquee, no client JS.
export default function Clients() {
  const row = [...clients, ...clients];
  return (
    <section aria-labelledby="clients-title" className="bg-white pb-4 pt-16 md:pt-20 lg:pt-24">
      <div className="container-x">
        <h2 id="clients-title" className="text-center text-[15px] font-medium tracking-[-0.02em] text-muted">
          Customer first. Trusted by banks, fintechs and money transfer operators.
        </h2>
      </div>
      <div className="mask-x group mt-8 overflow-hidden md:mt-10">
        <ul
          className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused]"
          style={{ ["--marquee-duration" as string]: "40s" }}
        >
          {row.map((c, i) => (
            <li key={i} aria-hidden={i >= clients.length} className="flex h-16 shrink-0 items-center px-8 md:px-12">
              <Image
                src={c.src}
                alt={i >= clients.length ? "" : c.name}
                width={c.w}
                height={c.h}
                sizes="200px"
                className={`${c.size} w-auto opacity-60 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
