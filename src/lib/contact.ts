export interface PhoneContact {
  id: string;
  label: string;
  display: string;
  tel: string;
  whatsappNumber: string;
  isDefault?: boolean;
}

export const BUSINESS_INFO = {
  name: "HIMLHAM",
  category: "Sikkim Tours & Travels",
  tagline: "Write your story with us",
  email: "HIMLHAMTRAVELS777@GMAIL.COM",
  addressLines: [
    "Basnet Colony,",
    "Bye-Pass Road,",
    "Near Roshan Car Wash,",
    "Before Hotel Ginger,",
    "Bojoghari, Gangtok,",
    "Sikkim - 737101, India.",
  ],
  fullAddress:
    "Basnet Colony, Bye-Pass Road, Near Roshan Car Wash, Before Hotel Ginger, Bojoghari, Gangtok, Sikkim - 737101, India.",
  mapsQuery:
    "Basnet Colony, Bye-Pass Road, Bojoghari, Gangtok, Sikkim 737101, India",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Basnet+Colony+Bye-Pass+Road+Near+Hotel+Ginger+Bojoghari+Gangtok+Sikkim+737101+India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Bojoghari,+Gangtok,+Sikkim+737101,+India&output=embed",
} as const;

export const PHONE_CONTACTS: PhoneContact[] = [
  {
    id: "primary",
    label: "Primary Desk",
    display: "+91 89004 43770",
    tel: "+918900443770",
    whatsappNumber: "918900443770",
    isDefault: true,
  },
  {
    id: "secondary",
    label: "Travel Desk",
    display: "+91 78729 54981",
    tel: "+917872954981",
    whatsappNumber: "917872954981",
  },
];

export const DEFAULT_CONTACT =
  PHONE_CONTACTS.find((contact) => contact.isDefault) ?? PHONE_CONTACTS[0];

export function createTelHref(phone: string = DEFAULT_CONTACT.tel): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}

export function createMailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${BUSINESS_INFO.email}${query ? `?${query}` : ""}`;
}
