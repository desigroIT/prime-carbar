"use client";

import React from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Youtube, Linkedin, Phone, Mail, Globe, DollarSign } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import type { Language } from "@/config/localization";
import { db } from "@/config/firebase";
import { doc, onSnapshot } from "firebase/firestore";

export default function TopBar() {
  const { language, setLanguage } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const [isLangOpen, setIsLangOpen] = React.useState(false);
  const [isCurrOpen, setIsCurrOpen] = React.useState(false);

  const [settings, setSettings] = React.useState({
    facebook: themeConfig.social.facebook,
    instagram: themeConfig.social.instagram,
    youtube: themeConfig.social.youtube,
    linkedin: themeConfig.social.linkedin,
    hotline: themeConfig.contact.hotline,
    email: themeConfig.contact.email,
  });

  React.useEffect(() => {
    const docRef = doc(db, "Topnavbar", "settings");
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSettings({
          facebook: data.facebook || themeConfig.social.facebook,
          instagram: data.instagram || themeConfig.social.instagram,
          youtube: data.youtube || themeConfig.social.youtube,
          linkedin: data.linkedin || themeConfig.social.linkedin,
          hotline: data.hotline || themeConfig.contact.hotline,
          email: data.email || themeConfig.contact.email,
        });
      }
    }, (error) => {
      console.error("Error fetching top navbar settings from firestore:", error);
    });
    return () => unsubscribe();
  }, []);

  const socialIcons = [
    { Icon: Facebook, href: settings.facebook, label: "Facebook" },
    { Icon: Instagram, href: settings.instagram, label: "Instagram" },
    { Icon: Youtube, href: settings.youtube, label: "YouTube" },
    { Icon: Linkedin, href: settings.linkedin, label: "LinkedIn" },
  ];

  return (
    <div
      className="w-full py-3 text-white text-sm hidden lg:block"
      style={{ backgroundColor: themeConfig.colors.darkBg }}
    >
      <div className="container-custom flex justify-between items-center flex-wrap gap-4">
        {/* Left: Social Media Icons */}
        <div className="flex items-center gap-4">
          {socialIcons.map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hover:text-primary-light transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>

        {/* Right: Contact, Currency, Language */}
        <div className="flex items-center gap-6 flex-wrap">
          {/* Hotline */}
          <a
            href={`tel:${settings.hotline}`}
            className="flex items-center gap-2 hover:text-primary-light transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="font-medium">Hotline: {settings.hotline}</span>
          </a>

          {/* Email */}
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-2 hover:text-primary-light transition-colors hidden sm:flex"
          >
            <Mail className="w-4 h-4" />
            <span>{settings.email}</span>
          </a>


          {/* Currency Selector */}
          <div className="relative">
            <button
              onClick={() => setIsCurrOpen(!isCurrOpen)}
              className="flex items-center gap-2 hover:text-primary-light transition-colors"
            >
              <DollarSign className="w-4 h-4" />
              <span>{currency}</span>
            </button>
            {isCurrOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden !z-[5000]"
              >
                {themeConfig.currencies.map((curr) => (
                  <button
                    key={curr}
                    onClick={() => {
                      setCurrency(curr as any);
                      setIsCurrOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left hover:bg-primary-light hover:text-white transition-colors ${curr === currency ? "bg-primary text-white" : ""
                      }`}
                  >
                    {curr}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 hover:text-primary-light transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{language}</span>
            </button>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden !z-[5000]"
              >
                {themeConfig.languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang as Language);
                      setIsLangOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left hover:bg-primary-light hover:text-white transition-colors ${lang === language ? "bg-primary text-white" : ""
                      }`}
                  >
                    {lang}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
