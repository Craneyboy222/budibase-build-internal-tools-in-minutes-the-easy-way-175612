import React from 'react';

interface CheckboxProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, name, checked, onChange, ariaLabel }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        type="checkbox"
        id={name}
        name={name}
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        className="focus:ring-blue-300 h-4 w-4 text-blue-600 border-gray-300 rounded"
      />
      <label htmlFor={name} className="ml-2 text-gray-700">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
