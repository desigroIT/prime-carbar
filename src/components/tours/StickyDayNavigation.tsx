"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { themeConfig } from "@/config/themeConfig";

interface StickyDayNavigationProps {
  totalDays: number;
  activeDay: number | null;
  onDayClick: (day: number) => void;
}

export default function StickyDayNavigation({
  totalDays,
  activeDay,
  onDayClick,
}: StickyDayNavigationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navigation after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToDay = (day: number) => {
    onDayClick(day);
    const element = document.getElementById(`day-${day}`);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
    >
      <div
        className="glassmorphic-dark rounded-2xl p-3 shadow-2xl"
        style={{ backdropFilter: "blur(20px)" }}
      >
        <p className="text-white text-xs font-semibold mb-3 px-2">Quick Jump</p>
        <div className="space-y-2">
          {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
            const isActive = activeDay === day;

            return (
              <motion.button
                key={day}
                onClick={() => scrollToDay(day)}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-all ${
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
                style={{
                  backgroundColor: isActive
                    ? themeConfig.colors.primary
                    : "rgba(255, 255, 255, 0.1)",
                }}
              >
                {day}
              </motion.button>
            );
          })}
        </div>

        {/* Progress Indicator */}
        <div className="mt-4 pt-4 border-t border-white/20">
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                backgroundColor: themeConfig.colors.secondary,
                width: `${((activeDay || 1) / totalDays) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-white/60 text-xs mt-2 text-center">
            Day {activeDay || 1} of {totalDays}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
