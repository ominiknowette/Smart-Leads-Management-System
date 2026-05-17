import api from './api';
import { Lead, PaginationMeta } from '../types';

export interface FetchLeadsParams {
  status?: string;
  source?: string;
  search?: string;
  sort?: 'latest' | 'oldest';
  page?: number;
  limit?: number;
}

export const fetchLeads = async (params: FetchLeadsParams): Promise<{ data: Lead[]; meta: PaginationMeta }> => {
  const res = await api.get('/api/leads', { params });
  return { data: res.data.data, meta: res.data.meta };
};

export const createLead = async (leadData: Partial<Lead>): Promise<Lead> => {
  const res = await api.post('/api/leads', leadData);
  return res.data.data;
};

export const updateLead = async (id: string, leadData: Partial<Lead>): Promise<Lead> => {
  const res = await api.put(`/api/leads/${id}`, leadData);
  return res.data.data;
};

export const deleteLead = async (id: string): Promise<void> => {
  await api.delete(`/api/leads/${id}`);
};

export const exportLeadsCSV = async (params: FetchLeadsParams): Promise<Blob> => {
  const res = await api.get('/api/leads/export', { params, responseType: 'blob' });
  return res.data;
};