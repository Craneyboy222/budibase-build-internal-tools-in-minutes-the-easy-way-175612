import React from 'react';

interface SortProps {
  options: string[];
  selectedOption: string;
  onSort: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selectedOption, onSort }) => {
  return (
    <div className="border p-4 rounded-md">
      <select
        value={selectedOption}
        onChange={(e) => onSort(e.target.value)}
        className="p-2 border rounded"
        aria-label="Sort options"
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

export default Sort;
