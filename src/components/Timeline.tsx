import React from 'react';

interface TimelineItem {
  date: string;
  title: string;
  content: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-blue-500">
        {items.map((item, index) => (
          <div key={index} className="mb-8 ml-4">
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full mt-1.5 -left-1.5 border border-white"></div>
            <time className="block text-sm font-semibold text-gray-500 mb-1">{item.date}</time>
            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            <p className="text-gray-700">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
