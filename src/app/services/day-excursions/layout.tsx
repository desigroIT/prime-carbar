import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Day Tours Sri Lanka - Galle, Safari, Whale Watching | PrimeCarbar",
  description: "Book exciting day trips in Sri Lanka: Galle Fort tour, Yala safari, whale watching Mirissa, Pinnawala elephant orphanage & more. Private transport with guide. Perfect for cruise passengers & beach hotel guests.",
  keywords: [
    "day tours Sri Lanka",
    "day trips Sri Lanka",
    "Galle day tour",
    "Yala safari day trip",
    "whale watching tour",
    "day excursions Sri Lanka",
  ],
  alternates: {
    canonical: "https://primecarbar.com/services/day-excursions",
  },
  openGraph: {
    title: "Day Excursions in Sri Lanka | PrimeCarbar",
    description: "Explore Sri Lanka's highlights in a day with expert guides",
    url: "https://primecarbar.com/services/day-excursions",
    type: "website",
  },
};

export default function DayExcursionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
