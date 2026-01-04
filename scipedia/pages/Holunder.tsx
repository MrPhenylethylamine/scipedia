
import React from 'react';
import { Link } from 'react-router-dom';

const Holunder: React.FC = () => {
  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      <div className="flex flex-wrap gap-2 pb-4">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/plants">Arzneipflanzen</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Schwarzer Holunder</span>
      </div>

      <div className="rounded-xl overflow-hidden bg-surface-light dark:bg-surface-dark shadow-sm border border-[#e5e7eb] dark:border-gray-800 mb-8">
        <div className="flex flex-col gap-6 p-6 md:p-10 lg:flex-row">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover rounded-lg aspect-video lg:w-1/2 min-h-[300px]" 
            style={{backgroundImage: 'url("https://images.unsplash.com/photo-1520633909187-84a1d48c973f?auto=format&fit=crop&q=80&w=1000")'}}
          ></div>
          <div className="flex flex-col gap-6 justify-center lg:w-1/2">
            <div className="flex flex-col gap-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-purple-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-purple-600 dark:text-purple-400">
                <span className="material-symbols-outlined text-sm">sick</span>
                Atemwege & Fieber
              </div>
              <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight lg:text-5xl">
                Schwarzer Holunder
              </h1>
              <p className="text-[#617589] dark:text-gray-300 text-base md:text-lg font-normal leading-relaxed">
                Sambucus nigra ist ein bewährtes Hausmittel bei fieberhaften Erkältungskrankheiten. Die Blüten wirken schweißtreibend, die Beeren stärken die Abwehrkräfte.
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
              Der Schwarze Holunder (Sambucus nigra) ist ein Strauch oder kleiner Baum aus der Familie der Moschuskrautgewächse (Adoxaceae). Er ist in Mitteleuropa weit verbreitet. Im Frühsommer trägt er weiße, stark duftende Schirmrispen (Blüten), aus denen sich im Herbst schwarze, beerenartige Steinfrüchte entwickeln.
            </p>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Wirkstoffe und Anwendung</h3>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Genutzt werden sowohl die Blüten (Sambuci flos) als auch die reifen Früchte (Sambuci fructus).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Holunderblüten</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Flavonoide (Rutin, Quercetin)</li>
                  <li>Ätherisches Öl</li>
                  <li>Schleimstoffe</li>
                  <li><strong>Wirkung:</strong> Schweißtreibend (Diaphoretikum), sekretionsfördernd bei Katarrhen.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Holunderbeeren</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Anthocyane (Farbstoffe, Antioxidantien)</li>
                  <li>Vitamine (C, B-Gruppe)</li>
                  <li><strong>Wirkung:</strong> Antioxidativ, antiviral (in vitro gegen Influenza), immunmodulierend.</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 border border-red-100 bg-red-50 dark:bg-red-900/10 dark:border-red-900/30 rounded-lg">
                <strong className="block text-[#111418] dark:text-white text-sm mb-1 flex items-center gap-2"><span className="material-symbols-outlined text-red-500 text-sm">warning</span> Wichtiger Hinweis</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Rohe Holunderbeeren enthalten das cyanogene Glykosid Sambunigrin, das Übelkeit und Erbrechen auslösen kann. Durch Erhitzen (Kochen) wird es zerstört, wodurch die Beeren (z.B. als Saft oder Mus) bekömmlich werden.
                </p>
            </div>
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
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Adoxaceae</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Arzneidroge</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Sambuci flos / fructus</p>
                </div>
                 <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Indikation</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Erkältung, Fieber</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Holunder;
