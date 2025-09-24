import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#d56a35]">
        <h3 className="font-display text-xl text-[#2c3e50] mb-4">Tours Incontournables</h3>
        <ul className="space-y-3 text-[#4a4a4a]">
          <li><a href="https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d56a35] transition-colors">13 Jours de Casablanca au Désert</a></li>
          <li><a href="https://verosaharamorocco.com/7-day-trip-imperial-cities-morocco-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d56a35] transition-colors">7 Jours Villes Impériales & Sahara</a></li>
          <li><a href="https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d56a35] transition-colors">5 Jours de Marrakech à Fès</a></li>
          <li><a href="https://verosaharamorocco.com/morocco-day-tours/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d56a35] transition-colors">Excursions d'une journée</a></li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#3498db]">
        <h3 className="font-display text-xl text-[#2c3e50] mb-4">Articles à la Une</h3>
        <ul className="space-y-3">
          <li><Link to="/articles/7-jours-villes-imperiales" className="hover:text-[#3498db] transition-colors">Une Semaine de Rêve au Maroc</Link></li>
          <li><Link to="/articles/5-jours-marrakech-fes" className="hover:text-[#3498db] transition-colors">De Marrakech à Fès: Aventure Saharienne</Link></li>
          <li><Link to="/articles/13-jours-casablanca-desert" className="hover:text-[#3498db] transition-colors">La Grande Traversée Marocaine</Link></li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-[#d56a35] to-[#e74c3c] text-white p-6 rounded-lg shadow-lg text-center">
        <h3 className="font-display text-xl mb-2">Prêt pour l'Aventure?</h3>
        <p className="mb-4">Consultez nos tours mis à jour chaque semaine et trouvez votre voyage de rêve!</p>
        <a href="https://verosaharamorocco.com/" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-[#d56a35] font-bold py-2 px-4 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105">Découvrir les Tours</a>
      </div>
    </div>
  );
};

export default Sidebar;