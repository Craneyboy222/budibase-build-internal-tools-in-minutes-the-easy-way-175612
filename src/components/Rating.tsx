import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  currentRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, currentRating, onRate }) => {
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <span
            key={index}
            onMouseEnter={() => setHoveredRating(ratingValue)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => onRate(ratingValue)}
            className={`cursor-pointer ${
              ratingValue <= (hoveredRating || currentRating) ? 'text-yellow-500' : 'text-gray-300'
            }`}
            aria-label={`Rate ${ratingValue} out of ${maxRating}`}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default Rating;
