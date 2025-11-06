import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { Customer } from '../../types';
import CustomerCard from './CustomerCard';

interface CustomerGridProps {
  customers: Customer[];
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customer: Customer) => void;
  onAddCustomer: () => void;
  searchQuery: string;
  filterType: string;
  isLoading?: boolean;
}

export default function CustomerGrid({ 
  customers, 
  onEditCustomer, 
  onDeleteCustomer, 
  onAddCustomer,
  searchQuery,
  filterType,
  isLoading = false
}: CustomerGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 animate-pulse">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-32"></div>
                </div>
              </div>
              <div className="text-right">
                <div className="h-6 bg-gray-200 rounded w-16 mb-1"></div>
                <div className="h-4 bg-gray-200 rounded w-12"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="col-span-full text-center py-12">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {searchQuery || filterType !== 'all' ? 'No customers found' : 'No customers yet'}
        </h3>
        <p className="text-gray-600 mb-4">
          {searchQuery || filterType !== 'all' 
            ? 'Try adjusting your search or filters' 
            : 'Start building your client base by adding your first customer'
          }
        </p>
        {!searchQuery && filterType === 'all' && (
          <button
            onClick={onAddCustomer}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your First Customer
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {customers.map((customer, index) => (
        <CustomerCard
          key={customer.id}
          customer={customer}
          onEdit={onEditCustomer}
          onDelete={onDeleteCustomer}
          animationDelay={index * 0.1}
        />
      ))}
    </div>
  );
}