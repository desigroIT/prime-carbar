"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { saveInquiry } from "@/utils/saveInquiry";

interface OutboundInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageName: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  travelDate: string;
  duration: string;
  adults: string;
  children: string;
  infants: string;
  accommodation: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function OutboundInquiryModal({
  isOpen,
  onClose,
  packageName,
}: OutboundInquiryModalProps) {
  const { language } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    country: "",
    travelDate: "",
    duration: "",
    adults: "1",
    children: "0",
    infants: "0",
    accommodation: "3-star",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Disable scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone/WhatsApp number is required";
    if (!formData.country.trim()) newErrors.country = "Nationality/Country is required";
    if (!formData.travelDate.trim()) newErrors.travelDate = "Travel date is required";
    if (!formData.duration.trim() || Number(formData.duration) <= 0) {
      newErrors.duration = "Duration must be at least 1 day";
    }
    if (!formData.adults.trim() || Number(formData.adults) <= 0) {
      newErrors.adults = "At least 1 adult is required";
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
      // Send Email via FormSubmit AJAX API
      const res = await fetch("https://formsubmit.co/ajax/info@primecarbar.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          "Inquiry Type": `Outbound Tour Inquiry - ${packageName}`,
          Name: formData.name,
          Email: formData.email,
          Phone: formData.phone,
          Country: formData.country,
          "Preferred Travel Date": formData.travelDate,
          "Duration of Stay (Days)": formData.duration,
          Adults: formData.adults,
          Children: formData.children,
          Infants: formData.infants,
          "Accommodation Preference": formData.accommodation,
          "Special Notes / Message": formData.message || "None",
          _subject: `New Outbound Tour Inquiry (${packageName}) from ${formData.name}`,
          _template: "table",
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send inquiry email");
      }

      // Save to Firebase Firestore
      await saveInquiry("tours", {
        packageName,
        inquiryType: "outbound-tour",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        travelDate: formData.travelDate,
        duration: formData.duration,
        adults: formData.adults,
        children: formData.children,
        infants: formData.infants,
        accommodation: formData.accommodation,
        message: formData.message,
      });

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Auto close/reset after 3 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          country: "",
          travelDate: "",
          duration: "",
          adults: "1",
          children: "0",
          infants: "0",
          accommodation: "3-star",
          message: "",
        });
        onClose();
      }, 3000);
    } catch (err) {
      console.error("Error submitting outbound tour inquiry:", err);
      setIsSubmitting(false);
      alert("Failed to send your inquiry. Please check your network and try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-[#0f2419] border border-[#5bc48e]/30 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden text-white flex flex-col z-[101]"
            style={{
              background: "linear-gradient(135deg, #0e1e15 0%, #152c1e 100%)",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
            }}
          >
            {/* Modal Header */}
            <div
              className="p-6 md:p-8 text-white relative border-b border-[#5bc48e]/10"
              style={{
                background: "linear-gradient(135deg, rgba(26, 107, 64, 0.4) 0%, rgba(15, 81, 50, 0.4) 100%)",
              }}
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full outline-none"
              >
                <X className="w-5 h-5" />
              </button>
              <p
                className="text-xs font-bold tracking-widest uppercase mb-1"
                style={{ color: themeConfig.colors.secondary }}
              >
                Outbound Tour Inquiry
              </p>
              <h2 className="text-2xl md:text-3xl font-heading font-bold">
                Explore {packageName}
              </h2>
              <p className="text-white/75 text-sm mt-1">
                Customize your dream holiday in the Maldives. Fill in your details below and our outbound experts will contact you.
              </p>
            </div>

            {/* Modal Body / Form */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh] custom-scrollbar">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 rounded-full flex items-center justify-center mb-6 text-emerald-400">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Inquiry Submitted!</h3>
                    <p className="text-white/70 max-w-md">
                      Thank you for contacting us. Your Maldives inquiry has been successfully sent. We will get back to you with custom itineraries within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Row 1: Name & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                            errors.name ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                            errors.email ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                          placeholder="johndoe@email.com"
                        />
                        {errors.email && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Phone & Country */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">
                          Phone / WhatsApp <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                            errors.phone ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                          placeholder="+1 234 567 890"
                        />
                        {errors.phone && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">
                          Nationality / Country <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                            errors.country ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                          placeholder="e.g. United Kingdom"
                        />
                        {errors.country && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.country}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Travel Date & Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">
                          Preferred Travel Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          name="travelDate"
                          value={formData.travelDate}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                            errors.travelDate ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                        />
                        {errors.travelDate && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.travelDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">
                          Duration of Stay (Days) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="duration"
                          min="1"
                          value={formData.duration}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                            errors.duration ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                          placeholder="5"
                        />
                        {errors.duration && (
                          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.duration}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 4: Travelers (Adults, Children, Infants) */}
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/80 mb-2">
                          Adults <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="adults"
                          min="1"
                          value={formData.adults}
                          onChange={handleChange}
                          className={`w-full px-3 py-3 rounded-xl bg-white/5 border ${
                            errors.adults ? "border-red-500" : "border-white/15"
                          } focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none`}
                        />
                        {errors.adults && (
                          <p className="text-red-400 text-[10px] mt-1">
                            {errors.adults}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-white/80 mb-2">
                          Children (2-12)
                        </label>
                        <input
                          type="number"
                          name="children"
                          min="0"
                          value={formData.children}
                          onChange={handleChange}
                          className="w-full px-3 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-white/80 mb-2">
                          Infants (under 2)
                        </label>
                        <input
                          type="number"
                          name="infants"
                          min="0"
                          value={formData.infants}
                          onChange={handleChange}
                          className="w-full px-3 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none"
                        />
                      </div>
                    </div>

                    {/* Accommodation Category */}
                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-2">
                        Preferred Accommodation Category
                      </label>
                      <select
                        name="accommodation"
                        value={formData.accommodation}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#0f2419] border border-white/15 focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none cursor-pointer"
                      >
                        <option value="budget">Guesthouse / Budget Hotel</option>
                        <option value="3-star">3 Star Hotel / Resort</option>
                        <option value="4-star">4 Star Beach Resort</option>
                        <option value="5-star">5 Star Luxury Resort</option>
                        <option value="not-sure">Not Sure (Ask for Options)</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-2">
                        Special Requirements or Preferences (Optional)
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#5bc48e] focus:ring-1 focus:ring-[#5bc48e] transition-all text-white outline-none resize-none"
                        placeholder="Tell us about your interests, honeymoon plans, specific atolls you want to visit, flight details, or budget..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.99] transition-all text-[#0e1e15] disabled:opacity-75 disabled:cursor-not-allowed"
                      style={{
                        backgroundColor: themeConfig.colors.secondary,
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
