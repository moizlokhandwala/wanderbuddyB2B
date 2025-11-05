import { DashboardData } from '@/types';
import mockData from '@/data/mockUsers';

/**
 * Fetches dashboard data for a given user ID.
 * This is a mock service that simulates an API call.
 * @param userId The ID of the user to fetch data for.
 * @returns A promise that resolves with the user's dashboard data.
 */
export const getDashboardData = (userId: number): Promise<DashboardData> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = mockData[userId];
      if (data) {
        resolve(data);
      } else {
        reject(new Error('User not found'));
      }
    }, 500); // Simulate a 500ms network delay
  });
};
