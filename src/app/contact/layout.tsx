import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Book Your Sri Lanka Tour | PrimeCarbar Travels",
  description: "Contact PrimeCarbar for personalized Sri Lanka tour planning. WhatsApp: +94 71 792 2356. Get instant quotes for tours, airport transfers & custom itineraries. 24/7 support available.",
  keywords: [
    "contact Sri Lanka tour operator",
    "book Sri Lanka tour",
    "Sri Lanka travel inquiry",
    "tour booking Sri Lanka",
    "PrimeCarbar contact",
  ],
  alternates: {
    canonical: "https://primecarbar.com/contact",
  },
  openGraph: {
    title: "Contact PrimeCarbar - Sri Lanka Tour Specialists",
    description: "Get personalized tour planning assistance. Available 24/7 on WhatsApp",
    url: "https://primecarbar.com/contact",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact PrimeCarbar Travels",
    description: "Book your dream Sri Lanka vacation today",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
