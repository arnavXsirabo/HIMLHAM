"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/contact";
import { SITE_IMAGES } from "@/data/images";
import { getGeneralTripEnquiryUrl } from "@/lib/whatsapp";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { InteractiveLink } from "./Interactive";

export function Hero() {
  const disableScrollMotion = useSafeReducedMotion();
  const { scrollY } = useScroll();

  const imageScale = useTransform(scrollY, [0, 750], [1, 1.09]);
  const imageY = useTransform(scrollY, [0, 750], ["0%", "8%"]);
  const veilOpacity = useTransform(scrollY, [0, 650], [0, 0.58]);
  const contentY = useTransform(scrollY, [0, 560], [0, -40]);
  const contentOpacity = useTransform(scrollY, [100, 580], [1, 0.15]);
  const scrollCueOpacity = useTransform(scrollY, [0, 140], [1, 0]);

  return (
    <section
      aria-label="HIMLHAM Introduction"
      className="sticky top-0 z-0 flex min-h-[92svh] w-full items-end overflow-hidden bg-forest-deep text-ivory lg:min-h-screen"
    >
      <motion.div
        style={disableScrollMotion ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={SITE_IMAGES.hero.src}
          alt={SITE_IMAGES.hero.alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Layered editorial scrims preserve Kanchenjunga highlights while keeping typography high-contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/45 to-forest-deep/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/30 to-transparent" />
      </motion.div>

      {/* Scroll-linked atmospheric veil as the page below rises over the hero */}
      <motion.div
        aria-hidden="true"
        style={disableScrollMotion ? { opacity: 0 } : { opacity: veilOpacity }}
        className="pointer-events-none absolute inset-0 bg-forest-deep"
      />

      <motion.div
        style={
          disableScrollMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-32 will-change-transform sm:px-8 sm:pb-16 lg:px-10 lg:pb-20"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.26em] text-ivory/80">
              <span>{BUSINESS_INFO.category}</span>
              <span aria-hidden="true" className="h-px w-6 bg-ivory/40" />
              <span className="italic font-serif text-sm normal-case tracking-[0.06em] text-ivory/90">
                {BUSINESS_INFO.tagline}.
              </span>
            </div>

            <h1 className="max-w-3xl font-serif text-[2.65rem] font-normal leading-[1.03] tracking-[-0.015em] text-ivory sm:text-6xl lg:text-[4.5rem]">
              Your Journey to the Himalayas Begins Here.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              Discover the beauty of Sikkim with thoughtfully planned journeys,
              comfortable stays and experiences worth remembering.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <InteractiveLink
                href={getGeneralTripEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-linen"
              >
                <span>Plan Your Trip</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </InteractiveLink>

              <InteractiveLink
                href="#destinations"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-ivory/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <span>Explore Sikkim</span>
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-y-0.5"
                  aria-hidden="true"
                />
              </InteractiveLink>
            </div>
          </div>

          <div className="hidden border-l border-ivory/25 pl-6 lg:col-span-4 lg:block">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/60">
              Based in Gangtok
            </p>
            <p className="mt-2 font-serif text-xl leading-snug text-ivory/95">
              Bojoghari, Bye-Pass Road
              <br />
              Sikkim — 737101, India
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ivory/70">
              Tour planning, local tour guide services, hotel booking assistance
              and luxury cab travel across Sikkim.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Subtle scroll indicator that dissolves as the curtain transition begins */}
      <motion.a
        href="#about"
        aria-label="Scroll to About HIMLHAM"
        style={disableScrollMotion ? undefined : { opacity: scrollCueOpacity }}
        className="absolute bottom-5 right-5 z-10 hidden items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-ivory/65 transition-colors hover:text-ivory sm:flex lg:bottom-8 lg:right-10"
      >
        <span>Scroll</span>
        <span className="relative h-8 w-px overflow-hidden bg-ivory/25">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="block h-1/2 w-full bg-ivory/90"
          />
        </span>
      </motion.a>
    </section>
  );
}
