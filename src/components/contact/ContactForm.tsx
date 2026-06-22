"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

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
    emailReq: {
      EN: "Email is required",
      DE: "E-Mail ist erforderlich",
      FR: "L'adresse e-mail est requise",
      IT: "L'e-mail è obbligatorio"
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
    inquiryReq: {
      EN: "Please describe your inquiry",
      DE: "Bitte beschreiben Sie Ihre Anfrage",
      FR: "Veuillez décrire votre demande",
      IT: "Descrivi la tua richiesta"
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = validationLabels.nameReq[language] || validationLabels.nameReq.EN;
    if (!formData.email.trim()) {
      newErrors.email = validationLabels.emailReq[language] || validationLabels.emailReq.EN;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = validationLabels.emailInv[language] || validationLabels.emailInv.EN;
    }
    if (!formData.phone.trim()) newErrors.phone = validationLabels.phoneReq[language] || validationLabels.phoneReq.EN;
    if (!formData.inquiry.trim()) newErrors.inquiry = validationLabels.inquiryReq[language] || validationLabels.inquiryReq.EN;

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

    // Simulate API call
    setTimeout(() => {
      console.log("Form Data:", formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);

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
    }, 2000);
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
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("country")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder={getLabel("placeholderCountry")}
                  />
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.contact.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.contact.phone} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    } focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    placeholder="+1 234 567 890"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Row 3: Adults, Kids, Infants */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {getLabel("adults")}
                  </label>
                  <input
                    type="number"
                    name="noOfAdults"
                    min="0"
                    value={formData.noOfAdults}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="2"
                  />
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
                    {getLabel("arrival")}
                  </label>
                  <input
                    type="date"
                    name="arrivalDate"
                    value={formData.arrivalDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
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
                  {t.contact.message} <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="inquiry"
                  value={formData.inquiry}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.inquiry ? "border-red-500" : "border-gray-300"
                  } focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none`}
                  placeholder={getLabel("placeholderInquiry")}
                />
                {errors.inquiry && (
                  <p className="text-red-500 text-xs mt-1">{errors.inquiry}</p>
                )}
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
