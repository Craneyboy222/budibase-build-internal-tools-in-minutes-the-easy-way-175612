import React from 'react';

interface TextareaProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  ariaLabel?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, name, value, onChange, ariaLabel }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
        className="mt-1 px-3 py-2 border rounded w-full focus:outline-none focus:ring focus:border-blue-300"
      />
    </div>
  );
};

export default Textarea;
