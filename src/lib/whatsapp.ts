import { DEFAULT_CONTACT } from "./contact";

/**
 * Builds a wa.me URL using international format without '+' or spaces.
 * Defaults to the primary HIMLHAM enquiry number defined in src/lib/contact.ts.
 */
export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = DEFAULT_CONTACT.whatsappNumber
): string {
  const sanitizedNumber = whatsappNumber.replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`;
}

export function getGeneralTripEnquiryUrl(): string {
  return buildWhatsAppUrl(
    "Hello HIMLHAM, I would like to plan a trip to Sikkim. Could you please help me with travel arrangements?"
  );
}

export function getServiceEnquiryUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello HIMLHAM, I would like to enquire about your ${serviceTitle} service for my Sikkim journey.`
  );
}

export function getDestinationEnquiryUrl(destinationName: string): string {
  return buildWhatsAppUrl(
    `Hello HIMLHAM, I am interested in visiting ${destinationName} in Sikkim. Could you share travel guidance and availability?`
  );
}

export function getCustomEnquiryMessage(params: {
  name?: string;
  travelers?: string;
  dates?: string;
  interest?: string;
  notes?: string;
}): string {
  const lines = ["Hello HIMLHAM, I would like to enquire about a Sikkim trip."];
  if (params.name?.trim()) lines.push(`Name: ${params.name.trim()}`);
  if (params.travelers?.trim()) lines.push(`Travellers: ${params.travelers.trim()}`);
  if (params.dates?.trim()) lines.push(`Preferred Dates: ${params.dates.trim()}`);
  if (params.interest?.trim()) lines.push(`Primary Interest: ${params.interest.trim()}`);
  if (params.notes?.trim()) lines.push(`Notes: ${params.notes.trim()}`);
  return lines.join("\n");
}
