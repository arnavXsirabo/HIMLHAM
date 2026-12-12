"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SITE_IMAGES } from "@/data/images";
import { BUSINESS_INFO } from "@/lib/contact";
import { getGeneralTripEnquiryUrl } from "@/lib/whatsapp";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { InteractiveLink } from "./Interactive";

const CORE_PILLARS = [
  "Thoughtful Tour Planning",
  "Professional Local Tour Guides",
  "Hotel Booking Assistance",
  "Luxury Cab Travel",
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const disableScrollMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.2"],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "0%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 border-t border-b border-hairline bg-ivory py-20 shadow-[0_-28px_70px_-15px_rgba(14,29,23,0.42)] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                <span>About {BUSINESS_INFO.name}</span>
                <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
              </div>

              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-forest sm:text-5xl lg:text-[3.35rem]">
                More Than Just a Journey.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-base leading-[1.8] text-earth sm:text-[17px]">
                <p>
                  Based in Bojoghari, Gangtok,{" "}
                  <strong className="font-semibold text-ink">
                    {BUSINESS_INFO.name}
                  </strong>{" "}
                  is a local Sikkim tours and travels company built around calm,
                  well-organized mountain travel. Whether you are visiting the
                  Eastern Himalayas for the first time or returning to explore
                  quieter valleys, we help turn a wish-list of places into a
                  coherent, unhurried itinerary.
                </p>
                <p>
                  From initial tour planning and hotel booking assistance to
                  knowledgeable local tour guides and comfortable luxury cab
                  services, our focus is straightforward: clear communication,
                  honest local guidance, and attentive arrangements from the
                  moment you arrive in Sikkim.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 border-t border-hairline pt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone">
                  How We Assist Travellers
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {CORE_PILLARS.map((pillar, index) => (
                    <li
                      key={pillar}
                      className="flex items-center gap-3 text-sm font-medium text-ink"
                    >
                      <span className="font-serif text-base italic text-brass">
                        0{index + 1}
                      </span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <InteractiveLink
                  href={getGeneralTripEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-forest bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-muted"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </InteractiveLink>

                <p className="font-serif text-lg italic text-earth">
                  “{BUSINESS_INFO.tagline}.”
                </p>
              </div>
            </Reveal>
          </div>

          <motion.div
            style={disableScrollMotion ? undefined : { y: frameY }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-hairline bg-linen">
                <motion.div
                  style={
                    disableScrollMotion ? undefined : { y: imageParallaxY }
                  }
                  className="relative h-[106%] w-full"
                >
                  <Image
                    src={SITE_IMAGES.about.src}
                    alt={SITE_IMAGES.about.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-hairline pt-3 text-xs text-earth">
                <span className="uppercase tracking-[0.18em] text-stone">
                  Gangtok · Sikkim
                </span>
                <span className="font-serif text-sm italic">
                  Bojoghari, Bye-Pass Road
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
