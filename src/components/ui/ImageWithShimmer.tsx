"use client";

import React, { useState } from "react";

interface ImageWithShimmerProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
}

/**
 * Renders an image with a smooth shimmer skeleton while the image loads.
 * Switches from shimmer → image with a fade-in transition on load.
 */
export default function ImageWithShimmer({
  src,
  alt,
  className = "",
  containerClassName = "",
  style,
}: ImageWithShimmerProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${containerClassName}`} style={style}>
      {/* Shimmer skeleton — visible until image loads */}
      {!loaded && !error && (
        <div
          className="absolute inset-0 shimmer-skeleton"
          aria-hidden="true"
        />
      )}

      {/* Error fallback */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-green-900/40">
          <span className="text-white/50 text-xs">Image unavailable</span>
        </div>
      )}

      {/* Actual image — fades in once loaded */}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true); // stop shimmer on error too
        }}
      />
    </div>
  );
}
