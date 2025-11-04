// src/Service/AiModal.jsx
import { AnimatePresence, motion } from 'framer-motion';
import { X, Download, Share2, Calendar, MapPin, DollarSign, Users } from 'lucide-react';

const AiModal = ({ isOpen, onClose, tripData }) => {
  // Generate mock itinerary based on trip data
  const generateItinerary = (data) => {
    if (!data) return "No trip data available";
    
    const days = parseInt(data.noOfDays) || 3;
    const destination = data.location || "your destination";
    const budget = data.budget || "Standard";
    const travelers = data.traveler || 2;

    let itinerary = `🌍 Your ${days}-Day ${budget} Trip to ${destination}\n\n`;
    itinerary += `👥 For ${travelers} ${travelers === 1 ? 'person' : 'people'}\n\n`;
    
    // Generate daily plans
    for (let day = 1; day <= days; day++) {
      itinerary += `📅 Day ${day}:\n`;
      itinerary += `🌅 Morning: Explore local attractions and enjoy breakfast at a recommended cafe\n`;
      itinerary += `🌇 Afternoon: Visit cultural landmarks and enjoy local cuisine\n`;
      itinerary += `🌃 Evening: Dinner at a local restaurant and enjoy evening entertainment\n\n`;
    }
    
    itinerary += `💰 Estimated Budget: $${calculateBudget(data)}\n\n`;
    itinerary += `🎒 Packing Tips:\n- Comfortable walking shoes\n- Weather-appropriate clothing\n- Travel adapter\n- Camera\n- Essential documents\n\n`;
    itinerary += `📱 Travel Tips:\n- Download offline maps\n- Learn basic local phrases\n- Keep emergency contacts handy\n- Stay hydrated\n\n`;
    itinerary += `✨ Enjoy your amazing trip to ${destination}!`;

    return itinerary;
  };

  const calculateBudget = (data) => {
    const budgetMap = {
      'Budget': 50,
      'Standard': 120,
      'Premium': 250,
      'Luxury': 400,
      'Backpacker': 30
    };
    const daily = budgetMap[data.budget] || 100;
    const days = parseInt(data.noOfDays) || 3;
    const travelers = parseInt(data.traveler) || 2;
    return (daily * days * travelers).toLocaleString();
  };

  const itineraryContent = generateItinerary(tripData);

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([itineraryContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `trip-plan-${tripData?.location || 'destination'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-lg overflow-y-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <button
              className="absolute top-4 right-4 text-zinc-500 hover:text-red-500 transition-colors z-10"
              onClick={onClose}
            >
              <X size={24} />
            </button>

            <div className="mb-6">
              <h2 className="text-3xl font-bold mb-2">🎉 Your AI Trip Plan is Ready!</h2>
              {tripData && (
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{tripData.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{tripData.noOfDays} days</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{tripData.budget}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{tripData.traveler} {tripData.traveler == 1 ? 'person' : 'people'}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gray-100 dark:bg-zinc-700 rounded-xl p-6 mb-6">
              <pre className="whitespace-pre-wrap text-base leading-relaxed font-sans">
                {itineraryContent}
              </pre>
            </div>

            <div className="flex gap-4 justify-end">
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AiModal;