'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { useCustomerManagement } from '../hooks/useCustomerData';
import { useModalManagement } from '../hooks/useModalManagement';
import StatsCards from '../components/customers/StatsCards';
import CustomerSearch from '../components/customers/CustomerSearch';
import CustomerGrid from '../components/customers/CustomerGrid';
import AddCustomerModal from '../components/customers/AddCustomerModal';
import EditCustomerModal from '../components/customers/EditCustomerModal';
import DeleteCustomerModal from '../components/customers/DeleteCustomerModal';

export default function CustomersPage() {
  const {
    filteredCustomers,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    stats,
    loadCustomers
  } = useCustomerManagement();

  const {
    isAddModalOpen,
    isEditModalOpen,
    isDeleteModalOpen,
    selectedCustomer,
    openAddModal,
    closeAddModal,
    openEditModal,
    closeEditModal,
    openDeleteModal,
    closeDeleteModal
  } = useModalManagement();

  const handleCustomerAdded = () => {
    loadCustomers();
    closeAddModal();
  };

  const handleCustomerUpdated = () => {
    loadCustomers();
    closeEditModal();
  };

  const handleCustomerDeleted = () => {
    loadCustomers();
    closeDeleteModal();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Management</h1>
          <p className="text-gray-600">Manage your travel clients and their preferences</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Customer</span>
        </button>
      </div>

      <StatsCards stats={stats} />
      
      <CustomerSearch 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterType={filterType}
        setFilterType={setFilterType}
      />

      <CustomerGrid 
        customers={filteredCustomers}
        onEditCustomer={openEditModal}
        onDeleteCustomer={openDeleteModal}
        onAddCustomer={openAddModal}
        searchQuery={searchQuery}
        filterType={filterType}
      />

      {/* Modals */}
      <AddCustomerModal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
        onCustomerAdded={handleCustomerAdded}
      />

      <EditCustomerModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        customer={selectedCustomer}
        onCustomerUpdated={handleCustomerUpdated}
      />

      <DeleteCustomerModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        customer={selectedCustomer}
        onCustomerDeleted={handleCustomerDeleted}
      />
    </div>
  );
}