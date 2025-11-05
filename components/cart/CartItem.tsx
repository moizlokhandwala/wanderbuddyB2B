'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CartItem as CartItemType } from '../../types'
import Minus from 'lucide-react/dist/esm/icons/minus'
import Plus from 'lucide-react/dist/esm/icons/plus'
import Trash2 from 'lucide-react/dist/esm/icons/trash-2'
import MapPin from 'lucide-react/dist/esm/icons/map-pin'
import Calendar from 'lucide-react/dist/esm/icons/calendar'
import Users from 'lucide-react/dist/esm/icons/users'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
  onUpdateServices: (itemId: string, selectedServices: string[]) => void
  isLoading: boolean
}

export default function CartItem({ 
  item, 
  onUpdateQuantity, 
  onRemove, 
  onUpdateServices, 
  isLoading 
}: CartItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const availableServices = [
    'Airport Transfer',
    'Travel Insurance',
    'Local Guide',
    'Photography Package',
    'Premium Meals',
    'Spa Services'
  ]

  const handleServiceToggle = (service: string) => {
    const newServices = item.selectedServices.includes(service)
      ? item.selectedServices.filter(s => s !== service)
      : [...item.selectedServices, service]
    
    onUpdateServices(item.id, newServices)
  }

  const totalItemCost = item.pricePerPerson * item.quantity

  return (
    <motion.div
      layout
      className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
    >
      {/* Main Item Info */}
      <div className="flex items-start gap-3">
        {/* Trip Image Placeholder */}
        <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-adventure-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <MapPin className="h-6 w-6 text-primary-600" />
        </div>

        {/* Item Details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">
            {item.title}
          </h3>
          
          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{item.destination}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{item.duration} days</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <div className="text-sm">
              <span className="text-gray-600">${item.pricePerPerson.toFixed(2)} × {item.quantity}</span>
              <span className="font-medium text-gray-900 ml-2">
                ${totalItemCost.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Remove Button */}
        <button
          onClick={() => onRemove(item.id)}
          disabled={isLoading}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Travelers:</span>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
              disabled={isLoading || item.quantity <= 1}
              className="p-1 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              disabled={isLoading}
              className="p-1 hover:bg-gray-100 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm text-primary-600 hover:text-primary-700 transition-colors"
        >
          {isExpanded ? 'Less Options' : 'More Options'}
        </button>
      </div>

      {/* Expanded Options */}
      <motion.div
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <div className="pt-4 border-t border-gray-100 mt-4">
          <h4 className="text-sm font-medium text-gray-900 mb-3">
            Additional Services
          </h4>
          
          <div className="space-y-2">
            {availableServices.map((service) => (
              <label
                key={service}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={item.selectedServices.includes(service)}
                  onChange={() => handleServiceToggle(service)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">{service}</span>
              </label>
            ))}
          </div>

          {item.selectedServices.length > 0 && (
            <div className="mt-3 p-2 bg-primary-50 rounded-lg">
              <p className="text-xs text-primary-700">
                Selected services: {item.selectedServices.join(', ')}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
