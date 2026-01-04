import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  form: string;
  targetGroup: string;
  application: string;
  status: string;
  activeIngredients: string;
}

// Data extracted from the OCR text (Representative Sample)
const productsData: Product[] = [
  { id: 1, name: "Aescusan N", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Rosskastaniensamen (Trockenextrakt)" },
  { id: 2, name: "Agiolax Madaus", form: "Granulat", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Indische Flohsamen, Sennesfrüchte" },
  { id: 3, name: "Agnucaston", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Keuschlammfrüchte (Mönchspfeffer)" },
  { id: 4, name: "Antistax extra Venentabletten", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Weinrebenblätter (Trockenextrakt)" },
  { id: 5, name: "Baldriparan Zur Beruhigung", form: "überzogene Tablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Baldrianwurzel, Hopfenzapfen, Melissenblätter" },
  { id: 6, name: "Bronchicum Elixir", form: "Flüssigkeit", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Thymianfluidextrakt, Primelwurzel" },
  { id: 7, name: "Bronchipret Saft TE", form: "Sirup", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Thymianfluidextrakt, Efeublätter" },
  { id: 8, name: "Canephron N", form: "Dragees", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Liebstöckelwurzel, Rosmarinblätter, Tausendgüldenkraut" },
  { id: 9, name: "Cefakliman mono", form: "Hartkapsel", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Traubensilberkerzenwurzelstock (Cimicifuga)" },
  { id: 10, name: "Crataegus Hevert", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Weißdornblätter mit Blüten" },
  { id: 11, name: "Cystinol akut", form: "Dragees", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Bärentraubenblätter" },
  { id: 12, name: "Esberitox", form: "Tablette", targetGroup: "Mensch", application: "Kauen/Einnehmen", status: "verlängert", activeIngredients: "Färberhülsenwurzel, Sonnenhut (Purpur/Blass), Lebensbaum" },
  { id: 13, name: "Gelomyrtol forte", form: "magensaftr. Weichkapsel", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Eucalyptusöl, Süßorangenschalenöl, Myrtenöl, Citronenöl" },
  { id: 14, name: "Ginkobil ratiopharm", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Ginkgo-biloba-Blätter (Trockenextrakt)" },
  { id: 15, name: "Hametum Wund- und Heilsalbe", form: "Salbe", targetGroup: "Mensch", application: "Haut", status: "zugelassen", activeIngredients: "Hamamelisblätter/-zweige (Zaubernuss)" },
  { id: 16, name: "Hepan-Pasc", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Mariendistelfrüchte" },
  { id: 17, name: "Iberogast", form: "Flüssigkeit", targetGroup: "Mensch", application: "zum Einnehmen", status: "zugelassen", activeIngredients: "Schleifenblume, Angelikawurzel, Kamillenblüten, Kümmel, Mariendistel, Melisse, Pfefferminze, Schöllkraut, Süßholzwurzel" },
  { id: 18, name: "Jarsin 300 mg", form: "überzogene Tablette", targetGroup: "Mensch", application: "zum Einnehmen", status: "verlängert", activeIngredients: "Johanniskraut (Trockenextrakt)" },
  { id: 19, name: "Kamillosan", form: "Konzentrat", targetGroup: "Mensch", application: "Haut/Schleimhaut", status: "zugelassen", activeIngredients: "Kamillenblüten (Auszug/Öl)" },
  { id: 20, name: "Kytta Schmerzsalbe", form: "Creme", targetGroup: "Mensch", application: "Haut", status: "zugelassen", activeIngredients: "Beinwellwurzel (Fluidextrakt)" },
  { id: 21, name: "Lasea", form: "Weichkapsel", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Lavendelöl", status: "verlängert" },
  { id: 22, name: "Legalon forte", form: "Hartkapsel", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Mariendistelfrüchte (Trockenextrakt)", status: "verlängert" },
  { id: 23, name: "Lemocin", form: "Lutschtablette", targetGroup: "Mensch", application: "Mundhöhle", activeIngredients: "Tyrothricin, Cetrimoniumbromid, Lidocain", status: "zugelassen" },
  { id: 24, name: "Mönchspfeffer ratiopharm", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Mönchspfefferfrüchte", status: "verlängert" },
  { id: 25, name: "Neo-Angin", form: "Lutschtablette", targetGroup: "Mensch", application: "Mundhöhle", activeIngredients: "2,4-Dichlorbenzylalkohol, Amylmetacresol, Levomenthol", status: "zugelassen" },
  { id: 26, name: "Prospan", form: "Hustensaft", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Efeublätter (Trockenextrakt)", status: "zugelassen" },
  { id: 27, name: "Remifemin", form: "Tablette", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Cimicifugawurzelstock", status: "zugelassen" },
  { id: 28, name: "Sinupret extract", form: "überzogene Tablette", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Enzianwurzel, Schlüsselblumenblüten, Ampferkraut, Holunderblüten, Eisenkraut", status: "verlängert" },
  { id: 29, name: "Tebonin intens", form: "Filmtablette", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Ginkgo-biloba-Blätter (Spezialextrakt)", status: "verlängert" },
  { id: 30, name: "Umckaloabo", form: "Flüssigkeit", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Pelargonium-sidoides-Wurzel", status: "zugelassen" },
  { id: 31, name: "Venostasin retard", form: "Hartkapsel", targetGroup: "Mensch", application: "zum Einnehmen", activeIngredients: "Rosskastaniensamen", status: "verlängert" },
  { id: 32, name: "Voltaren Schmerzgel", form: "Gel", targetGroup: "Mensch", application: "Haut", activeIngredients: "Diclofenac", status: "zugelassen" }
];

const ProductsDatabase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = productsData.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.activeIngredients.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.application.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 pb-6">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Fertigpräparate</span>
      </div>

      <div className="flex flex-col gap-6 mb-8">
        <div className="max-w-3xl">
          <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight mb-3">
            Fertigpräparate Datenbank
          </h1>
          <p className="text-[#617589] dark:text-gray-300 text-base font-normal leading-relaxed">
            Durchsuchen Sie unsere Datenbank nach zugelassenen pflanzlichen Arzneimitteln und deren Wirkstoffen. 
            <span className="text-xs ml-2 text-gray-400 block mt-1">(Auszug aus der Roten Liste / Datenbankstand: 2013/2024)</span>
          </p>
        </div>

        <div className="relative w-full max-w-lg">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text" 
            placeholder="Suche nach Name (z.B. Sinupret) oder Wirkstoff (z.B. Thymian)..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#e5e7eb] dark:border-gray-800 bg-surface-light dark:bg-surface-dark shadow-sm">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-[#f9fafb] dark:bg-gray-800 border-b border-[#e5e7eb] dark:border-gray-700">
            <tr>
              <th className="px-6 py-4 font-bold text-[#111418] dark:text-white">Handelsname</th>
              <th className="px-6 py-4 font-bold text-[#111418] dark:text-white">Darreichungsform</th>
              <th className="px-6 py-4 font-bold text-[#111418] dark:text-white">Wirkstoffe</th>
              <th className="px-6 py-4 font-bold text-[#111418] dark:text-white">Anwendung</th>
              <th className="px-6 py-4 font-bold text-[#111418] dark:text-white">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e7eb] dark:divide-gray-700">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-[#f0f2f4] dark:hover:bg-gray-800/50 transition-colors">
                <td className="px-6 py-4 font-medium text-[#111418] dark:text-white">{product.name}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{product.form}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400 max-w-xs truncate" title={product.activeIngredients}>{product.activeIngredients}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{product.application}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    product.status === 'zugelassen' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                  }`}>
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  Keine Präparate gefunden für "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-xs text-gray-400 text-center">
        * Diese Datenbank ist ein Auszug. Für vollständige und aktuelle Informationen konsultieren Sie bitte die offizielle Fachinformation oder Ihren Apotheker.
      </div>
    </div>
  );
};

export default ProductsDatabase;