import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import HeroSection from "@/components/home/HeroSection";
import ValueBadges from "@/components/home/ValueBadges";
import AboutSection from "@/components/home/AboutSection";
import PopularDestinations from "@/components/home/PopularDestinations";
import MaldivesBanner from "@/components/home/MaldivesBanner";
import TourPackages from "@/components/home/TourPackages";
import VideoGallery from "@/components/home/VideoGallery";
import ImageGallery from "@/components/home/ImageGallery";
import BlogSection from "@/components/home/BlogSection";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/navigation/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <TopBar />
      <Navbar />
      <HeroSection />
      {/* <ValueBadges /> */}
      <AboutSection />
      <PopularDestinations />
      <MaldivesBanner />
      <TourPackages />
      <VideoGallery />
      <ImageGallery />
      <BlogSection />
      <Testimonials />
      <Footer />
    </main>
  );
}

