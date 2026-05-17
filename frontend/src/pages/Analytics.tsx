import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import api from '../services/api';
import toast from 'react-hot-toast';

interface AnalyticsData {
  totalLeads: number;
  newThisWeek: number;
  statusCounts: Record<string, number>;
  sourceCounts: Record<string, number>;
}

const Analytics: React.FC<{ toggleSidebar?: () => void }> = ({ toggleSidebar }) => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/api/analytics');
        setData(res.data.data);
      } catch (error) {
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="text-center py-20">Loading analytics...</div>;
  }

  if (!data) {
    return <div className="text-center py-20">No data available</div>;
  }

  return (
    <div className="flex-1">
      <Header title="Analytics" subtitle="Lead management insights" onMenuClick={toggleSidebar} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Total Leads</p>
          <p className="text-3xl font-bold text-purple-700">{data.totalLeads}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">New This Week</p>
          <p className="text-3xl font-bold text-green-600">{data.newThisWeek}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">By Status</h3>
          {Object.entries(data.statusCounts).length === 0 ? (
            <p className="text-gray-500">No data</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(data.statusCounts).map(([status, count]) => (
                <div key={status} className="flex justify-between">
                  <span>{status}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Source Distribution */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">By Source</h3>
          {Object.entries(data.sourceCounts).length === 0 ? (
            <p className="text-gray-500">No data</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(data.sourceCounts).map(([source, count]) => (
                <div key={source} className="flex justify-between">
                  <span>{source}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;