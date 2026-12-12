"use client";

import Image from "next/image";
import { ArrowUpRight, Info } from "lucide-react";
import { Reveal } from "./Reveal";
import { DESTINATIONS } from "@/data/destinations";
import { getDestinationEnquiryUrl } from "@/lib/whatsapp";
import { InteractiveLink } from "./Interactive";

export function Destinations() {
  const featured = DESTINATIONS.slice(0, 2);
  const regional = DESTINATIONS.slice(2);

  return (
    <section
      id="destinations"
      className="border-b border-hairline bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid gap-6 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                <span>Explore Sikkim</span>
                <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-forest sm:text-5xl lg:text-[3.35rem]">
                Landscapes Across the Eastern Himalayas.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-earth sm:text-base">
                The destinations below are presented as visual highlights across
                Sikkim rather than fixed tour packages. Travel to high-altitude
                valleys and passes depends on seasonal weather, road
                conditions, and applicable permit clearances.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Featured 2-up spread: Gangtok & North Sikkim */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {featured.map((dest, idx) => (
            <Reveal key={dest.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col border border-hairline bg-ivory-soft">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-linen">
                  <Image
                    src={dest.image.src}
                    alt={dest.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                      <span>{dest.region}</span>
                      <span className="text-brass">{dest.highlight}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-3xl font-normal text-forest sm:text-[2.15rem]">
                      {dest.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-earth">
                      {dest.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-hairline pt-5">
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-stone">
                      <Info
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass"
                        aria-hidden="true"
                      />
                      <span>{dest.accessNote}</span>
                    </p>

                    <InteractiveLink
                      href={getDestinationEnquiryUrl(dest.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-11 w-full items-center justify-between border border-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory sm:w-auto sm:gap-4"
                    >
                      <span>Enquire About This Destination</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </InteractiveLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Remaining 5 regional destinations in a balanced 6-column grid (3 + 2) */}
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {regional.map((dest, idx) => {
            const spanClass =
              idx < 3
                ? "lg:col-span-2"
                : "lg:col-span-3";

            return (
              <Reveal key={dest.id} delay={idx * 0.06} className={spanClass}>
                <article className="group flex h-full flex-col border border-hairline bg-ivory-soft">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-linen">
                    <Image
                      src={dest.image.src}
                      alt={dest.image.alt}
                      fill
                      sizes={
                        idx < 3
                          ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 32vw"
                          : "(max-width: 768px) 100vw, 48vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                        <span>{dest.region}</span>
                        <span className="text-brass">{dest.highlight}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-[1.75rem] font-normal text-forest">
                        {dest.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-earth sm:text-base">
                        {dest.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-hairline pt-4">
                      <p className="flex items-start gap-2 text-xs leading-relaxed text-stone">
                        <Info
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass"
                          aria-hidden="true"
                        />
                        <span>{dest.accessNote}</span>
                      </p>

                      <InteractiveLink
                        href={getDestinationEnquiryUrl(dest.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-11 w-full items-center justify-between border border-forest/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                      >
                        <span>Enquire About This Destination</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </InteractiveLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
