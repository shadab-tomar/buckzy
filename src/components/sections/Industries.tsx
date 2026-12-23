"use client";

import Image from "next/image";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { industries } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SmearCarousel, type SmearItem } from "@/components/ui/smear-carousel";

const SLIDES: SmearItem[] = industries.items.map((it) => ({
  src: it.img,
  alt: `${it.label}: ${it.note}`,
  title: it.label,
  caption: it.note,
}));

export default function Industries() {
  const band = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      gsap.fromTo(
        "[data-band-img]",
        { scale: 1.15, xPercent: 4 },
        { scale: 1, xPercent: 0, ease: "none", scrollTrigger: { trigger: band.current, start: "top bottom", end: "bottom center", scrub: true } },
      );
    },
    { scope: band, dependencies: [reduce] },
  );

  return (
    <section id="industries" className="overflow-hidden bg-navy py-24 text-white md:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeading title={industries.title} lead={industries.lead} tone="light" />
      </div>

      <Reveal className="mt-6 md:mt-8">
        <SmearCarousel
          items={SLIDES}
          label="Industries we serve"
          smear={0.35}
          flare={0.4}
          depth={0.25}
          spacing={1.08}
          radius={22}
          autoplay={4.5}
          className="h-[600px] text-white md:h-[680px] lg:h-[760px]"
        />
      </Reveal>

      <div className="container-x mt-6 md:mt-10">
        <Reveal>
          <div ref={band} className="relative isolate min-h-[420px] overflow-hidden rounded-[24px] border border-white/10 bg-navy-800">
            <div data-band-img className="absolute inset-0 -z-10 will-change-transform">
              <Image src="/images/gen/cta.webp" alt="" fill sizes="(max-width: 1360px) 100vw, 1280px" className="object-cover object-right opacity-70" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#15102d_20%,rgba(21,16,45,0.75)_50%,rgba(21,16,45,0.1)_100%)]" />
            </div>
            <div className="flex min-h-[420px] max-w-[520px] flex-col justify-center p-6 md:p-12">
              <h3 className="text-[30px] font-medium leading-[1.2] tracking-[-0.04em] md:text-[36px]">{industries.cta.title}</h3>
              <p className="mt-4 max-w-[380px] text-[15px] leading-[1.5] text-white/60">{industries.cta.lead}</p>
              <div className="mt-8">
                <Button href="#contact">Get Started Now</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
