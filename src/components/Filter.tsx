import React from 'react';

interface FilterProps {
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selectedOption, onSelect }) => {
  return (
    <div className="border p-4 rounded-md">
      <select
        value={selectedOption}
        onChange={(e) => onSelect(e.target.value)}
        className="p-2 border rounded"
        aria-label="Filter options"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
