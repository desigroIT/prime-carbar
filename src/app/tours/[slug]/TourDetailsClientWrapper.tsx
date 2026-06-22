"use client";

import React, { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import TourDetailsClient from "./TourDetailsClient";
import { db } from "@/config/firebase";
import { collection, onSnapshot } from "firebase/firestore";

interface TourDetailsClientWrapperProps {
  slug: string;
  defaultTour: any;
}

export default function TourDetailsClientWrapper({ slug, defaultTour }: TourDetailsClientWrapperProps) {
  const [tour, setTour] = useState<any>(defaultTour);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to Firestore tourPackages collection to see if there is an update or a new tour
    const unsub = onSnapshot(collection(db, "tourPackages"), (snapshot) => {
      let dbTour: any = null;
      snapshot.forEach(docSnap => {
        if (docSnap.id !== "config") {
          const data = docSnap.data();
          if (data.slug === slug) {
            dbTour = { id: docSnap.id, ...data };
          }
        }
      });
      
      if (dbTour) {
        setTour(dbTour);
      } else if (defaultTour) {
        setTour(defaultTour);
      } else {
        setTour(null);
      }
      setLoading(false);
    }, (error) => {
      console.error("Fetch tour detail error:", error);
      if (defaultTour) {
        setTour(defaultTour);
      }
      setLoading(false);
    });

    return () => unsub();
  }, [slug, defaultTour]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#061c11] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#c5a059] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!tour) {
    notFound();
  }

  return <TourDetailsClient tour={tour} />;
}
