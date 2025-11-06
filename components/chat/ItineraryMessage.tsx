'use client';

import { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, MapPin, Clock, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useItineraryView } from '@/contexts/ItineraryViewContext';

interface ItineraryMessageProps {
  message: {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
  };
}

export default function ItineraryMessage({ message }: ItineraryMessageProps) {
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);
  const { showItinerary, toggleItinerary } = useItineraryView();

  // Mock itinerary data for the preview
  const mockItinerary = {
    id: 'itin-001',
    title: 'Miami Corporate Retreat',
    destination: 'Miami Beach, Florida',
    duration: '3 Days, 2 Nights',
    totalCost: 4500,
    days: [
      {
        day: 1,
        date: 'Monday, December 2, 2024',
        activities: ['Airport Transfer', 'Hotel Check-in', 'Welcome Dinner'],
        cost: 1200
      },
      {
        day: 2,
        date: 'Tuesday, December 3, 2024',
        activities: ['Team Building Yacht', 'Networking Event'],
        cost: 2250
      },
      {
        day: 3,
        date: 'Wednesday, December 4, 2024',
        activities: ['Beach Yoga', 'Airport Transfer'],
        cost: 1050
      }
    ]
  };

  return (
    <div className="flex items-start space-x-3 mb-6">
      {/* AI Avatar */}
      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
        <span className="text-white text-sm font-medium">AI</span>
      </div>

      <div className="flex-1 max-w-4xl">
        {/* Message Text */}
        <div className="bg-gray-100 rounded-lg p-4 mb-3">
          <p className="text-gray-800">{message.text}</p>
        </div>

        {/* Itinerary Preview Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{mockItinerary.title}</h3>
                  <p className="text-sm text-gray-500">
                    {mockItinerary.destination} • {mockItinerary.duration}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900">${mockItinerary.totalCost.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Total Cost</p>
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4 mb-4">
              {mockItinerary.days.map((day) => (
                <div key={day.day} className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-900">Day {day.day}</p>
                  <p className="text-xs text-gray-500 mb-2">{day.date.split(',')[0]}</p>
                  <p className="text-sm text-blue-600 font-medium">${day.cost}</p>
                  <p className="text-xs text-gray-500">{day.activities.length} activities</p>
                </div>
              ))}
            </div>

            {/* Expandable Details */}
            <AnimatePresence>
              {isPreviewExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gray-100 pt-4 mt-4"
                >
                  <div className="space-y-3">
                    {mockItinerary.days.map((day) => (
                      <div key={day.day} className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-600 text-sm font-medium">{day.day}</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{day.date}</p>
                          <div className="mt-2 space-y-1">
                            {day.activities.map((activity, index) => (
                              <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                                <Clock className="h-3 w-3" />
                                <span>{activity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium text-gray-900">${day.cost}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Buttons */}
          <div className="p-4 bg-gray-50 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setIsPreviewExpanded(!isPreviewExpanded)}
                className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                {isPreviewExpanded ? (
                  <>
                    <ChevronUp className="h-4 w-4" />
                    <span>Show less</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" />
                    <span>Show more details</span>
                  </>
                )}
              </button>

              <button
                onClick={toggleItinerary}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showItinerary
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {showItinerary ? 'Hide Itinerary Panel' : 'Open Itinerary Panel'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}