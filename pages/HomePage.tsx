import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const articles = [
    {
      title: "Une Semaine de Rêve : Explorez les Villes Impériales du Maroc",
      link: "/articles/7-jours-villes-imperiales",
      excerpt: "Plongez au cœur de l'histoire avec notre circuit '7 day trip imperial cities'. Une semaine inoubliable vous attend, combinant culture, histoire et la magie du désert. C'est l'expérience parfaite pour une 'one week in morocco' mémorable."
    },
    {
      title: "5 Jours d'Émerveillement : De Marrakech à Fès par le Sahara",
      link: "/articles/5-jours-marrakech-fes",
      excerpt: "Embarquez pour un voyage spectaculaire de 5 jours. Que ce soit un '5 days tour from marrakech' ou un '5 days tour from fes to marrakech', l'aventure à travers les dunes et les kasbahs est garantie. Une expérience saharienne authentique."
    },
    {
      title: "La Grande Aventure Marocaine : 13 Jours Épiques depuis Casablanca",
      link: "/articles/13-jours-casablanca-desert",
      excerpt: "Découvrez le Maroc dans toute sa splendeur avec notre '13 day tour morocco'. Ce circuit complet, partant de Casablanca, est une immersion totale. Ce '13 days tour from casablanca' est l'aventure d'une vie."
    }
  ];

  return (
    <div className="space-y-12">
      <section className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-[#d56a35]">
        <h1 className="font-display text-4xl text-center text-[#2c3e50] mb-4">Votre Aventure Marocaine Commence Ici</h1>
        <p className="text-lg text-center text-gray-600 max-w-3xl mx-auto">
          Bienvenue sur le blog de <a href="https://verosaharamorocco.com/" className="text-[#d56a35] font-bold">Verosahara Morocco</a>! Nous sommes votre guide pour découvrir les trésors cachés du Maroc. Des villes impériales animées aux étendues sereines du désert du Sahara, préparez-vous à un voyage inoubliable. Explorez nos articles pour trouver l'inspiration pour votre prochaine escapade, incluant nos populaires <a href="https://verosaharamorocco.com/morocco-day-tours/" className="text-[#d56a35] font-bold">morocco day tours</a>.
        </p>
      </section>

      <section>
        <h2 className="font-display text-3xl text-center text-[#2c3e50] mb-8">Nos Récits de Voyage</h2>
        <div className="grid md:grid-cols-1 gap-8">
          {articles.map((article, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
              <div className="p-6">
                <h3 className="font-display text-2xl text-[#2c3e50] mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <Link to={article.link} className="font-bold text-[#d56a35] hover:underline">Lire la Suite &rarr;</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
