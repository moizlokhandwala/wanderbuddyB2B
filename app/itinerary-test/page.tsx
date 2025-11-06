'use client'

import { useState } from 'react'
import ChatMessageWithItinerary from '@/components/chat/ChatMessageWithItinerary'
import type { Message } from '@/types'

export default function ItineraryTestPage() {
  const [showDemo, setShowDemo] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            ChatGPT-Style Itinerary Canvas Demo
          </h1>
          <p className="text-gray-600 mb-6">
            This demo shows how the itinerary appears in chat as a clickable preview 
            that opens into a full interactive canvas, similar to Claude or ChatGPT.
          </p>
          
          <button
            onClick={() => setShowDemo(!showDemo)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {showDemo ? 'Hide Demo' : 'Show Demo'}
          </button>
        </div>

        {showDemo && (
          <div className="space-y-4">
            {/* Simulated chat interface */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="border-b p-4">
                <h3 className="font-semibold text-gray-900">Trip Planning Chat</h3>
                <p className="text-sm text-gray-500">Assistant helping with Miami corporate retreat</p>
              </div>
              
              <div className="p-4 space-y-4">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-md">
                    Can you create a 3-day corporate retreat itinerary for Miami Beach?
                  </div>
                </div>

                {/* AI response with itinerary */}
                <div className="flex justify-start">
                  <div className="max-w-4xl">
                    <ChatMessageWithItinerary 
                      message={{
                        id: 'msg-1',
                        text: "I've created a comprehensive 3-day Miami corporate retreat itinerary for your team. The plan includes luxury accommodations, team building activities, and networking opportunities, all carefully curated for a professional group experience.",
                        sender: 'ai',
                        timestamp: new Date()
                      }}
                    />
                  </div>
                </div>

                {/* User follow-up */}
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-md">
                    This looks perfect! Can we add more team building activities on day 2?
                  </div>
                </div>

                {/* AI response */}
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-md">
                    Absolutely! I'll add some interactive team building options to day 2. 
                    Click on the itinerary above to modify it directly in the canvas.
                  </div>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">How it works:</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• The itinerary appears as a compact preview card in the chat</li>
                <li>• Click anywhere on the preview to open the full interactive canvas</li>
                <li>• The canvas allows drag-and-drop editing, adding items, and real-time collaboration</li>
                <li>• Changes are automatically saved and reflected back in the chat</li>
                <li>• Multiple itineraries can be compared side-by-side</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}