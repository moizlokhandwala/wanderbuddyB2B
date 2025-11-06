// Core data models for WanderBuddy application

export interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  status?: 'sending' | 'sent' | 'delivered' | 'read'
  reactions?: { [key: string]: string[] }
  isEdited?: boolean
  isDeleted?: boolean
  hasItinerary?: boolean // Flag to indicate if this message contains an itinerary
}

export interface Customer {
  id: number
  name: string
  email: string
  phone?: string
  location: string
  preferences: string[]
  totalSpent: string
  trips?: number
  rating?: number
  lastTrip?: string
  joined?: string
  notes?: string
}

export interface Coordinates {
  longitude: number
  latitude: number
}

export interface ItineraryItem {
  id: string
  day: number
  title: string
  description: string
  time: string
  location: string
  cost: string
  type: 'flight' | 'hotel' | 'activity' | 'restaurant'
  coordinates?: Coordinates
}

export interface DayItinerary {
  id: string;
  day: number
  date: string
  items: ItineraryItem[]
  totalCost: number
  isCollapsed: boolean
}

export interface Destination {
  name: string
  country: string
  coordinates: Coordinates
  locations: { [locationName: string]: Coordinates }
}

export interface TravelPlan {
  id: string
  destination: string
  duration: number
  totalCost: number
  dayItineraries: DayItinerary[]
  createdAt: Date
}

export interface ChatSession {
  id: string
  messages: Message[]
  travelPlan?: TravelPlan
  createdAt: Date
  updatedAt: Date
}

// API Response types for future integration
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ItineraryGenerationRequest {
  destination: string
  duration: number
  budget?: number
  preferences?: string[]
  travelStyle?: 'budget' | 'mid-range' | 'luxury'
  groupSize?: number
}

export interface ItineraryGenerationResponse extends ApiResponse<TravelPlan> {}

export interface MessageRequest {
  text: string
  sessionId: string
  context?: any
}

// Dashboard-specific types

export interface SuggestedTrip {
  id: number;
  destination: string;
  reason: string;
  imageUrl: string;
}

export interface SuggestedTrips {
  [month: string]: SuggestedTrip[];
}

// RBAC Types
export type UserRole = 'AGENT' | 'VENDOR' | 'CUSTOMER' | 'ADMIN'

export type Permission = 
  | 'CREATE_ITINERARY' 
  | 'MANAGE_CUSTOMERS' 
  | 'MANAGE_VENDORS'
  | 'VIEW_ANALYTICS'
  | 'EXPORT_REPORTS'
  | 'MANAGE_SETTINGS'

export type UserStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED' | 'REJECTED'

// Agent Profile Types
export interface BusinessAddress {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface AgentProfile {
  agencyName: string
  agentName: string
  licenseNumber?: string
  phone: string
  address: BusinessAddress
  logo?: string
  website?: string
  specializations: string[]
  yearsOfExperience?: number
  certifications: string[]
}

export interface VendorProfile {
  companyName: string
  contactPerson: string
  serviceType: 'HOTEL' | 'TRANSPORT' | 'ACTIVITY' | 'RESTAURANT'
  location: string
  certifications: string[]
}

export interface CustomerProfile {
  firstName: string
  lastName: string
  preferences: string[]
  budgetRange: string
  travelHistory: string[]
  assignedAgentId: string
}

// Updated User Interface
export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  permissions: Permission[];
  profile: AgentProfile | VendorProfile | CustomerProfile;
  createdAt: Date;
  lastLoginAt?: Date;
  avatarUrl?: string;
}

// Legacy User Interface (for backward compatibility)
export interface LegacyUser {
  id: number;
  name: string;
  email: string;
  password?: string;
  avatarUrl: string;
}

export type TripStatus = 'Draft' | 'Finalized' | 'Booked' | 'Archived';

export type BookingAgent =
  | { type: 'ai' }
  | { type: 'human'; name: string; company: string };

export interface Trip {
  id: number;
  title: string;
  destination: string;
  dates: string;
  status: TripStatus;
  imageUrl: string;
  bookedBy?: BookingAgent;
  itinerary?: DayItinerary[];
  messages?: Message[];
}

export interface DashboardData {
  user: User;
  trips: Trip[];
  suggestedTrips: SuggestedTrips;
}

export interface MessageResponse extends ApiResponse<{
  message: Message
  travelPlan?: TravelPlan
}> {}

// Cart and E-commerce types
export interface CartItem {
  id: string
  travelPlanId: string
  title: string
  destination: string
  duration: number
  totalCost: number
  pricePerPerson: number
  quantity: number
  selectedServices: string[]
  addedAt: Date
  travelPlan: TravelPlan
}

export interface Cart {
  id: string
  items: CartItem[]
  totalItems: number
  subtotal: number
  taxes: number
  total: number
  createdAt: Date
  updatedAt: Date
}

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface PaymentMethod {
  type: 'credit_card' | 'debit_card' | 'paypal' | 'bank_transfer'
  cardNumber?: string
  expiryMonth?: number
  expiryYear?: number
  cvv?: string
  cardholderName?: string
  paypalEmail?: string
}

export interface Order {
  id: string
  orderNumber: string
  cart: Cart
  shippingAddress: ShippingAddress
  paymentMethod: PaymentMethod
  status: 'pending' | 'processing' | 'confirmed' | 'cancelled' | 'completed'
  subtotal: number
  taxes: number
  total: number
  createdAt: Date
  updatedAt: Date
  estimatedDelivery?: Date
}

export interface CheckoutSession {
  cart: Cart
  shippingAddress?: ShippingAddress
  paymentMethod?: PaymentMethod
  currentStep: 'cart' | 'shipping' | 'payment' | 'confirmation'
}
