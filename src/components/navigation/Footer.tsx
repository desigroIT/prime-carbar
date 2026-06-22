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
    { label: "Mini Sri Lanka Tour", href: "/tours/mini-sri-lanka-tour" },
    { label: "Ultimate Highlights Tour", href: "/tours/ultimate-sri-lanka-highlights" },
    { label: "History & Culture Tour", href: "/tours/glimpse-of-history-culture" },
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
                <span className="text-sm">{themeConfig.contact.hotline}</span>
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
                <div className="w-5 h-5 flex items-center justify-center" style={{ color: themeConfig.colors.secondary }}>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm5.395 8.023c.045.448.068.904.068 1.368 0 1.396-.26 2.726-.735 3.96-.475 1.232-1.14 2.282-1.993 3.15-.853.87-1.848 1.552-2.985 2.047-1.137.495-2.36.743-3.67.743-2.054 0-3.925-.555-5.612-1.664.29.034.577.05.86.05 1.66 0 3.143-.54 4.45-1.617-1.23-.022-2.273-.763-3.13-2.222-.387-.73-.58-1.472-.58-2.225 0-.206.01-.412.03-.618.02-.206.05-.412.09-.618.04-.206.09-.4.15-.582.06-.182.12-.35.18-.504-1.23-.245-2.26-.87-3.09-1.875-.83-1.005-1.245-2.177-1.245-3.516 0-.206.01-.418.03-.636.02-.218.05-.43.09-.636.04-.206.09-.4.15-.582.06-.182.12-.35.18-.504 1.66 2.054 3.743 3.29 6.247 3.707-.082-.33-.14-.672-.175-1.027-.035-.355-.053-.71-.053-1.065 0-1.578.558-2.93 1.673-4.055C10.07 3.558 11.422 3 13 3c.825 0 1.593.155 2.303.465.71.31 1.318.74 1.823 1.29.495-.096.987-.24 1.477-.43.49-.19.958-.41 1.403-.66-.33 1.03-.907 1.84-1.73 2.43.495-.055.987-.165 1.477-.33.49-.165.958-.37 1.403-.615-.33.66-.742 1.26-1.238 1.8z"/>
                  </svg>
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
              className="grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
            >
              <div className="bg-white/10 px-6 py-3 rounded-lg">
                <p className="text-white font-semibold text-sm">SLTDA Approved</p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
            >
              <div className="bg-white/10 px-6 py-3 rounded-lg">
                <p className="text-white font-semibold text-sm">ASMET Member</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60 text-center md:text-left">
            <p>{t.footer.copyright}</p>
            <p>
              {t.footer.designedBy}{" "}
              <span style={{ color: themeConfig.colors.secondary }} className="font-semibold">
                {themeConfig.brandName}
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
