import React, { useState, useEffect, useCallback } from 'react';
import { Lead } from '../types';
import Header from '../components/layout/Header';
import FilterBar from '../components/leads/FilterBar';
import LeadTable from '../components/leads/LeadTable';
import Pagination from '../components/ui/Pagination';
import LeadModal from '../components/leads/LeadModal';
import { useAuth } from '../hooks/useAuth';
import { fetchLeads, deleteLead as apiDeleteLead, exportLeadsCSV } from '../services/leadService';
import toast from 'react-hot-toast';

const Leads: React.FC<{ toggleSidebar?: () => void }> = ({ toggleSidebar }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1, hasNext: false, hasPrev: false });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    source: 'all',
    search: '',
    sort: 'latest' as 'latest' | 'oldest',
  });
  const [page, setPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { user } = useAuth();

  const loadLeads = useCallback(async () => {
    setLoading(true);
    try {
      const { data, meta } = await fetchLeads({ ...filters, page, limit: 10 });
      setLeads(data);
      setMeta(meta);
    } catch (error: any) {
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await apiDeleteLead(id);
      toast.success('Lead deleted');
      loadLeads();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedLead(null);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedLead(null);
  };

  const handleModalSuccess = () => {
    handleModalClose();
    loadLeads();
  };

  const handleExportCSV = async () => {
    try {
      const blob = await exportLeadsCSV({ ...filters, page: 1, limit: 10000 });
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'leads.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('CSV exported');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  return (
    <div className="flex-1">
      <Header title="Leads" subtitle="Manage your lead pipeline" onMenuClick={toggleSidebar} />
      <div className="mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <FilterBar filters={filters} onFilterChange={(newFilters) => setFilters({ ...filters, ...newFilters })} />
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 md:flex-none px-4 py-2 border border-purple-500 text-purple-600 rounded-lg hover:bg-purple-50 dark:border-purple-400 dark:text-purple-400 text-center"
          >
            Export CSV
          </button>
          <button
            onClick={handleCreate}
            className="flex-1 md:flex-none px-5 py-2 bg-gradient-to-r from-purple-700 to-purple-500 text-white rounded-lg hover:from-purple-800 transition text-center"
          >
            + Add Lead
          </button>
        </div>
      </div>
      <LeadTable leads={leads} onEdit={handleEdit} onDelete={handleDelete} isLoading={loading} />
      <Pagination
        currentPage={meta.page}
        totalPages={meta.totalPages}
        hasNext={meta.hasNext}
        hasPrev={meta.hasPrev}
        onPageChange={setPage}
      />
      {modalOpen && (
        <LeadModal
          lead={selectedLead}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  );
};

export default Leads;