"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { themeConfig } from "@/config/themeConfig";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

const videos: Video[] = [
  {
    id: "1",
    title: "Sri Lanka - The Wonder of Asia",
    thumbnail: "/youtube-thumbnails/image1.jpg",
    videoUrl: "https://www.youtube.com/embed/dBXzB-i3EAM",
    duration: "3:45",
  },
  {
    id: "2",
    title: "Cultural Heritage & Ancient Cities",
    thumbnail: "/youtube-thumbnails/image2.png",
    videoUrl: "https://www.youtube.com/embed/qTf9YvIkf6M",
    duration: "5:20",
  },
  {
    id: "3",
    title: "Wildlife Safari Adventures",
    thumbnail: "/youtube-thumbnails/image3.png",
    videoUrl: "https://www.youtube.com/embed/F9ExcQXgLBY",
    duration: "4:15",
  },
  {
    id: "4",
    title: "Beaches & Water Sports",
    thumbnail: "/youtube-thumbnails/image4.png",
    videoUrl: "https://www.youtube.com/embed/tj75Kak8dR0",
    duration: "6:30",
  },
];

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  return (
    <section className="py-24" style={{ backgroundColor: themeConfig.colors.lightBg }}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p
            className="text-sm font-semibold tracking-widest mb-3"
            style={{ color: themeConfig.colors.secondary }}
          >
            VIDEO ABOUT SRI LANKA
          </p>
          <h2
            className="heading-section mb-4 font-extrabold tracking-tight"
            style={{
              color: themeConfig.colors.textDark,
              fontFamily: themeConfig.fonts.heading,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            Experience Through Our Lens
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Watch our curated collection of travel vlogs and destination highlights
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
              onClick={() => setSelectedVideo(video)}
            >
              {/* Thumbnail */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="relative"
                  >
                    {/* Pulsing Ring */}
                    <div className="absolute inset-0 animate-ping opacity-75">
                      <div
                        className="w-20 h-20 rounded-full"
                        style={{ backgroundColor: themeConfig.colors.secondary }}
                      />
                    </div>

                    {/* Play Button */}
                    <div
                      className="relative w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-2xl pulse-glow"
                      style={{ backgroundColor: themeConfig.colors.primaryAlpha }}
                    >
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </div>
                  </motion.div>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-sm font-medium">
                  {video.duration}
                </div>
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-lg">{video.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://youtube.com/@guideaja?si=Q1rSV4ISuraDzyKz"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, backgroundColor: "#CC0000" }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 bg-red-600"
          >
            <Play className="w-5 h-5" fill="white" />
            View More Videos on My Channel
          </motion.a>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
              onClick={() => setSelectedVideo(null)}
            >
              {/* Modal Content */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                className="relative w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                {/* Video Player */}
                <div className="relative pt-[56.25%] bg-black rounded-lg overflow-hidden shadow-2xl">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={selectedVideo.videoUrl}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Video Title */}
                <div className="mt-4 text-center">
                  <h3 className="text-2xl font-heading font-bold text-white">
                    {selectedVideo.title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
