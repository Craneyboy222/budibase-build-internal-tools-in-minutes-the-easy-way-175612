import React from 'react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import classNames from 'classnames';
import 'tailwindcss/tailwind.css';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setLoading(false);
    img.onerror = () => setError(true);
  }, [src]);

  if (loading) return <div className={classNames('animate-pulse', className)}>Loading...</div>;

  if (error) return <div className={classNames('text-red-500', className)}>Error loading image</div>;

  return <img src={src} alt={alt} className={classNames('rounded', className)} aria-label={alt} />;
};

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Image;
