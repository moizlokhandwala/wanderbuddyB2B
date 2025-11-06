'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Customer } from '../../../types';
import AddCustomerModal from '../../../components/customers/AddCustomerModal';
import EditCustomerModal from '../../../components/customers/EditCustomerModal';
import DeleteCustomerModal from '../../../components/customers/DeleteCustomerModal';
import { useCustomerManagement } from '../../../hooks/useCustomerData';
import { useModalManagement } from '../../../hooks/useModalManagement';
import StatsCards from '../../../components/customers/StatsCards';
import CustomerSearch from '../../../components/customers/CustomerSearch';
import CustomerGrid from '../../../components/customers/CustomerGrid';

export default function CustomersPage() {
  const {
    customers,
    filteredCustomers,
    stats,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    isLoading,
    loadCustomers
  } = useCustomerManagement();

  const {
    isAddModalOpen,
    isEditModalOpen,
    isDeleteModalOpen,
    selectedCustomer,
    openAddModal,
    openEditModal,
    openDeleteModal,
    closeAddModal,
    closeEditModal,
    closeDeleteModal
  } = useModalManagement();

  const handleCustomerSaved = (customer: Customer) => {
    loadCustomers();
    closeAddModal();
    closeEditModal();
  };

  const handleCustomerDeleted = (customerId: number) => {
    loadCustomers();
    closeDeleteModal();
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Customer Management</h1>
              <p className="mt-1 text-gray-600">
                Manage your travel clients and track their journey preferences
              </p>
            </div>
            <button
              onClick={openAddModal}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Customer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Section */}
          <StatsCards stats={stats} />

          {/* Search and Filter Section */}
          <CustomerSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filterType={filterType}
            setFilterType={setFilterType}
          />

          {/* Customer Grid */}
          <CustomerGrid
            customers={filteredCustomers}
            onEditCustomer={openEditModal}
            onDeleteCustomer={openDeleteModal}
            onAddCustomer={openAddModal}
            searchQuery={searchQuery}
            filterType={filterType}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Modals */}
      {isAddModalOpen && (
        <AddCustomerModal
          isOpen={isAddModalOpen}
          onClose={closeAddModal}
          onCustomerAdded={handleCustomerSaved}
        />
      )}

      {isEditModalOpen && selectedCustomer && (
        <EditCustomerModal
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          onCustomerUpdated={handleCustomerSaved}
          customer={selectedCustomer}
        />
      )}

      {isDeleteModalOpen && selectedCustomer && (
        <DeleteCustomerModal
          isOpen={isDeleteModalOpen}
          onClose={closeDeleteModal}
          onCustomerDeleted={handleCustomerDeleted}
          customer={selectedCustomer}
        />
      )}
    </div>
  );
}