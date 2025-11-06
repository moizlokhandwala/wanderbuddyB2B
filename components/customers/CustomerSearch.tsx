import { Search, Filter } from 'lucide-react';

interface CustomerSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterType: 'all' | 'recent' | 'frequent' | 'high-value';
  setFilterType: (type: 'all' | 'recent' | 'frequent' | 'high-value') => void;
}

export default function CustomerSearch({ 
  searchQuery, 
  setSearchQuery, 
  filterType, 
  setFilterType 
}: CustomerSearchProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search customers by name, email, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Customers</option>
            <option value="frequent">Frequent Travelers (3+ trips)</option>
            <option value="high-value">High Value ($10K+)</option>
            <option value="recent">Recent Activity</option>
          </select>
        </div>
      </div>
    </div>
  );
}