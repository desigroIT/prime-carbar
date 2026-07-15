import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin-primecarbar98", "/auth", "/api/"],
    },
    sitemap: "https://primecarbar.com/sitemap.xml",
  };
}
