import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg space-y-6">
      <h1 className="font-display text-4xl text-center text-[#2c3e50] mb-4">Notre Histoire</h1>
      <p className="text-lg text-gray-700">
        Verosahara Morocco est né d'une passion profonde pour les paysages diversifiés, la culture riche et l'hospitalité légendaire du Maroc. Nous ne sommes pas simplement une agence de voyages ; nous sommes des conteurs, des aventuriers et vos hôtes dévoués dans ce pays magnifique.
      </p>
      
      <h2 className="font-display text-3xl text-[#d56a35] pt-4">Notre Mission</h2>
      <p className="text-lg text-gray-700">
        Notre mission est de créer des expériences de voyage authentiques et immersives qui vont au-delà des sentiers battus. Nous voulons que vous sentiez le pouls des médinas animées, que vous vous émerveilliez devant le silence du Sahara et que vous vous connectiez avec les traditions qui font du Maroc un lieu si unique. Nous organisons chaque <a href="https://verosaharamorocco.com/" className="font-semibold hover:underline">voyage au Maroc</a> avec soin, en veillant à ce que chaque détail contribue à une aventure inoubliable.
      </p>

      <h2 className="font-display text-3xl text-[#d56a35] pt-4">Pourquoi Voyager Avec Nous ?</h2>
      <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
        <li><strong>Expertise Locale :</strong> Nos guides sont des habitants passionnés qui partagent leurs connaissances approfondies.</li>
        <li><strong>Itinéraires Personnalisés :</strong> Nous adaptons nos circuits à vos rêves d'aventure, des <a href="https://verosaharamorocco.com/morocco-day-tours/" className="font-semibold hover:underline">morocco day tours</a> aux grandes explorations.</li>
        <li><strong>Voyage Responsable :</strong> Nous nous engageons à soutenir les communautés locales et à préserver la beauté naturelle du Maroc.</li>
        <li><strong>Confort et Sécurité :</strong> Voyagez en toute sérénité dans nos véhicules modernes et confortables avec des chauffeurs expérimentés.</li>
      </ul>
    </div>
  );
};

export default AboutPage;
