import React from 'react';

const ToursPage: React.FC = () => {
  const tours = [
    {
      title: "Circuits Impériaux & Désert (7 Jours)",
      description: "Un voyage magique à travers les capitales historiques du Maroc, avec une incursion inoubliable dans le désert du Sahara. L'équilibre parfait entre culture et aventure.",
      link: "https://verosaharamorocco.com/7-day-trip-imperial-cities-morocco-via-sahara-desert/"
    },
    {
      title: "Traversée du Désert (5 Jours)",
      description: "L'itinéraire classique et spectaculaire reliant Marrakech et Fès. Traversez les montagnes de l'Atlas, visitez des kasbahs anciennes et passez une nuit sous les étoiles du Sahara.",
      link: "https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/"
    },
    {
      title: "Le Grand Tour du Maroc (13 Jours)",
      description: "Pour les explorateurs avides, ce circuit complet au départ de Casablanca vous fait découvrir toutes les facettes du Maroc, des côtes aux montagnes, des villes au désert.",
      link: "https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/"
    },
    {
      title: "Excursions d'une Journée",
      description: "Manque de temps ? Nos excursions d'une journée au départ des grandes villes vous offrent un aperçu concentré et passionnant de la culture et des paysages marocains.",
      link: "https://verosaharamorocco.com/morocco-day-tours/"
    }
  ];

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h1 className="font-display text-4xl text-center text-[#2c3e50] mb-6">Explorez Nos Tours</h1>
      <p className="text-lg text-center text-gray-600 mb-10">
        Chaque voyage avec Verosahara Morocco est une promesse d'authenticité et de découverte. Trouvez le circuit qui vous convient et préparez-vous à créer des souvenirs impérissables.
      </p>
      <div className="space-y-8">
        {tours.map((tour, index) => (
          <div key={index} className="border-b pb-6 last:border-b-0">
            <h2 className="font-display text-2xl text-[#d56a35] mb-2">{tour.title}</h2>
            <p className="text-gray-700 mb-4">{tour.description}</p>
            <a href={tour.link} target="_blank" rel="noopener noreferrer" className="font-bold text-[#3498db] hover:underline">Voir les Détails &rarr;</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToursPage;
