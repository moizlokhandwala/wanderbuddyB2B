import { useState, useEffect } from 'react';
import { customerService } from '../services/customerService';
import { Customer } from '../types';

export function useCustomerManagement() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'recent' | 'frequent' | 'high-value'>('all');
  
  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {
    const allCustomers = customerService.getAllCustomers();
    setCustomers(allCustomers);
  };

  const stats = customerService.getCustomerStats();
  
  // Get filtered customers based on search query and filter type
  let filteredCustomers = searchQuery 
    ? customerService.searchCustomers(searchQuery)
    : customerService.getAllCustomers();
  
  // Apply additional filters
  if (filterType !== 'all') {
    filteredCustomers = filteredCustomers.filter(customer => {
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

  return {
    customers,
    filteredCustomers,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    stats,
    loadCustomers
  };
}