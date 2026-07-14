const listing = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  propertyType: "Entire serviced apartment in Candolim, India",
  guests: 3,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,

  rating: 4.95,
  reviewCount: 19,
  isGuestFavourite: true,

images: [
    { id: 1, url: "/Images/hero.jpeg", alt: "Living room 1", section: "Living room 1", tags: "Sofa · Air conditioning · Ceiling fan · TV" },
    { id: 2, url: "/Images/living-room-2.jpeg", alt: "Living room 2", section: "Living room 2", tags: "Seating area · Coffee table" },
    { id: 3, url: "/Images/jacuzzi.jpeg", alt: "Jacuzzi", section: "Jacuzzi", tags: "Private jacuzzi · Outdoor deck" },
    { id: 4, url: "/Images/bedroom.jpeg", alt: "Bedroom", section: "Bedroom", tags: "Queen bed · Wardrobe · A/C" },
    { id: 5, url: "/Images/exterior.jpeg", alt: "Building exterior", section: "Exterior", tags: "Building view · Parking" },
  ],

  laurelLeft: "/Images/Icons/laurel-left.png",
  laurelRight: "/Images/Icons/laurel-right.png",
  
  price: 28499,
  nights: 5,
  checkIn: "2026-10-18",
  checkOut: "2026-10-23",
  defaultGuests: 2,
  freeCancellationBefore: "17 October",

  host: {
    name: "Mirashya Homes",
     avatar: "/Images/People/host.jpeg",
    yearsHosting: 2,
    reviews: 1463,
    rating: 4.68,
    bornDecade: "80s",
    school: "NICMAR GOA",
    responseRate: "100%",
    responseTime: "within an hour",
    isVerified: true,
  },

coHosts: [
    { name: "Sharath", avatar: "/Images/People/co1.jpg" },
    { name: "Aman Dev Pahwa", avatar: "/Images/People/co2.jpg" },
    { name: "Maria Karen Priyanka", avatar: "/Images/People/co3.jpg" },
    { name: "Simran" },
    { name: "Pallavi" },
    { name: "Sanyukta" },
    { name: "Shruti", initial: "S" },
    { name: "Amisha", initial: "A" },
  ],

  highlights: [
    {
      icon: "outdoor",
      title: "Outdoor entertainment",
      description: "The pool and alfresco dining are great for summer trips.",
    },
    {
      icon: "cooling",
      title: "Designed for staying cool",
      description: "Beat the heat with the A/C and ceiling fan.",
    },
    {
      icon: "selfCheckIn",
      title: "Self check-in",
      description: "You can check in with the building staff.",
    },
  ],

  description:
    "🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🎉, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴",

sleepingArrangements: [
    { url: "/Images/Property/s1.jpeg", alt: "Bedroom" },
    { url: "/Images/Property/s2.jpeg", alt: "Living room" },
  ],

  amenities: [
    { icon: "kitchen", label: "Kitchen", available: true },
    { icon: "wifi", label: "Wifi", available: true },
    { icon: "workspace", label: "Dedicated workspace", available: true },
    { icon: "parking", label: "Free parking on premises", available: true },
    { icon: "pool", label: "Pool", available: true },
    { icon: "hotTub", label: "Hot tub", available: true },
    { icon: "pets", label: "Pets allowed", available: true },
    { icon: "cameras", label: "Exterior security cameras on property", available: true },
    { icon: "coAlarm", label: "Carbon monoxide alarm", available: false },
    { icon: "smokeAlarm", label: "Smoke alarm", available: false },
  ],
  totalAmenities: 50,

  cancellationPolicy: {
    title: "Cancellation policy",
    text: "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
  },

  houseRules: {
    title: "House rules",
    rules: ["Check-in after 2:00 pm", "Checkout before 11:00 am", "3 guests maximum"],
  },

  safetyAndProperty: {
    title: "Safety & property",
    items: [
      "Carbon monoxide alarm not reported",
      "Smoke alarm not reported",
      "Exterior security cameras on property",
    ],
  },

  reviewCategories: {
    cleanliness: 5.0,
    accuracy: 5.0,
    checkIn: 5.0,
    communication: 5.0,
    location: 4.8,
    value: 4.8,
  },

  reviewRatingDistribution: {
    5: 90,
    4: 10,
    3: 0,
    2: 0,
    1: 0,
  },

  reviewTags: [
    { label: "Comfort", count: 6, icon: "comfort" },
    { label: "Accuracy", count: 5, icon: "accuracy" },
    { label: "Hot tub", count: 5, icon: "hotTub" },
    { label: "Condition", count: 4, icon: "condition" },
    { label: "Hospitality", count: 8, icon: "hospitality" },
    { label: "Cleanliness", count: 4, icon: "cleanliness" },
    { label: "Amenities", count: 2, icon: "amenities" },
  ],

  reviews: [
    {
      name: "Amit",
      avatar: "/Images/People/rev1.jpeg",
      timeOnAirbnb: "2 months on Airbnb",
      rating: 5,
      timeAgo: "1 week ago",
      text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
    },
    {
      name: "Aheesh",
      avatar: "/Images/People/rev2.jpeg",
      timeOnAirbnb: "3 years on Airbnb",
      rating: 5,
      timeAgo: "2 weeks ago",
      text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    },
    {
      name: "Samiksha",
      avatar: "/Images/People/rev3.jpeg",
      timeOnAirbnb: "1 year on Airbnb",
      rating: 5,
      timeAgo: "3 weeks ago",
      text: "Amazing place to stay, the jacuzzi was such a nice touch after a long day at the beach. Would definitely book again on our next Goa trip.",
    },
    {
      name: "Vedant",
      avatar: "/Images/People/rev4.jpeg",
      timeOnAirbnb: "5 months on Airbnb",
      rating: 4,
      timeAgo: "1 month ago",
      text: "Great location, very close to Candolim beach and good restaurants nearby. The apartment was clean and the host was quick to respond to messages.",
    },
  ],

  location: {
    area: "Candolim, Goa, India",
    description:
      "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.",
  },

 nearbyStays: [
    {
      title: "Beautiful Studio with a view to die for",
      price: 23600,
      rating: 4.91,
      image: "/Images/Nearby/1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg",
    },
    {
      title: "NAQAB - 1bhk with private pool",
      price: 42218,
      rating: 4.95,
      image: "/Images/Nearby/3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg",
    },
    {
      title: "Greentique Luxury Flat with plunge pool, Calangute",
      price: 44506,
      rating: 4.94,
      image: "/Images/Nearby/3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg",
    },
    {
      title: "The Tropical Studio | 5 mins to Beach",
      price: 22824,
      rating: 4.96,
      image: "/Images/Nearby/3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg",
    },
    {
      title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
      price: 39942,
      rating: 4.95,
      image: "/Images/Nearby/4fede77d-7a71-446f-89e3-263af937f3fa.jpeg",
    },
  ],
};

export default listing;