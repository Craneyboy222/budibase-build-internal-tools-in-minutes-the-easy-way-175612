import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';
import 'chart.js/auto';
import PropTypes from 'prop-types';

interface PieChartProps {
  data: { labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[]; };
  options?: ChartOptions;
  width?: number;
  height?: number;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, width = 400, height = 400 }) => {
  return (
    <div className="my-4">
      <Pie data={data} options={options} width={width} height={height} aria-label="Pie chart displaying data visualization" role="img" />
    </div>
  );
};

PieChart.propTypes = {
  data: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    datasets: PropTypes.arrayOf(
      PropTypes.shape({
        data: PropTypes.arrayOf(PropTypes.number).isRequired,
        backgroundColor: PropTypes.arrayOf(PropTypes.string).isRequired,
      })
    ).isRequired,
  }).isRequired,
  options: PropTypes.object,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default PieChart;
