"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInView } from "react-intersection-observer";
import { db } from "@/config/firebase";
import { doc, onSnapshot } from "firebase/firestore";

const heroImages = [
  "/hero/image1.png",
  "/hero/image2.png",
  "/hero/image3.png",
  "/hero/image4.png",
  "/hero/image5.png",
  "/hero/image6.png",
  "/hero/image7.png",
  "/hero/image8.png",
  "/hero/image9.png",
  "/hero/image10.png",
];

export default function HeroSection() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [dbHeroData, setDbHeroData] = useState<{ content?: any, images?: string[] }>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  const { ref: heroRef, inView } = useInView({
    threshold: 0.1,
  });

  useEffect(() => {
    const unsubHero = onSnapshot(doc(db, "heroSecion", "content"), (docSnap) => {
      if (docSnap.exists()) {
        setDbHeroData(docSnap.data());
      }
    }, (error) => {
      console.error("Hero frontend fetch error:", error);
    });
    return () => unsubHero();
  }, []);

  const activeImages = dbHeroData.images?.length ? dbHeroData.images : heroImages;

  const currentHero = {
    tagline: dbHeroData.content?.tagline || t.hero.tagline,
    title: dbHeroData.content?.title || t.hero.title,
    titleAccent: dbHeroData.content?.titleAccent || t.hero.titleAccent,
    quote: dbHeroData.content?.quote || t.hero.quote,
    subtitle: dbHeroData.content?.subtitle || t.hero.subtitle,
  };

  // Initialize the audio object on the client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const a = new Audio("/sounds/page-turn.mp3");
      a.volume = 0.35;
      setAudio(a);
    }
  }, []);

  // Unlock audio context on first user interaction
  useEffect(() => {
    const unlockAudio = () => {
      if (audio) {
        const originalVolume = audio.volume;
        audio.volume = 0;
        audio.play()
          .then(() => {
            audio.pause();
            audio.volume = originalVolume;
            setAudioUnlocked(true);
            // Remove listeners once unlocked
            window.removeEventListener("click", unlockAudio);
            window.removeEventListener("keydown", unlockAudio);
            window.removeEventListener("touchstart", unlockAudio);
          })
          .catch((err) => {
            console.log("Audio autoplay unlock failed:", err);
          });
      }
    };

    if (audio && !audioUnlocked) {
      window.addEventListener("click", unlockAudio);
      window.addEventListener("keydown", unlockAudio);
      window.addEventListener("touchstart", unlockAudio);
    }

    return () => {
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, [audio, audioUnlocked]);

  // Preload all images upfront to avoid any loading flash
  useEffect(() => {
    heroImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const toggleMute = () => {
    setIsMuted((prev) => {
      const nextMute = !prev;
      if (audio) {
        if (nextMute) {
          audio.pause();
        } else {
          audio.currentTime = 0;
          audio.play().catch((err) => console.log("Audio play error:", err));
        }
      }
      return nextMute;
    });
  };

  const goToSlide = useCallback(
    (next: number) => {
      if (isTransitioning) return;

      // Play the book page turn sound effect if not muted and in view
      if (audio && !isMuted && inView) {
        audio.currentTime = 0;
        audio.play().catch((err) => {
          console.warn("Audio autoplay blocked by browser policy until user interaction:", err);
        });
      }

      setIsTransitioning(true);
      setPrevSlide(currentSlide);
      setCurrentSlide(next);
      // Reset after cross-fade completes
      setTimeout(() => {
        setPrevSlide(null);
        setIsTransitioning(false);
      }, 1200);
    },
    [currentSlide, isTransitioning, audio, isMuted, inView]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((currentSlide + 1) % activeImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide, goToSlide, activeImages.length]);

  const nextSlide = () => goToSlide((currentSlide + 1) % activeImages.length);
  const prevSlideAction = () =>
    goToSlide((currentSlide - 1 + activeImages.length) % activeImages.length);

  return (
    <div
      ref={heroRef}
      className="hero-root relative w-full overflow-hidden"
      style={{ height: "100vh" }}
    >
      {/* ── BACKGROUND LAYER: all images stacked, cross-fade with CSS transitions ── */}
      <div className="absolute inset-0 z-0">
        {activeImages.map((src, idx) => (
          <div
            key={src}
            className="hero-slide-bg"
            style={{
              backgroundImage: `url(${src})`,
              opacity: idx === currentSlide ? 1 : 0,
              transform: idx === currentSlide ? "scale(1.08)" : "scale(1)",
              transition:
                idx === currentSlide
                  ? "opacity 1.2s ease-in-out, transform 8s ease-out"
                  : "opacity 1.2s ease-in-out",
            }}
          />
        ))}
      </div>

      {/* ── GRADIENT OVERLAYS ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `
            linear-gradient(
              to right,
              rgba(10, 20, 14, 0.85) 0%,
              rgba(10, 20, 14, 0.55) 25%,
              rgba(10, 20, 14, 0.20) 45%,
              transparent 65%
            ),
            linear-gradient(
              to bottom,
              rgba(10, 20, 14, 0.40) 0%,
              transparent 25%,
              transparent 75%,
              rgba(10, 20, 14, 0.50) 100%
            )
          `,
        }}
      />

      {/* ── SLIDER ARROW NAVIGATION ── */}
      <button
        onClick={prevSlideAction}
        aria-label="Previous slide"
        className="hero-arrow left-5"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hero-arrow right-5"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* ── SLIDE INDICATORS ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2 items-center">
        {activeImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="hero-dot"
            style={{
              width: index === currentSlide ? "2.25rem" : "0.65rem",
              opacity: index === currentSlide ? 1 : 0.45,
              backgroundColor: index === currentSlide
                ? themeConfig.colors.secondary
                : "#fff",
            }}
          />
        ))}
      </div>

      {/* ── SOUND TOGGLE BUTTON ── */}
      <button
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute background sound" : "Mute background sound"}
        className="absolute bottom-9 right-5 md:right-10 z-30 flex items-center justify-center w-11 h-11 rounded-full bg-black/45 border border-white/20 backdrop-blur-sm text-white hover:bg-[#4a7c59] hover:border-[#84b59f] transition-all cursor-pointer"
        style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-white/80" />
        ) : (
          <Volume2 className="w-5 h-5 text-white" />
        )}
      </button>

      {/* ── HERO CONTENT ── */}
      <div className="relative z-20 h-full flex flex-col items-start justify-end pb-24 md:pb-32 container-custom text-left w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mb-10 max-w-3xl"
        >
          {/* Tagline pill */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="hero-tagline-pill">
              {currentHero.tagline}
            </span>
          </div>

          {/* Title with luxurious split style */}
          <h1
            className="heading-hero text-white mb-6 drop-shadow-2xl flex flex-col"
            style={{
              textShadow: "0 4px 32px rgba(0,0,0,0.5), 0 1px 0 rgba(0,0,0,0.3)",
            }}
          >
            <span className="font-playfair italic font-normal text-[#C9A84C] text-[0.8em] md:text-[0.85em] tracking-wide mb-2 block leading-none">
              {currentHero.title}
            </span>
            <span className="font-bold tracking-wider uppercase text-[1.05em] md:text-[1.15em] leading-none block font-sans">
              {currentHero.titleAccent}
            </span>
          </h1>

          {/* Quote style slogan */}
          <div 
            className="font-playfair italic text-2xl md:text-3xl text-[#C9A84C] mb-6 tracking-wide drop-shadow-md border-l-2 border-[#C9A84C]/40 pl-4 py-1 max-w-xl"
            style={{
              textShadow: "0 2px 12px rgba(0,0,0,0.4)",
            }}
          >
            {currentHero.quote}
          </div>

          {/* Subtitle / sub-text */}
          <p
            className="text-base md:text-lg tracking-[0.2em] uppercase font-bold drop-shadow-lg font-sans"
            style={{
              color: "rgba(255,255,255,0.9)",
              textShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}
          >
            {currentHero.subtitle}
          </p>
        </motion.div>


      </div>
    </div>
  );
}
