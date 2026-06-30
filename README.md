# PrimeCarbar - Premium Digital Tourism Website

A fully modular, production-ready tourism website built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Firebase**.

## 🎨 Brand Identity

- **Brand Name**: PrimeCarbar
- **Primary Color**: Forest Green (#4a7c59)
- **Theme**: Professional, eye-catching green theme representing nature and adventure

## ✨ Key Features

### 🏗️ Architecture
- **Centralized Theme Configuration** - Change entire website theme from one file
- **Internationalization (i18n)** - Support for English (EN), German (DE), and French (FR)
- **Currency Converter** - USD, EUR, LKR with real-time conversion
- **Modular Component Structure** - Highly reusable and scalable
- **Type-Safe** - Full TypeScript implementation

### 🎨 UI/UX Features
- **Glassmorphic Navigation** - Modern blur effect navbar
- **Cinematic Hero Section** - Ken-Burns effect image slider
- **Smart Booking Widget** - Destination, date, and tour type search
- **Neomorphic Cards** - Premium 3D card effects
- **Claymorphic Buttons** - Interactive 3D button styles
- **Animated Underlines** - Smooth hover effects
- **Bento Grid Layouts** - Modern masonry-style grids
- **Parallax Scrolling** - Depth-based scroll effects
- **Responsive Design** - Mobile, tablet, and desktop optimized

### 📦 Included Components
- ✅ Top Bar with social media links, contact info, currency & language selectors
- ✅ Glassmorphic Navbar with dropdown menus
- ✅ Hero Section with image slider & smart search widget
- ✅ Value Badges (Sri Lanka, Maldives, Combined packages)
- 🔄 About Section (In Progress)
- 🔄 Popular Destinations Grid
- 🔄 Maldives Banner with Parallax
- 🔄 Tour Packages Carousel
- 🔄 Video Gallery with Lightbox
- 🔄 Testimonials Carousel
- 🔄 Comprehensive Footer
- 🔄 Tour Details Page with Timeline
- 🔄 Destination Pages

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Run Development Server**
```bash
npm run dev
```

3. **Open Browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
tourism/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── layout.tsx            # Root layout with providers
│   │   ├── page.tsx              # Home page
│   │   └── globals.css           # Global styles & animations
│   ├── components/               # React components
│   │   ├── navigation/
│   │   │   ├── TopBar.tsx        # Top header bar
│   │   │   └── Navbar.tsx        # Main navigation
│   │   └── home/
│   │       ├── HeroSection.tsx   # Hero with slider
│   │       └── ValueBadges.tsx   # Service badges
│   ├── config/                   # Configuration files
│   │   ├── themeConfig.ts        # ⭐ Theme customization hub
│   │   ├── localization.ts       # i18n translations
│   │   ├── destinations.ts       # Destinations data
│   │   ├── packages.ts           # Tour packages data
│   │   └── testimonials.ts       # Customer reviews data
│   └── contexts/                 # React Context providers
│       ├── LanguageContext.tsx   # Language state management
│       └── CurrencyContext.tsx   # Currency state management
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── next.config.mjs               # Next.js configuration
```

## 🎨 Customizing for Your Brand

### Change Brand Identity (Single File Update!)

Edit `src/config/themeConfig.ts`:

```typescript
export const themeConfig = {
  brandName: "YourBrandName",    // Change brand name
  tagline: "YOUR TAGLINE",       // Change tagline

  colors: {
    primary: "#4a7c59",          // Main color
    secondary: "#84b59f",        // Accent color
    darkBg: "#1c2e24",           // Dark backgrounds
    // ... other colors
  },

  contact: {
    hotline: "+94 XXX XXX XXX",  // Your phone
    email: "info@yourbrand.com", // Your email
    address: "Your Address",     // Your address
  },

  social: {
    facebook: "https://...",     // Your social links
    instagram: "https://...",
    // ... other social links
  },
};
```

### Add/Edit Translations

Edit `src/config/localization.ts`:

```typescript
export const translations = {
  EN: {
    nav: {
      home: "Home",
      // ... add your text
    },
    // ... more sections
  },
  DE: { /* German translations */ },
  FR: { /* French translations */ },
};
```

### Add Destinations

Edit `src/config/destinations.ts`:

```typescript
export const destinations: Destination[] = [
  {
    id: "your-destination",
    name: "Your Destination",
    tagline: "Catchy tagline",
    description: "Full description...",
    images: ["url1", "url2", "url3", "url4"],
    category: "cultural", // or beach, adventure, etc.
    placesCount: 15,
    featured: true,
    highlights: ["Highlight 1", "Highlight 2"],
  },
  // ... more destinations
];
```

### Add Tour Packages

Edit `src/config/packages.ts`:

```typescript
export const tourPackages: TourPackage[] = [
  {
    id: "your-tour",
    title: "Amazing Tour",
    duration: { days: 7, nights: 6 },
    price: { from: 899, currency: "USD" },
    // ... complete package details
  },
];
```

## 🎨 Color Theme System

The entire website uses a centralized color system. All components read colors from `themeConfig`. Changing colors in one place updates the entire site instantly!

### Current Color Palette

- **Primary**: `#4a7c59` (Forest Green)
- **Secondary**: `#84b59f` (Light Green)
- **Accent**: `#a3c9a8` (Soft Green)
- **Dark BG**: `#1c2e24` (Deep Dark)
- **Light BG**: `#f7f9f8` (Off White)

### Custom Animations

Pre-built animations available via Tailwind classes:

```tsx
// Fade in from bottom
<div className="animate-fade-in">...</div>

// Slide in from left
<div className="animate-slide-in">...</div>

// Glow pulse effect
<div className="animate-glow-pulse">...</div>

// Ken Burns zoom effect
<div className="animate-ken-burns">...</div>
```

### Custom Utility Classes

```css
/* Glassmorphism */
.glassmorphic { }
.glassmorphic-dark { }

/* Neomorphism */
.neomorphic { }
.neomorphic-inset { }

/* Claymorphic Button */
.claymorphic { }

/* Effects */
.glow-green { }
.gradient-overlay { }
.animated-underline { }
.floating { }
.pulse-glow { }
```

## 🌍 Internationalization (i18n)

The website supports client-side language switching:

```tsx
// In any component:
import { useLanguage } from "@/contexts/LanguageContext";

function MyComponent() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div>
      <h1>{t.hero.title}</h1>
      <button onClick={() => setLanguage("DE")}>Deutsch</button>
    </div>
  );
}
```

## 💱 Currency Converter

Real-time price conversion across currencies:

```tsx
import { useCurrency } from "@/contexts/CurrencyContext";

function PriceDisplay() {
  const { currency, setCurrency, convertPrice } = useCurrency();
  const { amount, symbol } = convertPrice(899); // Convert $899

  return <p>{symbol}{amount}</p>; // Shows: $899, €827, or Rs287,680
}
```

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large */
2xl: 1536px /* 2X Extra large */
```

## 🔥 Firebase Integration (Optional)

To add Firebase (authentication, database, storage):

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)

2. Create `src/lib/firebase.ts`:

```typescript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  // ... other config
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

3. Add environment variables to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Deploy!

### Other Platforms

```bash
npm run build
npm start
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Firebase (optional)
- **Carousel**: Embla Carousel
- **Deployment**: Vercel recommended

## 📄 License

This project is proprietary. All rights reserved.

## 🤝 Support

For questions or support, contact: [Your Contact Info]

---

**Built with ❤️ for the modern travel industry**


npx firebase-tools deploy --project primecarbar-dce43
