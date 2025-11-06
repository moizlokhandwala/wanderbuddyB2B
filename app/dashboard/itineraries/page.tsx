'use client';

import { useAgent } from '@/contexts/AgentContext';
import { motion } from 'framer-motion';
import { 
  Map, 
  Plus, 
  Search, 
  Calendar, 
  DollarSign, 
  User, 
  MapPin, 
  Clock,
  Edit,
  Eye,
  Copy,
  Archive
} from 'lucide-react';

export default function ItinerariesPage() {
  const { user } = useAgent();

  // Mock itinerary data
  const itineraries = [
    {
      id: 1,
      title: "Tokyo Business & Culture",
      client: "Marcus Corporation",
      destination: "Tokyo, Japan",
      duration: "7 days",
      startDate: "Apr 15, 2024",
      endDate: "Apr 22, 2024",
      status: "Active",
      budget: "$12,500",
      commission: "$1,250",
      travelers: 2,
      type: "Business",
      progress: 85,
      lastUpdated: "2 hours ago",
      highlights: ["Business meetings", "Cultural tours", "Fine dining"]
    },
    {
      id: 2,
      title: "Bali Honeymoon Paradise",
      client: "Sarah & Michael Johnson", 
      destination: "Bali, Indonesia",
      duration: "10 days",
      startDate: "May 3, 2024",
      endDate: "May 13, 2024",
      status: "Draft",
      budget: "$8,900",
      commission: "$890",
      travelers: 2,
      type: "Romance",
      progress: 45,
      lastUpdated: "1 day ago",
      highlights: ["Beach resorts", "Spa treatments", "Private dinners"]
    },
    {
      id: 3,
      title: "Costa Rica Family Adventure",
      client: "Emma Rodriguez Family",
      destination: "Costa Rica",
      duration: "8 days", 
      startDate: "Jun 20, 2024",
      endDate: "Jun 28, 2024",
      status: "Confirmed",
      budget: "$6,750",
      commission: "$675",
      travelers: 4,
      type: "Family",
      progress: 100,
      lastUpdated: "3 days ago",
      highlights: ["Wildlife tours", "Adventure activities", "Educational visits"]
    },
    {
      id: 4,
      title: "European Art & History Tour",
      client: "Wilson Art Foundation",
      destination: "Paris, Rome, Florence",
      duration: "14 days",
      startDate: "Sep 10, 2024", 
      endDate: "Sep 24, 2024",
      status: "Planning",
      budget: "$18,200",
      commission: "$1,820",
      travelers: 8,
      type: "Cultural",
      progress: 25,
      lastUpdated: "5 hours ago",
      highlights: ["Museum tours", "Art galleries", "Historical sites"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Confirmed': return 'bg-blue-100 text-blue-800';
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'Planning': return 'bg-purple-100 text-purple-800';
      case 'Completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'Business': return 'bg-indigo-100 text-indigo-800';
      case 'Romance': return 'bg-pink-100 text-pink-800';
      case 'Family': return 'bg-orange-100 text-orange-800';
      case 'Cultural': return 'bg-teal-100 text-teal-800';
      case 'Adventure': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Itineraries</h1>
              <p className="text-gray-600 mt-1">Create and manage travel plans for your clients</p>
            </div>
            
            <button className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
              <Plus className="h-4 w-4" />
              <span>New Itinerary</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Itineraries</p>
              <p className="text-2xl font-bold text-gray-900">{itineraries.length}</p>
            </div>
            <Map className="h-8 w-8 text-primary-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Trips</p>
              <p className="text-2xl font-bold text-blue-600">
                {itineraries.filter(i => i.status === 'Active' || i.status === 'Confirmed').length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-green-600">
                ${itineraries.reduce((sum, i) => sum + parseFloat(i.budget.replace('$', '').replace(',', '')), 0).toLocaleString()}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-green-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Commission Earned</p>
              <p className="text-2xl font-bold text-primary-600">
                ${itineraries.reduce((sum, i) => sum + parseFloat(i.commission.replace('$', '').replace(',', '')), 0).toLocaleString()}
              </p>
            </div>
            <User className="h-8 w-8 text-primary-600" />
          </div>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search itineraries..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>All Status</option>
            <option>Active</option>
            <option>Confirmed</option>
            <option>Draft</option>
            <option>Planning</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>All Types</option>
            <option>Business</option>
            <option>Romance</option>
            <option>Family</option>
            <option>Cultural</option>
            <option>Adventure</option>
          </select>
        </div>
      </div>

      {/* Itineraries Grid */}
      <div className="grid gap-6">
        {itineraries.map((itinerary, index) => (
          <motion.div
            key={itinerary.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              {/* Header */}
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{itinerary.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(itinerary.status)}`}>
                    {itinerary.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(itinerary.type)}`}>
                    {itinerary.type}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{itinerary.client}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{itinerary.destination}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{itinerary.startDate} - {itinerary.endDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{itinerary.duration}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                  <Copy className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                  <Archive className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="text-gray-900 font-medium">{itinerary.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${itinerary.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Financial Info */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Financial</h4>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Budget:</span>
                    <span className="font-medium">{itinerary.budget}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Commission:</span>
                    <span className="font-medium text-green-600">{itinerary.commission}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Travelers:</span>
                    <span className="font-medium">{itinerary.travelers}</span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Highlights</h4>
                <div className="flex flex-wrap gap-1">
                  {itinerary.highlights.map((highlight) => (
                    <span key={highlight} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Info */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Status</h4>
                <div className="text-sm space-y-1">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>Updated {itinerary.lastUpdated}</span>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <button className="px-3 py-1 text-xs bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200">
                      View Details
                    </button>
                    <button className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State (if no itineraries) */}
      {itineraries.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Map className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No itineraries yet</h3>
          <p className="text-gray-600 mb-6">Start creating amazing travel experiences for your clients.</p>
          <button className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 mx-auto">
            <Plus className="h-5 w-5" />
            <span>Create Your First Itinerary</span>
          </button>
        </motion.div>
      )}
        </div>
      </div>
    </div>
  );
}