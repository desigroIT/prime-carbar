import { Language } from "./localization";

/**
 * Destinations Data Configuration
 */

export interface Destination {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  images: string[];
  category: "cultural" | "beach" | "hill-country" | "adventure" | "city";
  placesCount: number;
  featured: boolean;
  highlights: string[];
  homepageImage?: string;
  localized?: {
    [key in Exclude<Language, "EN">]?: {
      name?: string;
      tagline?: string;
      description?: string;
      highlights?: string[];
    };
  };
}

export const destinations: Destination[] = [
  {
    id: "kandy",
    name: "Kandy",
    slug: "kandy",
    tagline: "Home of the Sacred Tooth Relic",
    description: "Kandy, the spiritual and cultural heart of Sri Lanka, is best known for the revered Temple of the Tooth Relic, which houses a tooth of the Buddha and attracts thousands of pilgrims and tourists throughout the year. This UNESCO World Heritage city is nestled amidst scenic hills and protected by lush tea plantations. The calm waters of Kandy Lake reflect the city's timeless beauty, while the bustling Kandy market, steeped in tradition, offers a vibrant array of color and culture. The annual Esala Perahera, a vibrant procession of dancers, elephants, and drummers brings Kandy to life with color and tradition. With its rich heritage, colonial architecture, cultural spaces, and river highland climates, Kandy offers a unique and immersive experience for every traveler.",
    images: [
      "/popular-destination/kandy/image1.jpg",
      "/popular-destination/kandy/image2.jpeg",
      "/popular-destination/kandy/image3.jpeg",
      "/popular-destination/kandy/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 18,
    featured: true,
    highlights: [
      "Temple of the Sacred Tooth Relic",
      "Kandy Lake & Royal Botanical Gardens",
      "Traditional Kandyan Dance Performances",
      "Esala Perahera Festival",
    ],
  },
  {
    id: "polonnaruwa",
    name: "Polonnaruwa",
    slug: "polonnaruwa",
    tagline: "Ancient Kingdom of Stone and Glory",
    description: "Polonnaruwa is a medieval capital that flourished in the 11th to 13th centuries, offering a remarkable glimpse into the island's royal past. This well-preserved city dates back to the 11th century and features grand palaces, intricate stone carvings, monumental statues, including the iconic Gal Vihara – a group of serene Buddhist sculptures carved from solid granite. Visitors can explore the vast ruins of temples, royal baths, and sacred quadrangles that showcase the architectural brilliance of the Polonnaruwa Kingdom. Surrounded by lush greenery and tranquil reservoirs, Polonnaruwa offers a peaceful escape into the grandeur of Sri Lanka's ancient civilization.",
    images: [
      "/popular-destination/Polonnaruwa/image1.jpeg",
      "/popular-destination/Polonnaruwa/image2.jpg",
      "/popular-destination/Polonnaruwa/image3.jpg",
      "/popular-destination/Polonnaruwa/image4.jpg"
    ],
    category: "cultural",
    placesCount: 16,
    featured: true,
    highlights: [
      "Gal Vihara Stone Sculptures",
      "Royal Palace Ruins",
      "Sacred Quadrangle Temples",
      "Ancient Reservoirs",
    ],
  },
  {
    id: "anuradhapura",
    name: "Anuradhapura",
    slug: "anuradhapura",
    tagline: "The Sacred City of Ancient Kings",
    description: "Anuradhapura, Sri Lanka's first ancient capital and a UNESCO World Heritage Site, is renowned for its vast archaeological ruins and sacred Buddhist sites. Founded over 2,500 years ago, this spiritual city houses some of the oldest and most important stupas, massive dagobas, and ancient monasteries in the country. The revered Sri Maha Bodhi tree, grown from a sapling of the original Bodhi tree under which Buddha attained enlightenment, stands as a symbol of devotion and history. Visitors can explore the monumental dagobas of Ruwanwelisaya, Jetavanaramaya, and Abhayagiri, which speak to the grandeur of a civilization that shaped Sri Lanka's culture and religious heritage. Anuradhapura remains a pilgrimage center and a window into the island's rich past.",
    images: [
      "/popular-destination/Anuradhapura/image1.jpeg",
      "/popular-destination/Anuradhapura/image2.jpeg",
      "/popular-destination/Anuradhapura/image3.jpeg",
      "/popular-destination/Anuradhapura/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 22,
    featured: true,
    highlights: [
      "Sri Maha Bodhi Sacred Tree",
      "Ruwanwelisaya Dagoba",
      "Ancient Monasteries",
      "Jetavanaramaya Stupa",
    ],
  },
  {
    id: "colombo",
    name: "Colombo",
    slug: "colombo",
    tagline: "The Vibrant Gateway to Sri Lanka",
    description: "Colombo, the bustling capital city, is a dynamic blend of modernity and tradition. This vibrant metropolis showcases colonial architecture alongside sleek skyscrapers, lively markets, and a thriving arts scene. Visitors can explore historic landmarks such as the Old Dutch Hospital and Independence Memorial Hall, stroll at scenic Galle Face Green by the Indian Ocean, or shop in stylish malls and bustling bazaars. Colombo's diverse culinary offerings, vibrant nightlife, and cultural events offer a fascinating insight into the cosmopolitan spirit.",
    images: [
      "/popular-destination/Colombo/image1.jpg",
      "/popular-destination/Colombo/image2.jpg",
      "/popular-destination/Colombo/image3.jpeg",
      "/popular-destination/Colombo/image4.jpeg"
    ],
    category: "city",
    placesCount: 20,
    featured: true,
    highlights: [
      "Galle Face Green",
      "Old Dutch Hospital & Independence Hall",
      "Bustling Markets & Malls",
      "Diverse Culinary Scene",
    ],
  },
  {
    id: "galle",
    name: "Galle",
    slug: "galle",
    tagline: "The Fort City by the Sea",
    description: "Galle is a captivating coastal city renowned for its historic Dutch Fort, a UNESCO World Heritage Site. The Fort's cobblestone streets, well-preserved colonial architecture, and charming cafes, boutique shops, art galleries, and museums that celebrate the city's rich heritage. The nearby lighthouse offers panoramic views of the Indian Ocean, while the surrounding beaches provide perfect spots for relaxation and water activities. Galle's vibrant atmosphere, colonial atmosphere, and sea-side cultural festivals make it a favorite destination for both history buffs and fitness travelers alike.",
    images: [
      "/popular-destination/Galle/image1.jpg",
      "/popular-destination/Galle/image2.jpeg",
      "/popular-destination/Galle/image3.jpeg",
      "/popular-destination/Galle/image4.jpeg"
    ],
    category: "beach",
    placesCount: 14,
    featured: true,
    highlights: [
      "Galle Dutch Fort",
      "Historic Lighthouse",
      "Colonial Architecture",
      "Beach & Water Activities",
    ],
  },
  {
    id: "sigiriya",
    name: "Sigiriya",
    slug: "sigiriya",
    tagline: "The Majestic Lion Rock Fortress",
    description: "Sigiriya, often called the 'Eighth Wonder of the World' is an ancient rock fortress rising nearly 200 meters above the surrounding plains. This UNESCO World Heritage Site was once the royal citadel of King Kashyapa in the 5th century. Visitors climb a series of staircases and galleries to reach the summit, passing the famous Mirror Wall and the imposing Lion's Paws that once guarded the entrance. The summit offers panoramic views of lush forests and ancient gardens below, showcasing sophisticated hydraulic systems and terraced landscaping. Sigiriya is not only an architectural marvel but also a testament to Sri Lanka's rich history, art, and ingenuity, making it a must-visit destination for travelers seeking culture, adventure, and breathtaking scenery.",
    images: [
      "/popular-destination/Sigiriya/image1.jpg",
      "/popular-destination/Sigiriya/image2.jpeg",
      "/popular-destination/Sigiriya/image3.jpg",
      "/popular-destination/Sigiriya/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 12,
    featured: true,
    highlights: [
      "Ancient Rock Fortress & Palace Ruins",
      "Mirror Wall & Frescoes",
      "Lion's Gate & Summit Views",
      "Water Gardens & Hydraulic Systems",
    ],
  },
  {
    id: "ella",
    name: "Ella",
    slug: "ella",
    tagline: "Home of the Iconic Nine Arches Bridge",
    description: "Ella is a tranquil mountain town nestled in Sri Lanka's central highlands, considered for its stunning landscapes and cool climate. The highlight is the iconic Nine Arches Bridge, an architectural marvel set amidst lush greenery and tea plantations. Visitors can also enjoy scenic hikes to Ella Rock and Little Adam's Peak, waterfalls, and charming cafes. With its peaceful environment and breathtaking views, Ella is a must-visit for nature lovers and adventure seekers.",
    images: [
      "/popular-destination/Ella/image1.jpg",
      "/popular-destination/Ella/image2.jpeg",
      "/popular-destination/Ella/image3.jpg",
      "/popular-destination/Ella/image4.jpg"
    ],
    category: "hill-country",
    placesCount: 15,
    featured: true,
    highlights: [
      "Nine Arches Bridge",
      "Ella Rock & Little Adam's Peak",
      "Tea Plantations & Waterfalls",
      "Mountain Scenery",
    ],
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya",
    slug: "nuwara-eliya",
    tagline: "Sri Lanka's Cool Hill Station and Tea Capital",
    description: "Nestled in the heart of Sri Lanka's central highlands, Nuwara Eliya is famous for its temperate climate, colonial-era buildings, and golf courses. Often called 'Little England', this picturesque town features beautifully maintained gardens like Hakgala and Victoria Park, boat rides on Gregory Lake, and lush green tea factories where visitors can tour the facilities and taste world-famous Ceylon tea. It offers a refreshing retreat from the tropical lowlands.",
    images: [
      "/popular-destination/NuwaraEliya/image1.jpg",
      "/popular-destination/NuwaraEliya/image2.jpg",
      "/popular-destination/NuwaraEliya/image3.jpeg",
      "/popular-destination/NuwaraEliya/image4.jpeg"
    ],
    category: "hill-country",
    placesCount: 14,
    featured: true,
    highlights: [
      "Gregory Lake Boat Rides",
      "Tea Factory Tours & Tastings",
      "Victoria Park Walks",
      "Hakgala Botanical Gardens",
    ],
  },
  {
    id: "dambulla",
    name: "Dambulla",
    slug: "dambulla",
    tagline: "The Ancient Cave Temples of Wonder",
    description: "Dambulla is famous for its vast rock cave temple complex, the largest and best-preserved in Sri Lanka. These sacred caves, dating back to the 1st century BC, house over 150 statues and elaborate murals depicting the life of Buddha. Perched on a hill, the site also provides panoramic views of the surrounding plains, making it both a cultural and scenic highlight for travelers.",
    images: [
      "/popular-destination/Dambulla/image1.jpg",
      "/popular-destination/Dambulla/image2.jpeg",
      "/popular-destination/Dambulla/image3.jpeg",
      "/popular-destination/Dambulla/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 8,
    featured: true,
    highlights: [
      "Dambulla Cave Temples",
      "Golden Buddha Statue & Museum",
      "Ancient Cave Wall Paintings",
      "Scenic Rocky Outcrop Climb",
    ],
  },
  {
    id: "hikkaduwa",
    name: "Hikkaduwa",
    slug: "hikkaduwa",
    tagline: "Sri Lanka's Vibrant Beach Paradise",
    description: "Hikkaduwa is a lively coastal town famous for its golden sandy beaches, crystal-clear waters, and vibrant coral reefs. It is a hotspot for snorkeling, diving, and surfing enthusiasts who come to explore the colorful marine life and surf-friendly waves. The town also offers bustling beachside markets, lively nightlife, and a relaxed tropical vibe perfect for families and solo travelers alike.",
    images: [
      "/popular-destination/Hikkaduwa/image1.jpg",
      "/popular-destination/Hikkaduwa/image2.jpg",
      "/popular-destination/Hikkaduwa/image3.jpeg",
      "/popular-destination/Hikkaduwa/image4.jpeg"
    ],
    category: "beach",
    placesCount: 8,
    featured: true,
    highlights: [
      "Snorkeling in Hikkaduwa Marine Sanctuary",
      "Scuba Diving & Coral Garden Tours",
      "Sea Turtle Hatchery Visits",
      "Lively Beach Nightlife & Seafood",
    ],
  },
  {
    id: "yala",
    name: "Yala National Park",
    slug: "yala",
    tagline: "The Land of the Elusive Leopards",
    description: "Yala National Park is famous for having one of the highest densities of leopards in the world, making it a top destination for wildlife enthusiasts and photographers. Beyond the majestic leopards, the park is home to elephants, sloth bears, crocodiles, and a rich variety of birdlife. With its diverse landscapes of forests, grasslands, and wetlands, Yala offers thrilling safari adventures and a chance to experience Sri Lanka's wild heart up close.",
    images: [
      "/popular-destination/YalaNationalPark/image1.jpg",
      "/popular-destination/YalaNationalPark/image2.jpeg",
      "/popular-destination/YalaNationalPark/image3.jpeg",
      "/popular-destination/YalaNationalPark/image4.jpg"
    ],
    category: "adventure",
    placesCount: 10,
    featured: true,
    highlights: [
      "Leopard Spotting Safaris",
      "Wild Elephant Herd Sightings",
      "Birdwatching in lagoons & wetlands",
      "Raw Wilderness & Scenic Landscapes",
    ],
  },
  {
    id: "jaffna",
    name: "Jaffna",
    slug: "jaffna",
    tagline: "The Cultural Oasis of Northern Sri Lanka",
    description: "Jaffna is a vibrant city known for its rich Tamil heritage, ancient temples, and unique cultural traditions. Located in the northern tip of Sri Lanka, it offers visitors a glimpse into a distinct way of life, with colorful festivals, historic forts, and bustling local markets. The serene beaches, colonial architecture, and delicious local cuisine add to Jaffna's charm, making it a fascinating destination for those eager to explore Sri Lanka's diverse cultural tapestry.",
    images: [
      "/popular-destination/Jaffna/image1.jpeg",
      "/popular-destination/Jaffna/image2.jpg",
      "/popular-destination/Jaffna/image3.jpg",
      "/popular-destination/Jaffna/image4.jpg"
    ],
    category: "cultural",
    placesCount: 15,
    featured: true,
    highlights: [
      "Nallur Kandaswamy Kovil",
      "Historic Jaffna Fort Exploration",
      "Casuarina Beach & Delft Island",
      "Authentic Northern Tamil Cuisine",
    ],
  },
  {
    id: "pinnawala",
    name: "Pinnawala Elephant Orphanage",
    slug: "pinnawala",
    tagline: "Sri Lanka's Sanctuary for Gentle Giants",
    description: "Established in 1975, Pinnawala Elephant Orphanage is a renowned sanctuary dedicated to the care and protection of orphaned and injured wild elephants. Located near the village of Pinnawala, it is home to the largest captive herd of elephants in Sri Lanka. Visitors can witness daily feeding sessions and watch the elephants bathe in the Maha Oya River, offering a unique and memorable experience. The orphanage also plays a vital role in elephant conservation and education, making it a must-visit destination for families and nature enthusiasts.",
    images: [
      "/popular-destination/Pinnawala/image1.jpeg",
      "/popular-destination/Pinnawala/iage2.jpeg",
      "/popular-destination/Pinnawala/image3.jpeg",
      "/popular-destination/Pinnawala/image4.jpeg"
    ],
    category: "adventure",
    placesCount: 5,
    featured: true,
    highlights: [
      "Maha Oya River Bathing Watching",
      "Baby Elephant Milk Feeding Sessions",
      "Elephant Interaction & Up-Close Views",
      "Eco-Friendly Elephant Dung Paper Shop",
    ],
  },
  {
    id: "arugam-bay",
    name: "Arugam Bay",
    slug: "arugam-bay",
    tagline: "Sri Lanka's Surfing and Coastal Paradise",
    description: "Arugam Bay is a laid-back beach town famous for its world-class surfing waves and vibrant coastal vibe. Located on the east coast, it attracts surfers from around the globe, especially during the peak surf season from April to October. Beyond surfing, visitors can enjoy pristine beaches, lagoons teeming with wildlife, and nearby nature reserves like Kumana National Park. With its cool beachside cafes, surf schools, and stunning sunsets, Arugam Bay is perfect for adventure seekers and those looking to unwind by the sea.",
    images: [
      "/popular-destination/ArugamBay/image1.jpeg",
      "/popular-destination/ArugamBay/image2.jpeg",
      "/popular-destination/ArugamBay/image3.jpeg",
      "/popular-destination/ArugamBay/image4.jpeg"
    ],
    category: "beach",
    placesCount: 10,
    featured: true,
    highlights: [
      "World-Class Point Break Surfing",
      "Pristine Beaches & Lagoon Safaris",
      "Kumana National Park Wildlife Safaris",
      "Laid-Back Nightlife & Beachfront Dining",
    ],
  },
  {
    id: "mirissa",
    name: "Mirissa",
    slug: "mirissa",
    tagline: "A Tropical Beach Escape and Whale Watching Hub",
    description: "Mirissa is a beautiful beach town on Sri Lanka's southern coast, known for its golden beaches, whale watching opportunities, and laid-back vibe. Visitors can enjoy pristine stretches of sand, clear turquoise waters, and water sports, but its claim to fame is the winter whale-watching season (November to April) where Blue Whales, Sperm Whales, and dolphins grace the Indian Ocean. Mirissa is a must-visit for both relaxation and adventure lovers.",
    images: [
      "/popular-destination/Mirissa/image1.jpeg",
      "/popular-destination/Mirissa/image2.jpg",
      "/popular-destination/Mirissa/image3.jpeg",
      "/popular-destination/Mirissa/image4.jpeg"
    ],
    category: "beach",
    placesCount: 8,
    featured: true,
    highlights: [
      "Blue Whale & Dolphin Watching Tours",
      "Instagrammable Coconut Tree Hill",
      "Secret Beach Snorkeling & Relaxation",
      "Beachfront Dining & Fresh Seafood",
    ],
  },
  {
    id: "kithulgala",
    name: "Kithulgala",
    slug: "kithulgala",
    tagline: "Sri Lanka's Adventure and Nature Hub",
    description: "Kithulgala is a lush rainforest town located in the southwestern hill country, famous for its thrilling white-water rafting on the Kelani River. Surrounded by dense jungle, waterfalls, and rich biodiversity, it's a paradise for adventure seekers and nature lovers alike. Beyond rafting, visitors can explore hiking trails, birdwatching spots, and the iconic Belilena Cave. With its cool climate and tranquil environment, Kithulgala offers an exciting yet peaceful escape into Sri Lanka's natural beauty.",
    images: [
      "/popular-destination/Kithulgala/image1.jpeg",
      "/popular-destination/Kithulgala/image2.jpeg",
      "/popular-destination/Kithulgala/image3.jpeg",
      "/popular-destination/Kithulgala/image4.jpg"
    ],
    category: "adventure",
    placesCount: 12,
    featured: true,
    highlights: [
      "White-Water Rafting on Kelani River",
      "Waterfall Canyoning & Rock Sliding",
      "Rainforest Trekking & Birdwatching",
      "Historic Belilena Prehistoric Cave Visit",
    ],
  }
];
