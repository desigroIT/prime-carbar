"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, DollarSign, Phone, Mail, X } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCurrency } from "@/contexts/CurrencyContext";

interface FloatingBookingPanelProps {
  tourTitle: string;
  price: number;
  duration: {
    days: number;
    nights: number;
  };
}

export default function FloatingBookingPanel({
  tourTitle,
  price,
  duration,
}: FloatingBookingPanelProps) {
  const { t } = useLanguage();
  const { convertPrice } = useCurrency();
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const priceConverted = convertPrice(price);

  useEffect(() => {
    const handleScroll = () => {
      // Show panel after scrolling 400px
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBookNow = () => {
    // Implement booking logic
    setIsExpanded(true);
  };

  const handleApplyVisa = () => {
    window.open("https://www.eta.gov.lk", "_blank");
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Compact Floating Panel */}
      <AnimatePresence>
        {!isExpanded && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-50 lg:bottom-8 lg:right-8 lg:left-auto lg:w-96"
          >
            <div
              className="glassmorphic-dark rounded-t-3xl lg:rounded-3xl shadow-2xl p-6"
              style={{ backdropFilter: "blur(20px)" }}
            >
              {/* Header */}
              <div className="mb-4">
                <h3 className="text-white font-heading font-bold text-lg mb-1 line-clamp-1">
                  {tourTitle}
                </h3>
                <div className="flex items-center gap-4 text-white/80 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {duration.days}D / {duration.nights}N
                    </span>
                  </div>
                </div>
              </div>



              {/* Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleApplyVisa}
                  className="px-4 py-3 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all text-sm"
                >
                  Apply Visa (ETA)
                </button>
                <button
                  onClick={handleBookNow}
                  className="px-4 py-3 rounded-xl text-white font-semibold transition-all pulse-glow text-sm"
                  style={{ backgroundColor: themeConfig.colors.secondary }}
                >
                  {t.packages.bookNow}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Booking Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                className="p-6 text-white relative"
                style={{
                  background: `linear-gradient(135deg, ${themeConfig.colors.primary} 0%, ${themeConfig.colors.secondary} 100%)`,
                }}
              >
                <button
                  onClick={() => setIsExpanded(false)}
                  className="absolute top-6 right-6 text-white hover:text-white/80"
                >
                  <X className="w-6 h-6" />
                </button>
                <h2 className="text-2xl font-heading font-bold mb-2">{t.packages.bookNow}</h2>
                <p className="text-white/90">{tourTitle}</p>
              </div>

              {/* Form */}
              <div className="p-6">
                <form className="space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="+1 234 567 890"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Country *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="United States"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Travel Details */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Travel Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Start Date *
                        </label>
                        <input
                          type="date"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Number of Travelers *
                        </label>
                        <input
                          type="number"
                          min="1"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="2"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                      placeholder="Any dietary restrictions, accessibility needs, or special occasions..."
                    />
                  </div>

                  {/* Tour Summary */}
                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: themeConfig.colors.lightBg }}
                  >
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span className="font-semibold text-gray-700">Duration:</span>
                      <span className="font-semibold text-gray-900">
                        {duration.days} Days / {duration.nights} Nights
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl text-white font-semibold text-lg transition-all pulse-glow"
                    style={{ backgroundColor: themeConfig.colors.primary }}
                  >
                    Submit Booking Request
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    * Our team will contact you within 24 hours to confirm your booking
                  </p>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
