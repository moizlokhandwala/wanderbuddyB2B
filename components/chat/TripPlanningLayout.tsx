'use client';

import { useState } from 'react';
import { ArrowLeft, MessageSquare, Calendar, Users, MapPin, Clock, ChevronRight, X, Eye, EyeOff } from 'lucide-react';
import ChatInterface from '../ChatInterface';
import { ItineraryViewProvider, useItineraryView } from '@/contexts/ItineraryViewContext';

interface TripConversation {
  id: string;
  title: string;
  customer: string;
  destination: string;
  status: 'planning' | 'confirmed' | 'completed';
  lastMessage: string;
  lastMessageTime: string;
  avatar: string;
  hasItinerary?: boolean;
}

interface TripPlanningLayoutProps {
  onBack?: () => void;
}

export default function TripPlanningLayout({ onBack }: TripPlanningLayoutProps) {
  return (
    <ItineraryViewProvider>
      <TripPlanningContent onBack={onBack} />
    </ItineraryViewProvider>
  );
}

function TripPlanningContent({ onBack }: TripPlanningLayoutProps) {
  const [selectedConversation, setSelectedConversation] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState('');
  const { showItinerary, setShowItinerary } = useItineraryView();

  // Mock conversations data
  const conversations: TripConversation[] = [
    {
      id: '1',
      title: 'Miami Corporate Retreat',
      customer: 'Acme Corp - John Smith',
      destination: 'Miami Beach, FL',
      status: 'planning',
      lastMessage: 'Can we add more team building activities on day 2?',
      lastMessageTime: '2 minutes ago',
      avatar: 'https://picsum.photos/seed/acme/40/40',
      hasItinerary: true
    },
    {
      id: '2',
      title: 'European Business Tour',
      customer: 'Global Tech - Sarah Wilson',
      destination: 'London, Paris, Berlin',
      status: 'confirmed',
      lastMessage: 'Perfect! The itinerary looks great. Let\'s proceed with booking.',
      lastMessageTime: '1 hour ago',
      avatar: 'https://picsum.photos/seed/global/40/40',
      hasItinerary: true
    },
    {
      id: '3',
      title: 'Sales Conference Trip',
      customer: 'InnovateLab - Mike Chen',
      destination: 'Las Vegas, NV',
      status: 'planning',
      lastMessage: 'What about accommodation near the convention center?',
      lastMessageTime: '3 hours ago',
      avatar: 'https://picsum.photos/seed/innov/40/40',
      hasItinerary: false
    },
    {
      id: '4',
      title: 'Annual Company Retreat',
      customer: 'StartupXYZ - Emily Davis',
      destination: 'Austin, TX',
      status: 'completed',
      lastMessage: 'Thank you! The trip was a huge success.',
      lastMessageTime: '2 days ago',
      avatar: 'https://picsum.photos/seed/startup/40/40',
      hasItinerary: true
    },
    {
      id: '5',
      title: 'Tech Summit 2025',
      customer: 'InnovateTech - David Brown',
      destination: 'San Francisco, CA',
      status: 'planning',
      lastMessage: 'Looking for hotels near Moscone Center with good networking spaces.',
      lastMessageTime: '4 hours ago',
      avatar: 'https://picsum.photos/seed/innovate/40/40',
      hasItinerary: true
    },
    {
      id: '6',
      title: 'Executive Leadership Retreat',
      customer: 'Fortune Global - Lisa Anderson',
      destination: 'Aspen, CO',
      status: 'confirmed',
      lastMessage: 'The mountain resort looks perfect. Let\'s finalize the dates.',
      lastMessageTime: '6 hours ago',
      avatar: 'https://picsum.photos/seed/fortune/40/40',
      hasItinerary: true
    },
    {
      id: '7',
      title: 'Sales Kickoff Meeting',
      customer: 'SalesForce Pro - Mark Johnson',
      destination: 'Chicago, IL',
      status: 'planning',
      lastMessage: 'Can we include team dinner reservations for all three nights?',
      lastMessageTime: '8 hours ago',
      avatar: 'https://picsum.photos/seed/salesforce/40/40',
      hasItinerary: false
    },
    {
      id: '8',
      title: 'Product Launch Event',
      customer: 'TechStart Inc - Jennifer Lee',
      destination: 'Seattle, WA',
      status: 'completed',
      lastMessage: 'Everything went smoothly! Thank you for the excellent planning.',
      lastMessageTime: '1 day ago',
      avatar: 'https://picsum.photos/seed/techstart/40/40',
      hasItinerary: true
    },
    {
      id: '9',
      title: 'Board Meeting & Strategy Session',
      customer: 'MegaCorp - Robert Taylor',
      destination: 'New York, NY',
      status: 'confirmed',
      lastMessage: 'The venue looks excellent. Confirming catering for 25 executives.',
      lastMessageTime: '1 day ago',
      avatar: 'https://picsum.photos/seed/mega/40/40',
      hasItinerary: true
    },
    {
      id: '10',
      title: 'International Training Program',
      customer: 'GlobalEdu - Maria Garcia',
      destination: 'Tokyo, Japan',
      status: 'planning',
      lastMessage: 'Need assistance with visa requirements for the training team.',
      lastMessageTime: '2 days ago',
      avatar: 'https://picsum.photos/seed/globaledu/40/40',
      hasItinerary: false
    },
    {
      id: '11',
      title: 'Customer Success Summit',
      customer: 'CloudTech - Kevin Wilson',
      destination: 'Atlanta, GA',
      status: 'planning',
      lastMessage: 'Looking for venues that can accommodate 150+ attendees.',
      lastMessageTime: '3 days ago',
      avatar: 'https://picsum.photos/seed/cloudtech/40/40',
      hasItinerary: true
    },
    {
      id: '12',
      title: 'Quarterly Review Meeting',
      customer: 'FinanceFlow - Amanda White',
      destination: 'Boston, MA',
      status: 'completed',
      lastMessage: 'All meetings went as planned. Great job organizing everything!',
      lastMessageTime: '4 days ago',
      avatar: 'https://picsum.photos/seed/finance/40/40',
      hasItinerary: true
    },
    {
      id: '13',
      title: 'Innovation Workshop',
      customer: 'CreativeLabs - Thomas Clark',
      destination: 'Portland, OR',
      status: 'planning',
      lastMessage: 'Need creative spaces for brainstorming sessions and workshops.',
      lastMessageTime: '5 days ago',
      avatar: 'https://picsum.photos/seed/creative/40/40',
      hasItinerary: false
    },
    {
      id: '14',
      title: 'Partnership Summit',
      customer: 'AllianceCorp - Rachel Green',
      destination: 'Phoenix, AZ',
      status: 'confirmed',
      lastMessage: 'Partner companies confirmed. Ready to proceed with bookings.',
      lastMessageTime: '6 days ago',
      avatar: 'https://picsum.photos/seed/alliance/40/40',
      hasItinerary: true
    },
    {
      id: '15',
      title: 'Digital Transformation Conference',
      customer: 'TechForward - James Miller',
      destination: 'Denver, CO',
      status: 'planning',
      lastMessage: 'Exploring options for hybrid event setup with streaming capabilities.',
      lastMessageTime: '1 week ago',
      avatar: 'https://picsum.photos/seed/techforward/40/40',
      hasItinerary: true
    }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversation = conversations.find(conv => conv.id === selectedConversation);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'planning':
        return <Calendar className="h-3 w-3" />;
      case 'confirmed':
        return <MapPin className="h-3 w-3" />;
      case 'completed':
        return <Clock className="h-3 w-3" />;
      default:
        return <MessageSquare className="h-3 w-3" />;
    }
  };

  return (
    <div className="h-screen flex bg-gray-50 overflow-hidden">
      {/* Left Sidebar - Trip Conversations */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              {onBack && (
                <button
                  onClick={onBack}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
              )}
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Trip Planning</h1>
                <p className="text-sm text-gray-500">{conversations.length} active conversations</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => {
                setSelectedConversation(conversation.id);
                setShowItinerary(false); // Reset itinerary view when switching conversations
              }}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
                selectedConversation === conversation.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <img
                  src={conversation.avatar}
                  alt={conversation.customer}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {conversation.title}
                    </h3>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {conversation.lastMessageTime}
                    </span>
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-2 truncate">
                    {conversation.customer}
                  </p>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {conversation.destination}
                    </span>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(conversation.status)}`}>
                      {getStatusIcon(conversation.status)}
                      <span className="capitalize">{conversation.status}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-600 truncate">
                    {conversation.lastMessage}
                  </p>
                  
                  {conversation.hasItinerary && (
                    <div className="mt-2 flex items-center text-xs text-blue-600">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>Itinerary available</span>
                    </div>
                  )}
                </div>
                
                {selectedConversation === conversation.id && (
                  <ChevronRight className="h-4 w-4 text-blue-500 flex-shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Chat Interface */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {currentConversation && (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={currentConversation.avatar}
                    alt={currentConversation.customer}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {currentConversation.title}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {currentConversation.customer} • {currentConversation.destination}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(currentConversation.status)}`}>
                    {getStatusIcon(currentConversation.status)}
                    <span className="capitalize">{currentConversation.status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Content */}
            <div className="flex-1 bg-gray-50 overflow-hidden min-h-0">
              <ChatInterface 
                key={selectedConversation}
                onBack={() => {}} 
                showItinerary={showItinerary}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}