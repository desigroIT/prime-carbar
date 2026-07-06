"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Facebook, Instagram, Youtube, Linkedin, Phone, Mail, LayoutDashboard, Navigation,
  Settings, Save, X, Edit, CheckCircle, AlertCircle, Database, Globe, Loader2,
  ExternalLink, ImagePlus, Trash2, Image as ImageIcon, Award, Sparkles, BookOpen, MapPin, Plus, Trash, MessageSquare, Check, Compass, Plane, Eye, EyeOff, Inbox, ChevronDown, Filter, Calendar
} from "lucide-react";
import { db } from "@/config/firebase";
import { doc, onSnapshot, setDoc, collection, deleteDoc, query, orderBy, updateDoc, Timestamp } from "firebase/firestore";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";

interface NavSettings {
  facebook: string; instagram: string; youtube: string; linkedin: string; hotline: string; email: string;
}

interface HeroSettings {
  tagline: string; title: string; titleAccent: string; quote: string; subtitle: string;
}

const defaultAbout = {
  title: "Welcome to PRIME Carbar Travels",
  visionText: "To be Sri Lanka's premier travel partner, transforming every journey into an inspiring, personalized, and culturally enriching experience.",
  missionText: "We are committed to providing exceptional, reliable, and authentic travel experiences that showcase the natural beauty, cultural heritage, and warm hospitality of Sri Lanka.",
  yearsExperience: "15+",
  happyTravelers: "1000+",
  tourPackages: "50+",
  destinationsCount: "25+",
  shortTitle: "Plan Your Next Tour Today",
  benefitOneTitle: "Local Expertise",
  benefitOneSub: "Meet friendly locals, learn about our rich culture, and explore ancient ruined cities.",
  benefitTwoTitle: "Tailored Experiences",
  benefitTwoSub: "Marvel at wild animal life, nature, and relax on beautiful golden sandy wide beaches.",
  benefitThreeTitle: "Unbeatable Value",
  benefitThreeSub: "We assure the best service and private tour packages at the most competitive prices.",
  founderBadge: "SLTDA CERTIFIED",
  founderName: "Ajith Wickramasinghe, B. Sc. Mgt",
  founderTitle: "National Tourist Guide Lecturer / Founder & Managing Director",
  founderBio: `PRIME CarBar Tours & Travels commenced its operations in 2009 in Galle, the Southern Capital of Sri Lanka, to cater to the growing transport and tour requirements in the tourism industry.\n\nInitially, we started as a transfer service with a unique approach to providing high-quality service at affordable rates. With the development of the country's situation, we expanded our services as a tour operator for our international guests. Today, we assist foreign travelers in fulfilling their transfers, travel arrangements, and round tours covering all of Sri Lanka.\n\nWe are based in Galle, the capital of the Southern Province, with our own fleet of vehicles to offer the best travel services for our exclusive clients.\n\nWe use only experienced and SLTDA-licensed tour guides and chauffeurs to ensure the quality of our services at competitive prices. Our tour experts are ready to help you craft your dream tour in Sri Lanka with unforgettable memories, including local experiences and hotel reservations matching your expectations. We are ready to provide services 24 hours a day, 365 days a year.\n\nOur services start with assistance at the airport, meeting and greeting, airport transfers, train ticket reservations, city tours, wildlife tours, whale watching tours, sightseeing tours, adventure tours, and customizable tours matching your expectations. We use comfortable luxury vehicles for the tours we organize, fully covered with road safety and insurance.\n\nAll our offers are transparent with no hidden costs. Our private airport transfer services from Colombo to any destination in Sri Lanka are available at the most competitive rates. Special discounts apply when you book tour packages including transport and accommodation through us. We work closely with most of the reputed hotels in Sri Lanka, from small homestays up to luxurious star-class hotels, offering agent rates to help reduce your travel cost. Please drop us an email with your requirements. We are ready to help you organize and experience the best holiday in Sri Lanka.`,
  founderYearsExcellence: "15+ Years of Excellence",
  ctaButtonText: "Plan Your Dream Tour Today"
};

const defaultDestConfig = {
  heading: "EXPLORE SRI LANKA",
  title: "POPULAR DESTINATIONS",
  subtitle: "Discover Sri Lanka's amazing diversity",
  pageHeading: "Explore Sri Lanka",
  pageTitle: "Explore the Wonders of Sri Lanka",
  pageSubtitle: '"THE MOST BEAUTIFUL ISLAND IN THE WORLD" BY BIG 7 TRAVEL',
  pageDescription: "Discover Sri Lanka's most iconic destinations... from ancient cities like Anuradhapura and Polonnaruwa, to the lush hill country of Kandy and Nuwara Eliya, the golden beaches of Bentota, and the vibrant streets of Colombo. Experience the island's rich cultural heritage, breathtaking landscapes, and incredible wildlife — including elephants, leopards, and exotic birds in national parks like Yala. This guide is your gateway to an unforgettable journey through Sri Lanka.",
  pageBgImage: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1600"
};

const defaultCategories = [
  { id: "cultural", label: "Cultural Triangle" },
  { id: "beach", label: "Beaches" },
  { id: "hill-country", label: "Hill Country" },
  { id: "adventure", label: "Adventure" }
];

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const logged = sessionStorage.getItem("admin_logged_in");
    if (logged === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === "admin@primecarbar98.com" && loginPassword === "Primecarbar23@") {
      sessionStorage.setItem("admin_logged_in", "true");
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid email or password. Please try again.");
    }
  };

  const [activeTab, setActiveTab] = useState<"dashboard" | "navbar" | "hero" | "about" | "destinations" | "settings" | "outbound" | "testimonials" | "packages" | "airport-transfers" | "gallery" | "inquiries" | "blogs">("packages");

  // ─── INQUIRIES STATE ─────────────────────────────────────────────
  interface InquiryDoc {
    id: string;
    category: string;
    formData: Record<string, string>;
    status: "new" | "pending" | "processing" | "completed";
    createdAt: Timestamp | null;
  }
  const [inquiries, setInquiries] = useState<InquiryDoc[]>([]);
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<"all" | "new" | "pending" | "processing" | "completed">("all");
  const [inquiryCategoryFilter, setInquiryCategoryFilter] = useState<string>("all");
  const [inquiryDateFrom, setInquiryDateFrom] = useState("");
  const [inquiryDateTo, setInquiryDateTo] = useState("");
  const [expandedInquiryId, setExpandedInquiryId] = useState<string | null>(null);

  // ─── INQUIRIES FIRESTORE LISTENER ─────────────────────────────────
  useEffect(() => {
    if (!isLoggedIn) return;
    const q = query(collection(db, "inquiries"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const docs: InquiryDoc[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as InquiryDoc[];
      setInquiries(docs);
    });
    return () => unsub();
  }, [isLoggedIn]);

  const updateInquiryStatus = async (id: string, newStatus: "new" | "pending" | "processing" | "completed") => {
    try {
      await updateDoc(doc(db, "inquiries", id), { status: newStatus });
    } catch (err) {
      console.error("Failed to update inquiry status:", err);
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    if (inquiryStatusFilter !== "all" && inq.status !== inquiryStatusFilter) return false;
    if (inquiryCategoryFilter !== "all" && inq.category !== inquiryCategoryFilter) return false;
    if (inquiryDateFrom || inquiryDateTo) {
      const ts = inq.createdAt?.toDate?.();
      if (!ts) return false;
      if (inquiryDateFrom && ts < new Date(inquiryDateFrom)) return false;
      if (inquiryDateTo) {
        const toEnd = new Date(inquiryDateTo);
        toEnd.setHours(23, 59, 59, 999);
        if (ts > toEnd) return false;
      }
    }
    return true;
  });

  const inquiryStatusCounts = {
    new: inquiries.filter(i => i.status === "new").length,
    pending: inquiries.filter(i => i.status === "pending").length,
    processing: inquiries.filter(i => i.status === "processing").length,
    completed: inquiries.filter(i => i.status === "completed").length,
  };

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [isAboutTextsModalOpen, setIsAboutTextsModalOpen] = useState(false);
  const [isAboutBenefitsModalOpen, setIsAboutBenefitsModalOpen] = useState(false);
  const [isAboutFounderModalOpen, setIsAboutFounderModalOpen] = useState(false);

  // Destinations modal/editor states
  const [isDestConfigModalOpen, setIsDestConfigModalOpen] = useState(false);
  const [isDestPageConfigModalOpen, setIsDestPageConfigModalOpen] = useState(false);
  const [isDestFormOpen, setIsDestFormOpen] = useState(false);
  const [destToDelete, setDestToDelete] = useState<any | null>(null);

  const [imageToDelete, setImageToDelete] = useState<string | null>(null);
  const [aboutImageToDelete, setAboutImageToDelete] = useState<{ target: "bento0" | "bento1" | "bento2" | "founder", url: string } | null>(null);

  // App state
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<"bento0" | "bento1" | "bento2" | "founder" | null>(null);
  const [uploadingDestImageIndex, setUploadingDestImageIndex] = useState<number | null>(null);

  // Outbound state
  const [dbOutbound, setDbOutbound] = useState<any>({});
  const [uploadingOutboundImage, setUploadingOutboundImage] = useState<"bgImage" | "imageOne" | "imageTwo" | null>(null);
  const [outboundForm, setOutboundForm] = useState({
    enabled: true,
    bgImage: "",
    imageOne: "",
    imageTwo: "",
    heading: "EXPLORE",
    countryName: "Maldives",
    description: "",
    highlights: ["Crystal Waters", "Private Islands", "Marine Life", "Luxury Resorts"],
    badgeNumber: "26",
    badgeText: "Atolls to Explore",
    buttonText: "Explore Maldives Packages"
  });

  const outboundBgFileInputRef = useRef<HTMLInputElement>(null);
  const outboundImg1FileInputRef = useRef<HTMLInputElement>(null);
  const outboundImg2FileInputRef = useRef<HTMLInputElement>(null);

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const aboutFileInputRef = useRef<HTMLInputElement>(null);
  const destBgFileInputRef = useRef<HTMLInputElement>(null);
  const destHomeFileInputRef = useRef<HTMLInputElement>(null);
  const destFileInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];
  const [currentAboutUploadTarget, setCurrentAboutUploadTarget] = useState<"bento0" | "bento1" | "bento2" | "founder" | null>(null);

  // Real-time Firestore state
  const [dbSettings, setDbSettings] = useState<Partial<NavSettings>>({});
  const [dbHeroData, setDbHeroData] = useState<{ content?: Partial<HeroSettings>, images?: string[] }>({});
  const [dbAboutData, setDbAboutData] = useState<{ texts?: Partial<typeof defaultAbout>, images?: string[], founderImage?: string }>({});

  // Destinations state
  const [dbDestConfig, setDbDestConfig] = useState<{
    heading?: string, title?: string, subtitle?: string, categories?: { id: string, label: string }[],
    pageHeading?: string, pageTitle?: string, pageSubtitle?: string, pageDescription?: string, pageBgImage?: string,
    showDefaults?: boolean
  }>({});
  const [dbDestinationsList, setDbDestinationsList] = useState<any[]>([]);

  // Testimonials state
  const [dbTestimonialsConfig, setDbTestimonialsConfig] = useState<{
    showDefaults?: boolean, title?: string, subtitle?: string, googleReviewButtonText?: string
  }>({});
  const [dbTestimonialsList, setDbTestimonialsList] = useState<any[]>([]);
  const [isTestimonialFormOpen, setIsTestimonialFormOpen] = useState(false);
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [testimonialToDelete, setTestimonialToDelete] = useState<any | null>(null);
  const [uploadingTestimonialImage, setUploadingTestimonialImage] = useState(false);

  const testimonialFileInputRef = useRef<HTMLInputElement>(null);

  const [testimonialConfigForm, setTestimonialConfigForm] = useState({
    showDefaults: true,
    title: "Our Clients Say!!!",
    subtitle: "Real experiences from travelers who explored with us",
    googleReviewButtonText: "Please read our Google Reviews"
  });

  const [testimonialForm, setTestimonialForm] = useState({
    name: "",
    country: "",
    rating: 5,
    review: "",
    image: "",
    date: new Date().toISOString().split("T")[0],
    tourPackage: "Shore Excursions",
    verified: true
  });

  // Gallery state
  const [galleryImagesList, setGalleryImagesList] = useState<any[]>([]);
  const [galleryConfigForm, setGalleryConfigForm] = useState({
    showDefaults: true
  });
  const [uploadingGalleryImage, setUploadingGalleryImage] = useState(false);
  const [galleryImageToDelete, setGalleryImageToDelete] = useState<any | null>(null);
  const galleryFileInputRef = useRef<HTMLInputElement>(null);

  // Blogs state
  const [blogsList, setBlogsList] = useState<any[]>([]);
  const [blogsConfigForm, setBlogsConfigForm] = useState({
    showDefaults: true
  });
  const [isBlogFormOpen, setIsBlogFormOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogToDelete, setBlogToDelete] = useState<any | null>(null);
  const [uploadingBlogImage, setUploadingBlogImage] = useState(false);
  const blogFileInputRef = useRef<HTMLInputElement>(null);

  const [blogForm, setBlogForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    imageUrl: "",
    category: "Highlands",
    readTime: "5 min read",
    author: "Ajith Wickramasinghe"
  });

  // Form states
  const [formSettings, setFormSettings] = useState<NavSettings>({
    facebook: "", instagram: "", youtube: "", linkedin: "", hotline: "", email: ""
  });

  const [heroForm, setHeroForm] = useState<HeroSettings>({
    tagline: "", title: "", titleAccent: "", quote: "", subtitle: ""
  });

  const [aboutTextsForm, setAboutTextsForm] = useState({
    title: "", visionText: "", missionText: "",
    yearsExperience: "", happyTravelers: "", tourPackages: "", destinationsCount: "",
    shortTitle: ""
  });

  const [aboutBenefitsForm, setAboutBenefitsForm] = useState({
    benefitOneTitle: "", benefitOneSub: "",
    benefitTwoTitle: "", benefitTwoSub: "",
    benefitThreeTitle: "", benefitThreeSub: ""
  });

  const [aboutFounderForm, setAboutFounderForm] = useState({
    founderBadge: "", founderName: "", founderTitle: "", founderBio: "",
    founderYearsExcellence: "", ctaButtonText: ""
  });

  // Destinations form states
  const [destConfigForm, setDestConfigForm] = useState({
    heading: "", title: "", subtitle: "", showDefaults: false
  });
  const [destPageConfigForm, setDestPageConfigForm] = useState({
    pageHeading: "", pageTitle: "", pageSubtitle: "", pageDescription: ""
  });
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryLabel, setEditingCategoryLabel] = useState("");

  const [destForm, setDestForm] = useState({
    name: "", tagline: "", category: "cultural", description: "",
    highlights: [] as string[], images: ["", "", "", ""] as string[],
    homepageImage: "",
    placesCount: 10, featured: true,
    localized: {
      DE: { name: "", tagline: "", description: "", highlights: [] as string[] },
      FR: { name: "", tagline: "", description: "", highlights: [] as string[] },
      IT: { name: "", tagline: "", description: "", highlights: [] as string[] }
    }
  });
  const [activeDestTab, setActiveDestTab] = useState<"EN" | "DE" | "FR" | "IT">("EN");
  const [newHighlightText, setNewHighlightText] = useState("");
  const [editingDestItem, setEditingDestItem] = useState<any | null>(null);

  // Tour Packages state
  const [dbPackagesConfig, setDbPackagesConfig] = useState<any>({});
  const [dbPackagesList, setDbPackagesList] = useState<any[]>([]);
  const [activePackagesSubTab, setActivePackagesSubTab] = useState<"overview" | "details">("overview");

  // Package Form state
  const [isPackageFormOpen, setIsPackageFormOpen] = useState(false);
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [packageToDelete, setPackageToDelete] = useState<any | null>(null);
  const [uploadingPackageImage, setUploadingPackageImage] = useState(false);
  const packageFileInputRef = useRef<HTMLInputElement>(null);

  // Language tabs inside Package Editor
  const [activePkgLangTab, setActivePkgLangTab] = useState<"EN" | "DE" | "FR" | "IT">("EN");

  const [packagesConfigForm, setPackagesConfigForm] = useState({
    showDefaults: true,
    startText: "Awesome Packages",
    heading: "Awesome Tour Packages & Services",
    subTexts: "Explore our curated round tours, day trips, and premium transport options for your ideal Sri Lankan vacation."
  });

  const [packageForm, setPackageForm] = useState<any>({
    id: "",
    title: "",
    slug: "",
    destinations: [],
    duration: { days: 1, nights: 0 },
    price: { from: 0, currency: "USD" },
    rating: 4.9,
    reviews: 218,
    description: "",
    images: [] as string[],
    isService: false,
    greenCardText: "",
    button1Text: "",
    button2Text: "",
    category: "cultural",
    featured: false,
    highlights: [] as string[],
    included: [] as string[],
    excluded: [] as string[],
    notes: [] as string[],
    itinerary: [] as any[],
    localized: {
      DE: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] },
      FR: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] },
      IT: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] }
    }
  });

  const [newPkgHighlight, setNewPkgHighlight] = useState("");
  const [newPkgIncluded, setNewPkgIncluded] = useState("");
  const [newPkgExcluded, setNewPkgExcluded] = useState("");
  const [newPkgNote, setNewPkgNote] = useState("");

  const [newItineraryDay, setNewItineraryDay] = useState({
    title: "",
    description: "",
    places: "",
    accommodation: "",
    meals: "Breakfast (BB basis)",
    driveTime: ""
  });

  // Private Airport Transfers State
  const [airportHero, setAirportHero] = useState({
    bgImage: "",
    yellowBoxText: "Sri Lanka Tours",
    mainText: "Sri Lanka Private Airport Transfers",
    subTexts: [
      "✦ Stress-free, Seamless & Timely Transfers with Comfort & Safety.",
      "✦ Transparent Fixed Pricing, No Hidden Charges."
    ] as string[],
    bookBtnText: "Book Your Transfer →",
    viewRatesBtnText: "View Rates ↓",
    startingPriceLabel: "From",
    startingPriceValue: "30",
    startingPriceUnit: "Trip"
  });

  const [airportRatesConfig, setAirportRatesConfig] = useState({
    boxText: "Fixed Pricing",
    headingText: "Airport Transfer Rates",
    subHeading: "CMB Airport (BIA) — One Way or Return",
    showDefaults: true
  });

  const [airportRatesTable, setAirportRatesTable] = useState<any[]>([
    { destination: "Colombo City", price: 30, badge: "🏙️", popular: false },
    { destination: "Wadduwa, Kalutara", price: 50, badge: "🌊", popular: false },
    { destination: "Bentota, Beruwala, Aluthgama", price: 60, badge: "🏖️", popular: true },
    { destination: "Ahungalla, Kosgoda, Balapitiya, Ambalangoda", price: 65, badge: "🐢", popular: false },
    { destination: "Hikkaduwa, Akurala, Dodanduwa", price: 75, badge: "🤿", popular: true },
    { destination: "Galle, Unawatuna, Rathgama", price: 80, badge: "🏰", popular: true },
    { destination: "Weligama, Midigama, Mirissa", price: 90, badge: "🐋", popular: false },
    { destination: "Matara, Polhena", price: 95, badge: "🌅", popular: false },
    { destination: "Hiriketiya, Dikwella, Tangalle", price: 105, badge: "🌴", popular: false }
  ]);

  const [newSubText, setNewSubText] = useState("");
  const [newRow, setNewRow] = useState({
    destination: "",
    badge: "🏙️",
    price: "",
    popular: false
  });

  const [editingRowIndex, setEditingRowIndex] = useState<number | null>(null);

  const airportBgFileInputRef = useRef<HTMLInputElement>(null);

  const handleAirportBgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      setAirportHero(prev => ({
        ...prev,
        bgImage: data.url
      }));
      triggerToast("Background image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading background image", "error");
    } finally {
      setUploadingImage(false);
      if (airportBgFileInputRef.current) airportBgFileInputRef.current.value = "";
    }
  };

  const handleDeleteAirportBg = () => {
    if (!window.confirm("Are you sure you want to delete the background image? It will revert to the default image.")) return;
    setAirportHero(prev => ({
      ...prev,
      bgImage: ""
    }));
    triggerToast("Background image cleared. Save changes to update website.", "success");
  };

  const handleSaveAirportHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "hero"), airportHero);
      triggerToast("Hero settings saved successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save hero settings", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAirportRates = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "rates"), airportRatesConfig);
      triggerToast("Rates configuration saved successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save rates configuration", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAirportTable = async () => {
    setSaving(true);
    try {
      await setDoc(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "table"), { rows: airportRatesTable });
      triggerToast("Rates table updated successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to update rates table", "error");
    } finally {
      setSaving(false);
    }
  };


  const currentSettings = {
    facebook: dbSettings.facebook || themeConfig.social.facebook,
    instagram: dbSettings.instagram || themeConfig.social.instagram,
    youtube: dbSettings.youtube || themeConfig.social.youtube,
    linkedin: dbSettings.linkedin || themeConfig.social.linkedin,
    hotline: dbSettings.hotline || themeConfig.contact.hotline,
    email: dbSettings.email || themeConfig.contact.email
  };

  const currentHero = {
    tagline: dbHeroData.content?.tagline || t.hero.tagline,
    title: dbHeroData.content?.title || t.hero.title,
    titleAccent: dbHeroData.content?.titleAccent || t.hero.titleAccent,
    quote: dbHeroData.content?.quote || t.hero.quote,
    subtitle: dbHeroData.content?.subtitle || t.hero.subtitle,
  };

  const currentAbout = {
    title: dbAboutData.texts?.title || defaultAbout.title,
    visionText: dbAboutData.texts?.visionText || defaultAbout.visionText,
    missionText: dbAboutData.texts?.missionText || defaultAbout.missionText,
    yearsExperience: dbAboutData.texts?.yearsExperience || defaultAbout.yearsExperience,
    happyTravelers: dbAboutData.texts?.happyTravelers || defaultAbout.happyTravelers,
    tourPackages: dbAboutData.texts?.tourPackages || defaultAbout.tourPackages,
    destinationsCount: dbAboutData.texts?.destinationsCount || defaultAbout.destinationsCount,
    shortTitle: dbAboutData.texts?.shortTitle || defaultAbout.shortTitle,
    benefitOneTitle: dbAboutData.texts?.benefitOneTitle || defaultAbout.benefitOneTitle,
    benefitOneSub: dbAboutData.texts?.benefitOneSub || defaultAbout.benefitOneSub,
    benefitTwoTitle: dbAboutData.texts?.benefitTwoTitle || defaultAbout.benefitTwoTitle,
    benefitTwoSub: dbAboutData.texts?.benefitTwoSub || defaultAbout.benefitTwoSub,
    benefitThreeTitle: dbAboutData.texts?.benefitThreeTitle || defaultAbout.benefitThreeTitle,
    benefitThreeSub: dbAboutData.texts?.benefitThreeSub || defaultAbout.benefitThreeSub,
    founderBadge: dbAboutData.texts?.founderBadge || defaultAbout.founderBadge,
    founderName: dbAboutData.texts?.founderName || defaultAbout.founderName,
    founderTitle: dbAboutData.texts?.founderTitle || defaultAbout.founderTitle,
    founderBio: dbAboutData.texts?.founderBio || defaultAbout.founderBio,
    founderYearsExcellence: dbAboutData.texts?.founderYearsExcellence || defaultAbout.founderYearsExcellence,
    ctaButtonText: dbAboutData.texts?.ctaButtonText || defaultAbout.ctaButtonText
  };

  const currentDestConfig = {
    heading: dbDestConfig.heading || defaultDestConfig.heading,
    title: dbDestConfig.title || defaultDestConfig.title,
    subtitle: dbDestConfig.subtitle || defaultDestConfig.subtitle
  };

  const currentDestPageConfig = {
    pageHeading: dbDestConfig.pageHeading || defaultDestConfig.pageHeading,
    pageTitle: dbDestConfig.pageTitle || defaultDestConfig.pageTitle,
    pageSubtitle: dbDestConfig.pageSubtitle || defaultDestConfig.pageSubtitle,
    pageDescription: dbDestConfig.pageDescription || defaultDestConfig.pageDescription,
    pageBgImage: dbDestConfig.pageBgImage || defaultDestConfig.pageBgImage
  };

  const currentCategories = dbDestConfig.categories || defaultCategories;

  useEffect(() => {
    let isMounted = true;

    const unsubNav = onSnapshot(doc(db, "Topnavbar", "settings"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        setDbSettings(docSnap.data() as Partial<NavSettings>);
      }
    }, (error) => console.error("Nav fetch error:", error));

    const unsubHero = onSnapshot(doc(db, "heroSecion", "content"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        setDbHeroData(docSnap.data());
      }
    }, (error) => console.error("Hero fetch error:", error));

    const unsubAbout = onSnapshot(doc(db, "aboutme", "content"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        setDbAboutData(docSnap.data());
      }
    }, (error) => console.error("About fetch error:", error));

    const unsubDestConfig = onSnapshot(doc(db, "destinations", "config"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        setDbDestConfig(docSnap.data());
      }
    }, (error) => console.error("DestConfig fetch error:", error));

    const unsubOutbound = onSnapshot(doc(db, "outbound", "config"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        const data = docSnap.data();
        setDbOutbound(data);
        setOutboundForm({
          enabled: data.enabled ?? true,
          bgImage: data.bgImage || "",
          imageOne: data.imageOne || "",
          imageTwo: data.imageTwo || "",
          heading: data.heading || "EXPLORE",
          countryName: data.countryName || "Maldives",
          description: data.description || "",
          highlights: data.highlights || ["Crystal Waters", "Private Islands", "Marine Life", "Luxury Resorts"],
          badgeNumber: data.badgeNumber || "26",
          badgeText: data.badgeText || "Atolls to Explore",
          buttonText: data.buttonText || "Explore Maldives Packages"
        });
      }
    }, (error) => console.error("Outbound fetch error:", error));

    const unsubDestinations = onSnapshot(collection(db, "destinations"), (querySnap) => {
      if (isMounted) {
        const list: any[] = [];
        querySnap.forEach(docSnap => {
          if (docSnap.id !== "config") {
            list.push(docSnap.data());
          }
        });
        setDbDestinationsList(list);
        setLoading(false);
      }
    }, (error) => {
      console.error("Destinations list fetch error:", error);
      if (isMounted) setLoading(false);
    });

    const unsubPackages = onSnapshot(collection(db, "tourPackages"), (querySnap) => {
      if (isMounted) {
        const list: any[] = [];
        let cfg: any = null;
        querySnap.forEach(docSnap => {
          if (docSnap.id === "config") {
            cfg = docSnap.data();
          } else {
            list.push({ id: docSnap.id, ...docSnap.data() });
          }
        });
        setDbPackagesList(list);
        if (cfg) {
          setDbPackagesConfig(cfg);
          setPackagesConfigForm({
            showDefaults: cfg.showDefaults !== false,
            startText: cfg.startText || "Awesome Packages",
            heading: cfg.heading || "Awesome Tour Packages & Services",
            subTexts: cfg.subTexts || "Explore our curated round tours, day trips, and premium transport options for your ideal Sri Lankan vacation."
          });
        }
      }
    }, (error) => console.error("Packages fetch error:", error));

    const unsubTestimonials = onSnapshot(collection(db, "testimonials"), (querySnap) => {
      if (isMounted) {
        const list: any[] = [];
        let cfg: any = null;
        querySnap.forEach(docSnap => {
          if (docSnap.id === "config") {
            cfg = docSnap.data();
          } else {
            list.push({ id: docSnap.id, ...docSnap.data() });
          }
        });
        setDbTestimonialsList(list);
        if (cfg) {
          setDbTestimonialsConfig(cfg);
          setTestimonialConfigForm({
            showDefaults: cfg.showDefaults !== false,
            title: cfg.title || "Our Clients Say!!!",
            subtitle: cfg.subtitle || "Real experiences from travelers who explored with us",
            googleReviewButtonText: cfg.googleReviewButtonText || "Please read our Google Reviews"
          });
        }
      }
    }, (error) => console.error("Testimonials fetch error:", error));

    const unsubAirportHero = onSnapshot(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "hero"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        const data = docSnap.data();
        setAirportHero({
          bgImage: data.bgImage || "",
          yellowBoxText: data.yellowBoxText || "Sri Lanka Tours",
          mainText: data.mainText || "Sri Lanka Private Airport Transfers",
          subTexts: data.subTexts || [
            "✦ Stress-free, Seamless & Timely Transfers with Comfort & Safety.",
            "✦ Transparent Fixed Pricing, No Hidden Charges."
          ],
          bookBtnText: data.bookBtnText || "Book Your Transfer →",
          viewRatesBtnText: data.viewRatesBtnText || "View Rates ↓",
          startingPriceLabel: data.startingPriceLabel || "From",
          startingPriceValue: data.startingPriceValue || "30",
          startingPriceUnit: data.startingPriceUnit || "USD / Trip"
        });
      }
    }, (err) => console.error("AirportHero fetch error:", err));

    const unsubAirportRates = onSnapshot(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "rates"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        const data = docSnap.data();
        setAirportRatesConfig({
          boxText: data.boxText || "Fixed Pricing",
          headingText: data.headingText || "Airport Transfer Rates",
          subHeading: data.subHeading || "CMB Airport (BIA) — One Way or Return",
          showDefaults: data.showDefaults !== false
        });
      }
    }, (err) => console.error("AirportRates fetch error:", err));

    const unsubAirportTable = onSnapshot(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "table"), (docSnap) => {
      if (docSnap.exists() && isMounted) {
        const data = docSnap.data();
        setAirportRatesTable(data?.rows || []);
      }
    }, (err) => console.error("AirportTable fetch error:", err));

    const unsubGallery = onSnapshot(collection(db, "gallery"), (querySnap) => {
      if (isMounted) {
        const list: any[] = [];
        let cfg: any = null;
        querySnap.forEach(docSnap => {
          if (docSnap.id === "config") {
            cfg = docSnap.data();
          } else {
            list.push({ id: docSnap.id, ...docSnap.data() });
          }
        });
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setGalleryImagesList(list);
        if (cfg) {
          setGalleryConfigForm({
            showDefaults: cfg.showDefaults !== false
          });
        }
      }
    }, (error) => console.error("Gallery fetch error:", error));

    const unsubBlogs = onSnapshot(collection(db, "blogs"), (querySnap) => {
      if (isMounted) {
        const list: any[] = [];
        let cfg: any = null;
        querySnap.forEach(docSnap => {
          if (docSnap.id === "config") {
            cfg = docSnap.data();
          } else {
            list.push({ id: docSnap.id, ...docSnap.data() });
          }
        });
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setBlogsList(list);
        if (cfg) {
          setBlogsConfigForm({
            showDefaults: cfg.showDefaults !== false
          });
        }
      }
    }, (error) => console.error("Blogs fetch error:", error));

    return () => {
      isMounted = false;
      unsubNav();
      unsubHero();
      unsubAbout();
      unsubDestConfig();
      unsubOutbound();
      unsubDestinations();
      unsubPackages();
      unsubTestimonials();
      unsubGallery();
      unsubAirportHero();
      unsubAirportRates();
      unsubAirportTable();
      unsubBlogs();
    };
  }, []);

  const triggerToast = (msg: string, type: "success" | "error" = "success") => {
    setToastMessage(msg); setToastType(type); setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const handleOpenNavModal = () => {
    setFormSettings({
      facebook: dbSettings.facebook || "", instagram: dbSettings.instagram || "",
      youtube: dbSettings.youtube || "", linkedin: dbSettings.linkedin || "",
      hotline: dbSettings.hotline || "", email: dbSettings.email || ""
    });
    setIsModalOpen(true);
  };

  const handleOpenHeroModal = () => {
    setHeroForm({
      tagline: dbHeroData.content?.tagline || "", title: dbHeroData.content?.title || "",
      titleAccent: dbHeroData.content?.titleAccent || "", quote: dbHeroData.content?.quote || "",
      subtitle: dbHeroData.content?.subtitle || ""
    });
    setIsHeroModalOpen(true);
  };

  const handleOpenAboutTextsModal = () => {
    setAboutTextsForm({
      title: dbAboutData.texts?.title || "",
      visionText: dbAboutData.texts?.visionText || "",
      missionText: dbAboutData.texts?.missionText || "",
      yearsExperience: dbAboutData.texts?.yearsExperience || "",
      happyTravelers: dbAboutData.texts?.happyTravelers || "",
      tourPackages: dbAboutData.texts?.tourPackages || "",
      destinationsCount: dbAboutData.texts?.destinationsCount || "",
      shortTitle: dbAboutData.texts?.shortTitle || ""
    });
    setIsAboutTextsModalOpen(true);
  };

  const handleOpenAboutBenefitsModal = () => {
    setAboutBenefitsForm({
      benefitOneTitle: dbAboutData.texts?.benefitOneTitle || "",
      benefitOneSub: dbAboutData.texts?.benefitOneSub || "",
      benefitTwoTitle: dbAboutData.texts?.benefitTwoTitle || "",
      benefitTwoSub: dbAboutData.texts?.benefitTwoSub || "",
      benefitThreeTitle: dbAboutData.texts?.benefitThreeTitle || "",
      benefitThreeSub: dbAboutData.texts?.benefitThreeSub || ""
    });
    setIsAboutBenefitsModalOpen(true);
  };

  const handleOpenAboutFounderModal = () => {
    setAboutFounderForm({
      founderBadge: dbAboutData.texts?.founderBadge || "",
      founderName: dbAboutData.texts?.founderName || "",
      founderTitle: dbAboutData.texts?.founderTitle || "",
      founderBio: dbAboutData.texts?.founderBio || "",
      founderYearsExcellence: dbAboutData.texts?.founderYearsExcellence || "",
      ctaButtonText: dbAboutData.texts?.ctaButtonText || ""
    });
    setIsAboutFounderModalOpen(true);
  };

  const handleOpenDestConfigModal = () => {
    setDestConfigForm({
      heading: dbDestConfig.heading || "",
      title: dbDestConfig.title || "",
      subtitle: dbDestConfig.subtitle || "",
      showDefaults: dbDestConfig.showDefaults || false
    });
    setIsDestConfigModalOpen(true);
  };

  const handleOpenDestPageConfigModal = () => {
    setDestPageConfigForm({
      pageHeading: dbDestConfig.pageHeading || "",
      pageTitle: dbDestConfig.pageTitle || "",
      pageSubtitle: dbDestConfig.pageSubtitle || "",
      pageDescription: dbDestConfig.pageDescription || ""
    });
    setIsDestPageConfigModalOpen(true);
  };

  const handleSaveNav = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "Topnavbar", "settings"), formSettings);
      triggerToast("Top Navbar updated successfully!", "success");
      setIsModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save changes", "error");
    } finally { setSaving(false); }
  };

  const handleSaveHeroText = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "heroSecion", "content"), { content: heroForm }, { merge: true });
      triggerToast("Hero Section updated successfully!", "success");
      setIsHeroModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save Hero content", "error");
    } finally { setSaving(false); }
  };

  const handleSaveAboutTexts = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "aboutme", "content"), { texts: aboutTextsForm }, { merge: true });
      triggerToast("About Us texts updated successfully!", "success");
      setIsAboutTextsModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save changes", "error");
    } finally { setSaving(false); }
  };

  const handleSaveAboutBenefits = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "aboutme", "content"), { texts: aboutBenefitsForm }, { merge: true });
      triggerToast("About Us benefits updated successfully!", "success");
      setIsAboutBenefitsModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save changes", "error");
    } finally { setSaving(false); }
  };

  const handleSaveAboutFounder = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "aboutme", "content"), { texts: aboutFounderForm }, { merge: true });
      triggerToast("Founder profile updated successfully!", "success");
      setIsAboutFounderModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save changes", "error");
    } finally { setSaving(false); }
  };

  const handleSaveDestConfig = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "destinations", "config"), destConfigForm, { merge: true });
      triggerToast("Destinations general config updated successfully!", "success");
      setIsDestConfigModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save changes", "error");
    } finally { setSaving(false); }
  };

  const handleSaveDestPageConfig = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "destinations", "config"), destPageConfigForm, { merge: true });
      triggerToast("Destinations Page Header updated successfully!", "success");
      setIsDestPageConfigModalOpen(false);
    } catch (error) {
      console.error(error); triggerToast("Failed to save changes", "error");
    } finally { setSaving(false); }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    setSaving(true);
    try {
      const newId = newCategoryName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const cats = dbDestConfig.categories || defaultCategories;
      if (cats.some(c => c.id === newId)) {
        triggerToast("Category ID already exists!", "error");
        setSaving(false);
        return;
      }
      const updatedCats = [...cats, { id: newId, label: newCategoryName.trim() }];
      await setDoc(doc(db, "destinations", "config"), { categories: updatedCats }, { merge: true });
      setNewCategoryName("");
      triggerToast("Category added successfully!", "success");
    } catch (error) {
      console.error(error); triggerToast("Failed to add category", "error");
    } finally { setSaving(false); }
  };

  const handleEditCategory = async (id: string) => {
    if (!editingCategoryLabel.trim()) return;
    setSaving(true);
    try {
      const cats = dbDestConfig.categories || defaultCategories;
      const updatedCats = cats.map(c => c.id === id ? { ...c, label: editingCategoryLabel.trim() } : c);
      await setDoc(doc(db, "destinations", "config"), { categories: updatedCats }, { merge: true });
      setEditingCategoryId(null);
      triggerToast("Category updated!", "success");
    } catch (error) {
      console.error(error); triggerToast("Failed to update category", "error");
    } finally { setSaving(false); }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this category? Destinations under it won't be deleted but will point to an empty category.")) return;
    setSaving(true);
    try {
      const cats = dbDestConfig.categories || defaultCategories;
      const updatedCats = cats.filter(c => c.id !== id);
      await setDoc(doc(db, "destinations", "config"), { categories: updatedCats }, { merge: true });
      triggerToast("Category deleted successfully!", "success");
    } catch (error) {
      console.error(error); triggerToast("Failed to delete category", "error");
    } finally { setSaving(false); }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const currentImages = dbHeroData.images || [];
    if (currentImages.length >= 10) {
      triggerToast("Maximum of 10 images allowed", "error");
      return;
    }

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      const newImages = [...currentImages, data.url];
      await setDoc(doc(db, "heroSecion", "content"), { images: newImages }, { merge: true });
      triggerToast("Image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image. Check .env configuration.", "error");
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAboutImageUploadClick = (target: "bento0" | "bento1" | "bento2" | "founder") => {
    setCurrentAboutUploadTarget(target);
    aboutFileInputRef.current?.click();
  };

  const handleAboutImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const target = currentAboutUploadTarget;
    if (!file || !target) return;

    setUploadingTarget(target);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      if (target.startsWith("bento")) {
        const idx = parseInt(target.replace("bento", ""), 10);
        const newImages = [...(dbAboutData.images || ["", "", ""])];
        newImages[idx] = data.url;
        await setDoc(doc(db, "aboutme", "content"), { images: newImages }, { merge: true });
      } else if (target === "founder") {
        await setDoc(doc(db, "aboutme", "content"), { founderImage: data.url }, { merge: true });
      }
      triggerToast("Image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image. Check .env configuration.", "error");
    } finally {
      setUploadingTarget(null);
      setCurrentAboutUploadTarget(null);
      if (aboutFileInputRef.current) aboutFileInputRef.current.value = "";
    }
  };

  const handleOutboundImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "bgImage" | "imageOne" | "imageTwo") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingOutboundImage(field);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      setOutboundForm(prev => ({ ...prev, [field]: data.url }));
      await setDoc(doc(db, "outbound", "config"), { [field]: data.url }, { merge: true });
      triggerToast(`${field === "bgImage" ? "Background" : "Overlay"} image uploaded successfully!`, "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image. Check .env configuration.", "error");
    } finally {
      setUploadingOutboundImage(null);
      if (e.target) e.target.value = "";
    }
  };

  const handleDeleteOutboundImage = async (field: "bgImage" | "imageOne" | "imageTwo") => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      setOutboundForm(prev => ({ ...prev, [field]: "" }));
      await setDoc(doc(db, "outbound", "config"), { [field]: "" }, { merge: true });
      triggerToast("Image removed successfully", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to remove image", "error");
    }
  };

  const handleSaveOutboundConfig = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "outbound", "config"), outboundForm, { merge: true });
      triggerToast("Outbound settings saved successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save changes", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTestimonialConfig = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      await setDoc(doc(db, "testimonials", "config"), testimonialConfigForm, { merge: true });
      triggerToast("Testimonials page settings saved successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save changes", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleTestimonialImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingTestimonialImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setTestimonialForm(prev => ({ ...prev, image: data.url }));
      triggerToast("Testimonial image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image. Check .env configuration.", "error");
    } finally {
      setUploadingTestimonialImage(false);
      if (testimonialFileInputRef.current) testimonialFileInputRef.current.value = "";
    }
  };

  const handleDeleteTestimonialImage = () => {
    setTestimonialForm(prev => ({ ...prev, image: "" }));
    triggerToast("Image removed from form.", "success");
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.name.trim()) {
      triggerToast("Please enter traveler name", "error");
      return;
    }
    setSaving(true);
    try {
      const docId = editingTestimonialId || `t_${Date.now()}`;
      const countryCode = testimonialForm.country ? testimonialForm.country.slice(0, 2).toUpperCase() : "US";

      const payload = {
        id: docId,
        name: testimonialForm.name.trim(),
        country: testimonialForm.country.trim(),
        countryCode: countryCode,
        rating: Number(testimonialForm.rating),
        review: testimonialForm.review.trim(),
        image: testimonialForm.image || "",
        date: testimonialForm.date || new Date().toISOString().split("T")[0],
        tourPackage: testimonialForm.tourPackage || "Shore Excursions",
        verified: !!testimonialForm.verified
      };

      await setDoc(doc(db, "testimonials", docId), payload, { merge: true });
      triggerToast(editingTestimonialId ? "Testimonial updated successfully!" : "Testimonial added successfully!", "success");
      setIsTestimonialFormOpen(false);
      setEditingTestimonialId(null);
      setTestimonialForm({
        name: "",
        country: "",
        rating: 5,
        review: "",
        image: "",
        date: new Date().toISOString().split("T")[0],
        tourPackage: "Shore Excursions",
        verified: true
      });
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save testimonial", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTestimonial = async () => {
    if (!testimonialToDelete) return;
    setSaving(true);
    try {
      await deleteDoc(doc(db, "testimonials", testimonialToDelete.id));
      triggerToast("Testimonial deleted successfully!", "success");
      setTestimonialToDelete(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to delete testimonial", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGalleryConfig = async (showDefaultsVal: boolean) => {
    setSaving(true);
    try {
      await setDoc(doc(db, "gallery", "config"), { showDefaults: showDefaultsVal }, { merge: true });
      setGalleryConfigForm({ showDefaults: showDefaultsVal });
      triggerToast("Gallery configuration updated successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save gallery configuration", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingGalleryImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      
      const docId = `g_${Date.now()}`;
      await setDoc(doc(db, "gallery", docId), {
        id: docId,
        imageUrl: data.url,
        createdAt: Date.now()
      });
      triggerToast("Image uploaded and added to gallery!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image to gallery", "error");
    } finally {
      setUploadingGalleryImage(false);
      if (galleryFileInputRef.current) galleryFileInputRef.current.value = "";
    }
  };

  const handleDeleteGalleryImage = async () => {
    if (!galleryImageToDelete) return;
    setSaving(true);
    try {
      await deleteDoc(doc(db, "gallery", galleryImageToDelete.id));
      triggerToast("Gallery image deleted successfully!", "success");
      setGalleryImageToDelete(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to delete gallery image", "error");
    } finally {
      setSaving(false);
    }
  };

  // Blogs config save
  const handleBlogConfigSave = async (showDefaultsVal: boolean) => {
    setSaving(true);
    try {
      await setDoc(doc(db, "blogs", "config"), { showDefaults: showDefaultsVal }, { merge: true });
      setBlogsConfigForm({ showDefaults: showDefaultsVal });
      triggerToast("Blogs settings updated!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to update blogs settings", "error");
    } finally {
      setSaving(false);
    }
  };

  // Blog post creation / editing submission
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content || !blogForm.imageUrl) {
      triggerToast("Please fill all required fields, including the feature image", "error");
      return;
    }
    setSaving(true);
    try {
      const slug = blogForm.slug || blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      
      const docId = editingBlogId || slug;

      // Check if we are renaming the slug/document ID for a new post or if edit slug changed
      if (editingBlogId && editingBlogId !== docId) {
        // delete old doc first
        await deleteDoc(doc(db, "blogs", editingBlogId));
      }

      const payload = {
        id: docId,
        title: blogForm.title,
        slug: docId,
        excerpt: blogForm.excerpt || blogForm.content.slice(0, 150) + "...",
        content: blogForm.content,
        imageUrl: blogForm.imageUrl,
        category: blogForm.category,
        readTime: blogForm.readTime || "5 min read",
        author: blogForm.author || "PRIME Carbar Travels",
        createdAt: editingBlogId ? (blogsList.find(b => b.id === editingBlogId)?.createdAt || Date.now()) : Date.now()
      };

      await setDoc(doc(db, "blogs", docId), payload);
      triggerToast(editingBlogId ? "Blog updated successfully!" : "Blog created successfully!", "success");
      
      // Reset form
      setBlogForm({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        imageUrl: "",
        category: "Highlands",
        readTime: "5 min read",
        author: "Ajith Wickramasinghe"
      });
      setIsBlogFormOpen(false);
      setEditingBlogId(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save blog post", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleEditBlogClick = (blog: any) => {
    setEditingBlogId(blog.id);
    setBlogForm({
      title: blog.title || "",
      slug: blog.slug || "",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      imageUrl: blog.imageUrl || "",
      category: blog.category || "Highlands",
      readTime: blog.readTime || "5 min read",
      author: blog.author || "Ajith Wickramasinghe"
    });
    setIsBlogFormOpen(true);
  };

  const handleDeleteBlog = async () => {
    if (!blogToDelete) return;
    setSaving(true);
    try {
      await deleteDoc(doc(db, "blogs", blogToDelete.id));
      triggerToast("Blog post deleted successfully!", "success");
      setBlogToDelete(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to delete blog post", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleBlogImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingBlogImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setBlogForm(prev => ({ ...prev, imageUrl: data.url }));
      triggerToast("Feature image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading blog image", "error");
    } finally {
      setUploadingBlogImage(false);
      if (blogFileInputRef.current) blogFileInputRef.current.value = "";
    }
  };

  // Tour Packages config save
  const handleSavePackagesConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, "tourPackages", "config"), {
        showDefaults: packagesConfigForm.showDefaults,
        startText: packagesConfigForm.startText.trim(),
        heading: packagesConfigForm.heading.trim(),
        subTexts: packagesConfigForm.subTexts.trim()
      }, { merge: true });
      triggerToast("Packages configuration updated successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save configuration", "error");
    } finally {
      setSaving(false);
    }
  };

  // Open forms for new/edit packages
  const handleOpenCreatePackage = () => {
    setEditingPackageId(null);
    setPackageForm({
      id: "",
      title: "",
      slug: "",
      destinations: [],
      duration: { days: 1, nights: 0 },
      price: { from: 0, currency: "USD" },
      rating: 4.9,
      reviews: 218,
      description: "",
      images: [] as string[],
      isService: false,
      greenCardText: "",
      button1Text: "",
      button2Text: "",
      category: "cultural",
      featured: false,
      highlights: [] as string[],
      included: [] as string[],
      excluded: [] as string[],
      notes: [] as string[],
      itinerary: [] as any[],
      localized: {
        DE: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] },
        FR: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] },
        IT: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] }
      }
    });
    setActivePkgLangTab("EN");
    setIsPackageFormOpen(true);
  };

  const handleOpenEditPackage = (pkg: any) => {
    setEditingPackageId(pkg.id);

    // Ensure all nested fields exist to avoid input control errors
    setPackageForm({
      id: pkg.id || "",
      title: pkg.title || "",
      slug: pkg.slug || "",
      destinations: pkg.destinations || [],
      duration: pkg.duration || { days: 1, nights: 0 },
      price: pkg.price || { from: 0, currency: "USD" },
      rating: pkg.rating || 5,
      reviews: pkg.reviews || 0,
      description: pkg.description || "",
      images: pkg.images || [],
      isService: !!pkg.isService,
      greenCardText: pkg.greenCardText || "",
      button1Text: pkg.button1Text || "",
      button2Text: pkg.button2Text || "",
      category: pkg.category || "cultural",
      featured: !!pkg.featured,
      highlights: pkg.highlights || [],
      included: pkg.included || [],
      excluded: pkg.excluded || [],
      notes: pkg.notes || [],
      itinerary: pkg.itinerary || [],
      localized: pkg.localized || {
        DE: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] },
        FR: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] },
        IT: { title: "", description: "", highlights: [] as string[], included: [] as string[], excluded: [] as string[], notes: [] as string[], itinerary: [] as any[] }
      }
    });
    setActivePkgLangTab("EN");
    setIsPackageFormOpen(true);
  };

  // Upload/delete image for packages
  const handlePackageImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (packageForm.images.length >= 4) {
      triggerToast("You can upload a maximum of 4 images.", "error");
      return;
    }

    setUploadingPackageImage(true);
    const file = files[0];
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      setPackageForm((prev: any) => ({
        ...prev,
        images: [...prev.images, data.url]
      }));
      triggerToast("Package image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading package image", "error");
    } finally {
      setUploadingPackageImage(false);
      if (packageFileInputRef.current) packageFileInputRef.current.value = "";
    }
  };

  const handlePackageImageDelete = (idx: number) => {
    setPackageForm((prev: any) => ({
      ...prev,
      images: prev.images.filter((_: any, i: number) => i !== idx)
    }));
    triggerToast("Image removed from package.", "success");
  };

  // Save package
  const handleSavePackageItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!packageForm.title.trim()) {
      triggerToast("Package title is required!", "error");
      return;
    }
    setSaving(true);
    try {
      const generatedSlug = packageForm.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const slug = packageForm.slug ? packageForm.slug.trim() : generatedSlug;

      // Clean localized translations
      const cleanLocalized: any = {};
      ["DE", "FR", "IT"].forEach(lang => {
        const data = packageForm.localized[lang as "DE" | "FR" | "IT"] || {};
        if (
          (data.title && data.title.trim()) ||
          (data.description && data.description.trim()) ||
          (data.highlights && data.highlights.length > 0) ||
          (data.included && data.included.length > 0) ||
          (data.excluded && data.excluded.length > 0) ||
          (data.notes && data.notes.length > 0) ||
          (data.itinerary && data.itinerary.length > 0)
        ) {
          cleanLocalized[lang] = {
            title: (data.title || "").trim(),
            description: (data.description || "").trim(),
            highlights: data.highlights || [],
            included: data.included || [],
            excluded: data.excluded || [],
            notes: data.notes || [],
            itinerary: data.itinerary || []
          };
        }
      });

      const payload = {
        id: slug,
        slug: slug,
        title: packageForm.title.trim(),
        rating: Number(packageForm.rating) || 5,
        reviews: Number(packageForm.reviews) || 0,
        description: packageForm.description.trim(),
        images: packageForm.images,
        isService: !!packageForm.isService,
        greenCardText: packageForm.greenCardText.trim(),
        button1Text: packageForm.button1Text.trim(),
        button2Text: packageForm.button2Text.trim(),
        featured: !!packageForm.featured,
        destinations: Array.isArray(packageForm.destinations)
          ? packageForm.destinations
          : typeof packageForm.destinations === "string"
            ? (packageForm.destinations as string).split(",").map((s: string) => s.trim()).filter(Boolean)
            : [],
        duration: {
          days: Number(packageForm.duration?.days) || 1,
          nights: Number(packageForm.duration?.nights) || 0
        },
        price: {
          from: Number(packageForm.price?.from) || 0,
          currency: packageForm.price?.currency || "USD"
        },
        category: packageForm.category,
        highlights: packageForm.highlights,
        included: packageForm.included,
        excluded: packageForm.excluded,
        notes: packageForm.notes,
        itinerary: packageForm.itinerary,
        localized: cleanLocalized
      };

      if (editingPackageId && editingPackageId !== slug) {
        await deleteDoc(doc(db, "tourPackages", editingPackageId));
      }

      await setDoc(doc(db, "tourPackages", slug), payload);
      triggerToast("Package saved successfully!", "success");
      setIsPackageFormOpen(false);
      setEditingPackageId(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save package item", "error");
    } finally {
      setSaving(false);
    }
  };

  const confirmDeletePackage = async () => {
    if (!packageToDelete) return;
    setSaving(true);
    try {
      await deleteDoc(doc(db, "tourPackages", packageToDelete.id));
      triggerToast("Package deleted successfully", "success");
      setPackageToDelete(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to delete package", "error");
    } finally {
      setSaving(false);
    }
  };


  const handleDestBgImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      await setDoc(doc(db, "destinations", "config"), { pageBgImage: data.url }, { merge: true });
      triggerToast("Background image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading background image", "error");
    } finally {
      setUploadingImage(false);
      if (destBgFileInputRef.current) destBgFileInputRef.current.value = "";
    }
  };

  const handleDeleteDestBgImage = async () => {
    if (!window.confirm("Are you sure you want to delete the custom background image? It will revert to the default backdrop.")) return;
    setSaving(true);
    try {
      await setDoc(doc(db, "destinations", "config"), { pageBgImage: "" }, { merge: true });
      triggerToast("Custom background image removed", "success");
    } catch (err) {
      console.error(err); triggerToast("Failed to remove image", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDestHomeImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      setDestForm(prev => ({
        ...prev,
        homepageImage: data.url
      }));
      triggerToast("Homepage image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image. Check .env configuration.", "error");
    } finally {
      setUploadingImage(false);
      if (destHomeFileInputRef.current) destHomeFileInputRef.current.value = "";
    }
  };

  const handleDestHomeImageDelete = () => {
    setDestForm(prev => ({ ...prev, homepageImage: "" }));
    triggerToast("Homepage image cleared. Remember to save changes.", "success");
  };

  // Destinations CRUD Logic
  const handleOpenCreateDest = () => {
    setEditingDestItem(null);
    setDestForm({
      name: "",
      tagline: "",
      category: currentCategories[0]?.id || "cultural",
      description: "",
      highlights: [],
      images: ["", "", "", ""],
      homepageImage: "",
      placesCount: 10,
      featured: true,
      localized: {
        DE: { name: "", tagline: "", description: "", highlights: [] },
        FR: { name: "", tagline: "", description: "", highlights: [] },
        IT: { name: "", tagline: "", description: "", highlights: [] }
      }
    });
    setNewHighlightText("");
    setActiveDestTab("EN");
    setIsDestFormOpen(true);
  };

  const handleOpenEditDest = (item: any) => {
    setEditingDestItem(item);
    setDestForm({
      name: item.name || "",
      tagline: item.tagline || "",
      category: item.category || "cultural",
      description: item.description || "",
      highlights: item.highlights || [],
      images: [
        item.images?.[0] || "",
        item.images?.[1] || "",
        item.images?.[2] || "",
        item.images?.[3] || ""
      ],
      homepageImage: item.homepageImage || "",
      placesCount: item.placesCount || 10,
      featured: item.featured !== undefined ? item.featured : true,
      localized: {
        DE: {
          name: item.localized?.DE?.name || "",
          tagline: item.localized?.DE?.tagline || "",
          description: item.localized?.DE?.description || "",
          highlights: item.localized?.DE?.highlights || []
        },
        FR: {
          name: item.localized?.FR?.name || "",
          tagline: item.localized?.FR?.tagline || "",
          description: item.localized?.FR?.description || "",
          highlights: item.localized?.FR?.highlights || []
        },
        IT: {
          name: item.localized?.IT?.name || "",
          tagline: item.localized?.IT?.tagline || "",
          description: item.localized?.IT?.description || "",
          highlights: item.localized?.IT?.highlights || []
        }
      }
    });
    setNewHighlightText("");
    setActiveDestTab("EN");
    setIsDestFormOpen(true);
  };

  const handleAddHighlight = () => {
    if (!newHighlightText.trim()) return;
    if (activeDestTab === "EN") {
      setDestForm(prev => ({
        ...prev,
        highlights: [...prev.highlights, newHighlightText.trim()]
      }));
    } else {
      setDestForm(prev => ({
        ...prev,
        localized: {
          ...prev.localized,
          [activeDestTab]: {
            ...prev.localized[activeDestTab],
            highlights: [...(prev.localized[activeDestTab]?.highlights || []), newHighlightText.trim()]
          }
        }
      }));
    }
    setNewHighlightText("");
  };

  const handleRemoveHighlight = (idx: number) => {
    if (activeDestTab === "EN") {
      setDestForm(prev => ({
        ...prev,
        highlights: prev.highlights.filter((_, i) => i !== idx)
      }));
    } else {
      setDestForm(prev => ({
        ...prev,
        localized: {
          ...prev.localized,
          [activeDestTab]: {
            ...prev.localized[activeDestTab],
            highlights: (prev.localized[activeDestTab]?.highlights || []).filter((_, i) => i !== idx)
          }
        }
      }));
    }
  };

  const handleDestImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingDestImageIndex(idx);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      setDestForm(prev => {
        const newImages = [...prev.images];
        newImages[idx] = data.url;
        return { ...prev, images: newImages };
      });
      triggerToast("Image uploaded successfully!", "success");
    } catch (err) {
      console.error(err);
      triggerToast("Error uploading image. Check .env configuration.", "error");
    } finally {
      setUploadingDestImageIndex(null);
      if (destFileInputRefs[idx].current) destFileInputRefs[idx].current!.value = "";
    }
  };

  const handleDestImageDelete = (idx: number) => {
    setDestForm(prev => {
      const newImages = [...prev.images];
      newImages[idx] = "";
      return { ...prev, images: newImages };
    });
    triggerToast("Image slot cleared. Remember to save changes.", "success");
  };

  const handleSaveDestinationItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destForm.name.trim()) {
      triggerToast("Destination name is required!", "error");
      return;
    }
    setSaving(true);
    try {
      const slug = destForm.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const finalImages = destForm.images.filter(img => !!img); // save only slots that have actual URLs

      const cleanLocalized: any = {};
      ["DE", "FR", "IT"].forEach(lang => {
        const data = destForm.localized[lang as "DE" | "FR" | "IT"];
        if (data.name.trim() || data.tagline.trim() || data.description.trim() || data.highlights.length > 0) {
          cleanLocalized[lang] = {
            name: data.name.trim(),
            tagline: data.tagline.trim(),
            description: data.description.trim(),
            highlights: data.highlights
          };
        }
      });

      const destDocData = {
        id: slug,
        slug: slug,
        name: destForm.name.trim(),
        tagline: destForm.tagline.trim(),
        category: destForm.category,
        description: destForm.description.trim(),
        highlights: destForm.highlights,
        images: finalImages,
        homepageImage: destForm.homepageImage || "",
        placesCount: Number(destForm.placesCount) || 10,
        featured: destForm.featured,
        localized: cleanLocalized
      };

      await setDoc(doc(db, "destinations", slug), destDocData);
      triggerToast("Destination saved successfully!", "success");
      setIsDestFormOpen(false);
      setEditingDestItem(null);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to save destination item", "error");
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteDest = async () => {
    if (!destToDelete) return;
    setSaving(true);
    try {
      await deleteDoc(doc(db, "destinations", destToDelete.slug));
      triggerToast("Destination deleted successfully", "success");
    } catch (err) {
      console.error(err); triggerToast("Failed to delete destination", "error");
    } finally {
      setSaving(false);
      setDestToDelete(null);
    }
  };

  const confirmDeleteImage = async () => {
    if (!imageToDelete) return;
    setSaving(true);
    try {
      const newImages = (dbHeroData.images || []).filter(img => img !== imageToDelete);
      await setDoc(doc(db, "heroSecion", "content"), { images: newImages }, { merge: true });
      triggerToast("Image deleted successfully", "success");
    } catch (err) {
      console.error(err); triggerToast("Failed to delete image", "error");
    } finally {
      setSaving(false);
      setImageToDelete(null);
    }
  };

  const confirmDeleteAboutImage = async () => {
    if (!aboutImageToDelete) return;
    setSaving(true);
    try {
      const { target } = aboutImageToDelete;
      if (target.startsWith("bento")) {
        const idx = parseInt(target.replace("bento", ""), 10);
        const newImages = [...(dbAboutData.images || ["", "", ""])];
        newImages[idx] = ""; // clear slot so it falls back to default
        await setDoc(doc(db, "aboutme", "content"), { images: newImages }, { merge: true });
      } else if (target === "founder") {
        await setDoc(doc(db, "aboutme", "content"), { founderImage: "" }, { merge: true });
      }
      triggerToast("Image deleted successfully", "success");
    } catch (err) {
      console.error(err); triggerToast("Failed to delete image", "error");
    } finally {
      setSaving(false);
      setAboutImageToDelete(null);
    }
  };

  const isFieldDynamic = (obj: any, field: string) => {
    if (!obj) return false;
    return obj[field] !== undefined && obj[field] !== "";
  };

  if (!isLoggedIn) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-slate-100 font-sans selection:bg-[#5bc48e]/30 selection:text-white p-4 relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/hero/image1.png')" }}
      >
        {/* Light overlay to make background image clearly visible while keeping text readable */}
        <div className="absolute inset-0 bg-slate-950/45 z-0" />

        <div className="w-full max-w-md animate-fade-in relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Subtle glowing background decorations */}
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#C9A84C]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center mb-8 relative z-10">
              {/* Key Icon with gold glow */}
              <div className="w-16 h-16 bg-slate-800/80 border border-slate-700/50 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-inner relative group">
                <div className="absolute inset-0 bg-[#C9A84C]/20 blur-md rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Award className="w-8 h-8 text-[#C9A84C] relative z-10" />
              </div>

              <h2 className="text-2xl md:text-3xl font-black tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Welcome <span style={{ background: "linear-gradient(135deg, #fff, #C9A84C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>PrimeCarbar</span>
              </h2>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Admin Control Panel</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5 relative z-10">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="admin@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-705 focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all duration-300 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-4 pr-12 py-3 text-slate-200 placeholder-slate-705 focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all duration-300 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 focus:outline-none transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-red-400 bg-red-950/30 border border-red-500/20 px-3 py-2.5 rounded-lg flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                  <span>{loginError}</span>
                </motion.div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-gradient-to-r from-[#C9A84C] to-[#a07a20] hover:from-[#d9b75c] hover:to-[#b18a29] text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-[#C9A84C]/10 hover:shadow-[#C9A84C]/20 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Sign In to Dashboard
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 font-sans selection:bg-[#5bc48e]/30 selection:text-white">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-6 right-6 z-[9999] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md border ${toastType === "success" ? "bg-[#0f5132]/80 border-[#5bc48e]/30 text-white" : "bg-red-950/80 border-red-500/30 text-red-200"
              }`}
          >
            {toastType === "success" ? <CheckCircle className="w-5 h-5 text-[#5bc48e]" /> : <AlertCircle className="w-5 h-5 text-red-400" />}
            <span className="font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden File Input for About Us */}
      <input
        type="file"
        accept="image/*"
        ref={aboutFileInputRef}
        onChange={handleAboutImageUpload}
        className="hidden"
      />

      {/* Hidden File Input for Destinations Page Background */}
      <input
        type="file"
        accept="image/*"
        ref={destBgFileInputRef}
        onChange={handleDestBgImageUpload}
        className="hidden"
      />

      {/* Hidden File Input for Destination Homepage Image */}
      <input
        type="file"
        accept="image/*"
        ref={destHomeFileInputRef}
        onChange={handleDestHomeImageUpload}
        className="hidden"
      />

      {/* Left Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-[#072416] to-[#03110b] border-r border-[#1a6b40]/20 flex flex-col justify-between p-6">
        <div>
          <div className="mb-10 px-2">
            <h1 className="text-2xl font-bold tracking-wider text-[#5bc48e]">Primecarbar admin</h1>
            <p className="text-xs text-emerald-500/60 mt-1 uppercase tracking-widest font-semibold">Management Portal</p>
          </div>
          <nav className="space-y-2">
            {[
              { id: "dashboard", icon: LayoutDashboard, label: "Overview" },
              { id: "navbar", icon: Navigation, label: "Top Navbar" },
              { id: "hero", icon: ImageIcon, label: "Hero Section" },
              { id: "about", icon: BookOpen, label: "About Us" },
              { id: "destinations", icon: MapPin, label: "Destinations" },
              { id: "outbound", icon: Globe, label: "Outbound" },
              { id: "testimonials", icon: MessageSquare, label: "Testimonials" },
              { id: "gallery", icon: ImagePlus, label: "Gallery" },
              { id: "packages", icon: Compass, label: "Tour Packages" },
              { id: "airport-transfers", icon: Plane, label: "Airport Transfers" },
              { id: "blogs", icon: BookOpen, label: "Blogs" },
              { id: "inquiries", icon: Inbox, label: "Inquiries" },
              { id: "settings", icon: Settings, label: "System Config" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${activeTab === tab.id ? "bg-[#1a6b40] text-white shadow-lg shadow-[#1a6b40]/25" : "text-slate-400 hover:bg-emerald-950/30 hover:text-emerald-300"
                  }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-4 text-xs text-slate-400">
          <div className="flex items-center gap-2 mb-1">
            <Database className="w-4 h-4 text-[#5bc48e]" />
            <span className="font-semibold text-emerald-400">Database Status</span>
          </div>
          <p className="text-emerald-500/80 font-mono">primecarbar-c90a5</p>
          <p className="mt-2 text-[10px] text-slate-500">v1.0.0 • React & Firestore</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-[#1a6b40]/10 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-md sticky top-0 z-40">
          <div>
            <h2 className="text-lg font-semibold text-slate-200 capitalize">
              {activeTab.replace('-', ' ')} Settings
            </h2>
            <p className="text-xs text-slate-400">Welcome back, Admin. Configure your website properties here.</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-emerald-950/40 border border-emerald-900/40 text-[#5bc48e] hover:bg-emerald-950/80 transition-colors">
              <span>View Main Website</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a6b40] to-[#5bc48e] flex items-center justify-center font-bold text-white shadow-md shadow-emerald-900/20">A</div>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto">
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#5bc48e]" />
              <p className="text-sm text-slate-400 font-medium">Loading settings from database...</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === "navbar" && (
                <motion.div
                  key="navbar"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-200">Contact & Social Links</h3>
                      <p className="text-sm text-slate-400 mt-1">Manage the contact information displayed in the top bar.</p>
                    </div>
                    <button
                      onClick={handleOpenNavModal}
                      className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white font-semibold flex items-center gap-2 transition-all shadow-lg shadow-[#1a6b40]/20"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Update Navbar Content</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                      <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Globe className="w-4 h-4" /> Social Media
                      </h4>
                      {[
                        { icon: Facebook, label: "Facebook", val: currentSettings.facebook, key: "facebook" },
                        { icon: Instagram, label: "Instagram", val: currentSettings.instagram, key: "instagram" },
                        { icon: Youtube, label: "YouTube", val: currentSettings.youtube, key: "youtube" },
                        { icon: Linkedin, label: "LinkedIn", val: currentSettings.linkedin, key: "linkedin" }
                      ].map(({ icon: Icon, label, val, key }) => (
                        <div key={label} className="flex flex-col gap-1">
                          <span className="text-xs text-slate-400 font-medium">{label}</span>
                          <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                            <Icon className="w-4 h-4 text-slate-500 shrink-0" />
                            <span className="text-sm truncate flex-1 text-slate-200">{val}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbSettings, key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                              {isFieldDynamic(dbSettings, key) ? "Database" : "Default"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                      <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4" /> Direct Contact
                      </h4>
                      {[
                        { icon: Phone, label: "Hotline Number", val: currentSettings.hotline, key: "hotline" },
                        { icon: Mail, label: "Email Address", val: currentSettings.email, key: "email" }
                      ].map(({ icon: Icon, label, val, key }) => (
                        <div key={label} className="flex flex-col gap-1">
                          <span className="text-xs text-slate-400 font-medium">{label}</span>
                          <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                            <Icon className="w-4 h-4 text-slate-500 shrink-0" />
                            <span className="text-sm truncate flex-1 text-slate-200">{val}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbSettings, key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                              {isFieldDynamic(dbSettings, key) ? "Database" : "Default"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "hero" && (
                <motion.div
                  key="hero"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-200">Hero Content Manager</h3>
                        <p className="text-sm text-slate-400 mt-1">Manage the main text shown at the top of the homepage.</p>
                      </div>
                      <button onClick={handleOpenHeroModal} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white font-semibold flex items-center gap-2 transition-all">
                        <Edit className="w-4 h-4" />
                        <span>Update Text Content</span>
                      </button>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                      {Object.entries({
                        'Tagline': { val: currentHero.tagline, key: 'tagline' },
                        'Title (Part 1)': { val: currentHero.title, key: 'title' },
                        'Title (Part 2)': { val: currentHero.titleAccent, key: 'titleAccent' },
                        'Quote': { val: currentHero.quote, key: 'quote' },
                        'Subtitle': { val: currentHero.subtitle, key: 'subtitle' },
                      }).map(([label, info]) => (
                        <div key={label} className="flex flex-col gap-1">
                          <span className="text-xs text-slate-400 font-medium">{label}</span>
                          <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                            <span className="text-sm truncate flex-1 text-slate-200 font-mono">{info.val}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbHeroData.content, info.key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                              {isFieldDynamic(dbHeroData.content, info.key) ? "Database" : "Default"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-200">Hero Image Gallery</h3>
                        <p className="text-sm text-slate-400 mt-1">Upload up to 10 images. They will fall back to defaults if none exist.</p>
                      </div>
                      <div>
                        <input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef}
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploadingImage || (dbHeroData.images?.length || 0) >= 10}
                          className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center gap-2 transition-all disabled:opacity-50"
                        >
                          {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
                          <span>{uploadingImage ? "Uploading..." : "Upload New Image"}</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {dbHeroData.images?.length ? (
                        dbHeroData.images.map((src, idx) => (
                          <div key={idx} className="relative group rounded-xl overflow-hidden aspect-video border border-slate-700 bg-slate-800">
                            <img src={src} alt={`Hero ${idx}`} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button
                                onClick={() => setImageToDelete(src)}
                                className="p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="col-span-full py-10 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                          <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                          <p>No custom images uploaded. Website is using default images.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "about" && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Panel 1: Bento Images */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-semibold text-slate-200 mb-2">Bento Gallery Images</h3>
                    <p className="text-sm text-slate-400 mb-6">Upload customized images for the 3 slots in the Bento Grid.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[0, 1, 2].map(idx => {
                        const defaultImages = [
                          "/aboutus/image1.jpg",
                          "/aboutus/image2.jpg",
                          "/aboutus/image3.jpg"
                        ];
                        const labels = ["Slot 1 (Nine Arches)", "Slot 2 (Wildlife Safari)", "Slot 3 (Golden Beaches)"];
                        const currentUrl = dbAboutData.images?.[idx];
                        const displayUrl = currentUrl || defaultImages[idx];
                        const isUploaded = !!currentUrl;

                        return (
                          <div key={idx} className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col">
                            <span className="text-xs font-semibold text-[#5bc48e] mb-2">{labels[idx]}</span>
                            <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 bg-slate-900 mb-4">
                              <img src={displayUrl} alt={labels[idx]} className="w-full h-full object-cover" />
                              {isUploaded && (
                                <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <button
                                    onClick={() => setAboutImageToDelete({ target: `bento${idx}` as any, url: currentUrl })}
                                    className="p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="flex justify-between items-center mt-auto">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isUploaded ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                                {isUploaded ? "Database" : "Default"}
                              </span>
                              <button
                                onClick={() => handleAboutImageUploadClick(`bento${idx}` as any)}
                                disabled={uploadingTarget !== null}
                                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                              >
                                {uploadingTarget === `bento${idx}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                                <span>Upload</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Panel 2: General texts */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-200">Main Texts & Statistics</h3>
                        <p className="text-sm text-slate-400 mt-1">Configure general headings, tabs, counter stats, and short callouts.</p>
                      </div>
                      <button onClick={handleOpenAboutTextsModal} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white font-semibold flex items-center gap-2 transition-all">
                        <Edit className="w-4 h-4" />
                        <span>Update General Texts</span>
                      </button>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                      {Object.entries({
                        'Welcome Title': { val: currentAbout.title, key: 'title' },
                        'OUR VISION Text': { val: currentAbout.visionText, key: 'visionText' },
                        'OUR MISSION Text': { val: currentAbout.missionText, key: 'missionText' },
                        'Stat: Years Experience': { val: currentAbout.yearsExperience, key: 'yearsExperience' },
                        'Stat: Happy Travelers': { val: currentAbout.happyTravelers, key: 'happyTravelers' },
                        'Stat: Tour Packages': { val: currentAbout.tourPackages, key: 'tourPackages' },
                        'Stat: Destinations Count': { val: currentAbout.destinationsCount, key: 'destinationsCount' },
                        'Short Title Callout': { val: currentAbout.shortTitle, key: 'shortTitle' },
                      }).map(([label, info]) => (
                        <div key={label} className="flex flex-col gap-1">
                          <span className="text-xs text-slate-400 font-medium">{label}</span>
                          <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                            <span className="text-sm truncate flex-1 text-slate-200 font-mono">{info.val}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbAboutData.texts, info.key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                              {isFieldDynamic(dbAboutData.texts, info.key) ? "Database" : "Default"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Panel 3: Benefits */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-200">Value We Provide Benefits</h3>
                        <p className="text-sm text-slate-400 mt-1">Configure titles and descriptions for the three benefits displayed.</p>
                      </div>
                      <button onClick={handleOpenAboutBenefitsModal} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white font-semibold flex items-center gap-2 transition-all">
                        <Edit className="w-4 h-4" />
                        <span>Update Benefits Content</span>
                      </button>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                      {Object.entries({
                        'Benefit 1 Title': { val: currentAbout.benefitOneTitle, key: 'benefitOneTitle' },
                        'Benefit 1 Description': { val: currentAbout.benefitOneSub, key: 'benefitOneSub' },
                        'Benefit 2 Title': { val: currentAbout.benefitTwoTitle, key: 'benefitTwoTitle' },
                        'Benefit 2 Description': { val: currentAbout.benefitTwoSub, key: 'benefitTwoSub' },
                        'Benefit 3 Title': { val: currentAbout.benefitThreeTitle, key: 'benefitThreeTitle' },
                        'Benefit 3 Description': { val: currentAbout.benefitThreeSub, key: 'benefitThreeSub' },
                      }).map(([label, info]) => (
                        <div key={label} className="flex flex-col gap-1">
                          <span className="text-xs text-slate-400 font-medium">{label}</span>
                          <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                            <span className="text-sm truncate flex-1 text-slate-200 font-mono">{info.val}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbAboutData.texts, info.key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                              {isFieldDynamic(dbAboutData.texts, info.key) ? "Database" : "Default"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Panel 4: Founder Profile */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-200">Founder Profile</h3>
                        <p className="text-sm text-slate-400 mt-1">Manage Founder Bio, SLTDA Certification badge, Name, and CTA Button text.</p>
                      </div>
                      <button onClick={handleOpenAboutFounderModal} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2 transition-all">
                        <Edit className="w-4 h-4" />
                        <span>Update Founder Details</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 flex flex-col items-center">
                        <span className="text-xs font-semibold text-[#5bc48e] self-start mb-3">Founder Profile Photo</span>
                        <div className="relative w-40 h-48 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 mb-4">
                          <img src={dbAboutData.founderImage || "/aboutus/founder.png"} alt="Founder" className="w-full h-full object-cover object-top" />
                          {dbAboutData.founderImage && (
                            <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button
                                onClick={() => setAboutImageToDelete({ target: "founder", url: dbAboutData.founderImage! })}
                                className="p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="w-full flex justify-between items-center mt-auto">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${dbAboutData.founderImage ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                            {dbAboutData.founderImage ? "Database" : "Default"}
                          </span>
                          <button
                            onClick={() => handleAboutImageUploadClick("founder")}
                            disabled={uploadingTarget !== null}
                            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                          >
                            {uploadingTarget === "founder" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                            <span>Upload Photo</span>
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-2 bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                        {Object.entries({
                          'Badge Label': { val: currentAbout.founderBadge, key: 'founderBadge' },
                          'Founder Name': { val: currentAbout.founderName, key: 'founderName' },
                          'Professional Title': { val: currentAbout.founderTitle, key: 'founderTitle' },
                          'Founder Bio (About Me)': { val: currentAbout.founderBio, key: 'founderBio' },
                          'Excellence Caption': { val: currentAbout.founderYearsExcellence, key: 'founderYearsExcellence' },
                          'Bottom CTA Button Text': { val: currentAbout.ctaButtonText, key: 'ctaButtonText' },
                        }).map(([label, info]) => (
                          <div key={label} className="flex flex-col gap-1">
                            <span className="text-xs text-slate-400 font-medium">{label}</span>
                            <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                              <span className="text-sm truncate flex-1 text-slate-200 font-mono">{info.val}</span>
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbAboutData.texts, info.key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                                {isFieldDynamic(dbAboutData.texts, info.key) ? "Database" : "Default"}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "destinations" && (
                <motion.div
                  key="destinations"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Form toggle: If list view, show dashboard panels. Else show the Item Editor */}
                  {!isDestFormOpen ? (
                    <>
                      {/* Panel 1: General Info Config */}
                      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-6">
                          <div>
                            <h3 className="text-lg font-semibold text-slate-200">General Info</h3>
                            <p className="text-sm text-slate-400 mt-1">Configure section heading, main title, and sub-title on the homepage.</p>
                          </div>
                          <button onClick={handleOpenDestConfigModal} className="px-4 py-2 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white font-semibold flex items-center gap-2 transition-all">
                            <Edit className="w-4 h-4" />
                            <span>Update General Info</span>
                          </button>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                          {[
                            { label: "Heading", val: currentDestConfig.heading, key: "heading" },
                            { label: "Main Title", val: currentDestConfig.title, key: "title" },
                            { label: "Sub Title", val: currentDestConfig.subtitle, key: "subtitle" }
                          ].map(item => (
                            <div key={item.label} className="flex flex-col gap-1">
                              <span className="text-xs text-slate-400 font-medium">{item.label}</span>
                              <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                                <span className="text-sm truncate flex-1 text-slate-200 font-mono">{item.val}</span>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbDestConfig, item.key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                                  {isFieldDynamic(dbDestConfig, item.key) ? "Database" : "Default"}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Panel: Destinations Page Header Config */}
                      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-6">
                          <div>
                            <h3 className="text-lg font-semibold text-slate-200">Destinations Page Header Info</h3>
                            <p className="text-sm text-slate-400 mt-1">Configure the header area of the destinations details list page (/destinations).</p>
                          </div>
                          <button type="button" onClick={handleOpenDestPageConfigModal} className="px-4 py-2 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white font-semibold flex items-center gap-2 transition-all">
                            <Edit className="w-4 h-4" />
                            <span>Update Header Info</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          {/* Texts list */}
                          <div className="lg:col-span-2 bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                            {[
                              { label: "Green Card Heading", val: currentDestPageConfig.pageHeading, key: "pageHeading" },
                              { label: "Title", val: currentDestPageConfig.pageTitle, key: "pageTitle" },
                              { label: "Sub Title", val: currentDestPageConfig.pageSubtitle, key: "pageSubtitle" },
                              { label: "Description", val: currentDestPageConfig.pageDescription, key: "pageDescription" }
                            ].map(item => (
                              <div key={item.label} className="flex flex-col gap-1">
                                <span className="text-xs text-slate-400 font-medium">{item.label}</span>
                                <div className="flex items-center gap-3 px-3 py-2 bg-slate-900/80 border border-slate-800/80 rounded-lg">
                                  <span className="text-sm truncate flex-1 text-slate-200 font-mono">{item.val}</span>
                                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbDestConfig, item.key) ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                                    {isFieldDynamic(dbDestConfig, item.key) ? "Database" : "Default"}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Background Image Upload Panel */}
                          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 flex flex-col items-center justify-between">
                            <div className="w-full">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block mb-3">Header Background Image</span>
                              <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-slate-850 bg-slate-900 mb-4">
                                <img src={currentDestPageConfig.pageBgImage} alt="Header Backdrop" className="w-full h-full object-cover" />
                                {isFieldDynamic(dbDestConfig, "pageBgImage") && (
                                  <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button
                                      type="button"
                                      onClick={handleDeleteDestBgImage}
                                      className="p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="w-full flex justify-between items-center mt-auto">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFieldDynamic(dbDestConfig, "pageBgImage") ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                                {isFieldDynamic(dbDestConfig, "pageBgImage") ? "Database" : "Default"}
                              </span>
                              <button
                                type="button"
                                onClick={() => destBgFileInputRef.current?.click()}
                                disabled={uploadingImage || saving}
                                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                              >
                                {uploadingImage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                                <span>Upload Image</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Panel 2: Destination Categories */}
                      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                        <h3 className="text-lg font-semibold text-slate-200 mb-2">Destination Categories</h3>
                        <p className="text-sm text-slate-400 mb-6">Manage filtering categories (Cultural Triangle, Beaches, etc.).</p>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          {/* Categories List */}
                          <div className="lg:col-span-2 bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-3">
                            <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block mb-2">Existing Categories</span>
                            {currentCategories.map(cat => (
                              <div key={cat.id} className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl">
                                {editingCategoryId === cat.id ? (
                                  <div className="flex items-center gap-2 w-full mr-2">
                                    <input
                                      type="text"
                                      value={editingCategoryLabel}
                                      onChange={(e) => setEditingCategoryLabel(e.target.value)}
                                      className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                                    />
                                    <button onClick={() => handleEditCategory(cat.id)} className="p-1.5 bg-[#1a6b40] rounded-lg text-white"><Save className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => setEditingCategoryId(null)} className="p-1.5 bg-slate-800 rounded-lg text-slate-400"><X className="w-3.5 h-3.5" /></button>
                                  </div>
                                ) : (
                                  <>
                                    <div className="flex flex-col">
                                      <span className="text-sm font-semibold text-slate-200">{cat.label}</span>
                                      <span className="text-[10px] text-slate-500 font-mono">ID: {cat.id}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <button
                                        onClick={() => {
                                          setEditingCategoryId(cat.id);
                                          setEditingCategoryLabel(cat.label);
                                        }}
                                        className="p-2 bg-slate-800 hover:bg-slate-755 rounded-lg text-slate-400 hover:text-white"
                                      >
                                        <Edit className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteCategory(cat.id)}
                                        className="p-2 bg-red-950/50 hover:bg-red-900 rounded-lg text-red-400"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Add Category Form */}
                          <form onSubmit={handleAddCategory} className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                            <div>
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block mb-4">Add Category</span>
                              <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">Category Name</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Hill Country"
                                  value={newCategoryName}
                                  onChange={(e) => setNewCategoryName(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                />
                              </div>
                            </div>
                            <button type="submit" disabled={saving} className="mt-6 w-full py-2.5 bg-[#1a6b40] hover:bg-[#1a6b40]/80 rounded-xl text-white font-semibold flex items-center justify-center gap-2">
                              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Add Category
                            </button>
                          </form>
                        </div>
                      </div>

                      {/* Panel 3: Destinations Item List */}
                      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-6">
                          <div>
                            <h3 className="text-lg font-semibold text-slate-200">Destinations Detail Posts</h3>
                            <p className="text-sm text-slate-400 mt-1">Manage the complete list of popular destination pages on the site.</p>
                          </div>
                          <button onClick={handleOpenCreateDest} className="px-4 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2 transition-all">
                            <Plus className="w-4 h-4" />
                            <span>Create Destination</span>
                          </button>
                        </div>

                        {dbDestinationsList.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {dbDestinationsList.map((dest) => (
                              <div key={dest.slug} className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="text-base font-bold text-slate-200">{dest.name}</h4>
                                    <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-900/30 px-2 py-0.5 rounded-full">
                                      Database
                                    </span>
                                  </div>
                                  <p className="text-xs text-[#5bc48e] font-mono mb-2">{dest.tagline}</p>
                                  <p className="text-xs text-slate-400 line-clamp-3 mb-4">{dest.description}</p>

                                  {/* Small Images Preview Row */}
                                  {((dest.images && dest.images.filter(Boolean).length > 0) || dest.homepageImage) && (
                                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                                      {dest.images?.map((imgUrl: string, i: number) => (
                                        imgUrl ? (
                                          <div key={i} className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 group">
                                            <img
                                              src={imgUrl}
                                              alt={`slot-${i + 1}`}
                                              className="w-full h-full object-cover transition-transform group-hover:scale-110"
                                            />
                                            <span className="absolute bottom-0.5 right-1 text-[8px] bg-black/65 px-1 rounded text-slate-400 font-mono">
                                              S{i + 1}
                                            </span>
                                          </div>
                                        ) : null
                                      ))}
                                      {dest.homepageImage && (
                                        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#5bc48e]/30 bg-emerald-950/20 group">
                                          <img
                                            src={dest.homepageImage}
                                            alt="homepage override"
                                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                                          />
                                          <span className="absolute bottom-0.5 right-1 text-[8px] bg-emerald-950 text-[#5bc48e] border border-emerald-900/40 px-1 rounded font-mono font-bold">
                                            HOME
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  <div className="flex items-center gap-1.5 flex-wrap mb-4">
                                    <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-full font-medium">
                                      Category: {dest.category}
                                    </span>
                                    <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-full font-medium">
                                      {dest.images?.length || 0} Images
                                    </span>
                                    <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-full font-medium">
                                      {dest.highlights?.length || 0} Highlights
                                    </span>
                                  </div>
                                </div>
                                <div className="flex gap-2 justify-end mt-auto pt-2 border-t border-slate-900">
                                  <button onClick={() => handleOpenEditDest(dest)} className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg text-white flex items-center gap-1.5 transition-colors">
                                    <Edit className="w-3.5 h-3.5" /> Edit
                                  </button>
                                  <button onClick={() => setDestToDelete(dest)} className="px-3.5 py-1.5 bg-red-950/50 hover:bg-red-900/50 text-xs font-semibold rounded-lg text-red-400 flex items-center gap-1.5 transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" /> Delete
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl text-slate-500">
                            <MapPin className="w-10 h-10 mb-2 opacity-50" />
                            <p className="text-sm font-medium">No custom destinations stored in database.</p>
                            <p className="text-xs opacity-70 mt-1">Website is displaying all default destinations from static config.</p>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    /* Destination Form Editor */
                    <form onSubmit={handleSaveDestinationItem} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-200">
                            {editingDestItem ? `Edit Destination: ${editingDestItem.name}` : "Create New Destination"}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">Fill out the blog post-style details below.</p>
                        </div>
                        <button type="button" onClick={() => setIsDestFormOpen(false)} className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg"><X className="w-5 h-5" /></button>
                      </div>

                      {/* Language Tabs Selector */}
                      <div className="flex border-b border-slate-800 pb-1 gap-2">
                        {[
                          { id: "EN", label: "English (Required)" },
                          { id: "DE", label: "Deutsch (DE)" },
                          { id: "FR", label: "Français (FR)" },
                          { id: "IT", label: "Italiano (IT)" }
                        ].map(tab => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveDestTab(tab.id as any)}
                            className={`px-4 py-2 border-b-2 font-semibold text-xs tracking-wider uppercase transition-all ${activeDestTab === tab.id
                                ? "border-[#5bc48e] text-[#5bc48e]"
                                : "border-transparent text-slate-400 hover:text-slate-200"
                              }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column: Core fields */}
                        <div className="space-y-4">
                          {activeDestTab === "EN" ? (
                            <>
                              <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-slate-300 uppercase">Destination Name (EN)</label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Kandy"
                                  value={destForm.name}
                                  onChange={(e) => setDestForm(prev => ({ ...prev, name: e.target.value }))}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                                />
                              </div>

                              <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-slate-300 uppercase">Subtitle / Tagline (EN)</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Home of the Sacred Tooth Relic"
                                  value={destForm.tagline}
                                  onChange={(e) => setDestForm(prev => ({ ...prev, tagline: e.target.value }))}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                                />
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex flex-col gap-1.5">
                                <div className="flex justify-between">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Destination Name ({activeDestTab})</label>
                                  <span className="text-[10px] text-slate-500 italic">Optional (Falls back to EN)</span>
                                </div>
                                <input
                                  type="text"
                                  placeholder={`e.g. Kandy in ${activeDestTab}`}
                                  value={destForm.localized[activeDestTab]?.name || ""}
                                  onChange={(e) => setDestForm(prev => ({
                                    ...prev,
                                    localized: {
                                      ...prev.localized,
                                      [activeDestTab]: {
                                        ...prev.localized[activeDestTab],
                                        name: e.target.value
                                      }
                                    }
                                  }))}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-650 focus:border-[#5bc48e] transition-colors"
                                />
                              </div>

                              <div className="flex flex-col gap-1.5">
                                <div className="flex justify-between">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Subtitle / Tagline ({activeDestTab})</label>
                                  <span className="text-[10px] text-slate-500 italic">Optional</span>
                                </div>
                                <input
                                  type="text"
                                  placeholder={`Tagline translation for ${activeDestTab}`}
                                  value={destForm.localized[activeDestTab]?.tagline || ""}
                                  onChange={(e) => setDestForm(prev => ({
                                    ...prev,
                                    localized: {
                                      ...prev.localized,
                                      [activeDestTab]: {
                                        ...prev.localized[activeDestTab],
                                        tagline: e.target.value
                                      }
                                    }
                                  }))}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-650 focus:border-[#5bc48e] transition-colors"
                                />
                              </div>
                            </>
                          )}

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Category</label>
                              <select
                                value={destForm.category}
                                onChange={(e) => setDestForm(prev => ({ ...prev, category: e.target.value }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e] transition-colors"
                              >
                                {currentCategories.map(cat => (
                                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                                ))}
                              </select>
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Places to Visit Count</label>
                              <input
                                type="number"
                                min={1}
                                value={destForm.placesCount}
                                onChange={(e) => setDestForm(prev => ({ ...prev, placesCount: parseInt(e.target.value, 10) || 0 }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e] transition-colors"
                              />
                            </div>
                          </div>

                          {activeDestTab === "EN" ? (
                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Description (EN)</label>
                              <textarea
                                placeholder="Kandy, the spiritual and cultural heart of Sri Lanka..."
                                rows={5}
                                value={destForm.description}
                                onChange={(e) => setDestForm(prev => ({ ...prev, description: e.target.value }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors resize-none text-sm"
                              />
                            </div>
                          ) : (
                            <div className="flex flex-col gap-1.5">
                              <div className="flex justify-between">
                                <label className="text-xs font-semibold text-slate-300 uppercase">Description ({activeDestTab})</label>
                                <span className="text-[10px] text-slate-500 italic">Optional (Falls back to EN)</span>
                              </div>
                              <textarea
                                placeholder={`Description translation for ${activeDestTab}...`}
                                rows={5}
                                value={destForm.localized[activeDestTab]?.description || ""}
                                onChange={(e) => setDestForm(prev => ({
                                  ...prev,
                                  localized: {
                                    ...prev.localized,
                                    [activeDestTab]: {
                                      ...prev.localized[activeDestTab],
                                      description: e.target.value
                                    }
                                  }
                                }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-650 focus:border-[#5bc48e] transition-colors resize-none text-sm"
                              />
                            </div>
                          )}
                        </div>

                        {/* Right Column: Highlights points & Images */}
                        <div className="space-y-6">
                          {/* Highlights Manager */}
                          <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 space-y-4">
                            <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">Highlights Points ({activeDestTab})</span>

                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                placeholder={`Add Highlight in ${activeDestTab}, e.g. Temple of the Tooth`}
                                value={newHighlightText}
                                onChange={(e) => setNewHighlightText(e.target.value)}
                                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e]"
                              />
                              <button
                                type="button"
                                onClick={handleAddHighlight}
                                className="px-3 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/80 rounded-xl text-xs font-semibold text-white flex items-center gap-1 shrink-0"
                              >
                                <Plus className="w-3.5 h-3.5" /> Add
                              </button>
                            </div>

                            <div className="space-y-2 max-h-40 overflow-y-auto">
                              {(activeDestTab === "EN" ? destForm.highlights : (destForm.localized[activeDestTab]?.highlights || [])).map((h, i) => (
                                <div key={i} className="flex justify-between items-center bg-slate-900 px-3 py-2 rounded-lg border border-slate-850">
                                  <span className="text-xs text-slate-300">{h}</span>
                                  <button type="button" onClick={() => handleRemoveHighlight(i)} className="p-1 hover:bg-slate-800 rounded text-red-400">
                                    <Trash className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}
                              {((activeDestTab === "EN" ? destForm.highlights : (destForm.localized[activeDestTab]?.highlights || [])).length === 0) && (
                                <p className="text-xs text-slate-500 italic">No highlights added yet.</p>
                              )}
                            </div>
                          </div>

                          {/* Homepage Display Image */}
                          <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider">Home Page Displayed Image</span>
                              <span className="text-[10px] text-slate-500 font-mono">Displayed on Bento Card</span>
                            </div>
                            <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 bg-slate-900 mb-4">
                              {destForm.homepageImage ? (
                                <img src={destForm.homepageImage} alt="Homepage Preview" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-slate-650 gap-2">
                                  <ImageIcon className="w-8 h-8 opacity-40" />
                                  <span className="text-xs italic">No custom image uploaded (Falls back to Slot 1)</span>
                                </div>
                              )}
                              {destForm.homepageImage && (
                                <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <button
                                    type="button"
                                    onClick={handleDestHomeImageDelete}
                                    className="p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="flex justify-between items-center">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${destForm.homepageImage ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" : "bg-slate-800 text-slate-400"}`}>
                                {destForm.homepageImage ? "Database" : "Default (Slot 1)"}
                              </span>
                              <button
                                type="button"
                                onClick={() => destHomeFileInputRef.current?.click()}
                                disabled={uploadingImage || saving}
                                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                              >
                                {uploadingImage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                                <span>Upload Home Image</span>
                              </button>
                            </div>
                          </div>

                          {/* Images grid (4 Slots) */}
                          <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 space-y-4">
                            <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">Destination Images (Up to 4)</span>
                            <div className="grid grid-cols-2 gap-4">
                              {[0, 1, 2, 3].map(idx => {
                                const currentUrl = destForm.images[idx];
                                const hasImage = !!currentUrl;

                                return (
                                  <div key={idx} className="bg-slate-900 border border-slate-850 rounded-lg p-2.5 flex flex-col justify-between items-center">
                                    <span className="text-[10px] font-bold text-slate-500 mb-2">Slot {idx + 1}</span>
                                    <div className="w-full aspect-video rounded overflow-hidden border border-slate-800 bg-slate-950 relative mb-3">
                                      {hasImage ? (
                                        <img src={currentUrl} alt={`Slot ${idx + 1}`} className="w-full h-full object-cover" />
                                      ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-700">
                                          <ImageIcon className="w-6 h-6 opacity-30" />
                                        </div>
                                      )}
                                    </div>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      ref={destFileInputRefs[idx]}
                                      onChange={(e) => handleDestImageUpload(e, idx)}
                                      className="hidden"
                                    />
                                    <div className="flex gap-2 w-full justify-between items-center">
                                      <button
                                        type="button"
                                        onClick={() => destFileInputRefs[idx].current?.click()}
                                        disabled={uploadingDestImageIndex !== null}
                                        className="flex-1 py-1 bg-slate-850 hover:bg-slate-755 text-[10px] font-semibold text-slate-300 rounded flex items-center justify-center gap-1 transition-colors disabled:opacity-50"
                                      >
                                        {uploadingDestImageIndex === idx ? <Loader2 className="w-3 h-3 animate-spin" /> : <ImagePlus className="w-3 h-3" />}
                                        <span>{uploadingDestImageIndex === idx ? "Loading" : "Upload"}</span>
                                      </button>
                                      {hasImage && (
                                        <button
                                          type="button"
                                          onClick={() => handleDestImageDelete(idx)}
                                          className="p-1 bg-red-950 text-red-400 hover:bg-red-900 rounded"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
                        <button type="button" disabled={saving} onClick={() => setIsDestFormOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-850 hover:bg-slate-855 text-slate-400 font-semibold">Cancel</button>
                        <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Destination
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}

              {activeTab === "testimonials" && (
                <motion.div
                  key="testimonials"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* General settings & switch */}
                  <form onSubmit={handleSaveTestimonialConfig} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                          <MessageSquare className="w-5 h-5 text-[#5bc48e]" /> Testimonials Page Settings
                        </h3>
                        <p className="text-xs text-slate-400">Configure global titles and default hardcoded testimonials fallback.</p>
                      </div>

                      <div className="flex items-center gap-3 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-805">
                        <label className="text-xs font-semibold text-slate-300 cursor-pointer" htmlFor="showDefaultsToggle">
                          Show Default Testimonials List
                        </label>
                        <input
                          id="showDefaultsToggle"
                          type="checkbox"
                          checked={testimonialConfigForm.showDefaults}
                          onChange={(e) => setTestimonialConfigForm(prev => ({ ...prev, showDefaults: e.target.checked }))}
                          className="w-4.5 h-4.5 text-[#5bc48e] bg-slate-900 border-slate-700 rounded focus:ring-0 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Main Title</label>
                        <input
                          type="text"
                          value={testimonialConfigForm.title}
                          onChange={(e) => setTestimonialConfigForm(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="Our Clients Say!!!"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Google Review Button Text</label>
                        <input
                          type="text"
                          value={testimonialConfigForm.googleReviewButtonText}
                          onChange={(e) => setTestimonialConfigForm(prev => ({ ...prev, googleReviewButtonText: e.target.value }))}
                          placeholder="Please read our google reviews"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-slate-300 uppercase">Subtitle</label>
                      <input
                        type="text"
                        value={testimonialConfigForm.subtitle}
                        onChange={(e) => setTestimonialConfigForm(prev => ({ ...prev, subtitle: e.target.value }))}
                        placeholder="Real experiences from travelers who explored with us"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    </div>

                    <div className="flex justify-end pt-3">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2"
                      >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Page Settings
                      </button>
                    </div>
                  </form>

                  {/* List and Editor Panel */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-md font-bold text-slate-200">Custom Traveler Reviews</h3>
                        <p className="text-xs text-slate-400">Reviews added here will show up on the main website.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestimonialId(null);
                          setTestimonialForm({
                            name: "",
                            country: "",
                            rating: 5,
                            review: "",
                            image: "",
                            date: new Date().toISOString().split("T")[0],
                            tourPackage: "Shore Excursions",
                            verified: true
                          });
                          setIsTestimonialFormOpen(true);
                        }}
                        className="px-4 py-2.5 bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Add Testimonial
                      </button>
                    </div>

                    {/* Testimonials List */}
                    {dbTestimonialsList.length === 0 ? (
                      <div className="py-12 text-center border border-dashed border-slate-800 rounded-2xl">
                        <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                        <p className="text-sm text-slate-500 font-medium">No custom testimonials found.</p>
                        <p className="text-xs text-slate-600 mt-1">Click the button above to add the first traveler review.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {dbTestimonialsList.map((t) => (
                          <div key={t.id} className="bg-slate-950 border border-slate-805 rounded-2xl p-5 flex flex-col justify-between gap-4 relative">
                            <div className="flex justify-between items-start gap-4">
                              <div className="flex gap-3">
                                {t.image ? (
                                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#5bc48e]" />
                                ) : (
                                  <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold">{t.name ? t.name.charAt(0) : "?"}</div>
                                )}
                                <div>
                                  <h4 className="font-bold text-slate-200 text-sm">{t.name}</h4>
                                  <p className="text-xs text-slate-400">{t.country} • {t.date}</p>
                                  {t.tourPackage && (
                                    <span className="inline-block mt-1 text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full text-[#5bc48e] font-semibold">{t.tourPackage}</span>
                                  )}
                                </div>
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingTestimonialId(t.id);
                                    setTestimonialForm({
                                      name: t.name || "",
                                      country: t.country || "",
                                      rating: Number(t.rating) || 5,
                                      review: t.review || "",
                                      image: t.image || "",
                                      date: t.date || new Date().toISOString().split("T")[0],
                                      tourPackage: t.tourPackage || "Shore Excursions",
                                      verified: t.verified !== false
                                    });
                                    setIsTestimonialFormOpen(true);
                                  }}
                                  className="p-1.5 bg-slate-900 border border-slate-800 hover:border-[#5bc48e] rounded-lg text-slate-400 hover:text-white transition-colors"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setTestimonialToDelete(t)}
                                  className="p-1.5 bg-slate-900 border border-slate-800 hover:border-red-900 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <p className="text-xs text-slate-350 italic leading-relaxed line-clamp-3">
                              "{t.review}"
                            </p>

                            <div className="flex items-center justify-between border-t border-slate-900 pt-3 text-[11px] text-slate-500">
                              <span className="flex items-center gap-1">
                                {t.verified ? <Check className="w-3.5 h-3.5 text-[#5bc48e]" /> : <X className="w-3.5 h-3.5 text-red-500" />} Verified Traveler
                              </span>
                              <span className="font-bold text-amber-500">{"★".repeat(t.rating)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Form Modal / Overlay Card */}
                  {isTestimonialFormOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden"
                      >
                        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
                          <h4 className="font-bold text-slate-200">{editingTestimonialId ? "Edit Testimonial" : "Add Testimonial"}</h4>
                          <button type="button" onClick={() => setIsTestimonialFormOpen(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
                        </div>

                        <form onSubmit={handleSaveTestimonial} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto custom-scrollbar">
                          {/* Traveler Image Upload */}
                          <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-xl border border-slate-850">
                            <div className="relative w-16 h-16 rounded-full bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center">
                              {testimonialForm.image ? (
                                <img src={testimonialForm.image} alt="Preview" className="w-full h-full object-cover" />
                              ) : (
                                <ImageIcon className="w-6 h-6 text-slate-600" />
                              )}
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <span className="text-xs font-semibold text-slate-300">Profile Picture</span>
                              <div className="flex gap-2">
                                <input type="file" ref={testimonialFileInputRef} onChange={handleTestimonialImageUpload} className="hidden" accept="image/*" />
                                <button
                                  type="button"
                                  disabled={uploadingTestimonialImage}
                                  onClick={() => testimonialFileInputRef.current?.click()}
                                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-xs font-bold text-slate-300 border border-slate-800 transition-colors flex items-center gap-1.5"
                                >
                                  {uploadingTestimonialImage ? <Loader2 className="w-3 animate-spin" /> : <ImagePlus className="w-3 h-3" />} Upload Image
                                </button>
                                {testimonialForm.image && (
                                  <button
                                    type="button"
                                    onClick={handleDeleteTestimonialImage}
                                    className="px-3 py-1.5 bg-red-950/40 hover:bg-red-950/80 text-red-400 rounded-lg text-xs font-bold border border-red-950 transition-colors"
                                  >
                                    Delete
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Traveler Name</label>
                              <input
                                type="text"
                                value={testimonialForm.name}
                                onChange={(e) => setTestimonialForm(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="e.g. Nick"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                                required
                              />
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Country</label>
                              <input
                                type="text"
                                value={testimonialForm.country}
                                onChange={(e) => setTestimonialForm(prev => ({ ...prev, country: e.target.value }))}
                                placeholder="e.g. United Kingdom"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Rating (Stars)</label>
                              <select
                                value={testimonialForm.rating}
                                onChange={(e) => setTestimonialForm(prev => ({ ...prev, rating: Number(e.target.value) }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              >
                                {[5, 4, 3, 2, 1].map((r) => (
                                  <option key={r} value={r}>{r} Stars</option>
                                ))}
                              </select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Date</label>
                              <input
                                type="date"
                                value={testimonialForm.date}
                                onChange={(e) => setTestimonialForm(prev => ({ ...prev, date: e.target.value }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-slate-300 uppercase">Tour Package</label>
                              <select
                                value={testimonialForm.tourPackage}
                                onChange={(e) => setTestimonialForm(prev => ({ ...prev, tourPackage: e.target.value }))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              >
                                <option value="Shore Excursions">Shore Excursions</option>
                                <option value="Day Excursions">Day Excursions</option>
                                <option value="Round Tours">Round Tours</option>
                                <option value="Airport Transfers">Airport Transfers</option>
                              </select>
                            </div>

                            <div className="flex flex-col gap-1.5 justify-end pb-1">
                              <label className="flex items-center gap-2 cursor-pointer bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-805">
                                <input
                                  type="checkbox"
                                  checked={testimonialForm.verified}
                                  onChange={(e) => setTestimonialForm(prev => ({ ...prev, verified: e.target.checked }))}
                                  className="w-4 h-4 text-[#5bc48e] bg-slate-900 border-slate-700 rounded focus:ring-0 cursor-pointer"
                                />
                                <span className="text-xs font-semibold text-slate-300">Verified Traveler</span>
                              </label>
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Review Text</label>
                            <textarea
                              value={testimonialForm.review}
                              onChange={(e) => setTestimonialForm(prev => ({ ...prev, review: e.target.value }))}
                              placeholder="Type review here..."
                              rows={4}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              required
                            />
                          </div>

                          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                            <button
                              type="button"
                              onClick={() => setIsTestimonialFormOpen(false)}
                              className="px-4 py-2 border border-slate-850 hover:bg-slate-850 text-xs font-bold text-slate-300 rounded-xl transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              disabled={saving}
                              className="px-4 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
                            >
                              {saving ? <Loader2 className="w-3 animate-spin" /> : <Save className="w-3 h-3" />} Save Testimonial
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    </div>
                  )}

                  {/* Delete Testimonial Confirmation Dialog */}
                  {testimonialToDelete && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl flex flex-col gap-4 text-center">
                        <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
                        <h4 className="font-bold text-slate-200 text-md">Delete Testimonial?</h4>
                        <p className="text-xs text-slate-400">Are you sure you want to delete the testimonial by "{testimonialToDelete.name}"? This action is permanent.</p>

                        <div className="flex gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setTestimonialToDelete(null)}
                            className="flex-1 py-2 rounded-xl border border-slate-850 hover:bg-slate-850 text-xs font-semibold text-slate-300 transition-colors"
                          >
                            No, Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleDeleteTestimonial}
                            disabled={saving}
                            className="flex-1 py-2 rounded-xl bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-950 text-xs font-bold transition-colors"
                          >
                            {saving ? "Deleting..." : "Yes, Delete"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "gallery" && (
                <motion.div
                  key="gallery"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* General settings & switch */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                          <ImageIcon className="w-5 h-5 text-[#5bc48e]" /> Gallery Page Settings
                        </h3>
                        <p className="text-xs text-slate-400">Configure global titles and default hardcoded gallery fallback.</p>
                      </div>

                      <div className="flex items-center gap-3 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-805">
                        <label className="text-xs font-semibold text-slate-300 cursor-pointer" htmlFor="showDefaultsToggle">
                          Show Default Hardcoded Gallery
                        </label>
                        <input
                          id="showDefaultsToggle"
                          type="checkbox"
                          checked={galleryConfigForm.showDefaults}
                          onChange={(e) => handleSaveGalleryConfig(e.target.checked)}
                          className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-[#1a6b40] focus:ring-emerald-500 focus:ring-offset-slate-950 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Add Image / Upload Grid */}
                  {!galleryConfigForm.showDefaults && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl animate-fadeIn">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                        <div className="flex flex-col gap-1">
                          <h4 className="font-bold text-slate-200 text-md">Firebase Gallery Images</h4>
                          <p className="text-xs text-slate-400">Manage custom images loaded from Firebase collection when default gallery is disabled.</p>
                        </div>
                        
                        <div>
                          <input
                            type="file"
                            accept="image/*"
                            ref={galleryFileInputRef}
                            onChange={handleGalleryImageUpload}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => galleryFileInputRef.current?.click()}
                            disabled={uploadingGalleryImage}
                            className="px-4 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                          >
                            {uploadingGalleryImage ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                              </>
                            ) : (
                              <>
                                <ImagePlus className="w-4 h-4" /> Upload Custom Image
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {galleryImagesList.length === 0 ? (
                        <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl">
                          <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                          <p className="text-slate-400 text-sm font-medium">No custom images found in Firebase collection.</p>
                          <p className="text-xs text-slate-500 mt-1">Upload a custom image above to display in the frontend gallery.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                          {galleryImagesList.map((img) => (
                            <div key={img.id} className="relative aspect-square rounded-xl overflow-hidden border border-slate-800 group shadow-md bg-slate-950">
                              <img
                                src={img.imageUrl}
                                alt="Gallery item"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                  type="button"
                                  onClick={() => setGalleryImageToDelete(img)}
                                  className="p-2.5 rounded-full bg-red-950/80 hover:bg-red-905 border border-red-800 text-red-200 shadow-lg cursor-pointer"
                                  title="Delete Image"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* If default is enabled, show preview / notice */}
                  {galleryConfigForm.showDefaults && (
                    <div className="bg-slate-900/60 border border-slate-800 border-dashed rounded-2xl p-8 text-center max-w-xl mx-auto space-y-4">
                      <Sparkles className="w-10 h-10 text-[#5bc48e] mx-auto" />
                      <h4 className="font-bold text-slate-200 text-md">Default Hardcoded Gallery is Enabled</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        The frontend is currently configured to show the default collection of 52 Sri Lanka travel images. 
                        To load and manage your custom images from Firebase, toggle the checkbox above.
                      </p>
                    </div>
                  )}

                  {/* Delete Gallery Image Confirmation Dialog */}
                  {galleryImageToDelete && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl flex flex-col gap-4 text-center">
                        <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
                        <h4 className="font-bold text-slate-200 text-md">Delete Gallery Image?</h4>
                        <p className="text-xs text-slate-400">Are you sure you want to delete this custom image from your gallery? This action is permanent and cannot be undone.</p>

                        <div className="flex gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setGalleryImageToDelete(null)}
                            className="flex-1 py-2 rounded-xl border border-slate-850 hover:bg-slate-855 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
                          >
                            No, Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleDeleteGalleryImage}
                            disabled={saving}
                            className="flex-1 py-2 rounded-xl bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-950 text-xs font-bold transition-colors cursor-pointer"
                          >
                            {saving ? "Deleting..." : "Yes, Delete"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "packages" && (
                <motion.div
                  key="packages"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Tour Packages Sub-Tabs */}
                  <div className="flex border-b border-slate-850 gap-4 mb-6">
                    <button
                      type="button"
                      onClick={() => { setActivePackagesSubTab("overview"); setIsPackageFormOpen(false); }}
                      className={`pb-3 font-semibold text-sm transition-all relative ${activePackagesSubTab === "overview" ? "text-[#5bc48e]" : "text-slate-400 hover:text-slate-200"
                        }`}
                    >
                      Package Overview Settings
                      {activePackagesSubTab === "overview" && (
                        <motion.div layoutId="packagesActiveLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5bc48e]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePackagesSubTab("details")}
                      className={`pb-3 font-semibold text-sm transition-all relative ${activePackagesSubTab === "details" ? "text-[#5bc48e]" : "text-slate-400 hover:text-slate-200"
                        }`}
                    >
                      Package Details Editor
                      {activePackagesSubTab === "details" && (
                        <motion.div layoutId="packagesActiveLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5bc48e]" />
                      )}
                    </button>
                  </div>

                  {/* SUBTAB: OVERVIEW */}
                  {activePackagesSubTab === "overview" && (
                    <form onSubmit={handleSavePackagesConfig} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                        <div className="flex flex-col gap-1">
                          <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                            <Compass className="w-5 h-5 text-[#5bc48e]" /> Packages Page Global Settings
                          </h3>
                          <p className="text-xs text-slate-400">Configure public titles and hardcoded defaults fallback toggle.</p>
                        </div>

                        <div className="flex items-center gap-3 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800">
                          <label className="text-xs font-semibold text-slate-300 cursor-pointer" htmlFor="pkgShowDefaultsToggle">
                            Show Default Hardcoded Packages
                          </label>
                          <input
                            id="pkgShowDefaultsToggle"
                            type="checkbox"
                            checked={packagesConfigForm.showDefaults}
                            onChange={(e) => setPackagesConfigForm((prev: any) => ({ ...prev, showDefaults: e.target.checked }))}
                            className="w-4.5 h-4.5 text-[#5bc48e] bg-slate-900 border-slate-700 rounded focus:ring-0 cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Start / Category Text</label>
                          <input
                            type="text"
                            value={packagesConfigForm.startText}
                            onChange={(e) => setPackagesConfigForm((prev: any) => ({ ...prev, startText: e.target.value }))}
                            placeholder="Awesome Packages"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Main Heading</label>
                          <input
                            type="text"
                            value={packagesConfigForm.heading}
                            onChange={(e) => setPackagesConfigForm((prev: any) => ({ ...prev, heading: e.target.value }))}
                            placeholder="Awesome Tour Packages & Services"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5 md:col-span-2">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Subtext / Description</label>
                          <textarea
                            value={packagesConfigForm.subTexts}
                            onChange={(e) => setPackagesConfigForm((prev: any) => ({ ...prev, subTexts: e.target.value }))}
                            placeholder="Explore our curated round tours, day trips, and premium transport options..."
                            rows={3}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors resize-none"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-4 border-t border-slate-800">
                        <button
                          type="submit"
                          disabled={saving}
                          className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2 transition-colors"
                        >
                          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Overview Settings
                        </button>
                      </div>
                    </form>
                  )}

                  {/* SUBTAB: DETAILS */}
                  {activePackagesSubTab === "details" && (
                    <div className="space-y-6">
                      {!isPackageFormOpen ? (
                        <>
                          <div className="flex justify-between items-center bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                            <div>
                              <h3 className="text-lg font-bold text-slate-200">Customized Tour Packages & Services</h3>
                              <p className="text-xs text-slate-400 mt-1">Manage individual itineraries, custom transfer services, and pricing.</p>
                            </div>
                            <button
                              type="button"
                              onClick={handleOpenCreatePackage}
                              className="px-4 py-2.5 bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white rounded-xl font-semibold flex items-center gap-2 transition-all hover:scale-[1.02]"
                            >
                              <Plus className="w-4 h-4" /> Add New Package
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {dbPackagesList.map((pkg: any) => (
                              <div key={pkg.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
                                <div>
                                  <div className="relative h-44 bg-slate-950">
                                    {pkg.images && pkg.images[0] ? (
                                      <img src={pkg.images[0]} alt={pkg.title} className="w-full h-full object-cover" />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-slate-600">
                                        <ImageIcon className="w-8 h-8 opacity-25" />
                                      </div>
                                    )}
                                    <div className="absolute top-3 right-3 bg-slate-900/95 border border-slate-700 text-[#5bc48e] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
                                      {pkg.isService ? "Service / Excursion" : "Tour"}
                                    </div>
                                    {pkg.category && !pkg.isService && (
                                      <div className="absolute top-3 left-3 bg-[#1a6b40] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                                        {pkg.category}
                                      </div>
                                    )}
                                  </div>
                                  <div className="p-5 flex-1">
                                    <h4 className="font-bold text-slate-200 line-clamp-1">{pkg.title}</h4>
                                    <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">{pkg.description}</p>
                                    <div className="flex items-center gap-4 mt-4 text-[11px] text-slate-500 font-mono">
                                      <span>⭐ {pkg.rating || 5} ({pkg.reviews || 0} reviews)</span>
                                      {!pkg.isService && pkg.duration && (
                                        <span>📅 {pkg.duration.days}D/{pkg.duration.nights}N</span>
                                      )}
                                      {pkg.price && pkg.price.from > 0 && (
                                        <span className="text-[#5bc48e] font-bold">{pkg.price.currency} {pkg.price.from}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="p-5 pt-0 border-t border-slate-800/60 flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenEditPackage(pkg)}
                                    className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                                  >
                                    <Edit className="w-3.5 h-3.5" /> Edit Package
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPackageToDelete(pkg)}
                                    className="px-3 py-2 rounded-lg bg-red-955/40 border border-red-900/30 hover:bg-red-900/20 text-red-400 text-xs flex items-center justify-center transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}

                            {dbPackagesList.length === 0 && (
                              <div className="col-span-full bg-slate-900/30 border border-dashed border-slate-800 rounded-2xl p-12 text-center text-slate-500">
                                <Compass className="w-10 h-10 mx-auto opacity-20 mb-3" />
                                <p className="text-sm font-semibold">No custom packages created yet.</p>
                                <p className="text-xs text-slate-600 mt-1">Click the Add New Package button to create your first customizable tour.</p>
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        /* ADD/EDIT FORM EDITOR */
                        <form onSubmit={handleSavePackageItem} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
                          <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                            <div>
                              <h3 className="text-lg font-bold text-slate-200">
                                {editingPackageId ? "Modify Package Settings" : "Create New Tour / Service Package"}
                              </h3>
                              <p className="text-xs text-slate-400 mt-0.5">Customize general details, media, and localized translation fields.</p>
                            </div>

                            {/* Package Type Dropdown */}
                            <div className="flex items-center gap-3">
                              <label className="text-xs font-semibold text-slate-400">Package Type:</label>
                              <select
                                value={
                                  packageForm.isService
                                    ? (packageForm.slug === "airport-transfers" ? "airport" : packageForm.slug === "day-excursions" ? "day" : packageForm.slug === "shore-excursions" ? "shore" : "airport")
                                    : "others"
                                }
                                onChange={(e) => {
                                  const val = e.target.value;
                                  if (val === "airport") {
                                    setPackageForm((prev: any) => ({
                                      ...prev,
                                      isService: true,
                                      slug: "airport-transfers",
                                      title: prev.title || "Private Airport Transfers",
                                      greenCardText: prev.greenCardText || "24/7 Service",
                                      button1Text: prev.button1Text || "Read More",
                                      button2Text: prev.button2Text || "Book Now"
                                    }));
                                  } else if (val === "day") {
                                    setPackageForm((prev: any) => ({
                                      ...prev,
                                      isService: true,
                                      slug: "day-excursions",
                                      title: prev.title || "Day Excursions",
                                      greenCardText: prev.greenCardText || "Day Trip",
                                      button1Text: prev.button1Text || "Read More",
                                      button2Text: prev.button2Text || "Book Now"
                                    }));
                                  } else if (val === "shore") {
                                    setPackageForm((prev: any) => ({
                                      ...prev,
                                      isService: true,
                                      slug: "shore-excursions",
                                      title: prev.title || "Shore Excursions",
                                      greenCardText: prev.greenCardText || "Shore Tour",
                                      button1Text: prev.button1Text || "Read More",
                                      button2Text: prev.button2Text || "Book Now"
                                    }));
                                  } else {
                                    setPackageForm((prev: any) => ({
                                      ...prev,
                                      isService: false,
                                      slug: prev.slug === "airport-transfers" || prev.slug === "day-excursions" || prev.slug === "shore-excursions" ? "" : prev.slug,
                                      greenCardText: prev.greenCardText || "5 Days / 4 Nights"
                                    }));
                                  }
                                }}
                                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-slate-200 focus:border-[#5bc48e]"
                              >
                                <option value="airport">Private Airport Transfers</option>
                                <option value="day">Day Excursions</option>
                                <option value="shore">Shore Excursions</option>
                                <option value="others">Others (Round Tour / Custom)</option>
                              </select>
                            </div>
                          </div>

                          {/* Language tabs */}
                          <div className="flex border-b border-slate-800 gap-3 pb-3">
                            {[
                              { id: "EN", label: "English (Base)" },
                              { id: "DE", label: "Deutsch" },
                              { id: "FR", label: "Français" },
                              { id: "IT", label: "Italiano" }
                            ].map(tab => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActivePkgLangTab(tab.id as any)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activePkgLangTab === tab.id
                                    ? "bg-[#1a6b40] text-white shadow-md"
                                    : "bg-slate-950 text-slate-400 border border-slate-850 hover:bg-slate-900"
                                  }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          {/* MAIN FIELDS */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {activePkgLangTab === "EN" ? (
                              <>
                                {/* ENGLISH CONFIG */}
                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Package Name (EN)</label>
                                  <input
                                    type="text"
                                    required
                                    value={packageForm.title}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, title: e.target.value }))}
                                    placeholder="e.g. Cultural Triangle Tour"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Slug / Routing Key</label>
                                  <input
                                    type="text"
                                    value={packageForm.slug}
                                    disabled={packageForm.isService}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, slug: e.target.value }))}
                                    placeholder="e.g. cultural-triangle-tour (Auto-generated if empty)"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e] disabled:opacity-50 disabled:cursor-not-allowed"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5 md:col-span-2">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Description (EN)</label>
                                  <textarea
                                    value={packageForm.description}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, description: e.target.value }))}
                                    placeholder="Short summary of the tour or transfer service..."
                                    rows={3}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e] resize-none"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Rating</label>
                                  <input
                                    type="number"
                                    step="0.1"
                                    value={packageForm.rating}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, rating: Number(e.target.value) }))}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Review Count</label>
                                  <input
                                    type="number"
                                    value={packageForm.reviews}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, reviews: Number(e.target.value) }))}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Image Green Card Badge Text</label>
                                  <input
                                    type="text"
                                    value={packageForm.greenCardText}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, greenCardText: e.target.value }))}
                                    placeholder="e.g. 24/7 Service or 5 Days / 4 Nights"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Destinations Covered (comma separated)</label>
                                  <input
                                    type="text"
                                    value={Array.isArray(packageForm.destinations) ? packageForm.destinations.join(", ") : packageForm.destinations || ""}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, destinations: e.target.value }))}
                                    placeholder="e.g. CMB Airport, Colombo, Kandy, Galle"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Button 1 Text / Read More Override</label>
                                  <input
                                    type="text"
                                    value={packageForm.button1Text}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, button1Text: e.target.value }))}
                                    placeholder="Read More (Default)"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label className="text-xs font-semibold text-slate-300 uppercase">Button 2 Text / Book Now Override</label>
                                  <input
                                    type="text"
                                    value={packageForm.button2Text}
                                    onChange={(e) => setPackageForm((prev: any) => ({ ...prev, button2Text: e.target.value }))}
                                    placeholder="Book Now (Default)"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                {!packageForm.isService && (
                                  <>
                                    <div className="flex flex-col gap-1.5">
                                      <label className="text-xs font-semibold text-slate-300 uppercase">Category</label>
                                      <select
                                        value={packageForm.category}
                                        onChange={(e) => setPackageForm((prev: any) => ({ ...prev, category: e.target.value }))}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                      >
                                        <option value="cultural">Cultural Triangle</option>
                                        <option value="wild-life">Wild Life</option>
                                        <option value="adventure">Adventure</option>
                                        <option value="nature">Nature / Beach</option>
                                        <option value="hill-country">Hill Country</option>
                                      </select>
                                    </div>

                                    <div className="flex gap-4">
                                      <div className="flex-1 flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold text-slate-300 uppercase">Days</label>
                                        <input
                                          type="number"
                                          value={packageForm.duration?.days}
                                          onChange={(e) => setPackageForm((prev: any) => ({
                                            ...prev,
                                            duration: { ...prev.duration, days: Number(e.target.value) }
                                          }))}
                                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                        />
                                      </div>
                                      <div className="flex-1 flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold text-slate-300 uppercase">Nights</label>
                                        <input
                                          type="number"
                                          value={packageForm.duration?.nights}
                                          onChange={(e) => setPackageForm((prev: any) => ({
                                            ...prev,
                                            duration: { ...prev.duration, nights: Number(e.target.value) }
                                          }))}
                                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                        />
                                      </div>
                                    </div>

                                    <div className="flex gap-4">
                                      <div className="flex-1 flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold text-slate-300 uppercase">Starting Price From</label>
                                        <input
                                          type="number"
                                          value={packageForm.price?.from}
                                          onChange={(e) => setPackageForm((prev: any) => ({
                                            ...prev,
                                            price: { ...prev.price, from: Number(e.target.value) }
                                          }))}
                                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                        />
                                      </div>
                                      <div className="flex-1 flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold text-slate-300 uppercase">Currency</label>
                                        <input
                                          type="text"
                                          value={packageForm.price?.currency}
                                          onChange={(e) => setPackageForm((prev: any) => ({
                                            ...prev,
                                            price: { ...prev.price, currency: e.target.value }
                                          }))}
                                          className="w-full bg-slate-955 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                        />
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800 md:col-span-2">
                                      <input
                                        id="pkgFeaturedToggle"
                                        type="checkbox"
                                        checked={packageForm.featured}
                                        onChange={(e) => setPackageForm((prev: any) => ({ ...prev, featured: e.target.checked }))}
                                        className="w-4.5 h-4.5 text-[#5bc48e] bg-slate-900 border-slate-700 rounded focus:ring-0 cursor-pointer"
                                      />
                                      <label className="text-xs font-semibold text-slate-300 cursor-pointer" htmlFor="pkgFeaturedToggle">
                                        Feature on Homepage Carousel / Special Selection
                                      </label>
                                    </div>
                                  </>
                                )}
                              </>
                            ) : (
                              <>
                                {/* DE/FR/IT TRANSLATIONS */}
                                <div className="flex flex-col gap-1.5 md:col-span-2">
                                  <label className="text-xs font-semibold text-[#5bc48e] uppercase">Package Name ({activePkgLangTab})</label>
                                  <input
                                    type="text"
                                    value={packageForm.localized?.[activePkgLangTab]?.title || ""}
                                    onChange={(e) => {
                                      const text = e.target.value;
                                      setPackageForm((prev: any) => ({
                                        ...prev,
                                        localized: {
                                          ...prev.localized,
                                          [activePkgLangTab]: {
                                            ...(prev.localized[activePkgLangTab] || {}),
                                            title: text
                                          }
                                        }
                                      }));
                                    }}
                                    placeholder={`Name translation in ${activePkgLangTab}`}
                                    className="w-full bg-slate-955 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e]"
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5 md:col-span-2">
                                  <label className="text-xs font-semibold text-[#5bc48e] uppercase">Description ({activePkgLangTab})</label>
                                  <textarea
                                    value={packageForm.localized?.[activePkgLangTab]?.description || ""}
                                    onChange={(e) => {
                                      const text = e.target.value;
                                      setPackageForm((prev: any) => ({
                                        ...prev,
                                        localized: {
                                          ...prev.localized,
                                          [activePkgLangTab]: {
                                            ...(prev.localized[activePkgLangTab] || {}),
                                            description: text
                                          }
                                        }
                                      }));
                                    }}
                                    placeholder={`Description translation in ${activePkgLangTab}...`}
                                    rows={3}
                                    className="w-full bg-slate-955 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:border-[#5bc48e] resize-none"
                                  />
                                </div>
                              </>
                            )}
                          </div>

                          {/* DYNAMIC LIST EDITORS (HIGHLIGHTS, INCLUDED, EXCLUDED, NOTES) */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
                            {/* HIGHLIGHTS SECTION */}
                            <div className="bg-slate-950/20 border border-slate-800/80 p-5 rounded-2xl space-y-4">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">
                                Highlights Points ({activePkgLangTab})
                              </span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={newPkgHighlight}
                                  onChange={(e) => setNewPkgHighlight(e.target.value)}
                                  placeholder="e.g. Sigiriya Rock Fortress climb"
                                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!newPkgHighlight.trim()) return;
                                    if (activePkgLangTab === "EN") {
                                      setPackageForm((prev: any) => ({
                                        ...prev,
                                        highlights: [...prev.highlights, newPkgHighlight.trim()]
                                      }));
                                    } else {
                                      setPackageForm((prev: any) => {
                                        const curList = prev.localized[activePkgLangTab]?.highlights || [];
                                        return {
                                          ...prev,
                                          localized: {
                                            ...prev.localized,
                                            [activePkgLangTab]: {
                                              ...(prev.localized[activePkgLangTab] || {}),
                                              highlights: [...curList, newPkgHighlight.trim()]
                                            }
                                          }
                                        };
                                      });
                                    }
                                    setNewPkgHighlight("");
                                  }}
                                  className="px-3 py-2 bg-slate-850 hover:bg-slate-750 text-slate-200 text-xs rounded-xl font-semibold transition-colors"
                                >
                                  Add
                                </button>
                              </div>
                              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                                {(activePkgLangTab === "EN" ? packageForm.highlights : (packageForm.localized[activePkgLangTab]?.highlights || [])).map((item: string, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center bg-slate-950/60 border border-slate-800/40 px-3 py-1.5 rounded-lg text-xs">
                                    <span className="text-slate-300 line-clamp-1">{item}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (activePkgLangTab === "EN") {
                                          setPackageForm((prev: any) => ({
                                            ...prev,
                                            highlights: prev.highlights.filter((_: any, i: number) => i !== idx)
                                          }));
                                        } else {
                                          setPackageForm((prev: any) => {
                                            const curList = prev.localized[activePkgLangTab]?.highlights || [];
                                            return {
                                              ...prev,
                                              localized: {
                                                ...prev.localized,
                                                [activePkgLangTab]: {
                                                  ...(prev.localized[activePkgLangTab] || {}),
                                                  highlights: curList.filter((_: any, i: number) => i !== idx)
                                                }
                                              }
                                            };
                                          });
                                        }
                                      }}
                                      className="text-red-400 hover:text-red-300 text-[10px]"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ))}
                                {(activePkgLangTab === "EN" ? packageForm.highlights : (packageForm.localized[activePkgLangTab]?.highlights || [])).length === 0 && (
                                  <span className="text-[11px] text-slate-605 italic">No highlights added yet.</span>
                                )}
                              </div>
                            </div>

                            {/* INCLUDED SECTION */}
                            <div className="bg-slate-950/20 border border-slate-800/80 p-5 rounded-2xl space-y-4">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">
                                Inclusions ({activePkgLangTab})
                              </span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={newPkgIncluded}
                                  onChange={(e) => setNewPkgIncluded(e.target.value)}
                                  placeholder="e.g. Free Airport Pickup & Transfer"
                                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!newPkgIncluded.trim()) return;
                                    if (activePkgLangTab === "EN") {
                                      setPackageForm((prev: any) => ({
                                        ...prev,
                                        included: [...prev.included, newPkgIncluded.trim()]
                                      }));
                                    } else {
                                      setPackageForm((prev: any) => {
                                        const curList = prev.localized[activePkgLangTab]?.included || [];
                                        return {
                                          ...prev,
                                          localized: {
                                            ...prev.localized,
                                            [activePkgLangTab]: {
                                              ...(prev.localized[activePkgLangTab] || {}),
                                              included: [...curList, newPkgIncluded.trim()]
                                            }
                                          }
                                        };
                                      });
                                    }
                                    setNewPkgIncluded("");
                                  }}
                                  className="px-3 py-2 bg-slate-850 hover:bg-slate-750 text-slate-200 text-xs rounded-xl font-semibold transition-colors"
                                >
                                  Add
                                </button>
                              </div>
                              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                                {(activePkgLangTab === "EN" ? packageForm.included : (packageForm.localized[activePkgLangTab]?.included || [])).map((item: string, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center bg-slate-950/60 border border-slate-800/40 px-3 py-1.5 rounded-lg text-xs">
                                    <span className="text-slate-300 line-clamp-1">{item}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (activePkgLangTab === "EN") {
                                          setPackageForm((prev: any) => ({
                                            ...prev,
                                            included: prev.included.filter((_: any, i: number) => i !== idx)
                                          }));
                                        } else {
                                          setPackageForm((prev: any) => {
                                            const curList = prev.localized[activePkgLangTab]?.included || [];
                                            return {
                                              ...prev,
                                              localized: {
                                                ...prev.localized,
                                                [activePkgLangTab]: {
                                                  ...(prev.localized[activePkgLangTab] || {}),
                                                  included: curList.filter((_: any, i: number) => i !== idx)
                                                }
                                              }
                                            };
                                          });
                                        }
                                      }}
                                      className="text-red-400 hover:text-red-300 text-[10px]"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ))}
                                {(activePkgLangTab === "EN" ? packageForm.included : (packageForm.localized[activePkgLangTab]?.included || [])).length === 0 && (
                                  <span className="text-[11px] text-slate-605 italic">No inclusions added yet.</span>
                                )}
                              </div>
                            </div>

                            {/* EXCLUDED SECTION */}
                            <div className="bg-slate-955 border border-slate-800/80 p-5 rounded-2xl space-y-4">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">
                                Exclusions ({activePkgLangTab})
                              </span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={newPkgExcluded}
                                  onChange={(e) => setNewPkgExcluded(e.target.value)}
                                  placeholder="e.g. Flight tickets & VISA fees"
                                  className="flex-1 bg-slate-950 border border-slate-805 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!newPkgExcluded.trim()) return;
                                    if (activePkgLangTab === "EN") {
                                      setPackageForm((prev: any) => ({
                                        ...prev,
                                        excluded: [...prev.excluded, newPkgExcluded.trim()]
                                      }));
                                    } else {
                                      setPackageForm((prev: any) => {
                                        const curList = prev.localized[activePkgLangTab]?.excluded || [];
                                        return {
                                          ...prev,
                                          localized: {
                                            ...prev.localized,
                                            [activePkgLangTab]: {
                                              ...(prev.localized[activePkgLangTab] || {}),
                                              excluded: [...curList, newPkgExcluded.trim()]
                                            }
                                          }
                                        };
                                      });
                                    }
                                    setNewPkgExcluded("");
                                  }}
                                  className="px-3 py-2 bg-slate-850 hover:bg-slate-750 text-slate-200 text-xs rounded-xl font-semibold transition-colors"
                                >
                                  Add
                                </button>
                              </div>
                              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                                {(activePkgLangTab === "EN" ? packageForm.excluded : (packageForm.localized[activePkgLangTab]?.excluded || [])).map((item: string, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center bg-slate-950/60 border border-slate-800/40 px-3 py-1.5 rounded-lg text-xs">
                                    <span className="text-slate-300 line-clamp-1">{item}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (activePkgLangTab === "EN") {
                                          setPackageForm((prev: any) => ({
                                            ...prev,
                                            excluded: prev.excluded.filter((_: any, i: number) => i !== idx)
                                          }));
                                        } else {
                                          setPackageForm((prev: any) => {
                                            const curList = prev.localized[activePkgLangTab]?.excluded || [];
                                            return {
                                              ...prev,
                                              localized: {
                                                ...prev.localized,
                                                [activePkgLangTab]: {
                                                  ...(prev.localized[activePkgLangTab] || {}),
                                                  excluded: curList.filter((_: any, i: number) => i !== idx)
                                                }
                                              }
                                            };
                                          });
                                        }
                                      }}
                                      className="text-red-400 hover:text-red-300 text-[10px]"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ))}
                                {(activePkgLangTab === "EN" ? packageForm.excluded : (packageForm.localized[activePkgLangTab]?.excluded || [])).length === 0 && (
                                  <span className="text-[11px] text-slate-605 italic">No exclusions added yet.</span>
                                )}
                              </div>
                            </div>

                            {/* NOTES SECTION */}
                            <div className="bg-slate-955 border border-slate-800/80 p-5 rounded-2xl space-y-4">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">
                                Notes / Requirements ({activePkgLangTab})
                              </span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={newPkgNote}
                                  onChange={(e) => setNewPkgNote(e.target.value)}
                                  placeholder="e.g. Customized options available"
                                  className="flex-1 bg-slate-950 border border-slate-805 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!newPkgNote.trim()) return;
                                    if (activePkgLangTab === "EN") {
                                      setPackageForm((prev: any) => ({
                                        ...prev,
                                        notes: [...prev.notes, newPkgNote.trim()]
                                      }));
                                    } else {
                                      setPackageForm((prev: any) => {
                                        const curList = prev.localized[activePkgLangTab]?.notes || [];
                                        return {
                                          ...prev,
                                          localized: {
                                            ...prev.localized,
                                            [activePkgLangTab]: {
                                              ...(prev.localized[activePkgLangTab] || {}),
                                              notes: [...curList, newPkgNote.trim()]
                                            }
                                          }
                                        };
                                      });
                                    }
                                    setNewPkgNote("");
                                  }}
                                  className="px-3 py-2 bg-slate-850 hover:bg-slate-750 text-slate-200 text-xs rounded-xl font-semibold transition-colors"
                                >
                                  Add
                                </button>
                              </div>
                              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                                {(activePkgLangTab === "EN" ? packageForm.notes : (packageForm.localized[activePkgLangTab]?.notes || [])).map((item: string, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center bg-slate-955 border border-slate-800/40 px-3 py-1.5 rounded-lg text-xs">
                                    <span className="text-slate-300 line-clamp-1">{item}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (activePkgLangTab === "EN") {
                                          setPackageForm((prev: any) => ({
                                            ...prev,
                                            notes: prev.notes.filter((_: any, i: number) => i !== idx)
                                          }));
                                        } else {
                                          setPackageForm((prev: any) => {
                                            const curList = prev.localized[activePkgLangTab]?.notes || [];
                                            return {
                                              ...prev,
                                              localized: {
                                                ...prev.localized,
                                                [activePkgLangTab]: {
                                                  ...(prev.localized[activePkgLangTab] || {}),
                                                  notes: curList.filter((_: any, i: number) => i !== idx)
                                                }
                                              }
                                            };
                                          });
                                        }
                                      }}
                                      className="text-red-400 hover:text-red-300 text-[10px]"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ))}
                                {(activePkgLangTab === "EN" ? packageForm.notes : (packageForm.localized[activePkgLangTab]?.notes || [])).length === 0 && (
                                  <span className="text-[11px] text-slate-605 italic">No notes added yet.</span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* ITINERARY DAYS EDITOR (ROUND TOUR ONLY) */}
                          {!packageForm.isService && (
                            <div className="bg-slate-950/20 border border-slate-800/80 p-5 rounded-2xl space-y-4 pt-4 mt-4">
                              <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">
                                Itinerary Day-by-Day Editor ({activePkgLangTab})
                              </span>

                              {/* Form to add a new day (only active for EN) */}
                              {activePkgLangTab === "EN" ? (
                                <div className="border border-slate-800/60 bg-slate-950/40 rounded-xl p-4 space-y-3.5">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                      type="text"
                                      value={newItineraryDay.title}
                                      onChange={(e) => setNewItineraryDay(prev => ({ ...prev, title: e.target.value }))}
                                      placeholder="Day Title, e.g. Sigiriya Rock Climb"
                                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                    />
                                    <input
                                      type="text"
                                      value={newItineraryDay.places}
                                      onChange={(e) => setNewItineraryDay(prev => ({ ...prev, places: e.target.value }))}
                                      placeholder="Places Covered (comma separated)"
                                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                    />
                                    <input
                                      type="text"
                                      value={newItineraryDay.accommodation}
                                      onChange={(e) => setNewItineraryDay(prev => ({ ...prev, accommodation: e.target.value }))}
                                      placeholder="Accommodation, e.g. Sigiriya Hotel or similar"
                                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                    />
                                    <input
                                      type="text"
                                      value={newItineraryDay.meals}
                                      onChange={(e) => setNewItineraryDay(prev => ({ ...prev, meals: e.target.value }))}
                                      placeholder="Meals, e.g. Breakfast (BB basis)"
                                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e]"
                                    />
                                    <input
                                      type="text"
                                      value={newItineraryDay.driveTime}
                                      onChange={(e) => setNewItineraryDay(prev => ({ ...prev, driveTime: e.target.value }))}
                                      placeholder="Drive Time, e.g. 2 hours"
                                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] md:col-span-2"
                                    />
                                    <textarea
                                      value={newItineraryDay.description}
                                      onChange={(e) => setNewItineraryDay(prev => ({ ...prev, description: e.target.value }))}
                                      placeholder="Day Itinerary Details / Activities..."
                                      rows={2}
                                      className="bg-slate-950 border border-slate-805 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] md:col-span-2 resize-none"
                                    />
                                  </div>
                                  <div className="flex justify-end">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (!newItineraryDay.title.trim()) {
                                          triggerToast("Day title is required!", "error");
                                          return;
                                        }
                                        const nextDay = packageForm.itinerary.length + 1;
                                        const cleanDay = {
                                          day: nextDay,
                                          title: newItineraryDay.title.trim(),
                                          description: newItineraryDay.description.trim(),
                                          places: newItineraryDay.places ? newItineraryDay.places.split(",").map(s => s.trim()).filter(Boolean) : [],
                                          accommodation: newItineraryDay.accommodation.trim(),
                                          meals: newItineraryDay.meals.trim(),
                                          driveTime: newItineraryDay.driveTime.trim(),
                                          images: []
                                        };
                                        setPackageForm((prev: any) => ({
                                          ...prev,
                                          itinerary: [...prev.itinerary, cleanDay]
                                        }));
                                        setNewItineraryDay({
                                          title: "",
                                          description: "",
                                          places: "",
                                          accommodation: "",
                                          meals: "Breakfast (BB basis)",
                                          driveTime: ""
                                        });
                                      }}
                                      className="px-4 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/80 text-white text-xs font-semibold rounded-lg"
                                    >
                                      Add Day to Itinerary
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-[11px] text-slate-500 italic bg-slate-950/20 border border-slate-800/40 p-3.5 rounded-xl">
                                  Itinerary days structure must be defined in English (Base). Switch to EN to add, remove, or structure days. In DE/FR/IT tabs, you can translate the details of each day below.
                                </p>
                              )}

                              {/* Days list with Translation/Editing inline */}
                              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                                {packageForm.itinerary.map((item: any, idx: number) => {
                                  const dayNum = idx + 1;
                                  return (
                                    <div key={idx} className="border border-slate-800/80 bg-slate-950/60 p-4 rounded-xl space-y-3">
                                      <div className="flex justify-between items-center border-b border-slate-800/60 pb-2">
                                        <span className="text-xs font-bold text-slate-400">Day {dayNum}</span>
                                        {activePkgLangTab === "EN" && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setPackageForm((prev: any) => {
                                                const filtered = prev.itinerary.filter((_: any, i: number) => i !== idx);
                                                const reindexed = filtered.map((d: any, i: number) => ({ ...d, day: i + 1 }));
                                                return {
                                                  ...prev,
                                                  itinerary: reindexed
                                                };
                                              });
                                            }}
                                            className="text-red-400 hover:text-red-300 text-xs"
                                          >
                                            Remove Day
                                          </button>
                                        )}
                                      </div>

                                      {activePkgLangTab === "EN" ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                          <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-semibold text-slate-500">Day Title</span>
                                            <input
                                              type="text"
                                              value={item.title || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const copy = [...prev.itinerary];
                                                  copy[idx] = { ...copy[idx], title: text };
                                                  return { ...prev, itinerary: copy };
                                                });
                                              }}
                                              className="bg-slate-955 border border-slate-800 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-semibold text-slate-500">Places Covered</span>
                                            <input
                                              type="text"
                                              value={Array.isArray(item.places) ? item.places.join(", ") : item.places || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const copy = [...prev.itinerary];
                                                  copy[idx] = { ...copy[idx], places: text.split(",").map((s: string) => s.trim()) };
                                                  return { ...prev, itinerary: copy };
                                                });
                                              }}
                                              className="bg-slate-955 border border-slate-800 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-semibold text-slate-500">Accommodation</span>
                                            <input
                                              type="text"
                                              value={item.accommodation || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const copy = [...prev.itinerary];
                                                  copy[idx] = { ...copy[idx], accommodation: text };
                                                  return { ...prev, itinerary: copy };
                                                });
                                              }}
                                              className="bg-slate-955 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-semibold text-slate-500">Meals</span>
                                            <input
                                              type="text"
                                              value={item.meals || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const copy = [...prev.itinerary];
                                                  copy[idx] = { ...copy[idx], meals: text };
                                                  return { ...prev, itinerary: copy };
                                                });
                                              }}
                                              className="bg-slate-955 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1 md:col-span-2">
                                            <span className="text-[10px] uppercase font-semibold text-slate-500">Drive Time</span>
                                            <input
                                              type="text"
                                              value={item.driveTime || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const copy = [...prev.itinerary];
                                                  copy[idx] = { ...copy[idx], driveTime: text };
                                                  return { ...prev, itinerary: copy };
                                                });
                                              }}
                                              className="bg-slate-955 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1 md:col-span-2">
                                            <span className="text-[10px] uppercase font-semibold text-slate-500">Drive Details Description</span>
                                            <textarea
                                              value={item.description || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const copy = [...prev.itinerary];
                                                  copy[idx] = { ...copy[idx], description: text };
                                                  return { ...prev, itinerary: copy };
                                                });
                                              }}
                                              rows={2}
                                              className="bg-slate-955 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e] resize-none"
                                            />
                                          </div>
                                        </div>
                                      ) : (
                                        /* TRANSLATIONS EDITING FOR EACH DAY IN SELECTED LANGUAGE */
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                          <div className="flex flex-col gap-1 md:col-span-2">
                                            <span className="text-[10px] uppercase font-semibold text-[#5bc48e]">Day Title ({activePkgLangTab})</span>
                                            <input
                                              type="text"
                                              value={packageForm.localized?.[activePkgLangTab]?.itinerary?.[idx]?.title || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const localizedCopy = { ...prev.localized };
                                                  const langData = localizedCopy[activePkgLangTab] || {};
                                                  const itineraryCopy = [...(langData.itinerary || [])];

                                                  while (itineraryCopy.length <= idx) {
                                                    itineraryCopy.push({ day: itineraryCopy.length + 1 });
                                                  }

                                                  itineraryCopy[idx] = { ...itineraryCopy[idx], title: text };
                                                  localizedCopy[activePkgLangTab] = { ...langData, itinerary: itineraryCopy };
                                                  return { ...prev, localized: localizedCopy };
                                                });
                                              }}
                                              placeholder="Translated day title"
                                              className="bg-slate-950 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-semibold text-[#5bc48e]">Accommodation ({activePkgLangTab})</span>
                                            <input
                                              type="text"
                                              value={packageForm.localized?.[activePkgLangTab]?.itinerary?.[idx]?.accommodation || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const localizedCopy = { ...prev.localized };
                                                  const langData = localizedCopy[activePkgLangTab] || {};
                                                  const itineraryCopy = [...(langData.itinerary || [])];
                                                  while (itineraryCopy.length <= idx) {
                                                    itineraryCopy.push({ day: itineraryCopy.length + 1 });
                                                  }
                                                  itineraryCopy[idx] = { ...itineraryCopy[idx], accommodation: text };
                                                  localizedCopy[activePkgLangTab] = { ...langData, itinerary: itineraryCopy };
                                                  return { ...prev, localized: localizedCopy };
                                                });
                                              }}
                                              placeholder="Translated accommodation"
                                              className="bg-slate-950 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase font-semibold text-[#5bc48e]">Meals ({activePkgLangTab})</span>
                                            <input
                                              type="text"
                                              value={packageForm.localized?.[activePkgLangTab]?.itinerary?.[idx]?.meals || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const localizedCopy = { ...prev.localized };
                                                  const langData = localizedCopy[activePkgLangTab] || {};
                                                  const itineraryCopy = [...(langData.itinerary || [])];
                                                  while (itineraryCopy.length <= idx) {
                                                    itineraryCopy.push({ day: itineraryCopy.length + 1 });
                                                  }
                                                  itineraryCopy[idx] = { ...itineraryCopy[idx], meals: text };
                                                  localizedCopy[activePkgLangTab] = { ...langData, itinerary: itineraryCopy };
                                                  return { ...prev, localized: localizedCopy };
                                                });
                                              }}
                                              placeholder="Translated meals"
                                              className="bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e]"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-1 md:col-span-2">
                                            <span className="text-[10px] uppercase font-semibold text-[#5bc48e]">Day Details ({activePkgLangTab})</span>
                                            <textarea
                                              value={packageForm.localized?.[activePkgLangTab]?.itinerary?.[idx]?.description || ""}
                                              onChange={(e) => {
                                                const text = e.target.value;
                                                setPackageForm((prev: any) => {
                                                  const localizedCopy = { ...prev.localized };
                                                  const langData = localizedCopy[activePkgLangTab] || {};
                                                  const itineraryCopy = [...(langData.itinerary || [])];
                                                  while (itineraryCopy.length <= idx) {
                                                    itineraryCopy.push({ day: itineraryCopy.length + 1 });
                                                  }
                                                  itineraryCopy[idx] = { ...itineraryCopy[idx], description: text };
                                                  localizedCopy[activePkgLangTab] = { ...langData, itinerary: itineraryCopy };
                                                  return { ...prev, localized: localizedCopy };
                                                });
                                              }}
                                              placeholder="Translated day details description..."
                                              rows={2}
                                              className="bg-slate-950 border border-slate-805 rounded px-2.5 py-1.5 text-slate-300 focus:border-[#5bc48e] resize-none"
                                            />
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                                {packageForm.itinerary.length === 0 && (
                                  <span className="text-[11px] text-slate-600 italic">No itinerary days defined yet.</span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* IMAGES MANAGER CONTAINER */}
                          <div className="bg-slate-955 border border-slate-805 p-5 rounded-2xl space-y-4 pt-4 mt-4">
                            <div className="flex justify-between items-center border-b border-slate-800/60 pb-2">
                              <div>
                                <span className="text-xs font-semibold text-[#5bc48e] uppercase tracking-wider block">
                                  Package Gallery Images
                                </span>
                                <p className="text-[10px] text-slate-500 mt-0.5">Upload up to 4 high-quality landscape photos.</p>
                              </div>

                              <button
                                type="button"
                                disabled={uploadingPackageImage || packageForm.images.length >= 4}
                                onClick={() => packageFileInputRef.current?.click()}
                                className="px-3 py-1.5 bg-[#1a6b40] hover:bg-[#1a6b40]/80 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
                              >
                                {uploadingPackageImage ? <Loader2 className="w-3 h-3 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                                <span>Upload Image</span>
                              </button>

                              <input
                                type="file"
                                accept="image/*"
                                ref={packageFileInputRef}
                                onChange={handlePackageImageUpload}
                                className="hidden"
                              />
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                              {packageForm.images.map((url: string, idx: number) => (
                                <div key={idx} className="relative group aspect-[4/3] bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
                                  <img src={url} alt={`Package photo ${idx + 1}`} className="w-full h-full object-cover" />
                                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handlePackageImageDelete(idx)}
                                      className="p-2 bg-red-955 text-red-400 hover:bg-red-900 border border-red-800/30 rounded-lg"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              ))}

                              {packageForm.images.length === 0 && (
                                <div className="col-span-full border border-dashed border-slate-800 rounded-xl py-8 text-center text-slate-650 text-xs">
                                  No gallery images uploaded. Please upload at least one image.
                                </div>
                              )}
                            </div>
                          </div>

                          {/* SUBMIT FORM BUTTONS */}
                          <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => setIsPackageFormOpen(false)}
                              className="px-5 py-2.5 rounded-xl border border-slate-850 hover:bg-slate-855 text-slate-400 font-semibold"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              disabled={saving}
                              className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2"
                            >
                              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Package Details
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {/* PACKAGE DELETE CONFIRMATION MODAL */}
                  {packageToDelete && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setPackageToDelete(null)} />
                      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl z-10 text-center space-y-4">
                        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                        <h3 className="text-lg font-bold text-slate-200">Delete Package</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Are you sure you want to delete <span className="font-semibold text-slate-300">"{packageToDelete.title}"</span>? This action is permanent and cannot be undone.
                        </p>
                        <div className="flex gap-3 pt-2">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => setPackageToDelete(null)}
                            className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold rounded-xl text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={confirmDeletePackage}
                            className="flex-1 py-2.5 bg-red-650 hover:bg-red-600 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5"
                          >
                            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />} Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "settings" && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl text-center py-12"
                >
                  <Settings className="w-12 h-12 text-[#5bc48e] mx-auto mb-4 opacity-75" />
                  <h3 className="text-lg font-bold text-slate-200 mb-2">Global System Config</h3>
                  <p className="text-sm text-slate-400 max-w-sm mx-auto">This panel manages core application settings, security policies, and localization dictionaries.</p>
                </motion.div>
              )}

              {activeTab === "outbound" && (
                <motion.div
                  key="outbound"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Top Bar for Enable/Disable Toggle */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-xl">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg font-bold text-slate-200">Outbound Tourism Section</h3>
                      <p className="text-xs text-slate-400">Enable or disable the Maldives banner/section on the main website.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={outboundForm.enabled}
                        onChange={async (e) => {
                          const val = e.target.checked;
                          setOutboundForm(prev => ({ ...prev, enabled: val }));
                          await setDoc(doc(db, "outbound", "config"), { enabled: val }, { merge: true });
                          triggerToast(val ? "Outbound section enabled on website" : "Outbound section disabled on website", "success");
                        }}
                      />
                      <div className="w-14 h-7 bg-slate-850 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-350 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#1a6b40] peer-checked:after:bg-white peer-checked:after:border-white"></div>
                    </label>
                  </div>

                  {/* Images Upload Form & Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Background Image Upload Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
                      <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Background Backdrop</span>
                      <div className="relative aspect-video rounded-xl bg-slate-950 overflow-hidden border border-slate-805 flex items-center justify-center group">
                        {outboundForm.bgImage ? (
                          <>
                            <img src={outboundForm.bgImage} className="w-full h-full object-cover" alt="Background" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button type="button" onClick={() => handleDeleteOutboundImage("bgImage")} className="p-2 bg-red-950/80 hover:bg-red-900 text-red-200 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </>
                        ) : (
                          <span className="text-xs text-slate-600 italic text-center px-4">Using Default Backdrop<br />(Tropical Overwater Bungalows)</span>
                        )}
                      </div>
                      <input type="file" ref={outboundBgFileInputRef} onChange={(e) => handleOutboundImageUpload(e, "bgImage")} className="hidden" accept="image/*" />
                      <button
                        type="button"
                        disabled={uploadingOutboundImage !== null}
                        onClick={() => outboundBgFileInputRef.current?.click()}
                        className="w-full py-2.5 rounded-xl border border-slate-800 hover:bg-slate-850 text-xs font-semibold flex items-center justify-center gap-2 text-slate-300 transition-colors"
                      >
                        {uploadingOutboundImage === "bgImage" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                        {uploadingOutboundImage === "bgImage" ? "Uploading..." : "Upload Background"}
                      </button>
                    </div>

                    {/* Overlay Image 1 Upload Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
                      <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Overlay Image 1 (Bungalows)</span>
                      <div className="relative aspect-video rounded-xl bg-slate-950 overflow-hidden border border-slate-805 flex items-center justify-center group">
                        {outboundForm.imageOne ? (
                          <>
                            <img src={outboundForm.imageOne} className="w-full h-full object-cover" alt="Overlay 1" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button type="button" onClick={() => handleDeleteOutboundImage("imageOne")} className="p-2 bg-red-950/80 hover:bg-red-900 text-red-200 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </>
                        ) : (
                          <span className="text-xs text-slate-600 italic text-center px-4">Using Default Image 1<br />(Resort Aerial Beach view)</span>
                        )}
                      </div>
                      <input type="file" ref={outboundImg1FileInputRef} onChange={(e) => handleOutboundImageUpload(e, "imageOne")} className="hidden" accept="image/*" />
                      <button
                        type="button"
                        disabled={uploadingOutboundImage !== null}
                        onClick={() => outboundImg1FileInputRef.current?.click()}
                        className="w-full py-2.5 rounded-xl border border-slate-800 hover:bg-slate-850 text-xs font-semibold flex items-center justify-center gap-2 text-slate-300 transition-colors"
                      >
                        {uploadingOutboundImage === "imageOne" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                        {uploadingOutboundImage === "imageOne" ? "Uploading..." : "Upload Image 1"}
                      </button>
                    </div>

                    {/* Overlay Image 2 Upload Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
                      <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Overlay Image 2 (Waves)</span>
                      <div className="relative aspect-video rounded-xl bg-slate-950 overflow-hidden border border-slate-805 flex items-center justify-center group">
                        {outboundForm.imageTwo ? (
                          <>
                            <img src={outboundForm.imageTwo} className="w-full h-full object-cover" alt="Overlay 2" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button type="button" onClick={() => handleDeleteOutboundImage("imageTwo")} className="p-2 bg-red-950/80 hover:bg-red-900 text-red-200 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </>
                        ) : (
                          <span className="text-xs text-slate-600 italic text-center px-4">Using Default Image 2<br />(Tropical Ocean Coast)</span>
                        )}
                      </div>
                      <input type="file" ref={outboundImg2FileInputRef} onChange={(e) => handleOutboundImageUpload(e, "imageTwo")} className="hidden" accept="image/*" />
                      <button
                        type="button"
                        disabled={uploadingOutboundImage !== null}
                        onClick={() => outboundImg2FileInputRef.current?.click()}
                        className="w-full py-2.5 rounded-xl border border-slate-800 hover:bg-slate-850 text-xs font-semibold flex items-center justify-center gap-2 text-slate-300 transition-colors"
                      >
                        {uploadingOutboundImage === "imageTwo" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                        {uploadingOutboundImage === "imageTwo" ? "Uploading..." : "Upload Image 2"}
                      </button>
                    </div>
                  </div>

                  {/* General Content Fields */}
                  <form onSubmit={handleSaveOutboundConfig} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
                    <h3 className="text-md font-bold text-slate-200 pb-3 border-b border-slate-800 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#5bc48e]" /> Section General Info
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Heading Category</label>
                        <input
                          type="text"
                          value={outboundForm.heading}
                          onChange={(e) => setOutboundForm(prev => ({ ...prev, heading: e.target.value }))}
                          placeholder="e.g. EXPLORE"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Country Name</label>
                        <input
                          type="text"
                          value={outboundForm.countryName}
                          onChange={(e) => setOutboundForm(prev => ({ ...prev, countryName: e.target.value }))}
                          placeholder="e.g. Maldives"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-slate-300 uppercase">Description</label>
                      <textarea
                        value={outboundForm.description}
                        onChange={(e) => setOutboundForm(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe the destination..."
                        rows={4}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Badge Value (Atolls Count)</label>
                        <input
                          type="text"
                          value={outboundForm.badgeNumber}
                          onChange={(e) => setOutboundForm(prev => ({ ...prev, badgeNumber: e.target.value }))}
                          placeholder="e.g. 26"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Badge Label Text</label>
                        <input
                          type="text"
                          value={outboundForm.badgeText}
                          onChange={(e) => setOutboundForm(prev => ({ ...prev, badgeText: e.target.value }))}
                          placeholder="e.g. Atolls to Explore"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">CTA Button Text</label>
                        <input
                          type="text"
                          value={outboundForm.buttonText}
                          onChange={(e) => setOutboundForm(prev => ({ ...prev, buttonText: e.target.value }))}
                          placeholder="Explore Maldives Packages"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                        />
                      </div>

                      {/* Highlights / Features management */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase">Highlights / Features</label>
                        <div className="space-y-2">
                          {outboundForm.highlights.map((hl, index) => (
                            <div key={index} className="flex gap-2">
                              <input
                                type="text"
                                value={hl}
                                onChange={(e) => {
                                  const newHls = [...outboundForm.highlights];
                                  newHls[index] = e.target.value;
                                  setOutboundForm(prev => ({ ...prev, highlights: newHls }));
                                }}
                                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const newHls = outboundForm.highlights.filter((_, i) => i !== index);
                                  setOutboundForm(prev => ({ ...prev, highlights: newHls }));
                                }}
                                className="p-2 border border-slate-805 hover:border-red-900 text-red-500 rounded-xl hover:bg-red-950/20 transition-colors"
                              >
                                <Trash className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => setOutboundForm(prev => ({ ...prev, highlights: [...prev.highlights, ""] }))}
                            className="w-full py-2 border border-dashed border-slate-800 rounded-xl text-xs text-slate-400 hover:text-emerald-400 hover:border-emerald-800 transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Highlight
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2"
                      >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Outbound Config
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {activeTab === "airport-transfers" && (
                <motion.div
                  key="airport-transfers"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {/* Top Control Bar with Toggle */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-xl">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg font-bold text-slate-200">Airport Transfers Configuration</h3>
                      <p className="text-xs text-slate-400">Toggle default hardcoded packages or show customized values from the database.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-300 uppercase">Show Default Hardcoded Package</span>
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={airportRatesConfig.showDefaults}
                          onChange={async (e) => {
                            const val = e.target.checked;
                            const updated = { ...airportRatesConfig, showDefaults: val };
                            setAirportRatesConfig(updated);
                            await setDoc(doc(db, "tourPackages/defaultPackages/Private Airport Transfers", "rates"), updated, { merge: true });
                            triggerToast(val ? "Default hardcoded packages enabled" : "Custom database package data enabled", "success");
                          }}
                        />
                        <div className="w-14 h-7 bg-slate-855 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-350 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#1a6b40] peer-checked:after:bg-white peer-checked:after:border-white"></div>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column: Hero Text & Settings Forms */}
                    <div className="lg:col-span-2 space-y-6">
                      <form onSubmit={handleSaveAirportHero} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
                        <h4 className="text-md font-bold text-[#C9A84C] pb-2 border-b border-slate-800 flex items-center gap-2">
                          <Sparkles className="w-4 h-4" /> Hero Section Settings (Dynamic Fields)
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Yellow Box Text (Tag)</label>
                            <input
                              type="text"
                              value={airportHero.yellowBoxText}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, yellowBoxText: e.target.value }))}
                              placeholder="e.g. Sri Lanka Tours"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Main Title Text</label>
                            <input
                              type="text"
                              value={airportHero.mainText}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, mainText: e.target.value }))}
                              placeholder="e.g. Sri Lanka Private Airport Transfers"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                        </div>

                        {/* Subtexts Bullet Points List */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Hero Bullet Points / Subtext Features</label>
                          <div className="space-y-2">
                            {airportHero.subTexts.map((text, idx) => (
                              <div key={idx} className="flex gap-2">
                                <input
                                  type="text"
                                  value={text}
                                  onChange={(e) => {
                                    const updated = [...airportHero.subTexts];
                                    updated[idx] = e.target.value;
                                    setAirportHero(prev => ({ ...prev, subTexts: updated }));
                                  }}
                                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updated = airportHero.subTexts.filter((_, i) => i !== idx);
                                    setAirportHero(prev => ({ ...prev, subTexts: updated }));
                                  }}
                                  className="p-2 border border-slate-805 hover:border-red-900 text-red-500 rounded-xl hover:bg-red-950/20 transition-colors"
                                >
                                  <Trash className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                            <div className="flex gap-2 pt-1">
                              <input
                                type="text"
                                value={newSubText}
                                onChange={(e) => setNewSubText(e.target.value)}
                                placeholder="Add new bullet point..."
                                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (!newSubText.trim()) return;
                                  setAirportHero(prev => ({ ...prev, subTexts: [...prev.subTexts, newSubText.trim()] }));
                                  setNewSubText("");
                                }}
                                className="px-4 py-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-emerald-400 text-xs font-bold rounded-xl transition-colors"
                              >
                                Add
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Book Button Text</label>
                            <input
                              type="text"
                              value={airportHero.bookBtnText}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, bookBtnText: e.target.value }))}
                              placeholder="Book Your Transfer"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">View Rates Button Text</label>
                            <input
                              type="text"
                              value={airportHero.viewRatesBtnText}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, viewRatesBtnText: e.target.value }))}
                              placeholder="View Rates"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                        </div>

                        {/* Starting Price Subform */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/40 p-4 border border-slate-800/80 rounded-xl">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Price Starting Label</label>
                            <input
                              type="text"
                              value={airportHero.startingPriceLabel}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, startingPriceLabel: e.target.value }))}
                              placeholder="From"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Starting Price Value ($)</label>
                            <input
                              type="text"
                              value={airportHero.startingPriceValue}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, startingPriceValue: e.target.value }))}
                              placeholder="30"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Price Unit / Period</label>
                            <input
                              type="text"
                              value={airportHero.startingPriceUnit}
                              onChange={(e) => setAirportHero(prev => ({ ...prev, startingPriceUnit: e.target.value }))}
                              placeholder="USD / Trip"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end pt-2">
                          <button
                            type="submit"
                            disabled={saving}
                            className="px-4 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                          >
                            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save Hero Settings
                          </button>
                        </div>
                      </form>

                      {/* Section 2 Header Form */}
                      <form onSubmit={handleSaveAirportRates} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                        <h4 className="text-md font-bold text-[#C9A84C] pb-2 border-b border-slate-800 flex items-center gap-2">
                          <BookOpen className="w-4 h-4" /> Rates Section Header (Section 2 Info)
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Section Yellow Badge</label>
                            <input
                              type="text"
                              value={airportRatesConfig.boxText}
                              onChange={(e) => setAirportRatesConfig(prev => ({ ...prev, boxText: e.target.value }))}
                              placeholder="e.g. Fixed Pricing"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Section Main Heading</label>
                            <input
                              type="text"
                              value={airportRatesConfig.headingText}
                              onChange={(e) => setAirportRatesConfig(prev => ({ ...prev, headingText: e.target.value }))}
                              placeholder="e.g. Airport Transfer Rates"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Section Sub-heading Description</label>
                          <input
                            type="text"
                            value={airportRatesConfig.subHeading}
                            onChange={(e) => setAirportRatesConfig(prev => ({ ...prev, subHeading: e.target.value }))}
                            placeholder="e.g. CMB Airport (BIA) — One Way or Return"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                          />
                        </div>

                        <div className="flex justify-end pt-2">
                          <button
                            type="submit"
                            disabled={saving}
                            className="px-4 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                          >
                            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save Section Headers
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Right Column: Hero Background Image Upload */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-xl self-start h-auto">
                      <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Hero Section Background</span>
                      <div className="relative aspect-video rounded-xl bg-slate-950 overflow-hidden border border-slate-805 flex items-center justify-center group">
                        {airportHero.bgImage ? (
                          <>
                            <img src={airportHero.bgImage} className="w-full h-full object-cover" alt="Airport Hero Background" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button type="button" onClick={handleDeleteAirportBg} className="p-2 bg-red-950/80 hover:bg-red-900 text-red-200 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </>
                        ) : (
                          <div className="text-center p-4">
                            <ImageIcon className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                            <span className="text-xs text-slate-500 italic">Using Default Backdrop<br />(Airport Terminal / Car)</span>
                          </div>
                        )}
                      </div>
                      <input type="file" ref={airportBgFileInputRef} onChange={handleAirportBgUpload} className="hidden" accept="image/*" />
                      <button
                        type="button"
                        disabled={uploadingImage}
                        onClick={() => airportBgFileInputRef.current?.click()}
                        className="w-full py-2.5 rounded-xl border border-slate-800 hover:bg-slate-850 text-xs font-semibold flex items-center justify-center gap-2 text-slate-300 transition-colors"
                      >
                        {uploadingImage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
                        {uploadingImage ? "Uploading Image..." : "Upload New Backdrop"}
                      </button>
                      <p className="text-[10px] text-slate-500 leading-normal">Remember to hit &quot;Save Hero Settings&quot; after uploading or removing the backdrop image to commit it permanently.</p>
                    </div>
                  </div>

                  {/* Section 3: Table Data Rates Editor */}
                  <div className="bg-slate-900 border border-slate-805 rounded-2xl p-6 shadow-xl space-y-6">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div>
                        <h4 className="text-md font-bold text-[#C9A84C] flex items-center gap-2">
                          <Award className="w-5 h-5 text-[#C9A84C]" /> Destination Rates & Pricing Table
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">Configure pricing data, popular labels, and specific icon badges for destinations.</p>
                      </div>
                      <button
                        onClick={handleSaveAirportTable}
                        disabled={saving}
                        className="px-4 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                      >
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save Entire Table
                      </button>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-slate-800">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-950/60 text-slate-300 text-xs font-bold uppercase border-b border-slate-800">
                            <th className="px-4 py-3">Destination (Cities / Areas)</th>
                            <th className="px-4 py-3 text-center">Badge</th>
                            <th className="px-4 py-3">Fixed Price (USD)</th>
                            <th className="px-4 py-3 text-center">Highlight / Popular</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-805">
                          {airportRatesTable.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-4 py-8 text-center text-xs text-slate-500 italic">No rates entries. Add a row below.</td>
                            </tr>
                          ) : (
                            airportRatesTable.map((row, idx) => (
                              <tr key={idx} className="hover:bg-slate-850/10 transition-colors text-xs text-slate-300">
                                <td className="px-4 py-3 font-semibold text-slate-200">{row.destination}</td>
                                <td className="px-4 py-3 text-center text-lg">{row.badge}</td>
                                <td className="px-4 py-3 text-[#C9A84C] font-extrabold text-sm">${row.price}</td>
                                <td className="px-4 py-3 text-center">
                                  {row.popular ? (
                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/25">POPULAR ⭐</span>
                                  ) : (
                                    <span className="text-slate-600">-</span>
                                  )}
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <div className="flex justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingRowIndex(idx);
                                        setNewRow({
                                          destination: row.destination,
                                          badge: row.badge,
                                          price: String(row.price),
                                          popular: !!row.popular
                                        });
                                      }}
                                      className="p-1.5 hover:bg-slate-800 text-emerald-400 rounded-lg transition-colors"
                                      title="Edit entry"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (!window.confirm(`Are you sure you want to remove the rate entry for ${row.destination}?`)) return;
                                        setAirportRatesTable(prev => prev.filter((_, i) => i !== idx));
                                        triggerToast("Entry removed. Save the table to make changes live.", "success");
                                      }}
                                      className="p-1.5 hover:bg-slate-800 text-red-400 rounded-lg transition-colors"
                                      title="Delete entry"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Add/Edit Subform card */}
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      if (!newRow.destination || !newRow.price) {
                        triggerToast("Destination and price fields are required.", "error");
                        return;
                      }
                      const numericPrice = isNaN(Number(newRow.price)) ? newRow.price : Number(newRow.price);

                      if (editingRowIndex !== null) {
                        const updated = [...airportRatesTable];
                        updated[editingRowIndex] = {
                          destination: newRow.destination,
                          badge: newRow.badge,
                          price: numericPrice,
                          popular: newRow.popular
                        };
                        setAirportRatesTable(updated);
                        setEditingRowIndex(null);
                        triggerToast("Row updated. Make sure to Save Entire Table to commit changes.", "success");
                      } else {
                        setAirportRatesTable(prev => [...prev, {
                          destination: newRow.destination,
                          badge: newRow.badge,
                          price: numericPrice,
                          popular: newRow.popular
                        }]);
                        triggerToast("Row added. Make sure to Save Entire Table to commit changes.", "success");
                      }
                      setNewRow({ destination: "", badge: "🏙️", price: "", popular: false });
                    }} className="bg-slate-955/40 p-5 border border-slate-800 rounded-xl space-y-4">
                      <span className="text-xs font-bold text-[#C9A84C] uppercase tracking-wider block">
                        {editingRowIndex !== null ? "Edit Current Entry" : "Add New Rate Entry"}
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-semibold text-slate-400 uppercase">Destination Name</label>
                          <input
                            type="text"
                            value={newRow.destination}
                            onChange={(e) => setNewRow(prev => ({ ...prev, destination: e.target.value }))}
                            placeholder="e.g. Colombo City"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-semibold text-slate-400 uppercase">Badge Emoji</label>
                          <select
                            value={newRow.badge}
                            onChange={(e) => setNewRow(prev => ({ ...prev, badge: e.target.value }))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                          >
                            {["🏙️", "🌊", "🏖️", "🐢", "🤿", "🏰", "🐋", "🌅", "🌴", "✈️", "🚗", "🏨", "⛰️", "⭐", "🕌", "🦁"].map(emoji => (
                              <option key={emoji} value={emoji}>{emoji} (Emoji Badge)</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-semibold text-slate-400 uppercase">Price (USD)</label>
                          <input
                            type="text"
                            value={newRow.price}
                            onChange={(e) => setNewRow(prev => ({ ...prev, price: e.target.value }))}
                            placeholder="e.g. 30"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-[#5bc48e] transition-colors"
                          />
                        </div>
                        <div className="flex items-center gap-2 pt-4">
                          <input
                            type="checkbox"
                            id="rowPopularToggle"
                            checked={newRow.popular}
                            onChange={(e) => setNewRow(prev => ({ ...prev, popular: e.target.checked }))}
                            className="rounded border-slate-800 text-[#1a6b40] focus:ring-[#1a6b40] bg-slate-950"
                          />
                          <label htmlFor="rowPopularToggle" className="text-xs font-semibold text-slate-300 cursor-pointer">
                            Mark Popular
                          </label>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        {editingRowIndex !== null && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingRowIndex(null);
                              setNewRow({ destination: "", badge: "🏙️", price: "", popular: false });
                            }}
                            className="px-4 py-2 border border-slate-800 text-slate-400 hover:text-slate-350 hover:bg-slate-900 text-xs font-bold rounded-xl transition-colors"
                          >
                            Cancel Edit
                          </button>
                        )}
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#1a6b40] hover:bg-[#1a6b40]/90 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-colors"
                        >
                          {editingRowIndex !== null ? "Update Row" : <><Plus className="w-3.5 h-3.5" /> Add Row</>}
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}


              {activeTab === "blogs" && (
                <motion.div
                  key="blogs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Header */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-200 mb-1">Blogs Management</h3>
                      <p className="text-sm text-slate-400">Create, edit, and delete travel articles and guides about Sri Lanka.</p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setEditingBlogId(null);
                        setBlogForm({
                          title: "",
                          slug: "",
                          excerpt: "",
                          content: "",
                          imageUrl: "",
                          category: "Highlands",
                          readTime: "5 min read",
                          author: "Ajith Wickramasinghe"
                        });
                        setIsBlogFormOpen(true);
                      }}
                      className="px-4 py-2.5 bg-[#1a6b40] hover:bg-[#1a6b40]/90 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors self-start sm:self-auto shadow-lg shadow-emerald-950/40"
                    >
                      <Plus className="w-4 h-4" /> Create Blog Post
                    </button>
                  </div>

                  {/* Blogs Config / Toggle Option */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-200 text-sm">Default Blog Articles</h4>
                      <p className="text-xs text-slate-400 mt-1">If enabled, the frontend will show the 3 high-quality default articles about Sri Lanka. Disabling shows articles from Firestore.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {blogsConfigForm.showDefaults ? "Enabled (Default)" : "Disabled (Custom)"}
                      </span>
                      <button
                        onClick={() => handleBlogConfigSave(!blogsConfigForm.showDefaults)}
                        className={`w-14 h-8 rounded-full transition-all duration-300 relative ${blogsConfigForm.showDefaults ? "bg-[#1a6b40]" : "bg-slate-800 border border-slate-700"}`}
                      >
                        <div className={`w-6 h-6 rounded-full bg-white absolute top-1 transition-all duration-300 shadow-md ${blogsConfigForm.showDefaults ? "left-7" : "left-1"}`} />
                      </button>
                    </div>
                  </div>

                  {/* Create / Edit Blog Post Inline Form */}
                  {isBlogFormOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
                    >
                      <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
                        <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                          {editingBlogId ? "Edit Blog Post" : "Create New Blog Post"}
                        </h4>
                        <button
                          onClick={() => {
                            setIsBlogFormOpen(false);
                            setEditingBlogId(null);
                          }}
                          className="p-1 rounded-lg text-slate-400 hover:text-white"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <form onSubmit={handleBlogSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Title */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Title <span className="text-red-500">*</span></label>
                            <input
                              type="text"
                              required
                              value={blogForm.title}
                              onChange={(e) => {
                                const newTitle = e.target.value;
                                setBlogForm(prev => ({
                                  ...prev,
                                  title: newTitle,
                                  slug: prev.slug === "" || prev.slug === prev.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
                                    ? newTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
                                    : prev.slug
                                }));
                              }}
                              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500"
                              placeholder="e.g. The Magic of Sri Lanka's Central Highlands"
                            />
                          </div>

                          {/* Slug (Auto-generated but editable) */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Slug / Unique URL Link</label>
                            <input
                              type="text"
                              value={blogForm.slug}
                              onChange={(e) => setBlogForm(prev => ({ ...prev, slug: e.target.value }))}
                              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500"
                              placeholder="auto-generated-slug-value"
                            />
                          </div>

                          {/* Category */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Category <span className="text-red-500">*</span></label>
                            <select
                              value={blogForm.category}
                              onChange={(e) => setBlogForm(prev => ({ ...prev, category: e.target.value }))}
                              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500"
                            >
                              <option value="Highlands">Highlands</option>
                              <option value="Wildlife">Wildlife</option>
                              <option value="Coastal">Coastal</option>
                              <option value="Culture">Culture</option>
                              <option value="Adventure">Adventure</option>
                              <option value="Travel Guide">Travel Guide</option>
                            </select>
                          </div>

                          {/* Read Time */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Read Time</label>
                            <input
                              type="text"
                              value={blogForm.readTime}
                              onChange={(e) => setBlogForm(prev => ({ ...prev, readTime: e.target.value }))}
                              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500"
                              placeholder="e.g. 5 min read"
                            />
                          </div>

                          {/* Author */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Author Name</label>
                            <input
                              type="text"
                              value={blogForm.author}
                              onChange={(e) => setBlogForm(prev => ({ ...prev, author: e.target.value }))}
                              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500"
                              placeholder="Ajith Wickramasinghe"
                            />
                          </div>

                          {/* Image Upload (Cloudinary) */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-300 uppercase">Feature Image <span className="text-red-500">*</span></label>
                            <div className="flex gap-3">
                              <input
                                type="file"
                                accept="image/*"
                                ref={blogFileInputRef}
                                onChange={handleBlogImageUpload}
                                className="hidden"
                              />
                              <button
                                type="button"
                                disabled={uploadingBlogImage}
                                onClick={() => blogFileInputRef.current?.click()}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 rounded-lg text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                              >
                                {uploadingBlogImage ? <Loader2 className="w-4 h-4 animate-spin text-emerald-400" /> : <ImagePlus className="w-4 h-4" />}
                                Upload Feature Image
                              </button>
                              {blogForm.imageUrl && (
                                <div className="h-10 w-16 relative rounded overflow-hidden border border-slate-700 flex-shrink-0 bg-slate-950">
                                  <img src={blogForm.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                                </div>
                              )}
                            </div>
                            <input
                              type="text"
                              required
                              readOnly
                              value={blogForm.imageUrl}
                              className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-500 outline-none"
                              placeholder="Image URL link will appear here after upload..."
                            />
                          </div>
                        </div>

                        {/* Excerpt */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Short Excerpt / Summary</label>
                          <textarea
                            value={blogForm.excerpt}
                            onChange={(e) => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500 h-16 resize-y"
                            placeholder="Write a brief, catchy summary of the article..."
                          />
                        </div>

                        {/* Content */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-300 uppercase">Full Content <span className="text-red-500">*</span></label>
                          <textarea
                            required
                            value={blogForm.content}
                            onChange={(e) => setBlogForm(prev => ({ ...prev, content: e.target.value }))}
                            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500 h-64 resize-y"
                            placeholder="Write the full body of the article here..."
                          />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                          <button
                            type="button"
                            onClick={() => {
                              setIsBlogFormOpen(false);
                              setEditingBlogId(null);
                            }}
                            className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-bold transition-all"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={saving}
                            className="px-5 py-2.5 bg-[#1a6b40] hover:bg-[#1a6b40]/90 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-950/20"
                          >
                            {saving ? <Loader2 className="w-4.5 h-4.5 animate-spin" /> : <Save className="w-4.5 h-4.5" />}
                            {editingBlogId ? "Update Article" : "Publish Article"}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* List of Custom Blog Articles */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-6 pb-2 border-b border-slate-800 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-400" />
                      Custom Blog Articles ({blogsList.length})
                    </h4>

                    {blogsList.length === 0 ? (
                      <div className="text-center text-slate-500 py-12">
                        <p className="text-sm font-semibold">No custom articles published in Firestore yet.</p>
                        <p className="text-xs text-slate-600 mt-1">Click "Create Blog Post" above to publish your first travel article.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {blogsList.map((blog) => (
                          <div
                            key={blog.id}
                            className="flex border border-slate-800/80 rounded-xl p-4 bg-slate-950/30 gap-4 items-start hover:border-emerald-800/40 transition-colors"
                          >
                            {/* Feature image preview */}
                            <div className="w-24 h-24 rounded-lg overflow-hidden border border-slate-900 flex-shrink-0 bg-slate-900">
                              <img src={blog.imageUrl} className="w-full h-full object-cover" alt="" />
                            </div>

                            {/* Details & Actions */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-900/40 text-[9px] font-bold text-emerald-400 uppercase tracking-wider">
                                  {blog.category}
                                </span>
                                <span className="text-[10px] text-slate-500">
                                  {blog.readTime || "5 min read"}
                                </span>
                              </div>
                              <h5 className="font-bold text-slate-200 text-sm mb-1 truncate leading-snug">
                                {blog.title}
                              </h5>
                              <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-3">
                                {blog.excerpt || blog.content}
                              </p>

                              {/* Action buttons */}
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleEditBlogClick(blog)}
                                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] font-bold rounded-lg text-slate-300 flex items-center gap-1 transition-colors"
                                >
                                  <Edit className="w-3 h-3" /> Edit
                                </button>
                                <button
                                  onClick={() => setBlogToDelete(blog)}
                                  className="px-2.5 py-1 bg-red-950/40 hover:bg-red-900/40 text-[10px] font-bold rounded-lg text-red-400 flex items-center gap-1 transition-colors"
                                >
                                  <Trash className="w-3 h-3" /> Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "inquiries" && (
                <motion.div
                  key="inquiries"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Header */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold text-slate-200 mb-1">Inquiries Management</h3>
                    <p className="text-sm text-slate-400">View and manage all form submissions from across the website.</p>
                  </div>

                  {/* Status Summary Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { key: "new" as const, label: "New", color: "emerald", icon: "🟢", bg: "bg-emerald-950/40", border: "border-emerald-800/40", text: "text-emerald-400" },
                      { key: "pending" as const, label: "Pending", color: "amber", icon: "🟡", bg: "bg-amber-950/40", border: "border-amber-800/40", text: "text-amber-400" },
                      { key: "processing" as const, label: "Processing", color: "blue", icon: "🔵", bg: "bg-blue-950/40", border: "border-blue-800/40", text: "text-blue-400" },
                      { key: "completed" as const, label: "Completed", color: "slate", icon: "✅", bg: "bg-slate-800/40", border: "border-slate-700/40", text: "text-slate-400" },
                    ].map((s) => (
                      <button
                        key={s.key}
                        onClick={() => setInquiryStatusFilter(inquiryStatusFilter === s.key ? "all" : s.key)}
                        className={`${s.bg} border ${s.border} rounded-xl p-4 text-left transition-all hover:scale-[1.02] ${inquiryStatusFilter === s.key ? "ring-2 ring-offset-1 ring-offset-slate-950 ring-emerald-500" : ""}`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{s.icon}</span>
                          <span className={`text-xs font-bold uppercase tracking-wider ${s.text}`}>{s.label}</span>
                        </div>
                        <p className="text-2xl font-extrabold text-white">{inquiryStatusCounts[s.key]}</p>
                      </button>
                    ))}
                  </div>

                  {/* Filter Bar */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Filter className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm font-bold text-slate-300">Filters</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {/* Status Filter */}
                      <div>
                        <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-bold">Status</label>
                        <select
                          value={inquiryStatusFilter}
                          onChange={(e) => setInquiryStatusFilter(e.target.value as any)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="all">All Statuses</option>
                          <option value="new">🟢 New</option>
                          <option value="pending">🟡 Pending</option>
                          <option value="processing">🔵 Processing</option>
                          <option value="completed">✅ Completed</option>
                        </select>
                      </div>

                      {/* Category Filter */}
                      <div>
                        <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-bold">Category</label>
                        <select
                          value={inquiryCategoryFilter}
                          onChange={(e) => setInquiryCategoryFilter(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="all">All Categories</option>
                          <option value="shore-excursions">Shore Excursions</option>
                          <option value="day-excursions">Day Excursions</option>
                          <option value="round-tours">Round Tours</option>
                          <option value="contact">Contact Form</option>
                          <option value="airport-transfers">Airport Transfers</option>
                          <option value="tours">Tours</option>
                        </select>
                      </div>

                      {/* Date From */}
                      <div>
                        <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-bold">From Date</label>
                        <input
                          type="date"
                          value={inquiryDateFrom}
                          onChange={(e) => setInquiryDateFrom(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>

                      {/* Date To */}
                      <div>
                        <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-bold">To Date</label>
                        <input
                          type="date"
                          value={inquiryDateTo}
                          onChange={(e) => setInquiryDateTo(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>
                    </div>
                    {(inquiryStatusFilter !== "all" || inquiryCategoryFilter !== "all" || inquiryDateFrom || inquiryDateTo) && (
                      <button
                        onClick={() => {
                          setInquiryStatusFilter("all");
                          setInquiryCategoryFilter("all");
                          setInquiryDateFrom("");
                          setInquiryDateTo("");
                        }}
                        className="mt-3 text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                      >
                        <X className="w-3 h-3" /> Clear All Filters
                      </button>
                    )}
                  </div>

                  {/* Inquiries List */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-300">
                        Showing {filteredInquiries.length} of {inquiries.length} inquiries
                      </span>
                    </div>

                    {filteredInquiries.length === 0 ? (
                      <div className="p-12 text-center">
                        <Inbox className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-400 font-medium">No inquiries found</p>
                        <p className="text-xs text-slate-500 mt-1">Adjust your filters or wait for new submissions.</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-800/60">
                        {filteredInquiries.map((inq) => {
                          const isExpanded = expandedInquiryId === inq.id;
                          const createdDate = inq.createdAt?.toDate?.();
                          const dateStr = createdDate
                            ? createdDate.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
                            : "N/A";
                          const timeStr = createdDate
                            ? createdDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
                            : "";

                          // Try to extract a display name from formData
                          const displayName = inq.formData?.Name || inq.formData?.Destination || inq.formData?.Pickup_Location || "—";
                          const displayDetail = inq.formData?.Email || inq.formData?.Excursion_Package || inq.formData?.Tour_Package || inq.formData?.Vehicle_Type || inq.formData?.Selected_Tour || "";

                          const statusColors: Record<string, string> = {
                            new: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                            pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
                            processing: "bg-blue-500/20 text-blue-400 border-blue-500/30",
                            completed: "bg-slate-500/20 text-slate-400 border-slate-500/30",
                          };

                          const categoryLabels: Record<string, string> = {
                            "shore-excursions": "Shore Excursions",
                            "day-excursions": "Day Excursions",
                            "round-tours": "Round Tours",
                            "contact": "Contact Form",
                            "airport-transfers": "Airport Transfers",
                            "tours": "Tours",
                          };

                          return (
                            <div key={inq.id}>
                              <div
                                className={`px-6 py-4 flex items-center gap-4 cursor-pointer hover:bg-slate-800/30 transition-colors ${isExpanded ? "bg-slate-800/20" : ""}`}
                                onClick={() => setExpandedInquiryId(isExpanded ? null : inq.id)}
                              >
                                {/* Date */}
                                <div className="w-24 shrink-0">
                                  <p className="text-xs font-bold text-slate-300">{dateStr}</p>
                                  <p className="text-[10px] text-slate-500">{timeStr}</p>
                                </div>

                                {/* Category Badge */}
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-950/50 border border-emerald-800/30 text-emerald-400 shrink-0">
                                  {categoryLabels[inq.category] || inq.category}
                                </span>

                                {/* Details */}
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-slate-200 truncate">{displayName}</p>
                                  {displayDetail && <p className="text-xs text-slate-500 truncate">{displayDetail}</p>}
                                </div>

                                {/* Status Dropdown */}
                                <select
                                  value={inq.status}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    updateInquiryStatus(inq.id, e.target.value as any);
                                  }}
                                  className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border cursor-pointer ${statusColors[inq.status]} bg-transparent focus:ring-1 focus:ring-emerald-500`}
                                >
                                  <option value="new">🟢 New</option>
                                  <option value="pending">🟡 Pending</option>
                                  <option value="processing">🔵 Processing</option>
                                  <option value="completed">✅ Completed</option>
                                </select>

                                {/* Expand Arrow */}
                                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${isExpanded ? "rotate-180" : ""}`} />
                              </div>

                              {/* Expanded Details */}
                              <AnimatePresence>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-6 py-4 bg-slate-800/20 border-t border-slate-800/40">
                                      <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">Full Form Data</h4>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {Object.entries(inq.formData || {}).map(([key, value]) => (
                                          <div key={key} className="bg-slate-900/60 rounded-lg p-3 border border-slate-800/40">
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">{key.replace(/_/g, " ")}</p>
                                            <p className="text-sm text-slate-200 break-words">{value || "—"}</p>
                                          </div>
                                        ))}
                                      </div>
                                      <div className="mt-3 pt-3 border-t border-slate-800/40 flex items-center gap-4 text-[10px] text-slate-500">
                                        <span>ID: {inq.id}</span>
                                        <span>Category: {categoryLabels[inq.category] || inq.category}</span>
                                        {createdDate && <span>Submitted: {createdDate.toLocaleString()}</span>}
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          )}
        </div>
      </main>

      {/* Hero Text Modal */}
      <AnimatePresence>
        {isHeroModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsHeroModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update Hero Content</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsHeroModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveHeroText} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Tagline", key: "tagline", placeholder: t.hero.tagline },
                  { label: "Title Part 1", key: "title", placeholder: t.hero.title },
                  { label: "Title Part 2", key: "titleAccent", placeholder: t.hero.titleAccent },
                  { label: "Quote", key: "quote", placeholder: t.hero.quote },
                  { label: "Subtitle", key: "subtitle", placeholder: t.hero.subtitle },
                ].map(({ label, key, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    <input
                      type="text"
                      placeholder={placeholder}
                      value={(heroForm as any)[key]}
                      onChange={(e) => setHeroForm(prev => ({ ...prev, [key]: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                    />
                  </div>
                ))}
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsHeroModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-855 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About Texts Modal */}
      <AnimatePresence>
        {isAboutTextsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsAboutTextsModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update About Us General Texts</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsAboutTextsModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveAboutTexts} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Welcome Title", key: "title", placeholder: defaultAbout.title },
                  { label: "OUR VISION Text", key: "visionText", placeholder: defaultAbout.visionText, textarea: true },
                  { label: "OUR MISSION Text", key: "missionText", placeholder: defaultAbout.missionText, textarea: true },
                  { label: "Years Experience Stat", key: "yearsExperience", placeholder: defaultAbout.yearsExperience },
                  { label: "Happy Travelers Stat", key: "happyTravelers", placeholder: defaultAbout.happyTravelers },
                  { label: "Tour Packages Stat", key: "tourPackages", placeholder: defaultAbout.tourPackages },
                  { label: "Destinations Count Stat", key: "destinationsCount", placeholder: defaultAbout.destinationsCount },
                  { label: "Short Title Callout", key: "shortTitle", placeholder: defaultAbout.shortTitle },
                ].map(({ label, key, placeholder, textarea }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    {textarea ? (
                      <textarea
                        placeholder={placeholder}
                        value={(aboutTextsForm as any)[key]}
                        onChange={(e) => setAboutTextsForm(prev => ({ ...prev, [key]: e.target.value }))}
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    ) : (
                      <input
                        type="text"
                        placeholder={placeholder}
                        value={(aboutTextsForm as any)[key]}
                        onChange={(e) => setAboutTextsForm(prev => ({ ...prev, [key]: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    )}
                  </div>
                ))}
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsAboutTextsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-855 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About Benefits Modal */}
      <AnimatePresence>
        {isAboutBenefitsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsAboutBenefitsModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update About Us Benefits</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsAboutBenefitsModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveAboutBenefits} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Benefit 1 Title (Local Expertise)", key: "benefitOneTitle", placeholder: defaultAbout.benefitOneTitle },
                  { label: "Benefit 1 Description", key: "benefitOneSub", placeholder: defaultAbout.benefitOneSub, textarea: true },
                  { label: "Benefit 2 Title (Tailored Experiences)", key: "benefitTwoTitle", placeholder: defaultAbout.benefitTwoTitle },
                  { label: "Benefit 2 Description", key: "benefitTwoSub", placeholder: defaultAbout.benefitTwoSub, textarea: true },
                  { label: "Benefit 3 Title (Unbeatable Value)", key: "benefitThreeTitle", placeholder: defaultAbout.benefitThreeTitle },
                  { label: "Benefit 3 Description", key: "benefitThreeSub", placeholder: defaultAbout.benefitThreeSub, textarea: true },
                ].map(({ label, key, placeholder, textarea }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    {textarea ? (
                      <textarea
                        placeholder={placeholder}
                        value={(aboutBenefitsForm as any)[key]}
                        onChange={(e) => setAboutBenefitsForm(prev => ({ ...prev, [key]: e.target.value }))}
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    ) : (
                      <input
                        type="text"
                        placeholder={placeholder}
                        value={(aboutBenefitsForm as any)[key]}
                        onChange={(e) => setAboutBenefitsForm(prev => ({ ...prev, [key]: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    )}
                  </div>
                ))}
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsAboutBenefitsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-855 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About Founder Modal */}
      <AnimatePresence>
        {isAboutFounderModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsAboutFounderModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update Founder Details</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsAboutFounderModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveAboutFounder} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Certification Badge Label", key: "founderBadge", placeholder: defaultAbout.founderBadge },
                  { label: "Founder Name", key: "founderName", placeholder: defaultAbout.founderName },
                  { label: "Professional Title", key: "founderTitle", placeholder: defaultAbout.founderTitle },
                  { label: "Founder Bio (About Me)", key: "founderBio", placeholder: defaultAbout.founderBio, textarea: true },
                  { label: "Excellence Caption / Experience Subtitle", key: "founderYearsExcellence", placeholder: defaultAbout.founderYearsExcellence },
                  { label: "Bottom CTA Button Text", key: "ctaButtonText", placeholder: defaultAbout.ctaButtonText },
                ].map(({ label, key, placeholder, textarea }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    {textarea ? (
                      <textarea
                        placeholder={placeholder}
                        value={(aboutFounderForm as any)[key]}
                        onChange={(e) => setAboutFounderForm(prev => ({ ...prev, [key]: e.target.value }))}
                        rows={5}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    ) : (
                      <input
                        type="text"
                        placeholder={placeholder}
                        value={(aboutFounderForm as any)[key]}
                        onChange={(e) => setAboutFounderForm(prev => ({ ...prev, [key]: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    )}
                  </div>
                ))}
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsAboutFounderModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-855 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Destinations Config Modal */}
      <AnimatePresence>
        {isDestConfigModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsDestConfigModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update Destinations General Info</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsDestConfigModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveDestConfig} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Heading", key: "heading", placeholder: defaultDestConfig.heading },
                  { label: "Main Title", key: "title", placeholder: defaultDestConfig.title },
                  { label: "Sub Title", key: "subtitle", placeholder: defaultDestConfig.subtitle }
                ].map(({ label, key, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    <input
                      type="text"
                      placeholder={placeholder}
                      value={(destConfigForm as any)[key]}
                      onChange={(e) => setDestConfigForm(prev => ({ ...prev, [key]: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                    />
                  </div>
                ))}

                {/* Show Default Destinations Toggle */}
                <div className="flex items-center justify-between bg-slate-950/40 border border-slate-800 rounded-xl p-4 mt-2">
                  <div className="flex flex-col gap-0.5 max-w-[80%]">
                    <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Enable Default Destinations</span>
                    <span className="text-[10px] text-slate-400">If enabled, default hardcoded destinations will be shown on the website (merged with custom ones).</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={destConfigForm.showDefaults}
                      onChange={(e) => setDestConfigForm(prev => ({ ...prev, showDefaults: e.target.checked }))}
                    />
                    <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1a6b40] peer-checked:after:bg-white peer-checked:after:border-white"></div>
                  </label>
                </div>
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsDestConfigModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-855 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Destinations Page Header Config Modal */}
      <AnimatePresence>
        {isDestPageConfigModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsDestPageConfigModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update Destinations Page Header</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsDestPageConfigModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveDestPageConfig} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Green Card Heading", key: "pageHeading", placeholder: defaultDestConfig.pageHeading },
                  { label: "Title", key: "pageTitle", placeholder: defaultDestConfig.pageTitle },
                  { label: "Sub Title", key: "pageSubtitle", placeholder: defaultDestConfig.pageSubtitle }
                ].map(({ label, key, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    <input
                      type="text"
                      placeholder={placeholder}
                      value={(destPageConfigForm as any)[key]}
                      onChange={(e) => setDestPageConfigForm(prev => ({ ...prev, [key]: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300 uppercase">Description</label>
                  <textarea
                    placeholder={defaultDestConfig.pageDescription}
                    value={destPageConfigForm.pageDescription}
                    onChange={(e) => setDestPageConfigForm(prev => ({ ...prev, pageDescription: e.target.value }))}
                    rows={6}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                  />
                </div>
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsDestPageConfigModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-850 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {imageToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setImageToDelete(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl shadow-2xl relative z-10 p-6 text-center">
              <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold text-slate-200 mb-2">Delete Image?</h3>
              <p className="text-sm text-slate-400 mb-6">This action cannot be undone. It will be removed from the live website immediately.</p>
              <div className="flex gap-3 justify-center">
                <button disabled={saving} onClick={() => setImageToDelete(null)} className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white">Cancel</button>
                <button disabled={saving} onClick={confirmDeleteImage} className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white flex items-center gap-2">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete Image"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete About Us Image Confirmation Modal */}
      <AnimatePresence>
        {aboutImageToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setAboutImageToDelete(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl shadow-2xl relative z-10 p-6 text-center">
              <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold text-slate-200 mb-2">Delete Image?</h3>
              <p className="text-sm text-slate-400 mb-6">This action will remove the custom image and restore the default image on the live website.</p>
              <div className="flex gap-3 justify-center">
                <button disabled={saving} onClick={() => setAboutImageToDelete(null)} className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white">Cancel</button>
                <button disabled={saving} onClick={confirmDeleteAboutImage} className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white flex items-center gap-2">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Remove Image"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Destination Item Confirmation Modal */}
      <AnimatePresence>
        {destToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setDestToDelete(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl shadow-2xl relative z-10 p-6 text-center">
              <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold text-slate-200 mb-2">Delete Destination?</h3>
              <p className="text-sm text-slate-400 mb-6">Are you sure you want to delete <strong>{destToDelete.name}</strong>? This will permanently remove it from the live website immediately.</p>
              <div className="flex gap-3 justify-center">
                <button disabled={saving} onClick={() => setDestToDelete(null)} className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white">Cancel</button>
                <button disabled={saving} onClick={confirmDeleteDest} className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white flex items-center gap-2">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete Destination"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Blog Confirmation Modal */}
      <AnimatePresence>
        {blogToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setBlogToDelete(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl shadow-2xl relative z-10 p-6 text-center">
              <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold text-slate-200 mb-2">Delete Blog Post?</h3>
              <p className="text-sm text-slate-400 mb-6">Are you sure you want to delete <strong>{blogToDelete.title}</strong>? This action cannot be undone and will remove it from the live website immediately.</p>
              <div className="flex gap-3 justify-center">
                <button disabled={saving} onClick={() => setBlogToDelete(null)} className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white">Cancel</button>
                <button disabled={saving} onClick={handleDeleteBlog} className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white flex items-center gap-2">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete Blog"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Nav Text Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !saving && setIsModalOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden max-h-[90vh]">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-200">Update Navbar Content</h3>
                  <p className="text-xs text-slate-400 mt-1">Leave blank to use default values.</p>
                </div>
                <button disabled={saving} onClick={() => setIsModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveNav} className="flex-1 overflow-y-auto p-6 space-y-5">
                {[
                  { label: "Facebook Link", icon: Facebook, key: "facebook", placeholder: themeConfig.social.facebook },
                  { label: "Instagram Link", icon: Instagram, key: "instagram", placeholder: themeConfig.social.instagram },
                  { label: "YouTube Link", icon: Youtube, key: "youtube", placeholder: themeConfig.social.youtube },
                  { label: "LinkedIn Link", icon: Linkedin, key: "linkedin", placeholder: themeConfig.social.linkedin },
                  { label: "Hotline Number", icon: Phone, key: "hotline", placeholder: themeConfig.contact.hotline },
                  { label: "Email Address", icon: Mail, key: "email", placeholder: themeConfig.contact.email },
                ].map(({ label, icon: Icon, key, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase">{label}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Icon className="w-4 h-4 text-slate-500" />
                      </div>
                      <input
                        type="text"
                        placeholder={placeholder}
                        value={(formSettings as any)[key]}
                        onChange={(e) => setFormSettings(prev => ({ ...prev, [key]: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-slate-200 placeholder-slate-600 focus:border-[#5bc48e] transition-colors"
                      />
                    </div>
                  </div>
                ))}
                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-slate-900 border-t border-slate-800/50 mt-4 -mx-6 px-6 pb-2">
                  <button type="button" disabled={saving} onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-850 text-slate-400 font-semibold">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1a6b40] hover:bg-[#1a6b40]/85 text-white font-semibold flex items-center gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
