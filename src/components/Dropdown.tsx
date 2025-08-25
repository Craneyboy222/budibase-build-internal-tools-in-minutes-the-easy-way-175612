import React, { useState } from 'react';
import './Dropdown.css';

interface DropdownProps {
  options: string[];
  onSelect: (option: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);

  const handleToggle = () => setIsOpen(!isOpen);

  const handleSelect = (option: string) => {
    setSelected(option);
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className="dropdown">
      <button className="dropdown__btn" onClick={handleToggle} aria-haspopup="listbox">
        {selected}
      </button>
      {isOpen && (
        <ul className="dropdown__menu" role="listbox">
          {options.map((option, index) => (
            <li
              key={index}
              className="dropdown__item"
              onClick={() => handleSelect(option)}
              role="option"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
