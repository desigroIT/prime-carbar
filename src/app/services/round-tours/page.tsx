"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass, MapPin, Calendar, Star, Users, MessageSquare,
  Send, Phone, Mail, Award, Shield, Check, Clock, ChevronDown, ChevronRight, X, Loader2
} from "lucide-react";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { useTourPackages } from "@/hooks/useTourPackages";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { saveInquiry } from "@/utils/saveInquiry";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
};

export default function RoundToursPage() {
  const { t, language } = useLanguage();
  const { tourPackages, loading } = useTourPackages();
  const [selectedCategoryDropdown, setSelectedCategoryDropdown] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedPackageTitle, setSelectedPackageTitle] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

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

  const tourCategories = [
    { label: t.servicesPage.airportTransfers, href: "/services/airport-transfers" },
    { label: t.servicesPage.dayExcursions, href: "/services/day-excursions" },
    { label: t.servicesPage.shoreExcursions, href: "/services/shore-excursions" },
    { label: t.servicesPage.roundTours, href: "/services/round-tours", active: true }
  ];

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

    // Check if submitting via email or whatsapp
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const isEmail = submitter?.getAttribute("data-submit-type") === "email";

    if (isEmail) {
      setEmailStatus("submitting");
      try {
        const res = await fetch("https://formsubmit.co/ajax/primecarbar@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            Name: formData.name,
            Email: formData.email,
            Phone: formData.phone,
            Start_Date: formData.date,
            Travelers: formData.travelers,
            Tour_Package: formData.selectedPackage || "Custom Package",
            Message: formData.message || "No special requirements",
            _subject: `New Round Tour Inquiry from ${formData.name}`,
            _template: "table"
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to send inquiry via email");
        }

        setEmailStatus("success");

        // Save to Firebase Firestore
        await saveInquiry("round-tours", {
          Name: formData.name,
          Email: formData.email,
          Phone: formData.phone,
          Start_Date: formData.date,
          Travelers: formData.travelers,
          Tour_Package: formData.selectedPackage || "Custom Package",
          Message: formData.message || "No special requirements",
        });
        // Reset form & close modal after 3 seconds on success
        setTimeout(() => {
          setFormData({
            name: "",
            email: "",
            phone: "",
            date: "",
            travelers: "2",
            selectedPackage: "",
            message: ""
          });
          setEmailStatus("idle");
          setIsFormModalOpen(false);
        }, 3000);
      } catch (err) {
        console.error("Email submission error:", err);
        setEmailStatus("error");
        alert("Failed to send your inquiry via email. Please check your network or try again.");
        setEmailStatus("idle");
      }
    } else {
      // WhatsApp submit
      const messageText = `*PrimeCarbar Travels - Round Tour Booking Inquiry*%0A%0A👤 *Name:* ${formData.name}%0A✉️ *Email:* ${formData.email}%0A📞 *WhatsApp/Phone:* ${formData.phone}%0A📅 *Preferred Start Date:* ${formData.date}%0A👥 *No. of Travelers:* ${formData.travelers}%0A🗺️ *Selected Round Tour:* ${formData.selectedPackage || "Custom Package"}%0A💬 *Additional Notes:* ${formData.message}`;

      // Redirect to WhatsApp
      window.open(`https://wa.me/94717922356?text=${messageText}`, "_blank");

      // Reset & close modal
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        travelers: "2",
        selectedPackage: "",
        message: ""
      });
      // Save to Firebase Firestore
      await saveInquiry("round-tours", {
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Start_Date: formData.date,
        Travelers: formData.travelers,
        Tour_Package: formData.selectedPackage || "Custom Package",
        Message: formData.message || "No special requirements",
      });

      setIsFormModalOpen(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getLocalizedValue = (item: any, field: string, lang: string) => {
    if (lang !== "EN" && item.localized?.[lang]?.[field]) {
      return item.localized[lang][field];
    }
    return item[field];
  };

  const localLabels = {
    tag: {
      EN: "Sri Lanka Round Tours",
      DE: "Sri Lanka Rundreisen",
      FR: "Circuits au Sri Lanka",
      IT: "Tour in Sri Lanka"
    },
    heroTitle: {
      EN: "Unforgettable Sri Lanka Journeys",
      DE: "Unvergessliche Sri Lanka Reisen",
      FR: "Voyages inoubliables au Sri Lanka",
      IT: "Viaggi indimenticabili in Sri Lanka"
    },
    heroDesc: {
      EN: "Explore ancient UNESCO ruins, scenic tea estates, and wild safaris on our premium, fully tailored multi-day private tours. Designed for ultimate comfort and adventure.",
      DE: "Erkunden Sie antike UNESCO-Ruinen, malerische Teeplantagen und wilde Safaris auf unseren erstklassigen, maßgeschneiderten mehrtägigen Privatreisen.",
      FR: "Explorez les anciennes ruines de l'UNESCO, les plantations de thé pittoresques et les safaris sauvages lors de nos circuits privés de plusieurs jours.",
      IT: "Esplora antiche rovine dell'UNESCO, pittoresche piantagioni di tè e safari selvaggi nei nostri tour privati ​​multigiorno di alta qualità."
    },
    exploreBtn: {
      EN: "Explore Tour Packages →",
      DE: "Tour-Pakete erkunden →",
      FR: "Explorer les forfaits →",
      IT: "Esplora i pacchetti →"
    },
    customBtn: {
      EN: "Request Custom Tour 💬",
      DE: "Individuelle Tour anfordern 💬",
      FR: "Demander un circuit sur mesure 💬",
      IT: "Richiedi un tour personalizzato 💬"
    },
    prop1Title: {
      EN: "100% Custom Tailored",
      DE: "100% maßgeschneidert",
      FR: "100% sur mesure",
      IT: "Personalizzato al 100%"
    },
    prop1Desc: {
      EN: "Private transfers, flexible stops, and completely customizable itineraries to suit your peace of mind.",
      DE: "Private Transfers, flexible Stopps und vollständig anpassbare Reiserouten für Ihre Sorgenfreiheit.",
      FR: "Transferts privés, arrêts flexibles et itinéraires entièrement personnalisables pour votre tranquillité d'esprit.",
      IT: "Trasferimenti privati, soste flessibili e itinerari completamente personalizzabili per la tua tranquillità."
    },
    prop2Title: {
      EN: "SLTDA Chauffeur Guides",
      DE: "SLTDA Chauffeur-Führer",
      FR: "Guides chauffeurs SLTDA",
      IT: "Guide autisti SLTDA"
    },
    prop2Desc: {
      EN: "Explore the island with certified professional tourist guides who have deep local knowledge and safe driving skills.",
      DE: "Erkunden Sie die Insel mit zertifizierten professionellen Reiseleitern, die über tiefes lokales Wissen und sichere Fahrkünste verfügen.",
      FR: "Explorez l'île avec des guides touristiques professionnels certifiés dotés de connaissances locales approfondies.",
      IT: "Esplora l'isola con guide turistiche professioniste certificate che hanno una profonda conoscenza locale."
    },
    prop3Title: {
      EN: "All-Inclusive Fixed Pricing",
      DE: "All-Inclusive Festpreise",
      FR: "Tarifs fixes tout compris",
      IT: "Prezzi fissi tutto compreso"
    },
    prop3Desc: {
      EN: "All tolls, vehicle insurance, entry fees, transport, and guide expenses are fully pre-covered.",
      DE: "Alle Mautgebühren, Fahrzeugversicherungen, Eintrittsgebühren, Transport- und Reiseleiterkosten sind vollständig abgedeckt.",
      FR: "Tous les péages, assurances de véhicules, frais d'entrée, transports et dépenses de guide sont entièrement couverts.",
      IT: "Tutti i pedaggi, l'assicurazione del veicolo, i biglietti d'ingresso, il trasporto e le spese della guida sono interamente coperti."
    },
    sectionTag: {
      EN: "EXCLUSIVE MULTI-DAY PACKAGES",
      DE: "EXKLUSIVE MEHRTÄGIGE PAKETE",
      FR: "FORFAITS EXCLUSIFS DE PLUSIEURS JOURS",
      IT: "PACCHETTI ESCLUSIVI DI PIÙ GIORNI"
    },
    sectionTitle: {
      EN: "Sri Lanka Round Tour Packages",
      DE: "Sri Lanka Rundreise-Pakete",
      FR: "Forfaits de circuits au Sri Lanka",
      IT: "Pacchetti tour in Sri Lanka"
    },
    customizeTag: {
      EN: "BESPOKE CUSTOM ITINERARIES",
      DE: "MABGESCHNEIDERTE REISEPLÄNE",
      FR: "ITINÉRAIRES SUR MESURE",
      IT: "ITINERARI SU MISURA"
    },
    customizeTitle: {
      EN: "Want to customize your round tour package?",
      DE: "Möchten Sie Ihr Rundreise-Paket anpassen?",
      FR: "Vous souhaitez personnaliser votre circuit ?",
      IT: "Vuoi personalizzare il tuo pacchetto tour?"
    },
    customizeDesc: {
      EN: "Our destination specialists are ready to tailor an itinerary that matches your timeframe, hotel category, and attraction preferences. Send us a message or request a custom quote today.",
      DE: "Unsere Reisespezialisten passen die Reiseroute gerne an Ihren Zeitrahmen, Ihre Hotelkategorie und Ihre Attraktionsvorlieben an.",
      FR: "Nos spécialistes sont prêts à adapter un itinéraire correspondant à votre calendrier, à votre catégorie d'hôtel et à vos préférences.",
      IT: "I nostri specialisti di viaggio sono pronti a personalizzare un itinerario in base alle tue esigenze."
    },
    inquireBtn: {
      EN: "Inquire Now",
      DE: "Jetzt anfragen",
      FR: "Demander des infos",
      IT: "Invia una richiesta"
    },
    whatsappBtn: {
      EN: "WhatsApp Us",
      DE: "Schreiben Sie uns",
      FR: "Discuter sur WhatsApp",
      IT: "Chatta su WhatsApp"
    },
    reserve: {
      EN: "RESERVE YOUR JOURNEY",
      DE: "RESERVIEREN SIE IHRE REISE",
      FR: "RÉSERVEZ VOTRE VOYAGE",
      IT: "PRENOTA IL TUO VIAGGIO"
    },
    modalTitle: {
      EN: "Round Tour Inquiry Form",
      DE: "Rundreise-Anfrageformular",
      FR: "Formulaire de demande de circuit",
      IT: "Modulo di richiesta tour"
    },
    selectedText: {
      EN: "Tour Selected",
      DE: "Ausgewählte Tour",
      FR: "Circuit sélectionné",
      IT: "Tour selezionato"
    },
    fullName: {
      EN: "Full Name",
      DE: "Vollständiger Name",
      FR: "Nom complet",
      IT: "Nome completo"
    },
    email: {
      EN: "Email Address",
      DE: "E-Mail-Adresse",
      FR: "Adresse e-mail",
      IT: "Indirizzo e-mail"
    },
    phone: {
      EN: "Phone / WhatsApp",
      DE: "Telefon / WhatsApp",
      FR: "Téléphone / WhatsApp",
      IT: "Telefono / WhatsApp"
    },
    startDate: {
      EN: "Preferred Start Date",
      DE: "Bevorzugtes Startdatum",
      FR: "Date de début souhaitée",
      IT: "Data di inizio preferita"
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
    },
    selectedPackageLabel: {
      EN: "Selected Tour Package",
      DE: "Ausgewähltes Tour-Paket",
      FR: "Circuit sélectionné",
      IT: "Pacchetto tour selezionato"
    },
    specialRequests: {
      EN: "Special Requirements / Notes",
      DE: "Besondere Anforderungen / Notizen",
      FR: "Besoins particuliers / Notes",
      IT: "Requisiti speciali / Note"
    },
    placeholderSpecial: {
      EN: "Tell us about hotel categories (star class), preferred route, specific guides, or custom spots...",
      DE: "Teilen Sie uns Hotelkategorien (Sterneklasse), bevorzugte Routen, spezielle Reiseführer oder eigene Stopps mit...",
      FR: "Parlez-nous des catégories d'hôtels, de l'itinéraire préféré, des guides spécifiques...",
      IT: "Comunicaci le categorie di hotel, l'itinerario preferito, le guide specifiche..."
    },
    sendWhatsapp: {
      EN: "Send Request via WhatsApp",
      DE: "Anfrage per WhatsApp senden",
      FR: "Envoyer via WhatsApp",
      IT: "Invia richiesta via WhatsApp"
    },
    sendEmail: {
      EN: "Send Request via Email",
      DE: "Anfrage per E-Mail senden",
      FR: "Envoyer par e-mail",
      IT: "Invia richiesta via e-mail"
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-[#061c11] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const getLabel = (field: keyof typeof localLabels) => {
    return localLabels[field][language] || localLabels[field].EN;
  };

  return (
    <>
      <TopBar />
      <Navbar />

      {/* ─── HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-24" style={{ paddingTop: "120px" }}>
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[#0a180e]" />

        {/* Scenic Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 transform transition-transform duration-10000"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=1600')",
            opacity: 0.45,
            filter: "brightness(0.65) contrast(1.1)"
          }}
        />

        {/* Dark Vignette Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: "radial-gradient(circle at center, rgba(10, 24, 14, 0.1) 0%, rgba(10, 24, 14, 0.8) 100%), linear-gradient(to bottom, rgba(10, 24, 14, 0.1) 0%, rgba(10, 24, 14, 0.95) 100%)"
          }}
        />

        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

        {/* Hero Content Area */}
        <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center mt-6">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="max-w-3xl"
          >
            {/* Category Tag */}
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase px-5 py-2.5 rounded-full mb-6 border"
              style={{ color: "#84b59f", borderColor: "rgba(132,181,159,0.4)", background: "rgba(132,181,159,0.1)" }}
            >
              🗺️ {getLabel("tag")}
            </span>

            <h1
              className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
              style={{ color: "#ffffff", fontFamily: "var(--font-heading)", textShadow: "0 4px 30px rgba(0,0,0,0.6)" }}
            >
              {getLabel("heroTitle")}
            </h1>

            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8 font-medium leading-relaxed">
              {getLabel("heroDesc")}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => scrollToSection("round-tours-grid")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${themeConfig.colors.primary}, ${themeConfig.colors.secondary})`,
                  color: "#ffffff",
                  boxShadow: `0 8px 30px rgba(74, 124, 89, 0.4)`,
                }}
              >
                {getLabel("exploreBtn")}
              </button>
              <button
                onClick={() => openInquiryModal("Bespoke Custom Round Tour")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border transition-all duration-300 hover:scale-105"
                style={{ borderColor: "rgba(132,181,159,0.4)", color: "#ffffff", background: "rgba(255,255,255,0.06)" }}
              >
                {getLabel("customBtn")}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── VALUE PROPOSITIONS / WHY US ──────────────────────────────────── */}
      <section className="py-16 bg-[#2a301c] border-y border-white/5">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            <div className="flex flex-col items-center p-6 rounded-xl border border-white/5 bg-[#3B4427]/20">
              <div className="w-12 h-12 rounded-full border flex items-center justify-center mb-4 text-white" style={{ borderColor: themeConfig.colors.secondary, backgroundColor: "rgba(132,181,159,0.1)" }}>
                <Shield className="w-6 h-6" style={{ color: themeConfig.colors.secondary }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{getLabel("prop1Title")}</h3>
              <p className="text-sm text-white/70">{getLabel("prop1Desc")}</p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-xl border border-white/5 bg-[#3B4427]/20">
              <div className="w-12 h-12 rounded-full border flex items-center justify-center mb-4 text-white" style={{ borderColor: themeConfig.colors.secondary, backgroundColor: "rgba(132,181,159,0.1)" }}>
                <Award className="w-6 h-6" style={{ color: themeConfig.colors.secondary }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{getLabel("prop2Title")}</h3>
              <p className="text-sm text-white/70">{getLabel("prop2Desc")}</p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-xl border border-white/5 bg-[#3B4427]/20">
              <div className="w-12 h-12 rounded-full border flex items-center justify-center mb-4 text-white" style={{ borderColor: themeConfig.colors.secondary, backgroundColor: "rgba(132,181,159,0.1)" }}>
                <Clock className="w-6 h-6" style={{ color: themeConfig.colors.secondary }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{getLabel("prop3Title")}</h3>
              <p className="text-sm text-white/70">{getLabel("prop3Desc")}</p>
            </div>

          </div>
        </div>
      </section>

      {/* ─── TOURS GRID ──────────────────────────────────────────────────── */}
      <section id="round-tours-grid" className="py-24 bg-white">
        <div className="container-custom">

          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase block mb-3" style={{ color: themeConfig.colors.primary }}>
              {getLabel("sectionTag")}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-wider">
              {getLabel("sectionTitle")}
            </h2>
            <div className="w-24 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: themeConfig.colors.primary }} />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tourPackages.map((pkg, idx) => {
              const localizedTitle = getLocalizedValue(pkg, "title", language);
              const localizedDescription = getLocalizedValue(pkg, "description", language);
              const localizedHighlights = getLocalizedValue(pkg, "highlights", language) || [];

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{
                    y: -12,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    borderColor: themeConfig.colors.secondary
                  }}
                  className="rounded-2xl overflow-hidden border border-gray-100 flex flex-col justify-between bg-white transition-all duration-300"
                >
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden group">
                    <img
                      src={pkg.images && pkg.images[0] ? pkg.images[0] : "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800"}
                      alt={localizedTitle}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                    {/* Duration Badge */}
                    <div
                      className="absolute top-4 left-4 text-white text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-full border border-white/20 backdrop-blur-md flex items-center gap-1.5"
                      style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      {pkg.greenCardText || `${pkg.duration?.days || 0} ${t.toursPage.durationDays} / ${pkg.duration?.nights || 0} ${t.toursPage.durationNights}`}
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute bottom-4 right-4 bg-white/95 text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-md">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="!text-black">{pkg.rating || 5.0} ({pkg.reviews || 0})</span>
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
                        <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase block mb-2">{t.toursPage.destinationsCovered}</span>
                        <div className="flex items-start gap-1.5">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: themeConfig.colors.primary }} />
                          <p className="text-xs text-gray-700 font-medium">
                            {pkg.destinations.slice(0, 4).join(", ")}
                            {pkg.destinations.length > 4 && ` +${pkg.destinations.length - 4} more`}
                          </p>
                        </div>
                      </div>

                      {/* Highlights list */}
                      <div className="border-t border-gray-100 pt-4 mb-6">
                        <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase block mb-2">{t.toursPage.tourHighlights}</span>
                        <div className="space-y-2">
                          {localizedHighlights.slice(0, 3).map((item: string, index: number) => (
                            <div key={index} className="flex items-start space-x-2">
                              <span className="text-xs mt-0.5" style={{ color: themeConfig.colors.primary }}>✦</span>
                              <p className="text-xs text-gray-700 leading-relaxed font-medium">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-3 mt-4 border-t border-gray-100 pt-5">
                      <Link href={`/tours/${pkg.slug}`}>
                        <button
                          className="w-full py-3 rounded-xl border-2 font-bold text-xs tracking-widest uppercase transition-all duration-200 hover:bg-gray-50 text-center"
                          style={{ borderColor: themeConfig.colors.primary, color: themeConfig.colors.primary, backgroundColor: themeConfig.colors.textLight }}
                        >
                          {t.packages.readMore}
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
          </div>

        </div>
      </section>

      {/* ─── INSTANT INQUIRY SECTION ──────────────────────────────────────── */}
      <section className="py-16 bg-[#2a301c] relative overflow-hidden">
        {/* Decorative Light effect */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/5 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-12 rounded-2xl border border-white/10 bg-[#3B4427] shadow-2xl">

            <div className="flex-1 text-center md:text-left">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase block mb-2" style={{ color: themeConfig.colors.secondary }}>{getLabel("customizeTag")}</span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                {getLabel("customizeTitle")}
              </h3>
              <p className="text-sm text-white/70 max-w-2xl leading-relaxed">
                {getLabel("customizeDesc")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openInquiryModal("Custom Itinerary Excursion")}
                className="px-8 py-3.5 rounded-lg font-bold text-xs tracking-wider uppercase text-white border transition-all duration-300 shadow-md"
                style={{ backgroundColor: themeConfig.colors.primary, borderColor: themeConfig.colors.secondary }}
              >
                {getLabel("inquireBtn")}
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/94717922356?text=Hello%20PrimeCarbar%20Travels!%20I%20would%20like%20to%20customize%20a%20private%20round%20tour%20package.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-lg font-bold text-xs tracking-wider uppercase text-gray-900 transition-all duration-300 flex items-center justify-center space-x-2 shadow-md bg-white border border-transparent hover:bg-gray-50"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{getLabel("whatsappBtn")}</span>
              </motion.a>
            </div>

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
                <span className="text-[10px] tracking-widest block uppercase mb-1 font-semibold" style={{ color: themeConfig.colors.primary }}>{getLabel("reserve")}</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                  {getLabel("modalTitle")}
                </h3>
                {formData.selectedPackage && (
                  <p className="text-xs mt-2 font-medium" style={{ color: themeConfig.colors.primary }}>
                    {getLabel("selectedText")}: {formData.selectedPackage}
                  </p>
                )}
                <div className="w-16 h-0.5 mx-auto mt-3" style={{ backgroundColor: themeConfig.colors.primary }} />
              </div>

              {/* Form fields */}
              {emailStatus === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4"
                  >
                    <Check className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Inquiry Sent Successfully!</h3>
                  <p className="text-sm text-gray-500 max-w-sm">
                    Your request has been sent to our team. We will get back to you at {formData.email} as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{getLabel("fullName")}</label>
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
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{getLabel("email")}</label>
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
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{getLabel("phone")}</label>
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
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{getLabel("startDate")}</label>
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
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{t.servicesPage.paxSelect}</label>
                      <select
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                          <option key={n} value={n}>{n} {n > 1 ? getLabel("travelersText") : getLabel("travelerText")}</option>
                        ))}
                        <option value="10+">{getLabel("groupText")}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{getLabel("selectedPackageLabel")}</label>
                    <select
                      name="selectedPackage"
                      value={formData.selectedPackage}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                    >
                      <option value="">Select a Tour</option>
                      {tourPackages.map(pkg => {
                        const localTitle = getLocalizedValue(pkg, "title", language);
                        return (
                          <option key={pkg.id} value={localTitle}>{localTitle}</option>
                        );
                      })}
                      <option value="Custom Itinerary Excursion">Customized Round Tour</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">{getLabel("specialRequests")}</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={getLabel("placeholderSpecial")}
                      className="w-full px-4 py-2.5 rounded-lg text-sm bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all resize-none"
                    />
                  </div>

                  <div className="flex flex-col space-y-3 pt-2">
                    {/* WhatsApp Submit Button */}
                    <motion.button
                      type="submit"
                      data-submit-type="whatsapp"
                      disabled={emailStatus === "submitting"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-lg font-bold text-sm tracking-wider uppercase text-white shadow-lg flex items-center justify-center space-x-2 transition-all duration-300 disabled:opacity-50"
                      style={{ backgroundColor: themeConfig.colors.primary }}
                    >
                      <Send className="w-4 h-4" />
                      <span>{getLabel("sendWhatsapp")}</span>
                    </motion.button>

                    {/* Email Submit Button */}
                    <motion.button
                      type="submit"
                      data-submit-type="email"
                      disabled={emailStatus === "submitting"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-lg font-bold text-sm tracking-wider uppercase border-2 flex items-center justify-center space-x-2 transition-all duration-300 shadow-md disabled:opacity-50"
                      style={{
                        borderColor: themeConfig.colors.primary,
                        color: themeConfig.colors.primary,
                      }}
                    >
                      {emailStatus === "submitting" ? (
                        <Loader2 className="w-4 h-4 animate-spin" style={{ color: themeConfig.colors.primary }} />
                      ) : (
                        <Mail className="w-4 h-4" style={{ color: themeConfig.colors.primary }} />
                      )}
                      <span style={{ color: themeConfig.colors.primary }}>
                        {emailStatus === "submitting" ? "Sending..." : getLabel("sendEmail")}
                      </span>
                    </motion.button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
