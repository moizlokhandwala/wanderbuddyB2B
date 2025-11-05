import { Cart, CartItem, TravelPlan, Order, ShippingAddress, PaymentMethod } from '../types'

class CartService {
  private cart: Cart | null = null
  private readonly TAX_RATE = 0.08 // 8% tax rate
  private readonly STORAGE_KEY = 'wanderbuddy_cart'
  private isInitialized = false

  constructor() {
    // Don't initialize immediately - wait for browser environment
  }

  // Check if we're in browser environment
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined'
  }

  // Initialize cart (lazy initialization)
  private initialize(): void {
    if (!this.isInitialized && this.isBrowser()) {
      this.loadCartFromStorage()
      this.isInitialized = true
    }
  }

  // Initialize empty cart
  private createEmptyCart(): Cart {
    return {
      id: this.generateId(),
      items: [],
      totalItems: 0,
      subtotal: 0,
      taxes: 0,
      total: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  }

  // Generate unique ID
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  // Load cart from localStorage
  private loadCartFromStorage(): void {
    try {
      if (!this.isBrowser()) {
        this.cart = this.createEmptyCart()
        return
      }

      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        const parsedCart = JSON.parse(stored)
        // Convert date strings back to Date objects
        parsedCart.createdAt = new Date(parsedCart.createdAt)
        parsedCart.updatedAt = new Date(parsedCart.updatedAt)
        parsedCart.items = parsedCart.items.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt),
          travelPlan: {
            ...item.travelPlan,
            createdAt: new Date(item.travelPlan.createdAt)
          }
        }))
        this.cart = parsedCart
      } else {
        this.cart = this.createEmptyCart()
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error)
      this.cart = this.createEmptyCart()
    }
  }

  // Save cart to localStorage
  private saveCartToStorage(): void {
    try {
      if (this.cart && this.isBrowser()) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cart))
      }
    } catch (error) {
      console.error('Error saving cart to storage:', error)
    }
  }

  // Calculate cart totals
  private calculateTotals(): void {
    if (!this.cart) return

    const subtotal = this.cart.items.reduce((sum, item) => sum + (item.pricePerPerson * item.quantity), 0)
    const taxes = subtotal * this.TAX_RATE
    const total = subtotal + taxes
    const totalItems = this.cart.items.reduce((sum, item) => sum + item.quantity, 0)

    this.cart.subtotal = Math.round(subtotal * 100) / 100
    this.cart.taxes = Math.round(taxes * 100) / 100
    this.cart.total = Math.round(total * 100) / 100
    this.cart.totalItems = totalItems
    this.cart.updatedAt = new Date()
  }

  // Get current cart
  getCart(): Cart {
    this.initialize() // Ensure cart is initialized
    if (!this.cart) {
      this.cart = this.createEmptyCart()
    }
    return this.cart
  }

  // Add item to cart
  addToCart(travelPlan: TravelPlan, quantity: number = 1, selectedServices: string[] = []): CartItem {
    this.initialize() // Ensure cart is initialized
    if (!this.cart) {
      this.cart = this.createEmptyCart()
    }

    // Check if item already exists
    const existingItemIndex = this.cart.items.findIndex(item => item.travelPlanId === travelPlan.id)
    
    if (existingItemIndex >= 0) {
      // Update existing item
      this.cart.items[existingItemIndex].quantity += quantity
      const combinedServices = [...this.cart.items[existingItemIndex].selectedServices, ...selectedServices]
      this.cart.items[existingItemIndex].selectedServices = Array.from(new Set(combinedServices))
    } else {
      // Add new item
      const cartItem: CartItem = {
        id: this.generateId(),
        travelPlanId: travelPlan.id,
        title: `${travelPlan.destination} - ${travelPlan.duration} Days`,
        destination: travelPlan.destination,
        duration: travelPlan.duration,
        totalCost: travelPlan.totalCost,
        pricePerPerson: travelPlan.totalCost, // Assuming price is per person
        quantity,
        selectedServices,
        addedAt: new Date(),
        travelPlan
      }
      this.cart.items.push(cartItem)
    }

    this.calculateTotals()
    this.saveCartToStorage()
    
    return this.cart.items[existingItemIndex >= 0 ? existingItemIndex : this.cart.items.length - 1]
  }

  // Remove item from cart
  removeFromCart(itemId: string): boolean {
    this.initialize() // Ensure cart is initialized
    if (!this.cart) return false

    const initialLength = this.cart.items.length
    this.cart.items = this.cart.items.filter(item => item.id !== itemId)
    
    if (this.cart.items.length < initialLength) {
      this.calculateTotals()
      this.saveCartToStorage()
      return true
    }
    
    return false
  }

  // Update item quantity
  updateQuantity(itemId: string, quantity: number): boolean {
    this.initialize() // Ensure cart is initialized
    if (!this.cart || quantity < 0) return false

    const item = this.cart.items.find(item => item.id === itemId)
    if (!item) return false

    if (quantity === 0) {
      return this.removeFromCart(itemId)
    }

    item.quantity = quantity
    this.calculateTotals()
    this.saveCartToStorage()
    return true
  }

  // Update selected services for an item
  updateSelectedServices(itemId: string, selectedServices: string[]): boolean {
    this.initialize() // Ensure cart is initialized
    if (!this.cart) return false

    const item = this.cart.items.find(item => item.id === itemId)
    if (!item) return false

    item.selectedServices = selectedServices
    this.saveCartToStorage()
    return true
  }

  // Clear entire cart
  clearCart(): void {
    this.initialize() // Ensure cart is initialized
    this.cart = this.createEmptyCart()
    this.saveCartToStorage()
  }

  // Get cart item count
  getItemCount(): number {
    this.initialize() // Ensure cart is initialized
    return this.cart?.totalItems || 0
  }

  // Get cart total
  getCartTotal(): number {
    this.initialize() // Ensure cart is initialized
    return this.cart?.total || 0
  }

  // Check if item is in cart
  isInCart(travelPlanId: string): boolean {
    this.initialize() // Ensure cart is initialized
    return this.cart?.items.some(item => item.travelPlanId === travelPlanId) || false
  }

  // Get item from cart
  getCartItem(travelPlanId: string): CartItem | undefined {
    this.initialize() // Ensure cart is initialized
    return this.cart?.items.find(item => item.travelPlanId === travelPlanId)
  }

  // Create order from current cart
  createOrder(shippingAddress: ShippingAddress, paymentMethod: PaymentMethod): Order {
    this.initialize() // Ensure cart is initialized
    if (!this.cart || this.cart.items.length === 0) {
      throw new Error('Cannot create order with empty cart')
    }

    const order: Order = {
      id: this.generateId(),
      orderNumber: `WB-${Date.now()}`,
      cart: { ...this.cart },
      shippingAddress,
      paymentMethod,
      status: 'pending',
      subtotal: this.cart.subtotal,
      taxes: this.cart.taxes,
      total: this.cart.total,
      createdAt: new Date(),
      updatedAt: new Date(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    }

    return order
  }

  // Process checkout (mock implementation)
  async processCheckout(shippingAddress: ShippingAddress, paymentMethod: PaymentMethod): Promise<Order> {
    this.initialize() // Ensure cart is initialized
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const order = this.createOrder(shippingAddress, paymentMethod)
          
          // Simulate payment processing
          const success = Math.random() > 0.1 // 90% success rate
          
          if (success) {
            order.status = 'confirmed'
            this.clearCart() // Clear cart after successful order
            resolve(order)
          } else {
            reject(new Error('Payment processing failed. Please try again.'))
          }
        } catch (error) {
          reject(error)
        }
      }, 2000) // Simulate 2-second processing time
    })
  }
}

// Export singleton instance
export const cartService = new CartService()
export default cartService
