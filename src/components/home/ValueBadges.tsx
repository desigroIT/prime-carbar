"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mountain, Palmtree, PackageCheck } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

const badges = [
  {
    icon: Mountain,
    titleKey: "sriLanka" as const,
  },
  {
    icon: Palmtree,
    titleKey: "maldives" as const,
  },
  {
    icon: PackageCheck,
    titleKey: "combined" as const,
  },
];

export default function ValueBadges() {
  const { t } = useLanguage();

  return (
    <section className="py-8 -mt-24 md:-mt-36 relative z-30">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {badges.map(({ icon: Icon, titleKey }, index) => {
            const isFeatured = index === 1; // Middle card (Maldives) is featured

            return (
              <motion.div
                key={titleKey}
                initial={{ opacity: 0, y: 50, scale: isFeatured ? 1.05 : 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  delay: index * 0.1 
                }}
                whileHover={{ 
                  y: isFeatured ? -16 : -12,
                  scale: isFeatured ? 1.12 : 1.04,
                  boxShadow: isFeatured 
                    ? `0 35px 60px rgba(28, 46, 36, 0.45), 0 0 35px rgba(132, 181, 159, 0.6)`
                    : `0 25px 50px rgba(28, 46, 36, 0.15), 0 0 25px rgba(132, 181, 159, 0.3)`
                }}
                className={`p-8 text-center cursor-pointer transition-all duration-500 relative overflow-hidden backdrop-blur-xl ${
                  isFeatured 
                    ? "bg-[#4a7c59]/85 text-white border-t border-t-white/50 border-l border-l-white/45 border-r border-r-black/20 border-b border-b-black/20 z-20 shadow-2xl md:scale-110 md:my-0 my-4 rounded-[1.5rem_3rem_1.5rem_3rem]" 
                    : "bg-white/40 text-gray-800 border-t border-t-white/60 border-l border-l-white/40 border-r border-r-black/10 border-b border-b-black/10 drop-shadow-[0_8px_32px_rgba(74,124,89,0.15)] z-10 rounded-[3rem_1.5rem_3rem_1.5rem]"
                }`}
                style={{
                  boxShadow: isFeatured 
                    ? "0 20px 45px rgba(28, 46, 36, 0.3)"
                    : undefined
                }}
              >
                {/* Specular Highlight Glossy Glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 pointer-events-none" />

                {/* Premium Glow effect background element inside card */}
                <div 
                  className={`absolute -top-12 -right-12 w-24 h-24 rounded-full pointer-events-none blur-2xl transition-all duration-300 opacity-20 ${
                    isFeatured ? "bg-white" : "bg-[#84b59f]"
                  }`}
                />

                {/* Icon Container with Glass Effect and Glow */}
                <motion.div
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center relative overflow-hidden ${
                    isFeatured 
                      ? "bg-white/20 backdrop-blur-md border border-white/30 shadow-inner" 
                      : "bg-[#1c2e24]/15 border border-white/20 backdrop-blur-md shadow-inner"
                  }`}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <Icon className={`w-10 h-10 ${isFeatured ? "text-white" : "text-[#1c2e24]"} relative z-10`} />
                </motion.div>

                {/* Card Title */}
                <h3
                  className={`text-2xl font-heading font-extrabold mb-3 tracking-tight ${
                    isFeatured ? "text-white" : "text-[#1c2e24]"
                  }`}
                >
                  {t.badges[titleKey].title}
                </h3>
                
                {/* Card Description */}
                <p className={`leading-relaxed text-sm font-medium ${
                  isFeatured ? "text-white/90" : "text-[#2c4636]"
                }`}>
                  {t.badges[titleKey].description}
                </p>

                {/* Premium Accent Line at the bottom of card */}
                <div 
                  className={`w-12 h-1 mx-auto mt-6 rounded-full ${
                    isFeatured ? "bg-white/40" : "bg-[#1c2e24]/20"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
