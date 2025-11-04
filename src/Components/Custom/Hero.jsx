// src/Components/Custom/Hero.jsx (Enhanced)
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Calendar, Users, ArrowRight, Star, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

function Hero() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Planning",
      description: "Get personalized itineraries created by artificial intelligence"
    },
    {
      icon: MapPin,
      title: "50K+ Destinations",
      description: "Explore destinations worldwide with detailed guides"
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Optimized daily plans based on your preferences"
    },
    {
      icon: Users,
      title: "Group Planning",
      description: "Perfect for solo travelers, couples, and groups"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      location: "Bali Trip",
      rating: 5,
      comment: "The AI itinerary was perfect! Saved me 10+ hours of planning.",
      avatar: "👩"
    },
    {
      name: "Mike Rodriguez",
      location: "Europe Tour",
      rating: 5,
      comment: "Best trip planning experience ever. Everything was perfectly organized.",
      avatar: "👨"
    },
    {
      name: "Emily Johnson",
      location: "Japan Adventure",
      rating: 5,
      comment: "The daily plans were so detailed and practical. Highly recommended!",
      avatar: "👩"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-gray-200 shadow-sm mb-8"
          >
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">
              Trusted by 10,000+ travelers worldwide
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Plan Your Perfect
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Trip with AI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Get personalized itineraries, smart recommendations, and seamless planning 
            powered by artificial intelligence. Your dream vacation is just a click away.
          </motion.p>

          <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 }}
  className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
>
  <Link to="/create">
    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
      Start Planning Free
      <ArrowRight className="w-5 h-5" />
    </button>
  </Link>
  <Link to="/discover">
    <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
      Explore Destinations
    </button>
  </Link>
</motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto mb-16"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">50K+</div>
              <div className="text-gray-600">Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">100K+</div>
              <div className="text-gray-600">Trips Planned</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">95%</div>
              <div className="text-gray-600">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Travelers Say</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our users have to say about their experience.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-2xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm italic">"{testimonial.comment}"</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Adventure?</h2>
          <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
            Join thousands of travelers who trust TripPlanar to create their perfect itineraries.
          </p>
          <Link to="/create">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2 mx-auto">
              Create Your First Trip
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default Hero;