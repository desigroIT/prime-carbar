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
  },
  {
    id: "pearl-of-the-indian-ocean-odyssey",
    title: "The Pearl of the Indian Ocean Odyssey",
    slug: "the-pearl-of-the-indian-ocean-odyssey",
    destinations: ["Sigiriya", "Polonnaruwa", "Kandy", "Nuwara Eliya", "Ella", "Haputale", "Udawalawa", "Galle", "Colombo"],
    duration: {
      days: 10,
      nights: 9,
    },
    price: {
      from: 1299,
      currency: "USD",
    },
    rating: 4.9,
    reviews: 142,
    description: "Embark on an unforgettable 10-day journey covering the ultimate wonders of Sri Lanka. From historical heritage sites and lush hills to wildlife safaris and pristine beaches.",
    images: [
      "/packages/Indian-Ocean-Odyssey/Day9/images.jpeg",
      "/packages/Indian-Ocean-Odyssey/Day6/Nine-Arch-Bridge-Sri-Lanka.jpg",
      "/packages/Indian-Ocean-Odyssey/Day9/20160216-Galle-Old-town-Tor-P1250058.jpg"
    ],
    highlights: [
      "Sigiriya Lion Rock UNESCO site",
      "Pinnawala Elephant Orphanage",
      "Polonnaruwa Ancient City ruins",
      "Wildlife Safari in Minneriya & Udawalawa",
      "Dambulla Cave Temple",
      "Temple of the Sacred Tooth Relic Kandy",
      "Ramboda Waterfall & Gregory Lake",
      "Scenic Train Ride & Lipton's Seat",
      "Galle Dutch Fort Walking Tour & Stilt Fishing",
      "Madu River Boat Safari & Colombo City Tour"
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
        title: "Colombo to Sigiriya",
        description: "Meet and Greet at Arrival Lobby of the Colombo airport, transfer to Sigiriya via Pinnawala. Enroute visit Pinnawala Elephant Orphanage. Witness a Cultural Dance show in the evening. Overnight stay at a Hotel in Sigiriya / Habarana.",
        places: ["Colombo Airport", "Pinnawala Elephant Orphanage", "Cultural Dance Show", "Sigiriya"],
        accommodation: "Hotel in Sigiriya / Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "4 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day1/210372174.jpg",
          "/packages/Indian-Ocean-Odyssey/Day1/cropped-Udawalawe-Elephant-Transfer-Home.jpg",
          "/packages/Indian-Ocean-Odyssey/Day1/images copy.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day1/images.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day1/maxresdefault.jpg"
        ]
      },
      {
        day: 2,
        title: "Sigiriya Lion Rock and Pidurangala climbing",
        description: "Explore the Sigiriya Lion Rock Fortress (UNESCO World Heritage Site). Experience a village tour followed by an authentic traditional Sri Lankan lunch. In the afternoon, climb the Pidurangala Rock for a stunning panoramic view. Overnight stay at a Hotel in Sigiriya / Habarana.",
        places: ["Sigiriya Lion Rock", "Village Tour", "Authentic Sri Lankan Lunch", "Pidurangala Rock"],
        accommodation: "Hotel in Sigiriya / Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "Local",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day2/sigiriya-lion-rock.webp",
          "/packages/Indian-Ocean-Odyssey/Day2/Jellie+view+Sigiriya+from+Pidurangala+Rock.webp",
          "/packages/Indian-Ocean-Odyssey/Day2/Sigiriya38-819x1024.jpg",
          "/packages/Indian-Ocean-Odyssey/Day2/Village_Tour_In_Sri_Lanka_071.jpg"
        ]
      },
      {
        day: 3,
        title: "Polonnaruwa Ancient City & Wildlife Safari",
        description: "Transfer to Polonnaruwa. Explore the Polonnaruwa ancient city (the 2nd Kingdom of Sri Lanka). In the afternoon, take a wildlife jeep safari in Minneriya National Park to spot majestic elephant herds. Overnight stay at a Hotel in Sigiriya / Habarana.",
        places: ["Polonnaruwa Ancient City", "Minneriya National Park"],
        accommodation: "Hotel in Sigiriya / Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "1.5 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day3/Amazing-ruins-and-temples-to-explore-in-the-Ancient-City-of-Polonnaruwa.jpg",
          "/packages/Indian-Ocean-Odyssey/Day3/c8.jpg",
          "/packages/Indian-Ocean-Odyssey/Day3/images (1).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day3/images.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day3/minneriya-safari-18.jpg"
        ]
      },
      {
        day: 4,
        title: "Sigiriya to Kandy via Dambulla",
        description: "Transfer to Kandy. Enroute visit Dambulla Cave Temple and a Herbal and Spice garden with an introductory session. Also visit an Arts and Crafts & Batik factory, Gem museum & lapidary, and a Hindu Temple in Matale.",
        places: ["Dambulla Cave Temple", "Spice Garden", "Batik Factory", "Gem Museum", "Matale Hindu Temple"],
        accommodation: "Hotel in Kandy",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day4/gallery_Dambulla(1).jpg",
          "/packages/Indian-Ocean-Odyssey/Day4/Matale-The-Muthumariamman-Hindu-Temple-1.jpg",
          "/packages/Indian-Ocean-Odyssey/Day4/the-immaculate-herb-and.jpg",
          "/packages/Indian-Ocean-Odyssey/Day4/1.png",
          "/packages/Indian-Ocean-Odyssey/Day4/b381847-8ef3-dd7d-ce53-df64a26472_Cover.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day4/images (1).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day4/images.jpeg"
        ]
      },
      {
        day: 5,
        title: "Kandy to Nuwara Eliya",
        description: "Explore the Temple of the Tooth Relic, Ramboda Waterfall, and Kandy view point. Then transfer to Nuwara Eliya (Little England) visiting tea estates and a tea factory with tea tasting. Enjoy a city walk to the Pink Post Office and Lake Gregory. Overnight stay in Nuwara Eliya.",
        places: ["Temple of the Tooth Relic", "Ramboda Waterfall", "Kandy View Point", "Gregory Lake", "Pink Post Office"],
        accommodation: "Hotel/Guest house in Nuwara Eliya",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day5/Dalada-Maligava-tooth-Buddha-Sri-Lanka-Kandy.webp",
          "/packages/Indian-Ocean-Odyssey/Day5/Ramboda-Falls.jpg",
          "/packages/Indian-Ocean-Odyssey/Day5/b1.jpg",
          "/packages/Indian-Ocean-Odyssey/Day5/images (1).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day5/images copy.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day5/images.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day5/tour_341_7235.webp"
        ]
      },
      {
        day: 6,
        title: "Nuwara Eliya to Ella",
        description: "Transfer to Ella via Bandarawela, exploring the local vegetable and fruit market en route. Explore Little Adam's Peak, experience the Ravana Zip Line, and walk along the Nine Arch Bridge. Overnight stay in Ella.",
        places: ["Vegetable Market", "Little Adam's Peak", "Ravana Zip Line", "Nine Arch Bridge"],
        accommodation: "Hotel/Guest house in Ella",
        meals: "Breakfast (BB basis)",
        driveTime: "2 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day6/Nine-Arch-Bridge-Sri-Lanka.jpg",
          "/packages/Indian-Ocean-Odyssey/Day6/Shoot-new-64-1.jpg",
          "/packages/Indian-Ocean-Odyssey/Day6/Countryside_around_Bandarawela_-_Hill_Country_-_Sri_Lanka_(14141957703).jpg",
          "/packages/Indian-Ocean-Odyssey/Day6/images.jpeg"
        ]
      },
      {
        day: 7,
        title: "Haputale & Lipton's Seat",
        description: "Enjoy a scenic Train Ride to Haputale. Climb to the famous Lipton's Seat for breathtaking panoramic views of the tea plantations. Visit a local Buddhist temple. Overnight stay in Ella.",
        places: ["Scenic Train Ride", "Lipton's Seat", "Buddhist Temple"],
        accommodation: "Hotel/Guest house in Ella",
        meals: "Breakfast (BB basis)",
        driveTime: "Local",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day7/lipton.jpg",
          "/packages/Indian-Ocean-Odyssey/Day7/lovely-tour-lipton-seat.jpg",
          "/packages/Indian-Ocean-Odyssey/Day7/images (1).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day7/images.jpeg"
        ]
      },
      {
        day: 8,
        title: "Ella to Udawalawa",
        description: "Transfer to Udawalawa, visiting Ravana Waterfall en route. Witness baby elephant milk feeding at the Elephant Transit Home, followed by a thrilling Jeep Safari tour in Udawalawa National Park. Overnight stay in Udawalawa.",
        places: ["Ravana Waterfall", "Elephant Transit Home", "Udawalawa National Park"],
        accommodation: "Hotel/Guest house in Udawalawa",
        meals: "Breakfast (BB basis)",
        driveTime: "3 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day8/milk feeding for baby elephants.jpg",
          "/packages/Indian-Ocean-Odyssey/Day8/Jeep-Safari-in-Udawalawe-National-park.jpg",
          "/packages/Indian-Ocean-Odyssey/Day8/f9683ca104bc418e97ce4447d6b33c1d.webp",
          "/packages/Indian-Ocean-Odyssey/Day8/354101837.jpg",
          "/packages/Indian-Ocean-Odyssey/Day8/DSCF1539.webp",
          "/packages/Indian-Ocean-Odyssey/Day8/LK60150200-14-E.webp",
          "/packages/Indian-Ocean-Odyssey/Day8/udawalawe_neel_jeep_safari__udawalawe.jpg"
        ]
      },
      {
        day: 9,
        title: "Udawalawa to Galle & Unawatuna",
        description: "Transfer to Galle and Unawatuna. Experience stilt fishing, visit a Turtle Hatchery, and see the Japanese Peace Pagoda. Enjoy a walking tour of the historic Galle Dutch Fort (UNESCO World Heritage Site). Overnight stay in Galle/Unawatuna.",
        places: ["Stilt Fishing", "Turtle Hatchery", "Japanese Peace Pagoda", "Galle Dutch Fort"],
        accommodation: "Hotel/Guest house in Galle / Unawatuna",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day9/20160216-Galle-Old-town-Tor-P1250058.jpg",
          "/packages/Indian-Ocean-Odyssey/Day9/turtles-in-sri-lanka.webp",
          "/packages/Indian-Ocean-Odyssey/Day9/334613478_20230320173301.jpg",
          "/packages/Indian-Ocean-Odyssey/Day9/ba.jpg",
          "/packages/Indian-Ocean-Odyssey/Day9/images (1).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day9/images (2).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day9/images (3).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day9/images.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day9/shutterstock-560144029_destinationMain_1533723127990.jpeg"
        ]
      },
      {
        day: 10,
        title: "Galle to Colombo & Airport Drop",
        description: "Transfer to Colombo. Enroute visit Moonstone mine & lapidary, and take a Madu River boat safari passing cinnamon gardens. Complete your journey with a Colombo City Tour. Tour ends in Colombo or drop off at the Airport.",
        places: ["Moonstone Mine", "Madu River Safari", "Cinnamon Gardens", "Colombo City Tour"],
        accommodation: "Tour ending or Airport drop",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/Indian-Ocean-Odyssey/Day10/madu-ganga-boat-safari.jpg",
          "/packages/Indian-Ocean-Odyssey/Day10/colombo-sri-lanka-drone-view-1.jpg.webp",
          "/packages/Indian-Ocean-Odyssey/Day10/Madu-River-Baot-Safari-6.jpg",
          "/packages/Indian-Ocean-Odyssey/Day10/aa.jpg",
          "/packages/Indian-Ocean-Odyssey/Day10/images (1).jpeg",
          "/packages/Indian-Ocean-Odyssey/Day10/images.jpeg",
          "/packages/Indian-Ocean-Odyssey/Day10/madu-river-boat.jpg"
        ]
      }
    ],
    category: "combined",
    featured: true,
    notes: [
      "Our Exclusive Service Offerings include: Hiking, Trekking & Cycling, Educational & Pilgrimage Tours, Differently abled & special Needy Tourists, Water Sports and Adventure, Wild Life, Bird & Mammal Watching, Deep Sea Fishing, Meditation, Yoga & Ayurveda, Pottery and Handy Crafts, Meetings & Conferences.",
      "We can arrange the tour with a National Guide/ Chauffer Guide or Chauffer with their meals and accommodation with Transportation in Air conditioned vehicle.",
      "Yes, we are ready to arrange a fully customised tour to match your expectations."
    ]
  },
  {
    id: "glory-of-sri-lanka",
    title: "The Glory of Sri Lanka",
    slug: "the-glory-of-sri-lanka",
    destinations: ["Sigiriya", "Polonnaruwa", "Trincomalee", "Nilaveli", "Anuradhapura", "Kandy", "Nuwara Eliya", "Ella", "Haputale", "Udawalawa", "Galle", "Bentota", "Colombo"],
    duration: {
      days: 15,
      nights: 14,
    },
    price: {
      from: 1899,
      currency: "USD",
    },
    rating: 4.9,
    reviews: 188,
    description: "Experience the grandest 15-day tour covering the historical cultural triangle, pristine Trincomalee beaches, beautiful misty highlands, wildlife national parks, and golden beaches of the south.",
    images: [
      "/packages/The-Glory/Day2/sigiriya-rock-lion-feet.jpg",
      "/packages/The-Glory/Day4/marble-beach.jpg",
      "/packages/The-Glory/Day8/view-from-arthur-s-seat.jpg",
      "/packages/The-Glory/Day12/A-leopard-walks-past-a-jeep-in-Yala-National-Park.webp"
    ],
    highlights: [
      "Sigiriya Lion Rock & Pidurangala Rock climbing",
      "Pinnawala Elephant Orphanage & Cultural Dance Show",
      "Explore Polonnaruwa & Anuradhapura Ancient Cities",
      "Wildlife Jeep Safari in Minneriya & Udawalawa",
      "Koneshwaram Temple, Fort Frederick & Marble Beach in Trincomalee",
      "Snorkeling at Pigeon Island National Park",
      "Dambulla Cave Temple, Spice Garden & Kandy Temple of the Tooth",
      "Horton Plains National Park trek",
      "Scenic Train Ride, Nine Arch Bridge & Lipton's Seat",
      "Galle Dutch Fort, Stilt Fishing & Turtle Hatchery",
      "Madu River boat safari & Bentota water sports",
      "Colombo City Tour"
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
        title: "Colombo to Sigiriya via Pinnawala",
        description: "Meet and Greet at Arrival Lobby of the Colombo airport, transfer to Sigiriya via Pinnawala. Enroute visit Pinnawala Elephant Orphanage. Witness a Cultural Dance show in the evening. Overnight stay at a Hotel in Sigiriya / Habarana.",
        places: ["Colombo Airport", "Pinnawala Elephant Orphanage", "Cultural Dance Show"],
        accommodation: "Hotel in Sigiriya / Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "4 hours",
        images: [
          "/packages/The-Glory/Day1/Sri-Lanka-2017-49_feat-sq.jpg",
          "/packages/The-Glory/Day1/bddf4169500bc6050053c0a14c9d14aac61cf7e00b4f9b0887d6984edf2e.avif",
          "/packages/The-Glory/Day1/c9.jpg",
          "/packages/The-Glory/Day1/images.jpeg",
          "/packages/The-Glory/Day1/pinnawala-elephant-orphanage.jpg",
          "/packages/The-Glory/Day1/shutterstock_2037250805-scaled.jpg"
        ]
      },
      {
        day: 2,
        title: "Sigiriya Lion Rock & Pidurangala climbing",
        description: "Explore the Sigiriya Lion Rock Fortress (UNESCO World Heritage Site). Experience a village tour followed by an authentic traditional Sri Lankan lunch. Climb Pidurangala Rock for a spectacular sunset view. Overnight stay in Sigiriya / Habarana.",
        places: ["Sigiriya Lion Rock", "Village Tour", "Pidurangala Rock"],
        accommodation: "Hotel in Sigiriya / Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "Local",
        images: [
          "/packages/The-Glory/Day2/1e.jpg",
          "/packages/The-Glory/Day2/IMG_7885.jpg.webp",
          "/packages/The-Glory/Day2/images.jpeg",
          "/packages/The-Glory/Day2/pexels-photo-35606851.avif",
          "/packages/The-Glory/Day2/sigiriya-rock-lion-feet.jpg",
          "/packages/The-Glory/Day2/srilanka-57.webp"
        ]
      },
      {
        day: 3,
        title: "Polonnaruwa Ancient City & Wildlife Safari",
        description: "Transfer to Polonnaruwa. Explore the Polonnaruwa ancient city (the 2nd Kingdom of Sri Lanka). In the afternoon, take a wildlife jeep safari in Minneriya National Park to spot majestic elephant herds. Overnight stay in Polonnaruwa.",
        places: ["Polonnaruwa Ancient City", "Minneriya National Park"],
        accommodation: "Hotel in Polonnaruwa",
        meals: "Breakfast (BB basis)",
        driveTime: "1.5 hours",
        images: [
          "/packages/The-Glory/Day3/45.jpg",
          "/packages/The-Glory/Day3/IMG_4167.webp",
          "/packages/The-Glory/Day3/caption (1).jpg",
          "/packages/The-Glory/Day3/caption.jpg",
          "/packages/The-Glory/Day3/polonnaruwa-unesco-ancient-city-and-elephant-safari-adventure-4722.webp"
        ]
      },
      {
        day: 4,
        title: "Polonnaruwa to Trincomalee",
        description: "Transfer to Trincomalee. Enroute visit Kinniya hot water springs. Explore Fort Frederick, Koneshwaram Hindu Temple, and relax at the gorgeous Marble Beach. Overnight stay in Nilaveli / Trincomalee.",
        places: ["Kinniya Hot Springs", "Fort Frederick", "Koneshwaram Temple", "Marble Beach"],
        accommodation: "Hotel in Nilaveli / Trincomalee",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/The-Glory/Day4/Koneswaram-Hindu-Temple.jpg",
          "/packages/The-Glory/Day4/anilana-nilaveli.jpg",
          "/packages/The-Glory/Day4/caption.jpg",
          "/packages/The-Glory/Day4/images (1).jpeg",
          "/packages/The-Glory/Day4/images.jpeg",
          "/packages/The-Glory/Day4/marble-beach.jpg"
        ]
      },
      {
        day: 5,
        title: "Pigeon Island Snorkeling & Beach Rest",
        description: "Take a boat ride to Pigeon Island National Park for a thrilling snorkeling session. Explore the rich coral reefs and spot sea turtles. Enjoy beach rest until sunset. Overnight stay in Nilaveli / Trincomalee.",
        places: ["Pigeon Island National Park", "Nilaveli Beach"],
        accommodation: "Hotel in Nilaveli / Trincomalee",
        meals: "Breakfast (BB basis)",
        driveTime: "Local",
        images: [
          "/packages/The-Glory/Day5/Adang-Snorkel-1.jpeg",
          "/packages/The-Glory/Day5/Snorkelers_2.jpg",
          "/packages/The-Glory/Day5/beautiful-beach-sunset-sun-beds-relaxing-mood-background-summer-travel-coconut-tree-wooden-bed-sand-blue-sea-blue-79064660.webp",
          "/packages/The-Glory/Day5/images.jpeg",
          "/packages/The-Glory/Day5/snorkeling-in-pigeon-island-01-1.jpg"
        ]
      },
      {
        day: 6,
        title: "Trincomalee to Anuradhapura ruins",
        description: "Transfer to Anuradhapura. Explore the majestic ruins of the ancient city of Anuradhapura (the 1st Kingdom of Sri Lanka). Overnight stay in Habarana.",
        places: ["Anuradhapura Ancient City ruins"],
        accommodation: "Hotel in Habarana",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/The-Glory/Day6/93.jpg",
          "/packages/The-Glory/Day6/Jethawanaramaya+Stupa+Anuradhapura.webp",
          "/packages/The-Glory/Day6/The-Ancient-City-Of-Anuradhapura.jpg",
          "/packages/The-Glory/Day6/ranmasu-uyana.jpg",
          "/packages/The-Glory/Day6/the-other-corner.jpg"
        ]
      },
      {
        day: 7,
        title: "Habarana to Kandy via Dambulla",
        description: "Transfer to Kandy. Enroute visit Dambulla Cave Temple and a Herbal & Spice garden with an introductory session. Explore Arts & Crafts and a Batik factory, Gem museum & lapidary, and Matale Hindu Temple.",
        places: ["Dambulla Cave Temple", "Spice Garden", "Batik Factory", "Gem Museum", "Matale Hindu Temple"],
        accommodation: "Hotel in Kandy",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/The-Glory/Day7/Euphoria-Spice-and-Herbal.jpg",
          "/packages/The-Glory/Day7/d8e1136f-7aba-4b42-8311-515f37bfda26.webp",
          "/packages/The-Glory/Day7/dambulla-golden-temple.jpg",
          "/packages/The-Glory/Day7/great-experience.jpg",
          "/packages/The-Glory/Day7/images.jpeg",
          "/packages/The-Glory/Day7/screenshot-2025-06-05-at-06.09.24.webp"
        ]
      },
      {
        day: 8,
        title: "Kandy to Nuwara Eliya",
        description: "Explore the Temple of the Tooth Relic, Ramboda Waterfall, and Kandy view point. Then transfer to Nuwara Eliya (Little England) visiting tea estates and a tea factory with tea tasting. Enjoy a city walk to the Pink Post Office and Lake Gregory. Overnight stay in Nuwara Eliya.",
        places: ["Temple of the Tooth Relic", "Ramboda Waterfall", "Kandy View Point", "Gregory Lake", "Pink Post Office"],
        accommodation: "Hotel/Guest house in Nuwara Eliya",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/The-Glory/Day8/5f.jpg",
          "/packages/The-Glory/Day8/LK60000B03-07-E.webp",
          "/packages/The-Glory/Day8/aa.jpg",
          "/packages/The-Glory/Day8/factorytour-header-mobile-2.jpg",
          "/packages/The-Glory/Day8/images (1).jpeg",
          "/packages/The-Glory/Day8/images (2).jpeg",
          "/packages/The-Glory/Day8/images.jpeg",
          "/packages/The-Glory/Day8/view-from-arthur-s-seat.jpg"
        ]
      },
      {
        day: 9,
        title: "Horton Plains Trek & Nuwara Eliya Exploration",
        description: "Wake up early for a trek through Horton Plains National Park to see World's End and Baker's Falls. Visit the highest village of Sri Lanka, Single Tree Hill, and Lovers Leap waterfall. Overnight stay in Nuwara Eliya.",
        places: ["Horton Plains National Park", "Worlds End", "Bakers Falls", "Single Tree Hill", "Lovers Leap Waterfall"],
        accommodation: "Hotel/Guest house in Nuwara Eliya",
        meals: "Breakfast (BB basis)",
        driveTime: "Local",
        images: [
          "/packages/The-Glory/Day9/Horton-Plains-National-Park.jpg",
          "/packages/The-Glory/Day9/images (1).jpeg",
          "/packages/The-Glory/Day9/images (2).jpeg",
          "/packages/The-Glory/Day9/images.jpeg",
          "/packages/The-Glory/Day9/inora-travel-lanka-place-nuwara-eliya.webp",
          "/packages/The-Glory/Day9/one-of-piduruthalagala.jpg"
        ]
      },
      {
        day: 10,
        title: "Nuwara Eliya to Ella",
        description: "Transfer to Ella via Bandarawela, exploring the local vegetable and fruit market en route. Explore Little Adam's Peak, experience the Ravana Zip Line, and walk along the Nine Arch Bridge. Overnight stay in Ella.",
        places: ["Vegetable Market", "Little Adam's Peak", "Ravana Zip Line", "Nine Arch Bridge"],
        accommodation: "Hotel/Guest house in Ella",
        meals: "Breakfast (BB basis)",
        driveTime: "2 hours",
        images: [
          "/packages/The-Glory/Day10/LK6A090100-04-E-1280-720.jpg",
          "/packages/The-Glory/Day10/experiance-header-mob-4.jpg",
          "/packages/The-Glory/Day10/header-image-mobile-5.jpg",
          "/packages/The-Glory/Day10/images.jpeg",
          "/packages/The-Glory/Day10/little-adams-peak-ella-1024x683.jpg",
          "/packages/The-Glory/Day10/the-secret-ella-mega-zipline-3.jpg"
        ]
      },
      {
        day: 11,
        title: "Haputale & Lipton's Seat",
        description: "Enjoy a scenic Train Ride to Haputale. Climb to the famous Lipton's Seat for breathtaking panoramic views of the tea plantations. Visit a local Buddhist temple. Overnight stay in Ella.",
        places: ["Scenic Train Ride", "Lipton's Seat", "Buddhist Temple"],
        accommodation: "Hotel/Guest house in Ella",
        meals: "Breakfast (BB basis)",
        driveTime: "Local",
        images: [
          "/packages/The-Glory/Day11/caption.jpg",
          "/packages/The-Glory/Day11/e2.jpg",
          "/packages/The-Glory/Day11/images.jpeg",
          "/packages/The-Glory/Day11/liptons-seat-3813.jpeg"
        ]
      },
      {
        day: 12,
        title: "Ella to Udawalawa National Park",
        description: "Transfer to Udawalawa, visiting Ravana Waterfall en route. Witness baby elephant milk feeding at the Elephant Transit Home, followed by a thrilling 4x4 Jeep Safari tour in Udawalawa National Park. Overnight stay in Udawalawa.",
        places: ["Ravana Waterfall", "Elephant Transit Home", "Udawalawa National Park"],
        accommodation: "Hotel/Guest house in Udawalawa",
        meals: "Breakfast (BB basis)",
        driveTime: "3 hours",
        images: [
          "/packages/The-Glory/Day12/milk feeding for baby elephants.jpg",
          "/packages/The-Glory/Day12/150957-feeding-time-at-the-elephant-transit-home-uda-walawe.webp",
          "/packages/The-Glory/Day12/31.jpg",
          "/packages/The-Glory/Day12/A-leopard-walks-past-a-jeep-in-Yala-National-Park.webp",
          "/packages/The-Glory/Day12/bigdsc-0591-900_orig.jpg",
          "/packages/The-Glory/Day12/images (1).jpeg",
          "/packages/The-Glory/Day12/images (2).jpeg",
          "/packages/The-Glory/Day12/images.jpeg",
          "/packages/The-Glory/Day12/udawalawe-national-park-private-jeep-safari-from-colombo-t889612-4.jpg"
        ]
      },
      {
        day: 13,
        title: "Udawalawa to Galle & Unawatuna",
        description: "Transfer to Galle and Unawatuna. Experience stilt fishing, visit a Turtle Hatchery, and see the Japanese Peace Pagoda. Enjoy a walking tour of the historic Galle Dutch Fort (UNESCO World Heritage Site). Overnight stay in Galle/Unawatuna.",
        places: ["Stilt Fishing", "Turtle Hatchery", "Japanese Peace Pagoda", "Galle Dutch Fort"],
        accommodation: "Hotel/Guest house in Galle / Unawatuna",
        meals: "Breakfast (BB basis)",
        driveTime: "2.5 hours",
        images: [
          "/packages/The-Glory/Day13/Galle-Fort-Walking-Tour.png",
          "/packages/The-Glory/Day13/Peace_Pagoda,_Darjeeling_-_Dec_2006-2.jpg",
          "/packages/The-Glory/Day13/e24c26ff78c9a9c94141cb3eff301ba77395de52a5511b3c5c30e0e7cbd8b614.avif",
          "/packages/The-Glory/Day13/images (1).jpeg",
          "/packages/The-Glory/Day13/images.jpeg",
          "/packages/The-Glory/Day13/kosgoda-turtle-hatchery.jpg"
        ]
      },
      {
        day: 14,
        title: "Galle to Bentota Beach Rest & Boat Safari",
        description: "Transfer to Bentota. Enroute experience a Madu River boat safari passing cinnamon gardens, and visit a Moonstone mine. Rest or enjoy water sports in the Bentota River. Overnight stay in Bentota.",
        places: ["Moonstone Mine", "Madu River Safari", "Cinnamon Gardens", "Bentota River Water Sports"],
        accommodation: "Hotel in Bentota",
        meals: "Breakfast (BB basis)",
        driveTime: "1.5 hours",
        images: [
          "/packages/The-Glory/Day14/meetiyagoda-moonstone-mine-2_orig.jpg",
          "/packages/The-Glory/Day14/032c9ae7347c97e12b045a2dd511b337a33e6cc2671cf1e43240afdc6bb80eb3.avif",
          "/packages/The-Glory/Day14/09.jpg",
          "/packages/The-Glory/Day14/15865918985_bf6842092f_b_20191021180446.jpg",
          "/packages/The-Glory/Day14/78.jpg",
          "/packages/The-Glory/Day14/Madu-Queen-13.jpg",
          "/packages/The-Glory/Day14/images (1).jpeg",
          "/packages/The-Glory/Day14/images.jpeg"
        ]
      },
      {
        day: 15,
        title: "Bentota to Colombo & Departure",
        description: "Enjoy a Colombo City Tour. Rest and pack, then drop off at Negombo or the Airport for your departure flight.",
        places: ["Colombo City Tour", "Colombo Airport"],
        accommodation: "Tour ends / Airport drop",
        meals: "Breakfast (BB basis)",
        driveTime: "2 hours",
        images: [
          "/packages/The-Glory/Day15/1f.jpg",
          "/packages/The-Glory/Day15/ColomboCityTourHalf-dayPrivateAllInclusiveTour-Klook (1).jpg",
          "/packages/The-Glory/Day15/ColomboCityTourHalf-dayPrivateAllInclusiveTour-Klook.jpg"
        ]
      }
    ],
    category: "combined",
    featured: true,
    notes: [
      "Our Exclusive Service Offerings include: Hiking, Trekking & Cycling, Educational & Pilgrimage Tours, Differently abled & special Needy Tourists, Water Sports and Adventure, Wild Life, Bird & Mammal Watching, Deep Sea Fishing, Meditation, Yoga & Ayurveda, Pottery and Handy Crafts, Meetings & Conferences.",
      "We can arrange the tour with a National Guide/ Chauffeur Guide or Chauffeur with their meals and accommodation with Transportation in Air conditioned vehicle.",
      "Yes, we are ready to arrange a fully customised tour to match your expectations."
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
      "/packages/DayExcursions/Galle-Old-City/Old-Town-of-Galle-and-its-fortifications.webp",
      "/packages/DayExcursions/Pinnawala-Elephant/img_7094-edited.jpg",
      "/packages/DayExcursions/Udawalawe/ab5ed8b2-25bf-46a2-bfcd-0a4e0b877d90_yala-national-park-safari-from-udawalawe.png",
      "/packages/DayExcursions/Whale-Watching/Turtles-in-Sri+Lanka.webp",
      "/packages/DayExcursions/Madu-River/hebal-garden-tour.jpg"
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
      "/packages/ShoreExcursions/Yala-Safari/safari_in_yala_national_park_featured_fc46b48645.jpg",
      "/packages/ShoreExcursions/Udawalawa-Safari/udawalawe-national-park.jpg",
      "/packages/ShoreExcursions/Ridiyagama-Safari/Ridiyagama-Safari-Park.jpg",
      "/packages/ShoreExcursions/Mulgirigala-Temple/mulgirigala-rock-temple.jpg",
      "/packages/ShoreExcursions/Hambantota-Bird-Centre/Bird-Park-Hambantota-01-e1714210197425.jpg",
      "/packages/ShoreExcursions/Galle-Fort/Galle-Clock-Tower-02-819x1024.webp",
      "/packages/ShoreExcursions/Tea-Estate-Tasting/Tea-Country-Sri-Lanka-AdobeStock_139544302-2400x1400-f50_50.jpg",
      "/packages/ShoreExcursions/Colombo-City-Tour/lotus-tower-colombo-sri-lanka-11.jpg.webp",
      "/packages/ShoreExcursions/Pinnawala-Tea-Experienc/pinnawala-elephant-orphanage-and-tea-plantation-visit-hero.jpg",
      "/packages/ShoreExcursions/Kandy-Tooth-Temple/temple-of-the-sacred-tooth-relic-kandy.jpg",
      "/packages/ShoreExcursions/sigiriya/Seated+Buddhas+at+Dambulla+Cave+Temple.webp",
      "/packages/ShoreExcursions/Ella-Misty-Hills/nine-arch-bridge-demodara-sri-lanka-945x630.webp"
    ],
    isService: true,
    href: "/services/shore-excursions"
  }
];
