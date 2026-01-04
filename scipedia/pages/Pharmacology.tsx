
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

interface Article {
  id: string;
  title: string;
  category: string;
  icon: string;
  summary: string;
  content: string;
  colorClass: string;
}

interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: string;
}

const articles: Article[] = [
  {
    id: "pharmakodynamik",
    title: "Grundlagen der Pharmakodynamik",
    category: "Einführung",
    icon: "science",
    colorClass: "bg-blue-600",
    summary: "Die Lehre von der Wirkung der Arzneistoffe im Organismus. Schlüsselkonzepte: Wirkprofil, Potenz und Effektivität.",
    content: `Die Pharmakodynamik beschreibt, was das Medikament mit dem Körper macht. Sie umfasst die Art der Wirkung, den Wirkungsmechanismus, den Wirkort sowie die Wirkstärke (Potenz) und Wirksamkeit (Effektivität/Efficacy).

Spezifisch wirkende Substanzen interagieren meist mit definierten Zielmolekülen (Targets):
- **Rezeptoren:** Membranständig (z.B. GPCRs) oder intrazellulär (z.B. Steroidrezeptoren).
- **Ionenkanäle:** Spannungsabhängig (z.B. Na+-Kanäle) oder ligandengesteuert.
- **Enzyme:** Hemmung (z.B. ACE-Hemmer) oder Aktivierung.
- **Transporter:** Hemmung der Wiederaufnahme von Neurotransmittern (z.B. SSRI).

Unspezifisch wirkende Substanzen (z.B. Osmolaxanzien, Antazida) wirken hingegen durch physikalisch-chemische Eigenschaften ohne spezifische Target-Bindung.`
  },
  {
    id: "dosis-wirkung",
    title: "Dosis-Wirkungs-Beziehungen",
    category: "Pharmakometrie",
    icon: "monitoring",
    colorClass: "bg-indigo-600",
    summary: "Der Zusammenhang zwischen der verabreichten Dosis und der Stärke des Effekts. Agonisten vs. Antagonisten.",
    content: `Die Beziehung zwischen Dosis und Wirkung wird oft in sigmoidalen Kurven dargestellt. Wichtige Kenngrößen sind:

- **ED50 (Effektdosis 50):** Dosis, bei der 50 % des Maximaleffekts erreicht werden.
- **LD50 (Letaldosis 50):** Dosis, bei der 50 % der Versuchstiere sterben.
- **Therapeutische Breite:** Verhältnis von LD50 zu ED50. Ein Maß für die Sicherheit eines Arzneistoffs.

**Rezeptor-Interaktion:**
- **Agonisten:** Binden an den Rezeptor und lösen einen Effekt aus (haben intrinsische Aktivität).
- **Antagonisten:** Binden an den Rezeptor, lösen aber *keinen* Effekt aus und blockieren ihn für Agonisten.
  - *Kompetitiv:* Verdrängbar durch hohe Dosen des Agonisten (Kurve verschiebt sich nach rechts).
  - *Nicht-kompetitiv:* Nicht verdrängbar, senkt den Maximaleffekt.`
  },
  {
    id: "gpcr",
    title: "G-Protein-gekoppelte Rezeptoren",
    category: "Rezeptoren",
    icon: "hub",
    colorClass: "bg-purple-600",
    summary: "Die größte Familie der Membranrezeptoren. Sie steuern Zellfunktionen über sekundäre Botenstoffe wie cAMP.",
    content: `G-Protein-gekoppelte Rezeptoren (GPCRs) sind heptahelikale Transmembranproteine. Nach Bindung eines Liganden aktivieren sie ein intrazelluläres G-Protein (Heterotrimer aus α, β, γ Untereinheiten).

Signalwege hängen vom G-Protein-Typ ab:
- **Gs-Protein:** Aktiviert Adenylylcyclase → cAMP steigt → Proteinkinase A aktiviert (z.B. β1-Rezeptoren am Herz).
- **Gi-Protein:** Hemmt Adenylylcyclase → cAMP sinkt (z.B. α2-Rezeptoren, M2-Rezeptoren).
- **Gq-Protein:** Aktiviert Phospholipase C → IP3 und DAG steigen → Ca2+-Freisetzung (z.B. α1-Rezeptoren, M3-Rezeptoren).

Etwa 35% aller zugelassenen Medikamente wirken über GPCRs.`
  },
  {
    id: "acetylcholin",
    title: "Acetylcholin & Cholinerges System",
    category: "Neurotransmitter",
    icon: "memory",
    colorClass: "bg-teal-600",
    summary: "Der Haupttransmitter des Parasympathikus und der motorischen Endplatte. Unterscheidung in Muscarin- und Nicotinrezeptoren.",
    content: `Acetylcholin (ACh) vermittelt die Signalübertragung an Muskeln und im autonomen Nervensystem.

**Rezeptortypen:**
1. **Nicotinische Rezeptoren (n-Cholinozeptoren):** Ligandengesteuerte Ionenkanäle (schnell). Vorkommen: Ganglien, neuromuskuläre Endplatte.
2. **Muscarinische Rezeptoren (m-Cholinozeptoren):** GPCRs (langsamer).
   - M1 (Nerven), M3 (Glatte Muskulatur, Drüsen): Gq-gekoppelt → Ca2+ steigt.
   - M2 (Herz): Gi-gekoppelt → Herzfrequenz sinkt.

**Pharmaka:**
- *Parasympathomimetika:* Ahmen ACh nach (z.B. Pilocarpin bei Glaukom).
- *Parasympatholytika:* Blockieren ACh (z.B. Atropin, Butylscopolamin).
- *Cholinesterase-Hemmer:* Verhindern den Abbau von ACh (z.B. bei Alzheimer oder Myasthenia gravis).`
  },
  {
    id: "katecholamine",
    title: "Adrenalin & Noradrenalin",
    category: "Neurotransmitter",
    icon: "flash_on",
    colorClass: "bg-orange-600",
    summary: "Die Transmitter des Sympathikus ('Fight or Flight'). Wirkung über Alpha- und Beta-Adrenozeptoren.",
    content: `Katecholamine steuern die Stressreaktion des Körpers. Noradrenalin ist der Neurotransmitter an sympathischen Nervenendigungen, Adrenalin wird als Hormon aus dem Nebennierenmark ausgeschüttet.

**Adrenozeptoren (alle GPCRs):**
- **α1:** Gefäßverengung (Vasokonstriktion), Mydriasis. (Gq)
- **α2:** Hemmung der Transmitterfreisetzung (negatives Feedback), zentral dämpfend. (Gi)
- **β1:** Herz: Kraft und Frequenz steigen, Renin-Freisetzung Niere. (Gs)
- **β2:** Erweiterung von Bronchien und Gefäßen (Skelettmuskel), Glykogenolyse. (Gs)

**Pharmakologische Nutzung:**
- *β-Blocker:* Senken Blutdruck und Herzfrequenz.
- *β2-Mimetika:* Erweitern Bronchien (Asthma-Spray).
- *α-Sympathomimetika:* Abschwellen der Nasenschleimhaut.`
  },
  {
    id: "serotonin",
    title: "Serotonin (5-HT)",
    category: "Neurotransmitter",
    icon: "mood",
    colorClass: "bg-pink-600",
    summary: "Einfluss auf Stimmung, Schlaf und Schmerz. Vielfältige Rezeptorfamilie (5-HT1 bis 5-HT7).",
    content: `Serotonin (5-Hydroxytryptamin) kommt im ZNS, im Magen-Darm-Trakt (Enterochromaffine Zellen) und in Thrombozyten vor.

**Wichtige Rezeptoren:**
- **5-HT1A:** Angstlösend, antidepressiv. Ziel von Buspiron.
- **5-HT1B/1D:** Gefäßverengung im Gehirn. Ziel der Triptane bei Migräne.
- **5-HT2A:** Halluzinogen (LSD wirkt hier), Ziel atypischer Antipsychotika (Blockade).
- **5-HT3:** Ionenkanal! Vermittelt Übelkeit/Erbrechen. Ziel der Setrone (Antiemetika).

Wiederaufnahmehemmer (SSRI) erhöhen die Serotoninkonzentration im synaptischen Spalt und sind Mittel der ersten Wahl bei Depressionen.`
  },
  {
    id: "gaba-glutamat",
    title: "GABA & Glutamat",
    category: "Neurotransmitter",
    icon: "swap_horiz",
    colorClass: "bg-red-600",
    summary: "Das wichtigste inhibitorische (GABA) und exzitatorische (Glutamat) System im Gehirn.",
    content: `**GABA (Gamma-Aminobuttersäure):**
Der wichtigste hemmende Transmitter.
- *GABA-A-Rezeptor:* Ligandengesteuerter Chloridkanal. Einstrom von Cl- hyperpolarisiert die Zelle → Hemmung. Angriffspunkt von Benzodiazepinen, Barbituraten und Alkohol.
- *GABA-B-Rezeptor:* GPCR (Gi), Muskelrelaxation (Baclofen).

**Glutamat:**
Der wichtigste erregende Transmitter.
- *NMDA-Rezeptor:* Ca2+-permeabel, wichtig für Lernvorgänge (LTP) und Exzitotoxizität. Blockiert durch Ketamin/Memantin.
- *AMPA-Rezeptor:* Schnelle synaptische Übertragung.

Ein Ungleichgewicht dieser Systeme spielt eine Rolle bei Epilepsie, Angststörungen und Schizophrenie.`
  },
  {
    id: "eicosanoide",
    title: "Entzündungsmediatoren: Eicosanoide",
    category: "Mediatoren",
    icon: "healing",
    colorClass: "bg-green-600",
    summary: "Prostaglandine und Leukotriene steuern Schmerz, Fieber und Entzündung. Angriffspunkt von NSAR (Aspirin, Ibuprofen).",
    content: `Eicosanoide sind lokal wirksame Gewebshormone, die aus Arachidonsäure (Membranlipid) gebildet werden.

**Cyclooxygenase-Weg (COX):**
Bildet Prostaglandine und Thromboxan.
- *PGE2:* Fördert Entzündung, Schmerzsensibilisierung, Fieber, Magenschleimschutz.
- *Thromboxan A2:* Fördert Blutgerinnung (Thrombozytenaggregation).
- *Hemmung:* NSAR (Nichtsteroidale Antirheumatika) hemmen COX Enzyme. Aspirin hemmt Thromboxan irreversibel.

**Lipoxygenase-Weg (LOX):**
Bildet Leukotriene.
- Wichtig bei Asthma: Wirken stark bronchokonstriktorisch und entzündungsfördernd.
- *Leukotrien-Antagonisten:* Montelukast bei Asthma.`
  }
];

const glossaryTerms: GlossaryTerm[] = [
  { id: "g1", term: "Agonist", category: "Pharmakodynamik", definition: "Eine Substanz (z.B. ein Medikament oder Neurotransmitter), die an einen Rezeptor bindet und dort eine biologische Reaktion auslöst (hat intrinsische Aktivität)." },
  { id: "g2", term: "Antagonist", category: "Pharmakodynamik", definition: "Eine Substanz, die an einen Rezeptor bindet, aber keine Reaktion auslöst. Sie blockiert den Rezeptor für Agonisten (keine intrinsische Aktivität)." },
  { id: "g3", term: "Bioverfügbarkeit", category: "Pharmakokinetik", definition: "Der prozentuale Anteil eines verabreichten Wirkstoffs, der unverändert im systemischen Blutkreislauf zur Verfügung steht. Bei intravenöser Gabe ist sie 100%." },
  { id: "g4", term: "Clearance", category: "Pharmakokinetik", definition: "Ein Maß für die Eliminationsleistung des Organismus. Sie gibt das Plasmavolumen an, das pro Zeiteinheit von einem bestimmten Stoff vollständig befreit wird." },
  { id: "g5", term: "Compliance", category: "Therapie", definition: "Auch Adhärenz genannt. Bezeichnet die Bereitschaft und Fähigkeit des Patienten, die ärztlichen Anweisungen (z.B. Medikamenteneinnahme) genau zu befolgen." },
  { id: "g6", term: "First-Pass-Effekt", category: "Pharmakokinetik", definition: "Die Metabolisierung eines Pharmakons in der Leber nach der Resorption im Magen-Darm-Trakt, bevor es in den großen Kreislauf gelangt. Dies kann die Bioverfügbarkeit stark reduzieren." },
  { id: "g7", term: "Halbwertszeit (t½)", category: "Pharmakokinetik", definition: "Die Zeitspanne, in der die Konzentration eines Arzneistoffs im Blutplasma auf die Hälfte des ursprünglichen Wertes absinkt." },
  { id: "g8", term: "Idiosynkrasie", category: "Allgemein", definition: "Eine angeborene, genetisch bedingte Überempfindlichkeit gegenüber bestimmten Stoffen, die nicht auf einem immunologischen Mechanismus (Allergie) beruht." },
  { id: "g9", term: "Pharmakodynamik", category: "Grundlagen", definition: "Beschreibt die Wirkung des Arzneistoffs auf den Körper ('Was macht das Medikament mit dem Körper?')." },
  { id: "g10", term: "Pharmakokinetik", category: "Grundlagen", definition: "Beschreibt die Gesamtheit aller Prozesse, denen ein Arzneistoff im Körper unterliegt: Aufnahme (Absorption), Verteilung (Distribution), Umwandlung (Metabolismus) und Ausscheidung (Exkretion) – kurz ADME." },
  { id: "g11", term: "Placebo", category: "Therapie", definition: "Ein Scheinmedikament, das keinen pharmakologisch wirksamen Inhaltsstoff enthält, aber durch psychologische Effekte therapeutische Wirkungen erzielen kann." },
  { id: "g12", term: "Prodrug", category: "Pharmakokinetik", definition: "Ein pharmakologisch inaktiver oder wenig aktiver Stoff, der erst durch Metabolisierung im Körper in den eigentlichen Wirkstoff umgewandelt wird." },
  { id: "g13", term: "Rezeptor", category: "Pharmakodynamik", definition: "Ein spezifisches Protein auf der Zelloberfläche oder im Zellinneren, an das Signalmoleküle binden und zelluläre Signalkaskaden auslösen." },
  { id: "g14", term: "Synergismus", category: "Pharmakodynamik", definition: "Das Zusammenwirken von zwei oder mehr Substanzen, bei dem sich die Effekte addieren oder sogar überproportional verstärken (Potenzierung)." },
  { id: "g15", term: "Toleranz", category: "Therapie", definition: "Gewöhnungseffekt: Die Wirkung eines Arzneistoffs nimmt bei wiederholter Gabe ab, sodass die Dosis gesteigert werden muss, um den gleichen Effekt zu erzielen." },
  { id: "g16", term: "Therapeutische Breite", category: "Sicherheit", definition: "Der Abstand zwischen der therapeutischen Dosis (die heilt) und der toxischen Dosis (die schadet). Ein Maß für die Anwendungssicherheit." }
];

const Pharmacology: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'topics' | 'glossary' | 'simulation'>('topics');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  // Simulation State
  const [achConcentration, setAchConcentration] = useState(0);
  const [atropineConcentration, setAtropineConcentration] = useState(0);

  // Calculate activation based on competitive antagonism
  // Simplified logic for visual feedback
  const dissociationConstant = 20; 
  const inhibitionFactor = 2; 
  
  const activation = achConcentration > 0 
    ? (achConcentration / (achConcentration + dissociationConstant * (1 + (atropineConcentration * inhibitionFactor) / dissociationConstant))) * 100
    : 0;

  const receptorState = activation > 50 ? 'open' : (atropineConcentration > 20 && activation < 20 ? 'blocked' : 'closed');


  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTerms = glossaryTerms.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [selectedArticle, selectedTerm]);

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.stop();
      sourceNodeRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsPlaying(false);
  };

  const playText = async (text: string) => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    setIsPlaying(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-preview-tts',
        contents: {
          parts: [{ text: text }],
        },
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      
      if (!base64Audio) {
        console.error("No audio data returned");
        setIsPlaying(false);
        return;
      }

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      audioContextRef.current = audioCtx;

      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const dataInt16 = new Int16Array(bytes.buffer);
      const frameCount = dataInt16.length;
      const audioBuffer = audioCtx.createBuffer(1, frameCount, 24000);
      const channelData = audioBuffer.getChannelData(0);
      
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
      }

      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
      sourceNodeRef.current = source;

    } catch (error) {
      console.error("TTS Error:", error);
      setIsPlaying(false);
    }
  };

  return (
    <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full flex-1">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 pb-6">
        <Link className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Startseite</Link>
        <span className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Pharmakologie</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="max-w-3xl">
          <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight mb-3">
            Allgemeine Pharmakologie
          </h1>
          <p className="text-[#617589] dark:text-gray-300 text-base font-normal leading-relaxed">
            Verständliche Erklärungen zu Wirkmechanismen, Rezeptoren und der Interaktion von Arzneistoffen mit dem menschlichen Körper.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full max-w-lg">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text" 
            placeholder={activeTab === 'topics' ? "Artikel durchsuchen..." : (activeTab === 'glossary' ? "Glossar durchsuchen..." : "Simulation")}
            disabled={activeTab === 'simulation'}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm disabled:opacity-50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-6 border-b border-[#e5e7eb] dark:border-gray-800 mb-8 overflow-x-auto">
        <button 
           onClick={() => { setActiveTab('topics'); setSearchTerm(""); }}
           className={`pb-3 px-1 text-sm font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'topics' 
              ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' 
              : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
           }`}
        >
           Themen & Artikel
        </button>
        <button 
           onClick={() => { setActiveTab('simulation'); setSearchTerm(""); }}
           className={`pb-3 px-1 text-sm font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'simulation' 
              ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' 
              : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
           }`}
        >
           Labor & Simulation
        </button>
        <button 
           onClick={() => { setActiveTab('glossary'); setSearchTerm(""); }}
           className={`pb-3 px-1 text-sm font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'glossary' 
              ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' 
              : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
           }`}
        >
           Fachbegriff-Glossar
        </button>
      </div>

      {/* Content Area */}
      {activeTab === 'topics' && (
         <>
           {/* Articles Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {filteredArticles.map((article) => (
               <div 
                 key={article.id}
                 onClick={() => setSelectedArticle(article)}
                 className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full overflow-hidden"
               >
                 <div className={`h-2 ${article.colorClass}`}></div>
                 <div className="p-6 flex flex-col flex-1">
                   <div className="flex items-start justify-between mb-4">
                      <div className={`size-12 rounded-lg flex items-center justify-center text-white shadow-sm ${article.colorClass}`}>
                         <span className="material-symbols-outlined text-2xl">{article.icon}</span>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                         {article.category}
                      </span>
                   </div>
                   <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-2 group-hover:text-primary transition-colors">
                     {article.title}
                   </h3>
                   <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
                     {article.summary}
                   </p>
                   <div className="flex items-center text-primary font-bold text-sm mt-auto">
                     Artikel lesen <span className="material-symbols-outlined text-lg ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                   </div>
                 </div>
               </div>
             ))}
           </div>
           
           {filteredArticles.length === 0 && (
              <div className="text-center py-20">
                 <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">search_off</span>
                 <p className="text-gray-500 font-medium">Keine Artikel gefunden.</p>
              </div>
           )}
         </>
      )}
      
      {activeTab === 'simulation' && (
         <div className="flex flex-col gap-8">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e5e7eb] dark:border-gray-800 p-6 md:p-8">
               <h2 className="text-2xl font-bold text-[#111418] dark:text-white mb-4">Rezeptor-Simulation: Die motorische Endplatte</h2>
               <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-3xl">
                 Simulieren Sie die kompetitive Hemmung am nicotinischen Acetylcholin-Rezeptor. Erhöhen Sie die Konzentration des Neurotransmitters (Acetylcholin) und des Antagonisten (Atropine), um zu sehen, wie sie um die Bindungsstelle konkurrieren.
               </p>
      
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Controls */}
                  <div className="space-y-8 p-6 bg-[#f9fafb] dark:bg-gray-800/50 rounded-xl">
                     <div>
                        <label className="flex items-center justify-between mb-2 font-bold text-[#111418] dark:text-white">
                           <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-blue-500"></span> Acetylcholin (Agonist)</span>
                           <span>{achConcentration}%</span>
                        </label>
                        <input 
                          type="range" min="0" max="100" value={achConcentration} 
                          onChange={(e) => setAchConcentration(Number(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-500"
                        />
                        <p className="text-xs text-gray-500 mt-2">Bindet an den Rezeptor und öffnet den Ionenkanal.</p>
                     </div>
      
                     <div>
                        <label className="flex items-center justify-between mb-2 font-bold text-[#111418] dark:text-white">
                           <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-red-500"></span> Atropin (Antagonist)</span>
                           <span>{atropineConcentration}%</span>
                        </label>
                        <input 
                          type="range" min="0" max="100" value={atropineConcentration} 
                          onChange={(e) => setAtropineConcentration(Number(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-red-500"
                        />
                        <p className="text-xs text-gray-500 mt-2">Blockiert die Bindungsstelle, ohne den Kanal zu öffnen.</p>
                     </div>
      
                     <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex justify-between items-end mb-1">
                           <span className="font-bold text-[#111418] dark:text-white">Kanalöffnung</span>
                           <span className={`font-bold ${activation > 50 ? 'text-green-500' : 'text-gray-500'}`}>{Math.round(activation)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                           <div 
                              className={`h-full transition-all duration-300 ${activation > 80 ? 'bg-green-500' : 'bg-blue-500'}`} 
                              style={{ width: `${activation}%` }}
                           ></div>
                        </div>
                     </div>
                  </div>
      
                  {/* Visualization */}
                  <div className="lg:col-span-2 bg-[#1a2632] rounded-xl relative overflow-hidden h-[400px] flex items-center justify-center border border-gray-800">
                     {/* Particles Overlay */}
                     <div className="absolute inset-0 pointer-events-none">
                        {Array.from({ length: Math.floor(achConcentration / 2) }).map((_, i) => (
                           <div key={`ach-${i}`} className="absolute size-2 bg-blue-500 rounded-full opacity-80 animate-pulse" 
                                style={{ 
                                   top: `${Math.random() * 60}%`, 
                                   left: `${Math.random() * 90 + 5}%`,
                                   animationDuration: `${Math.random() * 2 + 1}s` 
                                }} 
                           />
                        ))}
                        {Array.from({ length: Math.floor(atropineConcentration / 2) }).map((_, i) => (
                           <div key={`atr-${i}`} className="absolute size-3 bg-red-500 text-white flex items-center justify-center font-bold text-[8px] rounded-sm opacity-80" 
                                style={{ 
                                   top: `${Math.random() * 60}%`, 
                                   left: `${Math.random() * 90 + 5}%`,
                                   transform: `rotate(${Math.random() * 360}deg)`
                                }} 
                           >T</div>
                        ))}
                     </div>
      
                     {/* Membrane */}
                     <div className="absolute bottom-0 w-full h-24 bg-gray-600/50 backdrop-blur-sm border-t-4 border-gray-500 flex justify-center items-end">
                        {/* Receptor SVG */}
                        <div className="relative mb-[-4px] transition-all duration-500">
                            <svg width="200" height="120" viewBox="0 0 200 120" className="drop-shadow-xl">
                               {/* Channel Pore Background */}
                               <path d="M 85 20 L 85 120 L 115 120 L 115 20 Z" fill="#111" opacity="0.5" />
                               
                               {/* Left Subunit */}
                               <path 
                                  d="M 20 120 L 20 40 Q 20 10 60 10 L 80 10 Q 90 10 90 30 L 90 120 Z" 
                                  fill={receptorState === 'blocked' ? '#9CA3AF' : '#3B82F6'} 
                                  className="transition-all duration-500"
                                  transform={activation > 50 ? "rotate(-15 20 120)" : "rotate(0)"}
                               />
                               
                               {/* Right Subunit */}
                               <path 
                                  d="M 180 120 L 180 40 Q 180 10 140 10 L 120 10 Q 110 10 110 30 L 110 120 Z" 
                                  fill={receptorState === 'blocked' ? '#9CA3AF' : '#3B82F6'} 
                                  className="transition-all duration-500"
                                  transform={activation > 50 ? "rotate(15 180 120)" : "rotate(0)"}
                               />
      
                               {/* Binding Sites */}
                               <circle cx="50" cy="30" r="10" fill="rgba(0,0,0,0.2)" />
                               <circle cx="150" cy="30" r="10" fill="rgba(0,0,0,0.2)" />
      
                               {/* Bound Ligands */}
                               {activation > 10 && (
                                  <>
                                     <circle cx="50" cy="30" r="8" fill="#60A5FA" className="animate-ping" />
                                     <circle cx="150" cy="30" r="8" fill="#60A5FA" className="animate-ping" />
                                  </>
                               )}
                               {receptorState === 'blocked' && (
                                  <>
                                     <rect x="42" y="22" width="16" height="16" fill="#EF4444" transform="rotate(45 50 30)" />
                                     <rect x="142" y="22" width="16" height="16" fill="#EF4444" transform="rotate(45 150 30)" />
                                  </>
                               )}
                               
                               {/* Ion Flow */}
                               {activation > 50 && (
                                  <g className="animate-bounce">
                                     <circle cx="100" cy="0" r="4" fill="#FCD34D" />
                                     <circle cx="100" cy="-20" r="4" fill="#FCD34D" />
                                     <circle cx="100" cy="-40" r="4" fill="#FCD34D" />
                                  </g>
                               )}
                            </svg>
                        </div>
                     </div>
                     
                     {/* Labels */}
                     <div className="absolute top-4 left-4 text-xs text-gray-400">
                        Synaptischer Spalt
                     </div>
                     <div className="absolute bottom-2 left-4 text-xs text-gray-300">
                        Zellmembran / Intrazellulär
                     </div>
                  </div>
               </div>
      
               <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-lg border border-blue-100 dark:border-blue-900/30 mt-6">
                  <h3 className="font-bold text-lg mb-2 text-[#111418] dark:text-white">Erklärung</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                     Dies ist eine vereinfachte Darstellung eines ligandengesteuerten Ionenkanals.
                     <br/><br/>
                     1. <strong>Acetylcholin (Blau)</strong> ist der Agonist. Er bindet an den Rezeptor und induziert eine Konformationsänderung, die den Ionenkanal öffnet (grüner Balken steigt).<br/>
                     2. <strong>Atropin (Rot)</strong> ist ein kompetitiver Antagonist. Es bindet an dieselbe Stelle (oder eine, die die Funktion blockiert), löst aber keine Öffnung aus. Es "verstopft" den Rezeptor für Acetylcholin.<br/>
                     3. Bei hoher Atropin-Konzentration wird selbst viel Acetylcholin verdrängt ("Rechtsverschiebung" der Dosis-Wirkungs-Kurve).
                  </p>
               </div>
            </div>
         </div>
      )}

      {activeTab === 'glossary' && (
         <>
           {/* Glossary Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {filteredTerms.map((term) => (
               <div 
                 key={term.id}
                 onClick={() => setSelectedTerm(term)}
                 className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-[#e5e7eb] dark:border-gray-800 hover:border-primary/50 hover:shadow-md cursor-pointer transition-all group"
               >
                 <div className="flex justify-between items-start mb-2">
                   <h3 className="font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">{term.term}</h3>
                   <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">{term.category}</span>
                 </div>
                 <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                   {term.definition}
                 </p>
               </div>
             ))}
           </div>

           {filteredTerms.length === 0 && (
              <div className="text-center py-20">
                 <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">find_in_page</span>
                 <p className="text-gray-500 font-medium">Kein Begriff gefunden.</p>
              </div>
           )}
         </>
      )}

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedArticle(null)}
          ></div>
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface-light dark:bg-surface-dark rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
             
             {/* Modal Header */}
             <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-[#f0f2f4] dark:border-gray-800 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md">
                <div className="flex items-center gap-4">
                   <div className={`size-10 rounded-lg flex items-center justify-center text-white shadow-sm ${selectedArticle.colorClass}`}>
                      <span className="material-symbols-outlined text-xl">{selectedArticle.icon}</span>
                   </div>
                   <div>
                      <h2 className="text-xl font-bold text-[#111418] dark:text-white leading-tight">{selectedArticle.title}</h2>
                      <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">{selectedArticle.category}</span>
                   </div>
                </div>
                <div className="flex items-center gap-2">
                   <button 
                      onClick={() => playText(selectedArticle.title + ". " + selectedArticle.content)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                         isPlaying 
                         ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" 
                         : "bg-primary/10 text-primary hover:bg-primary/20"
                      }`}
                   >
                      <span className="material-symbols-outlined text-lg">
                         {isPlaying ? 'stop_circle' : 'record_voice_over'}
                      </span>
                      <span className="hidden sm:inline">{isPlaying ? 'Stop' : 'Vorlesen'}</span>
                   </button>
                   <button 
                      onClick={() => setSelectedArticle(null)}
                      className="size-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                   >
                      <span className="material-symbols-outlined">close</span>
                   </button>
                </div>
             </div>

             {/* Modal Content */}
             <div className="p-6 md:p-8">
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-6 leading-relaxed border-l-4 border-primary/30 pl-4 italic">
                   {selectedArticle.summary}
                </p>
                <div className="prose dark:prose-invert max-w-none text-[#111418] dark:text-gray-300">
                   {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 leading-7 text-base whitespace-pre-line">
                         {paragraph}
                      </p>
                   ))}
                </div>
             </div>

             {/* Modal Footer */}
             <div className="p-6 border-t border-[#f0f2f4] dark:border-gray-800 bg-[#f9fafb] dark:bg-[#151f28] rounded-b-2xl">
                <p className="text-xs text-gray-500 text-center">
                   Quelle: Basierend auf "Pharmakologie & Toxikologie" (Lüllmann/Mohr/Hein).
                </p>
             </div>
          </div>
        </div>
      )}

      {/* Glossary Term Modal */}
      {selectedTerm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedTerm(null)}
          ></div>
          <div className="relative w-full max-w-md bg-surface-light dark:bg-surface-dark rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
             
             <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#1a2632] dark:to-[#111922] border-b border-[#e5e7eb] dark:border-gray-800">
                <div className="flex justify-between items-start">
                   <div>
                      <span className="inline-block px-2 py-1 mb-2 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 rounded">
                         {selectedTerm.category}
                      </span>
                      <h2 className="text-2xl font-black text-[#111418] dark:text-white leading-tight">
                         {selectedTerm.term}
                      </h2>
                   </div>
                   <button 
                      onClick={() => setSelectedTerm(null)}
                      className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors shadow-sm"
                   >
                      <span className="material-symbols-outlined text-lg">close</span>
                   </button>
                </div>
             </div>
             
             <div className="p-6 md:p-8">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                   {selectedTerm.definition}
                </p>
             </div>
             
             <div className="p-4 bg-[#f9fafb] dark:bg-[#151f28] flex justify-end gap-2">
                <button 
                   onClick={() => playText(`${selectedTerm.term}: ${selectedTerm.definition}`)}
                   className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                      isPlaying 
                      ? "text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10" 
                      : "text-gray-500 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800"
                   }`}
                >
                   <span className="material-symbols-outlined text-lg">
                      {isPlaying ? 'stop' : 'volume_up'}
                   </span>
                   {isPlaying ? 'Stop' : 'Anhören'}
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pharmacology;
