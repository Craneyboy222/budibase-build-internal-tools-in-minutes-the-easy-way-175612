import React from 'react';
import { Link } from 'react-router-dom';
import './Menu.css';

interface MenuItem {
  label: string;
  path: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav className="menu" aria-label="Main Menu">
      <ul className="menu__list">
        {items.map((item, index) => (
          <li key={index} className="menu__item">
            <Link to={item.path} className="menu__link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
