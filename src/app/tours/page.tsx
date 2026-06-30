"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass, MapPin, Calendar, Star, Users, MessageSquare,
  Send, Phone, Mail, Award, Shield, Check, Clock, X, ChevronRight as ArrowRight
} from "lucide-react";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { useTourPackages } from "@/hooks/useTourPackages";
import { themeConfig } from "@/config/themeConfig";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { saveInquiry } from "@/utils/saveInquiry";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
};

export default function AllToursPage() {
  const { convertPrice } = useCurrency();
  const { t, language } = useLanguage();
  const { tourPackages, servicePackages, loading } = useTourPackages();
  const [activeTab, setActiveTab] = useState<"all" | "round-tours" | "services">("all");
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedPackageTitle, setSelectedPackageTitle] = useState("");

  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    travelers: "2",
    selectedPackage: "",
    message: ""
  });

  const allCards = [
    ...tourPackages.map(p => ({ ...p, type: "round-tour" })),
    ...servicePackages.map(s => ({ ...s, type: "service" }))
  ];

  const filteredCards = allCards.filter(card => {
    if (activeTab === "all") return true;
    if (activeTab === "round-tours") return card.type === "round-tour";
    if (activeTab === "services") return card.type === "service";
    return true;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openInquiryModal = (packageTitle: string = "") => {
    setFormData((prev) => ({ ...prev, selectedPackage: packageTitle }));
    setSelectedPackageTitle(packageTitle);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Send via email using FormSubmit
    try {
      await fetch("https://formsubmit.co/ajax/primecarbar@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Phone: formData.phone,
          Preferred_Start_Date: formData.date,
          Number_of_Travelers: formData.travelers,
          Selected_Tour: formData.selectedPackage,
          Additional_Notes: formData.message || "No additional notes",
          _subject: `New Tour Booking Inquiry - ${formData.selectedPackage}`,
          _template: "table"
        }),
      });
    } catch (err) {
      console.error("Email submission error:", err);
    }

    // Also send via WhatsApp
    const messageText = `*PrimeCarbar Travels - Tour Booking Inquiry*%0A%0A👤 *Name:* ${formData.name}%0A✉️ *Email:* ${formData.email}%0A📞 *WhatsApp/Phone:* ${formData.phone}%0A📅 *Preferred Start Date:* ${formData.date}%0A👥 *No. of Travelers:* ${formData.travelers}%0A🗺️ *Selected Tour/Service:* ${formData.selectedPackage}%0A💬 *Additional Notes:* ${formData.message}`;

    // Save to Firebase Firestore
    await saveInquiry("tours", {
      Name: formData.name,
      Email: formData.email,
      Phone: formData.phone,
      Preferred_Start_Date: formData.date,
      Number_of_Travelers: formData.travelers,
      Selected_Tour: formData.selectedPackage,
      Additional_Notes: formData.message || "No additional notes",
    });

    window.open(`https://wa.me/94717922356?text=${messageText}`, "_blank");
    setIsFormModalOpen(false);
  };

  const getLocalizedValue = (item: any, field: string, lang: string) => {
    if (lang !== "EN" && item.localized?.[lang]?.[field]) {
      return item.localized[lang][field];
    }
    return item[field];
  };

  const tabLabels: Record<string, Record<string, string>> = {
    "all": {
      EN: "All Packages",
      DE: "Alle Pakete",
      FR: "Tous les forfaits",
      IT: "Tutti i pacchetti"
    },
    "round-tours": {
      EN: "Multi-Day Round Tours",
      DE: "Mehrtägige Rundreisen",
      FR: "Circuits de plusieurs jours",
      IT: "Tour di più giorni"
    },
    "services": {
      EN: "Day Excursions & Transfers",
      DE: "Tagesausflüge & Transfers",
      FR: "Excursions & Transferts",
      IT: "Escursioni & Trasferimenti"
    }
  };

  const modalLabels = {
    reserve: {
      EN: "RESERVE YOUR JOURNEY",
      DE: "RESERVIEREN SIE IHRE REISE",
      FR: "RÉSERVEZ VOTRE VOYAGE",
      IT: "PRENOTA IL TUO VIAGGIO"
    },
    title: {
      EN: "Booking Inquiry Form",
      DE: "Buchungsanfrageformular",
      FR: "Formulaire de demande de réservation",
      IT: "Modulo di richiesta di prenotazione"
    },
    selected: {
      EN: "Selected",
      DE: "Ausgewählt",
      FR: "Sélectionné",
      IT: "Selezionato"
    },
    fullName: {
      EN: "Full Name",
      DE: "Vollständiger Name",
      FR: "Nom complet",
      IT: "Nome completo"
    },
    startDate: {
      EN: "Preferred Start Date",
      DE: "Bevorzugtes Startdatum",
      FR: "Date de début souhaitée",
      IT: "Data di inizio preferita"
    },
    selectTour: {
      EN: "Selected Tour / Service",
      DE: "Ausgewählte Tour / Service",
      FR: "Circuit / Service sélectionné",
      IT: "Tour / Servizio selezionato"
    },
    travelerText: {
      EN: "Traveler",
      DE: "Reisender",
      FR: "Voyageur",
      IT: "Viaggiatore"
    },
    travelersText: {
      EN: "Travelers",
      DE: "Reisende",
      FR: "Voyageurs",
      IT: "Viaggiatori"
    },
    groupText: {
      EN: "Group (10+ Travelers)",
      DE: "Gruppe (10+ Reisende)",
      FR: "Groupe (10+ Voyageurs)",
      IT: "Gruppo (10+ Viaggiatori)"
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#061c11] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <TopBar />
      <Navbar />

      {/* ─── HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden py-24" style={{ paddingTop: "120px" }}>
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[#0a180e]" />

        {/* Scenic Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1600')",
            opacity: 0.35,
            filter: "brightness(0.65)"
          }}
        />

        {/* Dark Vignette Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to bottom, rgba(10, 24, 14, 0.2) 0%, rgba(10, 24, 14, 0.95) 100%)"
          }}
        />

        {/* Hero Content Area */}
        <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center mt-6">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase px-5 py-2.5 rounded-full mb-6 border"
              style={{ color: "#84b59f", borderColor: "rgba(132,181,159,0.4)", background: "rgba(132,181,159,0.1)" }}
            >
              🌴 {t.hero.subtitle}
            </span>

            <h1
              className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
              style={{ color: "#ffffff", fontFamily: "var(--font-heading)" }}
            >
              {t.toursPage.title}
            </h1>

            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto font-medium leading-relaxed">
              {t.toursPage.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── TABS FILTER SECTION ─────────────────────────────────────────── */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="container-custom flex justify-center">
          <div className="flex bg-gray-200/60 p-1.5 rounded-xl border border-gray-200 gap-1.5">
            {[
              { id: "all" },
              { id: "round-tours" },
              { id: "services" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all ${activeTab === tab.id
                    ? "text-white shadow"
                    : "text-gray-600 hover:text-gray-900"
                  }`}
                style={{
                  backgroundColor: activeTab === tab.id ? themeConfig.colors.primary : "transparent"
                }}
              >
                {tabLabels[tab.id][language] || tabLabels[tab.id]["EN"]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOURS GRID ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container-custom">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredCards.map((pkg, idx) => {
                // Determine Localized Title & Description
                const localizedTitle = getLocalizedValue(pkg, "title", language);
                const localizedDescription = getLocalizedValue(pkg, "description", language);

                // Determine Duration Text
                let durationText = pkg.greenCardText || `${pkg.duration?.days || 0} ${t.toursPage.durationDays} / ${pkg.duration?.nights || 0} ${t.toursPage.durationNights}`;
                if (pkg.isService) {
                  if (pkg.slug === "airport-transfers") {
                    durationText = language === "DE" ? "24/7 Verfügbar" : language === "FR" ? "Disponible 24/7" : language === "IT" ? "Disponibile 24/7" : "24/7 Available";
                  } else if (pkg.slug === "day-excursions") {
                    durationText = language === "DE" ? "Ganztägiger Ausflug" : language === "FR" ? "Excursion d'une journée" : language === "IT" ? "Escursione giornaliera" : "Full Day Excursion";
                  } else if (pkg.slug === "shore-excursions") {
                    durationText = language === "DE" ? "Landausflug" : language === "FR" ? "Excursion escale" : language === "IT" ? "Escursione a terra" : "Shore Excursion";
                  }
                }

                // Determine links
                const detailLink = pkg.isService ? (pkg.href || `/services/${pkg.slug}`) : `/tours/${pkg.slug}`;

                return (
                  <motion.div
                    key={pkg.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{
                      y: -12,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                      borderColor: themeConfig.colors.secondary
                    }}
                    className="rounded-2xl overflow-hidden border border-gray-100 flex flex-col justify-between bg-white transition-all duration-300"
                  >
                    {/* Image Container */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={pkg.images && pkg.images[0] ? pkg.images[0] : "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800"}
                        alt={localizedTitle}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Duration Badge */}
                      <div
                        className="absolute top-4 left-4 text-white text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-full border border-white/20 backdrop-blur-md flex items-center gap-1.5"
                        style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        {durationText}
                      </div>

                      {/* Rating Badge */}
                      <div className="absolute bottom-4 right-4 bg-white/95 text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-md">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span>{pkg.rating} ({pkg.reviews})</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[56px] flex items-center">
                          {localizedTitle}
                        </h3>

                        <p className="text-sm text-gray-600 mb-6 leading-relaxed line-clamp-3">
                          {localizedDescription}
                        </p>

                        {/* Destinations Covered */}
                        <div className="mb-6">
                          <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase block mb-2">
                            {t.toursPage.destinationsCovered}
                          </span>
                          <div className="flex items-start gap-1.5">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: themeConfig.colors.primary }} />
                            <p className="text-xs text-gray-700 font-medium">
                              {pkg.destinations.slice(0, 4).join(", ")}
                              {pkg.destinations.length > 4 && ` +${pkg.destinations.length - 4} more`}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-3 mt-4 border-t border-gray-100 pt-5">
                        <Link href={detailLink}>
                          <button
                            className="w-full py-3 rounded-xl font-bold text-xs tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-95 text-center flex items-center justify-center gap-1.5"
                            style={{ backgroundColor: "rgba(15,81,50,0.12)", border: `1.5px solid ${themeConfig.colors.primary}`, color: themeConfig.colors.primary }}
                          >
                            {t.packages.readMore}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </Link>
                        <button
                          onClick={() => openInquiryModal(localizedTitle)}
                          className="w-full py-3 rounded-xl font-bold text-xs tracking-widest uppercase transition-all duration-300 bg-[#e9c46a] hover:bg-[#dfb15b] hover:shadow-lg"
                          style={{ color: "#000000", fontWeight: "bold" }}
                        >
                          {t.packages.bookNow}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ─── INQUIRY / BOOKING MODAL FORM ─────────────────────────────────── */}
      <AnimatePresence>
        {isFormModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormModalOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl rounded-2xl border border-gray-100 p-6 md:p-8 overflow-hidden shadow-2xl z-10 bg-white"
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setIsFormModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Header */}
              <div className="text-center mb-6">
                <span className="text-[10px] tracking-widest block uppercase mb-1 font-semibold" style={{ color: themeConfig.colors.primary }}>
                  {modalLabels.reserve[language] || modalLabels.reserve["EN"]}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                  {modalLabels.title[language] || modalLabels.title["EN"]}
                </h3>
                {formData.selectedPackage && (
                  <p className="text-xs mt-2 font-medium" style={{ color: themeConfig.colors.primary }}>
                    {modalLabels.selected[language] || modalLabels.selected["EN"]}: {formData.selectedPackage}
                  </p>
                )}
                <div className="w-16 h-0.5 mx-auto mt-3" style={{ backgroundColor: themeConfig.colors.primary }} />
              </div>

              {/* Form fields */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                    {t.contact.name}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      {t.contact.email}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. name@email.com"
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      {t.contact.phone}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 234 567 890"
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      {modalLabels.startDate[language] || modalLabels.startDate["EN"]}
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      {t.servicesPage.paxSelect}
                    </label>
                    <select
                      name="travelers"
                      value={formData.travelers}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                        <option key={n} value={n}>{n} {n > 1 ? (modalLabels.travelersText[language] || modalLabels.travelersText["EN"]) : (modalLabels.travelerText[language] || modalLabels.travelerText["EN"])}</option>
                      ))}
                      <option value="10+">{modalLabels.groupText[language] || modalLabels.groupText["EN"]}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                    {modalLabels.selectTour[language] || modalLabels.selectTour["EN"]}
                  </label>
                  <select
                    name="selectedPackage"
                    value={formData.selectedPackage}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                  >
                    <option value="">Select a Tour or Service</option>
                    {allCards.map(pkg => {
                      const localTitle = getLocalizedValue(pkg, "title", language);
                      return (
                        <option key={pkg.id} value={localTitle}>{localTitle}</option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                    {t.servicesPage.specialRequests}
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide details of your custom requests..."
                    className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 mt-2 rounded-lg font-bold text-sm tracking-wider uppercase text-white shadow-lg flex items-center justify-center space-x-2 transition-all duration-300"
                  style={{ backgroundColor: themeConfig.colors.primary }}
                >
                  <Send className="w-4 h-4" />
                  <span>{t.servicesPage.sendRequestWhatsapp}</span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
