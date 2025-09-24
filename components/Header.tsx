import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkClass = "text-[#d56a35]";
  const inactiveLinkClass = "hover:text-[#d56a35] transition-colors duration-300";

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-display text-[#2c3e50] tracking-wider">
            <NavLink to="/">Verosahara Morocco Blog</NavLink>
          </div>
          <nav className="hidden md:flex space-x-6 text-lg">
            <NavLink to="/" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>Accueil</NavLink>
            <NavLink to="/tours" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>Tours</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>À Propos</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>Contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;