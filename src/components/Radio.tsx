import React from 'react';

interface RadioProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, options, selectedValue, onChange, ariaLabel }) => {
  return (
    <div className="mb-4">
      <span className="block text-gray-700 mb-2">{label}</span>
      {options.map((option) => (
        <div key={option.value} className="flex items-center">
          <input
            type="radio"
            id={`${name}-${option.value}`}
            name={name}
            value={option.value}
            checked={selectedValue === option.value}
            onChange={onChange}
            aria-label={ariaLabel}
            className="focus:ring-blue-300 h-4 w-4 text-blue-600 border-gray-300"
          />
          <label htmlFor={`${name}-${option.value}`} className="ml-2 text-gray-700">
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Radio;
