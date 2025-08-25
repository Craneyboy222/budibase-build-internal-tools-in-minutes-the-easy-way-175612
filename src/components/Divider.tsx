import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  const className = orientation === 'horizontal' ? 'border-t border-gray-300 my-4' : 'border-l border-gray-300 mx-4 h-full';

  return <div className={className} role="separator" aria-orientation={orientation} />;
};

export default Divider;
