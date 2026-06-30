"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass, MessageSquare,
  Send, Award, Shield, Check, Clock, ChevronDown, X, Anchor,
  UserCheck, Sliders, ArrowRight, Loader2, Mail, ChevronLeft, ChevronRight
} from "lucide-react";
import Image from "next/image";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import ScrollTimePicker from "@/components/common/ScrollTimePicker";
import { useLanguage } from "@/contexts/LanguageContext";
import { saveInquiry } from "@/utils/saveInquiry";

// ─── TYPES & INTERFACES ──────────────────────────────────────────────────

interface ExcursionCard {
  id: string;
  title: string;
  image: string;
  images: string[];
  highlights: string;
  duration: string;
  localized?: {
    [key: string]: {
      title?: string;
      highlights?: string;
      duration?: string;
    }
  }
}

// ─── DATA ────────────────────────────────────────────────────────────────

const excursionPackages: ExcursionCard[] = [
  {
    id: "yala-safari",
    title: "Yala Safari",
    image: "/packages/ShoreExcursions/Yala-Safari/safari_in_yala_national_park_featured_fc46b48645.jpg",
    images: [
      "/packages/ShoreExcursions/Yala-Safari/safari_in_yala_national_park_featured_fc46b48645.jpg",
      "/packages/ShoreExcursions/Yala-Safari/Birds-Yala-National-Park-Safari.jpg",
      "/packages/ShoreExcursions/Yala-Safari/Yala-Deer.jpg",
      "/packages/ShoreExcursions/Yala-Safari/caption.jpg",
      "/packages/ShoreExcursions/Yala-Safari/images (1).jpeg",
      "/packages/ShoreExcursions/Yala-Safari/images (2).jpeg",
      "/packages/ShoreExcursions/Yala-Safari/images.jpeg",
      "/packages/ShoreExcursions/Yala-Safari/lesser-whistling-duck.jpg",
      "/packages/ShoreExcursions/Yala-Safari/lesserflamingo.jpg",
      "/packages/ShoreExcursions/Yala-Safari/safari-parque-yala-589x392.avif"
    ],
    highlights: "Explore Yala National Park & Spot Leopards",
    duration: "Full Day",
    localized: {
      DE: { title: "Yala Safari", highlights: "Erkunden Sie den Yala Nationalpark & beobachten Sie Leoparden", duration: "Ganztägig" },
      FR: { title: "Safari à Yala", highlights: "Explorez le parc national de Yala et repérez des léopards", duration: "Journée complète" },
      IT: { title: "Safari a Yala", highlights: "Esplora il Parco Nazionale di Yala e avvista i leopardi", duration: "Giornata intera" }
    }
  },
  {
    id: "udawalawa-safari",
    title: "Udawalawa Safari",
    image: "/packages/ShoreExcursions/Udawalawa-Safari/udawalawe-national-park.jpg",
    images: [
      "/packages/ShoreExcursions/Udawalawa-Safari/udawalawe-national-park.jpg",
      "/packages/ShoreExcursions/Udawalawa-Safari/47.jpg",
      "/packages/ShoreExcursions/Udawalawa-Safari/a665c5ed-2380-48c7-ad37-13c5757ce2e6.avif",
      "/packages/ShoreExcursions/Udawalawa-Safari/images (1).jpeg",
      "/packages/ShoreExcursions/Udawalawa-Safari/images.jpeg",
      "/packages/ShoreExcursions/Udawalawa-Safari/safari-parque-udawalawe-589x392.avif"
    ],
    highlights: "Explore Udawalawa Elephant Sanctuary",
    duration: "Full Day",
    localized: {
      DE: { title: "Udawalawa Safari", highlights: "Erkunden Sie das Elefantenwaisenhaus Udawalawa", duration: "Ganztägig" },
      FR: { title: "Safari à Udawalawa", highlights: "Explorez le sanctuaire d'éléphants d'Udawalawa", duration: "Journée complète" },
      IT: { title: "Safari a Udawalawa", highlights: "Esplora il santuario degli elefanti di Udawalawa", duration: "Giornata intera" }
    }
  },
  {
    id: "ridiyagama-safari",
    title: "Ridiyagama Safari",
    image: "/packages/ShoreExcursions/Ridiyagama-Safari/Ridiyagama-Safari-Park.jpg",
    images: [
      "/packages/ShoreExcursions/Ridiyagama-Safari/Ridiyagama-Safari-Park.jpg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/1772137610627-394182958.png",
      "/packages/ShoreExcursions/Ridiyagama-Safari/6e.jpg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/Ridiyagama-Safari-Park-800x840-1.jpg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/caption.jpg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/images (1).jpeg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/images.jpeg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/ridiyagama-04.webp"
    ],
    highlights: "Explore Ridiyagama Open Safari Park",
    duration: "Full Day",
    localized: {
      DE: { title: "Ridiyagama Safari", highlights: "Erkunden Sie den offenen Safaripark Ridiyagama", duration: "Ganztägig" },
      FR: { title: "Safari à Ridiyagama", highlights: "Explorez le parc safari ouvert de Ridiyagama", duration: "Journée complète" },
      IT: { title: "Safari a Ridiyagama", highlights: "Esplora il parco safari aperto di Ridiyagama", duration: "Giornata intera" }
    }
  },
  {
    id: "mulgirigala-temple",
    title: "Mulgirigala Temple",
    image: "/packages/ShoreExcursions/Mulgirigala-Temple/mulgirigala-rock-temple.jpg",
    images: [
      "/packages/ShoreExcursions/Mulgirigala-Temple/mulgirigala-rock-temple.jpg",
      "/packages/ShoreExcursions/Mulgirigala-Temple/MK1.jpg",
      "/packages/ShoreExcursions/Mulgirigala-Temple/MULKIRIGALA-ROCK-TEMPLE-1.jpg",
      "/packages/ShoreExcursions/Mulgirigala-Temple/mulkirigala-IMG_6730.webp",
      "/packages/ShoreExcursions/Mulgirigala-Temple/thumbnail-large.jpg"
    ],
    highlights: "Ancient Rock Temple & Scenic Views",
    duration: "Half Day",
    localized: {
      DE: { title: "Mulgirigala Tempel", highlights: "Alter Höhlentempel & malerische Aussichten", duration: "Halbtägig" },
      FR: { title: "Temple de Mulgirigala", highlights: "Temple rocheux ancien et vues pittoresques", duration: "Demi-journée" },
      IT: { title: "Tempio di Mulgirigala", highlights: "Antico tempio sulla roccia e viste panoramiche", duration: "Mezza giornata" }
    }
  },
  {
    id: "hambantota-bird",
    title: "Hambantota Bird Centre",
    image: "/packages/ShoreExcursions/Hambantota-Bird-Centre/Bird-Park-Hambantota-01-e1714210197425.jpg",
    images: [
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/Bird-Park-Hambantota-01-e1714210197425.jpg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/Bird-Park-Hambantota-02-e1714210269156.jpg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/birds-park-04.webp",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/birds-park-12.webp",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/images (1).jpeg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/images (2).jpeg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/images (3).jpeg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/images (4).jpeg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/images (5).jpeg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/images.jpeg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/nd4Z2I9VqfaNZNZtCRnki2kJydT4AxpQZqOStLCc.jpg"
    ],
    highlights: "Hambantota City & Bird Research Lagoon",
    duration: "Half Day",
    localized: {
      DE: { title: "Vogelzentrum Hambantota", highlights: "Hambantota Stadt & Vogelforschungs-Lagune", duration: "Halbtägig" },
      FR: { title: "Centre ornithologique d'Hambantota", highlights: "Ville d'Hambantota et lagune de recherche sur les oiseaux", duration: "Demi-journée" },
      IT: { title: "Centro ornitologico di Hambantota", highlights: "Città di Hambantota e laguna di ricerca sugli uccelli", duration: "Mezza giornata" }
    }
  },
  {
    id: "galle-fort",
    title: "Galle Fort",
    image: "/packages/ShoreExcursions/Galle-Fort/Galle-Clock-Tower-02-819x1024.webp",
    images: [
      "/packages/ShoreExcursions/Galle-Fort/Galle-Clock-Tower-02-819x1024.webp",
      "/packages/ShoreExcursions/Galle-Fort/515879655.jpg",
      "/packages/ShoreExcursions/Galle-Fort/577041478.jpg",
      "/packages/ShoreExcursions/Galle-Fort/d2c54ee1-3c98-445d-b3c5-55eae274c55e-gallefort-galle-Srilanka-SS.jpeg-scaled.jpg",
      "/packages/ShoreExcursions/Galle-Fort/galle-fort-night-walk-2.jpg",
      "/packages/ShoreExcursions/Galle-Fort/images.jpeg"
    ],
    highlights: "Explore Galle Fort, Colonial Streets & Shopping",
    duration: "Full Day",
    localized: {
      DE: { title: "Fort Galle", highlights: "Erkunden Sie das Fort Galle, Kolonialstraßen & Shopping", duration: "Ganztägig" },
      FR: { title: "Fort de Galle", highlights: "Explorez le Fort de Galle, les rues coloniales et le shopping", duration: "Journée complète" },
      IT: { title: "Forte di Galle", highlights: "Esplora il forte di Galle, strade coloniali e shopping", duration: "Giornata intera" }
    }
  },
  {
    id: "tea-estate",
    title: "Tea Estate & Tasting",
    image: "/packages/ShoreExcursions/Tea-Estate-Tasting/Tea-Country-Sri-Lanka-AdobeStock_139544302-2400x1400-f50_50.jpg",
    images: [
      "/packages/ShoreExcursions/Tea-Estate-Tasting/Tea-Country-Sri-Lanka-AdobeStock_139544302-2400x1400-f50_50.jpg",
      "/packages/ShoreExcursions/Tea-Estate-Tasting/Kandy-Tea-Plantations.jpg",
      "/packages/ShoreExcursions/Tea-Estate-Tasting/images (1).jpeg",
      "/packages/ShoreExcursions/Tea-Estate-Tasting/images.jpeg",
      "/packages/ShoreExcursions/Tea-Estate-Tasting/rothschild-dscf5045-1200_orig.jpg"
    ],
    highlights: "Tea Plantation Walk, Factory Tour & Tasting",
    duration: "Half Day",
    localized: {
      DE: { title: "Teestat & Verkostung", highlights: "Teestat-Spaziergang, Fabrikführung & Verkostung", duration: "Halbtägig" },
      FR: { title: "Domaine de thé et dégustation", highlights: "Promenade dans la plantation, visite d'usine et dégustation", duration: "Demi-journée" },
      IT: { title: "Piantagione e degustazione di tè", highlights: "Passeggiata nella piantagione, tour della fabbrica e degustazione", duration: "Mezza giornata" }
    }
  },
  {
    id: "colombo-city",
    title: "Colombo City Tour",
    image: "/packages/ShoreExcursions/Colombo-City-Tour/lotus-tower-colombo-sri-lanka-11.jpg.webp",
    images: [
      "/packages/ShoreExcursions/Colombo-City-Tour/lotus-tower-colombo-sri-lanka-11.jpg.webp",
      "/packages/ShoreExcursions/Colombo-City-Tour/55.jpg",
      "/packages/ShoreExcursions/Colombo-City-Tour/60.jpg",
      "/packages/ShoreExcursions/Colombo-City-Tour/ColomboCityHalfDayTour-Klook.jpg",
      "/packages/ShoreExcursions/Colombo-City-Tour/ColomboCityTourHalf-dayPrivateAllInclusiveTour-Klook.jpg",
      "/packages/ShoreExcursions/Colombo-City-Tour/The-Jami-Ul-Alfar-Mosque-in-Colombo-Sri-Lanka-seen-on-a-full-city-tour.jpg"
    ],
    highlights: "Colombo Highlights, Colonial Elegance & Bazaar",
    duration: "Full Day",
    localized: {
      DE: { title: "Colombo Stadtrundfahrt", highlights: "Höhepunkte von Colombo, koloniale Eleganz & Basar", duration: "Ganztägig" },
      FR: { title: "Tour de la ville de Colombo", highlights: "Points forts de Colombo, élégance coloniale et bazar", duration: "Journée complète" },
      IT: { title: "Tour della città di Colombo", highlights: "Punti salienti di Colombo, eleganza coloniale e bazar", duration: "Giornata intera" }
    }
  },
  {
    id: "pinnawala-tea",
    title: "Pinnawala & Tea Experience",
    image: "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/pinnawala-elephant-orphanage-and-tea-plantation-visit-hero.jpg",
    images: [
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/pinnawala-elephant-orphanage-and-tea-plantation-visit-hero.jpg",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/472707196.jpg",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/AdobeStock_317753997.avif",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/day-tour-240815-htdT2X.jpg",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/images (1).jpeg",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/images.jpeg",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/ogb982qfnhjowvk8cqbs.jpg"
    ],
    highlights: "Elephant Orphanage & Tea Tasting Session",
    duration: "Full Day",
    localized: {
      DE: { title: "Pinnawala & Tee-Erlebnis", highlights: "Elefantenwaisenhaus & Teeverkostung", duration: "Ganztägig" },
      FR: { title: "Pinnawala et expérience du thé", highlights: "Orphelinat d'éléphants et séance de dégustation de thé", duration: "Journée complète" },
      IT: { title: "Pinnawala ed esperienza del tè", highlights: "Orfanotrofio degli elefanti e sessione di degustazione di tè", duration: "Giornata intera" }
    }
  },
  {
    id: "kandy-temple",
    title: "Kandy & Tooth Temple",
    image: "/packages/ShoreExcursions/Kandy-Tooth-Temple/temple-of-the-sacred-tooth-relic-kandy.jpg",
    images: [
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/temple-of-the-sacred-tooth-relic-kandy.jpg",
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/7078-desktop-banner.jpg",
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/LK60000B03-07-E.webp",
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/gallery_Temple_Of_The_Tooth_Relic.jpg",
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/kandy-lake-and-the-temple.jpg",
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/kandy-temple-tooth-1200.webp"
    ],
    highlights: "Sacred Temple of the Tooth & Cultural Capital",
    duration: "Full Day",
    localized: {
      DE: { title: "Kandy & Zahntempel", highlights: "Heiliger Zahntempel & Kulturhauptstadt", duration: "Ganztägig" },
      FR: { title: "Kandy et temple de la Dent", highlights: "Temple sacré de la Dent et capitale culturelle", duration: "Journée complète" },
      IT: { title: "Kandy e tempio del Dente", highlights: "Sacro Tempio del Dente e capitale culturale", duration: "Giornata intera" }
    }
  },
  {
    id: "sigiriya-dambulla",
    title: "Sigiriya & Dambulla",
    image: "/packages/ShoreExcursions/sigiriya/Seated+Buddhas+at+Dambulla+Cave+Temple.webp",
    images: [
      "/packages/ShoreExcursions/sigiriya/Seated+Buddhas+at+Dambulla+Cave+Temple.webp",
      "/packages/ShoreExcursions/sigiriya/d4.jpg",
      "/packages/ShoreExcursions/sigiriya/golden-cave-temple-in.jpg",
      "/packages/ShoreExcursions/sigiriya/images (1).jpeg",
      "/packages/ShoreExcursions/sigiriya/images.jpeg",
      "/packages/ShoreExcursions/sigiriya/sag6.jpg"
    ],
    highlights: "Sigiriya Lion Rock & Golden Cave Temple",
    duration: "Full Day",
    localized: {
      DE: { title: "Sigiriya & Dambulla", highlights: "Sigiriya Löwenfelsen & Goldener Höhlentempel", duration: "Ganztägig" },
      FR: { title: "Sigiriya et Dambulla", highlights: "Rocher du Lion de Sigiriya et temple d'or de Dambulla", duration: "Journée complète" },
      IT: { title: "Sigiriya e Dambulla", highlights: "Fortezza di Sigiriya e Tempio d'oro di Dambulla", duration: "Giornata intera" }
    }
  },
  {
    id: "ella-hills",
    title: "Ella Misty Hills",
    image: "/packages/ShoreExcursions/Ella-Misty-Hills/nine-arch-bridge-demodara-sri-lanka-945x630.webp",
    images: [
      "/packages/ShoreExcursions/Ella-Misty-Hills/nine-arch-bridge-demodara-sri-lanka-945x630.webp",
      "/packages/ShoreExcursions/Ella-Misty-Hills/LK94008788-01-E.webp",
      "/packages/ShoreExcursions/Ella-Misty-Hills/experiance-header-mob-4.jpg",
      "/packages/ShoreExcursions/Ella-Misty-Hills/images (1).jpeg",
      "/packages/ShoreExcursions/Ella-Misty-Hills/images (2).jpeg",
      "/packages/ShoreExcursions/Ella-Misty-Hills/images.jpeg",
      "/packages/ShoreExcursions/Ella-Misty-Hills/mini-adams-peak-2-5.jpg",
      "/packages/ShoreExcursions/Ella-Misty-Hills/rawana-waterfall-in-ella.jpg"
    ],
    highlights: "Nine Arch Bridge, Little Adams Peak & Waterfalls",
    duration: "Full Day",
    localized: {
      DE: { title: "Nebelige Hügel von Ella", highlights: "Neun-Bogen-Brücke, Little Adams Peak & Wasserfälle", duration: "Ganztägig" },
      FR: { title: "Collines brumeuses d'Ella", highlights: "Pont aux neuf arches, Little Adams Peak et cascades", duration: "Journée complète" },
      IT: { title: "Colline nebbiose di Ella", highlights: "Ponte a nove archi, Little Adams Peak e cascate", duration: "Giornata intera" }
    }
  }
];


// ─── CAROUSEL & LIGHTBOX COMPONENTS ───────────────────────────────────────

function PackageImageCarousel({
  images,
  title,
  onImageClick
}: {
  images: string[];
  title: string;
  onImageClick: (index: number) => void;
}) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  React.useEffect(() => {
    if (isHovered || !images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, images?.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div
      className="relative w-full h-full overflow-hidden group select-none cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onImageClick(currentIndex)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={images[currentIndex]}
            alt={`${title} - image ${currentIndex + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={currentIndex === 0}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-[#062414] via-transparent to-transparent opacity-80" />

      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#061c11]/80 hover:bg-[#c5a059] border border-[#c5a059]/40 hover:border-[#c5a059] flex items-center justify-center text-white hover:text-[#061c11] opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#061c11]/80 hover:bg-[#c5a059] border border-[#c5a059]/40 hover:border-[#c5a059] flex items-center justify-center text-white hover:text-[#061c11] opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10 bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(index);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${index === currentIndex
                ? "bg-[#c5a059] w-3"
                : "bg-white/40 hover:bg-white/70"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ImageLightbox({
  images,
  initialIndex,
  title,
  onClose
}: {
  images: string[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);

  React.useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] w-screen h-screen bg-black/90 backdrop-blur-md select-none overflow-hidden flex flex-col items-center justify-center py-12 px-4"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-30 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-[#c5a059] border border-white/10 hover:border-[#c5a059] text-white hover:text-[#061c11] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
          aria-label="Close preview"
        >
          <X className="w-6 h-6" />
        </button>

        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-[#c5a059] border border-white/10 hover:border-[#c5a059] flex items-center justify-center text-white hover:text-[#061c11] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        )}

        <div className="relative w-full max-w-4xl h-[55vh] md:h-[70vh] rounded-2xl overflow-hidden border border-[#c5a059]/40 bg-[#061c11] shadow-2xl z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={images[currentIndex]}
                alt={`${title} - Preview ${currentIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none z-10" />

          <div className="absolute bottom-4 left-0 right-0 text-center z-20 px-6">
            <p className="font-cinzel text-base md:text-xl font-bold text-[#c5a059] tracking-wider mb-1 drop-shadow-md">
              {title}
            </p>
            <p className="font-marcellus text-[10px] md:text-xs text-white/70 tracking-widest uppercase drop-shadow-md">
              Image {currentIndex + 1} of {images.length}
            </p>
          </div>
        </div>

        {images.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-[#c5a059] border border-white/10 hover:border-[#c5a059] flex items-center justify-center text-white hover:text-[#061c11] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default function ShoreExcursionsPage() {

  const { t, language } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedExcursion, setSelectedExcursion] = useState<ExcursionCard | null>(null);
  const [emailStatus, setEmailStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const [lightboxData, setLightboxData] = useState<{
    isOpen: boolean;
    images: string[];
    initialIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    initialIndex: 0,
    title: ""
  });

  const handleImageClick = (images: string[], index: number, title: string) => {
    setLightboxData({
      isOpen: true,
      images,
      initialIndex: index,
      title
    });
  };
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    pickup: "",
    destination: "",
    vehicleType: "Car / Sedan",
    passengers: "1 Pax",
    luggage: "1 Bag",
    requests: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getLocalizedValue = (item: any, field: string, lang: string) => {
    if (lang !== "EN" && item.localized?.[lang]?.[field]) {
      return item.localized[lang][field];
    }
    return item[field];
  };

  const openModal = (excursion: ExcursionCard) => {
    const localizedTitle = getLocalizedValue(excursion, "title", language);
    setSelectedExcursion(excursion);
    setFormData(prev => ({
      ...prev,
      destination: localizedTitle,
      requests: `Hi! I would like to inquire about booking the "${localizedTitle}" Shore Excursion.`
    }));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedExcursion(null);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setEmailStatus("submitting");
    try {
      const res = await fetch("https://formsubmit.co/ajax/primecarbar@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Date: formData.date,
          Time: formData.time,
          Pickup_Location: formData.pickup,
          Destination: formData.destination,
          Vehicle_Type: formData.vehicleType,
          Passengers: formData.passengers,
          Luggage: formData.luggage,
          Special_Requests: formData.requests || "No special requests",
          _subject: `New Shore Excursion Quote Request from ${formData.destination}`,
          _template: "table"
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send quote request via email");
      }

      setEmailStatus("success");

      // Save to Firebase Firestore
      await saveInquiry("shore-excursions", {
        Date: formData.date,
        Time: formData.time,
        Pickup_Location: formData.pickup,
        Destination: formData.destination,
        Vehicle_Type: formData.vehicleType,
        Passengers: formData.passengers,
        Luggage: formData.luggage,
        Special_Requests: formData.requests || "No special requests",
      });
      // Reset form & close modal after 3 seconds on success
      setTimeout(() => {
        setFormData({
          date: "",
          time: "",
          pickup: "",
          destination: "",
          vehicleType: "Car / Sedan",
          passengers: "1 Pax",
          luggage: "1 Bag",
          requests: ""
        });
        setEmailStatus("idle");
        closeModal();
      }, 3000);
    } catch (err) {
      console.error("Email submission error:", err);
      setEmailStatus("error");
      alert("Failed to send your quote request via email. Please check your network or try again.");
      setEmailStatus("idle");
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const pageLabels = {
    tag: {
      EN: "SRI LANKA SHORE EXCURSIONS",
      DE: "SRI LANKA LANDAUSFLÜGE",
      FR: "EXCURSIONS PAR CORRESPONDANCE SRI LANKA",
      IT: "ESCURSIONI A TERRA SRI LANKA"
    },
    collection: {
      EN: "Elite Collection",
      DE: "Elite-Kollektion",
      FR: "Collection Élite",
      IT: "Collezione Elite"
    },
    subtitle: {
      EN: "CURATED DAY TOURS FOR CRUISE PASSENGERS",
      DE: "KURATIERTE TAGESTOUREN FÜR KREUZFAHRT-PASSAGIERE",
      FR: "TOURS D'UN JOUR SÉLECTIONNÉS POUR PASSAGERS DE CROISIÈRE",
      IT: "TOUR GIORNALIERI SELEZIONATI PER PASSEGGERI DI CROCIERE"
    },
    heroDesc: {
      EN: "Our tours are specially curated to perfectly match your ship's port schedule for a seamless, stress-free experience.",
      DE: "Unsere Touren sind speziell darauf abgestimmt, perfekt zu den Liegezeiten Ihres Schiffes zu passen, für ein nahtloses Erlebnis.",
      FR: "Nos visites sont spécialement conçues pour correspondre aux horaires de votre navire pour une expérience sereine.",
      IT: "I nostri tour sono pensati appositamente per adattarsi agli orari della nave per un'esperienza senza stress."
    },
    exploreBtn: {
      EN: "EXPLORE EXCURSIONS GRID",
      DE: "AUSFLÜGE ERKUNDEN",
      FR: "EXPLORER LES EXCURSIONS",
      IT: "ESPLORA LE ESCURSIONI"
    },
    formTag: {
      EN: "PRE-ARRANGE TRANSFER",
      DE: "TRANSFER VORAB ARRANGERIEN",
      FR: "PRÉ-ORGANISER LE TRANSFERT",
      IT: "PRE-ORGANIZZA IL TRASFERIMENTO"
    },
    formTitle: {
      EN: "Request Shore Excursion Quote",
      DE: "Angebot anfordern",
      FR: "Demander un devis d'excursion",
      IT: "Richiedi preventivo escursione"
    },
    dateLabel: {
      EN: "Date",
      DE: "Datum",
      FR: "Date",
      IT: "Data"
    },
    timeLabel: {
      EN: "Time",
      DE: "Uhrzeit",
      FR: "Heure",
      IT: "Ora"
    },
    pickupLabel: {
      EN: "Pickup Location",
      DE: "Abholort",
      FR: "Lieu de prise en charge",
      IT: "Luogo di ritiro"
    },
    destLabel: {
      EN: "Destination",
      DE: "Reiseziel",
      FR: "Destination",
      IT: "Destinazione"
    },
    vehicleLabel: {
      EN: "Vehicle",
      DE: "Fahrzeug",
      FR: "Véhicule",
      IT: "Veicolo"
    },
    paxLabel: {
      EN: "Pax",
      DE: "Personen",
      FR: "Passagers",
      IT: "Passeggeri"
    },
    bagsLabel: {
      EN: "Bags",
      DE: "Gepäck",
      FR: "Bagages",
      IT: "Bagagli"
    },
    requestsLabel: {
      EN: "Special Requests",
      DE: "Besondere Wünsche",
      FR: "Demandes particulières",
      IT: "Richieste speciali"
    },
    formSubmit: {
      EN: "Request Custom Quotation",
      DE: "Individuelles Angebot anfordern",
      FR: "Demander un devis personnalisé",
      IT: "Richiedi preventivo personalizzato"
    },
    gridTitle: {
      EN: "Shore Excursions Grid",
      DE: "Übersicht der Landausflüge",
      FR: "Grille des excursions",
      IT: "Elenco delle escursioni a terra"
    },
    credentialsTag: {
      EN: "OUR CREDENTIALS",
      DE: "UNSERE QUALIFIKATIONEN",
      FR: "NOS RÉFÉRENCES",
      IT: "LE NOSTRE CREDENZIALI"
    },
    credentialsTitle: {
      EN: "Why Choose Us",
      DE: "Warum uns wählen",
      FR: "Pourquoi nous choisir",
      IT: "Perché scegliere noi"
    },
    why1Title: {
      EN: "Professionally Certified Chauffeur",
      DE: "Zertifizierter Chauffeur",
      FR: "Chauffeur professionnel certifié",
      IT: "Autista professionista certificato"
    },
    why1Desc: {
      EN: "SLTDA licensed guides with extensive navigation & safety expertise.",
      DE: "Von der SLTDA lizenzierte Reiseleiter mit umfassender Navigations- und Sicherheitskompetenz.",
      FR: "Guides agréés par la SLTDA possédant une grande expertise de la navigation et de la sécurité.",
      IT: "Guide autorizzate SLTDA con vasta esperienza di navigazione e sicurezza."
    },
    why2Title: {
      EN: "Luxury Options",
      DE: "Luxus-Optionen",
      FR: "Options de luxe",
      IT: "Opzioni di lusso"
    },
    why2Desc: {
      EN: "Spacious high-end SUVs, luxury vans, and premium tourist coaches.",
      DE: "Geräumige Oberklasse-SUVs, Luxus-Vans und Premium-Reisebusse.",
      FR: "VUS haut de gamme spacieux, fourgonnettes de luxe et autocars de tourisme de qualité supérieure.",
      IT: "Spaziosi SUV di fascia alta, van di lusso e pullman turistici premium."
    },
    why3Title: {
      EN: "Historic City Gateway",
      DE: "Historisches Tor",
      FR: "Porte de la ville historique",
      IT: "Porta della città storica"
    },
    why3Desc: {
      EN: "Unlock deep cultural knowledge, historical significance, and local secrets.",
      DE: "Erhalten Sie tiefes kulturelles Wissen, historische Bedeutung und lokale Geheimnisse.",
      FR: "Accédez à une connaissance culturelle approfondie et aux secrets locaux.",
      IT: "Accedi a una profonda conoscenza culturale, significato storico e segreti locali."
    },
    why4Title: {
      EN: "Multi Currency Shield",
      DE: "Mehrwährungsschutz",
      FR: "Protection multi-devises",
      IT: "Scudo multi-valuta"
    },
    why4Desc: {
      EN: "Secure international transaction options accepting USD, GBP, and EUR.",
      DE: "Sichere internationale Transaktionsmöglichkeiten mit USD, GBP und EUR.",
      FR: "Options de transactions internationales sécurisées acceptant USD, GBP et EUR.",
      IT: "Opzioni di transazione internazionale sicure che accettano USD, GBP ed EUR."
    },
    assurancesTag: {
      EN: "Elite Assurances",
      DE: "Elite-Zusicherungen",
      FR: "Garanties d'élite",
      IT: "Garanzie d'elite"
    },
    assurancesTitle: {
      EN: "Elite Assurances & Key Promises",
      DE: "Elite-Zusicherungen & Kernversprechen",
      FR: "Assurances d'élite et promesses clés",
      IT: "Assicurazioni d'elite e promesse chiave"
    },
    promise1Title: {
      EN: "Punctual Schedules",
      DE: "Pünktliche Zeitpläne",
      FR: "Horaires ponctuels",
      IT: "Orari puntuali"
    },
    promise1Desc: {
      EN: "Coordinated times with fast arrival & excursion schedules.",
      DE: "Koordinierte Zeiten mit schneller Ankunft und Ausflugsplanung.",
      FR: "Horaires coordonnés pour une arrivée et des excursions rapides.",
      IT: "Orari coordinati con arrivo rapido e programmi di escursione."
    },
    promise2Title: {
      EN: "Safety First",
      DE: "Sicherheit zuerst",
      FR: "La sécurité d'abord",
      IT: "La sicurezza prima di tutto"
    },
    promise2Desc: {
      EN: "Safety-first assurance and comfortable luxury vehicles.",
      DE: "Sicherheitsgarantie und komfortable Luxusfahrzeuge.",
      FR: "Assurance de sécurité et véhicules de luxe confortables.",
      IT: "Garanzia di sicurezza e confortevoli veicoli di lusso."
    },
    promise3Title: {
      EN: "Deep Historical Insights",
      DE: "Tiefe historische Einblicke",
      FR: "Aperçus historiques approfondis",
      IT: "Approfondimenti storici"
    },
    promise3Desc: {
      EN: "Qualified guides providing rich historical & cultural backgrounds.",
      DE: "Qualifizierte Reiseleiter mit reichem historischem & kulturellem Hintergrund.",
      FR: "Guides qualifiés offrant un riche contexte historique et culturel.",
      IT: "Guide qualificate che offrono un ricco background storico e culturale."
    },
    promise4Title: {
      EN: "On-Time Port Return",
      DE: "Rechtzeitige Rückkehr zum Hafen",
      FR: "Retour au port à l'heure",
      IT: "Ritorno al porto in tempo"
    },
    promise4Desc: {
      EN: "Smooth dropoff back to the ship harbor with time to spare.",
      DE: "Reibungslose Rückgabe am Schiffshafen mit genügend Zeitpuffer.",
      FR: "Dépose fluide au port avec du temps libre avant le départ.",
      IT: "Ritorno agevole al porto della nave con tempo a disposizione."
    },
    fleetTag: {
      EN: "CONCIERGE SERVICES",
      DE: "CONCIERGE-SERVICES",
      FR: "SERVICES DE CONCIERGERIE",
      IT: "SERVIZI DI CONCIERGE"
    },
    fleetTitle: {
      EN: "Our Luxury Fleet",
      DE: "Unsere Luxusflotte",
      FR: "Notre flotte de luxe",
      IT: "La nostra flotta di lusso"
    },
    inquireNow: {
      EN: "Inquire Now",
      DE: "Jetzt anfragen",
      FR: "Demander maintenant",
      IT: "Richiedi ora"
    },
    sedan: {
      EN: "Luxury Sedan / Car",
      DE: "Luxus-Limousine / Auto",
      FR: "Berline de luxe / Voiture",
      IT: "Berlina di lusso / Auto"
    },
    sedanDesc: {
      EN: "Toyota Premio / Axio or equivalent. Ideal for couples.",
      DE: "Toyota Premio / Axio oder gleichwertig. Ideal für Paare.",
      FR: "Toyota Premio / Axio ou équivalent. Idéal pour les couples.",
      IT: "Toyota Premio / Axio o equivalente. Ideale per coppie."
    },
    suv: {
      EN: "Premium Luxury SUV",
      DE: "Premium Luxus-SUV",
      FR: "VUS de luxe haut de gamme",
      IT: "SUV di lusso premium"
    },
    suvDesc: {
      EN: "Toyota Prado / Montero or equivalent. Extra comfort.",
      DE: "Toyota Prado / Montero oder gleichwertig. Zusätzlicher Komfort.",
      FR: "Toyota Prado / Montero ou équivalent. Plus de confort.",
      IT: "Toyota Prado / Montero o equivalente. Massimo comfort."
    },
    van: {
      EN: "Executive Passenger Van",
      DE: "Executive Personen-Van",
      FR: "Fourgonnette passagers executive",
      IT: "Van passeggeri executive"
    },
    vanDesc: {
      EN: "Toyota HiAce Super Grandia / KDH. Great for families.",
      DE: "Toyota HiAce Super Grandia / KDH. Ideal für Familien.",
      FR: "Toyota HiAce Super Grandia / KDH. Idéal pour les familles.",
      IT: "Toyota HiAce Super Grandia / KDH. Ottimo per le famiglie."
    },
    coach: {
      EN: "VIP Coaster Coach",
      DE: "VIP Coaster Reisebus",
      FR: "Autocar VIP Coaster",
      IT: "Autobus VIP Coaster"
    },
    coachDesc: {
      EN: "Toyota Coaster or equivalent. For larger cruise groups.",
      DE: "Toyota Coaster oder gleichwertig. Für größere Gruppen.",
      FR: "Toyota Coaster ou équivalent. Pour les grands groupes.",
      IT: "Toyota Coaster o equivalente. Per gruppi numerosi."
    },
    placeholderRequests: {
      EN: "Provide child seat details, ship docking schedules, etc...",
      DE: "Geben Sie Details zu Kindersitzen, Schiffsanlegeplänen usw. an...",
      FR: "Indiquez les détails du siège enfant, les horaires de bateau...",
      IT: "Fornisci dettagli sui seggiolini per bambini, orari di attracco..."
    }
  };

  const getLabel = (field: keyof typeof pageLabels) => {
    return pageLabels[field][language] || pageLabels[field].EN;
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Marcellus&display=swap');
        
        .font-cinzel {
          font-family: 'Cinzel', serif;
        }
        .font-marcellus {
          font-family: 'Marcellus', serif;
        }

        /* Redesign Background */
        .bg-luxury-cream {
          background-color: #0a2f1c !important;
          background-image: radial-gradient(rgba(197, 160, 89, 0.03) 1px, transparent 0) !important;
          background-size: 20px 20px !important;
        }

        /* Override globals.css forced styles using !important */
        .bg-luxury-cream h2,
        .bg-luxury-cream h3 {
          color: #ffffff !important;
        }

        .bg-luxury-cream span,
        .bg-luxury-cream p {
          color: #c5a059 !important;
        }

        /* Side panels matching the dark green theme */
        .cream-carved-side-panel {
          background-color: rgba(15, 81, 50, 0.3) !important;
          border-left: 1px solid rgba(197, 160, 89, 0.3) !important;
          border-right: 1px solid rgba(197, 160, 89, 0.3) !important;
          box-shadow: inset 0 0 20px rgba(197, 160, 89, 0.08) !important;
        }

        .cream-carved-side-panel span {
          color: #c5a059 !important;
        }

        /* 12 Grid Cards Redesign (Vertical large aspect-video cards) */
        .luxury-vertical-card {
          background: linear-gradient(180deg, #0b3c22 0%, #062414 100%) !important;
          border: 1.5px solid rgba(197, 160, 89, 0.3) !important;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5) !important;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
          border-radius: 1rem !important;
          overflow: hidden !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
        }

        .luxury-vertical-card:hover {
          transform: translateY(-8px) scale(1.02) !important;
          border-color: #c5a059 !important;
          box-shadow: 0 20px 40px rgba(197, 160, 89, 0.4), 0 0 30px rgba(197, 160, 89, 0.2) !important;
        }

        .luxury-vertical-card-container {
          background-color: #042618 !important; /* Dark container at the bottom */
          border-top: 1px solid #c5a059 !important;
        }

        .luxury-vertical-card-container h3 {
          color: #c5a059 !important;
          font-family: 'Cinzel', serif !important;
        }

        .luxury-vertical-card-container p {
          color: #fcfbf7 !important;
          font-family: 'Marcellus', serif !important;
        }

        /* Why Choose Us Circular Badges */
        .circular-badge-outer {
          border: 4px double #c5a059 !important;
          padding: 6px !important;
          border-radius: 9999px !important;
          transition: all 0.3s ease-in-out !important;
        }

        .circular-badge-outer:hover {
          transform: scale(1.05) !important;
          box-shadow: 0 0 25px rgba(197, 160, 89, 0.3) !important;
        }

        .circular-badge-inner {
          background-color: #042618 !important;
          border: 1px solid rgba(197, 160, 89, 0.4) !important;
          border-radius: 9999px !important;
        }

        .circular-badge-inner span {
          color: #c5a059 !important;
        }

        .bg-luxury-cream .why-card-text {
          color: #555555 !important;
        }

        /* Split Booking & Key Promises */
        .bg-luxury-emerald-split {
          background: linear-gradient(185deg, #042618 0%, #02170f 100%) !important;
          border-top: 2px solid #c5a059 !important;
        }

        .promises-list li {
          color: #ffffff !important;
        }

        /* Input overrides for booking form */
        .form-input-luxury {
          background-color: #02140c !important;
          color: #ffffff !important;
          border: 1px solid rgba(197, 160, 89, 0.45) !important;
          font-family: 'Marcellus', serif !important;
        }

        .form-input-luxury:focus {
          border-color: #c5a059 !important;
          box-shadow: 0 0 12px rgba(197, 160, 89, 0.35) !important;
          background-color: #042014 !important;
        }

        /* Booking form wrapper */
        .booking-form-luxury {
          background: linear-gradient(180deg, #042618 0%, #02140c 100%) !important;
          border: 3px double #c5a059 !important;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5) !important;
        }

        .booking-form-luxury label {
          color: #c5a059 !important;
        }

        /* filigree corners in hero */
        .hero-filigree-left {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%23c5a059' stroke-width='0.5' opacity='0.25'%3E%3Cpath d='M0,0 C30,10 60,30 70,60 C75,70 60,80 50,70 C40,60 55,40 70,50 C80,60 70,80 90,100 M0,20 C15,30 25,45 20,60 C15,70 5,65 10,50 C15,40 30,50 35,65'/%3E%3C/svg%3E");
          background-size: contain;
          background-repeat: no-repeat;
        }

        .hero-filigree-right {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%23c5a059' stroke-width='0.5' opacity='0.25'%3E%3Cpath d='M100,0 C70,10 40,30 30,60 C25,70 40,80 50,70 C60,60 45,40 30,50 C20,60 30,80 10,100 M100,20 C85,30 75,45 80,60 C85,70 95,65 90,50 C85,40 70,50 65,65'/%3E%3C/svg%3E");
          background-size: contain;
          background-repeat: no-repeat;
        }
      `}</style>

      <TopBar />
      <Navbar />

      {/* ─── HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16" style={{ backgroundColor: "#042618" }}>
        {/* Real Background Image */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/shore-excursions-hero.jpg"
            alt="Shore Excursions"
            fill
            priority
            className="object-cover object-center"
            style={{ opacity: 0.85, filter: "brightness(1.0) contrast(1.05)" }}
            placeholder="blur"
            blurDataURL={`data:image/svg+xml;base64,${typeof window === 'undefined' ? Buffer.from('<svg width="1920" height="1080" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="g"><stop stop-color="#333" offset="20%" /><stop stop-color="#222" offset="50%" /><stop stop-color="#333" offset="70%" /></linearGradient></defs><rect width="1920" height="1080" fill="#333" /><rect id="r" width="1920" height="1080" fill="url(#g)" /><animate xlink:href="#r" attributeName="x" from="-1920" to="1920" dur="1s" repeatCount="indefinite"  /></svg>').toString('base64') : window.btoa('<svg width="1920" height="1080" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="g"><stop stop-color="#333" offset="20%" /><stop stop-color="#222" offset="50%" /><stop stop-color="#333" offset="70%" /></linearGradient></defs><rect width="1920" height="1080" fill="#333" /><rect id="r" width="1920" height="1080" fill="url(#g)" /><animate xlink:href="#r" attributeName="x" from="-1920" to="1920" dur="1s" repeatCount="indefinite"  /></svg>')}`}
          />
        </div>

        {/* Dark Green Gradient Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, rgba(4, 38, 24, 0.1) 0%, rgba(4, 38, 24, 0.4) 100%)"
          }}
        />

        {/* Filigree Corner Backdrops */}
        <div className="absolute top-0 left-0 w-80 h-80 hero-filigree-left pointer-events-none z-10" />
        <div className="absolute top-0 right-0 w-80 h-80 hero-filigree-right pointer-events-none z-10" />

        {/* Hero Split Grid Container */}
        <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

          {/* Left Column (Hero Content Showcase) */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start space-y-6">

            {/* Cruise Ship Icon */}
            <div className="text-[#c5a059] flex flex-col items-center lg:items-start">
              <svg className="w-14 h-8 text-[#c5a059]/80" viewBox="0 0 100 40" fill="currentColor">
                <path d="M10,30 L80,30 C84,30 87,27 88,24 L95,15 L20,15 L15,30 Z" />
                <path d="M25,15 L25,8 L50,8 L50,15 Z" />
                <path d="M30,8 L30,3 L40,3 L40,8 Z" />
              </svg>
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <span className="font-marcellus text-xs text-[#c5a059] tracking-[0.4em] font-semibold uppercase block">
                {getLabel("collection")}
              </span>
              <h1 className="font-cinzel text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-wider leading-tight text-shadow-lg">
                {getLabel("tag")}
              </h1>
              <span className="font-marcellus text-xs md:text-sm text-[#c5a059] tracking-[0.2em] uppercase block font-bold pt-1">
                {getLabel("subtitle")}
              </span>
            </div>

            <p className="text-xs md:text-sm text-white/75 max-w-2xl font-marcellus leading-relaxed">
              {getLabel("heroDesc")}
            </p>

            {/* Whale Tail SVG Art */}
            <div className="relative w-48 h-24 flex items-center justify-center pt-2">
              <svg className="w-36 h-24 text-[#c5a059] drop-shadow-2xl" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10,95 C50,105 70,85 100,95 C130,105 150,85 190,95" stroke="#c5a059" strokeWidth="2" strokeLinecap="round" />
                <path d="M30,105 C60,112 90,100 120,108 C150,115 170,100 185,105" stroke="#c5a059" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                <path d="M100,90 C95,60 70,35 45,30 C30,28 25,35 30,40 C45,52 68,58 90,75 C95,50 90,20 100,10 C110,20 105,50 110,75 C132,58 155,52 170,40 C175,35 170,28 155,30 C130,35 105,60 100,90 Z"
                  fill="url(#whaleGrad)" stroke="#c5a059" strokeWidth="1.5" />
                <defs>
                  <linearGradient id="whaleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#042618" />
                    <stop offset="60%" stopColor="#0b3a24" />
                    <stop offset="100%" stopColor="#174e34" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Action button */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("excursions-grid-container")}
              className="px-8 py-3.5 rounded-full border border-[#c5a059] font-cinzel text-xs font-bold tracking-[0.2em] text-[#042618] bg-[#c5a059] hover:bg-[#ebdcb9] hover:text-[#042618] transition-all duration-300 shadow-xl"
            >
              {getLabel("exploreBtn")}
            </motion.button>

          </div>

          {/* Right Column (Booking Form Showcase) */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto">
            <div className="rounded-2xl p-6 booking-form-luxury relative overflow-hidden">
              <div className="absolute inset-0 bg-[#ebdcb9]/[0.01] pointer-events-none" />

              <div className="mb-4 text-center border-b border-[#c5a059]/20 pb-3">
                <span className="font-marcellus text-[10px] text-[#c5a059] tracking-[0.3em] font-semibold uppercase block mb-1">{getLabel("formTag")}</span>
                <h3 className="font-cinzel text-base font-bold text-white tracking-wider">{getLabel("formTitle")}</h3>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-3 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("dateLabel")}</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 rounded-lg text-xs form-input-luxury"
                    />
                  </div>
                  <ScrollTimePicker
                    value={formData.time}
                    onChange={(time) => setFormData((prev) => ({ ...prev, time }))}
                    label={getLabel("timeLabel")}
                    required
                    labelColor="#c5a059"
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("pickupLabel")}</label>
                    <input
                      type="text"
                      name="pickup"
                      required
                      value={formData.pickup}
                      onChange={handleInputChange}
                      placeholder="e.g. Colombo Harbor"
                      className="w-full px-3 py-2 rounded-lg text-xs form-input-luxury placeholder-white/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("destLabel")}</label>
                    <input
                      type="text"
                      name="destination"
                      required
                      value={formData.destination}
                      onChange={handleInputChange}
                      placeholder="e.g. Galle Fort"
                      className="w-full px-3 py-2 rounded-lg text-xs form-input-luxury placeholder-white/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("vehicleLabel")}</label>
                    <select
                      name="vehicleType"
                      value={formData.vehicleType}
                      onChange={handleInputChange}
                      className="w-full px-1 py-2 rounded-lg text-[10px] form-input-luxury"
                    >
                      <option value="Sedan / Saloon">Car / Sedan</option>
                      <option value="Luxury SUV">SUV</option>
                      <option value="6-Seater Van">Van (6s)</option>
                      <option value="12-Seater Van">Van (12s)</option>
                      <option value="Mini Coach">Mini Coach</option>
                      <option value="Large Coach">Tour Bus</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("paxLabel")}</label>
                    <select
                      name="passengers"
                      value={formData.passengers}
                      onChange={handleInputChange}
                      className="w-full px-1 py-2 rounded-lg text-[10px] form-input-luxury"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                        <option key={n} value={`${n} Pax`}>{n} Pax</option>
                      ))}
                      <option value="10+">10+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("bagsLabel")}</label>
                    <select
                      name="luggage"
                      value={formData.luggage}
                      onChange={handleInputChange}
                      className="w-full px-1 py-2 rounded-lg text-[10px] form-input-luxury"
                    >
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={`${n} Bag${n !== 1 ? 's' : ''}`}>{n} Bag{n !== 1 ? "s" : ""}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider mb-1 font-marcellus text-[#c5a059]">{getLabel("requestsLabel")}</label>
                  <textarea
                    name="requests"
                    rows={2}
                    value={formData.requests}
                    onChange={handleInputChange}
                    placeholder={getLabel("placeholderRequests")}
                    className="w-full px-3 py-1.5 rounded-lg text-xs form-input-luxury placeholder-white/20 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 mt-1 rounded-lg font-bold text-xs tracking-wider uppercase font-marcellus text-[#042618] bg-[#c5a059] hover:bg-[#ebdcb9] transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{getLabel("formSubmit")}</span>
                </motion.button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* ─── MAIN CONTENT AREA WITH DECORATIVE SIDE FRAMES ───────────────── */}
      <section id="excursions-grid-container" className="relative bg-[#0a2f1c] py-24 min-h-screen overflow-hidden">

        {/* Responsive Side Borders (Left and Right Frame panels - visible on large desktops) */}
        <div className="absolute inset-y-0 left-0 w-28 pointer-events-none hidden xl:block z-10">
          <div className="sticky top-24 h-[80vh] w-full flex flex-col justify-between items-center py-12 px-4 cream-carved-side-panel">

            <div className="text-[#c5a059] flex flex-col items-center">
              <svg className="w-12 h-12 text-[#c5a059]/70" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20,60 C25,55 35,50 45,52 C55,54 65,48 70,40 C75,35 80,45 85,55 C82,58 75,55 70,60 C65,65 60,70 58,80 L52,80 C50,75 52,65 48,60 C45,58 35,62 30,65 Z" />
                <path d="M30,65 L28,80 L22,80 L25,65" />
                <circle cx="72" cy="48" r="1.5" fill="currentColor" />
              </svg>
              <span className="text-[7.5px] tracking-widest uppercase mt-2 font-marcellus font-bold text-[#c5a059]/75">Elephant</span>
            </div>

            <div className="text-[#c5a059] my-8 flex flex-col items-center text-center">
              <svg className="w-12 h-16 text-[#c5a059]/70" viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M50,20 L50,10 M47,12 L50,10 L53,12" />
                <path d="M50,20 C45,25 45,35 50,40 C55,45 58,55 55,70 C52,80 40,100 45,120 C50,110 55,95 62,80 C68,70 65,55 58,45 Z" />
                <path d="M45,120 C30,130 20,110 35,90 M48,122 C40,140 30,145 50,135 M55,120 C70,130 80,110 65,90" />
              </svg>
              <span className="text-[7.5px] tracking-widest uppercase mt-2 font-marcellus font-bold text-[#c5a059]/75">Peacock</span>
            </div>

            <div className="text-[#c5a059] flex flex-col items-center">
              <svg className="w-12 h-12 text-[#c5a059]/75" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M50,90 C50,70 45,50 35,30 M50,90 C50,75 55,60 65,40" />
                <path d="M35,30 C30,35 20,32 15,25 C25,28 32,32 35,30 Z" />
                <path d="M65,40 C70,35 80,38 85,45 C75,42 68,38 65,40 Z" />
                <path d="M35,30 C40,20 50,15 65,40 C55,25 45,22 35,30 Z" />
              </svg>
              <span className="text-[7.5px] tracking-widest uppercase mt-2 font-marcellus font-bold text-[#c5a059]/75">Gateway</span>
            </div>

          </div>
        </div>

        <div className="absolute inset-y-0 right-0 w-28 pointer-events-none hidden xl:block z-10">
          <div className="sticky top-24 h-[80vh] w-full flex flex-col justify-between items-center py-12 px-4 cream-carved-side-panel">

            <div className="text-[#c5a059] flex flex-col items-center">
              <svg className="w-12 h-12 text-[#c5a059]/70 transform scale-x-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20,60 C25,55 35,50 45,52 C55,54 65,48 70,40 C75,35 80,45 85,55 C82,58 75,55 70,60 C65,65 60,70 58,80 L52,80 C50,75 52,65 48,60 C45,58 35,62 30,65 Z" />
                <path d="M30,65 L28,80 L22,80 L25,65" />
                <circle cx="72" cy="48" r="1.5" fill="currentColor" />
              </svg>
              <span className="text-[7.5px] tracking-widest uppercase mt-2 font-marcellus font-bold text-[#c5a059]/75">Safari</span>
            </div>

            <div className="text-[#c5a059] my-8 flex flex-col items-center text-center">
              <svg className="w-12 h-16 text-[#c5a059]/70 transform scale-x-[-1]" viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M50,20 L50,10 M47,12 L50,10 L53,12" />
                <path d="M50,20 C45,25 45,35 50,40 C55,45 58,55 55,70 C52,80 40,100 45,120 C50,110 55,95 62,80 C68,70 65,55 58,45 Z" />
                <path d="M45,120 C30,130 20,110 35,90 M48,122 C40,140 30,145 50,135 M55,120 C70,130 80,110 65,90" />
              </svg>
              <span className="text-[7.5px] tracking-widest uppercase mt-2 font-marcellus font-bold text-[#c5a059]/75">Fauna</span>
            </div>

            <div className="text-[#c5a059] flex flex-col items-center">
              <svg className="w-12 h-12 text-[#c5a059]/75 transform scale-x-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M50,90 C50,70 45,50 35,30 M50,90 C50,75 55,60 65,40" />
                <path d="M35,30 C30,35 20,32 15,25 C25,28 32,32 35,30 Z" />
                <path d="M65,40 C70,35 80,38 85,45 C75,42 68,38 65,40 Z" />
                <path d="M35,30 C40,20 50,15 65,40 C55,25 45,22 35,30 Z" />
              </svg>
              <span className="text-[7.5px] tracking-widest uppercase mt-2 font-marcellus font-bold text-[#c5a059]/75">Flora</span>
            </div>

          </div>
        </div>

        {/* Inner Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-32 relative z-20">

          {/* Header */}
          <div className="text-center mb-16">
            <span className="font-marcellus text-xs text-[#c5a059] tracking-[0.35em] uppercase block mb-3">{getLabel("collection")}</span>
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-white tracking-wider">
              {getLabel("gridTitle")}
            </h2>
            <div className="w-24 h-0.5 bg-[#c5a059] mx-auto mt-4" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {excursionPackages.map((pkg, idx) => {
              const localizedTitle = getLocalizedValue(pkg, "title", language);
              const localizedHighlights = getLocalizedValue(pkg, "highlights", language);
              const localizedDuration = getLocalizedValue(pkg, "duration", language);

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="luxury-vertical-card group"
                >
                  {/* Image Top */}
                  <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                    <PackageImageCarousel
                      images={pkg.images}
                      title={localizedTitle}
                      onImageClick={(imgIdx) => handleImageClick(pkg.images, imgIdx, localizedTitle)}
                    />
                    <div className="absolute inset-3 border border-[#c5a059]/40 pointer-events-none rounded-lg z-10" />

                    {/* Duration Badge */}
                    <div className="absolute top-4 right-4 text-[10px] font-extrabold tracking-widest uppercase px-3 py-1.5 duration-badge rounded-full shadow-md z-20"
                      style={{ background: "#e9c46a", color: "#000000" }}>
                      {localizedDuration}
                    </div>
                  </div>

                  {/* Content Container Bottom */}
                  <div className="p-5 luxury-vertical-card-container flex flex-col justify-between flex-1 min-h-[160px]">
                    <div>
                      <h3 className="font-cinzel text-lg font-bold tracking-wide mb-2 leading-snug group-hover:text-white transition-colors duration-200">
                        {localizedTitle}
                      </h3>
                      <p className="text-xs md:text-sm font-marcellus leading-relaxed line-clamp-3">
                        {localizedHighlights}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(pkg);
                      }}
                      className="mt-4 w-full py-2.5 rounded-lg bg-[#e9c46a] hover:bg-[#dfb15b] text-black font-bold text-[10px] tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-1 shadow-md"
                    >
                      <span className="!text-black font-extrabold">{getLabel("inquireNow")}</span>
                      <ArrowRight className="w-3.5 h-3.5 !text-black" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── "WHY CHOOSE US?" CIRCULAR BADGES ────────────────────────────── */}
      <section className="py-24 bg-[#092918] border-t border-b border-[#c5a059]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <span className="font-marcellus text-xs text-[#c5a059] tracking-[0.3em] uppercase block mb-3">{getLabel("credentialsTag")}</span>
            <h2 className="font-cinzel text-2xl md:text-3xl font-bold text-white tracking-wider">
              {getLabel("credentialsTitle")}
            </h2>
            <div className="w-16 h-0.5 bg-[#c5a059] mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center">

            {/* Badge 1 */}
            <div className="flex flex-col items-center text-center max-w-[220px]">
              <div className="w-40 h-40 circular-badge-outer">
                <div className="w-full h-full circular-badge-inner flex flex-col items-center justify-center p-4">
                  <UserCheck className="w-8 h-8 text-[#c5a059] mb-3" />
                  <span className="font-cinzel text-[10px] font-bold tracking-wider uppercase leading-snug">
                    {getLabel("why1Title")}
                  </span>
                </div>
              </div>
              <p className="text-[11px] font-marcellus mt-4 leading-relaxed why-card-text text-white/80">
                {getLabel("why1Desc")}
              </p>
            </div>

            {/* Badge 2 */}
            <div className="flex flex-col items-center text-center max-w-[220px]">
              <div className="w-40 h-40 circular-badge-outer">
                <div className="w-full h-full circular-badge-inner flex flex-col items-center justify-center p-4">
                  <Sliders className="w-8 h-8 text-[#c5a059] mb-3" />
                  <span className="font-cinzel text-[10px] font-bold tracking-wider uppercase leading-snug text-center">
                    {getLabel("why2Title")}
                  </span>
                </div>
              </div>
              <p className="text-[11px] font-marcellus mt-4 leading-relaxed why-card-text text-white/80">
                {getLabel("why2Desc")}
              </p>
            </div>

            {/* Badge 3 */}
            <div className="flex flex-col items-center text-center max-w-[220px]">
              <div className="w-40 h-40 circular-badge-outer">
                <div className="w-full h-full circular-badge-inner flex flex-col items-center justify-center p-4">
                  <Compass className="w-8 h-8 text-[#c5a059] mb-3" />
                  <span className="font-cinzel text-[10px] font-bold tracking-wider uppercase leading-snug text-center">
                    {getLabel("why3Title")}
                  </span>
                </div>
              </div>
              <p className="text-[11px] font-marcellus mt-4 leading-relaxed why-card-text text-white/80">
                {getLabel("why3Desc")}
              </p>
            </div>

            {/* Badge 4 */}
            <div className="flex flex-col items-center text-center max-w-[220px]">
              <div className="w-40 h-40 circular-badge-outer">
                <div className="w-full h-full circular-badge-inner flex flex-col items-center justify-center p-4">
                  <Shield className="w-8 h-8 text-[#c5a059] mb-3" />
                  <span className="font-cinzel text-[10px] font-bold tracking-wider uppercase leading-snug text-center">
                    {getLabel("why4Title")}
                  </span>
                </div>
              </div>
              <p className="text-[11px] font-marcellus mt-4 leading-relaxed why-card-text text-white/80">
                {getLabel("why4Desc")}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ─── SPLIT FLEET SHOWCASE & KEY PROMISES (DARK EMERALD GRID) ───────── */}
      <section className="py-24 bg-luxury-emerald-split relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 hero-filigree-left pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Column (Key Promises) */}
            <div className="space-y-8">
              <div>
                <span className="font-marcellus text-xs text-[#c5a059] font-bold tracking-widest block uppercase mb-2">{getLabel("assurancesTag")}</span>
                <h2 className="font-cinzel text-3xl md:text-5xl font-extrabold text-white leading-tight">
                  {getLabel("assurancesTitle")}
                </h2>
                <div className="w-16 h-0.5 bg-[#c5a059] mt-4" />
              </div>

              <ul className="space-y-6 promises-list font-marcellus">
                <li className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full border border-[#c5a059] flex items-center justify-center shrink-0 mt-0.5 bg-[#0b3a24]">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-[#c5a059] tracking-wide mb-1">{getLabel("promise1Title")}</h4>
                    <p className="text-sm md:text-base text-white/75">{getLabel("promise1Desc")}</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full border border-[#c5a059] flex items-center justify-center shrink-0 mt-0.5 bg-[#0b3a24]">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-[#c5a059] tracking-wide mb-1">{getLabel("promise2Title")}</h4>
                    <p className="text-sm md:text-base text-white/75">{getLabel("promise2Desc")}</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full border border-[#c5a059] flex items-center justify-center shrink-0 mt-0.5 bg-[#0b3a24]">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-[#c5a059] tracking-wide mb-1">{getLabel("promise3Title")}</h4>
                    <p className="text-sm md:text-base text-white/75">{getLabel("promise3Desc")}</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full border border-[#c5a059] flex items-center justify-center shrink-0 mt-0.5 bg-[#0b3a24]">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-bold text-[#c5a059] tracking-wide mb-1">{getLabel("promise4Title")}</h4>
                    <p className="text-sm md:text-base text-white/75">{getLabel("promise4Desc")}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Right Column (Luxury Fleet Showcase) */}
            <div className="rounded-2xl p-6 md:p-8 booking-form-luxury relative overflow-hidden space-y-6">
              <div className="absolute inset-0 bg-[#ebdcb9]/[0.01] pointer-events-none" />

              <div className="mb-4 text-center border-b border-[#c5a059]/20 pb-4">
                <span className="font-marcellus text-xs md:text-sm text-[#c5a059] tracking-[0.3em] font-semibold uppercase block mb-1">{getLabel("fleetTag")}</span>
                <h3 className="font-cinzel text-xl md:text-2xl font-bold text-white tracking-wider">{getLabel("fleetTitle")}</h3>
              </div>

              <div className="space-y-4">
                {[
                  {
                    name: getLabel("sedan"),
                    desc: getLabel("sedanDesc"),
                    specs: "👤 1-3 Passengers | 🧳 2 Bags",
                    features: "Climate control, premium leather seats"
                  },
                  {
                    name: getLabel("suv"),
                    desc: getLabel("suvDesc"),
                    specs: "👤 1-4 Passengers | 🧳 3 Bags",
                    features: "All-wheel drive, high clearance, panoramic views"
                  },
                  {
                    name: getLabel("van"),
                    desc: getLabel("vanDesc"),
                    specs: "👤 4-10 Passengers | 🧳 8 Bags",
                    features: "Spacious headroom, reclining captain seats"
                  },
                  {
                    name: getLabel("coach"),
                    desc: getLabel("coachDesc"),
                    specs: "👤 10-22 Passengers | 🧳 15+ Bags",
                    features: "Microphone PA system, spacious aisle, full luggage cabin"
                  }
                ].map((vehicle, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-[#c5a059]/35 bg-[#02140c]/80 flex flex-col justify-between hover:border-[#c5a059] transition-colors duration-200">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-cinzel text-base md:text-lg font-bold text-[#c5a059]">{vehicle.name}</h4>
                      <span className="text-[10px] md:text-xs text-[#c5a059] bg-[#ebdcb9]/15 px-2 py-0.5 rounded-full font-bold uppercase">{idx === 2 ? "Most Popular" : "Comfort Class"}</span>
                    </div>
                    <p className="text-xs md:text-sm text-white/70 font-marcellus mb-2">{vehicle.desc}</p>
                    <div className="flex flex-wrap justify-between items-center text-xs md:text-sm font-bold font-marcellus text-white/80 pt-1 border-t border-[#c5a059]/10">
                      <span>{vehicle.specs}</span>
                      <span className="text-[#c5a059]/80 font-normal text-[10px] md:text-xs mt-1 md:mt-0">{vehicle.features}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── BOOKING MODAL ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && selectedExcursion && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl z-10"
              style={{
                background: "linear-gradient(135deg, #0a3020 0%, #042618 100%)",
                border: "2px solid #c5a059",
                boxShadow: "0 0 50px rgba(197, 160, 89, 0.3)"
              }}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-[#c5a059]/20 hover:bg-[#c5a059]/40 text-[#c5a059] hover:text-white transition-all duration-300 border border-[#c5a059]/40"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="bg-[#042618] px-6 py-5 border-b border-[#c5a059]/30">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#c5a059]/20 flex items-center justify-center border border-[#c5a059]/40">
                    <Anchor className="w-5 h-5 text-[#c5a059]" />
                  </div>
                  <div>
                    <span className="font-marcellus text-[10px] text-[#c5a059] tracking-widest uppercase block">{getLabel("formTag")}</span>
                    <h3 className="font-cinzel text-xl font-bold text-white">{getLabel("formTitle")}</h3>
                  </div>
                </div>
                <p className="text-xs text-white/70 font-marcellus mt-2">
                  Selected: <span className="text-[#c5a059] font-semibold">{getLocalizedValue(selectedExcursion, "title", language)}</span>
                </p>
              </div>

              {/* Modal Body - Form */}
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {emailStatus === "success" ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-16 h-16 bg-[#c5a059]/20 text-[#c5a059] rounded-full flex items-center justify-center mb-4 border border-[#c5a059]/40"
                    >
                      <Check className="w-8 h-8" />
                    </motion.div>
                    <h3 className="font-cinzel text-xl font-bold text-white mb-2">Quote Request Sent!</h3>
                    <p className="font-marcellus text-sm text-white/70 max-w-sm">
                      Your request has been sent to our team. We will get back to you with a quotation via email as soon as possible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">

                    {/* Date & Time Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{getLabel("dateLabel")}</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/60 border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                        />
                      </div>
                      <ScrollTimePicker
                        value={formData.time}
                        onChange={(time) => setFormData((prev) => ({ ...prev, time }))}
                        label={getLabel("timeLabel")}
                        required
                        labelColor="#c5a059"
                        className="w-full"
                      />
                    </div>

                    {/* Pickup & Destination Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{getLabel("pickupLabel")}</label>
                        <input
                          type="text"
                          name="pickup"
                          required
                          value={formData.pickup}
                          onChange={handleInputChange}
                          placeholder="e.g. Colombo Harbor"
                          className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/60 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{getLabel("destLabel")}</label>
                        <input
                          type="text"
                          name="destination"
                          required
                          value={formData.destination}
                          onChange={handleInputChange}
                          placeholder="Kandy & Tooth Temple"
                          className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/60 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all"
                        />
                      </div>
                    </div>

                    {/* Vehicle, Passengers, Luggage Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{getLabel("vehicleLabel")}</label>
                        <select
                          name="vehicleType"
                          value={formData.vehicleType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11] border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                        >
                          <option value="Car / Sedan">Car / Sedan</option>
                          <option value="SUV / 4WD">SUV / 4WD</option>
                          <option value="Van / Minibus">Van / Minibus</option>
                          <option value="Luxury Vehicle">Luxury Vehicle</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{t.servicesPage.paxSelect}</label>
                        <select
                          name="passengers"
                          value={formData.passengers}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11] border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                            <option key={n} value={`${n} Pax`}>{n} Pax</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{getLabel("bagsLabel")}</label>
                        <select
                          name="luggage"
                          value={formData.luggage}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11] border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                        >
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                            <option key={n} value={`${n} Bag${n !== 1 ? 's' : ''}`}>{n} Bag{n !== 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 font-marcellus text-[#c5a059]">{getLabel("requestsLabel")}</label>
                      <textarea
                        name="requests"
                        rows={3}
                        value={formData.requests}
                        onChange={handleInputChange}
                        placeholder={getLabel("placeholderRequests")}
                        className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/60 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={emailStatus === "submitting"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-lg font-bold text-sm tracking-wider uppercase font-marcellus text-[#042618] bg-[#c5a059] hover:bg-[#d4af6a] transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 border-2 border-[#c5a059] disabled:opacity-50"
                    >
                      {emailStatus === "submitting" ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>{emailStatus === "submitting" ? "Sending..." : getLabel("formSubmit")}</span>
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {lightboxData.isOpen && (
        <ImageLightbox
          images={lightboxData.images}
          initialIndex={lightboxData.initialIndex}
          title={lightboxData.title}
          onClose={() => setLightboxData((prev) => ({ ...prev, isOpen: false }))}
        />
      )}

      <Footer />
    </>
  );
}
