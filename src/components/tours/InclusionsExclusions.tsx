"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

interface InclusionsExclusionsProps {
  included: string[];
  excluded: string[];
}

export default function InclusionsExclusions({ included, excluded }: InclusionsExclusionsProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"inclusions" | "exclusions">("inclusions");

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("inclusions")}
          className={`flex-1 py-4 px-6 font-semibold text-lg transition-all relative ${
            activeTab === "inclusions" ? "text-white" : "text-gray-600 hover:text-gray-900"
          }`}
          style={{
            backgroundColor: activeTab === "inclusions" ? themeConfig.colors.primary : "transparent",
          }}
        >
          <Check className="w-5 h-5 inline mr-2" />
          {t.common.costIncludes}
          {activeTab === "inclusions" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute bottom-0 left-0 right-0 h-1"
              style={{ backgroundColor: themeConfig.colors.secondary }}
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab("exclusions")}
          className={`flex-1 py-4 px-6 font-semibold text-lg transition-all relative ${
            activeTab === "exclusions" ? "text-white" : "text-gray-600 hover:text-gray-900"
          }`}
          style={{
            backgroundColor: activeTab === "exclusions" ? "#dc2626" : "transparent",
          }}
        >
          <X className="w-5 h-5 inline mr-2" />
          {t.common.costExcludes}
          {activeTab === "exclusions" && (
            <motion.div
              layoutId="activeTabUnderline"
              className="absolute bottom-0 left-0 right-0 h-1 bg-red-700"
            />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "inclusions" ? (
            <ul className="space-y-3">
              {included.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: themeConfig.colors.primary }}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          ) : (
            <ul className="space-y-3">
              {excluded.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center mt-0.5">
                    <X className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </div>
  );
}
