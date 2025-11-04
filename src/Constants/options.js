// Constants/options.js

export const selectTravelList = [
  {
    id: 1,
    title: "Romantic Getaway",
    desc: "Perfect for couples looking for a cozy escape with candlelit dinners and scenic views.",
    icon: "❤️",
    people: 2,
    tags: ["couples", "romantic", "intimate"],
    budgetRange: "medium-high"
  },
  {
    id: 2,
    title: "Family Vacation",
    desc: "Enjoy fun activities and attractions for all age groups with family-friendly accommodations.",
    icon: "👨‍👩‍👧‍👦",
    people: 4,
    tags: ["family", "kids", "all-ages"],
    budgetRange: "medium"
  },
  {
    id: 3,
    title: "Solo Adventure",
    desc: "Explore the world on your own terms, meet new people, and discover yourself.",
    icon: "🧳",
    people: 1,
    tags: ["solo", "adventure", "self-discovery"],
    budgetRange: "low-medium"
  },
  {
    id: 4,
    title: "Friends Trip",
    desc: "Make unforgettable memories with your best buddies through shared adventures.",
    icon: "🎉",
    people: 3,
    tags: ["friends", "group", "fun"],
    budgetRange: "medium"
  },
  {
    id: 5,
    title: "Luxury Retreat",
    desc: "Indulge in high-end experiences, gourmet dining, and ultimate comfort.",
    icon: "💎",
    people: 2,
    tags: ["luxury", "premium", "exclusive"],
    budgetRange: "high"
  },
  {
    id: 6,
    title: "Business Travel",
    desc: "Efficient trips with premium amenities and convenient locations for work.",
    icon: "💼",
    people: 1,
    tags: ["business", "professional", "networking"],
    budgetRange: "high"
  }
];

export const selectBudgetOption = [
  {
    id: 1,
    title: "Budget",
    desc: "Affordable options with essential amenities for budget-conscious travelers.",
    icon: "💸",
    range: "$0-50/day",
    averageDaily: 25,
    tags: ["economical", "hostels", "public-transport"]
  },
  {
    id: 2,
    title: "Standard",
    desc: "Balanced experience with comfort and value for money.",
    icon: "💰",
    range: "$50-150/day",
    averageDaily: 100,
    tags: ["comfort", "hotels", "mix-transport"]
  },
  {
    id: 3,
    title: "Premium",
    desc: "Enjoy upgraded services and better locations without going overboard.",
    icon: "💼",
    range: "$150-300/day",
    averageDaily: 225,
    tags: ["premium", "boutique", "private-transport"]
  },
  {
    id: 4,
    title: "Luxury",
    desc: "Top-tier services, 5-star stays, and unforgettable experiences.",
    icon: "🛎️",
    range: "$300+/day",
    averageDaily: 400,
    tags: ["luxury", "5-star", "exclusive"]
  },
  {
    id: 5,
    title: "Backpacker",
    desc: "Minimalist and flexible travel ideal for adventurers on a shoestring.",
    icon: "🎒",
    range: "$0-30/day",
    averageDaily: 15,
    tags: ["minimalist", "hostels", "adventure"]
  }
];

export const tripDurations = [
  { id: 1, days: 3, label: "Weekend Getaway", desc: "Perfect for a short break" },
  { id: 2, days: 5, label: "Extended Weekend", desc: "4-5 days of exploration" },
  { id: 3, days: 7, label: "One Week", desc: "Full week of adventure" },
  { id: 4, days: 10, label: "10 Days", desc: "Extended vacation" },
  { id: 5, days: 14, label: "Two Weeks", desc: "Comprehensive experience" },
  { id: 6, days: 21, label: "Three Weeks", desc: "Deep cultural immersion" },
  { id: 7, days: 30, label: "One Month", desc: "Long-term travel" }
];

export const travelInterests = [
  { id: 1, name: "Adventure", icon: "🏔️", desc: "Hiking, sports, outdoor activities" },
  { id: 2, name: "Culture", icon: "🏛️", desc: "Museums, historical sites, local traditions" },
  { id: 3, name: "Food & Drink", icon: "🍜", desc: "Local cuisine, cooking classes, food tours" },
  { id: 4, name: "Relaxation", icon: "🏖️", desc: "Beaches, spas, wellness retreats" },
  { id: 5, name: "Shopping", icon: "🛍️", desc: "Markets, malls, local crafts" },
  { id: 6, name: "Nightlife", icon: "🌃", desc: "Bars, clubs, evening entertainment" },
  { id: 7, name: "Nature", icon: "🌲", desc: "Parks, wildlife, natural wonders" },
  { id: 8, name: "Photography", icon: "📸", desc: "Scenic spots, iconic landmarks" }
];

export const accommodationTypes = [
  { id: 1, type: "Hotel", icon: "🏨", desc: "Traditional hotel stays" },
  { id: 2, type: "Hostel", icon: "🛏️", desc: "Budget-friendly shared accommodation" },
  { id: 3, type: "Vacation Rental", icon: "🏠", desc: "Apartments, villas, Airbnb" },
  { id: 4, type: "Resort", icon: "🌴", desc: "All-inclusive luxury resorts" },
  { id: 5, type: "Boutique", icon: "💫", desc: "Unique, character-filled properties" },
  { id: 6, type: "Eco-Lodge", icon: "🌱", desc: "Sustainable, nature-focused stays" }
];

// API endpoints for Axios calls
export const API_ENDPOINTS = {
  GENERATE_ITINERARY: '/api/generate-itinerary',
  SAVE_TRIP: '/api/save-trip',
  GET_DESTINATION_INFO: '/api/destination-info',
  GET_WEATHER: '/api/weather',
  GET_FLIGHTS: '/api/flights',
  GET_HOTELS: '/api/hotels'
};

// If you don't want to use Axios yet, you can comment out the API endpoints
// and remove the Axios-related code from CreateTrip.jsx