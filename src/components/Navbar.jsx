import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Clock, BarChart3 } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
      isActive ? 'bg-[#244D3F] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <nav className="bg-white px-8 py-4 flex items-center justify-between border-b border-gray-100 sticky top-0 z-50">
      <img src={logo} alt="KeenKeeper" className="h-8" />
      <div className="flex gap-2">
        <NavLink to="/" end className={linkClass}>
          <Home className="w-4 h-4" /> Home
        </NavLink>
        <NavLink to="/timeline" className={linkClass}>
          <Clock className="w-4 h-4" /> Timeline
        </NavLink>
        <NavLink to="/stats" className={linkClass}>
          <BarChart3 className="w-4 h-4" /> Stats
        </NavLink>
      </div>
    </nav>
  );
}