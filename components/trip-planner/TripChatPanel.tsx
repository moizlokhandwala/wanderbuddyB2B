'use client';

import { useState } from 'react';
import { Send, Mic, Paperclip, Info } from 'lucide-react';
import { Trip } from '@/types';

interface TripChatPanelProps {
  trip: Trip;
}

const suggestionChips = [
  'Kid-friendly activities',
  'Reduce budget',
  'Slow pace',
  'Halal options',
  'Shorten trip',
];

export default function TripChatPanel({ trip }: TripChatPanelProps) {
  const [message, setMessage] = useState('');

  return (
    <div className="bg-white h-full flex flex-col rounded-lg shadow-sm border">
      {/* Booking Agent Banner */}
      {trip.bookedBy && (
        <div className="p-3 bg-blue-50 border-b text-blue-800 text-sm flex items-center gap-3">
          <Info className="h-5 w-5 flex-shrink-0 text-blue-500" />
                    <span>
            {typeof trip.bookedBy === 'string' && trip.bookedBy === 'WanderBuddy AI' && 'This trip is being managed by WanderBuddy AI.'}
            {typeof trip.bookedBy === 'object' && trip.bookedBy.type === 'ai' && 'This trip is being managed by WanderBuddy AI.'}
            {typeof trip.bookedBy === 'object' && trip.bookedBy.type === 'human' && `Managed by ${trip.bookedBy.name} from ${trip.bookedBy.company}.`}
          </span>
        </div>
      )}

      {/* Chat Messages Area */}
      <div className="flex-1 p-4 overflow-y-auto">
        {trip.messages?.length ? (
          trip.messages.map((msg) => (
            <div key={msg.id} className={`flex my-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-4 py-2 rounded-lg max-w-sm ${msg.sender === 'user' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                {msg.text}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-8">Start the conversation to plan your trip.</p>
        )}
      </div>

      {/* Suggestion Chips */}
      <div className="p-2 border-t">
        <div className="flex flex-wrap gap-2">
          {suggestionChips.map((chip) => (
            <button key={chip} className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200">
              {chip}
            </button>
          ))
        }
        </div>
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t bg-gray-50">
        <div className="relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask WanderBuddy to adjust your plan..."
            className="input w-full pr-24"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button className="btn-icon"><Mic className="h-5 w-5" /></button>
            <button className="btn-icon"><Paperclip className="h-5 w-5" /></button>
            <button className="btn-primary p-2"><Send className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
