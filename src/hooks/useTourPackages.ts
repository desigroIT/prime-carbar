"use client";

import { useState, useEffect } from "react";
import { db } from "@/config/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { tourPackages as defaultTours, servicePackages as defaultServices, TourPackage } from "@/config/packages";

export interface TourPackagesConfig {
  showDefaults: boolean;
  startText?: string;
  heading?: string;
  subTexts?: string;
}

export function useTourPackages() {
  const [tourPackages, setTourPackages] = useState<any[]>(defaultTours);
  const [servicePackages, setServicePackages] = useState<any[]>(defaultServices);
  const [config, setConfig] = useState<TourPackagesConfig>({
    showDefaults: true,
    startText: "Awesome Packages",
    heading: "Awesome Tour Packages & Services",
    subTexts: "Explore our curated round tours, day trips, and premium transport options for your ideal Sri Lankan vacation.",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "tourPackages"), (snapshot) => {
      const dbTours: any[] = [];
      const dbServices: any[] = [];
      let dbConfig: any = null;

      snapshot.forEach((doc) => {
        if (doc.id === "config") {
          dbConfig = doc.data() as TourPackagesConfig;
        } else {
          const data = doc.data();
          const pkg = { id: doc.id, ...data };
          if (data.isService) {
            dbServices.push(pkg);
          } else {
            dbTours.push(pkg);
          }
        }
      });

      if (dbConfig) {
        setConfig(dbConfig);
      }

      const showDefaults = dbConfig ? dbConfig.showDefaults !== false : true;

      // Handle Tour Packages merging
      let mergedTours = [...dbTours];
      if (showDefaults) {
        const dbToursSlugs = new Set(dbTours.map((t) => t.slug));
        const uniqueDefaults = defaultTours.filter((t) => !dbToursSlugs.has(t.slug));
        mergedTours = [...dbTours, ...uniqueDefaults];
      }
      if (mergedTours.length === 0) {
        mergedTours = [...defaultTours];
      }
      setTourPackages(mergedTours);

      // Handle Service Packages merging
      let mergedServices = [...dbServices];
      if (showDefaults) {
        const dbServicesSlugs = new Set(dbServices.map((s) => s.slug));
        const uniqueDefaults = defaultServices.filter((s) => !dbServicesSlugs.has(s.slug));
        mergedServices = [...dbServices, ...uniqueDefaults];
      }
      if (mergedServices.length === 0) {
        mergedServices = [...defaultServices];
      }
      setServicePackages(mergedServices);

      setLoading(false);
    }, (error) => {
      console.error("Error subscribing to tourPackages collection:", error);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return { tourPackages, servicePackages, config, loading };
}
