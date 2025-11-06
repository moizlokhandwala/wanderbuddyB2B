'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, ChevronDown, X, Plus, Search } from 'lucide-react'
import { Customer } from '../../types'

interface CustomerSelectorProps {
  selectedCustomer: Customer | null
  onCustomerSelect: (customer: Customer | null) => void
  className?: string
}

export default function CustomerSelector({
  selectedCustomer,
  onCustomerSelect,
  className = ""
}: CustomerSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock customers - in real app, this would come from props or context
  const customers: Customer[] = [
    {
      id: 1,
      name: "Sarah & Michael Johnson",
      email: "sarah.johnson@email.com",
      location: "New York, NY",
      preferences: ["Luxury", "Romance", "Beach"],
      totalSpent: "$18,500",
      lastTrip: "Bali Honeymoon"
    },
    {
      id: 2,
      name: "Marcus Corporation",
      email: "travel@marcuscorp.com",
      location: "San Francisco, CA",
      preferences: ["Business", "Efficiency", "Premium"],
      totalSpent: "$45,200",
      lastTrip: "Tokyo Business Trip"
    },
    {
      id: 3,
      name: "Emma Rodriguez Family",
      email: "emma.rodriguez@email.com",
      location: "Austin, TX",
      preferences: ["Family", "Adventure", "Educational"],
      totalSpent: "$12,300",
      lastTrip: "Costa Rica Adventure"
    }
  ]

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCustomerSelect = (customer: Customer) => {
    onCustomerSelect(customer)
    setIsOpen(false)
    setSearchQuery('')
  }

  const handleClearSelection = (e: React.MouseEvent) => {
    e.stopPropagation()
    onCustomerSelect(null)
  }

  return (
    <div className={`relative ${className}`}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
          selectedCustomer
            ? 'bg-primary-50 border-primary-200 text-primary-700'
            : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
        }`}
      >
        <Users className="h-4 w-4" />
        <span className="text-sm font-medium">
          {selectedCustomer ? selectedCustomer.name : 'Select Customer'}
        </span>
        {selectedCustomer && (
          <button
            onClick={handleClearSelection}
            className="ml-1 p-1 hover:bg-primary-100 rounded"
          >
            <X className="h-3 w-3" />
          </button>
        )}
        <ChevronDown className="h-4 w-4" />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown Content */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-20 min-w-80"
            >
              {/* Search */}
              <div className="p-3 border-b border-gray-200">
                <div className="relative">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    autoFocus
                  />
                </div>
              </div>

              {/* Customer List */}
              <div className="max-h-64 overflow-y-auto">
                {filteredCustomers.length === 0 ? (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    No customers found
                  </div>
                ) : (
                  filteredCustomers.map((customer) => (
                    <button
                      key={customer.id}
                      onClick={() => handleCustomerSelect(customer)}
                      className="w-full p-3 text-left hover:bg-gray-50 focus:bg-gray-50 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">
                            {customer.name}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {customer.location} • {customer.email}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex flex-wrap gap-1">
                              {customer.preferences.slice(0, 2).map((pref) => (
                                <span
                                  key={pref}
                                  className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                                >
                                  {pref}
                                </span>
                              ))}
                              {customer.preferences.length > 2 && (
                                <span className="text-xs text-gray-400">
                                  +{customer.preferences.length - 2}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-medium text-gray-900">
                            {customer.totalSpent}
                          </p>
                          {customer.lastTrip && (
                            <p className="text-xs text-gray-500 mt-1">
                              Last: {customer.lastTrip}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* Add New Customer */}
              <div className="p-3 border-t border-gray-200">
                <button className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-md">
                  <Plus className="h-4 w-4" />
                  <span>Add New Customer</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}