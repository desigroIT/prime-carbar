"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Utensils, Hotel, ChevronDown, X, ChevronLeft, ChevronRight } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import type { DayItinerary } from "@/config/packages";

interface TourTimelineProps {
  itinerary: DayItinerary[];
  activeDay: number | null;
  onDayClick: (day: number) => void;
  packageImages?: string[];
}

// Interactive Day Image Carousel component with auto-slide and navigation
function DayImageCarousel({ 
  images, 
  dayTitle, 
  dayNum, 
  onImageClick,
  places = [],
  isMobile = false
}: { 
  images: string[]; 
  dayTitle: string; 
  dayNum: number;
  onImageClick: (img: string) => void;
  places?: string[];
  isMobile?: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Auto-slide every 4 seconds
    return () => clearInterval(timer);
  }, [images.length]);

  if (images.length === 0) return null;

  const currentImage = images[index];

  return (
    <div className="relative w-full h-full group overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 cursor-zoom-in"
          onClick={(e) => {
            e.stopPropagation();
            onImageClick(currentImage);
          }}
        >
          <Image
            src={currentImage}
            alt={`${dayTitle} - Image ${index + 1}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes={isMobile ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 30vw"}
          />
        </motion.div>
      </AnimatePresence>

      {/* Glassmorphic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

      {/* Day Pill Badge */}
      <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/20 z-10 pointer-events-none">
        Day {dayNum}
      </div>

      {/* Highlights Overlay (Desktop Only) */}
      {!isMobile && (
        <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none z-10">
          <span className="text-[10px] uppercase tracking-widest text-[#a3c9a8] font-bold block mb-1">
            Highlighted Stop
          </span>
          <h5 className="text-base font-bold leading-tight line-clamp-1 text-white">
            {places && places.length > 0 ? places[0] : `Sri Lanka`}
          </h5>
        </div>
      )}

      {/* Multiple images count badge */}
      {images.length > 1 && (
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-semibold text-white z-10">
          {index + 1}/{images.length}
        </div>
      )}

      {/* Slide Navigation indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-4 right-4 flex gap-1.5 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-4 bg-white" : "w-1.5 bg-white/50"
              }`}
            />
          ))}
        </div>
      )}

      {/* Manual Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIndex((prev) => (prev - 1 + images.length) % images.length);
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIndex((prev) => (prev + 1) % images.length);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
}

export default function TourTimeline({ 
  itinerary, 
  activeDay, 
  onDayClick,
  packageImages = []
}: TourTimelineProps) {
  const [expandedDays, setExpandedDays] = useState<number[]>([1]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const timelineProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Flattened list of all images across the itinerary for sequential lightbox navigation
  const lightboxItems = React.useMemo(() => {
    const items: { src: string; day: number; title: string }[] = [];
    itinerary.forEach((day) => {
      const dayImages = day.images && day.images.length > 0 
        ? day.images 
        : (packageImages && packageImages.length > 0 
            ? [packageImages[(day.day - 1) % packageImages.length]] 
            : []);
      dayImages.forEach((img) => {
        items.push({
          src: img,
          day: day.day,
          title: day.title
        });
      });
    });
    return items;
  }, [itinerary, packageImages]);

  // Handle keyboard navigation for the lightbox modal (Left/Right arrow, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => 
          prev !== null ? (prev - 1 + lightboxItems.length) % lightboxItems.length : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => 
          prev !== null ? (prev + 1) % lightboxItems.length : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, lightboxItems.length]);

  const toggleDay = (day: number) => {
    setExpandedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  useEffect(() => {
    if (activeDay !== null) {
      setExpandedDays((prev) => {
        if (!prev.includes(activeDay)) {
          return [...prev, activeDay];
        }
        return prev;
      });
    }
  }, [activeDay]);

  return (
    <div className="relative">
      {/* Vertical Timeline Track */}
      <div className="absolute left-8 lg:left-[35%] top-0 bottom-0 w-1 bg-gray-200 hidden lg:block">
        {/* Animated Progress Line */}
        <motion.div
          className="absolute top-0 left-0 w-full"
          style={{
            height: `${timelineProgress.get()}%`,
            backgroundColor: themeConfig.colors.primary,
            boxShadow: `0 0 20px ${themeConfig.colors.primaryAlpha}`,
          }}
        />
      </div>

      {/* Timeline Items */}
      <div className="space-y-8">
        {itinerary.map((day) => {
          const isExpanded = expandedDays.includes(day.day);
          const isActive = activeDay === day.day;

          // Get the display images for this day, with fallback to package images
          const displayImages = day.images && day.images.length > 0 
            ? day.images 
            : (packageImages && packageImages.length > 0 
                ? [packageImages[(day.day - 1) % packageImages.length]] 
                : []);

          return (
            <motion.div
              key={day.day}
              id={`day-${day.day}`}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="relative pl-0 lg:pl-[40%]"
            >
              {/* Left Column: Image Collage / Highlight (Desktop Only) */}
              <div className="hidden lg:block absolute left-0 top-0 w-[30%] h-full pr-4">
                {displayImages.length > 0 ? (
                  <motion.div 
                    className="w-full h-full max-h-[280px] rounded-2xl overflow-hidden shadow-lg relative group border border-gray-100"
                    whileHover={{ y: -4, scale: 1.02 }}
                  >
                    <DayImageCarousel
                      images={displayImages}
                      dayTitle={day.title}
                      dayNum={day.day}
                      places={day.places}
                      onImageClick={(imgSrc) => {
                        const imgIndex = lightboxItems.findIndex(item => item.src === imgSrc);
                        if (imgIndex !== -1) setLightboxIndex(imgIndex);
                      }}
                    />
                  </motion.div>
                ) : (
                  // Elegant placeholder
                  <div className="w-full h-full max-h-[280px] rounded-2xl bg-gray-50/50 backdrop-blur-sm border border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 gap-2">
                    <span className="text-xs">Adventure Stops</span>
                  </div>
                )}
              </div>

              {/* Timeline Dot */}
              <motion.div
                className="absolute left-6 lg:left-[35%] lg:-ml-2.5 top-6 w-5 h-5 rounded-full border-4 hidden lg:block"
                style={{
                  backgroundColor: isActive ? themeConfig.colors.secondary : "#ffffff",
                  borderColor: isActive ? themeConfig.colors.primary : "#d1d5db",
                }}
                animate={{
                  scale: isActive ? [1, 1.3, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: isActive ? Infinity : 0,
                }}
              />

              {/* Day Card */}
              <motion.div
                className="rounded-2xl overflow-hidden shadow-lg transition-all cursor-pointer"
                style={{
                  backgroundColor: "rgba(15, 81, 50, 0.4)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(132, 181, 159, 0.2)",
                  boxShadow: isActive ? `0 0 0 4px ${themeConfig.colors.primary}` : "0 10px 40px rgba(0, 0, 0, 0.3)",
                }}
                onClick={() => {
                  toggleDay(day.day);
                  onDayClick(day.day);
                }}
                whileHover={{ y: -4 }}
              >
                {/* Header */}
                <div
                  className="p-6"
                  style={{
                    background: `linear-gradient(135deg, ${themeConfig.colors.primary} 0%, ${themeConfig.colors.secondary} 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="inline-block px-4 py-1 rounded-full bg-white/20 text-white text-sm font-semibold mb-3">
                        DAY {day.day}
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-white mb-2">
                        {day.title}
                      </h3>
                      {day.driveTime && (
                        <div className="flex items-center gap-2 text-white/90">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">Drive Time: {day.driveTime}</span>
                        </div>
                      )}
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                </div>

                {/* Content - Expandable */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isExpanded ? "auto" : 0,
                    opacity: isExpanded ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6">
                    {/* Mobile Day Images (Only visible on mobile/tablet) */}
                    {displayImages.length > 0 && (
                      <div
                        className="lg:hidden mb-6 rounded-2xl overflow-hidden shadow-md relative h-48"
                      >
                        <DayImageCarousel
                          images={displayImages}
                          dayTitle={day.title}
                          dayNum={day.day}
                          isMobile={true}
                          onImageClick={(imgSrc) => {
                            const imgIndex = lightboxItems.findIndex(item => item.src === imgSrc);
                            if (imgIndex !== -1) setLightboxIndex(imgIndex);
                          }}
                        />
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-white/90 leading-relaxed mb-6">{day.description}</p>

                    {/* Places */}
                    {day.places && day.places.length > 0 && (
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                          <MapPin
                            className="w-5 h-5"
                            style={{ color: themeConfig.colors.secondary }}
                          />
                          <h4 className="font-semibold text-white">Places to Visit</h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {day.places.map((place, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 rounded-full text-sm font-medium"
                              style={{
                                backgroundColor: "rgba(132, 181, 159, 0.2)",
                                color: "#ffffff",
                                border: "1px solid rgba(132, 181, 159, 0.3)",
                              }}
                            >
                              {place}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Accommodation */}
                      {day.accommodation && (
                        <div
                          className="p-4 rounded-lg"
                          style={{
                            backgroundColor: "rgba(74, 124, 89, 0.2)",
                            border: "1px solid rgba(132, 181, 159, 0.3)"
                          }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Hotel
                              className="w-5 h-5"
                              style={{ color: themeConfig.colors.secondary }}
                            />
                            <span className="font-semibold text-white">Accommodation</span>
                          </div>
                          <p className="text-sm text-white/80">{day.accommodation}</p>
                        </div>
                      )}

                      {/* Meals */}
                      {day.meals && (
                        <div
                          className="p-4 rounded-lg"
                          style={{
                            backgroundColor: "rgba(74, 124, 89, 0.2)",
                            border: "1px solid rgba(132, 181, 159, 0.3)"
                          }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Utensils
                              className="w-5 h-5"
                              style={{ color: themeConfig.colors.secondary }}
                            />
                            <span className="font-semibold text-white">Meals Included</span>
                          </div>
                          <p className="text-sm text-white/80">{day.meals}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && lightboxItems.length > 0 && (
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
                  prev !== null ? (prev - 1 + lightboxItems.length) % lightboxItems.length : null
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
                src={lightboxItems[lightboxIndex].src}
                alt={lightboxItems[lightboxIndex].title}
                className="w-full max-w-6xl h-[60vh] md:h-[75vh] rounded-xl object-cover shadow-2xl"
              />
              
              {/* Glassmorphic Info Panel */}
              <div className="mt-6 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-center text-white max-w-lg">
                <span className="text-xs uppercase tracking-widest text-[#a3c9a8] font-bold block mb-1">
                  Day {lightboxItems[lightboxIndex].day} Highlights
                </span>
                <p className="text-sm font-medium">
                  {lightboxItems[lightboxIndex].title}
                </p>
                <p className="text-[10px] text-white/50 mt-1">
                  Image {lightboxIndex + 1} of {lightboxItems.length}
                </p>
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => 
                  prev !== null ? (prev + 1) % lightboxItems.length : null
                );
              }}
              className="absolute right-6 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
