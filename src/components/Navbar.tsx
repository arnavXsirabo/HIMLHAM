"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, DEFAULT_CONTACT, createTelHref } from "@/lib/contact";
import { getGeneralTripEnquiryUrl } from "@/lib/whatsapp";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { InteractiveButton, InteractiveLink } from "./Interactive";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Feedback", href: "#feedback" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobileDrawer: boolean
  ) {
    if (!href.startsWith("#")) return;

    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

    if (closeMobileDrawer) {
      event.preventDefault();
      document.body.style.overflow = "";
      setMobileOpen(false);

      window.requestAnimationFrame(() => {
        if (href === "#home") {
          window.scrollTo({ top: 0, behavior });
        } else {
          const target = document.getElementById(href.slice(1));
          target?.scrollIntoView({ behavior });
        }
        window.history.replaceState(null, "", href);
      });
      return;
    }

    if (href === "#home") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior });
      window.history.replaceState(null, "", href);
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/95 text-forest border-b border-hairline backdrop-blur-md"
            : "bg-gradient-to-b from-forest-deep/75 via-forest-deep/35 to-transparent text-ivory"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, "#home", false)}
            className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <span className="font-serif text-2xl font-semibold tracking-[0.22em] sm:text-[1.65rem]">
              {BUSINESS_INFO.name}
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.22em] transition-colors ${
                scrolled ? "text-earth" : "text-ivory/75"
              }`}
            >
              {BUSINESS_INFO.tagline}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href, false)}
                className={`text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
                  scrolled
                    ? "text-ink/80 hover:text-forest"
                    : "text-ivory/85 hover:text-ivory"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <InteractiveLink
              href="#plan-trip"
              onClick={(event) => handleNavClick(event, "#plan-trip", false)}
              className={`hidden items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:inline-flex ${
                scrolled
                  ? "border-forest bg-forest text-ivory hover:bg-forest-muted"
                  : "border-ivory/60 bg-ivory/10 text-ivory hover:bg-ivory hover:text-forest"
              }`}
            >
              <span>Plan Your Trip</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </InteractiveLink>

            <InteractiveButton
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
                scrolled
                  ? "border-hairline text-forest hover:bg-linen"
                  : "border-ivory/35 text-ivory hover:bg-ivory/10"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </InteractiveButton>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-forest-deep text-ivory lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-4 sm:px-8">
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.22em]">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-ivory/65">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>

              <InteractiveButton
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory hover:bg-ivory/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </InteractiveButton>
            </div>

            <nav
              aria-label="Mobile menu links"
              className="flex flex-1 flex-col justify-center gap-1 px-6 py-6 sm:px-10"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href, true)}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-baseline justify-between border-b border-ivory/10 py-3.5 font-serif text-3xl text-ivory transition-colors hover:text-brass"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-ivory/40">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-ivory/15 px-6 py-6 sm:px-10">
              <div className="flex flex-col gap-3 sm:flex-row">
                <InteractiveLink
                  href={getGeneralTripEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-linen"
                >
                  <span>Plan Your Trip on WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </InteractiveLink>

                <InteractiveLink
                  href={createTelHref(DEFAULT_CONTACT.tel)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-ivory/30 px-5 py-3 text-xs font-medium tracking-[0.12em] text-ivory hover:bg-ivory/10"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{DEFAULT_CONTACT.display}</span>
                </InteractiveLink>
              </div>
              <p className="text-xs leading-relaxed text-ivory/60">
                Bojoghari, Gangtok, Sikkim — 737101
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
