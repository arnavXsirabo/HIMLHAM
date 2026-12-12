import {
  BUSINESS_INFO,
  PHONE_CONTACTS,
  createMailtoHref,
  createTelHref,
} from "@/lib/contact";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Feedback", href: "#feedback" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 border-b border-ivory/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl font-semibold tracking-[0.22em]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 font-serif text-lg italic text-brass">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
              {BUSINESS_INFO.category} based in Gangtok, assisting travellers
              with tour planning, tour guides, hotel booking, and luxury cab
              services across Sikkim.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Phone & Email */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">
              Contact
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              {PHONE_CONTACTS.map((phone) => (
                <div key={phone.id} className="space-y-0.5">
                  <a
                    href={createTelHref(phone.tel)}
                    className="block text-ivory/90 transition-colors hover:text-brass"
                  >
                    {phone.display}
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello HIMLHAM, I would like to enquire about a Sikkim trip.",
                      phone.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[11px] uppercase tracking-[0.14em] text-ivory/55 hover:text-ivory"
                  >
                    WhatsApp
                  </a>
                </div>
              ))}
              <a
                href={createMailtoHref("Sikkim Travel Enquiry — HIMLHAM")}
                className="block break-all pt-2 text-xs text-ivory/80 underline decoration-ivory/30 underline-offset-4 hover:text-ivory"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">
              Location
            </p>
            <address className="mt-4 text-sm not-italic leading-relaxed text-ivory/75">
              {BUSINESS_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {BUSINESS_INFO.name} —{" "}
            {BUSINESS_INFO.category}. All rights reserved.
          </p>
          <p className="font-serif text-sm italic text-ivory/70">
            Gangtok · Sikkim · India
          </p>
        </div>
      </div>
    </footer>
  );
}
