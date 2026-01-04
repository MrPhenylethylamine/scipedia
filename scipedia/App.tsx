
import React from 'react';
import { HashRouter, Routes, Route, Outlet, Link, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Echinacea from './pages/Echinacea';
import Kamille from './pages/Kamille';
import Ingwer from './pages/Ingwer';
import Holunder from './pages/Holunder';
import Baldrian from './pages/Baldrian';
import Ginkgo from './pages/Ginkgo';
import PlantsOverview from './pages/PlantsOverview';
import Infographics from './pages/Infographics';
import ProductsDatabase from './pages/ProductsDatabase';
import Nutrition from './pages/Nutrition';
import Pharmacology from './pages/Pharmacology';
import { GenericPage, Imprint, Privacy } from './pages/Generic';

const Layout: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />
      <main className="layout-container flex h-full grow flex-col py-8 px-4 md:px-10 lg:px-40">
         <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/plants" element={<PlantsOverview />} />
          <Route path="/plants/echinacea" element={<Echinacea />} />
          <Route path="/plants/kamille" element={<Kamille />} />
          <Route path="/plants/ingwer" element={<Ingwer />} />
          <Route path="/plants/holunder" element={<Holunder />} />
          <Route path="/plants/baldrian" element={<Baldrian />} />
          <Route path="/plants/ginkgo" element={<Ginkgo />} />
          <Route path="/products" element={<ProductsDatabase />} />
          <Route path="/infographics" element={<Infographics />} />
          <Route path="/pharmacology" element={<Pharmacology />} />
          <Route path="/psychology" element={<GenericPage title="Psychologie" subtitle="Das menschliche Erleben und Verhalten" category="Wissenschaft" icon="psychology" />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/journal" element={<GenericPage title="Journal" subtitle="Neueste wissenschaftliche Publikationen" category="News" icon="article" />} />
          <Route path="/impressum" element={<Imprint />} />
          <Route path="/datenschutz" element={<Privacy />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
