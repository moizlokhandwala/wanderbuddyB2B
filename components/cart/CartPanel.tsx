'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cart, CartItem as CartItemType } from '../../types'
import cartService from '../../services/cartService'
import CartItem from './CartItem'
import CartSummary from './CartSummary'
import CheckoutModal from './CheckoutModal'
import ShoppingCart from 'lucide-react/dist/esm/icons/shopping-cart'
import X from 'lucide-react/dist/esm/icons/x'
import Package from 'lucide-react/dist/esm/icons/package'

interface CartPanelProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartPanel({ isOpen, onClose }: CartPanelProps) {
  const [cart, setCart] = useState<Cart>(cartService.getCart())
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Update cart state when cart service changes
  useEffect(() => {
    const updateCart = () => {
      setCart(cartService.getCart())
    }

    // Listen for storage changes (if cart is updated in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'wanderbuddy_cart') {
        updateCart()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    
    // Set up periodic refresh to catch any missed updates
    const interval = setInterval(updateCart, 1000)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setIsLoading(true)
    const success = cartService.updateQuantity(itemId, quantity)
    if (success) {
      setCart(cartService.getCart())
    }
    setIsLoading(false)
  }

  const handleRemoveItem = (itemId: string) => {
    setIsLoading(true)
    const success = cartService.removeFromCart(itemId)
    if (success) {
      setCart(cartService.getCart())
    }
    setIsLoading(false)
  }

  const handleUpdateServices = (itemId: string, selectedServices: string[]) => {
    const success = cartService.updateSelectedServices(itemId, selectedServices)
    if (success) {
      setCart(cartService.getCart())
    }
  }

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setIsLoading(true)
      cartService.clearCart()
      setCart(cartService.getCart())
      setIsLoading(false)
    }
  }

  const handleCheckout = () => {
    if (cart.items.length === 0) return
    setIsCheckoutOpen(true)
  }

  const handleCheckoutComplete = () => {
    setIsCheckoutOpen(false)
    setCart(cartService.getCart()) // Refresh cart after successful checkout
    onClose() // Close cart panel
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-primary-50">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Your Cart ({cart.totalItems})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-primary-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
              {cart.items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <Package className="h-16 w-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Start planning your next adventure and add trips to your cart!
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Continue Planning
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.items.map((item) => (
                      <CartItem
                        key={item.id}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveItem}
                        onUpdateServices={handleUpdateServices}
                        isLoading={isLoading}
                      />
                    ))}
                  </div>

                  {/* Cart Summary */}
                  <div className="border-t border-gray-200">
                    <CartSummary cart={cart} />
                  </div>

                  {/* Actions */}
                  <div className="p-4 border-t border-gray-200 space-y-3">
                    <button
                      onClick={handleClearCart}
                      disabled={isLoading}
                      className="w-full py-2 text-sm text-gray-600 hover:text-red-600 transition-colors disabled:opacity-50"
                    >
                      Clear Cart
                    </button>
                    <button
                      onClick={handleCheckout}
                      disabled={isLoading || cart.items.length === 0}
                      className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                    >
                      {isLoading ? 'Processing...' : `Checkout - $${cart.total.toFixed(2)}`}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Checkout Modal */}
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            cart={cart}
            onComplete={handleCheckoutComplete}
          />
        </>
      )}
    </AnimatePresence>
  )
}
