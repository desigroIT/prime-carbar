"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactInfo() {
  const { language } = useLanguage();

  const labels = {
    headOffice: {
      EN: "Head Office",
      DE: "Hauptsitz",
      FR: "Siège social",
      IT: "Sede centrale"
    },
    viewMaps: {
      EN: "View on Google Maps",
      DE: "Auf Google Maps anzeigen",
      FR: "Voir sur Google Maps",
      IT: "Visualizza su Google Maps"
    },
    hotline: {
      EN: "HotLine",
      DE: "Hotline",
      FR: "Hotline",
      IT: "Hotline"
    },
    officeHours: {
      EN: "HotLine (Office Hours)",
      DE: "Hotline (Bürozeiten)",
      FR: "Hotline (Heures de bureau)",
      IT: "Hotline (Orari di ufficio)"
    },
    email: {
      EN: "Email",
      DE: "E-Mail",
      FR: "E-mail",
      IT: "E-mail"
    },
    mapTitle: {
      EN: "Office Location",
      DE: "Bürostandort",
      FR: "Emplacement du bureau",
      IT: "Posizione dell'ufficio"
    }
  };

  const getLabel = (field: keyof typeof labels) => {
    return labels[field][language] || labels[field].EN;
  };

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Cards */}
          <div className="space-y-6">
            {/* Head Office */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl neomorphic bg-white"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: themeConfig.colors.primary }}
              >
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2" style={{ color: themeConfig.colors.textLight }}>
                {getLabel("headOffice")}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {themeConfig.contact.address}
              </p>
              <a
                href={themeConfig.contact.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold hover:underline"
                style={{ color: themeConfig.colors.textLight }}
              >
                {getLabel("viewMaps")}
              </a>
            </motion.div>

            {/* Hotline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 rounded-2xl neomorphic bg-white"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: themeConfig.colors.primary }}
              >
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2" style={{ color: themeConfig.colors.textLight }}>
                {getLabel("hotline")}
              </h3>
              <a
                href={`tel:${themeConfig.contact.hotline}`}
                className="text-lg font-semibold hover:underline"
                style={{ color: "white" }}
              >
                {themeConfig.contact.hotline}
              </a>
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 rounded-2xl neomorphic bg-white"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: themeConfig.colors.primary }}
              >
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2" style={{ color: themeConfig.colors.textLight }}>
                {getLabel("officeHours")}
              </h3>
              <p className="text-gray-600">
                <strong>9AM - 6.00 EST (UTC+5:30)</strong>
              </p>
              <a href="tel:+94714922356" className="text-white text-sm mt-2 hover:underline inline-block">
                +94 71 492 2356
              </a>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-8 rounded-2xl neomorphic bg-white"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: themeConfig.colors.primary }}
              >
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2" style={{ color: "white" }}>
                {getLabel("email")}
              </h3>
              <a
                href={`mailto:${themeConfig.contact.email}`}
                className="text-sm font-medium hover:underline break-all"
                style={{ color: "white" }}
              >
                {themeConfig.contact.email}
              </a>
            </motion.div>
          </div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full min-h-[600px]"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl h-full">
              <iframe
                src="https://maps.google.com/maps?q=No%20185,%20Kanampitiya%20Road,%20Galle,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={getLabel("mapTitle")}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
