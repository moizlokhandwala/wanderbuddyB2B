import { User, AgentProfile, UserRole, Permission } from '@/types'

// Role-based permissions
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  AGENT: [
    'CREATE_ITINERARY',
    'MANAGE_CUSTOMERS', 
    'MANAGE_VENDORS',
    'VIEW_ANALYTICS',
    'MANAGE_SETTINGS'
  ],
  VENDOR: [
    'VIEW_ANALYTICS', // Limited to own data
  ],
  CUSTOMER: [], // Read-only access to assigned itineraries
  ADMIN: [
    'CREATE_ITINERARY',
    'MANAGE_CUSTOMERS',
    'MANAGE_VENDORS', 
    'VIEW_ANALYTICS',
    'EXPORT_REPORTS',
    'MANAGE_SETTINGS'
  ]
}

// Mock agent profiles
export const mockAgentProfiles: AgentProfile[] = [
  {
    agencyName: "Wanderlust Travel Agency",
    agentName: "Sarah Johnson",
    licenseNumber: "TA-2024-001",
    phone: "+1-555-0123",
    address: {
      street: "123 Travel Street",
      city: "New York",
      state: "NY", 
      zipCode: "10001",
      country: "USA"
    },
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop&crop=faces",
    website: "https://wanderlusttravel.com",
    specializations: ["Luxury Travel", "Adventure Tours", "Corporate Travel"],
    yearsOfExperience: 8,
    certifications: ["ASTA Certified", "IATA Licensed"]
  },
  {
    agencyName: "Global Adventures Inc",
    agentName: "Michael Chen",
    licenseNumber: "TA-2024-002",
    phone: "+1-555-0456",
    address: {
      street: "456 Explorer Avenue",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      country: "USA"
    },
    website: "https://globaladventures.com",
    specializations: ["Group Tours", "Family Vacations", "Honeymoon Packages"],
    yearsOfExperience: 12,
    certifications: ["CTA Certified", "Travel Leaders Network"]
  },
  {
    agencyName: "Elite Destinations",
    agentName: "Emma Rodriguez",
    licenseNumber: "TA-2024-003", 
    phone: "+1-555-0789",
    address: {
      street: "789 Luxury Lane",
      city: "Miami",
      state: "FL",
      zipCode: "33101",
      country: "USA"
    },
    logo: "https://images.unsplash.com/photo-1494790108755-2616b612b590?w=200&h=200&fit=crop&crop=faces",
    website: "https://elitedestinations.com",
    specializations: ["Luxury Cruises", "Private Jet Travel", "Exclusive Resorts"],
    yearsOfExperience: 15,
    certifications: ["CLIA Certified", "Virtuoso Member"]
  }
]

// Mock agents data for authentication
export const mockAgents: User[] = [
  {
    id: "agent-001",
    email: "sarah.johnson@wanderlusttravel.com",
    role: "AGENT",
    status: "ACTIVE",
    permissions: ROLE_PERMISSIONS.AGENT,
    profile: mockAgentProfiles[0],
    createdAt: new Date("2024-01-15"),
    lastLoginAt: new Date("2024-11-04"),
    avatarUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop&crop=faces"
  },
  {
    id: "agent-002", 
    email: "michael.chen@globaladventures.com",
    role: "AGENT",
    status: "ACTIVE",
    permissions: ROLE_PERMISSIONS.AGENT,
    profile: mockAgentProfiles[1],
    createdAt: new Date("2024-02-20"),
    lastLoginAt: new Date("2024-11-03"),
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces"
  },
  {
    id: "agent-003",
    email: "emma.rodriguez@elitedestinations.com", 
    role: "AGENT",
    status: "ACTIVE",
    permissions: ROLE_PERMISSIONS.AGENT,
    profile: mockAgentProfiles[2],
    createdAt: new Date("2024-03-10"),
    lastLoginAt: new Date("2024-11-02"),
    avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b590?w=200&h=200&fit=crop&crop=faces"
  },
  {
    id: "agent-004",
    email: "demo@travelagency.com",
    role: "AGENT", 
    status: "PENDING",
    permissions: [],
    profile: {
      agencyName: "Demo Travel Agency",
      agentName: "Demo Agent",
      phone: "+1-555-0000",
      address: {
        street: "123 Demo Street",
        city: "Demo City",
        state: "DC",
        zipCode: "00000",
        country: "USA"
      },
      specializations: ["Demo Tours"],
      yearsOfExperience: 1,
      certifications: []
    },
    createdAt: new Date("2024-11-04"),
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces"
  }
]

// Mock credentials for testing (in real app, this would be hashed and stored securely)
export const mockCredentials: Record<string, string> = {
  "sarah.johnson@wanderlusttravel.com": "password123",
  "michael.chen@globaladventures.com": "password123", 
  "emma.rodriguez@elitedestinations.com": "password123",
  "demo@travelagency.com": "demo123"
}

// Mock admin users
export const mockAdminUsers: User[] = [
  {
    id: "admin-001",
    email: "admin@wanderbuddy.com",
    role: "ADMIN",
    status: "ACTIVE", 
    permissions: ROLE_PERMISSIONS.ADMIN,
    profile: {
      agencyName: "WanderBuddy Platform",
      agentName: "Platform Administrator",
      phone: "+1-555-ADMIN",
      address: {
        street: "1 Platform Way",
        city: "San Francisco",
        state: "CA",
        zipCode: "94105",
        country: "USA"
      },
      specializations: ["Platform Management"],
      yearsOfExperience: 10,
      certifications: ["Platform Admin"]
    },
    createdAt: new Date("2024-01-01"),
    lastLoginAt: new Date("2024-11-04"),
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces"
  }
]

// Helper functions
export const getAllMockUsers = (): User[] => {
  return [...mockAgents, ...mockAdminUsers]
}

export const findUserByEmail = (email: string): User | undefined => {
  return getAllMockUsers().find(user => user.email.toLowerCase() === email.toLowerCase())
}

export const validateCredentials = (email: string, password: string): boolean => {
  const normalizedEmail = email.toLowerCase()
  return mockCredentials[normalizedEmail] === password
}

export const getAgentById = (id: string): User | undefined => {
  return mockAgents.find(agent => agent.id === id)
}

export const getActiveAgents = (): User[] => {
  return mockAgents.filter(agent => agent.status === 'ACTIVE')
}

export const generateAgentId = (): string => {
  return `agent-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 9)}`
}