import React from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  trend?: { value: number; isPositive: boolean };
  bgGradient?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, trend, bgGradient }) => {
  return (
    <div
      className={`rounded-2xl p-5 text-white shadow-lg ${
        bgGradient || 'bg-gradient-to-br from-purple-700 to-purple-500'
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium opacity-90">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {trend && (
            <p className={`text-xs mt-2 ${trend.isPositive ? 'text-green-200' : 'text-red-200'}`}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last week
            </p>
          )}
        </div>
        <div className="p-2 bg-white/20 rounded-lg">{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;