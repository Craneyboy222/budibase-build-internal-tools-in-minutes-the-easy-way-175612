import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ rating, comment }) => {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <StarIcon
      key={index}
      className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
    />
  ));

  return (
    <div className="flex flex-col">
      <div className="flex items-center mb-2">{stars}</div>
      <p className="text-sm text-gray-700">{comment}</p>
    </div>
  );
};

export default Review;
