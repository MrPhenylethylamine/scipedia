
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface PlantCard {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  origin: {
    x: number; // Percentage from left
    y: number; // Percentage from top
    region: string;
  };
}

const plants: PlantCard[] = [
  {
    id: "echinacea",
    name: "Echinacea (Sonnenhut)",
    scientificName: "Echinacea purpurea",
    description: "Der Klassiker zur Stärkung des Immunsystems und zur Vorbeugung von Erkältungskrankheiten.",
    image: "https://images.unsplash.com/photo-1495908333965-f43c886968e2?auto=format&fit=crop&q=80&w=1000",
    tags: ["Immunsystem", "Erkältung"],
    link: "/plants/echinacea",
    origin: { x: 22, y: 35, region: "Nordamerika" }
  },
  {
    id: "kamille",
    name: "Echte Kamille",
    scientificName: "Matricaria chamomilla",
    description: "Wirkt entzündungshemmend und krampflösend bei Magen-Darm-Beschwerden.",
    image: "https://images.unsplash.com/photo-1606041011872-596597976b25?auto=format&fit=crop&q=80&w=1000",
    tags: ["Verdauung", "Haut"],
    link: "/plants/kamille",
    origin: { x: 53, y: 28, region: "Süd- & Osteuropa" }
  },
  {
    id: "ingwer",
    name: "Ingwer",
    scientificName: "Zingiber officinale",
    description: "Bewährtes Mittel gegen Übelkeit und zur Förderung der Durchblutung.",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1000",
    tags: ["Magen", "Vitalität"],
    link: "/plants/ingwer",
    origin: { x: 78, y: 55, region: "Südostasien" }
  },
  {
    id: "holunder",
    name: "Schwarzer Holunder",
    scientificName: "Sambucus nigra",
    description: "Schweißtreibend und sekretlösend bei fieberhaften Infekten.",
    image: "https://images.unsplash.com/photo-1520633909187-84a1d48c973f?auto=format&fit=crop&q=80&w=1000",
    tags: ["Atemwege", "Fieber"],
    link: "/plants/holunder",
    origin: { x: 51, y: 30, region: "Mitteleuropa" }
  },
  {
    id: "baldrian",
    name: "Baldrian",
    scientificName: "Valeriana officinalis",
    description: "Traditionelles pflanzliches Beruhigungsmittel bei Unruhezuständen und Schlafstörungen.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Valeriana_officinalis_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-277.jpg/800px-Valeriana_officinalis_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-277.jpg",
    tags: ["Psyche", "Schlaf"],
    link: "/plants/baldrian",
    origin: { x: 55, y: 32, region: "Europa & Asien" }
  },
  {
    id: "ginkgo",
    name: "Ginkgo",
    scientificName: "Ginkgo biloba",
    description: "Fördert die Durchblutung und kann die kognitive Leistungsfähigkeit unterstützen.",
    image: "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?auto=format&fit=crop&q=80&w=1000",
    tags: ["Gehirn", "Durchblutung"],
    link: "/plants/ginkgo",
    origin: { x: 75, y: 35, region: "China" }
  },
  {
    id: "johanniskraut",
    name: "Johanniskraut",
    scientificName: "Hypericum perforatum",
    description: "Wird bei leichten bis mittelschweren Depressionen und nervöser Unruhe eingesetzt.",
    image: "https://images.unsplash.com/photo-1560692739-16a7c645391a?auto=format&fit=crop&q=80&w=1000",
    tags: ["Psyche", "Nerven", "Haut"],
    origin: { x: 55, y: 40, region: "Europa & Asien" }
  },
  {
    id: "mariendistel",
    name: "Mariendistel",
    scientificName: "Silybum marianum",
    description: "Unterstützt die Leberfunktion und fördert die Regeneration von Leberzellen (Silymarin).",
    image: "https://images.unsplash.com/photo-1565060169194-119047b7709b?auto=format&fit=crop&q=80&w=1000",
    tags: ["Verdauung", "Leber"],
    origin: { x: 50, y: 30, region: "Südeuropa" }
  },
  {
    id: "weissdorn",
    name: "Weißdorn",
    scientificName: "Crataegus",
    description: "Stärkt die Herz-Kreislauf-Funktion und verbessert die Durchblutung der Herzkranzgefäße.",
    image: "https://images.unsplash.com/photo-1589552697863-714073347f3b?auto=format&fit=crop&q=80&w=1000",
    tags: ["Herz", "Kreislauf"],
    origin: { x: 52, y: 20, region: "Mitteleuropa" }
  },
  {
    id: "thymian",
    name: "Thymian",
    scientificName: "Thymus vulgaris",
    description: "Bewährt bei Husten und Bronchitis durch schleimlösende und krampflösende Wirkung.",
    image: "https://images.unsplash.com/photo-1628005393047-975949c1b3f9?auto=format&fit=crop&q=80&w=1000",
    tags: ["Atemwege", "Erkältung"],
    origin: { x: 49, y: 32, region: "Mittelmeergebiet" }
  },
  {
    id: "rosskastanie",
    name: "Rosskastanie",
    scientificName: "Aesculus hippocastanum",
    description: "Hilft bei chronischer Venenschwäche, schweren Beinen und Schwellungen.",
    image: "https://images.unsplash.com/photo-1601379326462-23b207590209?auto=format&fit=crop&q=80&w=1000",
    tags: ["Kreislauf", "Venen"],
    origin: { x: 54, y: 38, region: "Balkan" }
  },
  {
    id: "moenchspfeffer",
    name: "Mönchspfeffer",
    scientificName: "Vitex agnus-castus",
    description: "Reguliert den Hormonhaushalt bei Menstruationsbeschwerden und PMS.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Vitex_agnus-castus_002.JPG/1200px-Vitex_agnus-castus_002.JPG",
    tags: ["Frauengesundheit", "Hormone"],
    origin: { x: 51, y: 36, region: "Mittelmeergebiet" }
  },
  {
    id: "arnika",
    name: "Arnika",
    scientificName: "Arnica montana",
    description: "Äußerlich angewendet bei Verletzungen, Prellungen und rheumatischen Muskel- und Gelenkbeschwerden.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Arnica_montana_in_the_Vosges_mountains.jpg/1200px-Arnica_montana_in_the_Vosges_mountains.jpg",
    tags: ["Haut", "Schmerz"],
    origin: { x: 48, y: 25, region: "Gebirge Europas" }
  },
  {
    id: "brennnessel",
    name: "Brennnessel",
    scientificName: "Urtica dioica",
    description: "Harntreibend bei Harnwegsinfekten und unterstützend bei rheumatischen Beschwerden.",
    image: "https://images.unsplash.com/photo-1596728325776-92c2534f4699?auto=format&fit=crop&q=80&w=1000",
    tags: ["Niere", "Blase", "Rheuma"],
    origin: { x: 50, y: 28, region: "Weltweit (gemäßigt)" }
  }
];

// Definition der Filter-Kategorien und welche Tags dazu gehören
const filterCategories = [
  { label: "Alle", value: "Alle", relatedTags: [], description: "Alle Pflanzen anzeigen" },
  { label: "Immunsystem", value: "Immunsystem", relatedTags: ["Immunsystem", "Erkältung", "Atemwege", "Fieber"], description: "Pflanzen zur Stärkung der Abwehrkräfte und bei Atemwegsinfekten." },
  { label: "Verdauung", value: "Verdauung", relatedTags: ["Verdauung", "Magen", "Leber"], description: "Hilfe bei Magen-Darm-Beschwerden, Völlegefühl und zur Leberunterstützung." },
  { label: "Psyche & Nerven", value: "Psyche", relatedTags: ["Psyche", "Schlaf", "Gehirn", "Nerven"], description: "Zur Beruhigung, Schlafunterstützung und Stimmungsaufhellung." },
  { label: "Herz & Kreislauf", value: "Kreislauf", relatedTags: ["Durchblutung", "Vitalität", "Herz", "Kreislauf", "Venen"], description: "Unterstützung für Herzfunktion, Venen und allgemeine Durchblutung." },
  { label: "Haut & Schmerz", value: "Haut", relatedTags: ["Haut", "Schmerz", "Rheuma"], description: "Äußerliche und innerliche Anwendung bei Hautproblemen und Schmerzen." },
  { label: "Niere & Blase", value: "Niere", relatedTags: ["Niere", "Blase"], description: "Durchspülungstherapie und Unterstützung der Harnwege." }
];

// Definition der Körperzonen für die Visualisierung
const bodyZones = [
  { id: 'psyche', filterValue: 'Psyche', label: 'Kopf & Nerven', top: '8%', left: '50%', icon: 'psychology' },
  { id: 'atemwege', filterValue: 'Immunsystem', label: 'Hals & Lunge', top: '22%', left: '50%', icon: 'pulmonology' },
  { id: 'herz', filterValue: 'Kreislauf', label: 'Herz & Kreislauf', top: '28%', left: '56%', icon: 'cardiology' },
  { id: 'verdauung', filterValue: 'Verdauung', label: 'Magen & Leber', top: '38%', left: '50%', icon: 'gastroenterology' },
  { id: 'niere', filterValue: 'Niere', label: 'Niere & Blase', top: '48%', left: '50%', icon: 'water_drop' },
  { id: 'haut', filterValue: 'Haut', label: 'Haut & Gelenke', top: '65%', left: '65%', icon: 'dermatology' },
];

const PlantsOverview: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [hoveredPlantId, setHoveredPlantId] = useState<string | null>(null);

  const filteredPlants = plants.filter(plant => {
    const lowerTerm = searchTerm.toLowerCase();
    
    // 1. Suche nach Text (Name, Wissenschaftlicher Name, Beschreibung oder Tags)
    const matchesSearch = 
        plant.name.toLowerCase().includes(lowerTerm) || 
        plant.scientificName.toLowerCase().includes(lowerTerm) || 
        plant.description.toLowerCase().includes(lowerTerm) ||
        plant.tags.some(tag => tag.toLowerCase().includes(lowerTerm));
    
    // 2. Filter nach Kategorie (Buttons)
    let matchesCategory = true;
    if (activeCategory !== "Alle") {
       const categoryConfig = filterCategories.find(c => c.value === activeCategory);
       if (categoryConfig) {
         // Prüfen, ob einer der Tags der Pflanze in den relevanten Tags der Kategorie enthalten ist
         matchesCategory = plant.tags.some(tag => categoryConfig.relatedTags.includes(tag));
       }
    }

    return matchesSearch && matchesCategory;
  });

  const activeCategoryData = filterCategories.find(c => c.value === activeCategory);

  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 pb-6">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Arzneipflanzen</span>
      </div>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-8 justify-between items-end mb-10">
        <div className="max-w-2xl">
          <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight mb-4">
            Arzneipflanzen Enzyklopädie
          </h1>
          <p className="text-[#617589] dark:text-gray-300 text-lg leading-relaxed">
            Eine umfassende Datenbank medizinisch relevanter Pflanzen. Wählen Sie eine Körperregion oder nutzen Sie die Suche.
          </p>
        </div>
        
        {/* Search */}
        <div className="w-full md:w-auto min-w-[300px]">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input 
              type="text" 
              placeholder="Suche nach Pflanzen oder Symptomen..." 
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Interactive Body Section */}
      <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm overflow-hidden p-6 md:p-8">
        
        {/* Left: The Body Visual */}
        <div className="lg:col-span-5 relative min-h-[500px] bg-gradient-to-b from-blue-50/50 to-white dark:from-gray-800/20 dark:to-gray-900/50 rounded-xl border border-[#e5e7eb] dark:border-gray-700/50 flex items-center justify-center">
           
           {/* Abstract Body SVG */}
           <svg viewBox="0 0 200 400" className="h-[90%] w-auto drop-shadow-xl opacity-80">
              <path 
                d="M100,30 C115,30 125,40 125,55 C125,70 115,80 100,80 C85,80 75,70 75,55 C75,40 85,30 100,30 Z M100,80 L100,90 M70,100 C70,90 130,90 130,100 L140,180 C140,190 135,200 130,180 L130,230 C130,250 120,250 120,230 L115,380 C115,390 105,390 105,380 L105,250 L95,250 L95,380 C95,390 85,390 85,380 L80,230 C80,250 70,250 70,230 L70,180 C65,200 60,190 60,180 L70,100 Z" 
                fill="currentColor" 
                className="text-gray-200 dark:text-gray-700 stroke-gray-300 dark:stroke-gray-600 stroke-2"
              />
           </svg>

           {/* Hotspots */}
           {bodyZones.map((zone) => {
             const isActive = activeCategory === zone.filterValue;
             return (
               <button
                 key={zone.id}
                 onClick={() => { setActiveCategory(zone.filterValue); setSearchTerm(""); }}
                 className={`absolute group transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 focus:outline-none`}
                 style={{ top: zone.top, left: zone.left }}
               >
                 {/* Ripple Effect */}
                 <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${isActive ? 'bg-primary' : 'bg-primary/50 group-hover:bg-primary'}`}></span>
                 
                 {/* Main Dot */}
                 <div className={`relative flex items-center justify-center size-8 rounded-full border-2 border-white dark:border-gray-800 shadow-lg transition-all duration-300 ${isActive ? 'bg-primary text-white scale-110' : 'bg-white dark:bg-gray-800 text-gray-400 group-hover:text-primary group-hover:scale-110'}`}>
                    <span className="material-symbols-outlined text-sm">{zone.icon}</span>
                 </div>

                 {/* Label Tooltip */}
                 <div className={`absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-bold shadow-md transition-all duration-300 ${isActive ? 'bg-primary text-white translate-x-2' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-2'}`}>
                   {zone.label}
                 </div>
               </button>
             );
           })}
        </div>

        {/* Right: Info Panel & Quick List */}
        <div className="lg:col-span-7 flex flex-col justify-center">
           <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Aktueller Fokus</span>
              <h2 className="text-3xl font-black text-[#111418] dark:text-white mb-2">{activeCategoryData?.label}</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">{activeCategoryData?.description}</p>
           </div>
           
           <div className="bg-[#f9fafb] dark:bg-gray-800/50 rounded-xl p-4 border border-[#e5e7eb] dark:border-gray-700/50 flex-1 overflow-y-auto max-h-[400px]">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-4">Relevante Pflanzen ({filteredPlants.length})</h3>
              
              {filteredPlants.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                   {filteredPlants.map(plant => (
                      <Link 
                        key={plant.id}
                        to={plant.link || "#"}
                        onMouseEnter={() => setHoveredPlantId(plant.id)}
                        onMouseLeave={() => setHoveredPlantId(null)}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-gray-800 border border-[#e5e7eb] dark:border-gray-700 hover:border-primary/50 hover:shadow-md transition-all group"
                      >
                         <div className="size-10 rounded-full bg-cover bg-center shrink-0" style={{backgroundImage: `url("${plant.image}")`}}></div>
                         <div className="min-w-0">
                            <div className="font-bold text-[#111418] dark:text-white text-sm truncate group-hover:text-primary transition-colors">{plant.name}</div>
                            <div className="text-xs text-gray-500 truncate">{plant.scientificName}</div>
                         </div>
                         <span className="material-symbols-outlined text-gray-300 ml-auto group-hover:translate-x-1 transition-transform">chevron_right</span>
                      </Link>
                   ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                   <span className="material-symbols-outlined text-3xl mb-2">local_florist</span>
                   <p className="text-sm">Keine Pflanzen für diese Auswahl.</p>
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Functional Filters (Alternative Selection) */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filterCategories.map((category) => (
          <button 
            key={category.value}
            onClick={() => { setActiveCategory(category.value); setSearchTerm(""); }}
            className={`px-4 py-2 rounded-full border text-sm font-bold transition-all ${
              activeCategory === category.value
                ? "bg-[#111418] text-white dark:bg-white dark:text-[#111418] border-transparent shadow-md transform scale-105"
                : "bg-transparent border-[#dbe0e6] dark:border-gray-700 text-[#617589] dark:text-gray-400 hover:border-primary hover:text-primary"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlants.map((plant) => (
          <Link 
            to={plant.link || "#"} 
            key={plant.id}
            id={plant.id}
            onMouseEnter={() => setHoveredPlantId(plant.id)}
            onMouseLeave={() => setHoveredPlantId(null)}
            className={`group flex flex-col bg-surface-light dark:bg-surface-dark rounded-xl border overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 ${hoveredPlantId === plant.id ? 'border-primary ring-1 ring-primary shadow-xl scale-[1.02] -translate-y-1' : 'border-[#e5e7eb] dark:border-gray-800'}`}
          >
            <div className="relative h-48 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{backgroundImage: `url("${plant.image}")`}}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-3 left-3 flex gap-2">
                {plant.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="px-2 py-1 rounded bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                 <div>
                  <h3 className="text-xl font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">{plant.name}</h3>
                  <p className="text-xs text-primary font-medium italic">{plant.scientificName}</p>
                 </div>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                {plant.description}
              </p>
              <div className="mt-auto pt-4 border-t border-[#f0f2f4] dark:border-gray-800 flex items-center justify-between text-sm">
                <span className="font-bold text-[#111418] dark:text-white group-hover:translate-x-1 transition-transform inline-flex items-center">
                  Zur Monographie <span className="material-symbols-outlined text-lg ml-1">arrow_forward</span>
                </span>
                <span className="text-xs text-gray-500">{plant.origin.region}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredPlants.length === 0 && (
        <div className="text-center py-20 bg-surface-light dark:bg-surface-dark rounded-xl border border-dashed border-[#dbe0e6] dark:border-gray-700">
          <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">search_off</span>
          <p className="text-gray-500 font-medium">Keine Pflanzen gefunden für die aktuelle Auswahl.</p>
          {(searchTerm || activeCategory !== "Alle") && (
            <button 
              onClick={() => {setSearchTerm(""); setActiveCategory("Alle");}}
              className="mt-4 text-primary font-bold text-sm hover:underline"
            >
              Filter zurücksetzen
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PlantsOverview;
