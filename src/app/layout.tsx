import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import { themeConfig } from "@/config/themeConfig";

export const metadata: Metadata = {
  metadataBase: new URL('https://primecarbar.com'),
  title: {
    default: `${themeConfig.brandName} - Premium Sri Lanka Tour Operator | ${themeConfig.tagline}`,
    template: `%s | ${themeConfig.brandName}`,
  },
  icons: {
    icon: '/logo/logo.jpeg',
    shortcut: '/logo/logo.jpeg',
    apple: '/logo/logo.jpeg',
  },
  description: "PrimeCarbar - Premier Sri Lanka tour operator offering luxury travel packages, cultural tours, wildlife safaris, beach holidays & airport transfers. Book your dream vacation to Sri Lanka & Maldives with expert local guides.",
  keywords: [
    "Sri Lanka tours",
    "Sri Lanka tour operator",
    "Sri Lanka travel packages",
    "luxury Sri Lanka tours",
    "Maldives tours",
    "cultural tours Sri Lanka",
    "adventure travel Sri Lanka",
    "Sri Lanka safari",
    "beach holidays Sri Lanka",
    "airport transfers Sri Lanka",
    "Kandy tours",
    "Sigiriya tours",
    "Galle tours",
    "Ceylon tours",
    "Sri Lanka vacation packages",
    "private tours Sri Lanka",
    "PrimeCarbar travels",
  ],
  authors: [{ name: themeConfig.brandName, url: "https://primecarbar.com" }],
  creator: themeConfig.brandName,
  publisher: themeConfig.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://primecarbar.com',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://primecarbar.com",
    siteName: themeConfig.brandName,
    title: `${themeConfig.brandName} - Premium Sri Lanka Tour Operator`,
    description: "Experience authentic Sri Lanka with our expertly crafted tour packages. Cultural heritage, wildlife safaris, pristine beaches & personalized service.",
    images: [
      {
        url: "/logo/logo.png",
        width: 1200,
        height: 630,
        alt: `${themeConfig.brandName} - Sri Lanka Tours`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${themeConfig.brandName} - Premium Sri Lanka Tours`,
    description: "Discover Sri Lanka's beauty with expertly crafted tour packages",
    images: ["/logo/logo.png"],
    creator: "@primecarbar",
  },
  verification: {
    google: "your-google-verification-code-here",
    // Add after setting up Google Search Console
  },
  category: "Travel & Tourism",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": "https://primecarbar.com/#organization",
    name: "PrimeCarbar Travels",
    alternateName: "Prime Car Bar",
    url: "https://primecarbar.com",
    logo: "https://primecarbar.com/logo/logo.png",
    description: "Premier tour operator in Sri Lanka offering luxury travel packages, cultural tours, and adventure experiences",
    address: {
      "@type": "PostalAddress",
      addressCountry: "LK",
      addressLocality: "Sri Lanka",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+94-71-792-2356",
      contactType: "customer service",
      availableLanguage: ["English", "Sinhala"],
    },
    sameAs: [
      "https://www.facebook.com/primecarbar",
      "https://www.instagram.com/primecarbar",
      "https://www.tripadvisor.com/primecarbar",
    ],
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
    priceRange: "$$-$$$",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://primecarbar.com/#website",
    url: "https://primecarbar.com",
    name: "PrimeCarbar Travels",
    description: "Premium Sri Lanka tour operator offering curated travel experiences",
    publisher: {
      "@id": "https://primecarbar.com/#organization",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://primecarbar.com/tours?search={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <CurrencyProvider>
            {children}
          </CurrencyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
