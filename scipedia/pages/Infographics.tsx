
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface InfographicItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  views: string;
  colorClass: string;
}

const data: InfographicItem[] = [
  {
    id: 101,
    title: "Pharmakodynamik: Johanniskraut",
    description: "Molekularer Mechanismus: Hyperforin wirkt als unspezifischer Wiederaufnahmehemmer. Es blockiert die Transporter für Serotonin, Dopamin, Noradrenalin, GABA und Glutamat durch Beeinflussung des Natrium-Gradienten.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1000",
    category: "Pharmakologie",
    date: "Neu",
    views: "5.2k",
    colorClass: "bg-yellow-600/90"
  },
  {
    id: 102,
    title: "Die Solanaceae (Nachtschatten)",
    description: "Eine Familie der Extreme: Von Nahrungspflanzen (Kartoffel, Tomate) bis zu rituellen Giftpflanzen (Tollkirsche, Stechapfel, Alraune) mit potenten Tropanalkaloiden wie Atropin und Scopolamin.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Koeh-132.jpg/800px-Koeh-132.jpg",
    category: "Botanik",
    date: "Neu",
    views: "4.8k",
    colorClass: "bg-green-700/90"
  },
  {
    id: 103,
    title: "Shiva & Cannabis",
    description: "Ethnopharmakologie im Hinduismus: Der rituelle Gebrauch von Ganja und Bhang durch Sadhus. Cannabis wird als Sakrament genutzt, um meditative Zustände zu vertiefen und weltliche Bindungen zu lösen.",
    image: "https://images.unsplash.com/photo-1596700813936-235d9471d87e?auto=format&fit=crop&q=80&w=1000",
    category: "Kulturgeschichte",
    date: "Neu",
    views: "3.9k",
    colorClass: "bg-orange-600/90"
  },
  {
    id: 104,
    title: "Odin & Die Wilde Jagd",
    description: "Germanische Mythologie: Odin als Anführer des Geisterheeres (Oskoreia). Historisch assoziiert mit ekstatischen Männerbünden (Berserker) und möglicherweise dem Gebrauch von Bilsenkraut.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Asgardsreien_by_Peter_Nicolai_Arbo.jpg/1280px-Asgardsreien_by_Peter_Nicolai_Arbo.jpg",
    category: "Mythologie",
    date: "Neu",
    views: "4.1k",
    colorClass: "bg-slate-700/90"
  },
  {
    id: 105,
    title: "Runen & Zauberstäbe",
    description: "Nordische Symbolik: Der Stab als Instrument des Sehers (Völva). Runen dienten nicht nur der Schrift, sondern als magische Symbole (Galdr) zur Beeinflussung der Realität.",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=1000",
    category: "Symbolik",
    date: "Neu",
    views: "2.8k",
    colorClass: "bg-stone-600/90"
  },
  {
    id: 106,
    title: "Vihó-Schnupfpulver (Desana)",
    description: "Amazonischer Schamanismus: Zubereitung von psychoaktivem Schnupfpulver aus Virola-Rinde (Tryptamine). Nutzung durch den Payé zur Diagnose und Kommunikation mit der Geisterwelt.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Virola_surinamensis_drawing.jpg/640px-Virola_surinamensis_drawing.jpg",
    category: "Ethnopharmakologie",
    date: "Neu",
    views: "3.5k",
    colorClass: "bg-emerald-800/90"
  },
  {
    id: 14,
    title: "Familie Cannabaceae",
    description: "Botanischer Vergleich der Gattungen Cannabis (Hanf) und Humulus (Hopfen). Morphologische Merkmale und Verwandtschaft.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Koeh-027.jpg/636px-Koeh-027.jpg", 
    category: "Botanik",
    date: "12. Nov 2023",
    views: "2.1k",
    colorClass: "bg-green-800/90"
  },
  {
    id: 1,
    title: "Makrophagen Aktivierung",
    description: "Visualisierung der Phagozytose und der zellulären Immunantwort auf Echinacea-Polysaccharide.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1000",
    category: "Immunologie",
    date: "12. Okt 2023",
    views: "2.4k",
    colorClass: "bg-primary/90"
  },
  {
    id: 3,
    title: "Gingerole & Shogaole",
    description: "Chemie der Scharfstoffe im Ingwer und ihre entzündungshemmenden Mechanismen.",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1000",
    category: "Ernährung",
    date: "15. Sep 2023",
    views: "3.1k",
    colorClass: "bg-amber-600/90"
  }
];

const Infographics: React.FC = () => {
  const [filter, setFilter] = useState("Alle");
  const [selectedItem, setSelectedItem] = useState<InfographicItem | null>(null);

  // Filtering Logic
  const filteredData = filter === "Alle" 
    ? data 
    : data.filter(item => item.category === filter);

  return (
    <div className="layout-content-container flex flex-col max-w-[1400px] mx-auto w-full flex-1">
      <div className="flex flex-wrap gap-2 pb-6">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Infografiken</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight mb-3">
            Visuelles Wissen entdecken
          </h1>
          <p className="text-[#617589] dark:text-gray-300 text-base md:text-lg font-normal leading-relaxed">
            Durchstöbern Sie unsere kuratierte Sammlung hochwertiger Infografiken zu Themen der Pharmakologie, Botanik und modernen Medizin. Wissenschaftlich fundiert und grafisch aufbereitet.
          </p>
        </div>
        <div className="hidden md:block">
          <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-600 transition-all shadow-sm">
            <span className="material-symbols-outlined text-xl">add_photo_alternate</span>
            Neue Infografik einreichen
          </button>
        </div>
      </div>

      <div className="sticky top-16 md:top-20 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm py-4 mb-8 border-y border-[#e5e7eb] dark:border-gray-800">
        <div className="flex flex-col lg:flex-row gap-4 justify-between lg:items-center">
          <div className="relative w-full lg:w-96">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">filter_list</span>
            <input 
              className="w-full bg-surface-light dark:bg-surface-dark border border-[#dbe0e6] dark:border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-primary text-[#111418] dark:text-white placeholder:text-[#617589] dark:placeholder:text-gray-500" 
              placeholder="Nach Stichwort oder Thema filtern..." 
              type="text" 
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {['Alle', 'Arzneipflanzen', 'Pharmakologie', 'Ethnopharmakologie', 'Botanik', 'Mythologie', 'Symbolik', 'Kulturgeschichte'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full border transition-colors text-sm font-medium ${
                    filter === cat 
                      ? "bg-[#111418] text-white dark:bg-white dark:text-[#111418] border-transparent font-bold" 
                      : "bg-surface-light dark:bg-surface-dark border-[#dbe0e6] dark:border-gray-700 text-[#617589] dark:text-gray-300 hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="hidden lg:block w-px h-8 bg-gray-300 dark:bg-gray-700 mx-2"></div>
            <select className="bg-transparent border-none text-sm font-bold text-[#111418] dark:text-white focus:ring-0 cursor-pointer pr-8">
              <option>Beliebtheit</option>
              <option>Neueste</option>
              <option>Älteste</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {filteredData.map(item => (
          <div key={item.id} className="group h-[380px] perspective-1000 cursor-pointer">
            <div className="relative h-full w-full transition-all duration-700 preserve-3d group-hover:rotate-y-180 shadow-sm hover:shadow-xl rounded-xl">
              
              {/* FRONT SIDE */}
              <div className="absolute inset-0 backface-hidden rounded-xl bg-surface-light dark:bg-surface-dark border border-[#e5e7eb] dark:border-gray-800 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    style={{backgroundImage: `url("${item.image}")`}}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                  <div className="absolute bottom-3 left-3">
                    <span className={`inline-block px-2 py-1 ${item.colorClass} text-white text-[10px] font-bold uppercase tracking-wider rounded`}>
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#617589] dark:text-gray-400 mb-4 line-clamp-3">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#f0f2f4] dark:border-gray-800">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-500">{item.date}</span>
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                      <span className="material-symbols-outlined text-base">visibility</span>
                      <span className="text-xs font-medium">{item.views}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BACK SIDE */}
              <div className="absolute inset-0 h-full w-full rounded-xl bg-surface-light dark:bg-surface-dark border border-[#e5e7eb] dark:border-gray-800 p-6 rotate-y-180 backface-hidden flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] dark:from-[#1a2632] dark:to-[#111922] overflow-hidden">
                <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-3xl">info</span>
                </div>
                <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#617589] dark:text-gray-300 mb-6 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-col w-full gap-3 mt-auto">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedItem(item); }}
                    className="w-full py-2 px-4 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    Details ansehen
                  </button>
                  <button className="w-full py-2 px-4 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 border border-[#dbe0e6] dark:border-gray-600 text-[#111418] dark:text-white rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">share</span>
                    Teilen
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-4">
        <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#dbe0e6] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm font-bold text-[#111418] dark:text-white shadow-sm">
          <span className="material-symbols-outlined text-xl">refresh</span>
          Mehr laden
        </button>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedItem(null)}
          ></div>
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-light dark:bg-surface-dark rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col">
             
             {/* Modal Header */}
             <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-[#f0f2f4] dark:border-gray-800 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md">
                <div className="flex items-center gap-4">
                   <span className={`inline-block px-2 py-1 ${selectedItem.colorClass} text-white text-[10px] font-bold uppercase tracking-wider rounded`}>
                      {selectedItem.category}
                   </span>
                   <h2 className="text-xl font-bold text-[#111418] dark:text-white leading-tight">{selectedItem.title}</h2>
                </div>
                <button 
                   onClick={() => setSelectedItem(null)}
                   className="size-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                   <span className="material-symbols-outlined">close</span>
                </button>
             </div>

             {/* Modal Content */}
             <div className="p-0">
                <div className="w-full h-64 md:h-96 bg-gray-100 dark:bg-gray-800 relative">
                   <div 
                      className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                      style={{backgroundImage: `url("${selectedItem.image}")`}}
                   ></div>
                </div>
                <div className="p-6 md:p-8">
                   <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Beschreibung</h3>
                   <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                      {selectedItem.description}
                   </p>
                   
                   <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                         <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">Datum</h4>
                         <p className="text-gray-600 dark:text-gray-400 text-sm">{selectedItem.date}</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                         <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">Aufrufe</h4>
                         <p className="text-gray-600 dark:text-gray-400 text-sm">{selectedItem.views}</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Infographics;
