import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Day Round Tours Sri Lanka - Cultural Triangle & Beyond",
  description: "Comprehensive round tours of Sri Lanka: Cultural Triangle, Hill Country, Wildlife Parks & Beaches. Private 5-14 day itineraries with hotels, transport & expert guide. All-inclusive packages.",
  keywords: [
    "Sri Lanka round tours",
    "multi-day tours Sri Lanka",
    "cultural triangle tour",
    "Sri Lanka circle tour",
  ],
  alternates: {
    canonical: "https://primecarbar.com/services/round-tours",
  },
  openGraph: {
    title: "Multi-Day Round Tours of Sri Lanka | PrimeCarbar",
    description: "Comprehensive island tours covering all highlights",
    url: "https://primecarbar.com/services/round-tours",
    type: "website",
  },
};

export default function RoundToursLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
