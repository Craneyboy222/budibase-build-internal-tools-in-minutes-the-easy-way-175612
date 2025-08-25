import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border rounded-md mb-2">
      <button
        onClick={toggleAccordion}
        className="w-full text-left p-4 bg-gray-100 hover:bg-gray-200"
        aria-expanded={isOpen}
      >
        {title}
      </button>
      {isOpen && <div className="p-4 border-t">{content}</div>}
    </div>
  );
};

export default Accordion;
