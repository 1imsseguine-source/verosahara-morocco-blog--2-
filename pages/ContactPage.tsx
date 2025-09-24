import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h1 className="font-display text-4xl text-center text-[#2c3e50] mb-6">Contactez-Nous</h1>
      <p className="text-lg text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Une question ? Envie de planifier votre aventure de rêve au Maroc ? N'hésitez pas à nous contacter. Notre équipe est ravie de vous aider à organiser un voyage sur mesure.
      </p>
      
      <div className="max-w-lg mx-auto grid grid-cols-1 md:grid-cols-1 gap-8 text-center">
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h2 className="font-display text-2xl text-[#d56a35] mb-2">Par Email</h2>
          <p className="text-lg text-gray-700">Le moyen le plus simple de nous joindre pour des demandes détaillées.</p>
          <a href="mailto:info@verosaharamorocco.com" className="text-xl font-semibold text-[#3498db] hover:underline">info@verosaharamorocco.com</a>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h2 className="font-display text-2xl text-[#d56a35] mb-2">Par Téléphone / WhatsApp</h2>
          <p className="text-lg text-gray-700">Pour une réponse rapide ou pour discuter en direct de votre projet.</p>
          <a href="tel:+212123456789" className="text-xl font-semibold text-[#3498db] hover:underline">+212 123 456 789</a>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-700">Nous avons hâte de vous accueillir au Maroc !</p>
      </div>
    </div>
  );
};

export default ContactPage;
