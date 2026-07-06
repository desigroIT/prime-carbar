"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { db } from "@/config/firebase";
import { collection, onSnapshot } from "firebase/firestore";

const galleryImages = [
  "image1.jpeg",
  "image2.jpeg",
  "image3.jpeg",
  "image4.jpeg",
  "image5.jpeg",
  "image6.jpeg",
  "image06.jpeg",
  "image7.jpeg",
  "image8.jpeg",
  "image9.jpeg",
  "image10.jpeg",
  "image11.jpeg",
  "image12.jpeg",
  "image13.jpeg",
  "image14.jpeg",
  "image15.jpeg",
  "image16.jpeg",
  "image17.jpeg",
  "image18.jpeg",
  "image19.jpeg",
  "image20.jpeg",
  "image21.jpeg",
  "image22.jpeg",
  "image23.jpeg",
  "image24.jpeg",
  "image25.jpeg",
  "image26.jpeg",
  "image27.jpeg",
  "image28.jpeg",
  "image29.jpeg",
  "image30.jpeg",
  "image31.jpeg",
  "image32.jpeg",
  "image33.jpeg",
  "image34.jpeg",
  "image35.jpeg",
  "image36.jpeg",
  "image37.jpeg",
  "image38.jpeg",
  "image39.jpeg",
  "image40.jpeg",
  "image41.jpeg",
  "image42.jpeg",
  "image43.jpeg",
  "image44.jpeg",
  "image45.jpeg",
  "image46.jpeg",
  "image47.jpeg",
  "image48.jpeg",
  "image49.jpeg",
  "image51.jpeg",
  "image52.jpeg"
];


export default function ImageGallery() {
  const [showDefaults, setShowDefaults] = useState(true);
  const [customImages, setCustomImages] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Firestore collection subscription
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "gallery"), (snapshot) => {
      const list: string[] = [];
      let defaultsVal = true;
      const rawItems: { imageUrl: string; createdAt: number }[] = [];

      snapshot.forEach((docSnap) => {
        if (docSnap.id === "config") {
          defaultsVal = docSnap.data().showDefaults !== false;
        } else {
          const data = docSnap.data();
          if (data.imageUrl) {
            rawItems.push({
              imageUrl: data.imageUrl,
              createdAt: data.createdAt || 0
            });
          }
        }
      });

      rawItems.sort((a, b) => b.createdAt - a.createdAt);
      setCustomImages(rawItems.map(item => item.imageUrl));
      setShowDefaults(defaultsVal);
    }, (error) => {
      console.error("Failed to fetch gallery from Firestore:", error);
    });

    return () => unsub();
  }, []);

  // Determine active images array
  const activeImages = showDefaults || customImages.length === 0 
    ? galleryImages.map(img => `/gallery/${encodeURIComponent(img)}`)
    : customImages;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => 
          prev !== null ? (prev - 1 + activeImages.length) % activeImages.length : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => 
          prev !== null ? (prev + 1) % activeImages.length : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, activeImages.length]);

  const loadMore = () => {
    setVisibleCount(activeImages.length);
  };

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #1a6b40 0%, #0f5132 50%, #0a2f1c 100%)" }}>
      {/* Decorative top gold line to transition gracefully */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c5a059]/40 to-transparent" />
      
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
            style={{ color: themeConfig.colors.secondary }}
          >
            Memories of Paradise
          </p>
          <h2
            className="heading-section mb-4 font-extrabold tracking-tight text-white"
            style={{
              fontFamily: themeConfig.fonts.heading,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            Highlights of Sri Lanka
          </h2>
          <p className="text-gray-200 max-w-2xl mx-auto">
            Explore the scenic landscapes, exotic wildlife, and rich culture of Sri Lanka through our guests' journey
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {activeImages.slice(0, visibleCount).map((imgUrl, index) => (
              <motion.div
                layout
                key={imgUrl}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-lg cursor-zoom-in group border border-white/10 bg-[#0f5132]/40 backdrop-blur-sm"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={imgUrl}
                  alt={`Sri Lanka Highlight ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        {visibleCount < activeImages.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <motion.button
              onClick={loadMore}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(91, 196, 142, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold shadow-xl transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${themeConfig.colors.primary} 0%, ${themeConfig.colors.secondary} 100%)`,
                border: `1px solid rgba(255, 255, 255, 0.2)`
              }}
            >
              + {activeImages.length - visibleCount} More Images
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && activeImages[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Back Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => 
                  prev !== null ? (prev - 1 + activeImages.length) % activeImages.length : null
                );
              }}
              className="absolute left-6 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Main Image Container */}
            <div className="relative w-full px-4 md:px-16 flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={activeImages[lightboxIndex]}
                alt={`Sri Lanka Highlight ${lightboxIndex + 1}`}
                className="w-full max-w-6xl h-[60vh] md:h-[80vh] rounded-2xl object-cover shadow-2xl"
              />
              
              {/* Counter/Index */}
              <div className="mt-6 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-center text-white text-sm font-medium">
                Image {lightboxIndex + 1} of {activeImages.length}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => 
                  prev !== null ? (prev + 1) % activeImages.length : null
                );
              }}
              className="absolute right-6 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

