'use client';

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { DashboardData, User } from '@/types';
import { getDashboardData } from '@/services/userService';

interface UserContextType {
  dashboardData: DashboardData | null;
  isLoading: boolean;
  error: Error | null;
  currentUser: User | null;
  refetchData: () => void; // Add a refetch function
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [userId, setUserId] = useState<number | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchUserData = async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getDashboardData(id);
      setDashboardData(data);
    } catch (err) {
      setError(err as Error);
      console.error('Failed to fetch user data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const storedUserId = Cookies.get('userId');
    const id = storedUserId ? Number(storedUserId) : 1; // Default to user 1 if no cookie
    setUserId(id);
    fetchUserData(id);
  }, []);

  const refetchData = () => {
    if (userId) {
      fetchUserData(userId);
    }
  };

  const value = {
    dashboardData,
    isLoading,
    error,
    currentUser: dashboardData?.user || null,
    refetchData,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
