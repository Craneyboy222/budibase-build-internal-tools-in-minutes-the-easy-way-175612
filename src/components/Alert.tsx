import React from 'react';
import classNames from 'classnames';
import { XIcon } from '@heroicons/react/outline';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClass = classNames('p-4 rounded-md flex items-center', {
    'bg-green-100 text-green-700': type === 'success',
    'bg-red-100 text-red-700': type === 'error',
    'bg-yellow-100 text-yellow-700': type === 'warning',
    'bg-blue-100 text-blue-700': type === 'info',
  });

  return (
    <div className={alertClass} role="alert" aria-live="assertive">
      <span className="flex-1">{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-4">
          <XIcon className="w-5 h-5" aria-label="Close alert" />
        </button>
      )}
    </div>
  );
};

export default Alert;
