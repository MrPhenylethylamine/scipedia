import React from 'react';
import { Link } from 'react-router-dom';

const Baldrian: React.FC = () => {
  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      <div className="flex flex-wrap gap-2 pb-4">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/plants">Arzneipflanzen</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Echter Baldrian</span>
      </div>

      <div className="rounded-xl overflow-hidden bg-surface-light dark:bg-surface-dark shadow-sm border border-[#e5e7eb] dark:border-gray-800 mb-8">
        <div className="flex flex-col gap-6 p-6 md:p-10 lg:flex-row">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover rounded-lg aspect-video lg:w-1/2 min-h-[300px]" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAcAyPmCvexlawJopHF5PEEfkXCVq6mpMKJICaDdkt6D2GTPuWG_xtZwoHChR-EDFTm8LGuGsO4Bc2ehnh3i4Cz19ylUI2jmg608g4FUh0JXTHRSZmKYxjq3nO3QLdFiIaeT4C4wQXA2CTIPCthWKSX60YWpE1H6hvPk-TsFyPxRphWZV6ot3CbRrQOa0c7SIdvKtOQJ0h_8Npal08WBQji-HvRGoe87Ji6zHTUnUBd6XBU_iVpex6y_qz2UQ1fwGaw--x-vOkN3ak")'}}
          ></div>
          <div className="flex flex-col gap-6 justify-center lg:w-1/2">
            <div className="flex flex-col gap-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                <span className="material-symbols-outlined text-sm">bedtime</span>
                Schlaf & Nerven
              </div>
              <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight lg:text-5xl">
                Echter Baldrian
              </h1>
              <p className="text-[#617589] dark:text-gray-300 text-base md:text-lg font-normal leading-relaxed">
                Valeriana officinalis ist das am besten untersuchte pflanzliche Beruhigungsmittel (Sedativum). Es fördert die Schlafbereitschaft bei nervös bedingten Einschlafstörungen.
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
              Baldrian (Valeriana officinalis) ist eine ausdauernde krautige Pflanze aus der Familie der Geißblattgewächse (Caprifoliaceae). Der Wurzelstock verströmt beim Trocknen den charakteristischen, durchdringenden Geruch, der Katzen anzieht.
            </p>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 md:p-8 shadow-sm border border-[#e5e7eb] dark:border-gray-800">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Pharmakologie</h3>
             <p className="text-[#111418] dark:text-gray-300 text-base leading-7 mb-6">
              Die Wirkung wird durch ein Zusammenspiel von ätherischem Öl, Valepotriaten und Lignanen vermittelt. Studien deuten auf eine Interaktion mit dem GABA-Neurotransmittersystem hin (Hemmung des Abbaus oder Stimulation der Freisetzung von GABA), was zu einer Dämpfung der Reizweiterleitung im ZNS führt.
            </p>
             <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-gray-800/50 border border-[#e5e7eb] dark:border-gray-700">
                <h5 className="font-bold text-[#111418] dark:text-white mb-2">Anwendungsgebiete</h5>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Nervöse Unruhezustände</li>
                  <li>Einschlafstörungen</li>
                  <li>Reizbarkeit und Stress</li>
                </ul>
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
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Caprifoliaceae</p>
                </div>
                <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Arzneidroge</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Valerianae radix</p>
                </div>
                 <div className="col-span-2 grid grid-cols-subgrid border-b last:border-0 border-[#f0f2f4] dark:border-gray-700 py-4">
                  <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Wirkungseintritt</p>
                  <p className="text-[#111418] dark:text-white text-sm font-medium">Nach 2-4 Wochen (regelmäßige Einnahme)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Baldrian;