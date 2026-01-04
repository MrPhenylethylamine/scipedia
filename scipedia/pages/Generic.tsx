import React from 'react';
import { Link } from 'react-router-dom';

interface GenericPageProps {
  title: string;
  subtitle: string;
  category: string;
  icon: string;
}

export const GenericPage: React.FC<GenericPageProps> = ({ title, subtitle, category, icon }) => {
  return (
    <div className="flex flex-col max-w-[1000px] mx-auto w-full flex-1">
      <div className="flex flex-wrap gap-2 pb-6">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">{title}</span>
      </div>
      
      <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-8 md:p-12 border border-[#e5e7eb] dark:border-gray-800 text-center shadow-sm">
         <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full text-primary dark:text-blue-400 mb-6">
            <span className="material-symbols-outlined text-4xl">{icon}</span>
         </div>
         <h1 className="text-3xl md:text-5xl font-black text-[#111418] dark:text-white mb-4">{title}</h1>
         <p className="text-xl text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">{subtitle}</p>
         
         <div className="p-6 bg-[#f0f2f4] dark:bg-gray-800 rounded-lg max-w-lg mx-auto">
            <p className="text-sm text-gray-600 dark:text-gray-300">
               Dieser Bereich befindet sich aktuell im Aufbau. Wir arbeiten daran, Ihnen hochwertige Inhalte zur Kategorie <strong>{category}</strong> bereitzustellen.
            </p>
         </div>
      </div>
    </div>
  );
};

export const Imprint: React.FC = () => {
   return (
      <div className="max-w-[800px] mx-auto w-full py-8">
         <h1 className="text-3xl font-bold mb-6 text-[#111418] dark:text-white">Impressum</h1>
         <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-xl border border-[#e5e7eb] dark:border-gray-800 space-y-4 text-gray-700 dark:text-gray-300">
            <h2 className="text-xl font-bold text-[#111418] dark:text-white">Angaben gemäß § 5 TMG</h2>
            <p>SciPedia Inc.<br />Musterstraße 123<br />12345 Wissenschaftsstadt</p>
            <h2 className="text-xl font-bold text-[#111418] dark:text-white mt-4">Kontakt</h2>
            <p>Telefon: +49 (0) 123 445566<br />E-Mail: kontakt@scipedia.example.com</p>
            <h2 className="text-xl font-bold text-[#111418] dark:text-white mt-4">Verantwortlich für den Inhalt</h2>
            <p>Dr. Max Mustermann<br />Chefredaktion SciPedia</p>
         </div>
      </div>
   )
}

export const Privacy: React.FC = () => {
   return (
      <div className="max-w-[800px] mx-auto w-full py-8">
         <h1 className="text-3xl font-bold mb-6 text-[#111418] dark:text-white">Datenschutzerklärung</h1>
         <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-xl border border-[#e5e7eb] dark:border-gray-800 space-y-4 text-gray-700 dark:text-gray-300">
            <h2 className="text-xl font-bold text-[#111418] dark:text-white">1. Datenschutz auf einen Blick</h2>
            <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
            <h2 className="text-xl font-bold text-[#111418] dark:text-white mt-4">2. Datenerfassung auf unserer Website</h2>
            <p>Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.</p>
         </div>
      </div>
   )
}