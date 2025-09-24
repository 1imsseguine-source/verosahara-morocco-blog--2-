import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2c3e50] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm">&copy; {currentYear} Verosahara Morocco – Tous droits réservés</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/" className="hover:text-[#d56a35]">Accueil</Link>
            <Link to="/tours" className="hover:text-[#d56a35]">Tours</Link>
            <Link to="/about" className="hover:text-[#d56a35]">À Propos</Link>
            <Link to="/contact" className="hover:text-[#d56a35]">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;