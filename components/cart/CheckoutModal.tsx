'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cart, ShippingAddress, PaymentMethod, Order } from '../../types'
import cartService from '../../services/cartService'
import X from 'lucide-react/dist/esm/icons/x'
import CreditCard from 'lucide-react/dist/esm/icons/credit-card'
import Truck from 'lucide-react/dist/esm/icons/truck'
import CheckCircle from 'lucide-react/dist/esm/icons/check-circle'
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right'

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  cart: Cart
  onComplete: () => void
}

type CheckoutStep = 'shipping' | 'payment' | 'confirmation'

export default function CheckoutModal({ isOpen, onClose, cart, onComplete }: CheckoutModalProps) {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping')
  const [isProcessing, setIsProcessing] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  })

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>({
    type: 'credit_card',
    cardNumber: '',
    expiryMonth: 1,
    expiryYear: new Date().getFullYear(),
    cvv: '',
    cardholderName: ''
  })

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentStep('payment')
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError(null)

    try {
      const newOrder = await cartService.processCheckout(shippingAddress, paymentMethod)
      setOrder(newOrder)
      setCurrentStep('confirmation')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during checkout')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleComplete = () => {
    onComplete()
    // Reset state
    setCurrentStep('shipping')
    setOrder(null)
    setError(null)
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-6">
      <div className="flex items-center space-x-4">
        {['shipping', 'payment', 'confirmation'].map((step, index) => (
          <div key={step} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
              ${currentStep === step ? 'bg-primary-600 text-white' : 
                ['shipping', 'payment', 'confirmation'].indexOf(currentStep) > index ? 
                'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}
            `}>
              {['shipping', 'payment', 'confirmation'].indexOf(currentStep) > index ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                index + 1
              )}
            </div>
            {index < 2 && (
              <div className={`w-12 h-0.5 mx-2 ${
                ['shipping', 'payment', 'confirmation'].indexOf(currentStep) > index ? 
                'bg-green-500' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const renderShippingForm = () => (
    <form onSubmit={handleShippingSubmit} className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
        <Truck className="h-5 w-5" />
        Shipping Information
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            required
            value={shippingAddress.firstName}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, firstName: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            required
            value={shippingAddress.lastName}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, lastName: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          required
          value={shippingAddress.email}
          onChange={(e) => setShippingAddress(prev => ({ ...prev, email: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone
        </label>
        <input
          type="tel"
          required
          value={shippingAddress.phone}
          onChange={(e) => setShippingAddress(prev => ({ ...prev, phone: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Address
        </label>
        <input
          type="text"
          required
          value={shippingAddress.address}
          onChange={(e) => setShippingAddress(prev => ({ ...prev, address: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City
          </label>
          <input
            type="text"
            required
            value={shippingAddress.city}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            State
          </label>
          <input
            type="text"
            required
            value={shippingAddress.state}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, state: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            ZIP Code
          </label>
          <input
            type="text"
            required
            value={shippingAddress.zipCode}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, zipCode: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
        >
          Continue to Payment
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )

  const renderPaymentForm = () => (
    <form onSubmit={handlePaymentSubmit} className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
        <CreditCard className="h-5 w-5" />
        Payment Information
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cardholder Name
        </label>
        <input
          type="text"
          required
          value={paymentMethod.cardholderName}
          onChange={(e) => setPaymentMethod(prev => ({ ...prev, cardholderName: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Card Number
        </label>
        <input
          type="text"
          required
          placeholder="1234 5678 9012 3456"
          value={paymentMethod.cardNumber}
          onChange={(e) => setPaymentMethod(prev => ({ ...prev, cardNumber: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Month
          </label>
          <select
            required
            value={paymentMethod.expiryMonth}
            onChange={(e) => setPaymentMethod(prev => ({ ...prev, expiryMonth: parseInt(e.target.value) }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {String(i + 1).padStart(2, '0')}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Year
          </label>
          <select
            required
            value={paymentMethod.expiryYear}
            onChange={(e) => setPaymentMethod(prev => ({ ...prev, expiryYear: parseInt(e.target.value) }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {Array.from({ length: 10 }, (_, i) => {
              const year = new Date().getFullYear() + i
              return (
                <option key={year} value={year}>
                  {year}
                </option>
              )
            })}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            CVV
          </label>
          <input
            type="text"
            required
            placeholder="123"
            maxLength={4}
            value={paymentMethod.cvv}
            onChange={(e) => setPaymentMethod(prev => ({ ...prev, cvv: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={() => setCurrentStep('shipping')}
          className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shipping
        </button>
        <button
          type="submit"
          disabled={isProcessing}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? 'Processing...' : `Pay $${cart.total.toFixed(2)}`}
        </button>
      </div>
    </form>
  )

  const renderConfirmation = () => (
    <div className="text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      
      <h3 className="text-xl font-medium text-gray-900 mb-2">
        Order Confirmed!
      </h3>
      
      <p className="text-gray-600 mb-6">
        Thank you for your purchase. Your order has been confirmed and you will receive a confirmation email shortly.
      </p>

      {order && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <h4 className="font-medium text-gray-900 mb-2">Order Details</h4>
          <div className="space-y-1 text-sm text-gray-600">
            <div>Order Number: <span className="font-medium">{order.orderNumber}</span></div>
            <div>Total: <span className="font-medium">${order.total.toFixed(2)}</span></div>
            <div>Status: <span className="font-medium capitalize">{order.status}</span></div>
            {order.estimatedDelivery && (
              <div>Estimated Delivery: <span className="font-medium">
                {order.estimatedDelivery.toLocaleDateString()}
              </span></div>
            )}
          </div>
        </div>
      )}

      <button
        onClick={handleComplete}
        className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
      >
        Continue Planning
      </button>
    </div>
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                {renderStepIndicator()}

                {currentStep === 'shipping' && renderShippingForm()}
                {currentStep === 'payment' && renderPaymentForm()}
                {currentStep === 'confirmation' && renderConfirmation()}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
