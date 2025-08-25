import React from 'react';

interface InputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string;
}

const Input: React.FC<InputProps> = ({ label, name, type = 'text', value, onChange, ariaLabel }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
        className="mt-1 px-3 py-2 border rounded w-full focus:outline-none focus:ring focus:border-blue-300"
      />
    </div>
  );
};

export default Input;
