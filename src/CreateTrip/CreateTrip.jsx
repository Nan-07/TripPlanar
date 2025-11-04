// CreateTrip/CreateTrip.jsx (Complete Fixed Version)
import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadScript, Autocomplete } from '@react-google-maps/api';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { 
  selectBudgetOption, 
  selectTravelList, 
  tripDurations,
  travelInterests,
  accommodationTypes,
  API_ENDPOINTS 
} from '../Constants/options';
import { 
  Sparkles, MapPin, Calendar, DollarSign, Users, 
  ArrowLeft, ArrowRight, Heart, Star, Globe,
  Home
} from 'lucide-react';

// Import AiModal - Make sure this path is correct
import AiModal from '../Service/AiModal';

const libraries = ['places'];

// Create Axios instance with base configuration
// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
//   timeout: 30000,
//   headers: {
//     'Content-Type': 'application/json',
//   }
// });

const CreateTrip = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    location: '',
    noOfDays: '',
    budget: '',
    traveler: '',
    interests: [],
    accommodation: ''
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [destinationInfo, setDestinationInfo] = useState(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [generatedTrip, setGeneratedTrip] = useState(null);
  const autoCompleteRef = useRef(null);

  const steps = [
    { number: 1, title: 'Destination', icon: MapPin },
    { number: 2, title: 'Duration', icon: Calendar },
    { number: 3, title: 'Interests', icon: Heart },
    { number: 4, title: 'Budget', icon: DollarSign },
    { number: 5, title: 'Travel Style', icon: Users },
  ];
  useEffect(() => {
    if (location.state?.prefillData) {
      setFormData(prev => ({
        ...prev,
        ...location.state.prefillData
      }));
      toast.info(`📍 Planning trip to ${location.state.prefillData.location}`);
    }
  }, [location.state]);
  // Handle Google Places selection
  const handlePlaceChanged = () => {
    if (autoCompleteRef.current) {
      const place = autoCompleteRef.current.getPlace();
      const location = place?.formatted_address || place?.name;
      if (location) {
        handleInputChange('location', location);
        toast.success(`📍 Selected: ${location}`);
      }
    }
  };

  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    
    // Auto-advance logic
    if (name === 'location' && value && currentStep === 1) {
      setTimeout(() => nextStep(), 600);
    } else if (name === 'noOfDays' && value && currentStep === 2) {
      setTimeout(() => nextStep(), 600);
    } else if (name === 'interests' && value.length > 0 && currentStep === 3) {
      setTimeout(() => nextStep(), 600);
    } else if (name === 'budget' && value && currentStep === 4) {
      setTimeout(() => nextStep(), 600);
    }
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => {
      const currentInterests = prev.interests || [];
      const isSelected = currentInterests.includes(interest);
      
      const updatedInterests = isSelected
        ? currentInterests.filter(item => item !== interest)
        : [...currentInterests, interest];
      
      return { ...prev, interests: updatedInterests };
    });
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const onGenerateTrip = async () => {
    if (!formData?.location || !formData?.noOfDays || !formData?.budget || !formData?.traveler) {
      toast.error('Please fill all required fields before generating your trip!');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGeneratedTrip(formData);
    setShowAiModal(true);
    setIsGenerating(false);
    toast.success('🎉 Your AI trip plan is ready!');
  };

  // Calculate total budget estimate
  const calculateBudgetEstimate = () => {
    const budgetOption = selectBudgetOption.find(opt => opt.title === formData.budget);
    const days = parseInt(formData.noOfDays) || 0;
    const travelers = parseInt(formData.traveler) || 1;
    
    if (budgetOption && days > 0) {
      return budgetOption.averageDaily * days * travelers;
    }
    return 0;
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      location: '',
      noOfDays: '',
      budget: '',
      traveler: '',
      interests: [],
      accommodation: ''
    });
    setCurrentStep(1);
    setShowAiModal(false);
    setGeneratedTrip(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-purple-900/20">
      {/* Navigation Bar */}
      <div className="bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Step {currentStep} of {steps.length}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-6 left-12 right-12 h-1 bg-gray-200 dark:bg-zinc-700 -z-10">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              <motion.div 
                className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  currentStep >= step.number 
                    ? 'bg-gradient-to-br from-blue-500 to-purple-500 border-transparent text-white shadow-lg' 
                    : 'border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-400'
                }`}
                whileHover={{ scale: 1.1 }}
              >
                <step.icon className="w-5 h-5" />
              </motion.div>
              <span className={`mt-2 text-sm font-medium ${
                currentStep >= step.number 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-gray-500 dark:text-gray-400'
              }`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200/50 dark:border-zinc-700/50"
            >
              
              {/* Step 1: Destination */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <MapPin className="w-8 h-8 text-blue-600" />
                    Where do you want to go? ✈️
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                    Tell us your dream destination and we'll make it happen
                  </p>
                  
                  <LoadScript 
                    googleMapsApiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY} 
                    libraries={libraries}
                  >
                    <Autocomplete
                      onLoad={(ref) => (autoCompleteRef.current = ref)}
                      onPlaceChanged={handlePlaceChanged}
                    >
                      <input
                        type="text"
                        placeholder="🌍 Search for cities, countries, or landmarks..."
                        className="w-full p-4 text-lg border-2 border-gray-200 dark:border-zinc-600 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 dark:bg-zinc-700 dark:text-white transition-all duration-300"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                      />
                    </Autocomplete>
                  </LoadScript>

                  {/* Popular Destinations */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">✨ Popular Destinations</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['Paris, France', 'Tokyo, Japan', 'Bali, Indonesia', 'New York, USA'].map((city) => (
                        <motion.button
                          key={city}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleInputChange('location', city)}
                          className={`p-3 rounded-xl text-sm font-medium transition-all ${
                            formData?.location === city
                              ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-2 border-blue-300'
                              : 'bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 hover:bg-blue-50'
                          }`}
                        >
                          {city}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Duration */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <Calendar className="w-8 h-8 text-blue-600" />
                    How long is your trip? 📅
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                    Choose your travel duration for a perfectly paced itinerary
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {tripDurations.map((duration) => (
                      <motion.button
                        key={duration.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleInputChange('noOfDays', duration.days)}
                        className={`p-6 rounded-2xl border-2 text-center transition-all ${
                          formData?.noOfDays === duration.days
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow-lg'
                            : 'border-gray-200 dark:border-zinc-600 hover:border-blue-300'
                        }`}
                      >
                        <div className="text-2xl font-bold">{duration.days}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{duration.label}</div>
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{duration.desc}</div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Custom Input */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Or enter custom number of days:
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="90"
                      placeholder="e.g., 12"
                      className="w-full p-4 border-2 border-gray-200 dark:border-zinc-600 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 dark:bg-zinc-700 dark:text-white transition-all duration-300"
                      onChange={(e) => handleInputChange('noOfDays', parseInt(e.target.value))}
                      value={formData?.noOfDays || ''}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Interests */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <Heart className="w-8 h-8 text-blue-600" />
                    What are you interested in? 🎯
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                    Select your interests for personalized recommendations
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {travelInterests.map((interest) => (
                      <motion.button
                        key={interest.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleInterestToggle(interest.name)}
                        className={`p-4 rounded-2xl border-2 text-center transition-all ${
                          formData?.interests?.includes(interest.name)
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 shadow-lg'
                            : 'border-gray-200 dark:border-zinc-600 hover:border-green-300'
                        }`}
                      >
                        <div className="text-2xl mb-2">{interest.icon}</div>
                        <div className="font-semibold text-sm">{interest.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{interest.desc}</div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Budget */}
              {currentStep === 4 && (
                <div>
                  <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <DollarSign className="w-8 h-8 text-blue-600" />
                    What's your budget? 💰
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                    Select your budget range for personalized recommendations
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectBudgetOption.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleInputChange('budget', item.title)}
                        className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                          formData?.budget === item.title
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg'
                            : 'border-gray-200 dark:border-zinc-600 hover:border-blue-300'
                        }`}
                      >
                        <div className="text-4xl mb-3">{item.icon}</div>
                        <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.desc}</p>
                        <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {item.range}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Travel Style */}
              {currentStep === 5 && (
                <div>
                  <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <Users className="w-8 h-8 text-blue-600" />
                    Who's traveling? 👥
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                    Choose your travel style for personalized experiences
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectTravelList.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleInputChange('traveler', item.people)}
                        className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                          formData?.traveler === item.people
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg'
                            : 'border-gray-200 dark:border-zinc-600 hover:border-blue-300'
                        }`}
                      >
                        <div className="text-4xl mb-3">{item.icon}</div>
                        <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.desc}</p>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          👤 Perfect for {item.people} {item.people === 1 ? 'person' : 'people'}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-12 pt-6 border-t border-gray-200 dark:border-zinc-700">
                <motion.button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-zinc-600 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
                  whileHover={{ scale: currentStep !== 1 ? 1.05 : 1 }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </motion.button>

                {currentStep < steps.length ? (
                  <motion.button
                    onClick={nextStep}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={onGenerateTrip}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
                    whileHover={{ scale: isGenerating ? 1 : 1.05 }}
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        AI is Planning...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate AI Trip Plan
                      </>
                    )}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Trip Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-gray-200/50 dark:border-zinc-700/50 sticky top-8"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                Trip Summary
              </h3>
              
              <div className="space-y-4">
                {formData.location && (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Destination</div>
                      <div className="font-semibold">{formData.location}</div>
                    </div>
                  </div>
                )}

                {formData.noOfDays && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Duration</div>
                      <div className="font-semibold">{formData.noOfDays} days</div>
                    </div>
                  </div>
                )}

                {formData.budget && (
                  <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <DollarSign className="w-4 h-4 text-purple-600" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Budget</div>
                      <div className="font-semibold">{formData.budget}</div>
                      {calculateBudgetEstimate() > 0 && (
                        <div className="text-xs text-gray-500">
                          Est. ${calculateBudgetEstimate().toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {formData.traveler && (
                  <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                    <Users className="w-4 h-4 text-orange-600" />
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Travelers</div>
                      <div className="font-semibold">{formData.traveler} {formData.traveler === 1 ? 'person' : 'people'}</div>
                    </div>
                  </div>
                )}

                {formData.interests && formData.interests.length > 0 && (
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Interests</div>
                    <div className="flex flex-wrap gap-1">
                      {formData.interests.map((interest, index) => (
                        <span key={index} className="px-2 py-1 bg-yellow-100 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200 text-xs rounded-full">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {!formData.location && !formData.noOfDays && !formData.budget && !formData.traveler && (
                  <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                    <Star className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Your trip summary will appear here as you plan</p>
                  </div>
                )}
              </div>

              {/* Reset Button */}
              {(formData.location || formData.noOfDays || formData.budget || formData.traveler) && (
                <button
                  onClick={resetForm}
                  className="w-full mt-6 px-4 py-2 border border-gray-300 dark:border-zinc-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors text-sm"
                >
                  Start Over
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* AI Modal - This was missing! */}
      <AiModal 
        isOpen={showAiModal} 
        onClose={() => setShowAiModal(false)} 
        tripData={generatedTrip} 
      />
    </div>
  );
};

export default CreateTrip;