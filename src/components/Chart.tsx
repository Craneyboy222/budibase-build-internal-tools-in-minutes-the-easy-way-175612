import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return <Line data={data} options={options} className={className} aria-label="chart" />;
};

export default Chart;
