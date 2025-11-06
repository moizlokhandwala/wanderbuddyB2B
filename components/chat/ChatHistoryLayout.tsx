'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Search, Plus, Archive, Star, User, Calendar, MapPin, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatSession {
  id: string;
  title: string;
  customer?: string;
  destination?: string;
  lastMessage: string;
  lastActivity: Date;
  status: 'planning' | 'quoted' | 'booked' | 'completed';
  isStarred: boolean;
  messageCount: number;
}

interface ChatHistoryLayoutProps {
  children: React.ReactNode;
  currentSessionId?: string;
  onSessionSelect: (sessionId: string) => void;
  onNewChat: () => void;
}

export default function ChatHistoryLayout({ 
  children, 
  currentSessionId, 
  onSessionSelect, 
  onNewChat 
}: ChatHistoryLayoutProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'planning' | 'quoted' | 'booked' | 'completed'>('all');
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockSessions: ChatSession[] = [
      {
        id: '1',
        title: 'Corporate Retreat Planning',
        customer: 'Acme Corp - John Smith',
        destination: 'Miami Beach, FL',
        lastMessage: 'Looking for a 3-day corporate retreat for 50 people...',
        lastActivity: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        status: 'planning',
        isStarred: true,
        messageCount: 15
      },
      {
        id: '2',
        title: 'Honeymoon Package',
        customer: 'Sarah & Mike Johnson',
        destination: 'Bali, Indonesia',
        lastMessage: 'Perfect! Please book the overwater villa package.',
        lastActivity: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        status: 'booked',
        isStarred: false,
        messageCount: 28
      },
      {
        id: '3',
        title: 'Adventure Trekking Tour',
        customer: 'Adventure Seekers Inc',
        destination: 'Nepal Himalayas',
        lastMessage: 'Quote looks good, need to check with the team.',
        lastActivity: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        status: 'quoted',
        isStarred: false,
        messageCount: 22
      },
      {
        id: '4',
        title: 'Business Travel Package',
        customer: 'Tech Solutions Ltd',
        destination: 'New York City',
        lastMessage: 'Trip completed successfully! Thank you.',
        lastActivity: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        status: 'completed',
        isStarred: false,
        messageCount: 12
      }
    ];
    setChatSessions(mockSessions);
  }, []);

  const filteredSessions = chatSessions.filter(session => {
    const matchesSearch = searchQuery === '' || 
      session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.customer?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.destination?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || session.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const formatLastActivity = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'quoted': return 'bg-yellow-100 text-yellow-800';
      case 'booked': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex h-full bg-gray-50">
      {/* Chat History Sidebar */}
      <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-80'
      }`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          {!isCollapsed ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Trip Conversations</h2>
                <button
                  onClick={() => setIsCollapsed(true)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Archive className="h-4 w-4 text-gray-500" />
                </button>
              </div>
              
              <button
                onClick={onNewChat}
                className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>New Trip Planning</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsCollapsed(false)}
              className="w-full p-2 hover:bg-gray-100 rounded flex justify-center"
            >
              <MessageCircle className="h-5 w-5 text-gray-600" />
            </button>
          )}
        </div>

        {!isCollapsed && (
          <>
            {/* Search and Filter */}
            <div className="p-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="flex-1 text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="planning">Planning</option>
                  <option value="quoted">Quoted</option>
                  <option value="booked">Booked</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Chat Sessions List */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence>
                {filteredSessions.map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                      currentSessionId === session.id ? 'bg-primary-50 border-primary-200' : ''
                    }`}
                    onClick={() => onSessionSelect(session.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900 text-sm line-clamp-1">
                        {session.title}
                      </h3>
                      <div className="flex items-center space-x-1 ml-2">
                        {session.isStarred && (
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        )}
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(session.status)}`}>
                          {session.status}
                        </span>
                      </div>
                    </div>
                    
                    {session.customer && (
                      <div className="flex items-center text-xs text-gray-600 mb-1">
                        <User className="h-3 w-3 mr-1" />
                        <span className="line-clamp-1">{session.customer}</span>
                      </div>
                    )}
                    
                    {session.destination && (
                      <div className="flex items-center text-xs text-gray-600 mb-2">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span className="line-clamp-1">{session.destination}</span>
                      </div>
                    )}
                    
                    <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                      {session.lastMessage}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{formatLastActivity(session.lastActivity)}</span>
                      <span>{session.messageCount} messages</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredSessions.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-sm">No conversations found</p>
                  {searchQuery && (
                    <p className="text-xs mt-1">Try adjusting your search or filters</p>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}