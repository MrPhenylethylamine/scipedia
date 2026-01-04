import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    // Check for exact match or if the current path starts with the link path (for nested routes like /plants/echinacea)
    const active = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
    
    return active
      ? "text-primary font-bold" 
      : "text-[#111418] dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium";
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#f0f2f4] dark:border-gray-800 bg-surface-light dark:bg-surface-dark px-4 md:px-10 py-3 shadow-sm">
      <div className="flex items-center gap-4 md:gap-8">
        <Link to="/" className="flex items-center gap-4 text-[#111418] dark:text-white group">
          <div className="size-8 text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-3xl">local_pharmacy</span>
          </div>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
            SciPedia
          </h2>
        </Link>
        <nav className="hidden lg:flex items-center gap-9">
          <Link className={`transition-colors text-sm leading-normal ${isActive('/plants')}`} to="/plants">Kräuter</Link>
          <Link className={`transition-colors text-sm leading-normal ${isActive('/products')}`} to="/products">Präparate</Link>
          <Link className={`transition-colors text-sm leading-normal ${isActive('/pharmacology')}`} to="/pharmacology">Pharmakologie</Link>
          <Link className={`transition-colors text-sm leading-normal ${isActive('/nutrition')}`} to="/nutrition">Ernährung</Link>
          <Link className={`transition-colors text-sm leading-normal ${isActive('/infographics')}`} to="/infographics">Infografiken</Link>
        </nav>
      </div>
      
      <div className="flex flex-1 justify-end gap-4 md:gap-8">
        <label className="hidden sm:flex flex-col min-w-40 !h-10 max-w-64">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full ring-1 ring-[#dbe0e6] dark:ring-gray-700 focus-within:ring-primary overflow-hidden transition-all">
            <div className="text-[#617589] dark:text-gray-400 flex border-none bg-[#f0f2f4] dark:bg-gray-800 items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#111418] dark:text-white focus:outline-0 focus:ring-0 border-none bg-[#f0f2f4] dark:bg-gray-800 focus:border-none h-full placeholder:text-[#617589] px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal"
              placeholder="Enzyklopädie durchsuchen..."
            />
          </div>
        </label>
        
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center justify-center size-10 rounded-full bg-[#f0f2f4] dark:bg-gray-800 text-[#111418] dark:text-white hover:bg-[#e0e2e4] dark:hover:bg-gray-700 transition-colors lg:hidden"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface-light dark:bg-surface-dark border-b border-[#f0f2f4] dark:border-gray-800 p-4 shadow-lg lg:hidden flex flex-col gap-4">
          <Link onClick={() => setIsMobileMenuOpen(false)} className={`text-sm py-2 ${isActive('/plants')}`} to="/plants">Kräuter</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} className={`text-sm py-2 ${isActive('/products')}`} to="/products">Präparate</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} className={`text-sm py-2 ${isActive('/pharmacology')}`} to="/pharmacology">Pharmakologie</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} className={`text-sm py-2 ${isActive('/nutrition')}`} to="/nutrition">Ernährung</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} className={`text-sm py-2 ${isActive('/infographics')}`} to="/infographics">Infografiken</Link>
        </div>
      )}
    </header>
  );
};

export default Header;