
import React from 'react';
import { Link } from 'react-router-dom';

const Echinacea: React.FC = () => {
  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 pb-4">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/plants">Arzneipflanzen</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Echinacea Purpurea</span>
      </div>

      {/* Hero Section */}
      <div className="rounded-xl overflow-hidden bg-surface-light dark:bg-surface-dark shadow-sm border border-[#e5e7eb] dark:border-gray-800 mb-8">
        <div className="flex flex-col gap-6 p-6 md:p-10 lg:flex-row">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover rounded-lg aspect-video lg:w-1/2 min-h-[300px]" 
            style={{backgroundImage: 'url("https://images.unsplash.com/photo-1495908333965-f43c886968e2?auto=format&fit=crop&q=80&w=1000")'}}
          ></div>
          <div className="flex flex-col gap-6 justify-center lg:w-1/2">
            <div className="flex flex-col gap-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary dark:text-blue-400">
                <span className="material-symbols-outlined text-sm">eco</span>
                Heilpflanze
              </div>
              <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight lg:text-5xl">
                Echinacea Purpurea
              </h1>
              <p className="text-[#617589] dark:text-gray-300 text-base md:text-lg font-normal leading-relaxed">
                Bekannt als Purpur-Sonnenhut, ist diese Pflanze ein Klassiker der Phytotherapie zur Unterstützung des Immunsystems und zur Linderung von Atemwegsinfekten.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-blue-600 transition-colors shadow-sm">
                <span className="mr-2 material-symbols-outlined text-lg">download</span>
                <span className="truncate">Monographie (PDF)</span>
              </button>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f2f4] dark:bg-gray-700 text-[#111418] dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#e0e2e4] dark:hover:bg-gray-600 transition-colors">
                <span className="mr-2 material-symbols-outlined text-lg">format_quote</span>
                <span className="truncate">Zitieren</span>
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
              Echinacea purpurea ist eine ausdauernde krautige Pflanze aus der Familie der Korbblütler (Asteraceae). Sie erreicht Wuchshöhen von 60 bis 180 cm und besitzt aufrechte, wenig verzweigte Stängel. Charakteristisch sind die großen Blütenköpfe mit einem hochgewölbten, stacheligen Spreublattkegel, der an einen Igel erinnert (griechisch *echinos*), umgeben von purpurroten, leicht herabhängenden Zungenblüten. Die Blätter sind eiförmig-lanzettlich, rau behaart und am Rand grob gesägt.
            </p>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7">
              Ursprünglich in den offenen Wäldern und Prärien Nordamerikas beheimatet, wurde sie bereits von den indigenen Völkern als vielseitige Heilpflanze geschätzt. Heute wird sie weltweit, insbesondere in Europa, für pharmazeutische Zwecke kultiviert.
            </p>
          </div>

          <div className="relative group cursor-pointer overflow-hidden rounded-xl bg-black aspect-video lg:aspect-[2/1]">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-60 transition-opacity" 
              style={{backgroundImage: 'url("https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1000")'}}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="text-primary font-bold text-xs uppercase tracking-wider mb-2 block">Mikroskopische Analyse</span>
              <h4 className="text-white text-xl font-bold mb-1">Zellulärer Wirkmechanismus</h4>
              <p className="text-gray-300 text-sm max-w-xl">Illustration der Aktivierung von Makrophagen und natürlichen Killerzellen durch Echinacea-Polysaccharide.</p>
            </div>
            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-full p-2 text-white group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined">fullscreen</span>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="compounds">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined">science</span>
              </div>
              <h3 className="text-2xl font-bold text-[#111418] dark:text-white">Wirkstoffe</h3>
            </div>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die pharmakologische Wirkung von Echinacea beruht auf einem komplexen Vielstoffgemisch, das synergistisch wirkt. Zu den wichtigsten immunmodulierenden Inhaltsstoffen gehören Alkamide, Polysaccharide und Glykoproteine sowie Kaffeesäurederivate.
            </p>
            
            <div className="mb-8">
              <h4 className="text-lg font-bold text-[#111418] dark:text-white mb-3">Pharmakologische Wirkmechanismen</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="text-[#111418] dark:text-gray-300 leading-7"><strong>Stimulation der Phagozytose:</strong> Steigerung der Fressleistung von Granulozyten und Makrophagen gegenüber Erregern.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="text-[#111418] dark:text-gray-300 leading-7"><strong>Modulation von Zytokinen:</strong> Anregung der Produktion von Botenstoffen wie Interleukin-1 und TNF-alpha.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="text-[#111418] dark:text-gray-300 leading-7"><strong>Entzündungshemmung:</strong> Hemmung der Cyclooxygenase und 5-Lipoxygenase.</span>
                </li>
              </ul>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#e5e7eb] dark:border-gray-700">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#f9fafb] dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 font-semibold text-[#111418] dark:text-white">Stoffklasse</th>
                    <th className="px-6 py-3 font-semibold text-[#111418] dark:text-white">Hauptwirkstoffe</th>
                    <th className="px-6 py-3 font-semibold text-[#111418] dark:text-white">Konzentration (ca.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb] dark:divide-gray-700 bg-white dark:bg-surface-dark">
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">Phenole</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Cichoriensäure, Caftarsäure</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">1,2% - 3,1%</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">Alkamide</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Dodeca-2E,4E,8Z,10E-tetraensäure</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">0,01% - 0,6%</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">Polysaccharide</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Arabinogalactane, Xyloglucane</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Variabel</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="applications">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Traditionelle und medizinische Anwendungen</h3>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die medizinische Hauptanwendung liegt in der unterstützenden Behandlung und Prophylaxe wiederkehrender Infekte im Bereich der Atemwege und der ableitenden Harnwege.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-primary p-4 rounded-r-lg mb-6">
              <h4 className="text-base font-bold text-primary mb-1">Klinische Bewertung</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">Meta-Analysen legen nahe, dass die Einnahme bei den ersten Anzeichen einer Erkältung die Dauer und Schwere der Symptome signifikant reduzieren kann.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Hauptindikationen</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Erkältungskrankheiten (grippaler Infekt)</li>
                  <li>Unterstützung bei Influenza</li>
                  <li>Äußerlich bei schlecht heilenden Wunden</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Weitere Anwendungen</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Begleitend bei Harnwegsinfekten</li>
                  <li>Entzündliche Hauterkrankungen (topisch)</li>
                  <li>Zahnfleischentzündungen</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="dosage">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined">medication_liquid</span>
              </div>
              <h3 className="text-2xl font-bold text-[#111418] dark:text-white">Dosierung und Zubereitung</h3>
            </div>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die Dosierung hängt stark von der verwendeten Zubereitungsform (Presssaft, Tinktur, Trockenextrakt) ab.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2 p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/30">
                <h5 className="font-bold text-[#111418] dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">local_cafe</span> Teeaufguss
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-6">1 g getrocknetes Kraut oder Wurzel mit 150 ml kochendem Wasser übergießen, 10 Min. ziehen lassen. 3-mal täglich trinken.</p>
              </div>
              <div className="flex flex-col gap-2 p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/30">
                <h5 className="font-bold text-[#111418] dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">science</span> Tinktur (1:5)
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-6">Üblicherweise werden 2-4 ml der Tinktur in etwas Wasser, 3-mal täglich eingenommen.</p>
              </div>
              <div className="flex flex-col gap-2 p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/30">
                <h5 className="font-bold text-[#111418] dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">pill</span> Fertigpräparate
                </h5>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-6">Presssäfte oder standardisierte Extrakte (Kapseln/Tabletten) sollten gemäß der Packungsbeilage dosiert werden.</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="safety">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Mögliche Nebenwirkungen und Gegenanzeigen</h3>
            <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Echinacea-Präparate werden im Allgemeinen gut vertragen. In seltenen Fällen können Überempfindlichkeitsreaktionen auftreten.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 border border-red-100 bg-red-50 dark:bg-red-900/10 dark:border-red-900/30 rounded-lg">
                <span className="material-symbols-outlined text-red-500 mt-1">warning</span>
                <div>
                  <strong className="block text-[#111418] dark:text-white text-sm mb-1">Gegenanzeigen</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Nicht anwenden bei bekannter Allergie gegen Korbblütler (Asteraceae). Aufgrund der immunstimulierenden Wirkung ist bei progressiven Systemerkrankungen wie Tuberkulose, Leukose, Kollagenosen, Multipler Sklerose und anderen Autoimmunerkrankungen Vorsicht geboten.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border border-blue-100 bg-blue-50 dark:bg-blue-900/10 dark:border-blue-900/30 rounded-lg">
                <span className="material-symbols-outlined text-blue-500 mt-1">info</span>
                <div>
                  <strong className="block text-[#111418] dark:text-white text-sm mb-1">Schwangerschaft & Stillzeit</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Die Anwendung in Schwangerschaft und Stillzeit sollte nur nach Rücksprache mit einem Arzt erfolgen, obwohl bisher keine teratogenen Effekte bekannt sind.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800" id="sources">
            <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-4">Literatur und Quellen</h3>
            <ol className="list-decimal list-inside space-y-3 text-sm text-gray-600 dark:text-gray-400 font-normal">
              <li>Barnes, J., Anderson, L. A., Gibbons, S., & Phillipson, J. D. (2005). <em>Echinacea species: a review of the chemistry, pharmacology and clinical properties.</em> Journal of Pharmacy and Pharmacology, 57(8), 929-954.</li>
              <li>Blumenthal, M. (Ed.). (1998). <em>The Complete German Commission E Monographs: Therapeutic Guide to Herbal Medicines.</em> American Botanical Council.</li>
              <li>World Health Organization. (1999). <em>WHO Monographs on Selected Medicinal Plants, Vol. 1.</em> Geneva: World Health Organization.</li>
              <li>Schilcher, H., Kammerer, S., & Wegener, T. (2010). <em>Leitfaden Phytotherapie.</em> Urban & Fischer.</li>
            </ol>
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
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Herkunft</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Nordamerika</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Arzneidroge</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Echinaceae purpureae herba / radix</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Sicherheit</p>
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-green-500"></span>
                    <p className="text-[#111418] dark:text-white text-sm font-medium">Gut verträglich</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-[#e5e7eb] dark:border-gray-800 p-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#617589] dark:text-gray-400 mb-4 ml-1">Inhaltsverzeichnis</h4>
            <div className="flex flex-col gap-2">
              <a href="#botany" className="flex items-center gap-3 rounded-lg bg-primary/5 border border-primary/20 p-3 transition-all hover:bg-primary/10">
                <span className="material-symbols-outlined text-primary text-sm">radio_button_checked</span>
                <span className="text-primary text-sm font-bold">Botanische Beschreibung</span>
              </a>
              <a href="#compounds" className="flex items-center gap-3 rounded-lg border border-transparent p-3 transition-all hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
                <span className="material-symbols-outlined text-gray-400 text-sm">radio_button_unchecked</span>
                <span className="text-sm font-medium">Wirkstoffe</span>
              </a>
              <a href="#applications" className="flex items-center gap-3 rounded-lg border border-transparent p-3 transition-all hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
                <span className="material-symbols-outlined text-gray-400 text-sm">radio_button_unchecked</span>
                <span className="text-sm font-medium">Anwendungen</span>
              </a>
              <a href="#dosage" className="flex items-center gap-3 rounded-lg border border-transparent p-3 transition-all hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
                <span className="material-symbols-outlined text-gray-400 text-sm">radio_button_unchecked</span>
                <span className="text-sm font-medium">Dosierung & Zubereitung</span>
              </a>
              <a href="#safety" className="flex items-center gap-3 rounded-lg border border-transparent p-3 transition-all hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
                <span className="material-symbols-outlined text-gray-400 text-sm">radio_button_unchecked</span>
                <span className="text-sm font-medium">Nebenwirkungen</span>
              </a>
              <a href="#sources" className="flex items-center gap-3 rounded-lg border border-transparent p-3 transition-all hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
                <span className="material-symbols-outlined text-gray-400 text-sm">radio_button_unchecked</span>
                <span className="text-sm font-medium">Quellen</span>
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 p-6 text-white">
            <div className="relative z-10">
              <span className="mb-2 block text-xs font-bold uppercase text-blue-300">Nächstes Thema</span>
              <h4 className="mb-2 text-lg font-bold">Kanadische Gelbwurz (Hydrastis)</h4>
              <p className="mb-4 text-sm text-gray-300">Oft kombiniert mit Echinacea zur verstärkten Immununterstützung.</p>
              <button className="rounded-md bg-white/10 px-3 py-2 text-xs font-bold hover:bg-white/20 transition-colors">Artikel lesen</button>
            </div>
            <div className="absolute -right-4 -bottom-4 text-white/5">
              <span className="material-symbols-outlined text-[120px]">spa</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-[#e5e7eb] dark:border-gray-800">
        <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-6">Verwandte Themen</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="group flex flex-col gap-3 cursor-pointer">
            <div className="w-full aspect-[4/3] rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                style={{backgroundImage: 'url("https://images.unsplash.com/photo-1520633909187-84a1d48c973f?auto=format&fit=crop&q=80&w=1000")'}}
              ></div>
            </div>
            <div>
              <h5 className="text-[#111418] dark:text-white font-bold text-sm leading-tight group-hover:text-primary transition-colors">Holunder (Sambucus)</h5>
              <p className="text-[#617589] dark:text-gray-400 text-xs mt-1">Antivirale Eigenschaften</p>
            </div>
          </div>
          <div className="group flex flex-col gap-3 cursor-pointer">
            <div className="w-full aspect-[4/3] rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                style={{backgroundImage: 'url("https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1000")'}}
              ></div>
            </div>
            <div>
              <h5 className="text-[#111418] dark:text-white font-bold text-sm leading-tight group-hover:text-primary transition-colors">Astragalus-Wurzel</h5>
              <p className="text-[#617589] dark:text-gray-400 text-xs mt-1">Immuntonikum</p>
            </div>
          </div>
          <div className="group flex flex-col gap-3 cursor-pointer">
            <div className="w-full aspect-[4/3] rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                style={{backgroundImage: 'url("https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1000")'}}
              ></div>
            </div>
            <div>
              <h5 className="text-[#111418] dark:text-white font-bold text-sm leading-tight group-hover:text-primary transition-colors">Ingwer (Zingiber)</h5>
              <p className="text-[#617589] dark:text-gray-400 text-xs mt-1">Entzündungshemmend</p>
            </div>
          </div>
          <div className="group flex flex-col gap-3 cursor-pointer">
            <div className="w-full aspect-[4/3] rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                style={{backgroundImage: 'url("https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=1000")'}}
              ></div>
            </div>
            <div>
              <h5 className="text-[#111418] dark:text-white font-bold text-sm leading-tight group-hover:text-primary transition-colors">Vitamin C</h5>
              <p className="text-[#617589] dark:text-gray-400 text-xs mt-1">Essenzieller Nährstoff</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Echinacea;
