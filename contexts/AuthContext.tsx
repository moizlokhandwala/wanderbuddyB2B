'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AgentProfileDto, AgentLoginDto, AgentRegistrationDto, AuthContextType } from '@/types/auth';
import { authService } from '@/services/authService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [agent, setAgent] = useState<AgentProfileDto | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem('auth_token');
        const storedAgent = localStorage.getItem('agent_profile');

        if (storedToken && storedAgent) {
          setToken(storedToken);
          setAgent(JSON.parse(storedAgent));
          setIsAuthenticated(true);
          
          // Verify token is still valid
          const { data: profile, error } = await authService.getProfile();
          if (error || !profile) {
            // Token is invalid or expired
            await handleLogout();
          } else {
            setAgent(profile);
          }
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        await handleLogout();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: AgentLoginDto): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const { data, error } = await authService.login(credentials);
      
      if (error || !data?.token || !data.agent) {
        return { 
          success: false, 
          error: typeof error === 'string' ? error : 'Login failed. Please check your credentials.'
        };
      }

      // Update state and localStorage
      setToken(data.token);
      setAgent(data.agent);
      setIsAuthenticated(true);
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('agent_profile', JSON.stringify(data.agent));
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'An unexpected error occurred' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: AgentRegistrationDto): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const { error } = await authService.register(data);
      
      if (error) {
        return { 
          success: false, 
          error: typeof error === 'string' ? error : 'Registration failed. Please try again.'
        };
      }
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'An unexpected error occurred' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    await handleLogout();
  };

  const handleLogout = async (): Promise<void> => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear state and localStorage
      setAgent(null);
      setToken(null);
      setIsAuthenticated(false);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('agent_profile');
    }
  };

  const refreshProfile = async (): Promise<void> => {
    try {
      const { data: profile, error } = await authService.getProfile();
      if (profile && !error) {
        setAgent(profile);
        localStorage.setItem('agent_profile', JSON.stringify(profile));
      } else {
        await handleLogout();
      }
    } catch (error) {
      console.error('Failed to refresh profile:', error);
      await handleLogout();
    }
  };
  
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
  
  // Debug log for auth state changes
  useEffect(() => {
    console.log('Auth state updated:', { isAuthenticated, isLoading, agent: agent?.email });
  }, [isAuthenticated, isLoading, agent]);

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