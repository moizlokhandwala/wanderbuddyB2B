'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Plus, Loader, AlertTriangle, Map, Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import TripCard from '@/components/dashboard/TripCard';
import { Trip, TripStatus } from '@/types';

const TRIPS_PER_PAGE = 8;

export default function TripsPage() {
  const { dashboardData, isLoading, error } = useUser();
  const [activeTab, setActiveTab] = useState('saved');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TripStatus | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFiltering, setIsFiltering] = useState(false);

  const tabMapping: { [key: string]: TripStatus[] } = {
    drafts: ['Draft'],
    saved: ['Finalized', 'Booked'],
    history: ['Archived'],
  };

  const filteredTrips = useMemo(() => {
    if (!dashboardData?.trips) return [];

    const tabFiltered = dashboardData.trips.filter(trip => tabMapping[activeTab].includes(trip.status));

    const searchFiltered = tabFiltered.filter(trip => 
      (trip.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
       trip.destination.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (statusFilter === 'all' || trip.status === statusFilter)
    );
    if (isFiltering) {
      setTimeout(() => setIsFiltering(false), 0);
    }
    return searchFiltered;
  }, [dashboardData, activeTab, searchQuery, statusFilter]);

  const paginatedTrips = useMemo(() => {
    const startIndex = (currentPage - 1) * TRIPS_PER_PAGE;
    return filteredTrips.slice(startIndex, startIndex + TRIPS_PER_PAGE);
  }, [filteredTrips, currentPage]);

  const totalPages = Math.ceil(filteredTrips.length / TRIPS_PER_PAGE);

  if (isLoading) {
    return (
      <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex justify-center items-center h-full">
            <Loader className="h-12 w-12 animate-spin text-primary-500" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md">
              <p>Error: {error.message}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const TabButton = ({ tabName, label }: { tabName: string; label: string }) => (
    <button
      onClick={() => { 
        setIsFiltering(true);
        setActiveTab(tabName); 
        setCurrentPage(1); 
      }}
      className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === tabName ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
      {label}
    </button>
  );

  const EmptyState = () => (
    <div className="text-center py-20 px-6 bg-white rounded-lg shadow-sm">
      <Map className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-2 text-lg font-medium text-gray-900">No trips found</h3>
      <p className="mt-1 text-sm text-gray-500">No trips match the current filters in the '{activeTab}' tab.</p>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">My Trips</h1>
            <Link href="/chat" className="btn-primary flex items-center">
              <Plus className="h-4 w-4 mr-2" />Plan New Trip
            </Link>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-7xl mx-auto px-6 py-8">

      <div className="mb-6">
        <div className="flex space-x-2 border-b border-gray-200">
          <TabButton tabName="drafts" label="Drafts" />
          <TabButton tabName="saved" label="Saved" />
          <TabButton tabName="history" label="History" />
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input type="text" placeholder="Search by title or destination..." value={searchQuery} onChange={e => { setIsFiltering(true); setSearchQuery(e.target.value);}} className="input pl-10 w-full" />
        </div>
        <div className="relative sm:max-w-xs w-full">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <select value={statusFilter} onChange={e => { setIsFiltering(true); setStatusFilter(e.target.value as TripStatus | 'all'); }} className="input pl-10 w-full appearance-none">
            <option value="all">All Statuses</option>
            {tabMapping[activeTab].map(status => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>
      </div>

      {isFiltering ? (
        <div className="flex justify-center items-center h-64"><Loader className="h-12 w-12 animate-spin text-primary-500" /></div>
      ) : paginatedTrips.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedTrips.map((trip) => <TripCard trip={trip} href={`/dashboard/trips/${trip.id}`} key={trip.id} />)}
          </div>
          <div className="mt-8 flex justify-between items-center">
            <p className="text-sm text-gray-600">Showing {paginatedTrips.length} of {filteredTrips.length} trips</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="btn-secondary p-2 disabled:opacity-50"><ChevronLeft className="h-5 w-5" /></button>
              <span className="text-sm font-medium">Page {currentPage} of {totalPages}</span>
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="btn-secondary p-2 disabled:opacity-50"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
        </>
      ) : <EmptyState />}
        </div>
      </div>
    </div>
  );
}
