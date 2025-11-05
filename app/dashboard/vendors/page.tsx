'use client';

import { useAgent } from '@/contexts/AgentContext';
import { motion } from 'framer-motion';
import { Building2, Plus, Search, Star, MapPin, Globe, Phone, Mail, Tag } from 'lucide-react';

export default function VendorsPage() {
  const { user } = useAgent();

  // Mock vendor data
  const vendors = [
    {
      id: 1,
      name: "Paradise Resort Group",
      type: "Luxury Hotels",
      location: "Maldives",
      website: "paradiseresorts.com",
      email: "partnerships@paradiseresorts.com",
      phone: "+960 123-4567",
      rating: 4.9,
      commission: "12%",
      bookings: 45,
      revenue: "$89,500",
      logo: "🏝️",
      services: ["Accommodation", "Spa", "Dining"],
      status: "Active",
      partnership: "Preferred"
    },
    {
      id: 2,
      name: "Global Airlines Network",
      type: "Airlines",
      location: "Worldwide",
      website: "globalairlines.com", 
      email: "agents@globalairlines.com",
      phone: "+1 (800) 555-0199",
      rating: 4.7,
      commission: "8%",
      bookings: 128,
      revenue: "$156,700",
      logo: "✈️",
      services: ["Flights", "Cargo", "Premium"],
      status: "Active",
      partnership: "Standard"
    },
    {
      id: 3,
      name: "Adventure Tours Co",
      type: "Tour Operator",
      location: "Costa Rica",
      website: "adventuretours.cr",
      email: "b2b@adventuretours.cr",
      phone: "+506 2234-5678",
      rating: 4.8,
      commission: "15%",
      bookings: 32,
      revenue: "$48,900",
      logo: "🏔️",
      services: ["Tours", "Activities", "Guides"],
      status: "Active", 
      partnership: "Preferred"
    },
    {
      id: 4,
      name: "City Car Rentals",
      type: "Car Rental",
      location: "Europe",
      website: "citycarrentals.eu",
      email: "partners@citycarrentals.eu", 
      phone: "+33 1 23 45 67 89",
      rating: 4.5,
      commission: "10%",
      bookings: 67,
      revenue: "$23,400",
      logo: "🚗",
      services: ["Cars", "Insurance", "GPS"],
      status: "Pending",
      partnership: "Standard"
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPartnershipColor = (partnership: string) => {
    switch(partnership) {
      case 'Preferred': return 'bg-purple-100 text-purple-800';
      case 'Standard': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vendor Network</h1>
          <p className="text-gray-600 mt-1">Manage your supplier partnerships and commissions</p>
        </div>
        
        <button className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
          <Plus className="h-4 w-4" />
          <span>Add Vendor</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Vendors</p>
              <p className="text-2xl font-bold text-gray-900">{vendors.length}</p>
            </div>
            <Building2 className="h-8 w-8 text-primary-600" />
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
              <p className="text-sm text-gray-600">Active Partnerships</p>
              <p className="text-2xl font-bold text-green-600">
                {vendors.filter(v => v.status === 'Active').length}
              </p>
            </div>
            <Star className="h-8 w-8 text-green-600" />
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
              <p className="text-sm text-gray-600">Total Bookings</p>
              <p className="text-2xl font-bold text-blue-600">
                {vendors.reduce((sum, v) => sum + v.bookings, 0)}
              </p>
            </div>
            <Tag className="h-8 w-8 text-blue-600" />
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
              <p className="text-sm text-gray-600">Commission Revenue</p>
              <p className="text-2xl font-bold text-primary-600">
                ${vendors.reduce((sum, v) => sum + parseFloat(v.revenue.replace('$', '').replace(',', '')), 0).toLocaleString()}
              </p>
            </div>
            <Globe className="h-8 w-8 text-primary-600" />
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
              placeholder="Search vendors..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>All Types</option>
            <option>Hotels</option>
            <option>Airlines</option>
            <option>Tours</option>
            <option>Car Rental</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>All Status</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid gap-6">
        {vendors.map((vendor, index) => (
          <motion.div
            key={vendor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              {/* Vendor Info */}
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                  {vendor.logo}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{vendor.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vendor.status)}`}>
                      {vendor.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPartnershipColor(vendor.partnership)}`}>
                      {vendor.partnership}
                    </span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">{vendor.type}</span> • {vendor.location}
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4" />
                        <span>{vendor.website}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>{vendor.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4" />
                        <span>{vendor.phone}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>Rating: {vendor.rating}/5</span>
                      </div>
                      <div>
                        <span className="font-medium">Commission:</span> {vendor.commission}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {vendor.services.map((service) => (
                          <span key={service} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">{vendor.revenue}</div>
                <div className="text-sm text-gray-600">{vendor.bookings} bookings</div>
                
                <div className="flex space-x-2 mt-4">
                  <button className="px-3 py-1 text-xs bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200">
                    View Details
                  </button>
                  <button className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State (if no vendors) */}
      {vendors.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No vendors yet</h3>
          <p className="text-gray-600 mb-6">Start building your supplier network by adding your first vendor partner.</p>
          <button className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 mx-auto">
            <Plus className="h-5 w-5" />
            <span>Add Your First Vendor</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}