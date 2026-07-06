"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Menu, X,
  Home, Info, Compass, Palmtree, Map, Mail, ChevronRight, Globe, BookOpen
} from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

const sriLankaToursDropdown = [
  { label: "Private Airport Transfers", href: "/services/airport-transfers", icon: "✈️" },
  { label: "Day Excursions", href: "/services/day-excursions", icon: "🌄" },
  { label: "Shore Excursions", href: "/services/shore-excursions", icon: "⚓" },
  { label: "Round Tours", href: "/services/round-tours", icon: "🗺️" },
  { label: "The Pearl of the Indian Ocean Odyssey", href: "/tours/the-pearl-of-the-indian-ocean-odyssey", icon: "🏝️" },
  { label: "The Glory of Sri Lanka", href: "/tours/the-glory-of-sri-lanka", icon: "🦁" },
];

const languages = [
  { code: "EN" as const, name: "English", flag: "🇬🇧" },
  { code: "FR" as const, name: "French", flag: "🇫🇷" },
  { code: "IT" as const, name: "Italian", flag: "🇮🇹" },
  { code: "DE" as const, name: "German", flag: "🇩🇪" },
];

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case "home":
      case t.nav.home.toLowerCase():
        return <Home className="w-5 h-5" />;
      case "about us":
      case t.nav.aboutUs.toLowerCase():
        return <Info className="w-5 h-5" />;
      case "sri lanka tours":
      case t.nav.sriLankaTours.toLowerCase():
        return <Compass className="w-5 h-5" />;
      case "maldives":
      case t.nav.maldives.toLowerCase():
        return <Palmtree className="w-5 h-5" />;
      case "destinations":
      case t.nav.destinations.toLowerCase():
        return <Map className="w-5 h-5" />;
      case "contact us":
      case t.nav.contactUs.toLowerCase():
        return <Mail className="w-5 h-5" />;
      case "blog":
      case (t.nav.blog || "").toLowerCase():
        return <BookOpen className="w-5 h-5" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.aboutUs, href: "/#about" },
    {
      label: t.nav.sriLankaTours,
      href: "/tours",
      dropdown: sriLankaToursDropdown,
    },
    { label: t.nav.maldives, href: "/#maldives" },
    { label: t.nav.destinations, href: "/destinations" },
    { label: t.nav.blog || "Blog", href: "/blogs" },
    { label: t.nav.contactUs, href: "/contact" },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "navbar-scrolled mt-0" : "navbar-transparent mt-0 lg:mt-[48px]"
          }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-custom py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/">
              <motion.div
                className="flex items-center gap-2.5 text-2xl md:text-3xl font-heading font-bold cursor-pointer"
                style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src="/logo/logo.jpeg"
                  alt="Prime Carbar Logo"
                  className="w-9 h-9 md:w-11 md:h-11 rounded-full object-cover m-1 border-2"
                  style={{ borderColor: themeConfig.colors.secondary }}
                />
                <div>
                  <span style={{ color: themeConfig.colors.secondary, filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.4))' }}>Prime</span>
                  <span className="text-white" style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.4))' }}> Carbar</span>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                >
                  {item.dropdown ? (
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                      className="text-white font-semibold cursor-pointer flex items-center gap-1 animated-underline nav-link-enhanced bg-transparent border-0 p-0 text-left outline-none focus:outline-none"
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  ) : (
                    <Link href={item.href}>
                      <motion.div
                        className="text-white font-semibold cursor-pointer flex items-center gap-1 animated-underline nav-link-enhanced"
                        whileHover={{ color: themeConfig.colors.secondary }}
                      >
                        {item.label}
                      </motion.div>
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.label && (
                    <>
                      {/* Click outside overlay */}
                      <div
                        className="fixed inset-0 z-40 bg-transparent cursor-default"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveDropdown(null);
                        }}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 mt-2 w-64 rounded-xl overflow-hidden z-50"
                        style={{
                          background: "rgba(14, 24, 17, 0.97)",
                          border: "1px solid rgba(201,168,76,0.35)",
                          boxShadow: "0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.1)",
                          backdropFilter: "blur(20px)",
                        }}
                      >
                        <div className="px-3 py-2 border-b" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
                          <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                            Tour Categories
                          </span>
                        </div>
                        {item.dropdown.map((subItem) => (
                          <Link key={subItem.href} href={subItem.href}>
                            <div
                              className="flex items-center gap-3 px-4 py-3 transition-all cursor-pointer group"
                              style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.12)";
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "transparent";
                              }}
                              onClick={() => setActiveDropdown(null)}
                            >
                              <span className="text-base">{(subItem as any).icon}</span>
                              <span className="text-sm font-medium text-white group-hover:text-amber-300 transition-colors">
                                {subItem.label}
                              </span>
                              <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#C9A84C" }} />
                            </div>
                          </Link>
                        ))}
                      </motion.div>
                    </>
                  )}
                </div>
              ))}

              {/* Language Switcher - Desktop */}
              <div className="relative">
                <button
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className="text-white font-semibold cursor-pointer flex items-center gap-2 animated-underline nav-link-enhanced bg-transparent border-0 p-0 text-left outline-none focus:outline-none"
                >
                  <Globe className="w-5 h-5" />
                  <span>{languages.find(l => l.code === language)?.code || "EN"}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Language Dropdown */}
                {isLanguageDropdownOpen && (
                  <>
                    {/* Click outside overlay */}
                    <div
                      className="fixed inset-0 z-40 bg-transparent cursor-default"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsLanguageDropdownOpen(false);
                      }}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full right-0 mt-2 w-48 rounded-xl overflow-hidden z-50"
                      style={{
                        background: "rgba(14, 24, 17, 0.97)",
                        border: "1px solid rgba(201,168,76,0.35)",
                        boxShadow: "0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.1)",
                        backdropFilter: "blur(20px)",
                      }}
                    >
                      <div className="px-3 py-2 border-b" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
                        <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                          Language
                        </span>
                      </div>
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setIsLanguageDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 transition-all cursor-pointer group border-0 bg-transparent text-left"
                          style={{
                            borderBottom: "1px solid rgba(255,255,255,0.05)",
                            backgroundColor: language === lang.code ? "rgba(201,168,76,0.12)" : "transparent"
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.12)";
                          }}
                          onMouseLeave={(e) => {
                            if (language !== lang.code) {
                              (e.currentTarget as HTMLElement).style.background = "transparent";
                            }
                          }}
                        >
                          <span className="text-lg">{lang.flag}</span>
                          <span className="text-sm font-medium text-white group-hover:text-amber-300 transition-colors">
                            {lang.name}
                          </span>
                          {language === lang.code && (
                            <span className="ml-auto text-xs" style={{ color: "#C9A84C" }}>✓</span>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu (Moved outside motion.nav to avoid CSS transform bounding box clipping) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] lg:hidden"
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
              className="fixed top-4 right-4 max-h-[90vh] w-[290px] sm:w-[360px] z-[10000] lg:hidden shadow-2xl flex flex-col p-6 overflow-y-auto rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(20, 34, 25, 0.8) 0%, rgba(42, 48, 28, 0.7) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "inset 1px 1px 0px rgba(255, 255, 255, 0.15), -10px 10px 40px rgba(0, 0, 0, 0.5)",
              }}
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-2 text-xl font-heading font-bold cursor-pointer">
                    <img
                      src="/logo/logo.jpeg"
                      alt="Prime Carbar Logo"
                      className="w-8 h-8 rounded-full object-cover border"
                      style={{ borderColor: themeConfig.colors.secondary }}
                    />
                    <div>
                      <span style={{ color: themeConfig.colors.secondary }}>Prime</span>
                      <span className="text-white"> Carbar</span>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white hover:text-[#84b59f] transition-colors p-1"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Body - Navigation list */}
              <div className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const hasDropdown = !!item.dropdown;
                  const isDropdownOpen = activeDropdown === item.label;

                  return (
                    <div key={item.label} className="border-b border-white/5 last:border-0 pb-2 last:pb-0">
                      {hasDropdown ? (
                        <div>
                          <button
                            onClick={() => setActiveDropdown(isDropdownOpen ? null : item.label)}
                            className="w-full flex justify-between items-center py-3 text-white hover:text-[#84b59f] font-medium transition-colors text-left"
                          >
                            <span className="flex items-center gap-3">
                              <span className="text-[#84b59f]">{getIcon(item.label)}</span>
                              {item.label}
                            </span>
                            <motion.span
                              animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </motion.span>
                          </button>

                          <AnimatePresence>
                            {isDropdownOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden bg-white/5 rounded-xl mt-1 mb-2 px-2"
                              >
                                {item.dropdown!.map((subItem) => (
                                  <Link key={subItem.href} href={subItem.href}>
                                    <div
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className="flex items-center gap-2 py-3 px-4 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all cursor-pointer"
                                    >
                                      <ChevronRight className="w-3.5 h-3.5 text-[#84b59f]" />
                                      {subItem.label}
                                    </div>
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link href={item.href}>
                          <div
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 py-3 text-white hover:text-[#84b59f] font-medium transition-colors cursor-pointer"
                          >
                            <span className="text-[#84b59f]">{getIcon(item.label)}</span>
                            {item.label}
                          </div>
                        </Link>
                      )}
                    </div>
                  );
                })}

                {/* Language Switcher - Mobile */}
                <div className="border-t border-white/10 pt-4 mt-4">
                  <button
                    onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                    className="w-full flex justify-between items-center py-3 text-white hover:text-[#84b59f] font-medium transition-colors text-left bg-transparent border-0"
                  >
                    <span className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-[#84b59f]" />
                      {languages.find(l => l.code === language)?.name || "English"}
                    </span>
                    <motion.span
                      animate={{ rotate: isLanguageDropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isLanguageDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden bg-white/5 rounded-xl mt-1 px-2"
                      >
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setLanguage(lang.code);
                              setIsLanguageDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 py-3 px-4 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all cursor-pointer border-0 bg-transparent text-left"
                            style={{
                              backgroundColor: language === lang.code ? "rgba(132, 181, 159, 0.2)" : "transparent"
                            }}
                          >
                            <span className="text-lg">{lang.flag}</span>
                            <span>{lang.name}</span>
                            {language === lang.code && (
                              <span className="ml-auto text-[#84b59f]">✓</span>
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
