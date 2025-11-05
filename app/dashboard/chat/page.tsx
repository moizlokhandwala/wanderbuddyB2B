'use client';

import { useAgent } from '@/contexts/AgentContext';
import { motion } from 'framer-motion';
import { MessageCircle, Plus, Send, Bot } from 'lucide-react';

export default function ChatPage() {
  const { user } = useAgent();
  const agentProfile = user?.profile as any;

  return (
    <div className="h-screen bg-gray-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">AI Assistant</h1>
                <p className="text-sm text-gray-600">Create itineraries with AI</p>
              </div>
            </div>
            
            <button className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
              <Plus className="h-4 w-4" />
              <span>New Chat</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                {/* Welcome Message */}
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="h-8 w-8 text-primary-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome to AI Assistant, {agentProfile?.agentName}!
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Start creating amazing itineraries by describing what your client wants. 
                    I'll help you build detailed travel plans with recommendations, bookings, and more.
                  </p>
                </div>

                {/* Sample Prompts */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {[
                    "Plan a 7-day romantic honeymoon to Santorini for the Johnsons with a $10,000 budget",
                    "Create a luxury business trip to Tokyo for Marcus Corp, 3 days, premium hotels",
                    "Design a family adventure in Costa Rica, 10 days, kids aged 8 and 12",
                    "Build a wine country tour for 6 people in Tuscany, mid-range budget"
                  ].map((prompt, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
                    >
                      <p className="text-gray-700">{prompt}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Input Area */}
            <div className="border-t bg-white p-6">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-end space-x-4">
                  <div className="flex-1">
                    <textarea
                      placeholder="Describe the trip you want to create... (e.g., 'Plan a 5-day romantic getaway to Paris for the Smiths')"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      rows={3}
                    />
                  </div>
                  <button className="bg-primary-600 text-white p-3 rounded-lg hover:bg-primary-700 transition-colors">
                    <Send className="h-6 w-6" />
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 mt-2">
                  💡 Tip: Be specific about destination, duration, budget, and traveler preferences for best results
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}