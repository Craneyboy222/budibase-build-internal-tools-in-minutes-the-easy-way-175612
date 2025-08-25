import React from 'react';
import classNames from 'classnames';

interface ProgressProps {
  value: number;
  max: number;
  label?: string;
}

const Progress: React.FC<ProgressProps> = ({ value, max, label }) => {
  const percentage = (value / max) * 100;
  const progressClass = classNames('h-2 w-full bg-gray-200 rounded-full overflow-hidden');

  return (
    <div>
      {label && <span className="block mb-1 text-sm font-medium">{label}</span>}
      <div className={progressClass} aria-valuenow={value} aria-valuemax={max} role="progressbar">
        <div
          className="h-full bg-blue-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default Progress;
