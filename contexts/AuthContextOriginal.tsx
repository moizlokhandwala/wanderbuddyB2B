'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AgentProfileDto, AgentLoginDto, AgentRegistrationDto, AuthContextType } from '@/types/auth';
import { authService } from '@/services/authService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [agent, setAgent] = useState<AgentProfileDto | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  console.log('🔄 AuthProvider: Render - initialized:', initialized);

  useEffect(() => {
    // Only initialize once
    if (initialized) {
      console.log('⚡ AuthProvider: Already initialized, skipping');
      return;
    }

    console.log('🚀 AuthProvider: First initialization starting...');
    
    const initAuth = () => {
      try {
        // Debug: Check what's actually in localStorage
        const directToken = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
        const directAgent = typeof window !== 'undefined' ? localStorage.getItem('agent_profile') : null;
        const directExpires = typeof window !== 'undefined' ? localStorage.getItem('token_expires') : null;
        
        console.log('🔍 AuthProvider: Direct localStorage check:', {
          auth_token: directToken,
          agent_profile: directAgent,
          token_expires: directExpires
        });

        const storedToken = authService.getStoredToken();
        const storedAgent = authService.getStoredAgent();
        const isExpired = authService.isTokenExpired();
        
        console.log('📱 AuthProvider: Retrieved from authService:', {
          hasToken: !!storedToken,
          hasAgent: !!storedAgent,
          tokenExpired: isExpired,
          actualToken: storedToken,
          actualAgent: storedAgent
        });

        if (storedToken && !isExpired && storedAgent) {
          console.log('✅ AuthProvider: Setting valid auth state');
          setToken(storedToken);
          setAgent(storedAgent);
          
          // Set cookie for middleware
          if (typeof window !== 'undefined') {
            document.cookie = `wanderbuddy_agent_token=${storedToken}; path=/; max-age=${24 * 60 * 60}; SameSite=Lax`;
            console.log('🍪 AuthProvider: Cookie set for middleware');
          }
        } else {
          console.log('❌ AuthProvider: No valid auth, clearing state. Reason:', {
            hasToken: !!storedToken,
            hasAgent: !!storedAgent,
            isExpired: isExpired
          });
          authService.logout();
        }
      } catch (error) {
        console.error('🚨 AuthProvider: Init error:', error);
      } finally {
        setIsLoading(false);
        setInitialized(true);
        console.log('🏁 AuthProvider: Initialization complete');
      }
    };

    initAuth();
  }, [initialized]); // Depend on initialized state

  const login = async (credentials: AgentLoginDto): Promise<{ success: boolean; error?: string }> => {
    console.log('🔐 AuthContext: LOGIN ATTEMPT for:', credentials.email);
    setIsLoading(true);
    
    try {
      const result = await authService.login(credentials);
      console.log('📋 AuthContext: Login API result:', result.success);
      
      if (result.success && result.data) {
        console.log('✅ AuthContext: LOGIN SUCCESS - setting state');
        
        // Set state immediately and synchronously
        setToken(result.data.token);
        setAgent(result.data.agent);
        
        // Add a small delay to ensure state is set before navigation
        await new Promise(resolve => setTimeout(resolve, 100));
        
        console.log('🎯 AuthContext: State set, ready for navigation');
        return { success: true };
      }
      
      return { success: false, error: result.error };
    } catch (error) {
      console.error('🚨 AuthContext: Login error:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Login failed' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: AgentRegistrationDto): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    try {
      const result = await authService.register(data);
      
      if (result.success && result.data) {
        setToken(result.data.token);
        setAgent(result.data.agent);
        return { success: true };
      }
      
      return { success: false, error: result.error };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Registration failed' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    console.log('🚪 AuthContext: LOGOUT');
    authService.logout();
    setToken(null);
    setAgent(null);
  };

  const refreshProfile = async (authToken?: string): Promise<void> => {
    const tokenToUse = authToken || token;
    if (!tokenToUse) return;
    
    const result = await authService.getProfile();
    if (result.success && result.data) {
      setAgent(result.data);
    } else {
      logout();
    }
  };

  const isAuthenticated = !!(token && agent && !authService.isTokenExpired());
  
  console.log('🎯 AuthContext: Current state:', {
    hasToken: !!token,
    hasAgent: !!agent,
    isAuthenticated,
    isLoading,
    initialized: initialized
  });

  const value: AuthContextType = {
    agent,
    token,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}