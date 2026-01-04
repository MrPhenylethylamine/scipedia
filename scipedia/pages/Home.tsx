
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-10">
       {/* Hero Section */}
       <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-8 md:p-16 text-center md:text-left">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10 max-w-2xl">
             <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Wissen schafft Gesundheit.</h1>
             <p className="text-lg md:text-xl text-blue-100 mb-8 font-light">
                Entdecken Sie die wissenschaftlichen Hintergründe von Arzneipflanzen, moderner Pharmakologie und Psychologie. Fundiert, verständlich und visuell aufbereitet.
             </p>
             <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link to="/plants" className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-colors shadow-lg">
                   Zur Enzyklopädie
                </Link>
                <Link to="/infographics" className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-colors border border-white/20">
                   Infografiken ansehen
                </Link>
             </div>
          </div>
       </div>

       {/* Featured Topics Grid */}
       <div>
          <h2 className="text-2xl font-bold text-[#111418] dark:text-white mb-6">Beliebte Themenbereiche</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {/* Card 1 */}
             <Link to="/plants" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="size-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                   <span className="material-symbols-outlined text-2xl">eco</span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-[#111418] dark:text-white">Arzneipflanzen</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Detaillierte Monographien zu Wirkstoffen und Anwendungen.</p>
             </Link>

             {/* Card 2 */}
             <Link to="/pharmacology" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="size-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                   <span className="material-symbols-outlined text-2xl">medication</span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-[#111418] dark:text-white">Pharmakologie</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Wirkmechanismen, Interaktionen und klinische Studien.</p>
             </Link>

             {/* Card 3 */}
             <Link to="/nutrition" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="size-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                   <span className="material-symbols-outlined text-2xl">nutrition</span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-[#111418] dark:text-white">Ernährung</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Mikronährstoffe, Diätetik und präventive Medizin.</p>
             </Link>

             {/* Card 4 */}
             <Link to="/infographics" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="size-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                   <span className="material-symbols-outlined text-2xl">bar_chart</span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-[#111418] dark:text-white">Infografiken</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Komplexe Zusammenhänge einfach visualisiert.</p>
             </Link>
          </div>
       </div>

       {/* Latest Article Teaser */}
       <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e5e7eb] dark:border-gray-800 overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-gray-200 dark:bg-gray-700 h-64 md:h-auto bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1495908333965-f43c886968e2?auto=format&fit=crop&q=80&w=1000")'}}></div>
          <div className="p-8 md:w-2/3 flex flex-col justify-center">
             <div className="text-primary font-bold text-sm uppercase mb-2">Empfehlung der Redaktion</div>
             <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-3">Echinacea: Mythos oder Wundermittel?</h3>
             <p className="text-gray-600 dark:text-gray-300 mb-6">
                Eine umfassende Analyse der aktuellen Studienlage zur Wirksamkeit von Echinacea purpurea bei grippalen Infekten. Wir beleuchten die biochemischen Prozesse und geben Evidenz-basierte Empfehlungen.
             </p>
             <Link to="/plants/echinacea" className="inline-flex items-center font-bold text-primary hover:text-blue-700 transition-colors">
                Artikel lesen <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
             </Link>
          </div>
       </div>
    </div>
  );
};

export default Home;
