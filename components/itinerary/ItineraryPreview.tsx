'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  ExternalLink,
  Maximize2,
  X,
  Download,
  Share2,
  Edit3,
  CheckCircle
} from 'lucide-react';
import { DayItinerary, ItineraryItem } from '../../types';

interface ItineraryPreviewProps {
  itinerary: {
    id: string;
    title: string;
    destination: string;
    duration: string;
    totalCost: number;
    days: DayItinerary[];
    generatedAt: Date;
  };
  onOpen?: () => void;
  className?: string;
}

interface ItineraryCanvasModalProps {
  isOpen: boolean;
  onClose: () => void;
  itinerary: ItineraryPreviewProps['itinerary'];
}

// Chat Preview Component (appears in chat messages)
export function ItineraryPreview({ itinerary, onOpen, className = '' }: ItineraryPreviewProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getPreviewDays = () => {
    return itinerary.days.slice(0, 3); // Show first 3 days in preview
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white border-2 border-gray-200 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary-300 hover:shadow-lg ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onOpen}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{itinerary.title}</h3>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{itinerary.destination}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                <span>{itinerary.duration}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-4 w-4 mr-1" />
                <span>{formatCurrency(itinerary.totalCost)}</span>
              </div>
            </div>
          </div>
          
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            className="bg-white p-2 rounded-lg shadow-sm"
          >
            <ExternalLink className="h-5 w-5 text-primary-600" />
          </motion.div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="p-4">
        <div className="space-y-3">
          {getPreviewDays().map((day, index) => (
            <div key={day.id} className="flex items-start space-x-3">
              <div className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
                {day.day}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {day.date}
                </p>
                <p className="text-xs text-gray-600 truncate">
                  {day.items.length} activities • {day.items.slice(0, 2).map(item => item.title).join(', ')}
                  {day.items.length > 2 && '...'}
                </p>
              </div>
            </div>
          ))}
          
          {itinerary.days.length > 3 && (
            <div className="text-center py-2">
              <span className="text-sm text-gray-500">
                +{itinerary.days.length - 3} more days
              </span>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Click to open full itinerary</span>
            <motion.div
              animate={{ x: isHovered ? 5 : 0 }}
              className="text-primary-600 font-medium flex items-center"
            >
              View Details
              <Maximize2 className="h-4 w-4 ml-1" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Full Canvas Modal (opens when preview is clicked)
export function ItineraryCanvasModal({ isOpen, onClose, itinerary }: ItineraryCanvasModalProps) {
  const [activeDay, setActiveDay] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  if (!isOpen) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'flight': return '✈️';
      case 'hotel': return '🏨';
      case 'restaurant': return '🍽️';
      case 'activity': return '🎯';
      default: return '📍';
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">{itinerary.title}</h1>
                <div className="flex items-center space-x-6 text-primary-100 mt-2">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span>{itinerary.destination}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    <span>{itinerary.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    <span>{formatCurrency(itinerary.totalCost)}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors"
                >
                  <Edit3 className="h-5 w-5" />
                </button>
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors">
                  <Download className="h-5 w-5" />
                </button>
                <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
                <button
                  onClick={onClose}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex h-[calc(90vh-140px)]">
            {/* Day Navigation Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200 overflow-y-auto">
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Itinerary Days</h3>
                <div className="space-y-2">
                  {itinerary.days.map((day, index) => (
                    <button
                      key={day.id}
                      onClick={() => setActiveDay(index)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        activeDay === index
                          ? 'bg-primary-100 border-primary-200 border'
                          : 'bg-white hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-medium ${
                          activeDay === index ? 'text-primary-700' : 'text-gray-900'
                        }`}>
                          Day {day.day}
                        </span>
                        <span className="text-xs text-gray-500">
                          {day.items.length} items
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{day.date}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                {itinerary.days[activeDay] && (
                  <motion.div
                    key={activeDay}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        Day {itinerary.days[activeDay].day}
                      </h2>
                      <p className="text-gray-600">{itinerary.days[activeDay].date}</p>
                    </div>

                    <div className="space-y-4">
                      {itinerary.days[activeDay].items.map((item, itemIndex) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: itemIndex * 0.1 }}
                          className={`bg-white border rounded-xl p-4 shadow-sm ${
                            isEditing ? 'hover:border-primary-300 cursor-pointer' : ''
                          }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div className="text-2xl">{getActivityIcon(item.type)}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <Clock className="h-4 w-4 mr-1" />
                                    {item.time}
                                  </div>
                                  <div className="flex items-center">
                                    <DollarSign className="h-4 w-4 mr-1" />
                                    {item.cost}
                                  </div>
                                </div>
                              </div>
                              
                              <p className="text-gray-600 mt-1">{item.description}</p>
                              
                              <div className="flex items-center mt-2 text-sm text-gray-500">
                                <MapPin className="h-4 w-4 mr-1" />
                                {item.location}
                              </div>
                              
                              {isEditing && (
                                <div className="mt-3 flex items-center space-x-2">
                                  <button className="text-xs bg-primary-100 text-primary-700 px-3 py-1 rounded-full hover:bg-primary-200">
                                    Edit
                                  </button>
                                  <button className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full hover:bg-red-200">
                                    Remove
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {isEditing && (
                      <button className="w-full border-2 border-dashed border-gray-300 rounded-xl p-4 text-gray-500 hover:border-primary-300 hover:text-primary-600 transition-colors">
                        + Add Activity
                      </button>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Generated {itinerary.generatedAt.toLocaleDateString()}
              </div>
              <div className="flex items-center space-x-3">
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve Itinerary
                </button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                  Request Changes
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Hook for managing itinerary modal state
export function useItineraryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentItinerary, setCurrentItinerary] = useState<ItineraryPreviewProps['itinerary'] | null>(null);

  const openItinerary = (itinerary: ItineraryPreviewProps['itinerary']) => {
    setCurrentItinerary(itinerary);
    setIsOpen(true);
  };

  const closeItinerary = () => {
    setIsOpen(false);
    setCurrentItinerary(null);
  };

  return {
    isOpen,
    currentItinerary,
    openItinerary,
    closeItinerary,
  };
}