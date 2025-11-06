import { Customer } from '../types'

class CustomerService {
  private readonly STORAGE_KEY = 'wanderbuddy_customers'
  private isInitialized = false

  constructor() {
    // Don't initialize immediately - wait for browser environment
  }

  // Check if we're in browser environment
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined'
  }

  // Initialize service (lazy initialization)
  private initialize(): void {
    if (!this.isInitialized && this.isBrowser()) {
      this.ensureDefaultCustomers()
      this.isInitialized = true
    }
  }

  // Generate unique ID
  private generateId(): number {
    const customers = this.getAllCustomers()
    const maxId = customers.length > 0 ? Math.max(...customers.map(c => c.id)) : 0
    return maxId + 1
  }

  // Load customers from localStorage
  private loadCustomersFromStorage(): Customer[] {
    try {
      if (!this.isBrowser()) return []

      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
      return []
    } catch (error) {
      console.error('Error loading customers from storage:', error)
      return []
    }
  }

  // Save customers to localStorage
  private saveCustomersToStorage(customers: Customer[]): void {
    try {
      if (this.isBrowser()) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(customers))
      }
    } catch (error) {
      console.error('Error saving customers to storage:', error)
    }
  }

  // Ensure default customers exist
  private ensureDefaultCustomers(): void {
    const existing = this.loadCustomersFromStorage()
    if (existing.length === 0) {
      const defaultCustomers: Customer[] = [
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
          preferences: ["Luxury", "Romance", "Beach"],
          notes: "Honeymooners, prefer high-end accommodations and romantic experiences."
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
          preferences: ["Business", "Efficiency", "Premium"],
          notes: "Corporate client, requires business-class travel and efficient scheduling."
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
          preferences: ["Family", "Adventure", "Educational"],
          notes: "Family with two teenagers, enjoys educational and adventure activities."
        },
        {
          id: 4,
          name: "David Chen",
          email: "david.chen@email.com",
          phone: "+1 (555) 789-0123",
          location: "Seattle, WA",
          joined: "Apr 2024",
          totalSpent: "$8,750",
          trips: 1,
          rating: 4.7,
          lastTrip: "Iceland Photography Tour",
          preferences: ["Photography", "Nature", "Solo Travel"],
          notes: "Professional photographer, interested in unique landscapes and wildlife."
        }
      ]
      this.saveCustomersToStorage(defaultCustomers)
    }
  }

  // Get all customers
  getAllCustomers(): Customer[] {
    this.initialize()
    return this.loadCustomersFromStorage()
  }

  // Get customer by ID
  getCustomerById(id: number): Customer | null {
    this.initialize()
    const customers = this.getAllCustomers()
    return customers.find(customer => customer.id === id) || null
  }

  // Create new customer
  createCustomer(customerData: Omit<Customer, 'id' | 'joined' | 'trips' | 'totalSpent' | 'rating' | 'lastTrip'>): Customer {
    this.initialize()
    const customers = this.getAllCustomers()
    
    const newCustomer: Customer = {
      ...customerData,
      id: this.generateId(),
      joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      trips: 0,
      totalSpent: "$0",
      rating: 0,
      lastTrip: undefined
    }
    
    customers.push(newCustomer)
    this.saveCustomersToStorage(customers)
    return newCustomer
  }

  // Update customer
  updateCustomer(id: number, updates: Partial<Customer>): Customer | null {
    this.initialize()
    const customers = this.getAllCustomers()
    const customerIndex = customers.findIndex(customer => customer.id === id)
    
    if (customerIndex === -1) return null
    
    customers[customerIndex] = { ...customers[customerIndex], ...updates }
    this.saveCustomersToStorage(customers)
    return customers[customerIndex]
  }

  // Delete customer
  deleteCustomer(id: number): boolean {
    this.initialize()
    const customers = this.getAllCustomers()
    const filteredCustomers = customers.filter(customer => customer.id !== id)
    
    if (filteredCustomers.length === customers.length) return false
    
    this.saveCustomersToStorage(filteredCustomers)
    return true
  }

  // Search customers
  searchCustomers(query: string): Customer[] {
    this.initialize()
    const customers = this.getAllCustomers()
    const lowercaseQuery = query.toLowerCase()
    
    return customers.filter(customer =>
      customer.name.toLowerCase().includes(lowercaseQuery) ||
      customer.email.toLowerCase().includes(lowercaseQuery) ||
      customer.location.toLowerCase().includes(lowercaseQuery) ||
      customer.preferences.some(pref => pref.toLowerCase().includes(lowercaseQuery))
    )
  }

  // Filter customers
  filterCustomers(filters: {
    minSpent?: number
    minTrips?: number
    minRating?: number
    location?: string
    preferences?: string[]
  }): Customer[] {
    this.initialize()
    const customers = this.getAllCustomers()
    
    return customers.filter(customer => {
      if (filters.minSpent) {
        const spent = parseFloat(customer.totalSpent.replace(/[$,]/g, ''))
        if (spent < filters.minSpent) return false
      }
      
      if (filters.minTrips && (customer.trips || 0) < filters.minTrips) return false
      if (filters.minRating && (customer.rating || 0) < filters.minRating) return false
      if (filters.location && !customer.location.toLowerCase().includes(filters.location.toLowerCase())) return false
      
      if (filters.preferences && filters.preferences.length > 0) {
        const hasPreference = filters.preferences.some(pref =>
          customer.preferences.some(customerPref =>
            customerPref.toLowerCase().includes(pref.toLowerCase())
          )
        )
        if (!hasPreference) return false
      }
      
      return true
    })
  }

  // Get customer statistics
  getCustomerStats(): {
    totalCustomers: number
    averageSpending: number
    totalRevenue: number
    averageTrips: number
    topPreferences: { preference: string; count: number }[]
  } {
    this.initialize()
    const customers = this.getAllCustomers()
    
    const totalCustomers = customers.length
    const totalRevenue = customers.reduce((sum, customer) => {
      return sum + parseFloat(customer.totalSpent.replace(/[$,]/g, ''))
    }, 0)
    const averageSpending = totalCustomers > 0 ? totalRevenue / totalCustomers : 0
    const averageTrips = totalCustomers > 0 
      ? customers.reduce((sum, customer) => sum + (customer.trips || 0), 0) / totalCustomers 
      : 0

    // Calculate top preferences
    const preferenceCount: { [key: string]: number } = {}
    customers.forEach(customer => {
      customer.preferences.forEach(pref => {
        preferenceCount[pref] = (preferenceCount[pref] || 0) + 1
      })
    })
    
    const topPreferences = Object.entries(preferenceCount)
      .map(([preference, count]) => ({ preference, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    return {
      totalCustomers,
      averageSpending,
      totalRevenue,
      averageTrips,
      topPreferences
    }
  }

  // Add trip to customer
  addTripToCustomer(customerId: number, tripCost: number, destination: string): boolean {
    this.initialize()
    const customer = this.getCustomerById(customerId)
    if (!customer) return false

    const currentSpent = parseFloat(customer.totalSpent.replace(/[$,]/g, ''))
    const newTotal = currentSpent + tripCost
    const newTrips = (customer.trips || 0) + 1

    return this.updateCustomer(customerId, {
      totalSpent: `$${newTotal.toLocaleString()}`,
      trips: newTrips,
      lastTrip: destination
    }) !== null
  }
}

// Export singleton instance
export const customerService = new CustomerService()
export default customerService