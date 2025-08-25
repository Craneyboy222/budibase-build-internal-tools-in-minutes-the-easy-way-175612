import React from 'react';

interface StatsProps {
  stats: { label: string; value: number }[];
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="flex flex-wrap">
      {stats.map((stat, index) => (
        <div key={index} className="w-1/3 p-4">
          <div className="bg-white shadow rounded-lg p-6">
            <h5 className="text-lg font-semibold text-gray-700">{stat.label}</h5>
            <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
