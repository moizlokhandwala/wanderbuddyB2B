'use client'

import { Cart } from '../../types'
import DollarSign from 'lucide-react/dist/esm/icons/dollar-sign'

interface CartSummaryProps {
  cart: Cart
}

export default function CartSummary({ cart }: CartSummaryProps) {
  return (
    <div className="p-4 bg-gray-50">
      <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
        <DollarSign className="h-4 w-4" />
        Order Summary
      </h3>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal ({cart.totalItems} items)</span>
          <span className="text-gray-900">${cart.subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Taxes & Fees</span>
          <span className="text-gray-900">${cart.taxes.toFixed(2)}</span>
        </div>
        
        <div className="border-t border-gray-200 pt-2 mt-2">
          <div className="flex justify-between font-medium">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">${cart.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      {cart.items.length > 0 && (
        <div className="mt-3 p-2 bg-primary-50 rounded-lg">
          <p className="text-xs text-primary-700">
            💡 Free cancellation up to 24 hours before departure
          </p>
        </div>
      )}
    </div>
  )
}
