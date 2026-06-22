"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";

interface ScrollTimePickerProps {
  value: string;
  onChange: (time: string) => void;
  label?: string;
  required?: boolean;
  className?: string;
  labelColor?: string;
}

export default function ScrollTimePicker({
  value,
  onChange,
  label,
  required = false,
  className = "",
  labelColor = "#C9A84C",
}: ScrollTimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hour, setHour] = useState("07");
  const [minute, setMinute] = useState("00");

  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);

  // Parse initial value
  useEffect(() => {
    if (value) {
      const [h, m] = value.split(":");
      setHour(h || "07");
      setMinute(m || "00");
    }
  }, [value]);

  // Generate hours (00-23)
  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  // Generate minutes (00-59)
  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  const handleConfirm = () => {
    onChange(`${hour}:${minute}`);
    setIsOpen(false);
  };

  const handleScroll = (
    ref: React.RefObject<HTMLDivElement>,
    setter: (val: string) => void,
    items: string[]
  ) => {
    if (!ref.current) return;
    const container = ref.current;
    const itemHeight = 48; // Height of each item
    const scrollTop = container.scrollTop;
    const index = Math.round(scrollTop / itemHeight);
    const clampedIndex = Math.max(0, Math.min(index, items.length - 1));
    setter(items[clampedIndex]);
  };

  const scrollToValue = (
    ref: React.RefObject<HTMLDivElement>,
    value: string,
    items: string[]
  ) => {
    if (!ref.current) return;
    const index = items.indexOf(value);
    if (index !== -1) {
      const itemHeight = 48;
      ref.current.scrollTop = index * itemHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        scrollToValue(hourRef, hour, hours);
        scrollToValue(minuteRef, minute, minutes);
      }, 100);
    }
  }, [isOpen]);

  return (
    <div className={className}>
      {label && (
        <label
          className="block text-xs font-semibold mb-1.5 tracking-wide"
          style={{ color: labelColor }}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Display Field */}
      <div
        onClick={() => setIsOpen(true)}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all cursor-pointer flex items-center justify-between"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(201,168,76,0.25)",
          color: "#fff"
        }}
      >
        <span>{value || "Select time"}</span>
        <Clock className="w-4 h-4 opacity-70" />
      </div>

      {/* Modal Picker */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden w-[90%] max-w-sm"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white px-6 py-4">
                <h3 className="text-lg font-semibold text-center">Select Time</h3>
              </div>

              {/* Time Display */}
              <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white py-6">
                <div className="text-6xl font-bold text-center tracking-wider">
                  {hour}:{minute}
                </div>
              </div>

              {/* Scrollable Pickers */}
              <div className="flex items-center justify-center gap-2 py-6 px-4 bg-gray-50">
                {/* Hour Picker */}
                <div className="flex-1 relative">
                  <div
                    ref={hourRef}
                    onScroll={() => handleScroll(hourRef, setHour, hours)}
                    className="h-[192px] overflow-y-scroll snap-y snap-mandatory scrollbar-hide scroll-smooth"
                    style={{
                      scrollSnapType: "y mandatory",
                      maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
                      WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
                    }}
                  >
                    <div className="py-[72px]">
                      {hours.map((h) => (
                        <div
                          key={h}
                          className="h-12 flex items-center justify-center snap-center cursor-pointer transition-all"
                          onClick={() => {
                            setHour(h);
                            scrollToValue(hourRef, h, hours);
                          }}
                          style={{
                            fontSize: h === hour ? "28px" : "20px",
                            fontWeight: h === hour ? "700" : "400",
                            color: h === hour ? "#0f5132" : "#9ca3af",
                          }}
                        >
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Center indicator line */}
                  <div className="absolute top-1/2 left-0 right-0 h-12 -translate-y-1/2 border-t border-b border-emerald-600/30 pointer-events-none" />
                </div>

                {/* Colon */}
                <div className="text-3xl font-bold text-gray-400">:</div>

                {/* Minute Picker */}
                <div className="flex-1 relative">
                  <div
                    ref={minuteRef}
                    onScroll={() => handleScroll(minuteRef, setMinute, minutes)}
                    className="h-[192px] overflow-y-scroll snap-y snap-mandatory scrollbar-hide scroll-smooth"
                    style={{
                      scrollSnapType: "y mandatory",
                      maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
                      WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
                    }}
                  >
                    <div className="py-[72px]">
                      {minutes.map((m) => (
                        <div
                          key={m}
                          className="h-12 flex items-center justify-center snap-center cursor-pointer transition-all"
                          onClick={() => {
                            setMinute(m);
                            scrollToValue(minuteRef, m, minutes);
                          }}
                          style={{
                            fontSize: m === minute ? "28px" : "20px",
                            fontWeight: m === minute ? "700" : "400",
                            color: m === minute ? "#0f5132" : "#9ca3af",
                          }}
                        >
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Center indicator line */}
                  <div className="absolute top-1/2 left-0 right-0 h-12 -translate-y-1/2 border-t border-b border-emerald-600/30 pointer-events-none" />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 p-4 bg-white border-t">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 transition-all shadow-lg"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom scrollbar hide styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
