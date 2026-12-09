// Destination detail text (description, highlights, inclusions).
// Edit the content below to change what customers read on each destination page.

// Mock destination details for offline fallback
const mockDestinationDetails: { [key: number]: any } = {
  1: {
    description: "Experience the timeless beauty of the Taj Mahal, one of the Seven Wonders of the World. This 3-day heritage tour includes guided visits to the magnificent marble mausoleum, Agra Fort, and other Mughal architectural masterpieces. Witness breathtaking sunrises and sunsets, explore bustling bazaars, and immerse yourself in the rich history of the Mughal Empire.",
    highlights: [
      "Sunrise visit to Taj Mahal",
      "Guided tour of Agra Fort",
      "Visit to Fatehpur Sikri",
      "Traditional Mughlai cuisine experience",
      "Expert historian guide",
      "Skip-the-line access"
    ],
    included: [
      "2 nights accommodation in heritage hotel",
      "All monument entry fees",
      "Professional guide services",
      "Daily breakfast and dinner",
      "Private AC transportation",
      "Airport/railway transfers"
    ],
    notIncluded: [
      "International flights",
      "Personal expenses",
      "Lunch meals",
      "Tips and gratuities",
      "Travel insurance"
    ]
  },
  2: {
    description: "Discover the ultimate beach getaway in Goa's tropical paradise. Enjoy 5 days of sun, sand, and sea with visits to pristine beaches, historic Portuguese churches, vibrant markets, and thrilling water sports. Experience Goa's legendary nightlife, savor fresh seafood, and relax in luxury beach resorts.",
    highlights: [
      "Visit to Baga and Calangute beaches",
      "Water sports adventures",
      "Old Goa churches tour",
      "Sunset cruise on Mandovi River",
      "Beach shack dining experience",
      "Spice plantation visit"
    ],
    included: [
      "4 nights beach resort accommodation",
      "Daily breakfast buffet",
      "Airport transfers",
      "Sightseeing tours",
      "Sunset cruise",
      "Water sports package"
    ],
    notIncluded: [
      "Airfare",
      "Lunch and dinner",
      "Alcoholic beverages",
      "Adventure activities not mentioned",
      "Personal expenses"
    ]
  },
  3: {
    description: "Cruise through Kerala's serene backwaters on traditional houseboats, surrounded by lush tropical landscapes. This 7-day journey takes you through tranquil canals, peaceful lagoons, and charming villages. Experience authentic Kerala cuisine, Ayurvedic treatments, and the warm hospitality of God's Own Country.",
    highlights: [
      "Private houseboat cruise",
      "Traditional Kerala cuisine",
      "Ayurvedic spa treatments",
      "Village visits and cultural shows",
      "Tea plantation tour",
      "Kathakali dance performance"
    ],
    included: [
      "6 nights accommodation (3 nights houseboat + 3 nights hotel)",
      "All meals during houseboat",
      "Daily breakfast at hotel",
      "Ayurvedic massage session",
      "All transfers and sightseeing",
      "Cultural show tickets"
    ],
    notIncluded: [
      "Flight tickets",
      "Lunch and dinner at hotels",
      "Extra Ayurvedic treatments",
      "Shopping expenses",
      "Tips"
    ]
  },
  4: {
    description: "Step into the royal world of Rajasthan with this magnificent 6-day tour of Jaipur, the Pink City. Explore majestic forts and palaces, witness traditional Rajasthani culture, shop for handicrafts in colorful bazaars, and enjoy royal dining experiences in heritage properties.",
    highlights: [
      "Amber Fort elephant/jeep ride",
      "City Palace and Jantar Mantar",
      "Hawa Mahal photography session",
      "Traditional Rajasthani dinner",
      "Block printing workshop",
      "Jewelry and textile shopping"
    ],
    included: [
      "5 nights heritage hotel stay",
      "Daily breakfast and dinner",
      "All monument entry fees",
      "Private chauffeur-driven car",
      "Cultural show tickets",
      "Shopping tour guide"
    ],
    notIncluded: [
      "Flights",
      "Lunch meals",
      "Elephant ride charges",
      "Shopping purchases",
      "Camera fees at monuments"
    ]
  },
  5: {
    description: "Embark on the adventure of a lifetime in the stunning landscapes of Ladakh. This 10-day expedition takes you through high mountain passes, pristine lakes, ancient monasteries, and remote villages. Experience the unique Buddhist culture, breathtaking Himalayan views, and the thrill of high-altitude travel.",
    highlights: [
      "Pangong Lake excursion",
      "Nubra Valley and Khardung La Pass",
      "Monastery visits (Thiksey, Hemis)",
      "Leh Palace and local markets",
      "Bactrian camel ride",
      "Stargazing in clear mountain skies"
    ],
    included: [
      "9 nights accommodation (hotels/camps)",
      "All meals during the tour",
      "Permits and entry fees",
      "4x4 vehicle with experienced driver",
      "Oxygen cylinder backup",
      "Acclimatization day in Leh"
    ],
    notIncluded: [
      "Flights to/from Leh",
      "Personal gear and clothing",
      "Adventure sports not listed",
      "Medical insurance",
      "Extra accommodation in case of roadblocks"
    ]
  },
  6: {
    description: "Experience the spiritual heart of India in Varanasi, the oldest living city in the world. This 4-day tour offers profound experiences along the sacred Ganges River, ancient temples, mesmerizing evening aarti ceremonies, and insights into Hindu philosophy and traditions.",
    highlights: [
      "Sunrise boat ride on Ganges",
      "Evening Ganga Aarti ceremony",
      "Kashi Vishwanath Temple visit",
      "Sarnath Buddhist site",
      "Traditional silk weaving demo",
      "Classical music performance"
    ],
    included: [
      "3 nights hotel accommodation",
      "Daily breakfast",
      "Boat rides on Ganges",
      "Temple and sightseeing tours",
      "Evening aarti attendance",
      "Local guide services"
    ],
    notIncluded: [
      "Flights/train tickets",
      "Lunch and dinner",
      "Temple donations",
      "Shopping",
      "Personal expenses"
    ]
  },
  7: {
    description: "Experience the winter wonderland of Manali with this exciting 6-day snow trek. Explore snow-covered landscapes, adventure sports, ancient temples, and scenic valleys. Perfect for both adventure enthusiasts and nature lovers seeking Himalayan beauty.",
    highlights: [
      "Snow trekking and skiing",
      "Solang Valley adventure sports",
      "Rohtang Pass excursion (seasonal)",
      "Hot springs visit",
      "Hadimba Temple tour",
      "Old Manali cafes"
    ],
    included: [
      "5 nights hotel accommodation",
      "Daily breakfast and dinner",
      "Snow gear rental",
      "Adventure sports package",
      "All transfers",
      "Professional trek guide"
    ],
    notIncluded: [
      "Airfare",
      "Lunch meals",
      "Paragliding and other extra activities",
      "Rohtang Pass permit (if applicable)",
      "Personal expenses"
    ]
  },
  8: {
    description: "Escape to the pristine beaches and crystal-clear waters of the Andaman Islands. This 8-day tropical paradise tour includes island hopping, snorkeling, scuba diving, historic sites, and relaxation on some of India's most beautiful beaches.",
    highlights: [
      "Radhanagar Beach (Asia's best)",
      "Scuba diving and snorkeling",
      "Ross and North Bay Islands",
      "Cellular Jail light & sound show",
      "Glass-bottom boat rides",
      "Sea walking experience"
    ],
    included: [
      "7 nights accommodation",
      "Inter-island ferry tickets",
      "Daily breakfast",
      "Scuba diving session",
      "All entry permits and fees",
      "Sightseeing tours"
    ],
    notIncluded: [
      "Flights to Port Blair",
      "Lunch and dinner",
      "Extra water sports",
      "Personal gear",
      "Travel insurance"
    ]
  },
  9: {
    description: "Discover the romantic beauty of Udaipur, the City of Lakes. This 5-day tour showcases magnificent palaces, serene lakes, colorful markets, and rich cultural heritage. Enjoy boat rides, palace visits, and the timeless charm of Rajasthan's most romantic destination.",
    highlights: [
      "City Palace museum tour",
      "Lake Pichola boat ride",
      "Sunset at Lake Palace",
      "Jag Mandir island visit",
      "Traditional puppet show",
      "Rooftop dining experience"
    ],
    included: [
      "4 nights heritage hotel",
      "Daily breakfast and one dinner",
      "Boat rides",
      "Palace entry fees",
      "Airport transfers",
      "Cultural show tickets"
    ],
    notIncluded: [
      "Flights",
      "Most meals",
      "Shopping",
      "Extra activities",
      "Tips"
    ]
  },
  10: {
    description: "Explore the vibrant city of Mumbai, India's entertainment and financial capital. This 4-day tour covers iconic landmarks, Bollywood glamour, colonial architecture, street food adventures, and the bustling energy of the Maximum City.",
    highlights: [
      "Gateway of India and Marine Drive",
      "Elephanta Caves excursion",
      "Bollywood studio tour",
      "Crawford Market shopping",
      "Street food trail",
      "Dharavi community tour"
    ],
    included: [
      "3 nights hotel accommodation",
      "Daily breakfast",
      "All transfers and ferry tickets",
      "Entry fees to monuments",
      "Food tour",
      "City sightseeing"
    ],
    notIncluded: [
      "Flights",
      "Lunch and dinner (except food tour)",
      "Shopping expenses",
      "Bollywood show tickets",
      "Personal expenses"
    ]
  },
  11: {
    description: "Get your adrenaline pumping in Rishikesh, the adventure capital of India. This 3-day action-packed tour includes river rafting on the Ganges, bungee jumping, camping by the river, and visits to ancient ashrams and yoga centers.",
    highlights: [
      "White water rafting on Ganges",
      "Bungee jumping experience",
      "Riverside camping",
      "Beatles Ashram visit",
      "Evening Ganga Aarti",
      "Café hopping in Tapovan"
    ],
    included: [
      "2 nights riverside camping",
      "All meals during camping",
      "Rafting equipment and guide",
      "Bungee jumping",
      "Camp activities",
      "Transportation"
    ],
    notIncluded: [
      "Flights/train to Rishikesh",
      "City hotel accommodation",
      "Extra adventure activities",
      "Personal gear",
      "Insurance"
    ]
  },
  12: {
    description: "Walk through history in Hampi, a UNESCO World Heritage Site filled with ancient ruins and temples. This 5-day tour explores 14th-century Vijayanagara Empire remains, boulder-strewn landscapes, temple architecture, and the unique charm of this historical marvel.",
    highlights: [
      "Virupaksha Temple complex",
      "Stone Chariot at Vittala Temple",
      "Royal enclosure exploration",
      "Sunset at Hemakuta Hill",
      "Coracle boat ride",
      "Ancient market streets"
    ],
    included: [
      "4 nights accommodation",
      "Daily breakfast",
      "Archaeological guide",
      "All monument fees",
      "Bicycle rental",
      "Transportation"
    ],
    notIncluded: [
      "Flights/trains",
      "Lunch and dinner",
      "Camera fees",
      "Shopping",
      "Personal expenses"
    ]
  }
};

// Get destination details with photos
export async function getDestinationDetails(destinationId: number) {
  {
    return mockDestinationDetails[destinationId] || {
      description: "Discover this amazing destination with our carefully curated tour package.",
      highlights: [
        "Professional guided tours",
        "Comfortable accommodation",
        "Local cuisine experience",
        "Cultural immersion",
        "Scenic photography opportunities",
        "Expert local knowledge"
      ],
      included: [
        "Accommodation",
        "Breakfast",
        "Entry fees",
        "Transportation",
        "Guide services"
      ],
      notIncluded: [
        "Flights",
        "Lunch and dinner",
        "Personal expenses",
        "Tips",
        "Travel insurance"
      ]
    };
  }
}