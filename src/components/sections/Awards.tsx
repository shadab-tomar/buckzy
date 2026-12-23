import Image from "next/image";
import { awards } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";

export default function Awards() {
  return (
    <section id="awards" className="bg-canvas py-24 md:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeading title={awards.title} lead={awards.lead} />
        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {awards.items.map((a, i) => (
            <Reveal as="li" key={a.org} delay={i * 0.09}>
              <figure className="group mx-auto max-w-[340px] transition-transform duration-700 ease-out-expo hover:-translate-y-1.5">
                <Image
                  src={a.src}
                  alt={`${a.org}: ${a.title}`}
                  width={720}
                  height={287}
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
