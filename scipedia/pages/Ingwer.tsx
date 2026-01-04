
import React from 'react';
import { Link } from 'react-router-dom';

const Ingwer: React.FC = () => {
  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      <div className="flex flex-wrap gap-2 pb-4">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/plants">Arzneipflanzen</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Ingwer</span>
      </div>

      <div className="rounded-xl overflow-hidden bg-surface-light dark:bg-surface-dark shadow-sm border border-[#e5e7eb] dark:border-gray-800 mb-8">
        <div className="flex flex-col gap-6 p-6 md:p-10 lg:flex-row">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover rounded-lg aspect-video lg:w-1/2 min-h-[300px]" 
            style={{backgroundImage: 'url("https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1000")'}}
          ></div>
          <div className="flex flex-col gap-6 justify-center lg:w-1/2">
            <div className="flex flex-col gap-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined text-sm">vital_signs</span>
                Vitalität & Verdauung
              </div>
              <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight lg:text-5xl">
                Ingwerwurzel
              </h1>
              <p className="text-[#617589] dark:text-gray-300 text-base md:text-lg font-normal leading-relaxed">
                Zingiber officinale ist weltweit bekannt für seine Schärfe. Medizinisch wird die Wurzel effektiv gegen Übelkeit und zur Förderung der Magen-Darm-Funktion eingesetzt.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-blue-600 transition-colors shadow-sm">
                <span className="mr-2 material-symbols-outlined text-lg">download</span>
                <span className="truncate">Monographie (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Botanische Beschreibung</h3>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Ingwer (Zingiber officinale) gehört zur Familie der Ingwergewächse (Zingiberaceae). Die ausdauernde Pflanze bildet ein dickes, fleischiges Rhizom (Wurzelstock) aus, das horizontal im Boden wächst. Aus dem Rhizom treiben jährlich bis zu 1,5 Meter hohe Blatttriebe.
            </p>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Wirkmechanismen</h3>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die antiemetische (gegen Übelkeit gerichtete) Wirkung beruht auf einer direkten Wirkung auf den Magen-Darm-Trakt sowie einer Antagonisierung von Serotonin-Rezeptoren (5-HT3). Die Scharfstoffe (Gingerole, Shogaole) regen zudem die Speichel- und Magensaftsekretion sowie die Darmperistaltik an.
            </p>
            <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="text-[#111418] dark:text-gray-300 leading-7"><strong>Reisekrankheit (Kinetose):</strong> Vorbeugung von Übelkeit und Erbrechen.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="text-[#111418] dark:text-gray-300 leading-7"><strong>Verdauungsbeschwerden:</strong> Bei Völlegefühl und Blähungen.</span>
                </li>
              </ul>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-[#e5e7eb] dark:border-gray-800 overflow-hidden">
            <div className="bg-[#f0f2f4] dark:bg-gray-800 px-6 py-4 border-b border-[#e5e7eb] dark:border-gray-700">
              <h4 className="font-bold text-[#111418] dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                Steckbrief
              </h4>
            </div>
            <div className="px-6 py-2">
              <div className="grid grid-cols-[35%_1fr] gap-x-4">
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Familie</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Zingiberaceae</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Arzneidroge</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Zingiberis rhizoma</p>
                </div>
                 <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Inhaltsstoffe</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Gingerole, Shogaole, Äth. Öl</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ingwer;
