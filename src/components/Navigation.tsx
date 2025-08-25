import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-700 text-white">
      <ul className="flex space-x-4 p-4">
        <li><NavLink to="/dashboard" activeClassName="underline">Dashboard</NavLink></li>
        <li><NavLink to="/applications" activeClassName="underline">Applications</NavLink></li>
        <li><NavLink to="/users" activeClassName="underline">Users</NavLink></li>
        <li><NavLink to="/settings" activeClassName="underline">Settings</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;
