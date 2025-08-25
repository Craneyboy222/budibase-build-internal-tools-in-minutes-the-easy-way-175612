import React from 'react';
import { BellIcon, XIcon } from '@heroicons/react/outline';

interface NotificationProps {
  title: string;
  description: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, description, onClose }) => {
  return (
    <div className="bg-white shadow-md rounded-md p-4 flex items-start">
      <BellIcon className="w-6 h-6 text-blue-500" />
      <div className="ml-3 flex-1">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button onClick={onClose} aria-label="Close notification">
        <XIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Notification;
