import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Airport Transfer Sri Lanka - Colombo BIA Pickup & Drop | PrimeCarbar",
  description: "Book reliable airport transfers from Colombo BIA Airport. Private cars, luxury vans & English-speaking drivers. 24/7 service to all Sri Lanka destinations. Fixed rates, no hidden charges.",
  keywords: [
    "Sri Lanka airport transfer",
    "Colombo airport pickup",
    "BIA airport transfer",
    "private airport transfer Sri Lanka",
    "Colombo airport to hotel",
  ],
  alternates: {
    canonical: "https://primecarbar.com/services/airport-transfers",
  },
  openGraph: {
    title: "Airport Transfer Services Sri Lanka | PrimeCarbar",
    description: "24/7 reliable transfers from Colombo BIA Airport",
    url: "https://primecarbar.com/services/airport-transfers",
    type: "website",
  },
};

export default function AirportTransfersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
