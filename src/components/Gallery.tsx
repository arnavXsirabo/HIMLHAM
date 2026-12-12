"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { Reveal } from "./Reveal";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryAspectRatio,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { InteractiveButton, InteractiveLink } from "./Interactive";

const ASPECT_CLASSES: Record<GalleryAspectRatio, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

const INITIAL_VISIBLE_COUNT = 9;

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [showAllFrames, setShowAllFrames] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory !== "All" || showAllFrames) return filteredItems;
    return filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  }, [activeCategory, filteredItems, showAllFrames]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? (filteredItems[lightboxIndex] ?? null) : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className="border-b border-hairline bg-ivory-soft py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                <span>Visual Journal · 21 Frames</span>
                <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-forest sm:text-5xl">
                Moments Along the Mountain Roads.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-earth sm:text-base">
                A 21-frame gallery structured for HIMLHAM’s Sikkim travel
                photography. Current imagery serves as temporary visual
                placeholders while the company’s 21 original photographs are
                prepared.
              </p>
            </div>

            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label="Filter gallery by theme"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const count =
                  category === "All"
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((i) => i.category === category).length;
                const isActive = activeCategory === category;

                return (
                  <InteractiveButton
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-10 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? "border-forest bg-forest text-ivory"
                        : "border-hairline bg-ivory text-earth hover:border-forest hover:text-forest"
                    }`}
                  >
                    {category}{" "}
                    <span className="ml-1 opacity-70">({count})</span>
                  </InteractiveButton>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Responsive editorial masonry supporting varied aspect ratios */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group break-inside-avoid border border-hairline bg-ivory transition-colors hover:border-forest/40"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open photograph ${item.slotNumber}: ${item.title}`}
                className="relative block w-full overflow-hidden bg-linen text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <div
                  className={`relative w-full ${ASPECT_CLASSES[item.aspectRatio]}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-forest-deep/0 transition-colors duration-300 group-hover:bg-forest-deep/20" />
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-ivory/90 text-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <figcaption className="flex items-baseline justify-between gap-4 border-t border-hairline px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg text-forest">
                    {item.title}
                  </p>
                  <p className="truncate text-[11px] uppercase tracking-[0.16em] text-stone">
                    {item.location}
                  </p>
                </div>
                <span className="shrink-0 font-serif text-sm italic text-brass">
                  {item.slotNumber}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {activeCategory === "All" && GALLERY_ITEMS.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-10 flex justify-center">
            <InteractiveButton
              type="button"
              onClick={() => setShowAllFrames((prev) => !prev)}
              className="inline-flex min-h-12 items-center gap-3 border border-forest px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              {showAllFrames
                ? "Show Curated Preview (9)"
                : `View All ${GALLERY_ITEMS.length} Frames`}
            </InteractiveButton>
          </div>
        )}
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery lightbox: ${activeItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/95 p-4 text-ivory backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-ivory/15 bg-forest-deep"
            >
              {/* Top lightbox bar */}
              <div className="flex items-center justify-between border-b border-ivory/15 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-ivory/70">
                  <span className="font-serif text-base italic text-brass">
                    {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredItems.length).padStart(2, "0")}
                  </span>
                  <span className="hidden sm:inline">{activeItem.location}</span>
                </div>

                <InteractiveButton
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-ivory/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </InteractiveButton>
              </div>

              {/* Image stage */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/30 p-3 sm:p-6">
                <div className="relative h-[52vh] w-full sm:h-[62vh]">
                  <Image
                    src={activeItem.src}
                    alt={activeItem.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/30 bg-forest-deep/80 text-ivory transition-all duration-150 hover:scale-105 hover:bg-ivory hover:text-forest active:scale-95 sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/30 bg-forest-deep/80 text-ivory transition-all duration-150 hover:scale-105 hover:bg-ivory hover:text-forest active:scale-95 sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Caption footer */}
              <div className="flex flex-col gap-3 border-t border-ivory/15 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                  <h3 className="font-serif text-2xl text-ivory">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-ivory/70 sm:text-sm">
                    {activeItem.caption}
                  </p>
                </div>

                <InteractiveLink
                  href={buildWhatsAppUrl(
                    `Hello HIMLHAM, I would like to enquire about visiting ${activeItem.location} in Sikkim.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 border border-ivory/35 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-ivory hover:text-forest"
                >
                  <span>Enquire About Location</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </InteractiveLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
