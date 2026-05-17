import React from 'react';
import Header from '../components/layout/Header';
import StatCard from '../components/layout/StatCard';
import { HiUserGroup, HiSparkles, HiCheckCircle, HiClock } from 'react-icons/hi';

const Dashboard: React.FC<{ toggleSidebar?: () => void }> = ({ toggleSidebar }) => {
  return (
    <div>
      <Header title="Dashboard" subtitle="Welcome back! Here's your lead overview." onMenuClick={toggleSidebar} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Leads"
          value={128}
          icon={<HiUserGroup className="w-6 h-6" />}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          label="New (This Week)"
          value={24}
          icon={<HiSparkles className="w-6 h-6" />}
          bgGradient="bg-gradient-to-br from-purple-600 to-purple-400"
        />
        <StatCard
          label="Qualified"
          value={42}
          icon={<HiCheckCircle className="w-6 h-6" />}
          bgGradient="bg-gradient-to-br from-purple-800 to-purple-600"
        />
        <StatCard
          label="Avg Response (hrs)"
          value={3.5}
          icon={<HiClock className="w-6 h-6" />}
          bgGradient="bg-gradient-to-br from-purple-900 to-purple-700"
        />
      </div>
      {/* You can add recent leads table or charts later */}
    </div>
  );
};

export default Dashboard;