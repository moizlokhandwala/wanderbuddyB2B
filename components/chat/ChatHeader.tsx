'use client'

import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left'
import Search from 'lucide-react/dist/esm/icons/search'
import Download from 'lucide-react/dist/esm/icons/download'
import Menu from 'lucide-react/dist/esm/icons/menu'
import ShoppingCart from 'lucide-react/dist/esm/icons/shopping-cart'
import { useState, useEffect } from 'react'
import cartService from '../../services/cartService'

interface ChatHeaderProps {
  onBack: () => void
  onSearchClick: () => void
  onExportClick: () => void
  onMobilePanelToggle: () => void
  onCartClick: () => void
}

export default function ChatHeader({
  onBack,
  onSearchClick,
  onExportClick,
  onMobilePanelToggle,
  onCartClick,
}: ChatHeaderProps) {
  const [cartItemCount, setCartItemCount] = useState(0)

  useEffect(() => {
    const updateCartCount = () => {
      setCartItemCount(cartService.getItemCount())
    }

    updateCartCount()
    
    // Listen for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'wanderbuddy_cart') {
        updateCartCount()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    
    // Set up periodic refresh
    const interval = setInterval(updateCartCount, 1000)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])
  return (
    <div className="flex items-center justify-between p-4 bg-white shadow-sm border-b border-primary-200">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-primary-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-adventure-600" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-adventure-800">WanderBuddy Chat</h1>
          <p className="text-sm text-adventure-600">Plan your perfect trip</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        {/* Search */}
        <button
          onClick={onSearchClick}
          className="p-2 hover:bg-primary-100 rounded-lg transition-colors"
          title="Search messages (Ctrl+K)"
        >
          <Search className="h-5 w-5 text-adventure-600" />
        </button>
        
        {/* Cart */}
        <button
          onClick={onCartClick}
          className="relative p-2 hover:bg-primary-100 rounded-lg transition-colors"
          title="View cart"
        >
          <ShoppingCart className="h-5 w-5 text-adventure-600" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
              {cartItemCount}
            </span>
          )}
        </button>

        {/* Export */}
        <button
          onClick={onExportClick}
          className="p-2 hover:bg-primary-100 rounded-lg transition-colors"
          title="Export chat data"
        >
          <Download className="h-5 w-5 text-adventure-600" />
        </button>
        
        {/* Mobile panel toggle */}
        <button
          onClick={onMobilePanelToggle}
          className="lg:hidden p-2 hover:bg-primary-100 rounded-lg transition-colors"
        >
          <Menu className="h-5 w-5 text-adventure-600" />
        </button>
      </div>
    </div>
  )
}
