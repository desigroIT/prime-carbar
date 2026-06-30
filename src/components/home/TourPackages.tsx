"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Calendar, MapPin, ChevronRight as ArrowRight } from "lucide-react";
import Link from "next/link";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useTourPackages } from "@/hooks/useTourPackages";

export default function TourPackages() {
  const { t } = useLanguage();
  const { convertPrice } = useCurrency();
  const { tourPackages, servicePackages, config, loading } = useTourPackages();
  const [imageSlides, setImageSlides] = useState<{ [key: string]: number }>({});

  const allCards = [
    ...tourPackages,
    ...servicePackages
  ];

  // Auto-rotate mini image sliders
  useEffect(() => {
    if (allCards.length === 0) return;
    const interval = setInterval(() => {
      setImageSlides((prev) => {
        const next: { [key: string]: number } = {};
        allCards.forEach((pkg) => {
          const current = prev[pkg.id] || 0;
          const len = pkg.images && pkg.images.length ? pkg.images.length : 1;
          next[pkg.id] = (current + 1) % len;
        });
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [tourPackages, servicePackages]);

  if (loading) {
    return (
      <div className="py-24 bg-white text-center">
        <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p
            className="text-sm font-semibold tracking-widest mb-3 uppercase"
            style={{ color: themeConfig.colors.primary }}
          >
            {config.startText || t.packages.title}
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-gray-900">
            {config.heading || "Awesome Tour Packages & Services"}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {config.subTexts || "Explore our curated round tours, day trips, and premium transport options for your ideal Sri Lankan vacation."}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allCards.map((pkg, idx) => {
            const currentImageIndex = imageSlides[pkg.id] || 0;
            const price = convertPrice(pkg.price?.from || 0);

            // Determine Duration Text
            let durationText = `${pkg.duration?.days || 0} ${t.packages.days} / ${pkg.duration?.nights || 0} ${t.packages.nights}`;
            if (pkg.greenCardText) {
              durationText = pkg.greenCardText;
            } else if (pkg.isService) {
              if (pkg.slug === "airport-transfers") {
                durationText = "24/7 Service";
              } else if (pkg.slug === "day-excursions") {
                durationText = "Full Day Excursion";
              } else if (pkg.slug === "shore-excursions") {
                durationText = "Shore Excursion";
              }
            }

            // Determine links
            const detailLink = pkg.isService ? (pkg.href || `/services/${pkg.slug}`) : `/tours/${pkg.slug}`;
            const bookLink = pkg.isService ? (pkg.href || `/services/${pkg.slug}`) : `/tours/${pkg.slug}?action=book`;

            const imageSrc = pkg.images && pkg.images[currentImageIndex]
              ? pkg.images[currentImageIndex]
              : "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800";

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{
                  y: -12,
                  borderColor: themeConfig.colors.secondary,
                  boxShadow: `0 20px 30px rgba(28, 46, 36, 0.15)`,
                }}
                className="rounded-2xl overflow-hidden bg-white border border-gray-100 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Slider */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={pkg.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />

                  {/* Duration Badge */}
                  <div
                    className="absolute top-4 left-4 px-4 py-2 rounded-full text-white font-semibold text-xs tracking-wider uppercase backdrop-blur-sm flex items-center gap-2"
                    style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
                  >
                    <Calendar className="w-4 h-4" />
                    {durationText}
                  </div>

                  {/* Image Indicators */}
                  {pkg.images && pkg.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
                      {pkg.images.map((_: any, idx: number) => (
                        <div
                          key={idx}
                          className={`h-1 rounded-full transition-all ${idx === currentImageIndex ? "w-6 bg-white" : "w-1 bg-white/50"
                            }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[56px] flex items-center">
                      {pkg.title}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(pkg.rating || 5) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {pkg.rating || 5.0} ({pkg.reviews || 0} reviews)
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{pkg.description}</p>

                    {/* Destinations */}
                    {pkg.destinations && pkg.destinations.length > 0 && (
                      <div className="flex items-start gap-2 mb-4">
                        <MapPin className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: themeConfig.colors.primary }} />
                        <p className="text-sm text-gray-600">
                          {pkg.destinations.slice(0, 3).join(", ")}
                          {pkg.destinations.length > 3 && ` +${pkg.destinations.length - 3} more`}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="border-t border-gray-100 pt-5 mt-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Link href={detailLink}>
                        <button
                          className="w-full px-4 py-3 rounded-lg font-bold text-xs tracking-wider uppercase text-center transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-95 flex items-center justify-center gap-1.5"
                          style={{ backgroundColor: "rgba(255, 255, 255, 1)", color: themeConfig.colors.primary, border: `1.5px solid ${themeConfig.colors.primary}` }}
                        >
                          {pkg.button1Text || t.packages.readMore}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </Link>
                      <Link href={bookLink}>
                        <button
                          className="w-full px-4 py-3 rounded-lg font-bold bg-[#e9c46a] hover:bg-[#dfb15b] transition-all hover:shadow-lg text-xs tracking-wider uppercase flex items-center justify-center gap-2"
                          style={{ color: "#000000", fontWeight: "bold" }}
                        >
                          {pkg.button2Text || t.packages.bookNow}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/tours">
            <button
              className="claymorphic px-8 py-4 rounded-full font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all"
              style={{ background: "linear-gradient(145deg, #e9c46a, #dfb15b)", color: "#000000" }}
            >
              View All Tour Packages
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

