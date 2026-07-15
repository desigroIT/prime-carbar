import { notFound } from "next/navigation";
import { Metadata } from "next";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import TourDetailsClientWrapper from "./TourDetailsClientWrapper";
import { tourPackages } from "@/config/packages";

export function generateStaticParams() {
  return tourPackages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tour = tourPackages.find((pkg) => pkg.slug === params.slug);
  if (!tour) return {};

  const tourDescription = tour.description || `Explore ${tour.title} with PrimeCarbar Travels. Custom itineraries, premium transfers, and local guidance in Sri Lanka.`;

  return {
    title: `${tour.title} - ${tour.duration.days} Days Sri Lanka Tour Package`,
    description: tourDescription,
    keywords: [
      tour.title,
      `${tour.duration.days} day Sri Lanka tour`,
      "Sri Lanka tour package",
      ...tour.highlights.slice(0, 5),
    ],
    alternates: {
      canonical: `https://primecarbar.com/tours/${tour.slug}`,
    },
    openGraph: {
      title: `${tour.title} | PrimeCarbar`,
      description: tourDescription,
      url: `https://primecarbar.com/tours/${tour.slug}`,
      type: "website",
      images: [
        {
          url: tour.images?.[0] || "/packages/package1/image1.jpg",
          width: 1200,
          height: 630,
          alt: tour.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tour.title}`,
      description: tourDescription,
      images: [tour.images?.[0] || "/packages/package1/image1.jpg"],
    },
  };
}

export default function TourDetailsPage({ params }: { params: { slug: string } }) {
  const defaultTour = tourPackages.find((pkg) => pkg.slug === params.slug);

  if (!defaultTour) {
    notFound();
  }

  const tourSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": defaultTour.title,
    "description": defaultTour.description,
    "image": defaultTour.images?.[0] || "/packages/package1/image1.jpg",
    "url": `https://primecarbar.com/tours/${defaultTour.slug}`,
    "itinerary": {
      "@type": "ItemList",
      "numberOfItems": defaultTour.duration.days,
      "itemListElement": defaultTour.highlights.map((highlight, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": highlight,
      })),
    },
    "provider": {
      "@type": "TravelAgency",
      "name": "PrimeCarbar Travels",
      "url": "https://primecarbar.com",
    },
    "touristType": defaultTour.category,
    "duration": `P${defaultTour.duration.days}D`,
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "url": `https://primecarbar.com/tours/${defaultTour.slug}`,
      "priceCurrency": defaultTour.price.currency,
      "price": defaultTour.price.from,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tourSchema) }}
      />
      <TopBar />
      <Navbar />
      <TourDetailsClientWrapper slug={params.slug} defaultTour={defaultTour} />
      <Footer />
    </>
  );
}
