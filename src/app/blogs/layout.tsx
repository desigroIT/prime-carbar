import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sri Lanka Travel Blog - Tips, Guides & Stories | PrimeCarbar",
  description: "Expert Sri Lanka travel guides, destination tips, itinerary ideas & local insights. Learn about best times to visit, cultural etiquette, hidden gems & travel planning from local experts.",
  keywords: [
    "Sri Lanka travel blog",
    "Sri Lanka travel tips",
    "Sri Lanka travel guide",
    "things to do Sri Lanka",
    "Sri Lanka itinerary",
    "best time to visit Sri Lanka",
  ],
  alternates: {
    canonical: "https://primecarbar.com/blogs",
  },
  openGraph: {
    title: "Sri Lanka Travel Blog & Guides | PrimeCarbar",
    description: "Expert tips & insider knowledge for your Sri Lanka adventure",
    url: "https://primecarbar.com/blogs",
    type: "website",
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
