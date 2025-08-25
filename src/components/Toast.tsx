import React, { useEffect } from 'react';
import { CheckCircleIcon, ExclamationIcon, XIcon } from '@heroicons/react/outline';

interface ToastProps {
  type: 'success' | 'error' | 'info';
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ type, message, duration = 5000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icon = {
    success: <CheckCircleIcon className="w-5 h-5 text-green-500" />,
    error: <ExclamationIcon className="w-5 h-5 text-red-500" />,
    info: <ExclamationIcon className="w-5 h-5 text-blue-500" />
  }[type];

  return (
    <div className="flex items-center bg-white shadow-md rounded-md p-4 mb-4">
      {icon}
      <span className="ml-3 flex-1">{message}</span>
      <button onClick={onClose} aria-label="Close toast">
        <XIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Toast;
