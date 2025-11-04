// src/Components/Pages/Discover.jsx (Fixed - No Duplicate Toasts)
import { motion } from 'framer-motion';
import { MapPin, Star, Users, Calendar, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

const Discover = () => {
  const navigate = useNavigate();
  const [clickedButtons, setClickedButtons] = useState(new Set());

  const popularDestinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400",
      rating: 4.8,
      travelers: 1243,
      description: "Tropical paradise with beautiful beaches and rich culture",
      bestTime: "April-October",
      priceRange: "$$"
    },
    {
      id: 2,
      name: "Paris, France",
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400",
      rating: 4.7,
      travelers: 1892,
      description: "The city of love with iconic landmarks and cuisine",
      bestTime: "March-May",
      priceRange: "$$$"
    },
    {
      id: 3,
      name: "Tokyo, Japan",
      image: "https://images.unsplash.com/photo-1540959733332-8ab4de18b8db?w=400",
      rating: 4.9,
      travelers: 956,
      description: "Blend of traditional culture and modern technology",
      bestTime: "March-May, September-November",
      priceRange: "$$$"
    },
    {
      id: 4,
      name: "New York, USA",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
      rating: 4.6,
      travelers: 2156,
      description: "The city that never sleeps with endless attractions",
      bestTime: "April-June, September-November",
      priceRange: "$$$"
    },
    {
      id: 5,
      name: "Bangkok, Thailand",
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400",
      rating: 4.5,
      travelers: 1789,
      description: "Vibrant city with amazing street food and temples",
      bestTime: "November-February",
      priceRange: "$"
    },
    {
      id: 6,
      name: "Santorini, Greece",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400",
      rating: 4.8,
      travelers: 1345,
      description: "Stunning island with white buildings and blue domes",
      bestTime: "June-September",
      priceRange: "$$$"
    }
  ];

  const handlePlanTrip = (destination, e) => {
    // Prevent multiple clicks and event bubbling
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }

    // Check if this button was already clicked to prevent multiple toasts
    if (clickedButtons.has(destination.id)) {
      return;
    }

    // Add to clicked buttons set
    setClickedButtons(prev => new Set(prev).add(destination.id));

    // Store the selected destination
    localStorage.setItem('selectedDestination', destination.name);
    
    // Show toast only once
    toast.success(`🎉 Let's plan your trip to ${destination.name}!`);
    
    // Navigate after a short delay
    setTimeout(() => {
      navigate('/create', { 
        state: { 
          prefillData: { 
            location: destination.name,
          }
        }
      });
      
      // Remove from clicked buttons after navigation
      setTimeout(() => {
        setClickedButtons(prev => {
          const newSet = new Set(prev);
          newSet.delete(destination.id);
          return newSet;
        });
      }, 1000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Discover Amazing Destinations
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore handpicked travel destinations curated by our AI. Click "Plan Trip" to start creating your personalized itinerary.
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <div className="mb-8">
          <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full">
                <input
                  type="text"
                  placeholder="🔍 Search destinations..."
                  className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 dark:text-white"
                />
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <select className="p-3 border border-gray-300 dark:border-zinc-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white">
                  <option>All Categories</option>
                  <option>Beach</option>
                  <option>Mountain</option>
                  <option>City</option>
                  <option>Cultural</option>
                </select>
                <select className="p-3 border border-gray-300 dark:border-zinc-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white">
                  <option>Any Budget</option>
                  <option>Budget ($)</option>
                  <option>Standard ($$)</option>
                  <option>Luxury ($$$)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDestinations.map((destination) => (
            <motion.div
              key={destination.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold">{destination.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/60 text-white rounded-full px-3 py-1 text-sm">
                  {destination.priceRange}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {destination.name}
                  </h3>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {destination.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>Best time: {destination.bestTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>{destination.travelers.toLocaleString()} travelers</span>
                  </div>
                </div>

                <button
                  onClick={(e) => handlePlanTrip(destination, e)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-gradient-to-r group-hover:from-blue-700 group-hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={clickedButtons.has(destination.id)}
                >
                  {clickedButtons.has(destination.id) ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Planning...
                    </>
                  ) : (
                    <>
                      Plan Trip
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Can't Find Your Dream Destination?</h2>
          <p className="text-blue-100 mb-6 text-lg">
            Our AI can create a custom itinerary for any destination in the world!
          </p>
          <Link to="/create">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2 mx-auto">
              Create Custom Trip
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Discover;