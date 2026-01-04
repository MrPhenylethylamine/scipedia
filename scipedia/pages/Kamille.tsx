
import React from 'react';
import { Link } from 'react-router-dom';

const Kamille: React.FC = () => {
  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 pb-4">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/plants">Arzneipflanzen</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Echte Kamille</span>
      </div>

      {/* Hero Section */}
      <div className="rounded-xl overflow-hidden bg-surface-light dark:bg-surface-dark shadow-sm border border-[#e5e7eb] dark:border-gray-800 mb-8">
        <div className="flex flex-col gap-6 p-6 md:p-10 lg:flex-row">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover rounded-lg aspect-video lg:w-1/2 min-h-[300px]" 
            style={{backgroundImage: 'url("https://images.unsplash.com/photo-1606041011872-596597976b25?auto=format&fit=crop&q=80&w=1000")'}}
          ></div>
          <div className="flex flex-col gap-6 justify-center lg:w-1/2">
            <div className="flex flex-col gap-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-600 dark:text-yellow-400">
                <span className="material-symbols-outlined text-sm">spa</span>
                Magen & Darm
              </div>
              <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight lg:text-5xl">
                Echte Kamille
              </h1>
              <p className="text-[#617589] dark:text-gray-300 text-base md:text-lg font-normal leading-relaxed">
                Matricaria chamomilla ist eine der vielseitigsten Heilpflanzen, traditionell geschätzt für ihre entzündungshemmende, krampflösende und beruhigende Wirkung.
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
        {/* Main Content Column */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="botany">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Botanische Beschreibung</h3>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die Echte Kamille (Matricaria chamomilla, syn. Chamomilla recutita) gehört zur Familie der Korbblütler (Asteraceae). Sie ist eine einjährige krautige Pflanze, die Wuchshöhen von 15 bis 50 cm erreicht. Charakteristisch ist der intensive, angenehme Geruch.
            </p>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7">
              Das sicherste Erkennungsmerkmal gegenüber Verwechslungsarten wie der Hundskamille ist der hohle Blütenboden, der beim Längsschnitt durch das Blütenköpfchen sichtbar wird. Die Blüten bestehen aus einem gelben Röhrenblütenzentrum, umgeben von weißen Zungenblüten, die sich im Verlauf der Blütezeit nach unten biegen.
            </p>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="compounds">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined">science</span>
              </div>
              <h3 className="text-2xl font-bold text-[#111418] dark:text-white">Wirkstoffe</h3>
            </div>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die pharmakologische Wirkung der Kamille beruht hauptsächlich auf ihrem ätherischen Öl und den enthaltenen Flavonoiden. Das ätherische Öl ist für seine tiefblaue Farbe bekannt, die durch Chamazulen entsteht.
            </p>
            
            <div className="overflow-x-auto rounded-lg border border-[#e5e7eb] dark:border-gray-700">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#f9fafb] dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 font-semibold text-[#111418] dark:text-white">Stoffklasse</th>
                    <th className="px-6 py-3 font-semibold text-[#111418] dark:text-white">Hauptwirkstoffe</th>
                    <th className="px-6 py-3 font-semibold text-[#111418] dark:text-white">Wirkung</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb] dark:divide-gray-700 bg-white dark:bg-surface-dark">
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">Ätherische Öle</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">(-)-alpha-Bisabolol, Chamazulen</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Entzündungshemmend</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">Flavonoide</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Apigenin, Apigenin-7-glucosid</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Krampflösend</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">Schleimstoffe</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Polysaccharide</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Reizlindernd</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="applications">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Medizinische Anwendungen</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Innerliche Anwendung</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Magen-Darm-Beschwerden (Spasmen)</li>
                  <li>Blähungen (Karminativum)</li>
                  <li>Entzündungen der Magenschleimhaut</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Äußerliche Anwendung</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Haut- und Schleimhautentzündungen</li>
                  <li>Bakterielle Hauterkrankungen</li>
                  <li>Inhalationen bei Atemwegsinfekten</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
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
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Asteraceae (Korbblütler)</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Arzneidroge</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Matricariae flos</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Hauptwirkung</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Antiphlogistisch, Spasmolytisch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kamille;
