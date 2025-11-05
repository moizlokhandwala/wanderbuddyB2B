'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, Permission, UserRole } from '@/types'
import { agentAuthService, LoginRequest, AgentRegistrationRequest } from '@/services/agentAuthService'
import Cookies from 'js-cookie'

interface AgentContextType {
  // Authentication state
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  
  // Authentication methods
  login: (credentials: LoginRequest) => Promise<{ success: boolean; message?: string }>
  register: (data: AgentRegistrationRequest) => Promise<{ success: boolean; message?: string }>
  logout: () => Promise<void>
  requestPasswordReset: (email: string) => Promise<{ success: boolean; message: string }>
  
  // Authorization methods
  hasPermission: (permission: Permission) => boolean
  hasRole: (role: UserRole) => boolean
  isAgent: () => boolean
  isAdmin: () => boolean
  
  // User status checks
  isPending: () => boolean
  isActive: () => boolean
  isSuspended: () => boolean
}

const AgentContext = createContext<AgentContextType | undefined>(undefined)

// Local storage keys
const STORAGE_KEYS = {
  USER: 'wanderbuddy_agent_user',
  TOKEN: 'wanderbuddy_agent_token'
}

interface AgentProviderProps {
  children: React.ReactNode
}

export function AgentProvider({ children }: AgentProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize from localStorage on mount
  useEffect(() => {
    initializeAuth()
  }, [])

  const initializeAuth = async () => {
    try {
      const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN)
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER)

      if (storedToken && storedUser) {
        const parsedUser = JSON.parse(storedUser)
        
        // Verify token is still valid with service
        const currentUser = agentAuthService.getCurrentUser(storedToken)
        
        if (currentUser && currentUser.id === parsedUser.id) {
          setUser(currentUser)
        } else {
          // Token invalid, clear storage
          clearStoredAuth()
        }
      }
    } catch (error) {
      console.error('Error initializing auth:', error)
      clearStoredAuth()
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true)
    try {
      const response = await agentAuthService.login(credentials)
      
      if (response.success && response.user && response.token) {
        setUser(response.user)
        
        // Store in localStorage and cookies
        localStorage.setItem(STORAGE_KEYS.TOKEN, response.token)
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user))
        Cookies.set('wanderbuddy_agent_token', response.token, { expires: 7 })
        
        return { success: true, message: response.message }
      } else {
        return { success: false, message: response.message || 'Login failed' }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, message: 'An unexpected error occurred' }
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data: AgentRegistrationRequest) => {
    setIsLoading(true)
    try {
      const response = await agentAuthService.register(data)
      
      if (response.success) {
        // Don't auto-login after registration since account needs approval
        return { success: true, message: response.message }
      } else {
        return { success: false, message: response.message || 'Registration failed' }
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, message: 'An unexpected error occurred' }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
      if (token) {
        await agentAuthService.logout(token)
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
      clearStoredAuth()
    }
  }

  const requestPasswordReset = async (email: string) => {
    try {
      const response = await agentAuthService.requestPasswordReset({ email })
      return response
    } catch (error) {
      console.error('Password reset error:', error)
      return { success: false, message: 'An unexpected error occurred' }
    }
  }

  const clearStoredAuth = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
    Cookies.remove('wanderbuddy_agent_token')
  }

  // Authorization methods
  const hasPermission = (permission: Permission): boolean => {
    if (!user) return false
    return agentAuthService.hasPermission(user, permission)
  }

  const hasRole = (role: UserRole): boolean => {
    if (!user) return false
    return agentAuthService.hasRole(user, role)
  }

  const isAgent = (): boolean => {
    return hasRole('AGENT')
  }

  const isAdmin = (): boolean => {
    return hasRole('ADMIN')
  }

  // User status checks
  const isPending = (): boolean => {
    return user?.status === 'PENDING'
  }

  const isActive = (): boolean => {
    return user?.status === 'ACTIVE'
  }

  const isSuspended = (): boolean => {
    return user?.status === 'SUSPENDED'
  }

  const isAuthenticated = !!user && isActive()

  const contextValue: AgentContextType = {
    // State
    user,
    isLoading,
    isAuthenticated,
    
    // Methods
    login,
    register,
    logout,
    requestPasswordReset,
    
    // Authorization
    hasPermission,
    hasRole,
    isAgent,
    isAdmin,
    
    // Status checks
    isPending,
    isActive,
    isSuspended
  }

  return (
    <AgentContext.Provider value={contextValue}>
      {children}
    </AgentContext.Provider>
  )
}

// Hook to use agent context
export function useAgent() {
  const context = useContext(AgentContext)
  if (context === undefined) {
    throw new Error('useAgent must be used within an AgentProvider')
  }
  return context
}

// Hook for protected routes
export function useRequireAuth() {
  const { isAuthenticated, isLoading, user } = useAgent()
  
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Redirect to login or show auth modal
      console.log('User not authenticated, redirect to login')
    }
  }, [isAuthenticated, isLoading])

  return { isAuthenticated, isLoading, user }
}

// Hook for checking permissions
export function usePermissions() {
  const { hasPermission, hasRole, isAgent, isAdmin } = useAgent()
  
  return {
    hasPermission,
    hasRole,
    isAgent,
    isAdmin,
    can: hasPermission, // Alias for convenience
    is: hasRole // Alias for convenience
  }
}

export default AgentContext