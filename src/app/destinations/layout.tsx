import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Top Sri Lanka Tourist Destinations & Places to Visit",
  description: "Discover 16+ must-visit destinations in Sri Lanka: Sigiriya Rock Fortress, Kandy Temple of Tooth, Galle Dutch Fort, Ella Nine Arches, Yala Safari, pristine beaches & cultural heritage sites. Plan your perfect Sri Lanka itinerary.",
  keywords: [
    "Sri Lanka destinations",
    "places to visit in Sri Lanka",
    "Sigiriya",
    "Kandy",
    "Galle Fort",
    "Ella",
    "Yala National Park",
    "Nuwara Eliya",
    "Anuradhapura",
    "Polonnaruwa",
    "Mirissa whale watching",
    "Arugam Bay surfing",
    "best places Sri Lanka",
    "Sri Lanka tourist attractions",
    "cultural triangle Sri Lanka",
  ],
  alternates: {
    canonical: "https://primecarbar.com/destinations",
  },
  openGraph: {
    title: "Explore Top Destinations in Sri Lanka | PrimeCarbar",
    description: "From ancient cities to pristine beaches - discover the best places to visit in Sri Lanka with expert guidance",
    url: "https://primecarbar.com/destinations",
    type: "website",
    images: [
      {
        url: "/popular-destination/Sigiriya/image1.jpg",
        width: 1200,
        height: 630,
        alt: "Sigiriya Rock Fortress - Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top Sri Lanka Destinations | PrimeCarbar",
    description: "Explore UNESCO World Heritage sites, wildlife safaris, tea country & beaches",
    images: ["/popular-destination/Sigiriya/image1.jpg"],
  },
};

export default function DestinationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
