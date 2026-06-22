"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, Check, X } from "lucide-react";
import { testimonials, Testimonial } from "@/config/testimonials";
import { db } from "@/config/firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeModalReview, setActiveModalReview] = useState<Testimonial | null>(null);

  const [dbConfig, setDbConfig] = useState<any>(null);
  const [activeTestimonials, setActiveTestimonials] = useState<Testimonial[]>(testimonials);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "testimonials"), (snapshot) => {
      const list: any[] = [];
      let cfg: any = null;
      snapshot.forEach(docSnap => {
        if (docSnap.id === "config") {
          cfg = docSnap.data();
        } else {
          list.push({ id: docSnap.id, ...docSnap.data() });
        }
      });
      setDbConfig(cfg);

      const showDefaults = cfg?.showDefaults !== false;
      let combined = [...list];
      if (showDefaults) {
        const customIds = new Set(list.map(t => t.id));
        const uniqueDefaults = testimonials.filter(t => !customIds.has(t.id));
        combined = [...list, ...uniqueDefaults];
      }
      if (combined.length === 0) {
        combined = testimonials;
      }
      setActiveTestimonials(combined);
      setLoaded(true);
    }, (error) => {
      console.error("Testimonials load error:", error);
      setLoaded(true);
    });
    return () => unsub();
  }, []);

  const nextSlide = () => {
    if (activeTestimonials.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % activeTestimonials.length);
  };

  const prevSlide = () => {
    if (activeTestimonials.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + activeTestimonials.length) % activeTestimonials.length);
  };

  useEffect(() => {
    if (activeTestimonials.length <= 1) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [activeTestimonials.length, currentIndex]);

  const getVisibleTestimonials = () => {
    const len = activeTestimonials.length;
    if (len === 0) return [];
    if (len === 1) return [0, 0, 0];
    if (len === 2) {
      const prev = (currentIndex - 1 + 2) % 2;
      const next = (currentIndex + 1) % 2;
      return [prev, currentIndex, next];
    }
    const prev = (currentIndex - 1 + len) % len;
    const next = (currentIndex + 1) % len;
    return [prev, currentIndex, next];
  };

  const visibleIndices = getVisibleTestimonials();

  // Dynamic texts with fallbacks
  const sectionTitle = dbConfig?.title || "Our Clients Say!!!";
  const sectionSubtitle = dbConfig?.subtitle || "Real experiences from travelers who explored with us";
  const googleReviewButtonText = dbConfig?.googleReviewButtonText || "Please read our Google Reviews";

  return (
    <section className="relative py-32 overflow-hidden" style={{ background: "linear-gradient(180deg, #0a2f1c 0%, #061c11 50%, #0a2f1c 100%)" }}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, rgba(197, 160, 89, 0.15) 1px, transparent 0)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-64 h-64 bg-[#c5a059]/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-[#c5a059]/10 rounded-full blur-3xl"
      />

      <div className="container-custom relative z-10">
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Decorative Top Line */}
          <div className="flex items-center justify-center mb-6">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-px w-24 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="mx-4"
            >
              <Star className="w-6 h-6 text-[#c5a059] fill-[#c5a059]" />
            </motion.div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-px w-24 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xs font-bold tracking-[0.3em] mb-4 text-[#c5a059] uppercase"
            style={{ fontFamily: "'Marcellus', serif" }}
          >
            Testimonials
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring" }}
            className="text-4xl md:text-6xl font-black tracking-wide mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/80"
            style={{
              fontFamily: "'Cinzel', serif",
              textShadow: "0 4px 20px rgba(197, 160, 89, 0.3)"
            }}
          >
            {sectionTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-white/70 max-w-2xl mx-auto text-base"
            style={{ fontFamily: "'Marcellus', serif" }}
          >
            {sectionSubtitle}
          </motion.p>

          {/* Premium Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center mt-10"
          >
            <motion.a
              href="https://maps.app.goo.gl/U91DoRioChYMwBx1A?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="relative inline-flex items-center gap-4 px-8 py-4 rounded-2xl overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, rgba(15, 81, 50, 0.6) 0%, rgba(10, 48, 26, 0.8) 100%)",
                backdropFilter: "blur(10px)",
                border: "2px solid #c5a059",
                boxShadow: "0 10px 40px rgba(197, 160, 89, 0.3)"
              }}
            >
              {/* Animated shimmer effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)"
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="flex gap-1 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                  >
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400 drop-shadow-lg" />
                  </motion.div>
                ))}
              </div>
              <span className="text-sm font-bold tracking-wide text-white group-hover:text-[#c5a059] transition-colors relative z-10" style={{ fontFamily: "'Marcellus', serif" }}>
                {googleReviewButtonText}
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Premium Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Enhanced Navigation Arrows */}
          {activeTestimonials.length > 1 && (
            <>
              <motion.button
                onClick={prevSlide}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.95 }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 rounded-full p-4 transition-all hidden xl:block group"
                style={{
                  background: "linear-gradient(135deg, rgba(15, 81, 50, 0.8) 0%, rgba(10, 48, 26, 0.9) 100%)",
                  border: "2px solid #c5a059",
                  boxShadow: "0 10px 30px rgba(197, 160, 89, 0.3)"
                }}
              >
                <ChevronLeft className="w-6 h-6 text-[#c5a059] group-hover:text-white transition-colors" />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 rounded-full p-4 transition-all hidden xl:block group"
                style={{
                  background: "linear-gradient(135deg, rgba(15, 81, 50, 0.8) 0%, rgba(10, 48, 26, 0.9) 100%)",
                  border: "2px solid #c5a059",
                  boxShadow: "0 10px 30px rgba(197, 160, 89, 0.3)"
                }}
              >
                <ChevronRight className="w-6 h-6 text-[#c5a059] group-hover:text-white transition-colors" />
              </motion.button>
            </>
          )}

          {/* Premium Testimonial Cards */}
          <div className="flex items-center justify-center gap-6">
            {visibleIndices.map((index, position) => {
              const testimonial = activeTestimonials[index];
              if (!testimonial) return null;
              const isActive = position === 1;

              return (
                <motion.div
                  key={testimonial.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: isActive ? 1 : 0.4,
                    scale: isActive ? 1 : 0.85,
                    y: isActive ? 0 : 20,
                  }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className={`relative rounded-3xl p-8 sm:p-10 w-full flex flex-col justify-between h-[480px] md:h-[520px] ${
                    isActive ? "max-w-[550px]" : "hidden lg:block lg:max-w-[420px]"
                  }`}
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, rgba(15, 81, 50, 0.95) 0%, rgba(10, 48, 26, 0.98) 100%)"
                      : "linear-gradient(135deg, rgba(10, 34, 20, 0.8) 0%, rgba(6, 28, 17, 0.9) 100%)",
                    backdropFilter: "blur(20px)",
                    border: `2px solid ${isActive ? "#c5a059" : "rgba(197, 160, 89, 0.3)"}`,
                    boxShadow: isActive
                      ? "0 25px 60px rgba(197, 160, 89, 0.4), 0 0 50px rgba(197, 160, 89, 0.2)"
                      : "0 15px 40px rgba(0, 0, 0, 0.5)",
                    color: "#ffffff",
                  }}
                >
                  {/* Corner Decorations */}
                  {isActive && (
                    <>
                      <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-[#c5a059] opacity-60" />
                      <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-[#c5a059] opacity-60" />
                      <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-[#c5a059] opacity-60" />
                      <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[#c5a059] opacity-60" />
                    </>
                  )}

                  {/* Premium Quote Icon */}
                  <motion.div
                    className="absolute -top-6 left-8"
                    animate={isActive ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center relative"
                      style={{
                        background: isActive
                          ? "linear-gradient(135deg, #c5a059 0%, #d4af6a 100%)"
                          : "linear-gradient(135deg, rgba(15, 81, 50, 0.8) 0%, rgba(10, 48, 26, 0.9) 100%)",
                        border: "3px solid rgba(255, 255, 255, 0.2)",
                        boxShadow: isActive
                          ? "0 10px 30px rgba(197, 160, 89, 0.5)"
                          : "0 5px 20px rgba(0, 0, 0, 0.3)"
                      }}
                    >
                      <Quote className={`w-7 h-7 ${isActive ? "text-white" : "text-[#c5a059]"}`} />
                    </div>
                  </motion.div>

                  {/* Enhanced Content */}
                  <div className="mt-6 flex-grow flex flex-col justify-between">
                    <div>
                      {/* Premium Rating Stars */}
                      <div className="flex gap-1 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={`star-${testimonial.id}-${i}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 * i, type: "spring" }}
                          >
                            <Star
                              className={`w-6 h-6 ${
                                isActive
                                  ? "fill-[#c5a059] text-[#c5a059]"
                                  : "fill-yellow-400 text-yellow-400"
                                } drop-shadow-lg`}
                            />
                          </motion.div>
                        ))}
                      </div>

                      {/* Premium Review Text */}
                      <div className="relative">
                        {/* Decorative quote mark */}
                        <div className={`absolute -left-2 -top-2 text-6xl font-serif ${isActive ? "text-[#c5a059]/20" : "text-white/10"}`}>
                          &ldquo;
                        </div>
                        <p
                          className={`relative text-base md:text-lg leading-relaxed italic ${
                            isActive ? "text-white/95" : "text-white/80"
                            }`}
                          style={{ fontFamily: "'Marcellus', serif" }}
                        >
                          {testimonial.review && testimonial.review.length > 200 ? (
                            <>
                              {testimonial.review.substring(0, 300)}...
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveModalReview(testimonial);
                                }}
                                className="inline-block ml-2 text-[#c5a059] hover:text-[#d4af6a] font-bold text-sm focus:outline-none transition-colors border-b-2 border-[#c5a059]/50 hover:border-[#d4af6a]"
                              >
                                Read More
                              </motion.button>
                            </>
                          ) : (
                            testimonial.review
                          )}
                          <span className={`text-5xl font-serif ${isActive ? "text-[#c5a059]/20" : "text-white/10"}`}>
                            &rdquo;
                          </span>
                        </p>
                      </div>
                    </div>

                    <div>
                      {/* Premium Author Info */}
                      <div className={`flex items-center gap-4 pt-6 mt-6 ${isActive ? "border-t-2 border-[#c5a059]/30" : "border-t border-white/10"}`}>
                        <div className="relative">
                          {testimonial.image ? (
                            <motion.img
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              src={testimonial.image}
                              alt={testimonial.name}
                              className={`w-16 h-16 rounded-full object-cover ${
                                isActive
                                  ? "border-4 border-[#c5a059] shadow-lg shadow-[#c5a059]/50"
                                  : "border-3 border-white/30"
                                }`}
                            />
                          ) : (
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg ${
                              isActive ? "bg-[#c5a059] text-emerald-950" : "bg-slate-800 text-white"
                            }`}>
                              {testimonial.name ? testimonial.name.charAt(0).toUpperCase() : "?"}
                            </div>
                          )}
                          {/* Glow effect for active card */}
                          {isActive && (
                            <div className="absolute inset-0 rounded-full bg-[#c5a059]/20 blur-xl" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-bold text-lg tracking-wide ${isActive ? "text-white" : "text-white/90"}`} style={{ fontFamily: "'Cinzel', serif" }}>
                            {testimonial.name}
                          </h4>
                          <p className={`text-sm tracking-wider ${isActive ? "text-[#c5a059]" : "text-white/60"}`} style={{ fontFamily: "'Marcellus', serif" }}>
                            {testimonial.country}
                          </p>
                          {testimonial.verified && (
                            <motion.div
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              className={`flex items-center gap-1.5 mt-1.5 ${
                                isActive ? "bg-[#c5a059]/20" : "bg-white/5"
                                } px-2 py-0.5 rounded-full w-fit`}
                            >
                              <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                              <span className="text-[10px] text-white/80 font-semibold tracking-wide">
                                Verified Traveler
                              </span>
                            </motion.div>
                          )}
                        </div>
                      </div>

                      {/* Premium Tour Package Badge */}
                      {testimonial.tourPackage && (
                        <div className={`mt-4 pt-3 ${isActive ? "border-t border-[#c5a059]/20" : "border-t border-white/5"}`}>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-white/50 tracking-wider uppercase" style={{ fontFamily: "'Marcellus', serif" }}>
                              Tour:
                            </span>
                            <span className={`text-sm font-semibold ${isActive ? "text-[#c5a059]" : "text-white/80"}`} style={{ fontFamily: "'Marcellus', serif" }}>
                              {testimonial.tourPackage}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Premium Indicators */}
          {activeTestimonials.length > 1 && (
            <div className="flex justify-center items-center gap-3 mt-16">
              {activeTestimonials.map((_, index) => (
                <motion.button
                  key={`indicator-${index}`}
                  onClick={() => setCurrentIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`rounded-full transition-all relative ${
                    index === currentIndex ? "h-3 w-12" : "h-3 w-3"
                    }`}
                  style={{
                    background:
                      index === currentIndex
                        ? "linear-gradient(90deg, #c5a059 0%, #d4af6a 50%, #c5a059 100%)"
                        : "rgba(197, 160, 89, 0.3)",
                    boxShadow: index === currentIndex
                      ? "0 0 20px rgba(197, 160, 89, 0.6)"
                      : "none"
                  }}
                >
                  {index === currentIndex && (
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{
                        background: "rgba(197, 160, 89, 0.5)",
                        filter: "blur(4px)"
                      }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          )}

          {/* Navigation Instructions (Mobile) */}
          {activeTestimonials.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="flex xl:hidden justify-center gap-4 mt-20"
            >
              <motion.button
                onClick={prevSlide}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl text-sm font-semibold text-white border-2 border-[#c5a059] hover:bg-[#c5a059]/20 transition-all flex items-center gap-2"
                style={{ fontFamily: "'Marcellus', serif" }}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </motion.button>
              <motion.button
                onClick={nextSlide}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl text-sm font-semibold text-white border-2 border-[#c5a059] hover:bg-[#c5a059]/20 transition-all flex items-center gap-2"
                style={{ fontFamily: "'Marcellus', serif" }}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Testimonial Detail Modal */}
      <AnimatePresence>
        {activeModalReview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalReview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl p-8 md:p-10 border border-[#c5a059]/40 shadow-2xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #0b2e1a 0%, #051a0f 100%)"
              }}
            >
              {/* Inner gold border */}
              <div className="absolute inset-2 border border-[#c5a059]/20 rounded-2xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setActiveModalReview(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-[#c5a059]/30 bg-[#0f5132]/60 hover:bg-[#c5a059]/20 text-white transition-colors duration-200 focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Quote Icon */}
              <div className="text-[#c5a059] opacity-10 absolute -top-4 -left-4 pointer-events-none">
                <Quote className="w-32 h-32 transform rotate-180" fill="currentColor" />
              </div>

              {/* Modal Content */}
              <div className="relative z-10 flex flex-col items-center text-center mt-4">
                {/* Profile Image */}
                {activeModalReview.image ? (
                  <img
                    src={activeModalReview.image}
                    alt={activeModalReview.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-[#c5a059] shadow-lg mb-4"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full flex items-center justify-center bg-[#c5a059] text-emerald-950 font-bold text-2xl border-4 border-[#c5a059] shadow-lg mb-4">
                    {activeModalReview.name ? activeModalReview.name.charAt(0).toUpperCase() : "?"}
                  </div>
                )}

                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(activeModalReview.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Name & Country */}
                <h3 className="font-cinzel font-bold text-2xl text-white tracking-wide">
                  {activeModalReview.name}
                </h3>
                <p className="text-[#c5a059] font-medium text-sm tracking-widest uppercase mt-1">
                  {activeModalReview.country}
                </p>

                {/* Verified Badge */}
                {activeModalReview.verified && (
                  <div className="flex items-center gap-1 mt-2 bg-[#0f5132]/60 px-3 py-1 rounded-full border border-[#c5a059]/30">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                    <span className="text-xs text-white/90 font-medium">Verified Traveler</span>
                  </div>
                )}

                {/* Divider */}
                <div className="w-24 h-[1px] bg-[#c5a059]/30 my-6" />

                {/* Review Text */}
                <p className="text-white/95 text-base md:text-lg leading-relaxed max-h-[300px] overflow-y-auto px-4 custom-scrollbar italic font-medium">
                  &ldquo;{activeModalReview.review}&rdquo;
                </p>

                {/* Tour Package */}
                {activeModalReview.tourPackage && (
                  <div className="mt-6 pt-4 border-t border-[#c5a059]/20 w-full">
                    <span className="text-white/70 text-xs tracking-wider uppercase">
                      Tour: <span className="text-white font-semibold">{activeModalReview.tourPackage}</span>
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
