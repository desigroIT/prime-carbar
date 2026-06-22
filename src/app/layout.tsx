import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import { themeConfig } from "@/config/themeConfig";

export const metadata: Metadata = {
  title: `${themeConfig.brandName} - ${themeConfig.tagline}`,
  description: "Discover the most beautiful destinations in Sri Lanka and the Maldives with PrimeCarbar. Premium tour packages, cultural experiences, and adventure travel.",
  keywords: "Sri Lanka tours, Maldives tours, travel packages, cultural tours, adventure travel, beach holidays",
  authors: [{ name: themeConfig.brandName }],
  openGraph: {
    title: `${themeConfig.brandName} - ${themeConfig.tagline}`,
    description: "Explore Sri Lanka and the Maldives with expertly crafted tour packages",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
