"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Waves, Palmtree, Sunset, Fish } from "lucide-react";
import Link from "next/link";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { db } from "@/config/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import OutboundInquiryModal from "./OutboundInquiryModal";

export default function MaldivesBanner() {
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);

  const [dbOutbound, setDbOutbound] = useState<any>(null);
  const [loaded, setLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "outbound", "config"), (docSnap) => {
      if (docSnap.exists()) {
        setDbOutbound(docSnap.data());
      }
      setLoaded(true);
    }, (error) => {
      console.error("Outbound fetch error:", error);
      setLoaded(true);
    });

    return () => unsub();
  }, []);

  // If explicitly disabled in Firestore, hide the section completely
  if (loaded && dbOutbound && dbOutbound.enabled === false) {
    return null;
  }

  // Bind values with fallbacks
  const bgImage = dbOutbound?.bgImage || "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1920&q=80";
  const imageOne = dbOutbound?.imageOne || "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600";
  const imageTwo = dbOutbound?.imageTwo || "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500";
  const heading = dbOutbound?.heading || t.maldivesSection.explore;
  const countryName = dbOutbound?.countryName || t.maldivesSection.title;
  const description = dbOutbound?.description || t.maldivesSection.description;
  const badgeNumber = dbOutbound?.badgeNumber || "26";
  const badgeText = dbOutbound?.badgeText || t.maldivesSection.atollsToExplore;
  const buttonText = dbOutbound?.buttonText || t.maldivesSection.explorePackages;

  const highlights = dbOutbound?.highlights || [
    t.maldivesSection.crystalWaters,
    t.maldivesSection.privateIslands,
    t.maldivesSection.marineLife,
    t.maldivesSection.luxuryResorts
  ];

  const iconsList = [Waves, Palmtree, Fish, Sunset];

  return (
    <section id="maldives" className="relative min-h-[600px] lg:h-[600px] py-16 lg:py-0 flex items-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${bgImage})`,
          }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${themeConfig.colors.primaryAlpha} 0%, rgba(26, 54, 93, 0.7) 100%)`,
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full container-custom flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glassmorphic-dark rounded-3xl p-8 md:p-12">
              <p className="text-sm font-semibold tracking-widest mb-3 text-white/80 uppercase">
                {heading}
              </p>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                {countryName}
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                {description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {highlights.map((hl: string, idx: number) => {
                  const Icon = iconsList[idx % iconsList.length];
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white font-medium">{hl}</span>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="claymorphic px-8 py-4 rounded-full text-white font-semibold hover:scale-105 transition-transform"
                style={{ backgroundColor: themeConfig.colors.secondary }}
              >
                {buttonText}
              </button>
            </div>
          </motion.div>

          {/* Right: Organic Shape Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full h-[500px]">
              {/* Main Image with Organic Shape */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.4 }}
                className="absolute top-0 right-0 w-80 h-80 rounded-[40%_60%_70%_30%/60%_30%_70%_40%] overflow-hidden shadow-2xl"
              >
                <img
                  src={imageOne}
                  alt={`${countryName} main`}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Secondary Image */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 left-0 w-64 h-64 rounded-[60%_40%_30%_70%/40%_60%_40%_60%] overflow-hidden shadow-2xl"
              >
                <img
                  src={imageTwo}
                  alt={`${countryName} secondary`}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-2xl z-10"
              >
                <div className="text-center">
                  <div
                    className="text-4xl font-bold mb-1"
                    style={{ color: themeConfig.colors.textLight }}
                  >
                    {badgeNumber}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">{badgeText}</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <OutboundInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageName={countryName}
      />
    </section>
  );
}
