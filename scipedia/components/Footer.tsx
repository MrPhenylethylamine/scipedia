import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto bg-surface-light dark:bg-surface-dark border-t border-[#f0f2f4] dark:border-gray-800 py-10 px-10 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="size-6 text-primary">
          <span className="material-symbols-outlined">local_pharmacy</span>
        </div>
        <h2 className="text-[#111418] dark:text-white text-base font-bold">SciPedia</h2>
      </div>
      <div className="flex flex-wrap justify-center gap-6 mb-6">
        <span className="text-gray-500 hover:text-primary transition-colors cursor-pointer">Über uns</span>
        <Link className="text-gray-500 hover:text-primary transition-colors" to="/datenschutz">Datenschutz</Link>
        <Link className="text-gray-500 hover:text-primary transition-colors" to="/impressum">Impressum</Link>
        <span className="text-gray-500 hover:text-primary transition-colors cursor-pointer">Kontakt</span>
      </div>
      <p className="text-[#617589] dark:text-gray-400 text-sm">
        © 2023 SciPedia Inc. Alle Rechte vorbehalten.
      </p>
    </footer>
  );
};

export default Footer;