"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowRight, BookOpen } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";
import { useLanguage } from "@/contexts/LanguageContext";
import { db } from "@/config/firebase";
import { collection, onSnapshot, doc } from "firebase/firestore";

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

export const defaultArticles: BlogArticle[] = [
  {
    id: "tea-country-magic",
    title: "The Magic of Sri Lanka's Mist-Shrouded Tea Country",
    slug: "tea-country-magic",
    excerpt: "Journey into the emerald-green highlands of Ella and Nuwara Eliya, where rolling hills of tea plantations meet cascading waterfalls and historic railways.",
    content: "Deep in the heart of Sri Lanka's central highlands lies a region of unparalleled beauty. The cool mountain air is a welcome contrast to the coastal heat, and the landscapes are dominated by endless waves of emerald-green tea estates. Nuwara Eliya, affectionately known as \"Little England,\" boasts colonial-era architecture, beautifully manicured gardens, and the iconic Pink Post Office. A short train ride away—widely considered one of the most scenic train journeys in the world—is Ella, a laid-back village nestled in a valley. Here, travelers hike to Little Adam's Peak, marvel at the engineering marvel of the Nine Arch Bridge, and gaze at the misty views of Ella Rock. The region is not just a feast for the eyes but also a journey into the rich heritage of Ceylon Tea, where you can watch tea pluckers at work and taste fresh, warm brews straight from the source.",
    imageUrl: "/blog/The-Magic-of-Lanka-Mist-Shrouded Tea Country.png",
    category: "Highlands",
    readTime: "5 min read",
    author: "Ajith Wickramasinghe",
    createdAt: 1782414600000 // June 2026
  },
  {
    id: "wildlife-giants",
    title: "Encountering the Giants: A Guide to Sri Lanka's Wild Heart",
    slug: "wildlife-giants",
    excerpt: "Discover the unmatched biodiversity of Sri Lanka, home to the largest concentration of Asian elephants and the elusive leopards of Yala National Park.",
    content: "Sri Lanka is a wildlife enthusiast's paradise. For an island of its size, its biodiversity is staggering. The crown jewel of Sri Lanka's wildlife experience is \"The Gathering\"—an annual event where hundreds of wild Asian elephants congregate around the ancient reservoirs of Minneriya National Park. Watching these gentle giants play, bathe, and protect their young in the golden evening light is an unforgettable experience. For those seeking the elusive leopard, Yala National Park in the south offers one of the highest leopard densities in the world. As your safari jeep navigates the dusty tracks of the dry zone, keep your eyes peeled for spots hidden in the scrub jungle. Alongside leopards and elephants, Sri Lanka's parks are home to sloth bears, wild boars, spotted deer, and a dazzling array of endemic birds, making it a premier destination for nature lovers.",
    imageUrl: "/blog/Encountering-the-Giants.jpeg",
    category: "Wildlife",
    readTime: "6 min read",
    author: "PRIME Carbar Travels",
    createdAt: 1782414000000
  },
  {
    id: "coastal-charm-galle",
    title: "Golden Sands & Colonial Charm: The Coastal Call of Galle",
    slug: "coastal-charm-galle",
    excerpt: "Wander through the cobblestone streets of the historic Galle Dutch Fort and relax on the pristine, palm-fringed beaches of the southern coast.",
    content: "The southern coast of Sri Lanka is where history blends seamlessly with tropical bliss. At the center of this region is the historic city of Galle, home to the 17th-century Galle Dutch Fort. This UNESCO World Heritage site is a living museum, where ancient ramparts protect colonial-era villas, boutique cafes, art galleries, and cobblestone pathways. A walk along the fort walls at sunset, with the Indian Ocean crashing below and the iconic white lighthouse standing tall, is a quintessential Sri Lankan experience. Just a short drive from the fort lie some of the country's most beautiful beaches. From the calm waters of Unawatuna and the surf breaks of Hikkaduwa to the palm rope swings of Dalawella, the southern coast is perfect for sunbathing, snorkeling, and witnessing the traditional art of stilt fishing.",
    imageUrl: "/blog/Golden-Sands-Colonial-Charm.jpeg",
    category: "Coastal",
    readTime: "4 min read",
    author: "Ajith Wickramasinghe",
    createdAt: 1782413400000
  }
];

export default function BlogSection() {
  const { t } = useLanguage();
  const [showDefaults, setShowDefaults] = useState(true);
  const [dbArticles, setDbArticles] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState(true);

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

  const activeArticles = showDefaults || dbArticles.length === 0 ? defaultArticles : dbArticles;

  return (
    <section id="blog" className="py-24 bg-[#0a1b12] relative overflow-hidden">
      {/* Decorative top grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c2318_1px,transparent_1px),linear-gradient(to_bottom,#0c2318_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      {/* Decorative gradient glowing orb */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1a6b40]/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c5a059]/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p
            className="text-sm font-bold tracking-[0.25em] mb-3 uppercase"
            style={{ color: themeConfig.colors.secondary }}
          >
            Insights & Stories
          </p>
          <h2
            className="heading-section text-white mb-4"
            style={{ fontFamily: themeConfig.fonts.heading }}
          >
            Travel Blogs & Sri Lankan Wonders
          </h2>
          <p className="text-emerald-100/60 max-w-2xl mx-auto text-sm leading-relaxed">
            Immerse yourself in inspiring stories, essential travel guides, and fascinating cultural discoveries compiled by our local destination experts.
          </p>
        </motion.div>

        {loading ? (
          <div className="py-12 text-center">
            <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : activeArticles.length === 0 ? (
          <div className="text-center text-emerald-100/40 py-12">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No blog articles published yet. Check back soon!</p>
          </div>
        ) : (
          /* Grid of Blog Posts */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl overflow-hidden bg-[#0c2418]/60 border border-emerald-900/40 hover:border-[#c5a059]/40 transition-all duration-300 flex flex-col justify-between backdrop-blur-sm"
              >
                {/* Image and Category Badge */}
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

                {/* Content Area */}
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
                      <h3 
                        className="text-lg font-bold text-white mb-3 group-hover:text-[#c5a059] transition-colors line-clamp-2 cursor-pointer leading-snug"
                      >
                        {article.title}
                      </h3>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-emerald-100/60 text-xs mb-4 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Actions */}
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
                      Explore Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
