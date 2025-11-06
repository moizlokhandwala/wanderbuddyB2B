'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, X } from 'lucide-react'
import { Customer } from '../../types'
import { customerService } from '../../services/customerService'

interface DeleteCustomerModalProps {
  isOpen: boolean
  onClose: () => void
  customer: Customer | null
  onCustomerDeleted: (customerId: number) => void
}

export default function DeleteCustomerModal({ isOpen, onClose, customer, onCustomerDeleted }: DeleteCustomerModalProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    if (!customer) return

    setIsDeleting(true)
    setError('')
    
    try {
      const success = customerService.deleteCustomer(customer.id)
      if (success) {
        onCustomerDeleted(customer.id)
        onClose()
      } else {
        setError('Failed to delete customer. Please try again.')
      }
    } catch (error) {
      console.error('Error deleting customer:', error)
      setError('Failed to delete customer. Please try again.')
    } finally {
      setIsDeleting(false)
    }
  }

  if (!isOpen || !customer) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Delete Customer</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <p className="text-gray-700 mb-4">
              Are you sure you want to delete <strong>{customer.name}</strong>? This action cannot be undone.
            </p>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-medium text-red-800 mb-2">This will permanently remove:</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Customer contact information and preferences</li>
                <li>• Travel history and spending data ({customer.totalSpent})</li>
                <li>• All notes and communication records</li>
                <li>• Trip statistics ({customer.trips || 0} trips completed)</li>
              </ul>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Customer Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium text-gray-900">{customer.name}</p>
                <p className="text-gray-600">{customer.email}</p>
                <p className="text-gray-600">{customer.location}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-green-600">{customer.totalSpent}</p>
                <p className="text-gray-600">{customer.trips || 0} trips</p>
                <p className="text-gray-600">Since {customer.joined}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isDeleting ? 'Deleting...' : 'Delete Customer'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}