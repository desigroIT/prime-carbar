# 🚀 PrimeCarbar Setup Guide

Complete step-by-step setup instructions for the PrimeCarbar tourism website.
act as asenio software engineer
## 📋 Prerequisites

Before starting, ensure you have:

- ✅ **Node.js 18+** installed ([Download](https://nodejs.org/))
- ✅ **npm** or **yarn** package manager
- ✅ **Git** (optional, for version control)
- ✅ Code editor (VS Code recommended)

## 🔧 Step-by-Step Installation

### Step 1: Navigate to Project Directory

```bash
cd /home/nirmal/Desktop/tourism
```

### Step 2: Install Dependencies

This will install all required packages (Next.js, React, TypeScript, Tailwind CSS, Framer Motion, etc.):

```bash
npm install
```

⏱️ **This may take 2-3 minutes**

### Step 3: Start Development Server

```bash
npm run dev
```

You should see output like:

```
▲ Next.js 14.2.3
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

### Step 4: Open in Browser

Navigate to: **http://localhost:3000**

You should see the PrimeCarbar homepage with:
- ✅ Top bar with social icons and contact info
- ✅ Glassmorphic navigation bar
- ✅ Hero section with image slider
- ✅ Smart booking search widget
- ✅ Value badges (Sri Lanka, Maldives, Combined)

## 🎨 Customization Steps

### 1. Change Brand Name & Colors

**File**: `src/config/themeConfig.ts`

```typescript
export const themeConfig = {
  brandName: "PrimeCarbar",      // ✏️ Change to your brand name
  tagline: "EXPLORE THE UNEXPLORED",  // ✏️ Change tagline

  colors: {
    primary: "#4a7c59",          // ✏️ Your primary color
    secondary: "#84b59f",        // ✏️ Your secondary color
    darkBg: "#1c2e24",           // ✏️ Dark background color
    // ... modify other colors
  },

  contact: {
    hotline: "+94 71 492 2356",  // ✏️ Your phone number
    email: "info@yourwebsite.com", // ✏️ Your email
    address: "Your Address",     // ✏️ Your address
  },

  social: {
    facebook: "https://facebook.com/yourpage",  // ✏️ Your links
    instagram: "https://instagram.com/yourpage",
    // ... update other social links
  },
};
```

**Save the file** → The entire website updates automatically! 🎉

### 2. Update Translations (Optional)

**File**: `src/config/localization.ts`

Add or modify text for English (EN), German (DE), and French (FR):

```typescript
export const translations = {
  EN: {
    nav: {
      home: "Home",              // ✏️ Edit navigation text
      aboutUs: "About Us",
      // ... modify other text
    },
    hero: {
      title: "EXPLORE SRI LANKA",  // ✏️ Edit hero title
      subtitle: "With PrimeCarbar!",
      // ... modify other hero text
    },
    // ... add more sections
  },
  DE: { /* German translations */ },
  FR: { /* French translations */ },
};
```

### 3. Add Your Destinations

**File**: `src/config/destinations.ts`

Add or modify destination data:

```typescript
export const destinations: Destination[] = [
  {
    id: "kandy",
    name: "Kandy",
    slug: "kandy",
    tagline: "Home of the Sacred Tooth Relic",
    description: "Full description of Kandy...",
    images: [
      "https://your-image-url-1.jpg",
      "https://your-image-url-2.jpg",
      "https://your-image-url-3.jpg",
      "https://your-image-url-4.jpg",
    ],
    category: "cultural", // Options: cultural, beach, hill-country, adventure, city
    placesCount: 18,
    featured: true,
    highlights: [
      "Temple of the Sacred Tooth Relic",
      "Kandy Lake",
      "Royal Botanical Gardens",
    ],
  },
  // Add more destinations...
];
```

### 4. Add Tour Packages

**File**: `src/config/packages.ts`

```typescript
export const tourPackages: TourPackage[] = [
  {
    id: "discover-sri-lanka",
    title: "Discover Sri Lanka",
    slug: "discover-sri-lanka",
    destinations: ["Kandy", "Sigiriya", "Ella", "Galle"],
    duration: {
      days: 8,
      nights: 7,
    },
    price: {
      from: 899,
      currency: "USD",
    },
    rating: 4.9,
    reviews: 156,
    description: "Complete tour description...",
    images: ["url1", "url2", "url3", "url4"],
    highlights: ["Highlight 1", "Highlight 2"],
    included: ["Accommodation", "Transport", "Guide"],
    excluded: ["Visa", "Personal expenses"],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Colombo",
        description: "Day 1 description...",
        places: ["Airport", "Kandy"],
        accommodation: "Hotel in Kandy",
        meals: "Dinner",
        driveTime: "3 hours",
      },
      // Add more days...
    ],
    category: "cultural",
    featured: true,
  },
  // Add more packages...
];
```

### 5. Add Customer Testimonials

**File**: `src/config/testimonials.ts`

```typescript
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "John Smith",
    country: "United Kingdom",
    countryCode: "GB",
    rating: 5,
    review: "Amazing experience! Highly recommended...",
    image: "https://customer-photo-url.jpg",
    date: "2026-05-15",
    tourPackage: "Discover Sri Lanka",
    verified: true,
  },
  // Add more testimonials...
];
```

## 🖼️ Adding Images

### Option 1: Using Unsplash (Current)

The project currently uses Unsplash images. Replace with your own:

```typescript
images: [
  "https://images.unsplash.com/photo-123456?w=800",  // Replace with your URLs
  "https://images.unsplash.com/photo-789012?w=800",
]
```

### Option 2: Using Local Images

1. Add images to `public/images/` folder
2. Reference them:

```typescript
images: [
  "/images/destinations/kandy-1.jpg",
  "/images/destinations/kandy-2.jpg",
]
```

### Option 3: Using a CDN (Recommended for Production)

1. Upload images to a CDN (Cloudinary, AWS S3, etc.)
2. Use CDN URLs:

```typescript
images: [
  "https://your-cdn.com/kandy-1.jpg",
  "https://your-cdn.com/kandy-2.jpg",
]
```

## 🌐 Testing Language Switching

1. **Open website**: http://localhost:3000
2. **Click language selector** (top-right): EN / DE / FR
3. **Observe**: All text changes to selected language

## 💱 Testing Currency Converter

1. **Click currency selector** (top-right): USD / EUR / LKR
2. **Navigate to tour packages**
3. **Observe**: Prices convert automatically

## 🏗️ Building Additional Components

The foundation is complete. To add remaining sections:

### About Section
Create `src/components/home/AboutSection.tsx`

### Popular Destinations Grid
Create `src/components/home/PopularDestinations.tsx`

### Tour Packages Carousel
Create `src/components/home/TourPackages.tsx`

### Footer
Create `src/components/navigation/Footer.tsx`

Then import and use in `src/app/page.tsx`:

```typescript
import AboutSection from "@/components/home/AboutSection";
import PopularDestinations from "@/components/home/PopularDestinations";
// ... other imports

export default function Home() {
  return (
    <main>
      <TopBar />
      <Navbar />
      <HeroSection />
      <ValueBadges />
      <AboutSection />         {/* Add new sections */}
      <PopularDestinations />
      {/* ... more sections */}
    </main>
  );
}
```

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in `.next/` folder.

### Test Production Build Locally

```bash
npm start
```

Visit: http://localhost:3000

### Deploy to Vercel (Recommended)

1. **Create account**: [vercel.com](https://vercel.com)
2. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```
3. **Deploy**:
   ```bash
   vercel
   ```
4. Follow prompts → Your site will be live!

### Deploy to Netlify

1. **Build**: `npm run build`
2. **Upload** `.next/` folder to Netlify
3. **Configure**: Build command: `npm run build`, Publish directory: `.next`

### Deploy to Your Own Server

1. **Build**: `npm run build`
2. **Copy files** to server
3. **Install Node.js** on server
4. **Run**: `npm start`
5. **Use PM2** (recommended):
   ```bash
   npm install -g pm2
   pm2 start npm --name "PrimeCarbar" -- start
   ```

## 🔍 Troubleshooting

### Issue: "Module not found" errors

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Styles not loading

**Solution**:
```bash
npm run build
rm -rf .next
npm run dev
```

### Issue: Images not loading

**Solution**:
- Check image URLs are valid
- Update `next.config.mjs` with your image domains:

```javascript
const nextConfig = {
  images: {
    domains: ['your-cdn-domain.com', 'images.unsplash.com'],
  },
};
```

### Issue: Port 3000 already in use

**Solution**:
```bash
npm run dev -- -p 3001
```
(Uses port 3001 instead)

## 📚 Additional Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **TypeScript**: https://www.typescriptlang.org/docs/

## ✅ Checklist

Before going live:

- [ ] Update all `themeConfig` with your brand details
- [ ] Replace demo images with your own
- [ ] Add your destinations data
- [ ] Add your tour packages
- [ ] Add customer testimonials
- [ ] Update social media links
- [ ] Test all pages on mobile, tablet, desktop
- [ ] Test language switching (EN/DE/FR)
- [ ] Test currency conversion (USD/EUR/LKR)
- [ ] Add Google Analytics (optional)
- [ ] Set up Firebase (optional)
- [ ] Configure SEO metadata
- [ ] Test contact forms
- [ ] Set up booking system integration
- [ ] Deploy to production

## 🎉 You're Ready!

Your PrimeCarbar tourism website is now set up and ready to customize. The modular architecture makes it easy to rebrand for any client by simply editing configuration files.

**Need Help?** Check the main [README.md](README.md) for detailed component documentation.

---

**Happy Building! 🚀**
