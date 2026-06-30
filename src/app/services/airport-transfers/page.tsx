"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import ScrollTimePicker from "@/components/common/ScrollTimePicker";
import { useLanguage } from "@/contexts/LanguageContext";
import { db } from "@/config/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { saveInquiry } from "@/utils/saveInquiry";

// ─── Data ───────────────────────────────────────────────────────────────────

const rates = [
  { destination: "Colombo City", price: 30, badge: "🏙️", popular: false },
  { destination: "Wadduwa, Kalutara", price: 50, badge: "🌊", popular: false },
  { destination: "Bentota, Beruwala, Aluthgama", price: 60, badge: "🏖️", popular: true },
  { destination: "Ahungalla, Kosgoda, Balapitiya, Ambalangoda", price: 65, badge: "🐢", popular: false },
  { destination: "Hikkaduwa, Akurala, Dodanduwa", price: 75, badge: "🤿", popular: true },
  { destination: "Galle, Unawatuna, Rathgama", price: 80, badge: "🏰", popular: true },
  { destination: "Weligama, Midigama, Mirissa", price: 90, badge: "🐋", popular: false },
  { destination: "Matara, Polhena", price: 95, badge: "🌅", popular: false },
  { destination: "Hiriketiya, Dikwella, Tangalle", price: 105, badge: "🌴", popular: false },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function AirportTransfersPage() {
  const { t, language } = useLanguage();

  const [dbHero, setDbHero] = useState<any>(null);
  const [dbRatesConfig, setDbRatesConfig] = useState<any>(null);
  const [dbTable, setDbTable] = useState<any[] | null>(null);

  useEffect(() => {
    const unsubHero = onSnapshot(doc(db, "tourPackages", "defaultPackages", "Private Airport Transfers", "hero"), (docSnap) => {
      if (docSnap.exists()) {
        setDbHero(docSnap.data());
      }
    }, (err) => console.error("Error reading hero:", err));

    const unsubRates = onSnapshot(doc(db, "tourPackages", "defaultPackages", "Private Airport Transfers", "rates"), (docSnap) => {
      if (docSnap.exists()) {
        setDbRatesConfig(docSnap.data());
      }
    }, (err) => console.error("Error reading rates config:", err));

    const unsubTable = onSnapshot(doc(db, "tourPackages", "defaultPackages", "Private Airport Transfers", "table"), (docSnap) => {
      if (docSnap.exists()) {
        setDbTable(docSnap.data().rows || []);
      }
    }, (err) => console.error("Error reading rates table:", err));

    return () => {
      unsubHero();
      unsubRates();
      unsubTable();
    };
  }, []);

  const [form, setForm] = useState({
    date: "",
    time: "",
    pickup: "",
    destination: "",
    adults: "1",
    children: "0",
    luggage: "1",
    requests: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
          Date: form.date,
          Time: form.time,
          Pickup_Location: form.pickup,
          Destination: form.destination,
          Adults: form.adults,
          Children: form.children,
          Luggage: form.luggage,
          Special_Requests: form.requests || "No special requests",
          _subject: `New Airport Transfer Request - ${form.pickup} to ${form.destination}`,
          _template: "table"
        }),
      });
    } catch (err) {
      console.error("Email submission error:", err);
    }

    // Save to Firebase Firestore
    await saveInquiry("airport-transfers", {
      Date: form.date,
      Time: form.time,
      Pickup_Location: form.pickup,
      Destination: form.destination,
      Adults: form.adults,
      Children: form.children,
      Luggage: form.luggage,
      Special_Requests: form.requests || "No special requests",
    });

    // Also send via WhatsApp
    const msg = `*Private Airport Transfer Request*%0A%0A📅 Date: ${form.date}%0A⏰ Time: ${form.time}%0A📍 Pickup: ${form.pickup}%0A🏁 Destination: ${form.destination}%0A👥 Adults: ${form.adults} | Children: ${form.children}%0A🧳 Luggage: ${form.luggage}%0A📝 Requests: ${form.requests}`;
    window.open(`https://wa.me/94717922356?text=${msg}`, "_blank");
  };

  const whyUsData = {
    EN: [
      {
        icon: "🛡️",
        title: "Professionally Certified Chauffeurs",
        desc: "All our drivers are SLTDA registered, licensed, and trained to the highest professional standards.",
      },
      {
        icon: "🚐",
        title: "Flexible Options",
        desc: "Spacious larger vans & coaches, child safety seats, waiting, and shopping stop needs covered.",
      },
      {
        icon: "🗺️",
        title: "Expert Ceylon Tourism Knowledge",
        desc: "Trusted expertise in Sri Lanka tourism — your chauffeur is your local guide too.",
      },
      {
        icon: "💱",
        title: "Multi-Currency Accepted",
        desc: "We accept USD, EURO, GBP, JPY, or any reputed world currency for your convenience.",
      },
    ],
    DE: [
      {
        icon: "🛡️",
        title: "Professionell zertifizierte Chauffeure",
        desc: "Alle unsere Fahrer sind bei der SLTDA registriert, lizenziert und nach höchsten professionellen Standards geschult.",
      },
      {
        icon: "🚐",
        title: "Flexible Optionen",
        desc: "Geräumige größere Vans & Busse, Kindersitze, Wartezeiten und Einkaufsstopps abgedeckt.",
      },
      {
        icon: "🗺️",
        title: "Expertenwissen über Ceylon-Tourismus",
        desc: "Vertrauenswürdige Expertise im Sri Lanka-Tourismus — Ihr Chauffeur ist auch Ihr lokaler Reiseführer.",
      },
      {
        icon: "💱",
        title: "Mehrere Währungen akzeptiert",
        desc: "Wir akzeptieren USD, EURO, GBP, JPY oder jede andere renommierte Weltwährung für Ihre Bequemlichkeit.",
      },
    ],
    FR: [
      {
        icon: "🛡️",
        title: "Chauffeurs certifiés professionnels",
        desc: "Tous nos chauffeurs sont enregistrés auprès de la SLTDA, agréés et formés aux normes professionnelles les plus élevées.",
      },
      {
        icon: "🚐",
        title: "Options flexibles",
        desc: "Fourgonnettes et autocars spacieux, sièges de sécurité pour enfants, besoins d'attente et d'achats couverts.",
      },
      {
        icon: "🗺️",
        title: "Connaissance experte du tourisme à Ceylan",
        desc: "Expertise de confiance dans le tourisme au Sri Lanka — votre chauffeur est également votre guide local.",
      },
      {
        icon: "💱",
        title: "Multi-devises acceptées",
        desc: "Nous acceptons USD, EURO, GBP, JPY ou toute autre devise mondiale réputée pour votre commodité.",
      },
    ],
    IT: [
      {
        icon: "🛡️",
        title: "Autisti professionisti certificati",
        desc: "Tutti i nostri autisti sono registrati SLTDA, con licenza e addestrati secondo i più alti standard professionali.",
      },
      {
        icon: "🚐",
        title: "Opzioni flessibili",
        desc: "Furgoni e autobus spaziosi, seggiolini per bambini, attesa e soste per lo shopping coperte.",
      },
      {
        icon: "🗺️",
        title: "Conoscenza esperta del turismo a Ceylon",
        desc: "Fidata esperienza nel turismo in Sri Lanka — il tuo autista è anche la tua guida locale.",
      },
      {
        icon: "💱",
        title: "Accettate multi-valute",
        desc: "Accettiamo USD, EURO, GBP, JPY o qualsiasi altra valuta mondiale per la tua comodità.",
      },
    ],
  };

  const pageLabels = {
    tag: {
      EN: "Sri Lanka Tours",
      DE: "Sri Lanka Touren",
      FR: "Tours au Sri Lanka",
      IT: "Tour in Sri Lanka"
    },
    heroTitle: {
      EN: "Sri Lanka Private Airport Transfers",
      DE: "Private Flughafentransfers in Sri Lanka",
      FR: "Transferts aéroport privés au Sri Lanka",
      IT: "Trasferimenti aeroportuali privati in Sri Lanka"
    },
    heroPoint1: {
      EN: "✦ Stress-free, Seamless & Timely Transfers with Comfort & Safety.",
      DE: "✦ Stressfreie, nahtlose & pünktliche Transfers mit Komfort & Sicherheit.",
      FR: "✦ Transferts sans stress, fluides & rapides avec confort & sécurité.",
      IT: "✦ Trasferimenti senza stress, fluidi e tempestivi con comfort e sicurezza."
    },
    heroPoint2: {
      EN: "✦ Transparent Fixed Pricing, No Hidden Charges.",
      DE: "✦ Transparente Festpreise, keine versteckten Kosten.",
      FR: "✦ Tarification fixe transparente, sans frais cachés.",
      IT: "✦ Prezzi fissi trasparenti, nessun costo nascosto."
    },
    bookBtn: {
      EN: "Book Your Transfer →",
      DE: "Transfer buchen →",
      FR: "Réserver votre transfert →",
      IT: "Prenota il tuo trasferimento →"
    },
    ratesBtn: {
      EN: "View Rates ↓",
      DE: "Preise anzeigen ↓",
      FR: "Voir les tarifs ↓",
      IT: "Visualizza le tariffe ↓"
    },
    from: {
      EN: "From",
      DE: "Ab",
      FR: "À partir de",
      IT: "Da"
    },
    trip: {
      EN: "USD / Trip",
      DE: "USD / Fahrt",
      FR: "USD / Trajet",
      IT: "USD / Corsa"
    },
    ratesTag: {
      EN: "Fixed Pricing",
      DE: "Festpreise",
      FR: "Tarifs fixes",
      IT: "Prezzi fissi"
    },
    ratesTitle: {
      EN: "Airport Transfer Rates",
      DE: "Flughafentransfer-Preise",
      FR: "Tarifs des transferts aéroport",
      IT: "Tariffe per i trasferimenti"
    },
    ratesSubtitle: {
      EN: "CMB Airport (BIA) — One Way or Return",
      DE: "Flughafen CMB (BIA) — Einfache Fahrt oder Rückfahrt",
      FR: "Aéroport de CMB (BIA) — Aller simple ou Retour",
      IT: "Aeroporto CMB (BIA) — Solo andata o ritorno"
    },
    destCol: {
      EN: "Destination (Cities / Areas)",
      DE: "Reiseziel (Städte / Regionen)",
      FR: "Destination (Villes / Zones)",
      IT: "Destinazione (Città / Zone)"
    },
    badgeCol: {
      EN: "Badge",
      DE: "Symbol",
      FR: "Badge",
      IT: "Simbolo"
    },
    priceCol: {
      EN: "Fixed Price (USD)",
      DE: "Festpreis (USD)",
      FR: "Prix fixe (USD)",
      IT: "Prezzo fisso (USD)"
    },
    popular: {
      EN: "Popular",
      DE: "Beliebt",
      FR: "Populaire",
      IT: "Popolare"
    },
    footerNote: {
      EN: "*One-way transfer to/from BIA (CMB). Air-conditioned Sedan (e.g., Toyota Prius, Axio, Honda Fit Shuttle) for 3 Adults + 1 Child or 2 Adults + 2 Children + 3 check-in bags. For Toyota Prius Alpha (4 Adults + 4 bags), request a special addon. Rates include Meet & Greet, expressway tolls, and parking.*",
      DE: "*Einwegtransfer zum/vom BIA (CMB). Klimatisierte Limousine (z.B. Toyota Prius, Axio, Honda Fit Shuttle) für 3 Erwachsene + 1 Kind oder 2 Erwachsene + 2 Kinder + 3 Gepäckstücke. Für Toyota Prius Alpha (4 Erwachsene + 4 Gepäckstücke) fordern Sie bitte ein spezielles Addon an. Die Preise beinhalten Meet & Greet, Autobahngebühren und Parken.*",
      FR: "*Transfert aller simple de/vers BIA (CMB). Berline climatisée (ex. Toyota Prius, Axio, Honda Fit Shuttle) pour 3 adultes + 1 enfant ou 2 adultes + 2 enfants + 3 bagages enregistrés. Pour Toyota Prius Alpha (4 adultes + 4 bagages), demandez un supplément spécial. Les tarifs incluent l'accueil, les péages d'autoroute et le parking.*",
      IT: "*Trasferimento di sola andata da/per BIA (CMB). Berlina con aria condizionata (es. Toyota Prius, Axio, Honda Fit Shuttle) per 3 adulti + 1 bambino o 2 adulti + 2 bambini + 3 bagagli. Per Toyota Prius Alpha (4 adulti + 4 bagagli), richiedi un supplemento speciale. Le tariffe includono Meet & Greet, pedaggi autostradali e parcheggio.*"
    },
    promise: {
      EN: "Our Promise",
      DE: "Unser Versprechen",
      FR: "Notre promesse",
      IT: "La nostra promessa"
    },
    whyChooseUs: {
      EN: "Why Choose Us?",
      DE: "Warum uns wählen?",
      FR: "Pourquoi nous choisir ?",
      IT: "Perché scegliere noi?"
    },
    specialTitle: {
      EN: "Special & Exclusive Requirements?",
      DE: "Spezielle & exklusive Anforderungen?",
      FR: "Besoins spéciaux & exclusifs ?",
      IT: "Requisiti speciali ed esclusivi?"
    },
    specialDesc: {
      EN: "Plan a tour for more than 3 passengers, need a larger vehicle, child seats, or want to explore while transferring? Contact us! We are fully flexible.",
      DE: "Planen Sie eine Tour für mehr als 3 Passagiere, benötigen Sie ein größeres Fahrzeug, Kindersitze oder möchten Sie während des Transfers die Gegend erkunden? Kontaktieren Sie uns! Wir sind völlig flexibel.",
      FR: "Vous planifiez un circuit pour plus de 3 passagers, vous avez besoin d'un véhicule plus grand, de sièges enfants ou vous souhaitez explorer pendant le transfert ? Contactez-nous ! Nous sommes totalement flexibles.",
      IT: "Stai pianificando un tour per più di 3 passeggeri, hai bisogno di un veicolo più grande, seggiolini per bambini o vuoi esplorare durante il trasferimento? Contattaci! Siamo flessibili."
    },
    instantMsg: {
      EN: "Send Instant Message",
      DE: "Sofortnachricht senden",
      FR: "Envoyer un message instantané",
      IT: "Invia messaggio istantaneo"
    },
    formTag: {
      EN: "Book Now",
      DE: "Jetzt buchen",
      FR: "Réserver maintenant",
      IT: "Prenota ora"
    },
    formTitle: {
      EN: "Request Your Private Airport Transfer",
      DE: "Fordern Sie Ihren privaten Flughafentransfer an",
      FR: "Demandez votre transfert aéroport privé",
      IT: "Richiedi il tuo trasferimento aeroportuale privato"
    },
    formDesc: {
      EN: "Fill out the form and we'll provide you with a customized quote within minutes. Experience stress-free, door-to-door luxury travel across Sri Lanka with our professional chauffeur service.",
      DE: "Füllen Sie das Formular aus und wir erstellen Ihnen innerhalb weniger Minuten ein individuelles Angebot. Erleben Sie stressfreie Luxusreisen von Tür zu Tür in ganz Sri Lanka.",
      FR: "Remplissez le formulaire et nous vous fournirons un devis personnalisé en quelques minutes. Vivez un voyage de luxe sans stress de porte à porte à travers le Sri Lanka.",
      IT: "Compila il modulo e ti forniremo un preventivo personalizzato in pochi minuti. Vivi un viaggio di lusso senza stress da porta a porta in tutto lo Sri Lanka."
    },
    bullet1: {
      EN: "Meet & Greet service at the airport",
      DE: "Meet & Greet Service am Flughafen",
      FR: "Service d'accueil à l'aéroport",
      IT: "Servizio Meet & Greet in aeroporto"
    },
    bullet2: {
      EN: "Expressway tolls & parking included",
      DE: "Autobahngebühren & Parken inklusive",
      FR: "Péages d'autoroute & parking inclus",
      IT: "Pedaggi autostradali e parcheggio inclusi"
    },
    bullet3: {
      EN: "Flight tracking — we wait for you",
      DE: "Flugverfolgung — wir warten auf Sie",
      FR: "Suivi des vols — nous vous attendons",
      IT: "Monitoraggio dei voli — ti aspettiamo"
    },
    bullet4: {
      EN: "Available 24/7 — any time, any day",
      DE: "Verfügbar rund um die Uhr — jederzeit, an jedem Tag",
      FR: "Disponible 24/7 — à tout moment, n'importe quel jour",
      IT: "Disponibile 24/7 — a qualsiasi ora, qualsiasi giorno"
    },
    pickupDate: {
      EN: "Pickup Date",
      DE: "Abholdatum",
      FR: "Date de prise en charge",
      IT: "Data di ritiro"
    },
    pickupTime: {
      EN: "Pickup Time",
      DE: "Abholzeit",
      FR: "Heure de prise en charge",
      IT: "Orario di ritiro"
    },
    pickupLocation: {
      EN: "Pickup Location",
      DE: "Abholort",
      FR: "Lieu de prise en charge",
      IT: "Luogo di ritiro"
    },
    destination: {
      EN: "Destination",
      DE: "Reiseziel",
      FR: "Destination",
      IT: "Destinazione"
    },
    adults: {
      EN: "Adults",
      DE: "Erwachsene",
      FR: "Adultes",
      IT: "Adulti"
    },
    children: {
      EN: "Children",
      DE: "Kinder",
      FR: "Enfants",
      IT: "Bambini"
    },
    luggage: {
      EN: "Luggage",
      DE: "Gepäck",
      FR: "Bagages",
      IT: "Bagagli"
    },
    specialRequests: {
      EN: "Special Requests",
      DE: "Besondere Wünsche",
      FR: "Demandes spéciales",
      IT: "Richieste speciali"
    },
    placeholderSpecial: {
      EN: "Child seat, meet & greet signboard, flight number, etc...",
      DE: "Kindersitz, Meet & Greet-Schild, Flugnummer etc...",
      FR: "Siège enfant, panneau d'accueil, numéro de vol, etc...",
      IT: "Seggiolino per bambini, cartello Meet & Greet, numero di volo, ecc..."
    },
    submitBtn: {
      EN: "Request Custom Quotation",
      DE: "Individuelles Angebot anfordern",
      FR: "Demander un devis personnalisé",
      IT: "Richiedi preventivo personalizzato"
    }
  };

  const showDefaults = dbRatesConfig ? dbRatesConfig.showDefaults !== false : true;

  const getLabel = (field: keyof typeof pageLabels) => {
    if (!showDefaults && dbHero) {
      if (field === "tag" && dbHero.yellowBoxText) return dbHero.yellowBoxText;
      if (field === "heroTitle" && dbHero.mainText) return dbHero.mainText;
      if (field === "bookBtn" && dbHero.bookBtnText) return dbHero.bookBtnText;
      if (field === "ratesBtn" && dbHero.viewRatesBtnText) return dbHero.viewRatesBtnText;
      if (field === "from" && dbHero.startingPriceLabel) return dbHero.startingPriceLabel;
      if (field === "trip" && dbHero.startingPriceUnit) return dbHero.startingPriceUnit;
    }
    if (!showDefaults && dbRatesConfig) {
      if (field === "ratesTag" && dbRatesConfig.boxText) return dbRatesConfig.boxText;
      if (field === "ratesTitle" && dbRatesConfig.headingText) return dbRatesConfig.headingText;
      if (field === "ratesSubtitle" && dbRatesConfig.subHeading) return dbRatesConfig.subHeading;
    }
    return pageLabels[field][language] || pageLabels[field].EN;
  };

  const displayHeroPoints = (!showDefaults && dbHero?.subTexts && dbHero.subTexts.length > 0)
    ? dbHero.subTexts
    : [
      getLabel("heroPoint1"),
      getLabel("heroPoint2")
    ];

  const startingPriceVal = (!showDefaults && dbHero?.startingPriceValue)
    ? dbHero.startingPriceValue
    : "30";

  const bgImage = (!showDefaults && dbHero?.bgImage)
    ? dbHero.bgImage
    : "/packages/privateAirPortTransfers/private-airport-transfers.png";

  const displayRatesTable = (!showDefaults && dbTable && dbTable.length > 0)
    ? dbTable
    : rates;

  const currentWhyUs = whyUsData[language] || whyUsData.EN;

  return (
    <>
      <TopBar />
      <Navbar />

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[70vh] flex items-center overflow-hidden"
        style={{ paddingTop: "100px" }}
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={bgImage}
            alt="Private Airport Transfers"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,24,14,0.92) 40%, rgba(10,24,14,0.4) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,24,14,0.8) 0%, transparent 60%)" }} />

        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="max-w-2xl"
          >
            {/* Tag */}
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-6 border"
              style={{ color: "#C9A84C", borderColor: "rgba(201,168,76,0.4)", background: "rgba(201,168,76,0.1)" }}
            >
              ✈️ {getLabel("tag")}
            </span>

            <h1
              className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
              style={{ color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 4px 30px rgba(0,0,0,0.6)" }}
            >
              {getLabel("heroTitle")}
            </h1>

            <div className="space-y-3 mb-8">
              {displayHeroPoints.map((point: string, idx: number) => (
                <p key={idx} className="text-base md:text-lg font-medium" style={{ color: "rgba(255,255,255,0.88)" }}>
                  {point}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#booking-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, #a07a20)",
                  color: "#0a180e",
                  boxShadow: "0 8px 30px rgba(201,168,76,0.4)",
                }}
              >
                {getLabel("bookBtn")}
              </a>
              <a
                href="#rates"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:scale-105"
                style={{ borderColor: "rgba(201,168,76,0.4)", color: "#C9A84C", background: "rgba(201,168,76,0.08)" }}
              >
                {getLabel("ratesBtn")}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 right-8 hidden md:flex flex-col items-center justify-center w-28 h-28 rounded-full border-2 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))",
            borderColor: "#C9A84C",
            backdropFilter: "blur(10px)",
            boxShadow: "0 0 30px rgba(201,168,76,0.3)",
          }}
        >
          <span className="text-2xl font-black" style={{ color: "#C9A84C" }}>{getLabel("from")}</span>
          <span className="text-3xl font-extrabold" style={{ color: "#fff" }}>{startingPriceVal.startsWith("$") ? startingPriceVal : "$" + startingPriceVal}</span>
        </motion.div>
      </section>

      {/* ─── RATES TABLE ──────────────────────────────────────────────── */}
      <section id="rates" className="py-20" style={{ background: "linear-gradient(180deg, #1a2410 0%, #232e15 100%)" }}>
        <div className="container-custom">

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-4 border" style={{ color: "#C9A84C", borderColor: "rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.07)" }}>
              {getLabel("ratesTag")}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: "#C9A84C", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {getLabel("ratesTitle")}
            </h2>
            <p className="mt-2 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{getLabel("ratesSubtitle")}</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: "rgba(201,168,76,0.3)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
          >
            {/* Table header */}
            <div
              className="grid grid-cols-3 px-6 py-4"
              style={{ background: "linear-gradient(135deg, #1a4a2a, #0f5132)" }}
            >
              <span className="text-sm font-bold tracking-widest uppercase" style={{ color: "#C9A84C" }}>{getLabel("destCol")}</span>
              <span className="text-sm font-bold tracking-widest uppercase text-center" style={{ color: "#C9A84C" }}>{getLabel("badgeCol")}</span>
              <span className="text-sm font-bold tracking-widest uppercase text-right" style={{ color: "#C9A84C" }}>{getLabel("priceCol")}</span>
            </div>

            {displayRatesTable.map((row: any, i: number) => (
              <motion.div
                key={row.destination + "-" + i}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="grid grid-cols-3 items-center px-6 py-4 transition-all duration-200 group"
                style={{
                  background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.04)",
                  borderTop: "1px solid rgba(201,168,76,0.08)",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.04)"; }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.88)" }}>{row.destination}</span>
                  {row.popular && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(201,168,76,0.2)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}>
                      {getLabel("popular")}
                    </span>
                  )}
                </div>
                <div className="text-center text-xl">{row.badge}</div>
                <div className="text-right">
                  <span className="text-lg font-extrabold" style={{ color: "#C9A84C" }}>
                    {typeof row.price === "string" && row.price.startsWith("$") ? row.price : "$" + row.price}
                  </span>
                  <span className="text-xs ml-1" style={{ color: "rgba(255,255,255,0.4)" }}>USD</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Footer note */}
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-5 text-xs italic leading-relaxed text-center px-4"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            {getLabel("footerNote")}
          </motion.p>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#1e2d14" }}>
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-4 border" style={{ color: "#C9A84C", borderColor: "rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.07)" }}>
              {getLabel("promise")}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: "#C9A84C", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {getLabel("whyChooseUs")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentWhyUs.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.02 }}
                className="rounded-2xl p-6 text-center border transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(201,168,76,0.2)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.5)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 40px rgba(201,168,76,0.15)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.2)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)"; }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                  style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.06))", border: "1px solid rgba(201,168,76,0.3)" }}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-sm mb-2" style={{ color: "#C9A84C" }}>{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SPECIAL REQUIREMENTS CTA ─────────────────────────────────── */}
      <section className="py-14" style={{ background: "#1a2410" }}>
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border"
            style={{
              background: "linear-gradient(135deg, #0f5132 0%, #1a6b40 50%, #0f5132 100%)",
              borderColor: "rgba(201,168,76,0.4)",
              boxShadow: "0 10px 50px rgba(0,0,0,0.4)",
            }}
          >
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-extrabold mb-2" style={{ color: "#C9A84C" }}>
                {getLabel("specialTitle")}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
                {getLabel("specialDesc")}
              </p>
            </div>
            <motion.a
              href="https://wa.me/94717922356"
              target="_blank"
              rel="noopener noreferrer"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm whitespace-nowrap flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #a07a20)",
                color: "#0a180e",
                boxShadow: "0 8px 30px rgba(201,168,76,0.5)",
              }}
            >
              {getLabel("instantMsg")}
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ─── BOOKING FORM ─────────────────────────────────────────────── */}
      <section id="booking-form" className="py-20" style={{ background: "linear-gradient(180deg, #1e2d14 0%, #1a2410 100%)" }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: Heading */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-6 border" style={{ color: "#C9A84C", borderColor: "rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.07)" }}>
                {getLabel("formTag")}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-5" style={{ color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {getLabel("formTitle")}
              </h2>
              <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
                {getLabel("formDesc")}
              </p>

              {/* Feature bullets */}
              {[
                `✈️  ${getLabel("bullet1")}`,
                `🧳  ${getLabel("bullet2")}`,
                `⏱️  ${getLabel("bullet3")}`,
                `🌐  ${getLabel("bullet4")}`,
              ].map((f) => (
                <div key={f} className="flex items-center gap-3 mb-3">
                  <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>{f}</p>
                </div>
              ))}
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ ...fadeUp, show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.2 } } }}
            >
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl p-7 border space-y-5"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(20px)",
                  borderColor: "rgba(201,168,76,0.3)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("pickupDate")}</label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}
                    />
                  </div>
                  <ScrollTimePicker
                    value={form.time}
                    onChange={(time) => setForm((prev) => ({ ...prev, time }))}
                    label={getLabel("pickupTime")}
                    required
                    labelColor="#C9A84C"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("pickupLocation")}</label>
                    <input
                      type="text"
                      name="pickup"
                      value={form.pickup}
                      onChange={handleChange}
                      placeholder="e.g., BIA Arrivals Hall"
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none placeholder-white/30"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("destination")}</label>
                    <input
                      type="text"
                      name="destination"
                      value={form.destination}
                      onChange={handleChange}
                      placeholder="e.g., Galle Fort Hotel"
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none placeholder-white/30"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("adults")}</label>
                    <select name="adults" value={form.adults} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "rgba(30,45,20,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} {getLabel("adults")}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("children")}</label>
                    <select name="children" value={form.children} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "rgba(30,45,20,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}>
                      {[0, 1, 2, 3, 4].map(n => <option key={n} value={n}>{n} {getLabel("children")}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("luggage")}</label>
                    <select name="luggage" value={form.luggage} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "rgba(30,45,20,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}>
                      {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} {getLabel("luggage")}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: "#C9A84C" }}>{getLabel("specialRequests")}</label>
                  <textarea
                    name="requests"
                    value={form.requests}
                    onChange={handleChange}
                    rows={3}
                    placeholder={getLabel("placeholderSpecial")}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none placeholder-white/30"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(201,168,76,0.25)", color: "#fff" }}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-4 rounded-xl font-extrabold text-sm tracking-wide"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C, #a07a20)",
                    color: "#0a180e",
                    boxShadow: "0 8px 30px rgba(201,168,76,0.4)",
                    fontSize: "1rem",
                  }}
                >
                  🚖 {getLabel("submitBtn")}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
