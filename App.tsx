import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Article1Page from './pages/Article1Page';
import Article2Page from './pages/Article2Page';
import Article3Page from './pages/Article3Page';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/articles/7-jours-villes-imperiales" element={<Article1Page />} />
          <Route path="/articles/5-jours-marrakech-fes" element={<Article2Page />} />
          <Route path="/articles/13-jours-casablanca-desert" element={<Article3Page />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;