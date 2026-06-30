"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "@/config/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import {
  Target,
  Compass,
  Award,
  Users,
  MapPin,
  Palmtree,
  Gem,
  Star,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Package,
  Navigation,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"vision" | "mission">("vision");
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [dbAboutData, setDbAboutData] = useState<{
    texts?: any;
    images?: string[];
    founderImage?: string;
  }>({});

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "aboutme", "content"), (docSnap) => {
      if (docSnap.exists()) {
        setDbAboutData(docSnap.data());
      }
    }, (error) => {
      console.error("About frontend fetch error:", error);
    });
    return () => unsub();
  }, []);

  const currentAbout = {
    title: dbAboutData.texts?.title || t.aboutSection.title,
    visionText: dbAboutData.texts?.visionText || t.aboutSection.visionText,
    missionText: dbAboutData.texts?.missionText || t.aboutSection.missionText,
    yearsExperience: dbAboutData.texts?.yearsExperience || "15+",
    happyTravelers: dbAboutData.texts?.happyTravelers || "1000+",
    tourPackages: dbAboutData.texts?.tourPackages || "50+",
    destinationsCount: dbAboutData.texts?.destinationsCount || "25+",
    shortTitle: dbAboutData.texts?.shortTitle || "Plan Your Next Tour Today",
    benefitOneTitle: dbAboutData.texts?.benefitOneTitle || t.aboutSection.localExpertise,
    benefitOneSub: dbAboutData.texts?.benefitOneSub || t.aboutSection.localExpertiseDesc,
    benefitTwoTitle: dbAboutData.texts?.benefitTwoTitle || t.aboutSection.tailoredExperiences,
    benefitTwoSub: dbAboutData.texts?.benefitTwoSub || t.aboutSection.tailoredExperiencesDesc,
    benefitThreeTitle: dbAboutData.texts?.benefitThreeTitle || t.aboutSection.unbeatableValue,
    benefitThreeSub: dbAboutData.texts?.benefitThreeSub || t.aboutSection.unbeatableValueDesc,
    founderBadge: dbAboutData.texts?.founderBadge || "SLTDA CERTIFIED",
    founderName: dbAboutData.texts?.founderName || "Ajith Wickramasinghe, B. Sc. Mgt",
    founderTitle: dbAboutData.texts?.founderTitle || "National Tourist Guide Lecturer / Founder & Managing Director",
    founderBio: dbAboutData.texts?.founderBio || `PRIME CarBar Tours & Travels commenced its operations in 2009 in Galle, the Southern Capital of Sri Lanka, to cater to the growing transport and tour requirements in the tourism industry.\n\nInitially, we started as a transfer service with a unique approach to providing high-quality service at affordable rates. With the development of the country's situation, we expanded our services as a tour operator for our international guests. Today, we assist foreign travelers in fulfilling their transfers, travel arrangements, and round tours covering all of Sri Lanka.\n\nWe are based in Galle, the capital of the Southern Province, with our own fleet of vehicles to offer the best travel services for our exclusive clients.\n\nWe use only experienced and SLTDA-licensed tour guides and chauffeurs to ensure the quality of our services at competitive prices. Our tour experts are ready to help you craft your dream tour in Sri Lanka with unforgettable memories, including local experiences and hotel reservations matching your expectations. We are ready to provide services 24 hours a day, 365 days a year.\n\nOur services start with assistance at the airport, meeting and greeting, airport transfers, train ticket reservations, city tours, wildlife tours, whale watching tours, sightseeing tours, adventure tours, and customizable tours matching your expectations. We use comfortable luxury vehicles for the tours we organize, fully covered with road safety and insurance.\n\nAll our offers are transparent with no hidden costs. Our private airport transfer services from Colombo to any destination in Sri Lanka are available at the most competitive rates. Special discounts apply when you book tour packages including transport and accommodation through us. We work closely with most of the reputed hotels in Sri Lanka, from small homestays up to luxurious star-class hotels, offering agent rates to help reduce your travel cost. Please drop us an email with your requirements. We are ready to help you organize and experience the best holiday in Sri Lanka.`,
    founderYearsExcellence: dbAboutData.texts?.founderYearsExcellence || "15+ Years of Excellence",
    ctaButtonText: dbAboutData.texts?.ctaButtonText || t.aboutSection.planTour
  };

  const activeBentoImages = [
    dbAboutData.images?.[0] || "/aboutus/image1.jpg",
    dbAboutData.images?.[1] || "/aboutus/image2.jpg",
    dbAboutData.images?.[2] || "/aboutus/image3.jpg"
  ];
  
  const activeFounderImage = dbAboutData.founderImage || "/aboutus/founder.png";

  const stats = [
    { icon: Clock, value: currentAbout.yearsExperience, label: t.aboutSection.yearsExperience },
    { icon: Users, value: currentAbout.happyTravelers, label: t.aboutSection.happyTravelers },
    { icon: Package, value: currentAbout.tourPackages, label: t.aboutSection.tourPackages },
    { icon: Navigation, value: currentAbout.destinationsCount, label: t.aboutSection.destinationsCount },
  ];

  const benefitCards = [
    {
      icon: "🏛️",
      title: currentAbout.benefitOneTitle,
      desc: currentAbout.benefitOneSub,
    },
    {
      icon: "🌴",
      title: currentAbout.benefitTwoTitle,
      desc: currentAbout.benefitTwoSub,
    },
    {
      icon: "💎",
      title: currentAbout.benefitThreeTitle,
      desc: currentAbout.benefitThreeSub,
    },
  ];

  const nameParts = currentAbout.founderName.split(",");
  const nameMain = nameParts[0].trim();
  const nameSub = nameParts.slice(1).join(",").trim();

  return (
    <section
      id="about"
      className="relative py-20 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a2410 0%, #2a3518 40%, #1e2d14 100%)" }}
    >
      {/* Decorative background filigree SVG */}
      <div
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />
      {/* Gold bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

      <div className="container-custom relative z-10">

        {/* ── SECTION HEADER ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-bold tracking-[0.35em] uppercase px-5 py-2 rounded-full mb-4 border"
            style={{ color: "#C9A84C", borderColor: "rgba(201,168,76,0.4)", background: "rgba(201,168,76,0.08)" }}
          >
            ✦ {t.aboutSection.badge} ✦
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 2px 30px rgba(201,168,76,0.3)" }}
          >
            {currentAbout.title}
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[120px]" style={{ background: "linear-gradient(90deg, transparent, #C9A84C)" }} />
            <Star className="w-4 h-4" style={{ color: "#C9A84C" }} />
            <div className="h-px flex-1 max-w-[120px]" style={{ background: "linear-gradient(90deg, #C9A84C, transparent)" }} />
          </div>
        </motion.div>

        {/* ── MAIN TWO-COLUMN GRID ────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 items-start">

          {/* ════════════════════════════════
              LEFT COLUMN — Bento Grid
          ════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            {/* Bento image grid */}
            <div
              className="rounded-2xl overflow-hidden border"
              style={{ borderColor: "rgba(201,168,76,0.3)", boxShadow: "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.15)" }}
            >
              {/* Top image — Nine Arches Bridge */}
              <div className="relative h-48 image-zoom-hover overflow-hidden">
                <img
                  src={activeBentoImages[0]}
                  alt="Nine Arches Bridge Sri Lanka"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(26,36,16,0.7))" }} />
                <span
                  className="absolute bottom-3 left-4 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: "#C9A84C" }}
                >
                  🚂 Nine Arches Bridge
                </span>
              </div>

              {/* Bottom two images */}
              <div className="grid grid-cols-2 gap-0">
                <div className="relative h-40 image-zoom-hover overflow-hidden border-t border-r" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
                  <img
                    src={activeBentoImages[1]}
                    alt="Sri Lankan Elephants"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(26,36,16,0.7))" }} />
                  <span className="absolute bottom-2 left-3 text-xs font-semibold" style={{ color: "#C9A84C" }}>🐘 Wildlife Safari</span>
                </div>
                <div className="relative h-40 image-zoom-hover overflow-hidden border-t" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
                  <img
                    src={activeBentoImages[2]}
                    alt="Golden Beach Sri Lanka"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(26,36,16,0.7))" }} />
                  <span className="absolute bottom-2 left-3 text-xs font-semibold" style={{ color: "#C9A84C" }}>🏖️ Golden Beaches</span>
                </div>
              </div>
            </div>

            {/* Vision / Mission tabs */}
            <div
              className="rounded-2xl p-6 border"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(16px)",
                borderColor: "rgba(201,168,76,0.25)",
                boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
              }}
            >
              {/* Tab switcher - Desktop only */}
              <div className="hidden md:flex gap-3 mb-5">
                {(["vision", "mission"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold tracking-widest uppercase transition-all duration-300"
                    style={{
                      background: activeTab === tab ? "linear-gradient(135deg, rgba(201,168,76,0.25), rgba(201,168,76,0.1))" : "rgba(255,255,255,0.04)",
                      color: activeTab === tab ? "#C9A84C" : "rgba(255,255,255,0.5)",
                      border: `1px solid ${activeTab === tab ? "rgba(201,168,76,0.5)" : "rgba(255,255,255,0.1)"}`,
                      boxShadow: activeTab === tab ? "0 0 20px rgba(201,168,76,0.15)" : "none",
                    }}
                  >
                    {tab === "vision" ? <Target className="w-4 h-4" /> : <Compass className="w-4 h-4" />}
                    {tab === "vision" ? t.aboutSection.visionTab : t.aboutSection.missionTab}
                  </button>
                ))}
              </div>

              {/* Desktop view content */}
              <div className="hidden md:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="p-4 rounded-xl"
                    style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
                      {activeTab === "vision" ? currentAbout.visionText : currentAbout.missionText}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile stacked view (hidden on desktop) */}
              <div className="md:hidden flex flex-col gap-6">
                {/* Our Mission */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase" style={{ color: "#C9A84C" }}>
                    <Compass className="w-4 h-4" />
                    {t.aboutSection.missionTab}
                  </div>
                  <div
                    className="p-4 rounded-xl"
                    style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
                      {currentAbout.missionText}
                    </p>
                  </div>
                </div>

                {/* Our Vision */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase" style={{ color: "#C9A84C" }}>
                    <Target className="w-4 h-4" />
                    {t.aboutSection.visionTab}
                  </div>
                  <div
                    className="p-4 rounded-xl"
                    style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
                      {currentAbout.visionText}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Banner */}
            <div
              className="rounded-2xl p-1 border"
              style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.9), rgba(180,140,40,0.9), rgba(201,168,76,0.9))", borderColor: "#C9A84C" }}
            >
              <div
                className="rounded-xl px-4 py-4 grid grid-cols-4 gap-2"
                style={{ background: "rgba(20,30,12,0.85)", backdropFilter: "blur(10px)" }}
              >
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="text-center group cursor-default">
                    <Icon className="w-5 h-5 mx-auto mb-1 transition-transform group-hover:scale-110" style={{ color: "#C9A84C" }} />
                    <div className="text-xl font-extrabold" style={{ color: "#C9A84C" }}>{value}</div>
                    <div className="text-xs leading-tight" style={{ color: "rgba(255,255,255,0.65)" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Plan CTA */}
            <p className="text-center text-sm font-semibold tracking-widest uppercase" style={{ color: "rgba(201,168,76,0.6)" }}>
              ✦ {currentAbout.shortTitle} ✦
            </p>
          </motion.div>

          {/* ════════════════════════════════
              RIGHT COLUMN — Founder Profile
          ════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            {/* Section heading */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(201,168,76,0.6), transparent)" }} />
              <h3
                className="text-sm font-bold tracking-[0.2em] uppercase text-center"
                style={{ color: "#C9A84C" }}
              >
                {t.aboutSection.founderTitle}
              </h3>
              <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.6))" }} />
            </div>

            {/* Benefit Cards */}
            <div className="grid grid-cols-1 gap-4">
              {benefitCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flex items-start gap-4 p-4 rounded-xl border transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(12px)",
                    borderColor: "rgba(201,168,76,0.2)",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.2)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.5)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 30px rgba(201,168,76,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.2)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 20px rgba(0,0,0,0.2)";
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.08))", border: "1px solid rgba(201,168,76,0.3)" }}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1" style={{ color: "#C9A84C" }}>{card.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{card.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Founder Profile Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="rounded-2xl overflow-hidden border"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)",
                borderColor: "rgba(201,168,76,0.35)",
                boxShadow: "0 8px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(201,168,76,0.1)",
              }}
            >
              {/* Gold header bar */}
              <div
                className="px-5 py-3 flex items-center gap-3"
                style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.06))", borderBottom: "1px solid rgba(201,168,76,0.25)" }}
              >
                <Award className="w-4 h-4" style={{ color: "#C9A84C" }} />
                <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: "#C9A84C" }}>
                  {t.aboutSection.founderProfile}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-0">
                {/* Founder photo */}
                <div className="relative sm:w-2/5 flex-shrink-0">
                  <img
                    src={activeFounderImage}
                    alt={`${nameMain} - Founder & MD`}
                    className="w-full h-64 sm:h-full object-cover object-top"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to right, transparent 60%, rgba(20,30,12,0.6)), linear-gradient(to top, rgba(20,30,12,0.5) 0%, transparent 40%)",
                    }}
                  />
                  {/* SLTDA Badge */}
                  <div
                    className="absolute bottom-3 left-3 px-2 py-1 rounded-lg flex items-center gap-1.5"
                    style={{
                      background: "linear-gradient(135deg, #C9A84C, #a07a20)",
                      boxShadow: "0 4px 15px rgba(201,168,76,0.5)",
                    }}
                  >
                    <Star className="w-3 h-3 text-white" />
                    <span className="text-white text-xs font-bold tracking-wide">{currentAbout.founderBadge}</span>
                  </div>
                </div>

                {/* Founder info */}
                <div className="sm:w-3/5 p-5 flex flex-col justify-between">
                  <div>
                    <h3
                      className="text-lg font-extrabold leading-tight mb-1"
                      style={{ color: "#C9A84C", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {nameMain}
                      {nameSub && (
                        <>
                          ,{" "}
                          <span className="text-base font-semibold" style={{ color: "rgba(201,168,76,0.75)" }}>{nameSub}</span>
                        </>
                      )}
                    </h3>
                    <p
                      className="text-xs font-semibold mb-3 leading-snug"
                      style={{ color: "rgba(201,168,76,0.65)" }}
                    >
                      {currentAbout.founderTitle}
                    </p>

                    <div className="h-px w-full mb-3" style={{ background: "linear-gradient(90deg, rgba(201,168,76,0.4), transparent)" }} />

                    {(() => {
                      const bioText = currentAbout.founderBio;
                      const paragraphs = bioText.split(/\n+/).map((p: string) => p.trim()).filter(Boolean);
                      const isLong = paragraphs.length > 2 || bioText.length > 350;
                      
                      return (
                        <>
                          <div
                            className="text-xs leading-relaxed transition-all duration-300"
                            style={{ color: "rgba(255,255,255,0.75)" }}
                          >
                            {isLong && !isBioExpanded ? (
                              <>
                                <p className="mb-3">{paragraphs[0]}</p>
                                <p>{paragraphs[1]}...</p>
                              </>
                            ) : (
                              paragraphs.map((p: string, idx: number) => (
                                <p key={idx} className={idx < paragraphs.length - 1 ? "mb-3" : ""}>
                                  {p}
                                </p>
                              ))
                            )}
                          </div>
                          
                          {isLong && (
                            <button
                              onClick={() => setIsBioExpanded(!isBioExpanded)}
                              className="inline-flex items-center gap-1 text-xs font-bold mt-3 transition-colors duration-200 hover:text-white focus:outline-none"
                              style={{ color: "#C9A84C" }}
                            >
                              {isBioExpanded ? (
                                <>
                                  Read Less <ChevronUp className="w-3 h-3" />
                                </>
                              ) : (
                                <>
                                  Read More <ChevronDown className="w-3 h-3" />
                                </>
                              )}
                            </button>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  {/* Rating stars */}
                  <div className="flex items-center gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" style={{ color: "#C9A84C" }} />
                    ))}
                    <span className="text-xs ml-2" style={{ color: "rgba(255,255,255,0.5)" }}>{currentAbout.founderYearsExcellence}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 group"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #a07a20)",
                color: "#1a2410",
                boxShadow: "0 6px 30px rgba(201,168,76,0.4)",
              }}
            >
              {currentAbout.ctaButtonText}
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
