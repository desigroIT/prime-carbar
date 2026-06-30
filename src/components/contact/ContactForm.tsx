"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, AlertCircle } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { saveInquiry } from "@/utils/saveInquiry";

interface FormData {
  name: string;
  country: string;
  email: string;
  phone: string;
  noOfAdults: string;
  noOfKids: string;
  noOfInfants: string;
  arrivalDate: string;
  departureDate: string;
  inquiry: string;
}

interface FormErrors {
  [key: string]: string;
}

interface FieldErrorProps {
  error?: string;
}

const FieldError: React.FC<FieldErrorProps> = ({ error }) => {
  return (
    <AnimatePresence>
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.95 }}
          className="absolute z-10 bottom-full left-0 mb-2 px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg shadow-xl flex items-center gap-1.5 border border-red-500 pointer-events-none"
        >
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
          <div className="absolute top-full left-4 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-red-600" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function ContactForm() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    country: "",
    email: "",
    phone: "",
    noOfAdults: "",
    noOfKids: "",
    noOfInfants: "",
    arrivalDate: "",
    departureDate: "",
    inquiry: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validationLabels = {
    nameReq: {
      EN: "Name is required",
      DE: "Name ist erforderlich",
      FR: "Le nom est requis",
      IT: "Il nome è obbligatorio"
    },
    countryReq: {
      EN: "Country is required",
      DE: "Land ist erforderlich",
      FR: "Le pays est requis",
      IT: "Il paese è obbligatorio"
    },
    emailInv: {
      EN: "Invalid email format",
      DE: "Ungültiges E-Mail-Format",
      FR: "Format d'e-mail invalide",
      IT: "Formato e-mail non valido"
    },
    phoneReq: {
      EN: "Phone is required",
      DE: "Telefonnummer ist erforderlich",
      FR: "Le téléphone est requis",
      IT: "Il telefono è obbligatorio"
    },
    adultsReq: {
      EN: "Number of adults is required",
      DE: "Anzahl der Erwachsenen ist erforderlich",
      FR: "Le nombre d'adultes est requis",
      IT: "Il numero di adulti è obbligatorio"
    },
    arrivalReq: {
      EN: "Arrival date is required",
      DE: "Ankunftsdatum ist erforderlich",
      FR: "La date d'arrivée est requise",
      IT: "La data di arrivo è obbligatoria"
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = validationLabels.nameReq[language] || validationLabels.nameReq.EN;
    if (!formData.country.trim()) newErrors.country = validationLabels.countryReq[language] || validationLabels.countryReq.EN;
    if (!formData.phone.trim()) newErrors.phone = validationLabels.phoneReq[language] || validationLabels.phoneReq.EN;
    if (!formData.noOfAdults.trim()) newErrors.noOfAdults = validationLabels.adultsReq[language] || validationLabels.adultsReq.EN;
    if (!formData.arrivalDate.trim()) newErrors.arrivalDate = validationLabels.arrivalReq[language] || validationLabels.arrivalReq.EN;

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = validationLabels.emailInv[language] || validationLabels.emailInv.EN;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("https://formsubmit.co/ajax/primecarbar@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: formData.name,
          Country: formData.country || "Not specified",
          Email: formData.email,
          Phone: formData.phone,
          Adults: formData.noOfAdults || "0",
          Kids: formData.noOfKids || "0",
          Infants: formData.noOfInfants || "0",
          Arrival_Date: formData.arrivalDate || "Not specified",
          Departure_Date: formData.departureDate || "Not specified",
          Message: formData.inquiry,
          _subject: `New Online Inquiry from ${formData.name}`,
          _template: "table"
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send inquiry");
      }

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Save to Firebase Firestore
      await saveInquiry("contact", {
        Name: formData.name,
        Country: formData.country || "Not specified",
        Email: formData.email,
        Phone: formData.phone,
        Adults: formData.noOfAdults || "0",
        Kids: formData.noOfKids || "0",
        Infants: formData.noOfInfants || "0",
        Arrival_Date: formData.arrivalDate || "Not specified",
        Departure_Date: formData.departureDate || "Not specified",
        Message: formData.inquiry,
      });

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: "",
          country: "",
          email: "",
          phone: "",
          noOfAdults: "",
          noOfKids: "",
          noOfInfants: "",
          arrivalDate: "",
          departureDate: "",
          inquiry: "",
        });
        setSubmitSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Inquiry form submission error:", err);
      setIsSubmitting(false);
      alert("Failed to send your inquiry. Please check your network or try again.");
    }
  };

  const formLabels = {
    contactTitle: {
      EN: "Contact For Any Query",
      DE: "Kontakt für alle Anfragen",
      FR: "Contact pour toute demande",
      IT: "Contatto per qualsiasi richiesta"
    },
    contactSubtitle: {
      EN: "Fill out the form below and our team will get back to you within 24 hours",
      DE: "Füllen Sie das folgende Formular aus und unser Team wird sich innerhalb von 24 Stunden bei Ihnen melden",
      FR: "Remplissez le formulaire ci-dessous et notre équipe vous répondra dans les 24 heures",
      IT: "Compila il modulo sottostante e il nostro team ti ricontatterà entro 24 ore"
    },
    onlineInquiry: {
      EN: "Online Inquiry",
      DE: "Online-Anfrage",
      FR: "Demande en ligne",
      IT: "Richiesta online"
    },
    country: {
      EN: "Country",
      DE: "Land",
      FR: "Pays",
      IT: "Paese"
    },
    adults: {
      EN: "No of Adults",
      DE: "Anzahl der Erwachsenen",
      FR: "Nombre d'adultes",
      IT: "Numero di adulti"
    },
    kids: {
      EN: "No of Kids",
      DE: "Anzahl der Kinder",
      FR: "Nombre d'enfants",
      IT: "Numero di bambini"
    },
    infants: {
      EN: "No of Infants",
      DE: "Anzahl der Kleinkinder",
      FR: "Nombre de bébés",
      IT: "Numero di neonati"
    },
    arrival: {
      EN: "Arrival Date",
      DE: "Ankunftsdatum",
      FR: "Date d'arrivée",
      IT: "Data di arrivo"
    },
    departure: {
      EN: "Departure Date",
      DE: "Abreisedatum",
      FR: "Date de départ",
      IT: "Data di partenza"
    },
    placeholderCountry: {
      EN: "Your country",
      DE: "Ihr Land",
      FR: "Votre pays",
      IT: "Il tuo paese"
    },
    placeholderInquiry: {
      EN: "Tell us about your travel plans, preferences, and any questions you have...",
      DE: "Teilen Sie uns Ihre Reisepläne, Vorlieben und Fragen mit...",
      FR: "Parlez-nous de vos projets de voyage, de vos préférences et de vos questions...",
      IT: "Raccontaci i tuoi piani di viaggio, preferenze e qualsiasi domanda..."
    },
    reset: {
      EN: "Reset Form",
      DE: "Formular zurücksetzen",
      FR: "Réinitialiser",
      IT: "Reimposta"
    },
    submit: {
      EN: "Submit",
      DE: "Absenden",
      FR: "Envoyer",
      IT: "Invia"
    },
    sent: {
      EN: "Message Sent!",
      DE: "Nachricht gesendet!",
      FR: "Message envoyé !",
      IT: "Messaggio inviato!"
    },
    security: {
      EN: "🔒 Powered by Captcha forms. Your information is secure and protected.",
      DE: "🔒 Unterstützt durch Captcha-Formulare. Ihre Informationen sind sicher und geschützt.",
      FR: "🔒 Protégé par Captcha. Vos informations sont sécurisées et protégées.",
      IT: "🔒 Protetto da Captcha. Le tue informazioni sono al sicuro."
    }
  };

  const getLabel = (field: keyof typeof formLabels) => {
    return formLabels[field][language] || formLabels[field].EN;
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p
            className="text-sm font-semibold tracking-widest mb-3"
            style={{ color: themeConfig.colors.secondary }}
          >
            {t.nav.contactUs.toUpperCase()}
          </p>
          <h1 className="heading-section mb-4" style={{ color: themeConfig.colors.textDark }}>
            {getLabel("contactTitle")}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {getLabel("contactSubtitle")}
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <h2 className="text-2xl font-heading font-bold mb-8" style={{ color: themeConfig.colors.textDark }}>
              {getLabel("onlineInquiry")}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name & Country */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.contact.name} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.name ? "border-red-500" : "border-gray-300"
                        } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="Your full name"
                    />
                    <FieldError error={errors.name} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("country")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.country ? "border-red-500" : "border-gray-300"
                        } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder={getLabel("placeholderCountry")}
                    />
                    <FieldError error={errors.country} />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.contact.email}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-500" : "border-gray-300"
                        } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="your@email.com"
                    />
                    <FieldError error={errors.email} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.contact.phone} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? "border-red-500" : "border-gray-300"
                        } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="+1 234 567 890"
                    />
                    <FieldError error={errors.phone} />
                  </div>
                </div>
              </div>

              {/* Row 3: Adults, Kids, Infants */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("adults")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="noOfAdults"
                      min="0"
                      value={formData.noOfAdults}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.noOfAdults ? "border-red-500" : "border-gray-300"
                        } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="2"
                    />
                    <FieldError error={errors.noOfAdults} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("kids")}
                  </label>
                  <input
                    type="number"
                    name="noOfKids"
                    min="0"
                    value={formData.noOfKids}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("infants")}
                  </label>
                  <input
                    type="number"
                    name="noOfInfants"
                    min="0"
                    value={formData.noOfInfants}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Row 4: Arrival & Departure Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("arrival")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="arrivalDate"
                      value={formData.arrivalDate}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.arrivalDate ? "border-red-500" : "border-gray-300"
                        } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    />
                    <FieldError error={errors.arrivalDate} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("departure")}
                  </label>
                  <input
                    type="date"
                    name="departureDate"
                    value={formData.departureDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Row 5: Inquiry */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t.contact.message}
                </label>
                <textarea
                  name="inquiry"
                  value={formData.inquiry}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder={getLabel("placeholderInquiry")}
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setFormData({
                      name: "",
                      country: "",
                      email: "",
                      phone: "",
                      noOfAdults: "",
                      noOfKids: "",
                      noOfInfants: "",
                      arrivalDate: "",
                      departureDate: "",
                      inquiry: "",
                    });
                    setErrors({});
                  }}
                  className="px-8 py-4 rounded-xl !bg-white border-2 font-semibold transition-all hover:bg-gray-50"
                  style={{
                    borderColor: themeConfig.colors.textLight,
                    color: themeConfig.colors.primary,
                  }}
                  disabled={isSubmitting}
                >
                  {getLabel("reset")}
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className="flex-1 py-4 rounded-xl text-white font-semibold text-lg transition-all hover:!bg-green-600 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: submitSuccess ? "#10b981" : themeConfig.colors.primary,
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t.contactPage.sending}
                    </>
                  ) : submitSuccess ? (
                    <>
                      <Send className="w-5 h-5" />
                      {getLabel("sent")}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {getLabel("submit")}
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Powered by Captcha */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500">
                {getLabel("security")}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
