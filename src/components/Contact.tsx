"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Reveal } from "./Reveal";
import {
  BUSINESS_INFO,
  PHONE_CONTACTS,
  createMailtoHref,
  createTelHref,
} from "@/lib/contact";
import {
  buildWhatsAppUrl,
  getCustomEnquiryMessage,
  getGeneralTripEnquiryUrl,
} from "@/lib/whatsapp";
import { InteractiveLink } from "./Interactive";

const ENQUIRY_INTERESTS = [
  "Complete Sikkim Tour Planning",
  "Gangtok & East Sikkim",
  "North Sikkim / Lachung / Yumthang",
  "Pelling & West Sikkim",
  "Tour Guide Services",
  "Hotel Booking Assistance",
  "Luxury Cab Services",
];

export function Contact() {
  const [travellerName, setTravellerName] = useState("");
  const [groupSize, setGroupSize] = useState("");
  const [preferredDates, setPreferredDates] = useState("");
  const [interest, setInterest] = useState(ENQUIRY_INTERESTS[0]);
  const [notes, setNotes] = useState("");

  const composedMessage = getCustomEnquiryMessage({
    name: travellerName,
    travelers: groupSize,
    dates: preferredDates,
    interest,
    notes,
  });

  return (
    <section
      id="contact"
      className="bg-ivory-soft py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="border-b border-hairline pb-10">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
              <span>Contact & Enquiries</span>
              <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
            </div>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-forest sm:text-5xl">
              Speak Directly With Our Desk in Gangtok.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Details & Map */}
          <div className="space-y-8 lg:col-span-6">
            <Reveal>
              <div className="grid gap-6 sm:grid-cols-2">
                {PHONE_CONTACTS.map((phone) => (
                  <div
                    key={phone.id}
                    className="border border-hairline bg-ivory p-5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                      {phone.label}
                    </p>
                    <a
                      href={createTelHref(phone.tel)}
                      className="mt-2 block font-serif text-2xl text-forest transition-colors hover:text-brass"
                    >
                      {phone.display}
                    </a>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <InteractiveLink
                        href={createTelHref(phone.tel)}
                        className="inline-flex min-h-9 items-center gap-1.5 border border-hairline px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Call</span>
                      </InteractiveLink>
                      <InteractiveLink
                        href={buildWhatsAppUrl(
                          "Hello HIMLHAM, I would like to enquire about travelling in Sikkim.",
                          phone.whatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 border border-forest bg-forest px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-muted"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </InteractiveLink>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-6 border border-hairline bg-ivory p-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                    <Mail className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                    Email
                  </p>
                  <a
                    href={createMailtoHref("Sikkim Travel Enquiry — HIMLHAM")}
                    className="mt-2 inline-block break-all text-sm font-medium text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                    <MapPin
                      className="h-3.5 w-3.5 text-brass"
                      aria-hidden="true"
                    />
                    Office Address
                  </p>
                  <address className="mt-2 text-sm not-italic leading-relaxed text-earth">
                    {BUSINESS_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border border-hairline bg-ivory">
                <div className="relative aspect-[16/10] w-full bg-linen">
                  <iframe
                    title="HIMLHAM Office Location — Bojoghari, Gangtok, Sikkim"
                    src={BUSINESS_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline px-5 py-3.5">
                  <span className="text-xs text-earth">
                    Bojoghari, Bye-Pass Road, Gangtok
                  </span>
                  <InteractiveLink
                    href={BUSINESS_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:text-brass"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </InteractiveLink>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Plan Your Trip / Direct Enquiry Composer */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div
              id="plan-trip"
              className="flex h-full flex-col justify-between border border-forest/20 bg-forest p-6 text-ivory sm:p-10"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                  Plan Your Trip
                </p>
                <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-ivory sm:text-4xl">
                  Start Your Sikkim Enquiry.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  Fill in your tentative preferences below to open a pre-filled
                  WhatsApp conversation or email directly with HIMLHAM.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="trip-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="trip-name"
                      type="text"
                      value={travellerName}
                      onChange={(event) => setTravellerName(event.target.value)}
                      placeholder="Optional"
                      className="mt-2 w-full border border-ivory/25 bg-forest-deep/60 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:border-ivory focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trip-travellers"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/75"
                    >
                      Travellers
                    </label>
                    <input
                      id="trip-travellers"
                      type="text"
                      value={groupSize}
                      onChange={(event) => setGroupSize(event.target.value)}
                      placeholder="e.g. 2 adults"
                      className="mt-2 w-full border border-ivory/25 bg-forest-deep/60 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:border-ivory focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trip-dates"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/75"
                    >
                      Preferred Month / Dates
                    </label>
                    <input
                      id="trip-dates"
                      type="text"
                      value={preferredDates}
                      onChange={(event) => setPreferredDates(event.target.value)}
                      placeholder="e.g. April or Oct 12–18"
                      className="mt-2 w-full border border-ivory/25 bg-forest-deep/60 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:border-ivory focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trip-interest"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/75"
                    >
                      Primary Interest
                    </label>
                    <select
                      id="trip-interest"
                      value={interest}
                      onChange={(event) => setInterest(event.target.value)}
                      className="mt-2 w-full border border-ivory/25 bg-forest-deep px-3.5 py-2.5 text-sm text-ivory focus:border-ivory focus:outline-none"
                    >
                      {ENQUIRY_INTERESTS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="trip-notes"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/75"
                    >
                      Notes or Places of Interest
                    </label>
                    <textarea
                      id="trip-notes"
                      rows={3}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Share preferred places, stay style, or cab requirements..."
                      className="mt-2 w-full resize-y border border-ivory/25 bg-forest-deep/60 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:border-ivory focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-ivory/15 pt-6">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <InteractiveLink
                    href={buildWhatsAppUrl(composedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-linen"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </InteractiveLink>

                  <InteractiveLink
                    href={createMailtoHref(
                      "Sikkim Trip Enquiry — HIMLHAM",
                      composedMessage
                    )}
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-ivory/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ivory/10"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Desk</span>
                  </InteractiveLink>
                </div>

                <p className="text-xs text-ivory/65">
                  Or{" "}
                  <a
                    href={getGeneralTripEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ivory/40 underline-offset-4 hover:text-ivory"
                  >
                    open a quick WhatsApp message
                  </a>{" "}
                  without filling out the form.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
