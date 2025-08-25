import React, { useState } from 'react';
import './Tabs.css';

interface TabProps {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: TabProps[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="tabs">
      <ul className="tabs__list" role="tablist">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`tabs__tab ${activeIndex === index ? 'tabs__tab--active' : ''}`}
            role="tab"
            aria-selected={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            {tab.label}
          </li>
        ))}
      </ul>
      <div className="tabs__content" role="tabpanel">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;
