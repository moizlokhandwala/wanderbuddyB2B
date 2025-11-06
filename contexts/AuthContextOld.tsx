'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AgentProfileDto, AgentLoginDto, AgentRegistrationDto, AuthContextType } from '@/types/auth';
import { authService } from '@/services/authService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  console.log('🔄 AuthProvider: NEW INSTANCE CREATED - FRESH START');
  
  const [agent, setAgent] = useState<AgentProfileDto | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('🚀 AuthProvider: useEffect RUNNING - initializing auth');
    
    const initAuth = () => {
      try {
        const storedToken = authService.getStoredToken();
        const storedAgent = authService.getStoredAgent();
        
        console.log('📱 AuthProvider: Retrieved from storage:', {
          hasToken: !!storedToken,
          hasAgent: !!storedAgent,
          tokenExpired: storedToken ? authService.isTokenExpired() : 'no token'
        });

        if (storedToken && !authService.isTokenExpired()) {
          console.log('✅ AuthProvider: Setting valid auth state');
          setToken(storedToken);
          setAgent(storedAgent);
          
          // Set cookie for middleware
          if (typeof window !== 'undefined') {
            document.cookie = `wanderbuddy_agent_token=${storedToken}; path=/; max-age=${24 * 60 * 60}; SameSite=Lax`;
          }
        } else {
          console.log('❌ AuthProvider: No valid auth, clearing state');
          authService.logout();
        }
      } catch (error) {
        console.error('🚨 AuthProvider: Init error:', error);
      } finally {
        setIsLoading(false);
        console.log('🏁 AuthProvider: Initialization complete');
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: AgentLoginDto): Promise<{ success: boolean; error?: string }> => {
    console.log('🔐 AuthContext: LOGIN ATTEMPT for:', credentials.email);
    setIsLoading(true);
    
    try {
      const result = await authService.login(credentials);
      console.log('📋 AuthContext: Login API result:', result.success);
      
      if (result.success && result.data) {
        console.log('✅ AuthContext: LOGIN SUCCESS - setting state');
        setToken(result.data.token);
        setAgent(result.data.agent);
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
    isLoading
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