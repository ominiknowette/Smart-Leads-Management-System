import React from 'react';
import { Lead } from '../../types';
import { HiPencil, HiTrash } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

const statusBadge = (status: string) => {
  const colors: Record<string, string> = {
    New: 'bg-blue-100 text-blue-800',
    Contacted: 'bg-yellow-100 text-yellow-800',
    Qualified: 'bg-green-100 text-green-800',
    Lost: 'bg-red-100 text-red-800',
  };
  return `px-2 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100'}`;
};

const LeadTable: React.FC<LeadTableProps> = ({ leads, onEdit, onDelete, isLoading }) => {
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
        ))}
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p className="text-lg">No leads found</p>
        <p className="text-sm mt-1">Try adjusting your filters or create a new lead.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr className="whitespace-nowrap">
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {leads.map((lead) => (
            <tr key={lead._id} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">{lead.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-500">{lead.email}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={statusBadge(lead.status)}>{lead.status}</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{lead.source}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">{new Date(lead.createdAt).toLocaleDateString()}</td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                <button onClick={() => onEdit(lead)} className="text-purple-600 hover:text-purple-800" title="Edit">
                  <HiPencil className="w-5 h-5 inline" />
                </button>
                {user?.role === 'admin' && (
                  <button onClick={() => onDelete(lead._id)} className="text-red-600 hover:text-red-800" title="Delete">
                    <HiTrash className="w-5 h-5 inline" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;