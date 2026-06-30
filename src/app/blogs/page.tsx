"use client";

import React, { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Calendar, Clock, User, ArrowLeft, ArrowRight, Search, 
  BookOpen, Share2, Facebook, Twitter, Link2, Check
} from "lucide-react";
import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { db } from "@/config/firebase";
import { collection, onSnapshot, doc } from "firebase/firestore";
import { defaultArticles } from "@/components/home/BlogSection";

interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  readTime: string;
  author: string;
  createdAt: number;
}

const localizedText = {
  heroTitle: {
    EN: "Travel Blogs & Stories",
    DE: "Reiseblogs & Geschichten",
    FR: "Blogs de voyage & Histoires",
    IT: "Blog di viaggio & Storie"
  },
  heroDesc: {
    EN: "Immerse yourself in inspiring stories, essential travel guides, and fascinating cultural discoveries compiled by our local destination experts.",
    DE: "Tauchen Sie ein in inspirierende Geschichten, unverzichtbare Reiseführer und faszinierende kulturelle Entdeckungen, zusammengestellt von unseren lokalen Destinationsexperten.",
    FR: "Plongez dans des histoires inspirantes, des guides de voyage essentiels et des découvertes culturelles fascinantes compilés by nos experts locaux.",
    IT: "Immergiti in storie stimolanti, guide di viaggio essenziali e affascinanti scoperte culturali compilate dai nostri esperti locali."
  },
  searchPlaceholder: {
    EN: "Search articles...",
    DE: "Artikel suchen...",
    FR: "Rechercher des articles...",
    IT: "Cerca articoli..."
  },
  all: {
    EN: "All",
    DE: "Alle",
    FR: "Tous",
    IT: "Tutti"
  },
  backToArticles: {
    EN: "Back to Articles",
    DE: "Zurück zu Artikeln",
    FR: "Retour aux articles",
    IT: "Torna agli articoli"
  },
  exploreArticle: {
    EN: "Explore Article",
    DE: "Artikel erkunden",
    FR: "Explorer l'article",
    IT: "Esplora l'articolo"
  },
  recommendedTitle: {
    EN: "Recommended Stories",
    DE: "Empfohlene Geschichten",
    FR: "Histoires recommandées",
    IT: "Storie consigliate"
  },
  noArticles: {
    EN: "No articles found matching your criteria.",
    DE: "Keine Artikel gefunden, die Ihren Kriterien entsprechen.",
    FR: "Aucun article trouvé correspondant à vos critères.",
    IT: "Nessun articolo trovato che corrisponda ai tuoi criteri."
  },
  share: {
    EN: "Share Article",
    DE: "Artikel teilen",
    FR: "Partager l'article",
    IT: "Condividi l'articolo"
  },
  linkCopied: {
    EN: "Link copied!",
    DE: "Link kopiert!",
    FR: "Lien copié!",
    IT: "Link copiato!"
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
};

function BlogsContent() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const currentLang = (language || "EN") as "EN" | "DE" | "FR" | "IT";
  const slug = searchParams.get("slug");

  const [showDefaults, setShowDefaults] = useState(true);
  const [dbArticles, setDbArticles] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [copied, setCopied] = useState(false);

  // Subscribe to config and articles in Firestore
  useEffect(() => {
    const unsubConfig = onSnapshot(doc(db, "blogs", "config"), (docSnap) => {
      if (docSnap.exists()) {
        setShowDefaults(docSnap.data().showDefaults !== false);
      } else {
        setShowDefaults(true);
      }
    }, (err) => console.error("Error reading blogs config:", err));

    const unsubArticles = onSnapshot(collection(db, "blogs"), (snapshot) => {
      const list: BlogArticle[] = [];
      snapshot.forEach((docSnap) => {
        if (docSnap.id !== "config") {
          list.push({ id: docSnap.id, ...docSnap.data() } as BlogArticle);
        }
      });
      // Sort by creation date descending
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setDbArticles(list);
      setLoading(false);
    }, (err) => {
      console.error("Error reading blogs collection:", err);
      setLoading(false);
    });

    return () => {
      unsubConfig();
      unsubArticles();
    };
  }, []);

  const articles = showDefaults || dbArticles.length === 0 ? defaultArticles : dbArticles;

  // Find currently selected article
  const currentArticle = slug ? articles.find(a => a.slug === slug) : null;

  // Extract all categories dynamically
  const categories = ["All", ...Array.from(new Set(articles.map(a => a.category).filter(Boolean)))];

  // Filter articles for listing
  const filteredArticles = articles.filter(a => {
    const matchesSearch = searchQuery 
      ? a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.content.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesCategory = activeCategory === "All" || a.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Recommended articles: filter out current and show up to 3
  const recommendedArticles = currentArticle 
    ? articles.filter(a => a.id !== currentArticle.id).slice(0, 3) 
    : [];

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const text = (key: keyof typeof localizedText) => {
    return localizedText[key][currentLang] || localizedText[key]["EN"];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#061c11] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#061c11] text-white flex flex-col justify-between overflow-x-hidden">
      <div>
        <TopBar />
        <Navbar />

        <AnimatePresence mode="wait">
          {currentArticle ? (
            /* ──────────────────────────────────────────────────────────────────
               DETAIL VIEW
               ────────────────────────────────────────────────────────────────── */
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="py-24"
              style={{ paddingTop: "140px" }}
            >
              <div className="container-custom">
                {/* Back Button */}
                <div className="mb-8">
                  <Link href="/blogs" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c5a059] hover:text-[#dfb15b] transition-colors group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    {text("backToArticles")}
                  </Link>
                </div>

                {/* Article Header Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-start">
                  <div className="lg:col-span-8">
                    {/* Category */}
                    {currentArticle.category && (
                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-emerald-950/80 border border-emerald-800/60 text-[#5bc48e] mb-4">
                        {currentArticle.category}
                      </span>
                    )}

                    {/* Title */}
                    <h1 
                      className="text-3xl md:text-5xl font-extrabold leading-tight mb-6 font-heading"
                      style={{ fontFamily: themeConfig.fonts.heading }}
                    >
                      {currentArticle.title}
                    </h1>

                    {/* Metadata */}
                    <div className="flex flex-wrap items-center gap-6 text-xs text-emerald-100/50">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#c5a059]" />
                        <span>
                          {new Date(currentArticle.createdAt || Date.now()).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#c5a059]" />
                        <span>{currentArticle.readTime || "5 min read"}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-[#c5a059]" />
                        <span>By {currentArticle.author || "PRIME Carbar Travels"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Share Panel */}
                  <div className="lg:col-span-4 flex lg:justify-end gap-3 pt-2 lg:pt-8">
                    <button
                      onClick={handleCopyLink}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-950/40 text-emerald-100/70 hover:text-white hover:border-[#c5a059]/40 transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>{text("linkCopied")}</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="w-4 h-4 text-[#c5a059]" />
                          <span>{text("share")}</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900 border border-emerald-950/40 text-emerald-100/70 hover:text-white hover:border-[#c5a059]/40 transition-all cursor-pointer"
                    >
                      <Facebook className="w-4.5 h-4.5" />
                    </a>
                  </div>
                </div>

                {/* Hero Feature Image */}
                <div className="relative h-[45vh] md:h-[60vh] w-full rounded-3xl overflow-hidden shadow-2xl mb-12 border border-emerald-900/30">
                  <img
                    src={currentArticle.imageUrl || "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1600"}
                    alt={currentArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061c11] via-transparent to-transparent opacity-80" />
                </div>

                {/* Article Body Content */}
                <div className="max-w-3xl mx-auto mb-20">
                  <div className="text-emerald-50/90 text-base md:text-lg leading-relaxed space-y-6 whitespace-pre-line font-marcellus">
                    {currentArticle.content}
                  </div>
                </div>

                {/* Recommended Stories Footer */}
                {recommendedArticles.length > 0 && (
                  <div className="border-t border-emerald-950/60 pt-16 mt-16">
                    <h3 
                      className="text-2xl font-bold mb-8 font-heading text-white"
                      style={{ fontFamily: themeConfig.fonts.heading }}
                    >
                      {text("recommendedTitle")}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {recommendedArticles.map((article) => (
                        <Link href={`/blogs?slug=${article.slug}`} key={article.id} className="group flex flex-col justify-between rounded-2xl bg-[#0c2418]/60 border border-emerald-900/40 hover:border-[#c5a059]/40 transition-all duration-300 overflow-hidden">
                          <div className="relative h-44 overflow-hidden">
                            <img
                              src={article.imageUrl || "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800"}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {article.category && (
                              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase bg-emerald-950/80 border border-emerald-800/60 text-[#5bc48e]">
                                {article.category}
                              </div>
                            )}
                          </div>
                          <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="text-sm font-bold text-white group-hover:text-[#c5a059] transition-colors line-clamp-2 leading-snug mb-2">
                                {article.title}
                              </h4>
                              <p className="text-emerald-100/50 text-xs line-clamp-2 mb-4 leading-relaxed">
                                {article.excerpt}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-[#c5a059] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                              Explore <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            /* ──────────────────────────────────────────────────────────────────
               LIST VIEW
               ────────────────────────────────────────────────────────────────── */
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24"
              style={{ paddingTop: "140px" }}
            >
              {/* Decorative top grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c2318_1px,transparent_1px),linear-gradient(to_bottom,#0c2318_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

              <div className="container-custom relative z-10">
                {/* Hero Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase px-5 py-2.5 rounded-full mb-6 border"
                    style={{ color: "#84b59f", borderColor: "rgba(132,181,159,0.4)", background: "rgba(132,181,159,0.1)" }}
                  >
                    📖 INSIGHTS & STORIES
                  </span>
                  <h1 
                    className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
                    style={{ fontFamily: themeConfig.fonts.heading }}
                  >
                    {text("heroTitle")}
                  </h1>
                  <p className="text-emerald-100/60 leading-relaxed text-sm md:text-base">
                    {text("heroDesc")}
                  </p>
                </div>

                {/* Search and Category Filters */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-6 border-b border-emerald-950/40">
                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-2 order-2 md:order-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                          activeCategory === cat
                            ? "bg-[#c5a059] border-[#c5a059] text-black hover:bg-[#dfb15b]"
                            : "bg-slate-900/60 border-emerald-950/40 text-emerald-100/60 hover:text-white hover:border-[#c5a059]/40"
                        }`}
                      >
                        {cat === "All" ? text("all") : cat}
                      </button>
                    ))}
                  </div>

                  {/* Search Bar */}
                  <div className="relative w-full md:w-80 order-1 md:order-2">
                    <input
                      type="text"
                      placeholder={text("searchPlaceholder")}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-900 border border-emerald-950/60 rounded-2xl pl-11 pr-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:border-[#c5a059] focus:outline-none transition-colors"
                    />
                    <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
                  </div>
                </div>

                {/* Grid */}
                {filteredArticles.length === 0 ? (
                  <div className="text-center py-20 bg-[#0c2418]/30 rounded-3xl border border-emerald-950/40">
                    <BookOpen className="w-12 h-12 text-[#c5a059] mx-auto mb-4 opacity-40" />
                    <p className="text-sm text-emerald-100/50">{text("noArticles")}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredArticles.map((article, idx) => (
                      <motion.article
                        key={article.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        whileHover={{ y: -8 }}
                        className="group rounded-2xl overflow-hidden bg-[#0c2418]/60 border border-emerald-900/40 hover:border-[#c5a059]/40 transition-all duration-300 flex flex-col justify-between backdrop-blur-sm"
                      >
                        {/* Image */}
                        <Link href={`/blogs?slug=${article.slug}`} className="relative h-56 overflow-hidden block">
                          <img
                            src={article.imageUrl || "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800"}
                            alt={article.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {article.category && (
                            <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-emerald-950/80 border border-emerald-800/60 text-[#5bc48e] backdrop-blur-sm">
                              {article.category}
                            </div>
                          )}
                        </Link>

                        {/* Card Content */}
                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            {/* Metadata */}
                            <div className="flex items-center gap-4 text-[11px] text-emerald-100/40 mb-3">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>
                                  {new Date(article.createdAt || Date.now()).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric"
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{article.readTime || "5 min read"}</span>
                              </div>
                            </div>

                            {/* Title */}
                            <Link href={`/blogs?slug=${article.slug}`}>
                              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#c5a059] transition-colors line-clamp-2 cursor-pointer leading-snug">
                                {article.title}
                              </h3>
                            </Link>

                            {/* Excerpt */}
                            <p className="text-emerald-100/60 text-xs mb-4 line-clamp-3 leading-relaxed">
                              {article.excerpt}
                            </p>
                          </div>

                          {/* Actions Footer */}
                          <div className="border-t border-emerald-900/30 pt-4 mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-[#c5a059]" />
                              <span className="text-[10px] font-semibold text-emerald-100/60 tracking-wider uppercase">
                                By {article.author || "Admin"}
                              </span>
                            </div>

                            <Link
                              href={`/blogs?slug=${article.slug}`}
                              className="text-xs font-bold text-[#c5a059] hover:text-[#dfb15b] flex items-center gap-1 group/btn transition-colors"
                            >
                              {text("exploreArticle")}
                              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}

export default function BlogsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#061c11] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <BlogsContent />
    </Suspense>
  );
}
