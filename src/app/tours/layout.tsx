import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages 2026 - Custom & Private Tours",
  description: "Explore expertly crafted Sri Lanka tour packages: 5-14 day cultural tours, wildlife safaris, beach holidays, honeymoon packages & custom private tours. All-inclusive with hotels, transport & guide. Book now!",
  keywords: [
    "Sri Lanka tour packages",
    "Sri Lanka tours 2026",
    "Sri Lanka vacation packages",
    "private tours Sri Lanka",
    "custom Sri Lanka itinerary",
    "cultural tours Sri Lanka",
    "wildlife safari Sri Lanka",
    "beach holiday Sri Lanka",
    "honeymoon package Sri Lanka",
    "7 day Sri Lanka tour",
    "10 day Sri Lanka tour",
    "luxury tours Sri Lanka",
  ],
  alternates: {
    canonical: "https://primecarbar.com/tours",
  },
  openGraph: {
    title: "Sri Lanka Tour Packages - Customizable Itineraries | PrimeCarbar",
    description: "Book all-inclusive tour packages with expert guides, premium hotels & private transfers",
    url: "https://primecarbar.com/tours",
    type: "website",
    images: [
      {
        url: "/packages/package1/image1.jpg",
        width: 1200,
        height: 630,
        alt: "Sri Lanka Tour Packages",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Tour Packages | PrimeCarbar",
    description: "Custom & private tours with local expertise",
    images: ["/packages/package1/image1.jpg"],
  },
};

export default function ToursLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
