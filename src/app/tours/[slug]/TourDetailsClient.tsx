"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Calendar, Users, Share2, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { themeConfig } from "@/config/themeConfig";
import { useCurrency } from "@/contexts/CurrencyContext";
import TourTimeline from "@/components/tours/TourTimeline";
import StickyDayNavigation from "@/components/tours/StickyDayNavigation";
import InclusionsExclusions from "@/components/tours/InclusionsExclusions";
import FloatingBookingPanel from "@/components/tours/FloatingBookingPanel";
import type { TourPackage } from "@/config/packages";
import { useLanguage } from "@/contexts/LanguageContext";

interface TourDetailsClientProps {
  tour: TourPackage;
}

export default function TourDetailsClient({ tour }: TourDetailsClientProps) {
  const { convertPrice } = useCurrency();
  const { t, language } = useLanguage();
  const router = useRouter();
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getLocalizedValue = (item: any, field: string, lang: string) => {
    if (lang !== "EN" && item.localized?.[lang]?.[field]) {
      return item.localized[lang][field];
    }
    return item[field];
  };

  // Dynamically translate all fields of the tour object
  const localizedTour = {
    ...tour,
    title: getLocalizedValue(tour, "title", language),
    description: getLocalizedValue(tour, "description", language),
    highlights: getLocalizedValue(tour, "highlights", language),
    included: getLocalizedValue(tour, "included", language),
    excluded: getLocalizedValue(tour, "excluded", language),
    notes: getLocalizedValue(tour, "notes", language),
    itinerary: tour.itinerary.map((day) => {
      if (language !== "EN" && tour.localized?.[language]?.itinerary) {
        const localDay = tour.localized[language].itinerary.find((d) => d.day === day.day);
        if (localDay) {
          return {
            ...day,
            title: localDay.title || day.title,
            description: localDay.description || day.description,
            places: localDay.places || day.places,
            accommodation: localDay.accommodation || day.accommodation,
            meals: localDay.meals || day.meals,
            driveTime: localDay.driveTime || day.driveTime,
          };
        }
      }
      return day;
    }),
  };

  const uiLabels = {
    overview: {
      EN: "Tour Overview",
      DE: "Tour-Übersicht",
      FR: "Aperçu du circuit",
      IT: "Panoramica del tour"
    },
    highlights: {
      EN: "Tour Highlights",
      DE: "Tour-Highlights",
      FR: "Points forts du circuit",
      IT: "Punti salienti del tour"
    },
    destinations: {
      EN: "Destinations Covered",
      DE: "Abgedeckte Reiseziele",
      FR: "Destinations couvertes",
      IT: "Destinazioni incluse"
    },
    itineraryTitle: {
      EN: "Day by Day Itinerary",
      DE: "Tagesprogramm",
      FR: "Itinéraire jour par jour",
      IT: "Itinerario giorno per giorno"
    },
    includedExcluded: {
      EN: "What's Included & Excluded",
      DE: "Was ist inbegriffen & ausgeschlossen",
      FR: "Ce qui est inclus & exclu",
      IT: "Cosa è incluso & escluso"
    },
    specialNote: {
      EN: "Special Note",
      DE: "Besonderer Hinweis",
      FR: "Note spéciale",
      IT: "Nota speciale"
    },
    quickInfo: {
      EN: "Quick Info",
      DE: "Schnellinfo",
      FR: "Infos rapides",
      IT: "Informazioni rapide"
    },
    duration: {
      EN: "Duration",
      DE: "Dauer",
      FR: "Durée",
      IT: "Durata"
    },
    rating: {
      EN: "Rating",
      DE: "Bewertung",
      FR: "Note",
      IT: "Valutazione"
    },
    reviews: {
      EN: "Reviews",
      DE: "Bewertungen",
      FR: "Avis",
      IT: "Recensioni"
    },
    category: {
      EN: "Category",
      DE: "Kategorie",
      FR: "Catégorie",
      IT: "Categoria"
    },
    destinationsCount: {
      EN: "Destinations",
      DE: "Reiseziele",
      FR: "Destinations",
      IT: "Destinazioni"
    }
  };

  const currentLabels = {
    overview: uiLabels.overview[language] || uiLabels.overview.EN,
    highlights: uiLabels.highlights[language] || uiLabels.highlights.EN,
    destinations: uiLabels.destinations[language] || uiLabels.destinations.EN,
    itineraryTitle: uiLabels.itineraryTitle[language] || uiLabels.itineraryTitle.EN,
    includedExcluded: uiLabels.includedExcluded[language] || uiLabels.includedExcluded.EN,
    specialNote: uiLabels.specialNote[language] || uiLabels.specialNote.EN,
    quickInfo: uiLabels.quickInfo[language] || uiLabels.quickInfo.EN,
    duration: uiLabels.duration[language] || uiLabels.duration.EN,
    rating: uiLabels.rating[language] || uiLabels.rating.EN,
    reviews: uiLabels.reviews[language] || uiLabels.reviews.EN,
    category: uiLabels.category[language] || uiLabels.category.EN,
    destinationsCount: uiLabels.destinationsCount[language] || uiLabels.destinationsCount.EN,
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        {/* Go Back button */}
        <div className="absolute top-24 md:top-28 left-0 right-0 z-20 pointer-events-none">
          <div className="container-custom flex justify-start">
            <button
              onClick={() => router.back()}
              className="pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-white bg-black/45 backdrop-blur-md border border-white/20 hover:bg-black/60 hover:text-[#C9A84C] hover:border-[#C9A84C]/50 transition-all shadow-lg active:scale-95 cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Go Back
            </button>
          </div>
        </div>
        {/* Background Image Carousel */}
        <div className="absolute inset-0">
          {localizedTour.images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={img}
                alt={`${localizedTour.title} - Image ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover object-center"
                placeholder="blur"
                blurDataURL={`data:image/svg+xml;base64,${typeof window === 'undefined' ? Buffer.from('<svg width="1920" height="1080" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="g"><stop stop-color="#333" offset="20%" /><stop stop-color="#222" offset="50%" /><stop stop-color="#333" offset="70%" /></linearGradient></defs><rect width="1920" height="1080" fill="#333" /><rect id="r" width="1920" height="1080" fill="url(#g)" /><animate xlink:href="#r" attributeName="x" from="-1920" to="1920" dur="1s" repeatCount="indefinite"  /></svg>').toString('base64') : window.btoa('<svg width="1920" height="1080" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="g"><stop stop-color="#333" offset="20%" /><stop stop-color="#222" offset="50%" /><stop stop-color="#333" offset="70%" /></linearGradient></defs><rect width="1920" height="1080" fill="#333" /><rect id="r" width="1920" height="1080" fill="url(#g)" /><animate xlink:href="#r" attributeName="x" from="-1920" to="1920" dur="1s" repeatCount="indefinite"  /></svg>')}`}
              />
            </div>
          ))}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)`,
            }}
          />
        </div>

        {/* Image Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {localizedTour.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentImageIndex ? "w-8 bg-white" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom h-full flex flex-col justify-end pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Category Badge */}
            <div className="inline-block mb-4">
              <span
                className="px-4 py-2 rounded-full text-sm font-semibold text-white backdrop-blur-sm"
                style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
              >
                {localizedTour.category.toUpperCase().replace("-", " ")}
              </span>
            </div>

            {/* Title */}
            <h1 className="heading-hero text-white mb-4 drop-shadow-2xl">{localizedTour.title}</h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-white/90 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>
                  {localizedTour.duration.days} {t.toursPage.durationDays} / {localizedTour.duration.nights} {t.toursPage.durationNights}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{localizedTour.destinations.length} {currentLabels.destinationsCount}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span>
                  {localizedTour.rating} ({localizedTour.reviews} {currentLabels.reviews.toLowerCase()})
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 mt-4">
              <button className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                <Share2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Column - Itinerary */}
            <div className="lg:col-span-2">
              {/* Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl font-heading font-bold mb-4" style={{ color: themeConfig.colors.textDark }}>
                  {currentLabels.overview}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">{localizedTour.description}</p>
              </motion.div>

              {/* Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl font-heading font-bold mb-6" style={{ color: themeConfig.colors.textDark }}>
                  {currentLabels.highlights}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(localizedTour.highlights as string[]).map((highlight: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 rounded-lg"
                      style={{ backgroundColor: themeConfig.colors.lightBg }}
                    >
                      <div
                        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1"
                        style={{ backgroundColor: themeConfig.colors.primary }}
                      >
                        <Star className="w-4 h-4 text-white fill-white" />
                      </div>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Destinations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl font-heading font-bold mb-6" style={{ color: themeConfig.colors.textDark }}>
                  {currentLabels.destinations}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {localizedTour.destinations.map((destination, index) => (
                    <div
                      key={index}
                      className="px-5 py-3 rounded-full font-medium text-white"
                      style={{ backgroundColor: themeConfig.colors.primary }}
                    >
                      {destination}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Day by Day Itinerary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl font-heading font-bold mb-8" style={{ color: themeConfig.colors.textDark }}>
                  {currentLabels.itineraryTitle}
                </h2>
                <TourTimeline
                  itinerary={localizedTour.itinerary}
                  activeDay={activeDay}
                  onDayClick={setActiveDay}
                  packageImages={localizedTour.images}
                />
              </motion.div>

              {/* Inclusions & Exclusions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl font-heading font-bold mb-8" style={{ color: themeConfig.colors.textDark }}>
                  {currentLabels.includedExcluded}
                </h2>
                <InclusionsExclusions included={localizedTour.included} excluded={localizedTour.excluded} />
              </motion.div>

              {/* Special Notes */}
              {localizedTour.notes && localizedTour.notes.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-12 p-6 rounded-2xl border bg-emerald-50/20 border-emerald-500/30"
                >
                  <h3 className="text-lg font-heading font-bold text-emerald-400 mb-3">
                    {currentLabels.specialNote}
                  </h3>
                  <ul className="space-y-2.5">
                    {(localizedTour.notes as string[]).map((note: string, index: number) => (
                      <li key={index} className="flex items-start gap-2.5 text-white/90 text-sm leading-relaxed">
                        <span className="text-emerald-400 font-bold mt-0.5">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Sidebar - Booking Info */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="neomorphic rounded-2xl p-6 mb-6 bg-white"
                >
                  <h3 className="font-heading font-bold text-xl mb-4">{currentLabels.quickInfo}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">{currentLabels.duration}</span>
                      <span className="font-semibold text-gray-900">
                        {localizedTour.duration.days}D / {localizedTour.duration.nights}N
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">{currentLabels.rating}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900">{localizedTour.rating}/5</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">{currentLabels.reviews}</span>
                      <span className="font-semibold text-gray-900">{localizedTour.reviews}</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-gray-600">{currentLabels.category}</span>
                      <span className="font-semibold text-gray-900 capitalize">
                        {localizedTour.category.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Need Help Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="rounded-2xl p-6"
                  style={{
                    background: `linear-gradient(135deg, ${themeConfig.colors.primary} 0%, ${themeConfig.colors.secondary} 100%)`,
                  }}
                >
                  <h3 className="font-heading font-bold text-xl text-white mb-4">{t.tourDetails.needHelp}</h3>
                  <p className="text-white/90 text-sm mb-6">
                    {t.tourDetails.helpText}
                  </p>
                  <div className="space-y-3">
                    <a
                      href={`tel:${themeConfig.contact.hotline}`}
                      className="block w-full py-3 px-4 bg-white text-center rounded-xl font-semibold transition-all hover:shadow-lg"
                      style={{ color: themeConfig.colors.primary }}
                    >
                      <Users className="w-5 h-5 inline mr-2" />
                      {t.tourDetails.callUsNow}
                    </a>
                    <a
                      href={`mailto:${themeConfig.contact.email}`}
                      className="block w-full py-3 px-4 bg-white/20 text-white text-center rounded-xl font-semibold transition-all hover:bg-white/30 backdrop-blur-sm"
                    >
                      {t.tourDetails.sendEmail}
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Day Navigation */}
      <StickyDayNavigation
        totalDays={localizedTour.itinerary.length}
        activeDay={activeDay}
        onDayClick={setActiveDay}
      />

      {/* Floating Booking Panel */}
      <FloatingBookingPanel
        tourTitle={localizedTour.title}
        price={localizedTour.price.from}
        duration={localizedTour.duration}
      />
    </main>
  );
}
