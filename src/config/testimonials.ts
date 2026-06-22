/**
 * Testimonials Data Configuration
 */

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  rating: number;
  review: string;
  image: string;
  date: string;
  tourPackage?: string;
  verified: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Nick",
    country: "United Kingdom",
    countryCode: "GB",
    rating: 5,
    review: "Our tour with Aja was an absolute delight, weaving through fascinating destinations that showcased the best of the area. Aja, our guide, was a gem - friendly, knowledgeable, and passionate about ensuring our experience was nothing short of extraordinary. The journey kicked off with a visit to a turtle hatchery, where Aja’s insights into conservation efforts were both educational and heartwarming. Next, we marvelled at the stilt fishermen, an iconic scene that Aja skillfully narrated, making the experience blend into the lush landscapes. He expertly guided us through the intricate tea-making process, sharing tales of the region’s history and the significance of tea in Sri Lankan culture. Aja’s flexibility in tailoring the tour to our interests made the day uniquely ours. The blend of natural wonders, cultural insights, and warm hospitality was highly recommendable.",
    image: "/review/Nick.jpeg",
    date: "2026-05-14",
    tourPackage: "Shore Excursions",
    verified: true,
  },
  {
    id: "2",
    name: "Michael Ebner",
    country: "Austria",
    countryCode: "AT",
    rating: 5,
    review: "Aja is a really great guide and without him we would have missed a lot in Sri Lanka. He organizes the trips and day trips perfectly and you feel safe and in good hands with him. So if you want to see and experience something in Sri Lanka, then definitely go with Aja! It was a really great time and we will definitely be back.",
    image: "/review/Michael-Ebner.jpeg",
    date: "2026-05-18",
    tourPackage: "Day Excursions",
    verified: true,
  },
  {
    id: "3",
    name: "Julie",
    country: "United States",
    countryCode: "US",
    rating: 5,
    review: "Aja was a fabulous tour guide. He did an amazing job, providing a great vehicle for 4 adults and giving us an informative tour. He was wonderful giving us the benefit of his local knowledge and adjusted the planned itinerary to match our interests and the time available. Our driver was really good and did a fabulous job. Thank you! We would highly recommend Aja and his company.",
    image: "/review/Julie.jpeg",
    date: "2026-05-20",
    tourPackage: "Shore Excursions",
    verified: true,
  },
  {
    id: "4",
    name: "Irene Kantor",
    country: "United States",
    countryCode: "US",
    rating: 5,
    review: "Aja was a very personable and knowledgeable guide. He showed us a varied cross section of Galle, from local fishermen fishing on sticks to a moonstone mine, a turtle sanctuary, a tea plantation, and more. We finished the tour with a deep appreciation for his lovely guiding of the area.",
    image: "/review/Irene.jpeg",
    date: "2026-05-22",
    tourPackage: "Galle Day Tour",
    verified: true,
  },
  {
    id: "5",
    name: "Linda",
    country: "United States",
    countryCode: "US",
    rating: 5,
    review: "Aja waited for us for a long time while we were detained getting off the ship. Our group of 6 seniors started the trip in a van with Ajith and a driver and then switched to a jeep for the Safari. We had a great day with Aja, we felt very safe in an area with few amenities. We saw monkeys, elephants, boars and much more. We went to a remote beach and ate crab right on the beach caught by locals. Again very rustic, it was a truly authentic day and Aja and his drivers were very professional.",
    image: "/review/Linda.jpeg",
    date: "2026-05-25",
    tourPackage: "Udawalawe Safari Tour",
    verified: true,
  },
];
