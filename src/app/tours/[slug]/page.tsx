import { notFound } from "next/navigation";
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

export default function TourDetailsPage({ params }: { params: { slug: string } }) {
  const defaultTour = tourPackages.find((pkg) => pkg.slug === params.slug);

  return (
    <>
      <TopBar />
      <Navbar />
      <TourDetailsClientWrapper slug={params.slug} defaultTour={defaultTour} />
      <Footer />
    </>
  );
}
