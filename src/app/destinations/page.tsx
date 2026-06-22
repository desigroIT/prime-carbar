"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageSquare, ExternalLink, Calendar, Check, Send } from "lucide-react";
import Link from "next/link";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { destinations } from "@/config/destinations";
import { themeConfig } from "@/config/themeConfig";
import ImageWithShimmer from "@/components/ui/ImageWithShimmer";
import { useLanguage } from "@/contexts/LanguageContext";
import { db } from "@/config/firebase";
import { collection, onSnapshot, doc } from "firebase/firestore";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function DestinationsPage() {
  const { t, language } = useLanguage();
  const [dbDestinations, setDbDestinations] = useState<any[]>([]);
  const [dbConfig, setDbConfig] = useState<any>({});

  useEffect(() => {
    const unsubConfig = onSnapshot(doc(db, "destinations", "config"), (docSnap) => {
      if (docSnap.exists()) {
        setDbConfig(docSnap.data());
      }
    }, (error) => console.error("Config fetch error:", error));

    const unsubDests = onSnapshot(collection(db, "destinations"), (querySnap) => {
      const list: any[] = [];
      querySnap.forEach((docSnap) => {
        if (docSnap.id !== "config") {
          list.push({ id: docSnap.id, ...docSnap.data() });
        }
      });
      setDbDestinations(list);
    }, (error) => {
      console.error("Destinations page fetch error:", error);
    });

    return () => {
      unsubConfig();
      unsubDests();
    };
  }, []);

  const showDefaults = dbConfig.showDefaults ?? false;
  let activeDestinations = dbDestinations.length > 0 ? dbDestinations : destinations;
  if (showDefaults && dbDestinations.length > 0) {
    const dbSlugs = new Set(dbDestinations.map(d => d.slug || d.id));
    const uniqueDefaults = destinations.filter(d => !dbSlugs.has(d.slug || d.id));
    activeDestinations = [...uniqueDefaults, ...dbDestinations];
  }

  const currentHeading = dbConfig.pageHeading || t.destinationsPage.exploreSriLanka || "Explore Sri Lanka";
  const currentTitle = dbConfig.pageTitle || t.destinationsPage.title || "Explore the Wonders of Sri Lanka";
  const currentSubtitle = dbConfig.pageSubtitle || t.destinationsPage.tagline || '"THE MOST BEAUTIFUL ISLAND IN THE WORLD" BY BIG 7 TRAVEL';
  const currentDescription = dbConfig.pageDescription || t.destinationsPage.description || "Discover Sri Lanka's most iconic destinations...";
  const currentBgImage = dbConfig.pageBgImage || "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1600";

  // Handle smooth scroll on initial hash load
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 300);
      }
    }
  }, []);

  const getLocalizedValue = (item: any, field: string, lang: string) => {
    if (lang !== "EN" && item.localized?.[lang]?.[field]) {
      return item.localized[lang][field];
    }
    return item[field];
  };

  const handleWhatsAppBooking = () => {
    const message = t.destinationsPage.whatsappMessage;
    window.open(`https://wa.me/94717922356?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <>
      <TopBar />
      <Navbar />

      {/* ─── HERO HEADER ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden py-24" style={{ paddingTop: "120px" }}>
        <div className="absolute inset-0 bg-[#0a180e]" />
        
        {/* Scenic Backdrop */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('${currentBgImage}')`,
            opacity: 0.3,
            filter: "brightness(0.65)"
          }}
        />

        <div className="absolute inset-0 pointer-events-none z-10"
          style={{ 
            background: "linear-gradient(to bottom, rgba(10, 24, 14, 0.2) 0%, rgba(10, 24, 14, 0.95) 100%)"
          }}
        />

        <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center mt-6">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase px-5 py-2.5 rounded-full mb-6 border"
              style={{ color: "#84b59f", borderColor: "rgba(132,181,159,0.4)", background: "rgba(132,181,159,0.1)" }}
            >
              {currentHeading}
            </span>

            <h1
              className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
              style={{ color: "#ffffff", fontFamily: "var(--font-heading)" }}
            >
              {currentTitle}
            </h1>

            <span
              className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase block mb-4"
              style={{ color: themeConfig.colors.secondary }}
            >
              {currentSubtitle}
            </span>

            <p className="text-sm md:text-base text-white/80 max-w-3xl mx-auto leading-relaxed">
              {currentDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── VERTICAL DESTINATIONS LIST ────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="container-custom space-y-24 md:space-y-36">
          {activeDestinations.map((dest: any, idx: number) => {
            const isEven = idx % 2 === 0;
            const destName = getLocalizedValue(dest, "name", language);
            const destTagline = getLocalizedValue(dest, "tagline", language);
            const destDescription = getLocalizedValue(dest, "description", language);
            const destHighlights = getLocalizedValue(dest, "highlights", language) as string[];

            return (
              <div
                key={dest.id}
                id={dest.slug}
                className="scroll-mt-24 border-b border-gray-100 pb-16 md:pb-24 last:border-b-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
                  
                  {/* Destination Info Column (Alternates side to side on large displays) */}
                  <div className={`lg:col-span-6 space-y-4 ${!isEven ? "lg:order-last" : ""}`}>
                    <div className="flex items-center gap-2">
                      <span className="h-0.5 w-6" style={{ backgroundColor: themeConfig.colors.primary }} />
                      <span className="text-xs font-bold tracking-widest uppercase text-gray-400">
                        {t.destinationsPage.destinationLabel}
                      </span>
                    </div>

                    <h2 
                      className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase"
                      style={{ color: "#1a3322", fontFamily: "var(--font-heading)" }}
                    >
                      {destName}
                    </h2>

                    <h3 
                      className="text-sm md:text-base font-bold tracking-wide"
                      style={{ color: themeConfig.colors.primary }}
                    >
                      {destTagline}
                    </h3>

                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                      {destDescription}
                    </p>

                    {/* Highlights list */}
                    <div className="pt-2">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">
                        {t.destinationsPage.highlightsLabel}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(destHighlights || []).map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: themeConfig.colors.primary }} />
                            <span className="text-xs text-gray-700 font-medium leading-normal">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 2x2 Image Grid Column */}
                  <div className="lg:col-span-6">
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      {(dest.images || []).slice(0, 4).map((imgUrl: string, imgIdx: number) => (
                        <div 
                           key={imgIdx} 
                           className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm hover:shadow-md group transition-all duration-300"
                        >
                          <ImageWithShimmer
                            src={imgUrl || "/aboutus/image1.jpg"}
                            alt={`${destName} view ${imgIdx + 1}`}
                            containerClassName="w-full h-full"
                            className="transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── BOTTOM STICKY CALL TO ACTION BAR ─────────────────────────────── */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="container-custom text-center max-w-xl mx-auto space-y-6">
          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900">
            {t.destinationsPage.readyToPlan}
          </h3>
          <p className="text-sm text-gray-600">
            {t.destinationsPage.ctaSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <button
              onClick={handleWhatsAppBooking}
              className="px-8 py-3.5 rounded-xl text-white font-bold text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              style={{ backgroundColor: themeConfig.colors.primary }}
            >
              <Send className="w-4 h-4" />
              {t.packages.bookNow || "Book Now"}
            </button>
            <a
              href="https://eta.gov.lk/slvisa/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl border-2 font-bold text-sm tracking-wider uppercase transition-all hover:bg-gray-50 flex items-center justify-center gap-2"
              style={{ borderColor: themeConfig.colors.primary, color: themeConfig.colors.primary }}
            >
              {t.common.applyVisa || "Apply for Visa (ETA)"}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
