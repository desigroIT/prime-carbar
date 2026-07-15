import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shore Excursions Sri Lanka - Colombo & Galle Port Tours",
  description: "Private shore excursions for cruise passengers at Colombo & Galle ports. Explore UNESCO sites, tea plantations, elephants & cultural highlights. Port pickup/drop-off guaranteed on time. Book now!",
  keywords: [
    "shore excursions Sri Lanka",
    "Colombo port tours",
    "Galle port excursions",
    "cruise ship tours Sri Lanka",
  ],
  alternates: {
    canonical: "https://primecarbar.com/services/shore-excursions",
  },
  openGraph: {
    title: "Cruise Shore Excursions Sri Lanka | PrimeCarbar",
    description: "Hassle-free shore tours for cruise passengers",
    url: "https://primecarbar.com/services/shore-excursions",
    type: "website",
  },
};

export default function ShoreExcursionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
