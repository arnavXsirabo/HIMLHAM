import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS_INFO, PHONE_CONTACTS } from "@/lib/contact";
import { SITE_IMAGES } from "@/data/images";
import { MotionProvider } from "@/components/MotionProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_TITLE = "HIMLHAM | Sikkim Tours & Travels";
const SITE_DESCRIPTION =
  "Explore Sikkim with HIMLHAM. Discover thoughtfully planned journeys, tour guide services, hotel booking assistance and luxury cab services in Gangtok, Sikkim.";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "HIMLHAM",
    "Sikkim Tours and Travels",
    "Gangtok travel agency",
    "Sikkim tour planning",
    "Sikkim luxury cab services",
    "Sikkim tour guide",
    "Gangtok hotel booking assistance",
    "Bojoghari Gangtok Sikkim",
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_IN",
    siteName: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.category}`,
    images: [
      {
        url: SITE_IMAGES.hero.src,
        width: SITE_IMAGES.hero.width,
        height: SITE_IMAGES.hero.height,
        alt: SITE_IMAGES.hero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGES.hero.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: BUSINESS_INFO.name,
    description: SITE_DESCRIPTION,
    slogan: BUSINESS_INFO.tagline,
    email: BUSINESS_INFO.email,
    telephone: PHONE_CONTACTS.map((phone) => phone.display),
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Basnet Colony, Bye-Pass Road, Near Roshan Car Wash, Before Hotel Ginger, Bojoghari",
      addressLocality: "Gangtok",
      addressRegion: "Sikkim",
      postalCode: "737101",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Sikkim, India",
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-ivory text-ink font-sans selection:bg-forest selection:text-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
