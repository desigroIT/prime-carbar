import { Language } from "./localization";

export interface TourPackage {
  id: string;
  title: string;
  slug: string;
  destinations: string[];
  duration: {
    days: number;
    nights: number;
  };
  price: {
    from: number;
    currency: string;
  };
  rating: number;
  reviews: number;
  description: string;
  images: string[];
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: DayItinerary[];
  category: string;
  featured?: boolean;
  notes?: string[];
  isService?: boolean;
  href?: string;
  localized?: {
    [key in Exclude<Language, "EN">]?: {
      title?: string;
      description?: string;
      highlights?: string[];
      included?: string[];
      excluded?: string[];
      itinerary?: {
        day: number;
        title?: string;
        description?: string;
        places?: string[];
        accommodation?: string;
        meals?: string;
        driveTime?: string;
      }[];
      notes?: string[];
    };
  };
}

export interface DayItinerary {
  day: number;
  title: string;
  description: string;
  places: string[];
  accommodation?: string;
  meals?: string;
  driveTime?: string;
  images?: string[];
}

export const tourPackages: TourPackage[] = [
  {
    id: "mini-sri-lanka-tour",
    title: "Mini Sri Lanka Tour",
    slug: "mini-sri-lanka-tour",
    destinations: ["Kandy", "Nuwara Eliya", "Ella", "Udawalawa", "Galle", "Unawatuna"],
    duration: {
      days: 5,
      nights: 4,
    },
    price: {
      from: 599,
      currency: "USD",
    },
    rating: 4.8,
    reviews: 112,
    description: "Explore the best of Sri Lanka in 5 days! Visit the cultural hub of Kandy, the cool tea country of Nuwara Eliya, the scenic hills of Ella, Udawalawe's wildlife, and the historic Galle Dutch Fort.",
    images: [
      "/packages/MiniSriLanka/day1.jpg",
      "/packages/MiniSriLanka/day2.jpeg",
      "/packages/MiniSriLanka/day3.jpg",
      "/packages/MiniSriLanka/day4.png",
      "/packages/MiniSriLanka/day5.jpeg"
    ],
    highlights: [
      "Pinnawala Elephant Orphanage",
      "Herbal & Spice Garden session",
      "Arts, Crafts, and Batik Factory",
      "Witness Kandy Cultural Dance Show",
      "Tea Estate & Factory Tour with tasting",
      "Ramboda Falls & Kandy View Point",
      "Pink Post Office & Lake Gregory",
      "Little Adam's Peak & Nine Arch Bridge",
      "Udawalawa Jeep Safari & Transit Home",
      "Galle Dutch Fort Walking Tour",
      "Stilt Fishing & Turtle Hatchery"
    ],
    included: [
      "Accommodation at star class Hotel with BB basis",
      "Transportation with Air conditioned car / Van / Mini coach / Coach appropriately",
      "Parking , Insurance and expressway toll fee , taxes",
      "Entrance fees and Tickets , Safari jeeps, Boats, Tuk tuk as mentioned in the Itinerary",
      "Guided Tour English or Other Language speaking National Guide / Chauffer Guide / Chauffer – with meals and Accommodation",
      "Provide 1 L of drinking water per pax per day"
    ],
    excluded: [
      "Air Tickets and Visa fees",
      "Meals , refreshments and drinks",
      "Special attractions and activities",
      "Any expenses related to personal",
      "Special Service / Activities ) Transportation and Entrance fees not mentioned in the itinerary",
      "Gifts, Tips and gratitude"
    ],
    itinerary: [
      {
        day: 1,
        title: "Kandy and Pinnawala",
        description: "Meet and Greet at Arrival Lobby of the Colombo airport, transfer to Kandy Via Pinnawala. Enroute visit Herbal and Spice garden with introductory session. Explore the Pinnawala Elephant Orphanage, visit an Arts and Crafts & Batik factory, and witness a Kandy Cultural Dance show in the evening.",
        places: ["Colombo Airport", "Pinnawala Elephant Orphanage", "Batik Factory", "Herbal Garden", "Cultural Dance Show"],
        accommodation: "Hotel in Kandy",
        meals: "Breakfast (BB basis)",
        driveTime: "3.5 hours",
        images: ["/packages/MiniSriLanka/day1.jpg"]
      },
      {
        day: 2,
        title: "Nuwara Eliya – Little England",
        description: "Transfer to Nuwara Eliya – Little England. Enroute visit Tea estates and a Tea factory with leaf-to-cup tea tasting. Explore the Temple of the Tooth Relic, Ramboda Waterfall, Kandy view point, and take a city walk visiting the Pink Post office and Lake Gregory.",
        places: ["Temple of the Tooth Relic", "Ramboda Waterfall", "Kandy View Point", "Pink Post Office", "Gregory Lake"],
        accommodation: "Hotel/Guest house in Nuwara Eliya",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/MiniSriLanka/day2.jpeg"]
      },
      {
        day: 3,
        title: "Ella - Chilling in comfort climate",
        description: "Transfer to Ella via Bandarawela. Enroute explore the local vegetable and fruit market. Explore Little Adam's Peak, experience the Ravana Zip Line, walk on the Nine Arch Bridge, and enjoy a short scenic train ride.",
        places: ["Bandarawela Market", "Little Adam's Peak", "Ravana Zip Line", "Nine Arch Bridge", "Scenic Train Ride"],
        accommodation: "Hotel/Guest house in Ella",
        meals: "Breakfast (BB basis)",
        driveTime: "2 hours",
        images: ["/packages/MiniSriLanka/day3.jpg"]
      },
      {
        day: 4,
        title: "Transfer to Udawalawa",
        description: "Transfer to Udawalawa. Explore the Elephant Transit Home to witness baby elephant milk feeding, followed by a thrilling 4x4 Jeep Safari tour in Udawalawa National Park.",
        places: ["Udawalawa National Park", "Elephant Transit Home"],
        accommodation: "Hotel/Guest house in Udawalawa",
        meals: "Breakfast (BB basis)",
        driveTime: "3.5 hours",
        images: ["/packages/MiniSriLanka/day4.png"]
      },
      {
        day: 5,
        title: "Galle / Unawatuna",
        description: "Transfer to Galle / Unawatuna. Enroute explore Galle Dutch Fort / Galle Old City (UNESCO World Heritage Site). Witness stilt fishing, visit a Turtle Hatchery, see the Japanese Peace Pagoda, and go on a walking tour of Galle Dutch Fort. Tour ending at Galle or Unawatuna for your beach rest.",
        places: ["Galle Dutch Fort", "Stilt Fishing", "Turtle Hatchery", "Japanese Peace Pagoda", "Galle Old City"],
        accommodation: "Tour ends at Galle or Unawatuna",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/MiniSriLanka/day5.jpeg"]
      }
    ],
    category: "combined",
    featured: true,
    notes: [
      "We can arrange the tour with a National Guide/ Chauffer Guide or Chauffer with their meals and accommodation with Transportation in Air conditioned vehicle",
      "Yes, we are ready to arrange a fully customised tour to match your expectations"
    ]
  },
  {
    id: "ultimate-sri-lanka-highlights",
    title: "The Ultimate Sri Lanka Highlights Tour",
    slug: "ultimate-sri-lanka-highlights",
    destinations: ["Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Udawalawa", "Galle", "Colombo"],
    duration: {
      days: 7,
      nights: 6,
    },
    price: {
      from: 899,
      currency: "USD",
    },
    rating: 4.9,
    reviews: 156,
    description: "Experience the ultimate highlights of Sri Lanka in 7 days! Discover the rock fortress of Sigiriya, the cultural capital of Kandy, Nuwara Eliya's tea country, Ella's scenic hills, Udawalawa's wildlife safari, Galle Fort, and a boat safari on the Madu River before ending in Colombo.",
    images: [
      "/packages/UltimateSriLanka/day1.jpg",
      "/packages/UltimateSriLanka/day2.jpeg",
      "/packages/UltimateSriLanka/day3.jpg",
      "/packages/UltimateSriLanka/day4.jpg",
      "/packages/UltimateSriLanka/day5.png",
      "/packages/UltimateSriLanka/day6.jpeg",
      "/packages/UltimateSriLanka/day7.jpeg"
    ],
    highlights: [
      "Sigiriya Lion Rock UNESCO site",
      "Pinnawala Elephant Orphanage",
      "Dambulla Cave Temple visit",
      "Temple of the Tooth Relic Kandy",
      "Herbal & Spice Garden session",
      "Tea Estate & Factory tasting",
      "Little Adam's Peak & Nine Arch Bridge",
      "Udawalawa Jeep Safari & Transit Home",
      "Galle Dutch Fort Walking Tour",
      "Madu River boat safari & Cinnamon Garden",
      "Stilt Fishing & Turtle Hatchery",
      "Colombo City Tour & Airport drop"
    ],
    included: [
      "Accommodation at star class Hotel with BB basis",
      "Transportation with Air conditioned car / Van / Mini coach / Coach appropriately",
      "Parking , Insurance and expressway toll fee , taxes",
      "Entrance fees and Tickets , Safari jeeps, Boats, Tuk tuk as mentioned in the Itinerary",
      "Guided Tour English or Other Language speaking National Guide / Chauffer Guide / Chauffer – with meals and Accommodation",
      "Provide 1 L of drinking water per pax per day"
    ],
    excluded: [
      "Air Tickets and Visa fees",
      "Meals , refreshments and drinks",
      "Special attractions and activities",
      "Any expenses related to personal",
      "Special Service / Activities ) Transportation and Entrance fees not mentioned in the itinerary",
      "Gifts, Tips and gratitude"
    ],
    itinerary: [
      {
        day: 1,
        title: "Sigiriya",
        description: "Meet and Greet at Arrival Lobby of the Colombo airport, transfer to Sigiriya via Pinnawala. Enroute visit Pinnawala Elephant Orphanage. In the evening, witness a Kandy/Sigiriya Cultural Dance show.",
        places: ["Colombo Airport", "Pinnawala Elephant Orphanage", "Sigiriya"],
        accommodation: "Hotel in Sigiriya",
        meals: "Breakfast (BB basis)",
        driveTime: "4 hours",
        images: ["/packages/UltimateSriLanka/day1.jpg"]
      },
      {
        day: 2,
        title: "Kandy",
        description: "Transfer to Kandy. Enroute visit Herbal and Spice garden with introductory session. Explore the Sigiriya Lion Rock (UNESCO World Heritage Site), Dambulla Cave Temple, Arts and Crafts & Batik factory, and visit a Gem museum and lapidary.",
        places: ["Sigiriya Lion Rock", "Dambulla Cave Temple", "Spice Garden", "Batik Factory", "Gem Museum", "Kandy"],
        accommodation: "Hotel in Kandy",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/UltimateSriLanka/day2.jpeg"]
      },
      {
        day: 3,
        title: "Nuwara Eliya – Little England",
        description: "Transfer to Nuwara Eliya – Little England. Enroute visit Tea estates and a Tea factory with leaf-to-cup tea tasting. Explore the Temple of the Tooth Relic, Ramboda Waterfall, Kandy view point, and take a city walk visiting the Pink Post office and Lake Gregory.",
        places: ["Temple of the Tooth Relic", "Ramboda Waterfall", "Kandy View Point", "Pink Post Office", "Gregory Lake"],
        accommodation: "Hotel/Guest house in Nuwara Eliya",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/UltimateSriLanka/day3.jpg"]
      },
      {
        day: 4,
        title: "Ella - Chilling in comfort climate",
        description: "Transfer to Ella via Bandarawela. Enroute explore the local vegetable and fruit market. Explore Little Adam's Peak, experience the Ravana Zip Line, walk on the Nine Arch Bridge, and enjoy a short scenic train ride.",
        places: ["Bandarawela Market", "Little Adam's Peak", "Ravana Zip Line", "Nine Arch Bridge", "Scenic Train Ride"],
        accommodation: "Hotel/Guest house in Ella",
        meals: "Breakfast (BB basis)",
        driveTime: "2 hours",
        images: ["/packages/UltimateSriLanka/day4.jpg"]
      },
      {
        day: 5,
        title: "Transfer to Udawalawa",
        description: "Transfer to Udawalawa. Explore the Elephant Transit Home to witness baby elephant milk feeding, followed by a thrilling 4x4 Jeep Safari tour in Udawalawa National Park.",
        places: ["Udawalawa National Park", "Elephant Transit Home"],
        accommodation: "Hotel/Guest house in Udawalawa",
        meals: "Breakfast (BB basis)",
        driveTime: "3.5 hours",
        images: ["/packages/UltimateSriLanka/day5.png"]
      },
      {
        day: 6,
        title: "Galle / Unawatuna",
        description: "Transfer to Galle / Unawatuna. Enroute explore Galle Dutch Fort / Galle Old City (UNESCO World Heritage Site). Witness stilt fishing, visit a Turtle Hatchery, see the Japanese Peace Pagoda, and go on a walking tour of Galle Dutch Fort.",
        places: ["Galle Dutch Fort", "Stilt Fishing", "Turtle Hatchery", "Japanese Peace Pagoda", "Galle Old City"],
        accommodation: "Hotel/Guest house in Galle or Unawatuna",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/UltimateSriLanka/day6.jpeg"]
      },
      {
        day: 7,
        title: "Colombo",
        description: "Transfer to Colombo. Enroute explore Madu River boat safari. Visit a Moonstone mine and lapidary, take a boat safari along Madu River, check out a Cinnamon Garden and processing, and enjoy a Colombo City Tour. Tour ends in Colombo or drop off at the Airport.",
        places: ["Madu River Safari", "Moonstone Mine", "Cinnamon Garden", "Colombo City Tour", "Colombo Airport"],
        accommodation: "Tour ends / Airport drop",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/UltimateSriLanka/day7.jpeg"]
      }
    ],
    category: "combined",
    featured: true,
    notes: [
      "We can arrange the tour with a National Guide/ Chauffer Guide or Chauffer with their meals and accommodation with Transportation in Air conditioned vehicle",
      "Yes, we are ready to arrange a fully customised tour to match your expectations"
    ]
  },
  {
    id: "glimpse-of-history-culture",
    title: "The Glimpse of History & Culture Tour",
    slug: "glimpse-of-history-culture",
    destinations: ["Sigiriya", "Polonnaruwa", "Kandy", "Colombo", "Negombo"],
    duration: {
      days: 5,
      nights: 4,
    },
    price: {
      from: 499,
      currency: "USD",
    },
    rating: 4.7,
    reviews: 85,
    description: "Immerse yourself in the rich history and culture of Sri Lanka. Discover the ancient kingdoms of Polonnaruwa and Sigiriya, witness elephants in Minneriya, and explore the spiritual capital of Kandy.",
    images: [
      "/packages/GlimpseofHistory/day1.jpeg",
      "/packages/GlimpseofHistory/day2.jpg",
      "/packages/GlimpseofHistory/day3.jpg",
      "/packages/GlimpseofHistory/day4.jpeg",
      "/packages/GlimpseofHistory/day5.jpg"
    ],
    highlights: [
      "Sigiriya Lion Rock UNESCO site",
      "Pinnawala Elephant Orphanage",
      "Polonnaruwa Ancient City ruins",
      "Minneriya National Park wildlife",
      "Sigiriya Village Tour & Authentic Lunch",
      "Witness Cultural Dance show",
      "Dambulla Cave Temple visit",
      "Temple of the Tooth Relic Kandy",
      "Peradeniya Royal Botanical Garden",
      "Colombo City Tour & Negombo"
    ],
    included: [
      "Accommodation at star class Hotel with BB basis",
      "Transportation with Air conditioned car / Van / Mini coach / Coach appropriately",
      "Parking , Insurance and expressway toll fee , taxes",
      "Entrance fees and Tickets , Safari jeeps, Boats, Tuk tuk as mentioned in the Itinerary",
      "Guided Tour English or Other Language speaking National Guide / Chauffer Guide / Chauffer – with meals and Accommodation",
      "Provide 1 L of drinking water per pax per day"
    ],
    excluded: [
      "Air Tickets and Visa fees",
      "Meals , refreshments and drinks",
      "Special attractions and activities",
      "Any expenses related to personal",
      "Special Service / Activities ) Transportation and Entrance fees not mentioned in the itinerary",
      "Gifts, Tips and gratitude"
    ],
    itinerary: [
      {
        day: 1,
        title: "Sigiriya",
        description: "Meet and Greet at Arrival Lobby of the Colombo airport, transfer to Sigiriya via Pinnawala. Enroute visit Pinnawala Elephant Orphanage. In the evening, witness a Kandy/Sigiriya Cultural Dance show.",
        places: ["Colombo Airport", "Pinnawala Elephant Orphanage", "Sigiriya"],
        accommodation: "Hotel in Sigiriya or Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "4 hours",
        images: ["/packages/GlimpseofHistory/day1.jpeg"]
      },
      {
        day: 2,
        title: "Polonnaruwa",
        description: "Transfer to Polonnaruwa. Explore the Polonnaruwa ancient city (the 2nd Kingdom of Sri Lanka) and take a wild life jeep safari in Minneriya National Park to spot majestic elephant herds.",
        places: ["Polonnaruwa Ancient City", "Minneriya National Park", "Habarana"],
        accommodation: "Hotel in Sigiriya or Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "1.5 hours",
        images: ["/packages/GlimpseofHistory/day2.jpg"]
      },
      {
        day: 3,
        title: "Sigiriya",
        description: "Climb the magnificent Sigiriya Lion Rock Fortress (UNESCO World Heritage Site). Take a local Village tour followed by an authentic traditional Sri Lankan lunch. Witness a Cultural Show and visit the Gem Museum and Lapidary.",
        places: ["Sigiriya Lion Rock", "Village Tour", "Authentic Sri Lankan Lunch", "Cultural Show", "Gem Museum"],
        accommodation: "Hotel in Sigiriya or Habarana",
        meals: "Breakfast (BB basis), Lunch (Village lunch)",
        driveTime: "Local",
        images: ["/packages/GlimpseofHistory/day3.jpg"]
      },
      {
        day: 4,
        title: "Kandy",
        description: "Transfer to Kandy. Enroute visit Herbal and Spice garden with an introductory session. Explore Arts and Crafts & Batik factories, visit Dambulla Cave Temple, pay respects at the Temple of the Tooth Relic, and enjoy a Kandy city walking tour.",
        places: ["Dambulla Cave Temple", "Spice Garden", "Batik Factory", "Temple of the Tooth Relic", "Kandy City Walk"],
        accommodation: "Hotel in Kandy",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: ["/packages/GlimpseofHistory/day4.jpeg"]
      },
      {
        day: 5,
        title: "Colombo or Negombo",
        description: "Transfer to Colombo or Negombo. Enroute explore the Royal Botanical Garden at Peradeniya. Enjoy a Colombo City Tour. Tour ends in Colombo or Negombo, or drop off at the Airport.",
        places: ["Royal Botanical Garden Peradeniya", "Colombo City Tour", "Negombo", "Colombo Airport"],
        accommodation: "Tour ends / Airport drop",
        meals: "Breakfast (BB basis)",
        driveTime: "3 hours",
        images: ["/packages/GlimpseofHistory/day5.jpg"]
      }
    ],
    category: "cultural",
    featured: true,
    notes: [
      "We can arrange the tour with a National Guide/ Chauffer Guide or Chauffer with their meals and accommodation with Transportation in Air conditioned vehicle",
      "Yes, we are ready to arrange a fully customised tour to match your expectations"
    ]
  }
];

export interface ServicePackage {
  id: string;
  title: string;
  slug: string;
  destinations: string[];
  duration: {
    days: number;
    nights: number;
  };
  price: {
    from: number;
    currency: string;
  };
  rating: number;
  reviews: number;
  description: string;
  images: string[];
  isService: boolean;
  href: string;
  localized?: {
    [key in Exclude<Language, "EN">]?: {
      title?: string;
      description?: string;
    };
  };
}

export const servicePackages: ServicePackage[] = [
  {
    id: "airport-transfers-service",
    title: "Private Airport Transfers",
    slug: "airport-transfers",
    destinations: ["CMB Airport", "Colombo City", "Bentota", "Hikkaduwa", "Galle", "Mirissa"],
    duration: { days: 1, nights: 0 },
    price: { from: 30, currency: "USD" },
    rating: 4.9,
    reviews: 218,
    description: "Stress-free, seamless, and timely private transfers to/from Bandaranaike International Airport (CMB) with premium A/C comfort, safety, and fixed pre-calculated pricing.",
    images: [
      "/packages/privateAirPortTransfers/private-airport-transfers.png"
    ],
    isService: true,
    href: "/services/airport-transfers"
  },
  {
    id: "day-excursions-service",
    title: "Day Excursions",
    slug: "day-excursions",
    destinations: ["Sigiriya", "Kandy", "Galle Fort", "Bentota River Safari", "Pinnawala"],
    duration: { days: 1, nights: 0 },
    price: { from: 45, currency: "USD" },
    rating: 4.8,
    reviews: 165,
    description: "Explore the ancient cultural triangle, golden southern beaches, and elephant sanctuaries of Sri Lanka on our professionally guided single-day private tours.",
    images: [
      "/packages/DayExcursions/image1.jpg",
      "/packages/DayExcursions/image2.jpg",
      "/packages/DayExcursions/image3.jpg",
      "/packages/DayExcursions/image4.jpg",
      "/packages/DayExcursions/image5.jpg",
      "/packages/DayExcursions/image6.jpeg",
      "/packages/DayExcursions/image7.jpeg"
    ],
    isService: true,
    href: "/services/day-excursions"
  },
  {
    id: "shore-excursions-service",
    title: "Shore Excursions",
    slug: "shore-excursions",
    destinations: ["Galle Port", "Colombo Port", "Dutch Fort Galle", "Colombo City Tour"],
    duration: { days: 1, nights: 0 },
    price: { from: 55, currency: "USD" },
    rating: 4.9,
    reviews: 134,
    description: "Specially curated private day tours for cruise ship passengers docking at Galle and Colombo harbor. Experience local highlights with guaranteed on-time ship return.",
    images: [
      "/packages/ShoreExcursions/image1.jpg",
      "/packages/ShoreExcursions/image2.jpg",
      "/packages/ShoreExcursions/image3.jpg",
      "/packages/ShoreExcursions/image4.jpg",
      "/packages/ShoreExcursions/image5.jpeg",
      "/packages/ShoreExcursions/image6.jpeg",
      "/packages/ShoreExcursions/image7.jpeg",
      "/packages/ShoreExcursions/image8.jpeg",
      "/packages/ShoreExcursions/image9.jpeg",
      "/packages/ShoreExcursions/image10.jpg",
      "/packages/ShoreExcursions/image11.jpg",
      "/packages/ShoreExcursions/image12.jpeg"
    ],
    isService: true,
    href: "/services/shore-excursions"
  }
];
