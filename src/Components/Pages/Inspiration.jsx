// src/Components/Pages/Inspiration.jsx (Fully Functional)
import { motion } from 'framer-motion';
import { Star, Heart, Share2, MapPin, Calendar, Users, ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Inspiration = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [favorites, setFavorites] = useState(new Set());
  const [readStories, setReadStories] = useState(new Set());
  const [stories, setStories] = useState([
    {
      id: 1,
      title: "7 Days in Japanese Countryside",
      author: "Sarah Chen",
      image: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=400",
      likes: 234,
      reads: 1200,
      category: "adventure",
      duration: "7 days",
      budget: "$$",
      description: "Discovering hidden temples and local onsens in rural Japan. An unforgettable journey through traditional villages and breathtaking landscapes.",
      highlights: ["Traditional Ryokan Stay", "Mountain Temple Visits", "Local Cuisine Experience"],
      fullContent: `# 7 Days in Japanese Countryside

## Day 1: Arrival in Tokyo
Arrived at Narita Airport and took the bullet train to Kyoto. The efficiency of Japanese transportation is incredible!

## Day 2-3: Kyoto Temples
Visited Fushimi Inari Shrine with its thousands of torii gates. The evening spent in a traditional ryokan with kaiseki dinner.

## Day 4-5: Rural Exploration
Traveled to the Japanese Alps. Stayed in a family-run minshuku and experienced authentic rural life.

## Day 6-7: Onsen Experience
Relaxed in natural hot springs and explored local markets. The perfect end to an amazing journey!

## Tips:
- Get a JR Pass for unlimited train travel
- Learn basic Japanese phrases
- Try local convenience store food - it's amazing!`
    },
    {
      id: 2, 
      title: "Digital Nomad Life in Bali",
      author: "Mike Rodriguez",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400",
      likes: 189,
      reads: 980,
      category: "adventure",
      duration: "3 months",
      budget: "$$",
      description: "How I balanced work and paradise for 3 months in Ubud. From co-working spaces to sunset beach sessions.",
      highlights: ["Co-working Spaces", "Beach Sunsets", "Local Community"],
      fullContent: `# Digital Nomad Life in Bali

## Finding the Perfect Workspace
Bali has incredible co-working spaces! My favorites were:
- Dojo Bali in Canggu
- Outpost in Ubud
- Tropical Nomad in Seminyak

## Daily Routine
6:00 AM - Morning yoga and meditation
8:00 AM - Work session at co-working space
12:00 PM - Lunch at local warung
2:00 PM - More work or meetings
5:00 PM - Beach time or exploring
7:00 PM - Dinner and networking

## Cost of Living
- Accommodation: $400-800/month
- Food: $200-300/month
- Co-working: $100/month
- Transportation: $50/month

Total: ~$750-1250/month`
    },
    {
      id: 3,
      title: "Romantic Parisian Escape",
      author: "Emma Wilson",
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400",
      likes: 312,
      reads: 1500,
      category: "romantic",
      duration: "5 days",
      budget: "$$$",
      description: "A magical journey through the city of love with candlelit dinners and scenic walks along the Seine.",
      highlights: ["Eiffel Tower Dinner", "Seine River Cruise", "Montmartre Exploration"],
      fullContent: `# Romantic Parisian Escape

## Day 1: Arrival and Eiffel Tower
Checked into our boutique hotel near Champ de Mars. Evening reservation at Madame Brasserie in the Eiffel Tower - breathtaking views!

## Day 2: Art and Culture
Morning at Louvre Museum (book tickets in advance!). Afternoon stroll through Tuileries Garden. Romantic dinner cruise on the Seine.

## Day 3: Montmartre Magic
Explored Sacré-Cœur Basilica and the artistic streets of Montmartre. Lunch at a charming sidewalk cafe.

## Day 4: Shopping and Gardens
Luxury shopping on Champs-Élysées. Picnic in Luxembourg Gardens. Evening at Moulin Rouge show.

## Day 5: Farewell Paris
Last morning at local patisseries. Purchased souvenirs before heading to CDG airport.

## Romantic Tips:
- Sunset at Trocadéro for best Eiffel Tower photos
- Book restaurants 2-3 weeks in advance
- Learn basic French phrases`
    }
  ]);

  const navigate = useNavigate();
  const [selectedStory, setSelectedStory] = useState(null);
  const [showStoryModal, setShowStoryModal] = useState(false);

  const categories = [
    { id: 'all', name: 'All Stories' },
    { id: 'adventure', name: 'Adventure' },
    { id: 'romantic', name: 'Romantic' },
    { id: 'family', name: 'Family' },
    { id: 'luxury', name: 'Luxury' },
    { id: 'budget', name: 'Budget' }
  ];

  const filteredStories = activeCategory === 'all' 
    ? stories 
    : stories.filter(story => story.category === activeCategory);

  // Toggle favorite status
  const handleLike = (storyId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(storyId)) {
        newFavorites.delete(storyId);
        // Decrease like count
        setStories(prevStories => 
          prevStories.map(story => 
            story.id === storyId 
              ? { ...story, likes: Math.max(0, story.likes - 1) }
              : story
          )
        );
        toast.info('💔 Removed from favorites');
      } else {
        newFavorites.add(storyId);
        // Increase like count
        setStories(prevStories => 
          prevStories.map(story => 
            story.id === storyId 
              ? { ...story, likes: story.likes + 1 }
              : story
          )
        );
        toast.success('❤️ Added to favorites!');
      }
      return newFavorites;
    });
  };

  // Mark story as read and show full content
  const handleReadStory = (story) => {
    // Mark as read
    setReadStories(prev => new Set(prev).add(story.id));
    
    // Increase read count
    setStories(prevStories => 
      prevStories.map(s => 
        s.id === story.id 
          ? { ...s, reads: s.reads + 1 }
          : s
      )
    );

    // Show full story in modal
    setSelectedStory(story);
    setShowStoryModal(true);
  };

  const handleShare = async (story) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: story.title,
          text: story.description,
          url: window.location.href,
        });
        toast.success('✅ Story shared successfully!');
      } catch (err) {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(`${story.title} - ${story.description}`);
      toast.success('📋 Story copied to clipboard!');
    }
  };

  // Get user's favorite stories
  const favoriteStories = stories.filter(story => favorites.has(story.id));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Travel Inspiration & Stories
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover real travel experiences, tips, and stories from our community of adventurers
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 justify-center mb-8"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Favorites Section */}
        {favorites.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-500 fill-current" />
              Your Favorite Stories ({favorites.size})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {favoriteStories.map((story) => (
                <motion.div
                  key={`fav-${story.id}`}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-red-200"
                >
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{story.title}</h3>
                    <button
                      onClick={() => handleReadStory(story)}
                      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Read Story
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
            >
              <div className="relative">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1 text-sm font-semibold">
                  {story.budget}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/60 text-white rounded-full px-3 py-1 text-sm flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {story.duration}
                </div>
                {/* Read Badge */}
                {readStories.has(story.id) && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white rounded-full px-2 py-1 text-xs">
                    ✓ Read
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {story.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {story.description}
                </p>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {story.highlights.map((highlight, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{story.reads} reads</span>
                    </div>
                    <div>By {story.author}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleLike(story.id)}
                    className={`flex items-center gap-2 transition-colors ${
                      favorites.has(story.id)
                        ? 'text-red-500'
                        : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.has(story.id) ? 'fill-current' : ''}`} />
                    <span>{story.likes}</span>
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleShare(story)}
                      className="p-2 text-gray-500 hover:text-blue-500 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleReadStory(story)}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      Read Story
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredStories.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold text-gray-600 mb-2">No stories found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </motion.div>
        )}

        {/* Story Detail Modal */}
        {showStoryModal && selectedStory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedStory.title}</h2>
                  <div className="flex items-center gap-4 text-gray-600">
                    <span>By {selectedStory.author}</span>
                    <span>•</span>
                    <span>{selectedStory.reads} reads</span>
                    <span>•</span>
                    <span>{selectedStory.likes} likes</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowStoryModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ✕
                </button>
              </div>

              <img
                src={selectedStory.image}
                alt={selectedStory.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />

              <div className="prose prose-lg max-w-none">
                <div 
                  className="text-gray-700 leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: selectedStory.fullContent.replace(/\n/g, '<br/>') }}
                />
              </div>

              <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => handleLike(selectedStory.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    favorites.has(selectedStory.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.has(selectedStory.id) ? 'fill-current' : ''}`} />
                  {favorites.has(selectedStory.id) ? 'Liked' : 'Like'} ({selectedStory.likes})
                </button>
                <button
                  onClick={() => handleShare(selectedStory)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  Share Story
                </button>
                <button
                  onClick={() => setShowStoryModal(false)}
                  className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inspiration;