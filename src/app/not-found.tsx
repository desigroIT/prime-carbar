"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Hammer, Home, ArrowLeft } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 text-white text-center"
      style={{
        background: `linear-gradient(135deg, ${themeConfig.colors.darkBg} 0%, #0a140e 100%)`,
      }}
    >
      <div className="max-w-md w-full glassmorphic-dark rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div
          className="absolute -top-24 -left-24 w-48 h-48 rounded-full blur-[80px]"
          style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full blur-[80px]"
          style={{ backgroundColor: themeConfig.colors.secondary }}
        />

        {/* Construction Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-8 relative z-10"
          style={{ backgroundColor: `${themeConfig.colors.secondary}20`, border: `1px solid ${themeConfig.colors.secondary}` }}
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", repeatDelay: 1 }}
          >
            <Hammer className="w-10 h-10" style={{ color: themeConfig.colors.secondary }} />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl font-heading font-bold mb-4 relative z-10"
        >
          Under Development
        </motion.h1>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/80 mb-8 leading-relaxed relative z-10 text-sm md:text-base"
        >
          This page is currently under development. We are working hard to bring you the best experience soon!
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col gap-4 justify-center items-center relative z-10"
        >
          <Link href="/" className="w-full">
            <button
              className="claymorphic w-full px-6 py-3.5 rounded-full text-white font-semibold flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-[0.97] transition-all"
              style={{ backgroundColor: themeConfig.colors.primary }}
            >
              <Home className="w-4 h-4" />
              Go Back Home
            </button>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="w-full px-6 py-3.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/15 text-white font-semibold flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-[0.97] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous Page
          </button>
        </motion.div>
      </div>
    </div>
  );
}
