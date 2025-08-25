import React from 'react';

interface MetricProps {
  label: string;
  value: number;
}

const Metric: React.FC<MetricProps> = ({ label, value }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6 text-center">
      <h5 className="text-lg font-semibold text-gray-700 mb-2">{label}</h5>
      <span className="text-3xl font-bold text-blue-500">{value}</span>
    </div>
  );
};

export default Metric;
