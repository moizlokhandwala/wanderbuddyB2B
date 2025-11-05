import { User, AgentProfile, Permission, UserRole, BusinessAddress } from '@/types'
import { 
  findUserByEmail, 
  validateCredentials, 
  generateAgentId, 
  getAllMockUsers,
  ROLE_PERMISSIONS
} from '@/data/mockAgents'

// Login request/response types
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  success: boolean
  user?: User
  token?: string
  message?: string
}

// Registration request types
export interface AgentRegistrationRequest {
  // Personal Info
  email: string
  password: string
  confirmPassword: string
  
  // Agency Info
  agencyName: string
  agentName: string
  phone: string
  
  // Business Address
  address: BusinessAddress
  
  // Optional Info
  licenseNumber?: string
  website?: string
  specializations: string[]
  yearsOfExperience?: number
  certifications: string[]
}

export interface RegistrationResponse {
  success: boolean
  user?: User
  message?: string
}

// Password reset types
export interface PasswordResetRequest {
  email: string
}

export interface PasswordResetResponse {
  success: boolean
  message: string
}

class AgentAuthService {
  private users: User[] = getAllMockUsers()
  private sessions: Map<string, User> = new Map()

  // Login agent
  async login(request: LoginRequest): Promise<LoginResponse> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800))

      const { email, password } = request
      
      // Validate input
      if (!email || !password) {
        return {
          success: false,
          message: "Email and password are required"
        }
      }

      // Find user by email
      const user = findUserByEmail(email)
      if (!user) {
        return {
          success: false,
          message: "Invalid email or password"
        }
      }

      // Validate credentials
      const isValidPassword = validateCredentials(email, password)
      if (!isValidPassword) {
        return {
          success: false,
          message: "Invalid email or password"
        }
      }

      // Check user status
      if (user.status === 'SUSPENDED') {
        return {
          success: false,
          message: "Your account has been suspended. Please contact support."
        }
      }

      if (user.status === 'PENDING') {
        return {
          success: false,
          message: "Your account is pending approval. You will receive an email once approved."
        }
      }

      if (user.status === 'REJECTED') {
        return {
          success: false,
          message: "Your account application was rejected. Please contact support."
        }
      }

      // Check if user has agent or admin role
      if (!['AGENT', 'ADMIN'].includes(user.role)) {
        return {
          success: false,
          message: "Access denied. This platform is for travel agents only."
        }
      }

      // Generate session token (mock)
      const token = this.generateSessionToken(user.id)
      this.sessions.set(token, { 
        ...user, 
        lastLoginAt: new Date() 
      })

      return {
        success: true,
        user: { ...user, lastLoginAt: new Date() },
        token,
        message: "Login successful"
      }

    } catch (error) {
      console.error('Login error:', error)
      return {
        success: false,
        message: "An error occurred during login. Please try again."
      }
    }
  }

  // Register new agent
  async register(request: AgentRegistrationRequest): Promise<RegistrationResponse> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1200))

      // Validate input
      const validation = this.validateRegistrationInput(request)
      if (!validation.isValid) {
        return {
          success: false,
          message: validation.message
        }
      }

      // Check if email already exists
      const existingUser = findUserByEmail(request.email)
      if (existingUser) {
        return {
          success: false,
          message: "An account with this email already exists"
        }
      }

      // Create agent profile
      const agentProfile: AgentProfile = {
        agencyName: request.agencyName,
        agentName: request.agentName,
        phone: request.phone,
        address: request.address,
        licenseNumber: request.licenseNumber,
        website: request.website,
        specializations: request.specializations,
        yearsOfExperience: request.yearsOfExperience,
        certifications: request.certifications
      }

      // Create new user
      const newUser: User = {
        id: generateAgentId(),
        email: request.email.toLowerCase(),
        role: 'AGENT',
        status: 'PENDING', // New registrations need approval
        permissions: [], // Will be assigned after approval
        profile: agentProfile,
        createdAt: new Date(),
        avatarUrl: this.generateAvatarUrl(request.agentName)
      }

      // In a real app, this would be saved to database
      this.users.push(newUser)

      return {
        success: true,
        user: newUser,
        message: "Registration successful! Your account is pending approval. You will receive an email confirmation once approved."
      }

    } catch (error) {
      console.error('Registration error:', error)
      return {
        success: false,
        message: "An error occurred during registration. Please try again."
      }
    }
  }

  // Password reset request
  async requestPasswordReset(request: PasswordResetRequest): Promise<PasswordResetResponse> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))

      const user = findUserByEmail(request.email)
      if (!user) {
        // For security, don't reveal if email exists or not
        return {
          success: true,
          message: "If an account with that email exists, you will receive password reset instructions."
        }
      }

      // In a real app, this would send an email with reset link
      return {
        success: true,
        message: "Password reset instructions have been sent to your email."
      }

    } catch (error) {
      console.error('Password reset error:', error)
      return {
        success: false,
        message: "An error occurred. Please try again."
      }
    }
  }

  // Logout
  async logout(token: string): Promise<void> {
    this.sessions.delete(token)
  }

  // Get current user from session
  getCurrentUser(token: string): User | null {
    return this.sessions.get(token) || null
  }

  // Check if user has permission
  hasPermission(user: User, permission: Permission): boolean {
    return user.permissions.includes(permission)
  }

  // Check if user has role
  hasRole(user: User, role: UserRole): boolean {
    return user.role === role
  }

  // Approve agent (admin function)
  async approveAgent(agentId: string): Promise<boolean> {
    const user = this.users.find(u => u.id === agentId)
    if (!user || user.role !== 'AGENT') {
      return false
    }

    user.status = 'ACTIVE'
    user.permissions = ROLE_PERMISSIONS.AGENT
    return true
  }

  // Private helper methods
  private validateRegistrationInput(request: AgentRegistrationRequest): { isValid: boolean; message?: string } {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(request.email)) {
      return { isValid: false, message: "Please enter a valid email address" }
    }

    // Business email check (simple domain validation)
    const businessDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com']
    const emailDomain = request.email.toLowerCase().split('@')[1]
    if (businessDomains.includes(emailDomain)) {
      return { 
        isValid: false, 
        message: "Please use a business email address. Personal email addresses are not allowed." 
      }
    }

    // Password validation
    if (request.password.length < 8) {
      return { isValid: false, message: "Password must be at least 8 characters long" }
    }

    if (request.password !== request.confirmPassword) {
      return { isValid: false, message: "Passwords do not match" }
    }

    // Required fields
    if (!request.agencyName || request.agencyName.trim().length < 2) {
      return { isValid: false, message: "Agency name is required" }
    }

    if (!request.agentName || request.agentName.trim().length < 2) {
      return { isValid: false, message: "Agent name is required" }
    }

    if (!request.phone || request.phone.trim().length < 10) {
      return { isValid: false, message: "Valid phone number is required" }
    }

    // Address validation
    if (!request.address.street || !request.address.city || !request.address.state || !request.address.country) {
      return { isValid: false, message: "Complete business address is required" }
    }

    return { isValid: true }
  }

  private generateSessionToken(userId: string): string {
    return `session_${userId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private generateAvatarUrl(name: string): string {
    // Generate a consistent avatar URL based on name
    const seed = name.toLowerCase().replace(/\s+/g, '')
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=200`
  }
}

// Export singleton instance
export const agentAuthService = new AgentAuthService()

// Export types and service
export default AgentAuthService