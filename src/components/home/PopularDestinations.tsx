"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";
import Link from "next/link";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { destinations } from "@/config/destinations";
import ImageWithShimmer from "@/components/ui/ImageWithShimmer";
import { db } from "@/config/firebase";
import { doc, onSnapshot, collection } from "firebase/firestore";
import { useEffect } from "react";

const defaultCategories = [
  { id: "cultural", label: "Cultural Triangle" },
  { id: "beach", label: "Beaches" },
  { id: "hill-country", label: "Hill Country" },
  { id: "adventure", label: "Adventure" },
];

export default function PopularDestinations() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedDestination, setExpandedDestination] = useState<string | null>(null);

  const [dbConfig, setDbConfig] = useState<any>({});
  const [dbDestinations, setDbDestinations] = useState<any[]>([]);

  useEffect(() => {
    const unsubConfig = onSnapshot(doc(db, "destinations", "config"), (docSnap) => {
      if (docSnap.exists()) {
        setDbConfig(docSnap.data());
      }
    }, (error) => console.error("Frontend config fetch error:", error));

    const unsubDests = onSnapshot(collection(db, "destinations"), (querySnap) => {
      const list: any[] = [];
      querySnap.forEach((docSnap) => {
        if (docSnap.id !== "config") {
          list.push({ id: docSnap.id, ...docSnap.data() });
        }
      });
      setDbDestinations(list);
    }, (error) => console.error("Frontend list fetch error:", error));

    return () => {
      unsubConfig();
      unsubDests();
    };
  }, []);

  const currentHeading = dbConfig.heading || "EXPLORE SRI LANKA";
  const currentTitle = dbConfig.title || t.destinations.title;
  const currentSubtitle = dbConfig.subtitle || t.destinations.subtitle;

  const activeCategories = [
    { id: "all", label: "All Destinations" },
    ...(dbConfig.categories || defaultCategories)
  ];

  const showDefaults = dbConfig.showDefaults ?? false;
  let activeDestinations = dbDestinations.length > 0 ? dbDestinations : destinations;
  if (showDefaults && dbDestinations.length > 0) {
    const dbSlugs = new Set(dbDestinations.map(d => d.slug || d.id));
    const uniqueDefaults = destinations.filter(d => !dbSlugs.has(d.slug || d.id));
    activeDestinations = [...uniqueDefaults, ...dbDestinations];
  }

  const filteredDestinations =
    selectedCategory === "all"
      ? activeDestinations
      : activeDestinations.filter((dest) => dest.category === selectedCategory);

  return (
    <section className="py-12 md:py-20 lg:py-24" style={{ backgroundColor: themeConfig.colors.lightBg }}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <p
            className="text-sm font-semibold tracking-widest mb-3"
            style={{ color: themeConfig.colors.secondary }}
          >
            {currentHeading}
          </p>
          <h2 className="heading-section mb-4" style={{ color: themeConfig.colors.textDark }}>
            {currentTitle}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{currentSubtitle}</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12"
        >
          {activeCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-full transition-all text-xs md:text-base ${
                selectedCategory === category.id
                  ? "shadow-lg font-bold"
                  : "bg-white text-gray-700 hover:shadow-md font-medium"
              }`}
              style={{
                backgroundColor:
                  selectedCategory === category.id ? "#e9c46a" : undefined,
                color:
                  selectedCategory === category.id ? "#000000" : undefined,
              }}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bento-grid"
          >
            {filteredDestinations.map((destination, index) => {
              const isExpanded = expandedDestination === destination.id;
              
              // Assign specific bento layout classes to form a perfectly packed grid ending on a flat bottom line on desktop (3 columns)
              const getBentoClass = (idx: number) => {
                switch (idx) {
                  case 0:
                  case 6:
                    return "bento-item-large";
                  case 1:
                  case 5:
                  case 10:
                  case 11:
                  case 12:
                    return "bento-item-tall";
                  default:
                    return "";
                }
              };
              const bentoClass = getBentoClass(index);

              return (
                <motion.div
                  key={destination.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group ${bentoClass}`}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 image-zoom-hover">
                    <ImageWithShimmer
                      src={destination.homepageImage || destination.images?.[0] || "/aboutus/image1.jpg"}
                      alt={destination.name}
                      containerClassName="w-full h-full"
                      className="object-cover"
                    />
                  </div>

                  {/* Gradient Overlay */}
                  <div
                    className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(to top, ${themeConfig.colors.primaryAlpha} 0%, transparent 60%)`,
                    }}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end">
                    <motion.div
                      initial={false}
                      animate={{ y: isExpanded ? -20 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-3 h-3 md:w-4 md:h-4 text-white" />
                        <span className="text-xs md:text-sm text-white/90">
                          {(destination.placesCount !== undefined ? destination.placesCount : 10)} {t.destinations.placesToVisit}
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-white mb-2">
                        {destination.name}
                      </h3>
                      <p className="text-white/90 text-xs md:text-sm mb-3 md:mb-4 line-clamp-2">{destination.tagline}</p>

                      {/* Expandable Description - Hidden on mobile */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden hidden md:block"
                          >
                            <p className="text-white/80 text-sm mb-4 line-clamp-3">
                              {(destination.description || "").slice(0, 150)}...
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                        <Link href={`/destinations#${destination.slug}`} className="flex-1 sm:flex-initial">
                          <button
                            className="w-full sm:w-auto px-3 md:px-4 py-2 rounded-lg text-green-600 hover:bg-white/30 transition-all text-xs md:text-sm font-medium"
                           style={{ backgroundColor: themeConfig.colors.textLight }}
                         >
                            Read More
                          </button>
                        </Link>
                        <Link href={`/destinations#${destination.slug}`} className="flex-1 sm:flex-initial">
                          <button
                            className="w-full sm:w-auto px-3 md:px-4 py-2 rounded-lg font-bold bg-[#e9c46a] hover:bg-[#dfb15b] transition-all flex items-center justify-center gap-2 hover:gap-3 text-xs md:text-sm"
                            style={{ color: "#000000" }}
                          >
                            {t.destinations.exploreNow}
                            <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                          </button>
                        </Link>
                      </div>
                    </motion.div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-sm"
                    style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
                  >
                    {(destination.category || "cultural").replace("-", " ").toUpperCase()}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8 md:mt-12"
        >
          <Link href="/destinations">
            <button
              className="claymorphic px-6 md:px-8 py-3 md:py-4 rounded-full font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all text-sm md:text-base"
              style={{ background: "linear-gradient(145deg, #e9c46a, #dfb15b)", color: "#000000" }}
            >
              View All Destinations
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
