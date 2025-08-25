import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';
import 'chart.js/auto';
import PropTypes from 'prop-types';

interface AreaChartProps {
  data: { labels: string[]; datasets: { data: number[]; label: string; borderColor: string; backgroundColor: string; }[]; };
  options?: ChartOptions;
  width?: number;
  height?: number;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, width = 400, height = 400 }) => {
  const defaultOptions: ChartOptions = {
    responsive: true,
    plugins: {
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    maintainAspectRatio: false,
    ...options,
  };

  return (
    <div className="my-4">
      <Line data={data} options={defaultOptions} width={width} height={height} aria-label="Area chart displaying data trends over time" role="img" />
    </div>
  );
};

AreaChart.propTypes = {
  data: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    datasets: PropTypes.arrayOf(
      PropTypes.shape({
        data: PropTypes.arrayOf(PropTypes.number).isRequired,
        label: PropTypes.string.isRequired,
        borderColor: PropTypes.string.isRequired,
        backgroundColor: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  options: PropTypes.object,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default AreaChart;
