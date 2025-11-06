'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { AgentProfileDto, AgentLoginDto, AgentRegistrationDto, AuthContextType } from '@/types/auth';
import { authService } from '@/services/authService';

// Global state that persists across Fast Refresh
declare global {
  var __WANDERBUDDY_AUTH_STATE__: {
    agent: AgentProfileDto | null;
    token: string | null;
    initialized: boolean;
  } | undefined;
}

// Initialize global state if it doesn't exist
if (typeof window !== 'undefined' && !globalThis.__WANDERBUDDY_AUTH_STATE__) {
  globalThis.__WANDERBUDDY_AUTH_STATE__ = {
    agent: null,
    token: null,
    initialized: false
  };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const globalState = globalThis.__WANDERBUDDY_AUTH_STATE__;
  
  console.log('🔄 AuthProvider: Component render, global state exists:', !!globalState?.initialized);
  
  const [agent, setAgent] = useState<AgentProfileDto | null>(globalState?.agent || null);
  const [token, setToken] = useState<string | null>(globalState?.token || null);
  const [isLoading, setIsLoading] = useState(!globalState?.initialized);

  // Sync with global state
  const syncWithGlobalState = useCallback(() => {
    if (globalState) {
      globalState.agent = agent;
      globalState.token = token;
    }
  }, [agent, token, globalState]);

  useEffect(() => {
    syncWithGlobalState();
  }, [syncWithGlobalState]);

  useEffect(() => {
    // If already initialized from global state, don't re-initialize
    if (globalState?.initialized) {
      console.log('✅ AuthProvider: Using existing global state');
      setAgent(globalState.agent);
      setToken(globalState.token);
      setIsLoading(false);
      return;
    }

    console.log('🚀 AuthProvider: First initialization - reading storage');
    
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
          
          // Update global state
          if (globalState) {
            globalState.token = storedToken;
            globalState.agent = storedAgent;
            globalState.initialized = true;
          }
          
          // Set cookie for middleware
          if (typeof window !== 'undefined') {
            document.cookie = `wanderbuddy_agent_token=${storedToken}; path=/; max-age=${24 * 60 * 60}; SameSite=Lax`;
          }
        } else {
          console.log('❌ AuthProvider: No valid auth, clearing state');
          authService.logout();
          if (globalState) {
            globalState.initialized = true;
          }
        }
      } catch (error) {
        console.error('🚨 AuthProvider: Init error:', error);
        if (globalState) {
          globalState.initialized = true;
        }
      } finally {
        setIsLoading(false);
        console.log('🏁 AuthProvider: Initialization complete');
      }
    };

    initAuth();
  }, []); // Only run once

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
        
        // Update global state immediately
        if (globalState) {
          globalState.token = result.data.token;
          globalState.agent = result.data.agent;
          globalState.initialized = true;
        }
        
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
        
        // Update global state immediately
        if (globalState) {
          globalState.token = result.data.token;
          globalState.agent = result.data.agent;
          globalState.initialized = true;
        }
        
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
    
    // Clear global state
    if (globalState) {
      globalState.token = null;
      globalState.agent = null;
      globalState.initialized = true;
    }
  };

  const refreshProfile = async (authToken?: string): Promise<void> => {
    const tokenToUse = authToken || token;
    if (!tokenToUse) return;
    
    const result = await authService.getProfile();
    if (result.success && result.data) {
      setAgent(result.data);
      if (globalState) {
        globalState.agent = result.data;
      }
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
    globalInitialized: globalState?.initialized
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