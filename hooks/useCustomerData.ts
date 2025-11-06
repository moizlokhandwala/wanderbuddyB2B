import { useState, useEffect, useMemo } from 'react';
import { customerService } from '../services/customerService';
import { Customer } from '../types';

export function useCustomerManagement() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'recent' | 'frequent' | 'high-value'>('all');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setIsLoading(true);
    try {
      const allCustomers = customerService.getAllCustomers();
      setCustomers(allCustomers);
    } finally {
      setIsLoading(false);
    }
  };

  const stats = useMemo(() => customerService.getCustomerStats(), [customers]);
  
  const filteredCustomers = useMemo(() => {
    let result = searchQuery 
      ? customerService.searchCustomers(searchQuery)
      : customerService.getAllCustomers();
    
    // Apply additional filters
    if (filterType !== 'all') {
      result = result.filter(customer => {
        switch (filterType) {
          case 'frequent':
            return (customer.trips || 0) >= 3;
          case 'high-value':
            const spent = parseFloat(customer.totalSpent.replace(/[$,]/g, ''));
            return spent >= 10000;
          case 'recent':
            return customer.lastTrip && customer.lastTrip !== '';
          default:
            return true;
        }
      });
    }
    
    return result;
  }, [searchQuery, filterType, customers]);

  return {
    customers,
    filteredCustomers,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    stats,
    loadCustomers,
    isLoading
  };
}