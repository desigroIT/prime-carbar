"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin, Phone, Mail, Facebook, Instagram,
  Linkedin, Youtube, ExternalLink
} from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.aboutUs, href: "/about" },
    { label: t.nav.destinations, href: "/destinations" },
    { label: t.nav.maldives, href: "/maldives" },
    { label: t.nav.contactUs, href: "/contact" },
  ];

  const tourPackages = [
    { label: "Private Airport Transfers", href: "/services/airport-transfers" },
    { label: "Day Excursions", href: "/services/day-excursions" },
    { label: "Shore Excursions", href: "/services/shore-excursions" },
    { label: "Round Tours", href: "/services/round-tours" },
    { label: "The Pearl of the Indian Ocean Odyssey", href: "/tours/the-pearl-of-the-indian-ocean-odyssey" },
    { label: "The Glory of Sri Lanka", href: "/tours/the-glory-of-sri-lanka" },
  ];

  const socialLinks = [
    { Icon: Facebook, href: themeConfig.social.facebook, label: "Facebook" },
    { Icon: Instagram, href: themeConfig.social.instagram, label: "Instagram" },
    { Icon: Linkedin, href: themeConfig.social.linkedin, label: "LinkedIn" },
    { Icon: Youtube, href: themeConfig.social.youtube, label: "YouTube" },
  ];

  return (
    <footer
      className="relative text-white pt-10 pb-6"
      style={{
        background: `linear-gradient(135deg, ${themeConfig.colors.darkBg} 0%, #0f1b13 100%)`,
      }}
    >

      {/* Main Footer Content */}
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-16">
          {/* Column 1: Where We Are */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-2 sm:col-span-1 lg:col-span-1"
          >
            <h4 className="text-xl font-heading font-bold mb-6">{t.footer.whereWeAre}</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: themeConfig.colors.secondary }} />
                <p className="text-white/80 text-sm leading-relaxed">
                  {themeConfig.contact.address}
                </p>
              </div>
              <a
                href={themeConfig.contact.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-primary-light transition-colors"
                style={{ color: themeConfig.colors.secondary }}
              >
                <ExternalLink className="w-4 h-4" />
                View on Map
              </a>
            </div>
          </motion.div>

          {/* Column 2: Get In Touch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-2 sm:col-span-1 lg:col-span-1"
          >
            <h4 className="text-xl font-heading font-bold mb-6">{t.footer.getInTouch}</h4>
            <div className="space-y-4">
              <a
                href={`tel:${themeConfig.contact.hotline}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" style={{ color: themeConfig.colors.secondary }} />
                <span className="text-sm">+94 71 492 2356</span>
              </a>
              <a
                href={`mailto:${themeConfig.contact.email}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors break-all"
              >
                <Mail className="w-5 h-5" style={{ color: themeConfig.colors.secondary }} />
                <span className="text-sm">{themeConfig.contact.email}</span>
              </a>
              <a
                href="https://share.google/KFGnnSzx5Ypd5ieRj"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
              >
                <div className="w-5 h-5 flex items-center justify-center overflow-hidden rounded-full">
                  <img src="/logo/trip-advisor.jpeg" alt="TripAdvisor" className="w-full h-full object-cover" />
                </div>
                <span className="text-sm group-hover:underline">View our TripAdvisor Reviews</span>
              </a>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <p className="text-sm font-medium mb-3">Follow Us</p>
              <div className="flex gap-3">
                {socialLinks.map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 3: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-1 lg:col-span-1"
          >
            <h4 className="text-xl font-heading font-bold mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-white/80 hover:text-white transition-colors text-sm animated-underline">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Tour Packages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="col-span-1 lg:col-span-1"
          >
            <h4 className="text-xl font-heading font-bold mb-6">{t.footer.tourPackages}</h4>
            <ul className="space-y-3">
              {tourPackages.map((pkg) => (
                <li key={pkg.href}>
                  <Link href={pkg.href}>
                    <span className="text-white/80 hover:text-white transition-colors text-sm animated-underline">
                      {pkg.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 py-8 border-t border-white/10"
        >
          <p className="text-white/60 text-sm">Approved & Certified By:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="transition-all"
            >
              <div className="bg-[#e9c46a] hover:bg-[#dfb15b] px-6 py-3 rounded-lg shadow-md transition-colors">
                <p className="!text-black font-bold text-sm">SLTDA Approved</p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="transition-all"
            >
              <div className="bg-[#e9c46a] hover:bg-[#dfb15b] px-6 py-3 rounded-lg shadow-md transition-colors">
                <p className="!text-black font-bold text-sm">SLTDA Licensed Guide</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60 text-center md:text-left">
            <p>{t.footer.copyright}</p>
            <p className="text-white/40 text-xs">
              Government Registered Business Certificate No: 260703035
            </p>
            <p>
              {t.footer.designedBy}{" "}
              <span style={{ color: themeConfig.colors.secondary }} className="font-semibold">
                Desigro IT
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
