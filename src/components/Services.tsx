"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  BedDouble,
  CarFront,
  Compass,
  MapPin,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SERVICES, type ServiceIconKey } from "@/data/services";
import { SITE_IMAGES } from "@/data/images";
import { getServiceEnquiryUrl } from "@/lib/whatsapp";
import { InteractiveLink } from "./Interactive";

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  switch (icon) {
    case "compass":
      return <Compass className="h-5 w-5" aria-hidden="true" />;
    case "map-pin":
      return <MapPin className="h-5 w-5" aria-hidden="true" />;
    case "bed":
      return <BedDouble className="h-5 w-5" aria-hidden="true" />;
    case "car":
      return <CarFront className="h-5 w-5" aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="border-b border-hairline bg-ivory-soft py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky editorial summary & cab visual */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                  <span>Our Services</span>
                  <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
                </div>

                <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-forest sm:text-5xl">
                  Thoughtful Arrangements for Mountain Travel.
                </h2>

                <p className="mt-5 text-base leading-relaxed text-earth">
                  Every journey across Sikkim requires dependable coordination
                  on the ground. We keep our offerings focused on four core
                  services handled with care and local familiarity.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="mt-8">
                <div className="overflow-hidden border border-hairline bg-linen">
                  <div className="relative aspect-[3/2] w-full">
                    <Image
                      src={SITE_IMAGES.serviceCab.src}
                      alt={SITE_IMAGES.serviceCab.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-hairline bg-ivory px-4 py-3 text-xs text-earth">
                    <span className="uppercase tracking-[0.16em] text-stone">
                      Sikkim Ridge Routes
                    </span>
                    <span className="font-serif italic text-forest">
                      Comfort across every bend
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right asymmetric editorial service ledger */}
          <div className="lg:col-span-7">
            <div className="border-t border-hairline">
              {SERVICES.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 0.06}>
                  <article className="group border-b border-hairline py-8 transition-colors sm:py-10">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-hairline bg-ivory text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                          <ServiceIcon icon={service.icon} />
                        </div>

                        <div>
                          <div className="flex items-center gap-3">
                            <span className="font-serif text-lg italic text-brass">
                              {service.index}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                              {service.subtitle}
                            </span>
                          </div>

                          <h3 className="mt-1.5 font-serif text-3xl font-normal text-forest">
                            {service.title}
                          </h3>

                          <p className="mt-3 text-base leading-relaxed text-ink">
                            {service.description}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-earth">
                            {service.detail}
                          </p>

                          <div className="mt-5">
                            <InteractiveLink
                              href={getServiceEnquiryUrl(service.enquiryTopic)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-2 border-b border-forest/40 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:text-forest-muted"
                            >
                              <span>Enquire About {service.title}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </InteractiveLink>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
