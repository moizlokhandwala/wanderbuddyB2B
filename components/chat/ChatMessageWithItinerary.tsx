'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bot, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { ItineraryPreview, ItineraryCanvasModal, useItineraryModal } from '../itinerary/ItineraryPreview';

interface ChatMessageProps {
  message: {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
    itinerary?: any; // Itinerary data if this message contains one
  };
}

export default function ChatMessageWithItinerary({ message }: ChatMessageProps) {
  const { isOpen, currentItinerary, openItinerary, closeItinerary } = useItineraryModal();
  const [isLiked, setIsLiked] = useState<boolean | null>(null);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  // Mock itinerary data for demonstration
  const mockItinerary = {
    id: 'itin-001',
    title: 'Miami Corporate Retreat',
    destination: 'Miami Beach, Florida',
    duration: '3 Days, 2 Nights',
    totalCost: 4500,
    generatedAt: new Date(),
    days: [
      {
        id: 'day-1',
        day: 1,
        date: 'Monday, December 2, 2024',
        totalCost: 1200,
        isCollapsed: false,
        items: [
          {
            id: 'item-1',
            day: 1,
            title: 'Airport Pickup & Hotel Check-in',
            description: 'Private transfer from Miami International Airport to beachfront resort',
            time: '2:00 PM',
            location: 'Miami International Airport → Ocean Drive Resort',
            cost: '$150',
            type: 'hotel' as const
          },
          {
            id: 'item-2',
            day: 1,
            title: 'Welcome Dinner at Joe\'s Stone Crab',
            description: 'Team dinner at iconic Miami Beach restaurant with ocean views',
            time: '7:00 PM',
            location: 'Joe\'s Stone Crab, South Beach',
            cost: '$200/person',
            type: 'restaurant' as const
          }
        ]
      },
      {
        id: 'day-2',
        day: 2,
        date: 'Tuesday, December 3, 2024',
        totalCost: 2250,
        isCollapsed: false,
        items: [
          {
            id: 'item-3',
            day: 2,
            title: 'Team Building Yacht Experience',
            description: 'Private yacht charter with team building activities and lunch',
            time: '9:00 AM',
            location: 'Miami Beach Marina',
            cost: '$300/person',
            type: 'activity' as const
          },
          {
            id: 'item-4',
            day: 2,
            title: 'Rooftop Networking Event',
            description: 'Evening networking with panoramic city views and cocktails',
            time: '6:00 PM',
            location: 'SUGAR Rooftop Bar',
            cost: '$150/person',
            type: 'activity' as const
          }
        ]
      },
      {
        id: 'day-3',
        day: 3,
        date: 'Wednesday, December 4, 2024',
        totalCost: 1050,
        isCollapsed: false,
        items: [
          {
            id: 'item-5',
            day: 3,
            title: 'Morning Beach Yoga & Breakfast',
            description: 'Relaxing yoga session followed by healthy breakfast',
            time: '8:00 AM',
            location: 'Ocean Drive Beach',
            cost: '$75/person',
            type: 'activity' as const
          },
          {
            id: 'item-6',
            day: 3,
            title: 'Airport Transfer & Departure',
            description: 'Comfortable transfer back to Miami International Airport',
            time: '1:00 PM',
            location: 'Resort → Miami International Airport',
            cost: '$150',
            type: 'flight' as const
          }
        ]
      }
    ]
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-6`}
      >
        <div className={`flex max-w-4xl ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Avatar */}
          <div className={`flex-shrink-0 ${message.sender === 'user' ? 'ml-3' : 'mr-3'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              message.sender === 'user' 
                ? 'bg-primary-100 text-primary-600' 
                : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
            }`}>
              {message.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>
          </div>

          {/* Message Content */}
          <div className={`flex-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block max-w-full ${
              message.sender === 'user'
                ? 'bg-primary-600 text-white rounded-l-2xl rounded-tr-2xl rounded-br-md'
                : 'bg-white border border-gray-200 rounded-r-2xl rounded-tl-2xl rounded-bl-md shadow-sm'
            } px-4 py-3`}>
              <p className={`text-sm ${message.sender === 'user' ? 'text-white' : 'text-gray-900'}`}>
                {message.text}
              </p>
            </div>

            {/* Itinerary Preview (only for AI messages with itinerary) */}
            {message.sender === 'ai' && message.itinerary && (
              <div className="mt-3">
                <ItineraryPreview 
                  itinerary={mockItinerary}
                  onOpen={() => openItinerary(mockItinerary)}
                  className="max-w-md"
                />
              </div>
            )}

            {/* Message Actions */}
            {message.sender === 'ai' && (
              <div className="flex items-center justify-start space-x-2 mt-2">
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <Copy className="h-3 w-3 text-gray-400" />
                </button>
                <button 
                  onClick={() => setIsLiked(true)}
                  className={`p-1 hover:bg-gray-100 rounded transition-colors ${
                    isLiked === true ? 'text-green-600' : 'text-gray-400'
                  }`}
                >
                  <ThumbsUp className="h-3 w-3" />
                </button>
                <button 
                  onClick={() => setIsLiked(false)}
                  className={`p-1 hover:bg-gray-100 rounded transition-colors ${
                    isLiked === false ? 'text-red-600' : 'text-gray-400'
                  }`}
                >
                  <ThumbsDown className="h-3 w-3" />
                </button>
              </div>
            )}

            {/* Timestamp */}
            <div className={`text-xs text-gray-500 mt-1 ${
              message.sender === 'user' ? 'text-right' : 'text-left'
            }`}>
              {formatTime(message.timestamp)}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Itinerary Canvas Modal */}
      {currentItinerary && (
        <ItineraryCanvasModal
          isOpen={isOpen}
          onClose={closeItinerary}
          itinerary={currentItinerary}
        />
      )}
    </>
  );
}