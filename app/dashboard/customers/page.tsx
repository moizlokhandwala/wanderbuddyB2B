'use client';

import { useAgent } from '@/contexts/AgentContext';
import { motion } from 'framer-motion';
import { Users, Plus, Search, Phone, Mail, MapPin, Calendar, Star } from 'lucide-react';

export default function CustomersPage() {
  const { user } = useAgent();

  // Mock customer data
  const customers = [
    {
      id: 1,
      name: "Sarah & Michael Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      location: "New York, NY",
      joined: "Jan 2024",
      totalSpent: "$18,500",
      trips: 3,
      rating: 5,
      lastTrip: "Bali Honeymoon",
      preferences: ["Luxury", "Romance", "Beach"]
    },
    {
      id: 2,
      name: "Marcus Corporation",
      email: "travel@marcuscorp.com", 
      phone: "+1 (555) 987-6543",
      location: "San Francisco, CA",
      joined: "Mar 2024",
      totalSpent: "$45,200",
      trips: 12,
      rating: 4.8,
      lastTrip: "Tokyo Business Trip",
      preferences: ["Business", "Efficiency", "Premium"]
    },
    {
      id: 3,
      name: "Emma Rodriguez Family",
      email: "emma.rodriguez@email.com",
      phone: "+1 (555) 456-7890", 
      location: "Austin, TX",
      joined: "Feb 2024",
      totalSpent: "$12,300",
      trips: 2,
      rating: 4.9,
      lastTrip: "Costa Rica Adventure",
      preferences: ["Family", "Adventure", "Educational"]
    }
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Customers</h1>
          <p className="text-gray-600 mt-1">Manage your client relationships and preferences</p>
        </div>
        
        <button className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
          <Plus className="h-4 w-4" />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search customers..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>All Customers</option>
            <option>High Value</option>
            <option>Recent</option>
            <option>Frequent Travelers</option>
          </select>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid gap-6">
        {customers.map((customer, index) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              {/* Customer Info */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary-600" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600">{customer.rating}</span>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>{customer.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4" />
                        <span>{customer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{customer.location}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>Client since {customer.joined}</span>
                      </div>
                      <div>
                        <span className="font-medium">Last Trip:</span> {customer.lastTrip}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {customer.preferences.map((pref) => (
                          <span key={pref} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {pref}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">{customer.totalSpent}</div>
                <div className="text-sm text-gray-600">{customer.trips} trips</div>
                
                <div className="flex space-x-2 mt-4">
                  <button className="px-3 py-1 text-xs bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200">
                    View Profile
                  </button>
                  <button className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                    New Trip
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State (if no customers) */}
      {customers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No customers yet</h3>
          <p className="text-gray-600 mb-6">Start building your client base by adding your first customer.</p>
          <button className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 mx-auto">
            <Plus className="h-5 w-5" />
            <span>Add Your First Customer</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}