import React, { useState, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';

interface FilterBarProps {
  filters: {
    status: string;
    source: string;
    search: string;
    sort: 'latest' | 'oldest';
  };
  onFilterChange: (filters: any) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    onFilterChange({ ...filters, search: debouncedSearch });
  }, [debouncedSearch]);

  const handleChange = (key: string, value: string) => {
    if (key === 'search') {
      setSearchInput(value);
    } else {
      onFilterChange({ ...filters, [key]: value });
    }
  };

  return (
    <div className="flex flex-wrap gap-3 items-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
      <input
        type="text"
        placeholder="Search by name or email..."
        value={searchInput}
        onChange={(e) => handleChange('search', e.target.value)}
        className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
      />
      <div className="flex flex-wrap gap-2 w-full sm:w-auto">
        <select
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
          className="flex-1 sm:flex-none px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Lost">Lost</option>
        </select>
        <select
          value={filters.source}
          onChange={(e) => handleChange('source', e.target.value)}
          className="flex-1 sm:flex-none px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Sources</option>
          <option value="Website">Website</option>
          <option value="Instagram">Instagram</option>
          <option value="Referral">Referral</option>
        </select>
        <select
          value={filters.sort}
          onChange={(e) => handleChange('sort', e.target.value)}
          className="flex-1 sm:flex-none px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;