"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass, MessageSquare,
  Send, Award, Shield, Clock, ChevronDown, X, Mail, Loader2, Check,
  ChevronLeft, ChevronRight
} from "lucide-react";
import Image from "next/image";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { saveInquiry } from "@/utils/saveInquiry";

// ─── TYPES & INTERFACES ──────────────────────────────────────────────────

interface ExcursionCard {
  id: string;
  title: string;
  image: string;
  images: string[];
  highlights: string[];
  duration: string;
  includes: string[];
  localized?: {
    [key: string]: {
      title?: string;
      duration?: string;
      highlights?: string[];
      includes?: string[];
    }
  }
}

// ─── DATA ────────────────────────────────────────────────────────────────

const excursionPackages: ExcursionCard[] = [
  {
    id: "galle-fort",
    title: "Galle Old City & Dutch Fort",
    image: "/packages/DayExcursions/Galle-Old-City/Old-Town-of-Galle-and-its-fortifications.webp",
    images: [
      "/packages/DayExcursions/Galle-Old-City/Old-Town-of-Galle-and-its-fortifications.webp",
      "/packages/DayExcursions/Galle-Old-City/20160216-Galle-Old-town-Tor-P1250058.jpg",
      "/packages/DayExcursions/Galle-Old-City/49e8460aefec2fddd6ac410bce1a481a.jpg",
      "/packages/DayExcursions/Galle-Old-City/LK60041300-06-E-1280-720.jpg",
      "/packages/DayExcursions/Galle-Old-City/images.jpeg",
      "/packages/DayExcursions/Galle-Old-City/japanese-peace-pagoda.jpg",
      "/packages/DayExcursions/Galle-Old-City/jungle-beach-sri-lanka-5c8537ba46e0fb00014319b6.jpg",
      "/packages/DayExcursions/Galle-Old-City/shutterstock-560144029_destinationMain_1533723127990.jpeg"
    ],
    duration: "Full Day (8-10 Hours)",
    highlights: [
      "Explore Galle Old City & UNESCO Dutch Fort",
      "Visit ancient Buddhist temple & historic monuments",
      "Relax at the scenic Jungle Beach",
      "Discover the Japanese Peace Pagoda"
    ],
    includes: ["Private AC Transport", "SLTDA Guide Chauffeur", "All Entrance Fees", "Complimentary Water"],
    localized: {
      DE: {
        title: "Altstadt von Galle & Dutch Fort",
        duration: "Ganztägig (8-10 Stunden)",
        highlights: [
          "Erkunden Sie die Altstadt von Galle & das UNESCO Dutch Fort",
          "Besuchen Sie einen alten buddhistischen Tempel & historische Monumente",
          "Entspannen Sie am malerischen Jungle Beach",
          "Entdecken Sie die japanische Friedenspagode"
        ],
        includes: ["Privater AC-Transport", "SLTDA-Reiseleiter Chauffeur", "Alle Eintrittsgebühren", "Kostenloses Wasser"]
      },
      FR: {
        title: "Vieille ville de Galle et fort hollandais",
        duration: "Journée complète (8-10 heures)",
        highlights: [
          "Explorez la vieille ville de Galle et son fort hollandais classé par l'UNESCO",
          "Visitez un temple bouddhiste ancien et des monuments historiques",
          "Détendez-vous sur la plage pittoresque de Jungle Beach",
          "Découvrez la pagode japonaise de la paix"
        ],
        includes: ["Transport climatisé privé", "Chauffeur guide SLTDA", "Tous les frais d'entrée", "Eau gratuite"]
      },
      IT: {
        title: "Città vecchia di Galle e forte olandese",
        duration: "Giornata intera (8-10 ore)",
        highlights: [
          "Esplora la città vecchia di Galle e il forte olandese UNESCO",
          "Visita l'antico tempio buddista e monumenti storici",
          "Rilassati sulla pittoresca Jungle Beach",
          "Scopri la Peace Pagoda giapponese"
        ],
        includes: ["Trasporto privato con aria condizionata", "Autista guida SLTDA", "Tutti i biglietti d'ingresso", "Acqua in omaggio"]
      }
    }
  },
  {
    id: "elephant-sanctuary",
    title: "Pinnawala Elephant Orphanage",
    image: "/packages/DayExcursions/Pinnawala-Elephant/img_7094-edited.jpg",
    images: [
      "/packages/DayExcursions/Pinnawala-Elephant/img_7094-edited.jpg",
      "/packages/DayExcursions/Pinnawala-Elephant/4_SlonyPinnavela_20190224-2-scaled-e1593859511363.jpg",
      "/packages/DayExcursions/Pinnawala-Elephant/kwngg2wephdi4buepzgq.jpg",
      "/packages/DayExcursions/Pinnawala-Elephant/images.jpeg",
      "/packages/DayExcursions/Pinnawala-Elephant/images (1).jpeg",
      "/packages/DayExcursions/Pinnawala-Elephant/images (2).jpeg"
    ],
    duration: "Full Day (7-9 Hours)",
    highlights: [
      "Visit Pinnawala Elephant Orphanage",
      "Observe baby elephants being bottle-fed with milk",
      "Watch the majestic herd bathing in the Maha Oya river",
      "Scenic journey through lush tropical landscapes"
    ],
    includes: ["Orphanage Entry Tickets", "River View Lunch Access", "Private AC Car/Van", "Driver Chauffeur"],
    localized: {
      DE: {
        title: "Elefantenwaisenhaus Pinnawala",
        duration: "Ganztägig (7-9 Stunden)",
        highlights: [
          "Besuch des Elefantenwaisenhauses Pinnawala",
          "Beobachten Sie, wie Babyelefanten mit der Flasche gefüttert werden",
          "Sehen Sie der majestätischen Herde beim Baden im Fluss Maha Oya zu",
          "Malerische Reise durch üppige tropische Landschaften"
        ],
        includes: ["Eintrittskarten Waisenhaus", "Mittagessen mit Flussblick", "Privates AC Auto/Van", "Fahrer Chauffeur"]
      },
      FR: {
        title: "Orphelinat d'éléphants de Pinnawala",
        duration: "Journée complète (7-9 heures)",
        highlights: [
          "Visitez l'orphelinat d'éléphants de Pinnawala",
          "Observez les bébés éléphants nourris au biberon avec du lait",
          "Regardez le troupeau majestueux se baigner dans la rivière Maha Oya",
          "Voyage pittoresque à travers des paysages tropicaux luxuriants"
        ],
        includes: ["Billets d'entrée à l'orphelinat", "Accès déjeuner avec vue sur la rivière", "Voiture/Van privé climatisé", "Chauffeur de direction"]
      },
      IT: {
        title: "Orfanotrofio degli elefanti di Pinnawala",
        duration: "Giornata intera (7-9 ore)",
        highlights: [
          "Visita l'orfanotrofio degli elefanti di Pinnawala",
          "Osserva gli elefanti neonati allattati con il biberon",
          "Guarda la maestosa mandria fare il bagno nel fiume Maha Oya",
          "Viaggio panoramico attraverso lussureggianti paesaggi tropicali"
        ],
        includes: ["Biglietti d'ingresso all'orfanotrofio", "Pranzo con vista sul fiume", "Auto/Van privato con aria condizionata", "Autista Chauffeur"]
      }
    }
  },
  {
    id: "wildlife-safari",
    title: "Udawalawe or Yala National Park Safari",
    image: "/packages/DayExcursions/Udawalawe/ab5ed8b2-25bf-46a2-bfcd-0a4e0b877d90_yala-national-park-safari-from-udawalawe.png",
    images: [
      "/packages/DayExcursions/Udawalawe/ab5ed8b2-25bf-46a2-bfcd-0a4e0b877d90_yala-national-park-safari-from-udawalawe.png",
      "/packages/DayExcursions/Udawalawe/really-wildlife-udawalawe-leopard.webp",
      "/packages/DayExcursions/Udawalawe/udawalawe-yala-bundala-mirissa-op-3.jpg",
      "/packages/DayExcursions/Udawalawe/caption.jpg",
      "/packages/DayExcursions/Udawalawe/caption (1).jpg",
      "/packages/DayExcursions/Udawalawe/caption (2).jpg",
      "/packages/DayExcursions/Udawalawe/37.jpg",
      "/packages/DayExcursions/Udawalawe/b0.jpg",
      "/packages/DayExcursions/Udawalawe/f3.jpg",
      "/packages/DayExcursions/Udawalawe/images.jpeg"
    ],
    duration: "Full Day (10-12 Hours)",
    highlights: [
      "Witness majestic Sri Lankan elephants in the wild",
      "Spot elusive leopards, sloth bears & exotic birds",
      "4x4 Private Jeep safari with experienced tracker",
      "Scenic countryside drive through national parks"
    ],
    includes: ["4x4 Safari Jeep Rental", "National Park Entry Tickets", "Private Transport", "Chauffeur Guide"],
    localized: {
      DE: {
        title: "Udawalawe oder Yala Nationalpark Safari",
        duration: "Ganztägig (10-12 Stunden)",
        highlights: [
          "Beobachten Sie majestätische wilde Elefanten in freier Wildbahn",
          "Spüren Sie scheue Leoparden, Lippenbären & exotische Vögel auf",
          "Private 4x4 Jeep-Safari mit erfahrenem Fährtenleser",
          "Malerische Fahrt auf dem Land durch Nationalparks"
        ],
        includes: ["4x4 Safari-Jeep Verleih", "Nationalpark Eintrittskarten", "Privater Transport", "Chauffeur Reiseleiter"]
      },
      FR: {
        title: "Safari dans les parcs nationaux d'Udawalawe ou de Yala",
        duration: "Journée complète (10-12 heures)",
        highlights: [
          "Observez de majestueux éléphants du Sri Lanka à l'état sauvage",
          "Repérez des léopards insaisissables, des ours lippus et des oiseaux exotiques",
          "Safari privé en jeep 4x4 avec un pisteur expérimenté",
          "Route pittoresque à travers la campagne et les parcs nationaux"
        ],
        includes: ["Location de Jeep Safari 4x4", "Billets d'entrée au parc national", "Transport privé", "Chauffeur guide"]
      },
      IT: {
        title: "Safari nel parco nazionale di Udawalawe o Yala",
        duration: "Giornata intera (10-12 ore)",
        highlights: [
          "Osserva i maestosi elefanti dello Sri Lanka allo stato brado",
          "Avvista leopardi sfuggenti, orsi labiati e uccelli esotici",
          "Safari privato in jeep 4x4 con tracker esperto",
          "Guida panoramica in campagna attraverso i parchi nazionali"
        ],
        includes: ["Noleggio Jeep Safari 4x4", "Biglietti d'ingresso al parco nazionale", "Trasporto privato", "Autista guida"]
      }
    }
  },
  {
    id: "coastal-wonders",
    title: "Whale Watching & Coastal Experience",
    image: "/packages/DayExcursions/Whale-Watching/Turtles-in-Sri+Lanka.webp",
    images: [
      "/packages/DayExcursions/Whale-Watching/Turtles-in-Sri+Lanka.webp",
      "/packages/DayExcursions/Whale-Watching/LSL_B2_Sea-Turtle-Hatchery-and-Rescue-Centre_800x1000.jpg",
      "/packages/DayExcursions/Whale-Watching/Halpewatte-Tea-Factory-Tea-Plantation-in-Sri-Lanka.jpg",
      "/packages/DayExcursions/Whale-Watching/-65605675779_125597465127_1499703790_n.jpg",
      "/packages/DayExcursions/Whale-Watching/7Plb4S2etlCZ.jpg",
      "/packages/DayExcursions/Whale-Watching/800x750-17.jpg",
      "/packages/DayExcursions/Whale-Watching/S4.jpg",
      "/packages/DayExcursions/Whale-Watching/ep29e5zs0fadacjhqabp.jpg",
      "/packages/DayExcursions/Whale-Watching/images.jpeg",
      "/packages/DayExcursions/Whale-Watching/images (1).jpeg",
      "/packages/DayExcursions/Whale-Watching/images (2).jpeg"
    ],
    duration: "Full Day (9-11 Hours)",
    highlights: [
      "Whale watching boat cruise in Mirissa waters",
      "Traditional Stilt Fishing photography experience",
      "Visit Sea Turtle Hatchery & Conservation project",
      "Lush Tea Estate and processing factory visit"
    ],
    includes: ["Boat Cruise Tickets", "Hatchery Entry Fees", "Private AC Transport", "Stilt Fishing Access"],
    localized: {
      DE: {
        title: "Walbeobachtung & Küstenerlebnis",
        duration: "Ganztägig (9-11 Stunden)",
        highlights: [
          "Bootstour zur Walbeobachtung in den Gewässern von Mirissa",
          "Traditionelles Stelzenfischen Fotoerlebnis",
          "Besuch der Meeresschildkröten-Brutstätte & Naturschutzprojekt",
          "Besichtigung einer üppigen Teestat und Verarbeitungsfabrik"
        ],
        includes: ["Tickets für Bootsfahrt", "Eintrittsgebühren Brutstätte", "Privater AC-Transport", "Zugang Stelzenfischen"]
      },
      FR: {
        title: "Observation des baleines et expérience côtière",
        duration: "Journée complète (9-11 heures)",
        highlights: [
          "Croisière d'observation des baleines dans les eaux de Mirissa",
          "Expérience photographique de la pêche sur échasses traditionnelle",
          "Visite d'une écloserie de tortues marines et projet de conservation",
          "Visite d'un domaine de thé luxuriant et d'une usine de transformation"
        ],
        includes: ["Billets de croisière en bateau", "Frais d'entrée à l'écloserie", "Transport privé climatisé", "Accès à la pêche sur échasses"]
      },
      IT: {
        title: "Avvistamento balene ed esperienza costiera",
        duration: "Giornata intera (9-11 ore)",
        highlights: [
          "Crociera in barca per l'avvistamento delle balene nelle acque di Mirissa",
          "Esperienza fotografica di pesca tradizionale su palafitte",
          "Visita al vivaio delle tartarughe marine e progetto di conservazione",
          "Visita a una lussureggiante piantagione di tè e fabbrica di lavorazione"
        ],
        includes: ["Biglietti per crociera in barca", "Frais d'ingresso al vivaio", "Trasporto privato con aria condizionata", "Accesso pesca su palafitte"]
      }
    }
  },
  {
    id: "nature-gems",
    title: "Madu River Safari & Sri Lankan Gems",
    image: "/packages/DayExcursions/Madu-River/hebal-garden-tour.jpg",
    images: [
      "/packages/DayExcursions/Madu-River/hebal-garden-tour.jpg",
      "/packages/DayExcursions/Madu-River/fhoxicmjz1bfbdm3nwfp.jpg",
      "/packages/DayExcursions/Madu-River/aa.jpg",
      "/packages/DayExcursions/Madu-River/caption.jpg",
      "/packages/DayExcursions/Madu-River/images.jpeg",
      "/packages/DayExcursions/Madu-River/images (1).jpeg",
      "/packages/DayExcursions/Madu-River/images (2).jpeg"
    ],
    duration: "Full Day (8-10 Hours)",
    highlights: [
      "Scenic Madu River Boat Safari (mangrove tunnels)",
      "Traditional Cinnamon Garden peeling demonstration",
      "Explore Moonstone Mine & authentic Gem Museum",
      "Guided walk in Ceylon Spice & Herbal Gardens"
    ],
    includes: ["Private Boat Cruise", "Gem Museum Tour", "Spice Garden Entry", "AC Luxury Vehicle"],
    localized: {
      DE: {
        title: "Madu River Safari & srilankische Edelsteine",
        duration: "Ganztägig (8-10 Stunden)",
        highlights: [
          "Malerische Madu River Bootssafari (Mangroventunnel)",
          "Traditionelle Vorführung des Zimtschälens im Zimtgarten",
          "Erkunden Sie die Mondsteinmine & das authentische Edelsteinmuseum",
          "Geführter Spaziergang durch die Ceylon Gewürz- & Kräutergärten"
        ],
        includes: ["Private Bootsfahrt", "Tour durch das Edelsteinmuseum", "Eintritt Gewürzgarten", "AC Luxusfahrzeug"]
      },
      FR: {
        title: "Safari sur la rivière Madu et gemmes sri-lankaises",
        duration: "Journée complète (8-10 heures)",
        highlights: [
          "Safari pittoresque en bateau sur la rivière Madu (tunnels de mangrove)",
          "Démonstration traditionnelle d'épluchage dans un jardin de cannelle",
          "Explorez une mine de pierre de lune et un musée de gemmes authentique",
          "Promenade guidée dans les jardins d'épices et d'herbes de Ceylan"
        ],
        includes: ["Croisière privée en bateau", "Visite du musée des gemmes", "Entrée au jardin d'épices", "Véhicule de luxe climatisé"]
      },
      IT: {
        title: "Safari sul fiume Madu e gemme dello Sri Lanka",
        duration: "Giornata intera (8-10 ore)",
        highlights: [
          "Suggestivo safari in barca sul fiume Madu (tunnel di mangrovie)",
          "Dimostrazione tradizionale di sbucciatura della cannella nel giardino",
          "Esplora la miniera di pietra di luna e l'autentico museo delle gemme",
          "Passeggiata guidata nei giardini di spezie ed erbe di Ceylon"
        ],
        includes: ["Crociera privata in barca", "Tour del museo delle gemme", "Ingresso giardino delle spezie", "Veicolo di lusso con aria condizionata"]
      }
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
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

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#062414] via-transparent to-transparent opacity-80" />

      {/* Navigation Arrows */}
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

      {/* Progress Dots */}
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
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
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
        {/* Close Button (Top Right of Screen) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-30 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-[#c5a059] border border-white/10 hover:border-[#c5a059] text-white hover:text-[#061c11] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
          aria-label="Close preview"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Backward Navigation Button (Left Side of Screen) */}
        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-[#c5a059] border border-white/10 hover:border-[#c5a059] flex items-center justify-center text-white hover:text-[#061c11] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        )}

        {/* Centered Image Container Box - Fixed/Identical size for all images */}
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

          {/* Bottom Gradient overlay inside the container */}
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none z-10" />

          {/* Floating Title & Counter Inside the Container at the bottom */}
          <div className="absolute bottom-4 left-0 right-0 text-center z-20 px-6">
            <p className="font-cinzel text-base md:text-xl font-bold text-[#c5a059] tracking-wider mb-1 drop-shadow-md">
              {title}
            </p>
            <p className="font-marcellus text-[10px] md:text-xs text-white/70 tracking-widest uppercase drop-shadow-md">
              Image {currentIndex + 1} of {images.length}
            </p>
          </div>
        </div>

        {/* Forward Navigation Button (Right Side of Screen) */}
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

export default function DayExcursionsPage() {
  const { t, language } = useLanguage();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  // Lightbox State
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

  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    travelers: "2",
    selectedPackage: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openInquiryModal = (packageTitle: string = "") => {
    setFormData((prev) => ({ ...prev, selectedPackage: packageTitle }));
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check if submitting via email or whatsapp
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const isEmail = submitter?.getAttribute("data-submit-type") === "email";

    if (isEmail) {
      setEmailStatus("submitting");
      try {
        const res = await fetch("https://formsubmit.co/ajax/primecarbar@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            Name: formData.name,
            Email: formData.email,
            Phone: formData.phone,
            Preferred_Date: formData.date,
            Travelers: formData.travelers,
            Excursion_Package: formData.selectedPackage || "Custom Package",
            Message: formData.message || "No special requirements",
            _subject: `New Day Excursion Inquiry from ${formData.name}`,
            _template: "table"
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to send inquiry via email");
        }

        setEmailStatus("success");

        // Save to Firebase Firestore
        await saveInquiry("day-excursions", {
          Name: formData.name,
          Email: formData.email,
          Phone: formData.phone,
          Preferred_Date: formData.date,
          Travelers: formData.travelers,
          Excursion_Package: formData.selectedPackage || "Custom Package",
          Message: formData.message || "No special requirements",
        });
        // Reset form & close modal after 3 seconds on success
        setTimeout(() => {
          setFormData({
            name: "",
            email: "",
            phone: "",
            date: "",
            travelers: "2",
            selectedPackage: "",
            message: ""
          });
          setEmailStatus("idle");
          setIsFormModalOpen(false);
        }, 3000);
      } catch (err) {
        console.error("Email submission error:", err);
        setEmailStatus("error");
        alert("Failed to send your inquiry via email. Please check your network or try again.");
        setEmailStatus("idle");
      }
    } else {
      // WhatsApp submit
      const messageText = `*PrimeCarbar Travels - Day Excursion Booking Inquiry*%0A%0A👤 *Name:* ${formData.name}%0A✉️ *Email:* ${formData.email}%0A📞 *WhatsApp/Phone:* ${formData.phone}%0A📅 *Preferred Date:* ${formData.date}%0A👥 *No. of Travelers:* ${formData.travelers}%0A🗺️ *Selected Excursion:* ${formData.selectedPackage || "Custom Package"}%0A💬 *Additional Notes:* ${formData.message}`;

      // Redirect to WhatsApp
      window.open(`https://wa.me/94717922356?text=${messageText}`, "_blank");

      // Reset & close modal
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        travelers: "2",
        selectedPackage: "",
        message: ""
      });
      // Save to Firebase Firestore
      await saveInquiry("day-excursions", {
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Preferred_Date: formData.date,
        Travelers: formData.travelers,
        Excursion_Package: formData.selectedPackage || "Custom Package",
        Message: formData.message || "No special requirements",
      });

      setIsFormModalOpen(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getLocalizedValue = (item: any, field: string, lang: string) => {
    if (lang !== "EN" && item.localized?.[lang]?.[field]) {
      return item.localized[lang][field];
    }
    return item[field];
  };

  const pageLabels = {
    tag: {
      EN: "Sri Lanka Day Excursions",
      DE: "Sri Lanka Tagesausflüge",
      FR: "Excursions d'une journée au Sri Lanka",
      IT: "Escursioni giornaliere in Sri Lanka"
    },
    badge1: {
      EN: "Whale Watching Mirissa",
      DE: "Walbeobachtung Mirissa",
      FR: "Observation des baleines Mirissa",
      IT: "Avvistamento balene Mirissa"
    },
    badge2: {
      EN: "Udawalawa or Yala National Park",
      DE: "Udawalawa oder Yala Nationalpark",
      FR: "Parc national d'Udawalawa ou de Yala",
      IT: "Parco nazionale di Udawalawa o Yala"
    },
    badge3: {
      EN: "Galle Old City & Dutch Fort",
      DE: "Altstadt von Galle & Dutch Fort",
      FR: "Vieille ville de Galle et fort hollandais",
      IT: "Città vecchia di Galle e forte olandese"
    },
    badge4: {
      EN: "Tea Estate & Factory Visit",
      DE: "Teestat & Fabrikbesuch",
      FR: "Visite d'un domaine de thé et usine",
      IT: "Visita piantagione e fabbrica di tè"
    },
    badge5: {
      EN: "Stilt Fishing Experience",
      DE: "Stelzenfischen Erlebnis",
      FR: "Expérience de pêche sur échasses",
      IT: "Esperienza di pesca su palafitte"
    },
    badge6: {
      EN: "Turtle Hatchery",
      DE: "Schildkröten-Brutstätte",
      FR: "Écloserie de tortues",
      IT: "Vivaio delle tartarughe"
    },
    collection: {
      EN: "Elite Collection",
      DE: "Elite-Kollektion",
      FR: "Collection Élite",
      IT: "Collezione Elite"
    },
    heroTitle: {
      EN: "DAY EXCURSIONS",
      DE: "TAGESAUSFLÜGE",
      FR: "EXCURSIONS D'UN JOUR",
      IT: "ESCURSIONI DI UN GIORNO"
    },
    heroDesc: {
      EN: "Experience the pinnacle of tropical luxury and culture. Private guided day journeys to ancient forts, wildlife safaris, pristine waters, and tea gardens.",
      DE: "Erleben Sie den Gipfel an tropischem Luxus und Kultur. Private geführte Tagesausflüge zu alten Forts, Wildtiersafaris, unberührten Gewässern und Teegärten.",
      FR: "Découvrez le summum du luxe tropical et de la culture. Excursions privées guidées vers les forts anciens, safaris animaliers, eaux cristallines et plantations de thé.",
      IT: "Vivi l'apice del lusso tropicale e della cultura. Viaggi guidati privati verso antichi forti, safari naturalistici, acque incontaminate e piantagioni di tè."
    },
    bookMainBtn: {
      EN: "BOOK THIS EXCURSION PACKAGE",
      DE: "DIESES EXKURSIONSPAKET BUCHEN",
      FR: "RÉSERVER CE FORFAIT EXCURSION",
      IT: "PRENOTA QUESTO PACCHETTO"
    },
    bookMainSub: {
      EN: "Reserve Your Private Day Tour",
      DE: "Reservieren Sie Ihre private Tagestour",
      FR: "Réservez votre excursion privée d'une journée",
      IT: "Prenota il tuo tour privato giornaliero"
    },
    exploreBtn: {
      EN: "Explore Packages",
      DE: "Pakete erkunden",
      FR: "Explorer les forfaits",
      IT: "Esplora i pacchetti"
    },
    prop1Title: {
      EN: "100% Tailored Luxury",
      DE: "100% maßgeschneiderter Luxus",
      FR: "Luxe 100% sur mesure",
      IT: "Lusso personalizzato al 100%"
    },
    prop1Desc: {
      EN: "Private luxury vehicles, flexible stops, and itineraries customized to your desires.",
      DE: "Private Luxusfahrzeuge, flexible Stopps und auf Ihre Wünsche zugeschnittene Reiserouten.",
      FR: "Véhicules de luxe privés, arrêts flexibles et itinéraires personnalisés selon vos souhaits.",
      IT: "Veicoli di lusso privati, soste flessibili e itinerari personalizzati in base ai tuoi desideri."
    },
    prop2Title: {
      EN: "Expert SLTDA Chauffeurs",
      DE: "Erfahrene SLTDA-Chauffeure",
      FR: "Chauffeurs experts SLTDA",
      IT: "Autisti esperti SLTDA"
    },
    prop2Desc: {
      EN: "Certified professional tourist drivers with deep local insights and safety training.",
      DE: "Zertifizierte professionelle Reiseleiter mit tiefen lokalen Einblicken und Sicherheitstraining.",
      FR: "Chauffeurs touristiques professionnels certifiés dotés de connaissances locales approfondies.",
      IT: "Autisti turistici professionisti certificati con profonde conoscenze locali."
    },
    prop3Title: {
      EN: "All-Inclusive Convenience",
      DE: "All-Inclusive Komfort",
      FR: "Commodité tout compris",
      IT: "Comodità tutto compreso"
    },
    prop3Desc: {
      EN: "All entrance fees, expressway charges, parking, and guides pre-arranged for peace of mind.",
      DE: "Alle Eintrittsgebühren, Autobahngebühren, Parkgebühren und Reiseleiter vorab arrangiert.",
      FR: "Tous les frais d'entrée, péages, parking et guides sont pré-organisés pour votre tranquillité.",
      IT: "Biglietti d'ingresso, pedaggi, parcheggi e guide pre-organizzati per la massima tranquillità."
    },
    curatedTag: {
      EN: "CURATED EXPERIENCE COLLECTION",
      DE: "KURATIERTE ERLEBNISSAMMLUNG",
      FR: "COLLECTION D'EXPÉRIENCES SÉLECTIONNÉES",
      IT: "COLLEZIONE DI ESPERIENZE SELEZIONATE"
    },
    sectionTitle: {
      EN: "Exclusive Day Packages",
      DE: "Exklusive Tagespakete",
      FR: "Forfaits exclusifs d'une journée",
      IT: "Pacchetti esclusivi di un giorno"
    },
    highlightsLabel: {
      EN: "Excursion Highlights",
      DE: "Ausflugs-Highlights",
      FR: "Points forts de l'excursion",
      IT: "Punti salienti dell'escursione"
    },
    includedLabel: {
      EN: "What's Included",
      DE: "Was ist inbegriffen",
      FR: "Ce qui est inclus",
      IT: "Cosa è incluso"
    },
    bookCardBtn: {
      EN: "Inquire / Book Now",
      DE: "Anfragen / Jetzt buchen",
      FR: "Demander / Réserver",
      IT: "Richiedi / Prenota ora"
    },
    customTag: {
      EN: "BESPOKE CUSTOM ITINERARIES",
      DE: "MABGESCHNEIDERTE REISEPLÄNE",
      FR: "ITINÉRAIRES SUR MESURE",
      IT: "ITINERARI SU MISURA"
    },
    customTitle: {
      EN: "Want to customize your day excursion?",
      DE: "Möchten Sie Ihren Tagesausflug anpassen?",
      FR: "Vous souhaitez personnaliser votre excursion ?",
      IT: "Vuoi personalizzare la tua escursione?"
    },
    customDesc: {
      EN: "Send us an instant message or complete our quick request form to craft a personalized itinerary that aligns perfectly with your schedule and travel interests.",
      DE: "Senden Sie uns eine Sofortnachricht oder füllen Sie unser Anfrageformular aus, um eine personalisierte Reiseroute zu erstellen.",
      FR: "Envoyez-nous un message instantané ou remplissez notre formulaire pour créer un itinéraire personnalisé.",
      IT: "Inviaci un messaggio istantaneo o compila il modulo per creare un itinerario su misura."
    },
    inquireBtn: {
      EN: "Inquire Now",
      DE: "Jetzt anfragen",
      FR: "Demander des infos",
      IT: "Invia una richiesta"
    },
    whatsappBtn: {
      EN: "WhatsApp Us",
      DE: "Schreiben Sie uns",
      FR: "Discuter sur WhatsApp",
      IT: "Chatta su WhatsApp"
    },
    reserve: {
      EN: "RESERVE YOUR EXPERIENCES",
      DE: "RESERVIEREN SIE IHRE ERLEBNISSE",
      FR: "RÉSERVEZ VOS EXPÉRIENCES",
      IT: "PRENOTA LE TUE ESPERIENZE"
    },
    modalTitle: {
      EN: "Excursion Inquiry Form",
      DE: "Ausflugs-Anfrageformular",
      FR: "Formulaire de demande d'excursion",
      IT: "Modulo di richiesta escursione"
    },
    requesting: {
      EN: "Requesting",
      DE: "Anfrage für",
      FR: "Demande de",
      IT: "Richiesta per"
    },
    fullName: {
      EN: "Full Name",
      DE: "Vollständiger Name",
      FR: "Nom complet",
      IT: "Nome completo"
    },
    email: {
      EN: "Email Address",
      DE: "E-Mail-Adresse",
      FR: "Adresse e-mail",
      IT: "Indirizzo e-mail"
    },
    phone: {
      EN: "Phone / WhatsApp",
      DE: "Telefon / WhatsApp",
      FR: "Téléphone / WhatsApp",
      IT: "Telefono / WhatsApp"
    },
    prefDate: {
      EN: "Preferred Date",
      DE: "Bevorzugtes Datum",
      FR: "Date souhaitée",
      IT: "Data preferita"
    },
    travelerText: {
      EN: "Traveler",
      DE: "Reisender",
      FR: "Voyageur",
      IT: "Viaggiatore"
    },
    travelersText: {
      EN: "Travelers",
      DE: "Reisende",
      FR: "Voyageurs",
      IT: "Viaggiatori"
    },
    groupText: {
      EN: "Group (10+ Travelers)",
      DE: "Gruppe (10+ Reisende)",
      FR: "Groupe (10+ Voyageurs)",
      IT: "Gruppo (10+ Viaggiatori)"
    },
    selectedPackageLabel: {
      EN: "Selected Excursion Package",
      DE: "Ausgewähltes Ausflugspaket",
      FR: "Forfait d'excursion sélectionné",
      IT: "Pacchetto escursione selezionato"
    },
    specialRequests: {
      EN: "Special Requirements / Notes",
      DE: "Besondere Anforderungen / Notizen",
      FR: "Besoins particuliers / Notes",
      IT: "Requisiti speciali / Note"
    },
    placeholderSpecial: {
      EN: "Tell us about child seats, preferred timing, vehicle preferences, or custom routes...",
      DE: "Teilen Sie uns Kindersitze, bevorzugte Zeiten, Fahrzeugpräferenzen oder eigene Routen mit...",
      FR: "Parlez-nous des sièges enfants, des horaires préférés, des préférences de véhicule...",
      IT: "Comunicaci i seggiolini per bambini, gli orari preferiti, le preferenze del veicolo..."
    },
    sendWhatsapp: {
      EN: "Send Request via WhatsApp",
      DE: "Anfrage per WhatsApp senden",
      FR: "Envoyer via WhatsApp",
      IT: "Invia richiesta via WhatsApp"
    },
    sendEmail: {
      EN: "Send Request via Email",
      DE: "Anfrage per E-Mail senden",
      FR: "Envoyer par e-mail",
      IT: "Invia richiesta via e-mail"
    }
  };

  const getLabel = (field: keyof typeof pageLabels) => {
    return pageLabels[field][language] || pageLabels[field].EN;
  };

  return (
    <>
      {/* CSS Overrides */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Marcellus&display=swap');

        .font-cinzel {
          font-family: 'Cinzel', serif;
        }
        .font-marcellus {
          font-family: 'Marcellus', serif;
        }
        .gold-border-glow {
          box-shadow: 0 0 15px rgba(197, 160, 89, 0.3);
          border-color: #c5a059;
        }
        .gold-border-glow:hover {
          box-shadow: 0 0 25px rgba(197, 160, 89, 0.6);
        }

        /* Luxury Gold/Wood Plaque Badges */
        .luxury-plaque-badge {
          background: linear-gradient(135deg, rgba(20, 15, 8, 0.92) 0%, rgba(4, 3, 2, 0.97) 100%) !important;
          border: 1.5px solid #c5a059 !important;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.65), inset 0 0 10px rgba(197, 160, 89, 0.35) !important;
          color: #c5a059 !important;
          font-family: 'Cinzel', serif !important;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6) !important;
          border-radius: 6px !important;
          transition: all 0.3s ease-in-out !important;
        }

        .luxury-plaque-badge:hover {
          background: linear-gradient(135deg, rgba(197, 160, 89, 0.25) 0%, rgba(20, 15, 8, 0.95) 100%) !important;
          border-color: #ebdcb9 !important;
          box-shadow: 0 12px 30px rgba(197, 160, 89, 0.45), inset 0 0 15px rgba(197, 160, 89, 0.5) !important;
          color: #ebdcb9 !important;
        }

        /* Smooth Scroll Behavior */
        html {
          scroll-behavior: smooth;
        }

        /* Custom Scrollbar for Premium Look */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #061c11;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #c5a059 0%, #8b7342 100%);
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #d4af6a 0%, #c5a059 100%);
        }

        /* Premium Animation Keyframes */
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            box-shadow: 0 0 20px rgba(197, 160, 89, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(197, 160, 89, 0.6);
          }
        }

        /* Glass Morphism Helper */
        .glass-morph {
          background: rgba(15, 81, 50, 0.4);
          backdrop-filter: blur(12px) saturate(180%);
          -webkit-backdrop-filter: blur(12px) saturate(180%);
          border: 1px solid rgba(197, 160, 89, 0.2);
        }
      `}</style>

      <TopBar />
      <Navbar />

      {/* ─── HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16">
        {/* Animated Gradient Background Base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f14] via-[#061c11] to-[#0f2819]">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
        </div>

        {/* Stunning Sri Lankan Collage Backdrop with Ken Burns Effect */}
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/packages/DayExcursions/bg-image.png"
            alt="Day Excursions Background"
            fill
            priority
            className="object-cover object-center"
            style={{ opacity: 0.95, filter: "brightness(0.95) contrast(1.05) saturate(1.05)" }}
            placeholder="blur"
            blurDataURL={`data:image/svg+xml;base64,${typeof window === 'undefined' ? Buffer.from('<svg width="1920" height="1080" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="g"><stop stop-color="#333" offset="20%" /><stop stop-color="#222" offset="50%" /><stop stop-color="#333" offset="70%" /></linearGradient></defs><rect width="1920" height="1080" fill="#333" /><rect id="r" width="1920" height="1080" fill="url(#g)" /><animate xlink:href="#r" attributeName="x" from="-1920" to="1920" dur="1s" repeatCount="indefinite"  /></svg>').toString('base64') : window.btoa('<svg width="1920" height="1080" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="g"><stop stop-color="#333" offset="20%" /><stop stop-color="#222" offset="50%" /><stop stop-color="#333" offset="70%" /></linearGradient></defs><rect width="1920" height="1080" fill="#333" /><rect id="r" width="1920" height="1080" fill="url(#g)" /><animate xlink:href="#r" attributeName="x" from="-1920" to="1920" dur="1s" repeatCount="indefinite"  /></svg>')}`}
          />
        </motion.div>

        {/* Premium Multi-layer Gradient Overlays (Reduced opacity for better visibility) */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: "radial-gradient(ellipse at center top, rgba(6, 28, 17, 0) 0%, rgba(6, 28, 17, 0.1) 40%, rgba(6, 28, 17, 0.3) 100%), linear-gradient(to bottom, rgba(6, 28, 17, 0.02) 0%, rgba(6, 28, 17, 0.15) 50%, rgba(6, 28, 17, 0.35) 100%)"
          }}
        />

        {/* Animated Golden Light Beams */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              opacity: [0.05, 0.15, 0.05],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]"
            style={{
              background: "radial-gradient(ellipse at center, rgba(197, 160, 89, 0.15) 0%, rgba(197, 160, 89, 0.05) 30%, transparent 70%)"
            }}
          />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#c5a059]/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Outer Tropical Borders / Filigree Frames */}
        <div className="absolute inset-0 pointer-events-none z-20">
          {/* Left Decorative icons */}
          <div className="absolute left-0 bottom-0 top-0 w-32 hidden xl:flex flex-col justify-between py-12 px-6 opacity-30 text-[#c5a059]">
            <Compass className="w-8 h-8 rotate-45" />
            <Award className="w-8 h-8" />
            <Shield className="w-8 h-8" />
          </div>

          {/* Right Decorative icons */}
          <div className="absolute right-0 bottom-0 top-0 w-32 hidden xl:flex flex-col justify-between py-12 px-6 opacity-30 text-[#c5a059] items-end">
            <Shield className="w-8 h-8" />
            <Award className="w-8 h-8" />
            <Compass className="w-8 h-8 -rotate-45" />
          </div>
        </div>

        {/* Hero Content Area */}
        <div className="relative z-30 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">

          {/* Enhanced Premium Glass Morphism Plaque */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative p-10 md:p-16 mb-12 rounded-3xl overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, rgba(15, 81, 50, 0.4) 0%, rgba(10, 48, 26, 0.6) 50%, rgba(5, 26, 14, 0.8) 100%)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "2px solid transparent",
              backgroundImage: "linear-gradient(135deg, rgba(15, 81, 50, 0.4), rgba(5, 26, 14, 0.8)), linear-gradient(135deg, #c5a059, #d4af6a, #c5a059)",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
              boxShadow: "0 30px 90px rgba(0, 0, 0, 0.8), 0 0 80px rgba(197, 160, 89, 0.15), inset 0 1px 2px rgba(255, 255, 255, 0.1)"
            }}
          >
            {/* Animated Border Glow */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: "linear-gradient(135deg, transparent, rgba(197, 160, 89, 0.2), transparent)",
                filter: "blur(20px)"
              }}
              animate={{
                rotate: [0, 360]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />

            {/* Inner Decorative Border */}
            <div className="absolute inset-4 border border-[#c5a059]/20 rounded-2xl pointer-events-none">
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#c5a059]" />
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-[#c5a059]" />
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-[#c5a059]" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#c5a059]" />
            </div>

            {/* Premium Compass Rose Icon */}
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="mb-6 text-[#c5a059] flex justify-center"
            >
              <svg className="w-20 h-20 drop-shadow-2xl" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="0.5">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
                <path d="M12 2L12.5 10.5L12 12M22 12L13.5 11.5L12 12M12 22L11.5 13.5L12 12M2 12L10.5 12.5L12 12" strokeLinecap="round" strokeWidth="1.5" />
                <path d="M17.657 6.343L12.707 11.293L12 12M17.657 17.657L12.707 12.707L12 12M6.343 17.657L11.293 12.707L12 12M6.343 6.343L11.293 11.293L12 12" strokeLinecap="round" strokeWidth="0.5" opacity="0.6" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </motion.div>

            {/* Main Title Section with Elephants */}
            <div className="flex items-center justify-center space-x-8 mb-8">
              <motion.div
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="hidden sm:block text-[#c5a059] opacity-80 transform scale-x-[-1] cursor-pointer"
              >
                <svg className="w-14 h-14 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.5 10c.8 0 1.5-.7 1.5-1.5S19.3 7 18.5 7s-1.5.7-1.5 1.5.7 1.5 1.5 1.5zm-5.7 3.5c-.7 0-1.3.6-1.3 1.3s.6 1.3 1.3 1.3c.7 0 1.3-.6 1.3-1.3s-.6-1.3-1.3-1.3zM22 10.5C22 5.3 17.7 1 12.5 1S3 5.3 3 10.5c0 1.5.4 3 1.1 4.3C2.8 16 2 17.9 2 20c0 1.7 1.3 3 3 3h14c1.7 0 3-1.3 3-3 0-2.1-.8-4-2.1-5.2.7-1.3 1.1-2.8 1.1-4.3zm-3 8.5c0 .6-.4 1-1 1s-1-.4-1-1v-2c0-.6.4-1 1-1s1 .4 1 1v2zm-4 1c0 .6-.4 1-1 1s-1-.4-1-1v-4c0-.6.4-1 1-1s1 .4 1 1v4zm-4 0c0 .6-.4 1-1 1s-1-.4-1-1v-4c0-.6.4-1 1-1s1 .4 1 1v4zm-3-1c0 .6-.4 1-1 1s-1-.4-1-1v-2c0-.6.4-1 1-1s1 .4 1 1v2z" />
                </svg>
              </motion.div>

              {/* Title with Enhanced Typography */}
              <div className="text-center space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="font-cinzel text-xs md:text-base text-[#c5a059] tracking-[0.5em] font-bold uppercase block mb-3 drop-shadow-md">
                    {getLabel("collection")}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                  className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/80 tracking-[0.08em] leading-tight"
                  style={{
                    textShadow: "0 4px 20px rgba(197, 160, 89, 0.3), 0 2px 4px rgba(0, 0, 0, 0.8)"
                  }}
                >
                  {getLabel("heroTitle")}
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex items-center justify-center space-x-4"
                >
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c5a059]" />
                  <span className="font-marcellus text-sm md:text-xl text-[#c5a059] tracking-[0.6em] uppercase">
                    SRI LANKA
                  </span>
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c5a059]" />
                </motion.div>
              </div>

              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="hidden sm:block text-[#c5a059] opacity-80 cursor-pointer"
              >
                <svg className="w-14 h-14 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.5 10c.8 0 1.5-.7 1.5-1.5S19.3 7 18.5 7s-1.5.7-1.5 1.5.7 1.5 1.5 1.5zm-5.7 3.5c-.7 0-1.3.6-1.3 1.3s.6 1.3 1.3 1.3c.7 0 1.3-.6 1.3-1.3s-.6-1.3-1.3-1.3zM22 10.5C22 5.3 17.7 1 12.5 1S3 5.3 3 10.5c0 1.5.4 3 1.1 4.3C2.8 16 2 17.9 2 20c0 1.7 1.3 3 3 3h14c1.7 0 3-1.3 3-3 0-2.1-.8-4-2.1-5.2.7-1.3 1.1-2.8 1.1-4.3zm-3 8.5c0 .6-.4 1-1 1s-1-.4-1-1v-2c0-.6.4-1 1-1s1 .4 1 1v2zm-4 1c0 .6-.4 1-1 1s-1-.4-1-1v-4c0-.6.4-1 1-1s1 .4 1 1v4zm-4 0c0 .6-.4 1-1 1s-1-.4-1-1v-4c0-.6.4-1 1-1s1 .4 1 1v4zm-3-1c0 .6-.4 1-1 1s-1-.4-1-1v-2c0-.6.4-1 1-1s1 .4 1 1v2z" />
                </svg>
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-4 text-sm md:text-base text-white/90 max-w-2xl mx-auto font-marcellus leading-relaxed px-4"
              style={{
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.8)"
              }}
            >
              {getLabel("heroDesc")}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="mt-8 h-px w-32 mx-auto bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"
            />
          </motion.div>

          {/* PREMIUM ANIMATED CTA BUTTON */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openInquiryModal("General Day Excursions Package")}
            className="relative group px-12 py-6 rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(15, 81, 50, 0.9) 0%, rgba(26, 107, 64, 0.9) 50%, rgba(15, 81, 50, 0.9) 100%)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 0 40px rgba(197, 160, 89, 0.5), 0 20px 60px rgba(0, 0, 0, 0.6), inset 0 1px 2px rgba(255, 255, 255, 0.2)"
            }}
          >
            {/* Animated Border */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                padding: "2px",
                background: "linear-gradient(135deg, #c5a059, #d4af6a, #c5a059, #d4af6a)",
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
              animate={{
                backgroundPosition: ["0% 0%", "200% 200%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Glowing Shimmer Effect */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)"
              }}
              animate={{
                x: ["-100%", "200%"]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Button Content */}
            <div className="relative flex flex-col items-center justify-center space-y-2">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <Compass className="w-5 h-5 text-[#c5a059]" />
                </motion.div>
                <span className="font-cinzel text-base md:text-xl font-black tracking-[0.15em] text-white drop-shadow-lg">
                  {getLabel("bookMainBtn")}
                </span>
              </div>
              <span className="font-marcellus text-xs md:text-sm text-[#c5a059] font-semibold tracking-wide">
                {getLabel("bookMainSub")}
              </span>
            </div>

            {/* Glow Effect on Hover */}
            <motion.div
              className="absolute -inset-1 bg-[#c5a059] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
              style={{ zIndex: -1 }}
            />
          </motion.button>

          {/* Subtle scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            onClick={() => scrollToSection("excursions-grid")}
            className="mt-12 cursor-pointer flex flex-col items-center text-[#c5a059]/60 hover:text-[#c5a059] transition-colors"
          >
            <span className="text-[10px] tracking-[0.3em] font-semibold uppercase mb-2">{getLabel("exploreBtn")}</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>

        </div>
      </section>

      {/* ─── VALUE PROPOSITIONS / WHY US ──────────────────────────────────── */}
      <section className="py-16 bg-[#092918] border-y border-[#c5a059]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            <div className="flex flex-col items-center p-6 rounded-xl border border-[#c5a059]/10 bg-[#061c11]/40">
              <div className="w-12 h-12 rounded-full border border-[#c5a059]/40 flex items-center justify-center mb-4 text-[#c5a059] bg-[#0f5132]/35">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-[#c5a059] mb-2">{getLabel("prop1Title")}</h3>
              <p className="text-xs text-white/70 font-marcellus">{getLabel("prop1Desc")}</p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-xl border border-[#c5a059]/10 bg-[#061c11]/40">
              <div className="w-12 h-12 rounded-full border border-[#c5a059]/40 flex items-center justify-center mb-4 text-[#c5a059] bg-[#0f5132]/35">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-[#c5a059] mb-2">{getLabel("prop2Title")}</h3>
              <p className="text-xs text-white/70 font-marcellus">{getLabel("prop2Desc")}</p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-xl border border-[#c5a059]/10 bg-[#061c11]/40">
              <div className="w-12 h-12 rounded-full border border-[#c5a059]/40 flex items-center justify-center mb-4 text-[#c5a059] bg-[#0f5132]/35">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-[#c5a059] mb-2">{getLabel("prop3Title")}</h3>
              <p className="text-xs text-white/70 font-marcellus">{getLabel("prop3Desc")}</p>
            </div>

          </div>
        </div>
      </section>

      {/* ─── EXCURSION HIGHLIGHTS GRID ───────────────────────────────────── */}
      <section id="excursions-grid" className="py-24 bg-[#0a2f1c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-16">
            <span className="font-marcellus text-xs text-[#c5a059] tracking-[0.35em] uppercase block mb-3">{getLabel("curatedTag")}</span>
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-white tracking-wider">
              {getLabel("sectionTitle")}
            </h2>
            <div className="w-24 h-0.5 bg-[#c5a059] mx-auto mt-4" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {excursionPackages.map((pkg, idx) => {
              const localizedTitle = getLocalizedValue(pkg, "title", language);
              const localizedDuration = getLocalizedValue(pkg, "duration", language);
              const localizedHighlights = getLocalizedValue(pkg, "highlights", language) || [];
              const localizedIncludes = getLocalizedValue(pkg, "includes", language) || [];

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="rounded-xl overflow-hidden border border-[#c5a059]/30 flex flex-col justify-between"
                  style={{
                    background: "linear-gradient(180deg, #0b3c22 0%, #062414 100%)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
                  }}
                >
                  {/* Image Container with Carousel and click-to-preview */}
                  <div className="relative h-48 md:h-64 overflow-hidden group">
                    <PackageImageCarousel
                      images={pkg.images}
                      title={localizedTitle}
                      onImageClick={(imgIdx) => handleImageClick(pkg.images, imgIdx, localizedTitle)}
                    />

                    {/* Floating Badge (Duration) */}
                    <div className="absolute top-4 right-4 bg-[#c5a059] text-[#061c11] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded font-marcellus border border-[#c5a059] z-10">
                      {localizedDuration}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 md:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-cinzel text-base md:text-lg lg:text-xl font-bold text-[#c5a059] mb-3 md:mb-4 min-h-[48px] md:min-h-[56px] flex items-center">
                        {localizedTitle}
                      </h3>

                      {/* Highlights list */}
                      <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                        <span className="text-[9px] md:text-[10px] font-semibold tracking-wider text-white/50 uppercase block font-marcellus">{getLabel("highlightsLabel")}</span>
                        {localizedHighlights.map((item: string, index: number) => (
                          <div key={index} className="flex items-start space-x-2">
                            <span className="text-[#c5a059] text-xs md:text-sm mt-0.5">✦</span>
                            <p className="text-[11px] md:text-xs text-white/85 leading-relaxed font-marcellus">{item}</p>
                          </div>
                        ))}
                      </div>

                      {/* Includes tag list */}
                      <div className="border-t border-[#c5a059]/10 pt-3 md:pt-4 mb-4 md:mb-6">
                        <span className="text-[9px] md:text-[10px] font-semibold tracking-wider text-white/50 uppercase block mb-2 font-marcellus">{getLabel("includedLabel")}</span>
                        <div className="flex flex-wrap gap-1 md:gap-1.5">
                          {localizedIncludes.map((inc: string, i: number) => (
                            <span key={i} className="text-[8px] md:text-[9px] px-1.5 md:px-2 py-0.5 rounded bg-[#0f5132]/40 text-[#c5a059] border border-[#c5a059]/20 font-marcellus">
                              ✓ {inc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <button
                      onClick={() => openInquiryModal(localizedTitle)}
                      className="w-full py-2.5 md:py-3 rounded-lg border border-[#c5a059] hover:bg-[#c5a059] text-white hover:text-[#061c11] font-semibold text-[10px] md:text-xs tracking-widest uppercase transition-all duration-300 font-marcellus bg-[#0f5132]/30"
                    >
                      {getLabel("bookCardBtn")}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── INSTANT INQUIRY SECTION ──────────────────────────────────────── */}
      <section className="py-16 bg-[#061c11] border-t border-[#c5a059]/30 relative overflow-hidden">
        {/* Decorative Light effect */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-amber-500/5 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-12 rounded-2xl border border-[#c5a059]/40 bg-gradient-to-r from-[#0b3c22] to-[#062414] shadow-2xl">

            <div className="flex-1 text-center md:text-left">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#c5a059] uppercase block mb-2 font-marcellus">{getLabel("customTag")}</span>
              <h3 className="font-cinzel text-xl md:text-2xl font-bold text-white mb-3">
                {getLabel("customTitle")}
              </h3>
              <p className="text-xs md:text-sm text-white/70 max-w-2xl font-marcellus leading-relaxed">
                {getLabel("customDesc")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openInquiryModal("Custom Itinerary Excursion")}
                className="px-8 py-3.5 rounded-lg font-bold text-xs tracking-wider uppercase font-marcellus text-white bg-[#0f5132] border border-[#c5a059] hover:bg-[#c5a059] hover:text-[#061c11] transition-all duration-300 shadow-md"
              >
                {getLabel("inquireBtn")}
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/94717922356?text=Hello%20PrimeCarbar%20Travels!%20I%20would%20like%20to%20customize%20a%20private%20day%20excursion%20package."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-lg font-bold text-xs tracking-wider uppercase font-marcellus text-[#061c11] bg-[#c5a059] border border-[#c5a059] hover:bg-[#c5a059]/90 transition-all duration-300 flex items-center justify-center space-x-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{getLabel("whatsappBtn")}</span>
              </motion.a>
            </div>

          </div>
        </div>
      </section>

      {/* ─── INQUIRY / BOOKING MODAL FORM ─────────────────────────────────── */}
      <AnimatePresence>
        {isFormModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl rounded-2xl border border-[#c5a059] p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl z-10"
              style={{
                background: "linear-gradient(135deg, #0b3c22 0%, #062414 100%)"
              }}
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setIsFormModalOpen(false)}
                  className="text-white/60 hover:text-white p-1 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Header */}
              <div className="text-center mb-6">
                <span className="font-marcellus text-[10px] text-[#c5a059] tracking-widest block uppercase mb-1">{getLabel("reserve")}</span>
                <h3 className="font-cinzel text-xl md:text-2xl font-bold text-white">
                  {getLabel("modalTitle")}
                </h3>
                {formData.selectedPackage && (
                  <p className="text-xs text-[#c5a059] mt-2 font-marcellus">
                    {getLabel("requesting")}: {formData.selectedPackage}
                  </p>
                )}
                <div className="w-16 h-0.5 bg-[#c5a059]/40 mx-auto mt-3" />
              </div>

              {/* Form fields */}
              {emailStatus === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 bg-[#c5a059]/20 text-[#c5a059] rounded-full flex items-center justify-center mb-4 border border-[#c5a059]/40"
                  >
                    <Check className="w-8 h-8" />
                  </motion.div>
                  <h3 className="font-cinzel text-xl font-bold text-white mb-2">Inquiry Sent Successfully!</h3>
                  <p className="font-marcellus text-sm text-white/70 max-w-sm">
                    Your request has been sent to our team. We will get back to you at {formData.email} as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{getLabel("fullName")}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/80 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{getLabel("email")}</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. name@email.com"
                        className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/80 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{getLabel("phone")}</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +1 234 567 890"
                        className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/80 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{getLabel("prefDate")}</label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/80 border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{t.servicesPage.paxSelect}</label>
                      <select
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11] border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                          <option key={n} value={n} className="bg-[#062414]">{n} {n > 1 ? getLabel("travelersText") : getLabel("travelerText")}</option>
                        ))}
                        <option value="10+" className="bg-[#062414]">{getLabel("groupText")}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{getLabel("selectedPackageLabel")}</label>
                    <select
                      name="selectedPackage"
                      value={formData.selectedPackage}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11] border border-[#c5a059]/40 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                    >
                      <option value="" className="bg-[#062414]">Select a Package</option>
                      {excursionPackages.map(pkg => {
                        const localTitle = getLocalizedValue(pkg, "title", language);
                        return (
                          <option key={pkg.id} value={localTitle} className="bg-[#062414]">{localTitle}</option>
                        );
                      })}
                      <option value="Custom Itinerary Excursion" className="bg-[#062414]">Customized / Multiple Packages</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-[#c5a059] uppercase tracking-wider mb-1 font-marcellus">{getLabel("specialRequests")}</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={getLabel("placeholderSpecial")}
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-[#061c11]/80 border border-[#c5a059]/40 text-white placeholder-white/30 focus:outline-none focus:border-[#c5a059] transition-all resize-none"
                    />
                  </div>

                  <div className="flex flex-col space-y-3 pt-2">
                    {/* WhatsApp Submit Button */}
                    <motion.button
                      type="submit"
                      data-submit-type="whatsapp"
                      disabled={emailStatus === "submitting"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-lg font-bold text-sm tracking-wider uppercase font-marcellus text-[#061c11] bg-[#c5a059] hover:bg-[#c5a059]/90 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{getLabel("sendWhatsapp")}</span>
                    </motion.button>

                    {/* Email Submit Button */}
                    <motion.button
                      type="submit"
                      data-submit-type="email"
                      disabled={emailStatus === "submitting"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-lg font-bold text-sm tracking-wider uppercase font-marcellus border-2 bg-transparent hover:bg-[#c5a059]/10 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
                      style={{
                        borderColor: "#c5a059",
                        color: "#c5a059"
                      }}
                    >
                      {emailStatus === "submitting" ? (
                        <Loader2 className="w-4 h-4 animate-spin" style={{ color: "#c5a059" }} />
                      ) : (
                        <Mail className="w-4 h-4" style={{ color: "#c5a059" }} />
                      )}
                      <span style={{ color: "#c5a059" }}>
                        {emailStatus === "submitting" ? "Sending..." : getLabel("sendEmail")}
                      </span>
                    </motion.button>
                  </div>
                </form>
              )}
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
