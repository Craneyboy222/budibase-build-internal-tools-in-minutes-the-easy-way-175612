import React from 'react';
import classNames from 'classnames';
import './Badge.css';

interface BadgeProps {
  text: string;
  type?: 'success' | 'warning' | 'error' | 'info';
}

const Badge: React.FC<BadgeProps> = ({ text, type = 'info' }) => {
  const badgeClass = classNames('badge', {
    'badge--success': type === 'success',
    'badge--warning': type === 'warning',
    'badge--error': type === 'error',
    'badge--info': type === 'info',
  });

  return <span className={badgeClass}>{text}</span>;
};

export default Badge;
