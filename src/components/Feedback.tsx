"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Info, Mail, Star, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { submitCustomerFeedback, type FeedbackResult } from "@/lib/feedback";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { createMailtoHref } from "@/lib/contact";
import { InteractiveButton, InteractiveLink } from "./Interactive";

export function Feedback() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<FeedbackResult | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const displayedRating = hoverRating ?? rating;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    setResult(null);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setValidationError("Please enter your name before submitting.");
      return;
    }

    if (rating < 1 || rating > 5) {
      setValidationError("Please select a star rating from 1 to 5.");
      return;
    }

    if (!trimmedMessage) {
      setValidationError("Please share a few words about your travel experience.");
      return;
    }

    setSubmitting(true);
    const response = await submitCustomerFeedback({
      name: trimmedName,
      rating,
      message: trimmedMessage,
    });
    setSubmitting(false);
    setResult(response);

    if (response.status === "submitted") {
      setName("");
      setRating(5);
      setMessage("");
    }
  }

  const directFeedbackMessage = `Customer Feedback for HIMLHAM\nName: ${
    name.trim() || "Guest"
  }\nRating: ${rating} / 5 stars\nExperience: ${message.trim()}`;

  return (
    <section
      id="feedback"
      className="border-b border-hairline bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                <span>Customer Feedback</span>
                <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
              </div>

              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-forest sm:text-5xl">
                Share Your Sikkim Experience.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-earth">
                Travel stories grow through honest conversations. If you have
                travelled with HIMLHAM, we welcome your thoughts on our tour
                planning, local guidance, stays, or cab arrangements.
              </p>

              <div className="mt-8 border-l-2 border-brass/60 pl-5 text-sm leading-relaxed text-stone">
                We only publish authentic reflections shared by real
                travellers. Once our feedback storage service is connected,
                verified guest notes will appear here.
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-hairline bg-ivory-soft p-6 sm:p-10"
            >
              <div className="grid gap-6">
                <div>
                  <label
                    htmlFor="feedback-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                  >
                    Your Name
                  </label>
                  <input
                    id="feedback-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2.5 w-full border border-hairline bg-ivory px-4 py-3 text-sm text-ink placeholder:text-stone/70 focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <span
                    id="rating-label"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                  >
                    Your Rating ({rating} of 5)
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="rating-label"
                    className="mt-2.5 flex items-center gap-2"
                    onMouseLeave={() => setHoverRating(null)}
                  >
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= displayedRating;
                      return (
                        <InteractiveButton
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                            active
                              ? "border-brass bg-brass/10 text-brass"
                              : "border-hairline bg-ivory text-stone hover:border-brass/60"
                          }`}
                        >
                          <Star
                            className={`h-5 w-5 transition-transform duration-150 ${active ? "fill-current scale-105" : ""}`}
                            aria-hidden="true"
                          />
                        </InteractiveButton>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="feedback-message"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                  >
                    Your Travel Experience
                  </label>
                  <textarea
                    id="feedback-message"
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell us about your journey, route, or service experience with HIMLHAM..."
                    className="mt-2.5 w-full resize-y border border-hairline bg-ivory px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-stone/70 focus:border-forest focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p
                    role="alert"
                    className="border border-red-800/30 bg-red-950/5 px-4 py-3 text-sm text-red-900"
                  >
                    {validationError}
                  </p>
                )}

                {result && (
                  <div
                    role="status"
                    className={`border px-4 py-4 text-sm leading-relaxed ${
                      result.status === "submitted"
                        ? "border-forest/40 bg-forest/5 text-forest"
                        : "border-brass/50 bg-linen/60 text-ink"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {result.status === "submitted" ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                      ) : (
                        <Info
                          className="mt-0.5 h-5 w-5 shrink-0 text-brass"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-3">
                        <p>{result.message}</p>
                        {result.status !== "submitted" && (
                          <div className="flex flex-wrap gap-3">
                            <InteractiveLink
                              href={buildWhatsAppUrl(directFeedbackMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-2 border border-forest bg-forest px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-muted"
                            >
                              <span>Send Feedback via WhatsApp</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </InteractiveLink>
                            <InteractiveLink
                              href={createMailtoHref(
                                "Customer Feedback — HIMLHAM",
                                directFeedbackMessage
                              )}
                              className="inline-flex min-h-10 items-center gap-2 border border-forest/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Send via Email</span>
                            </InteractiveLink>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <InteractiveButton
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-12 items-center justify-center bg-forest px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-muted disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit Feedback"}
                  </InteractiveButton>
                  <p className="text-xs text-stone">
                    Submissions require a configured backend endpoint before
                    storage.
                  </p>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
