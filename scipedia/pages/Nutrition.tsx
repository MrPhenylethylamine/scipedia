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

const articles: Article[] = [
  {
    id: "water",
    title: "Wasser & Säure-Basen-Haushalt",
    category: "Grundlagen",
    icon: "water_drop",
    colorClass: "bg-blue-500",
    summary: "Wasser ist das wichtigste Lösungsmittel und Transportmedium des Körpers. Ein ausgeglichener Wasser- und Elektrolythaushalt ist lebensnotwendig.",
    content: `Der menschliche Organismus besteht zu 50–70 % aus Wasser. Es fungiert als Lösungsmittel, Transportmittel für Nährstoffe und Metaboliten sowie als Regulator für die Körpertemperatur. 
    
Die Wasserbilanz muss ausgeglichen sein: Der tägliche Verlust über Urin, Stuhl, Haut und Atmung (ca. 2,5 Liter) muss durch Getränke, wasserhaltige Lebensmittel und Oxidationswasser ersetzt werden.

Eng verknüpft mit dem Wasserhaushalt ist der Säure-Basen-Haushalt. Der pH-Wert des Blutes wird streng zwischen 7,35 und 7,45 reguliert. Puffersysteme wie Bicarbonat, Hämoglobin und Proteine sowie die Ausscheidungsfunktionen von Lunge (CO2) und Niere (H+, HCO3-) sorgen für diese Homöostase.`
  },
  {
    id: "energy",
    title: "Energieumsatz",
    category: "Physiologie",
    icon: "bolt",
    colorClass: "bg-yellow-500",
    summary: "Der Energiebedarf setzt sich aus Grundumsatz und Leistungsumsatz zusammen. ATP ist die universelle Energiewährung der Zellen.",
    content: `Der Energieumsatz des Menschen wird in Grundumsatz (GU) und Leistungsumsatz unterteilt. Der Grundumsatz ist die Energiemenge, die der Körper bei völliger Ruhe zur Aufrechterhaltung der Vitalfunktionen benötigt. Er hängt maßgeblich von der fettfreien Körpermasse (Muskulatur, Organe), dem Alter und dem Geschlecht ab.

Der Leistungsumsatz wird durch körperliche Aktivität bestimmt und oft als PAL-Wert (Physical Activity Level) angegeben. Die Energiebereitstellung erfolgt durch die Oxidation von Makronährstoffen. Dabei wird chemische Energie in Adenosintriphosphat (ATP) umgewandelt, die "Energiewährung" der Zelle. 1 mol Glucose liefert bei vollständiger aerober Oxidation ca. 30-32 mol ATP.`
  },
  {
    id: "proteins",
    title: "Proteine & Aminosäuren",
    category: "Makronährstoffe",
    icon: "fitness_center",
    colorClass: "bg-red-500",
    summary: "Proteine sind essenzielle Baustoffe für Zellen, Enzyme und Hormone. Die Qualität wird durch das Aminosäureprofil bestimmt.",
    content: `Proteine (Eiweiße) bestehen aus Ketten von Aminosäuren. Von den 20 proteinogenen Aminosäuren sind 9 für den Erwachsenen unentbehrlich (essenziell): Histidin, Isoleucin, Leucin, Lysin, Methionin, Phenylalanin, Threonin, Tryptophan und Valin.

Die biologische Wertigkeit eines Proteins gibt an, wie effizient Nahrungsprotein in körpereigenes Protein umgewandelt werden kann. Tierische Proteine haben oft eine höhere Wertigkeit als pflanzliche, jedoch können durch Kombination pflanzlicher Quellen (z.B. Getreide mit Hülsenfrüchten) sehr hohe Wertigkeiten erzielt werden.

Der Referenzwert für die Proteinzufuhr liegt für Erwachsene bei 0,8 g pro kg Körpergewicht täglich.`
  },
  {
    id: "lipids",
    title: "Lipide & Fettsäuren",
    category: "Makronährstoffe",
    icon: "opacity",
    colorClass: "bg-amber-500",
    summary: "Fette sind der energiedichteste Nährstoff und Träger essenzieller Fettsäuren sowie fettlöslicher Vitamine.",
    content: `Lipide (Fette) sind eine heterogene Gruppe wasserunlöslicher Substanzen. Sie dienen als Energiespeicher, Strukturkomponenten von Zellmembranen und Ausgangsstoffe für Signalmoleküle (Eicosanoide).

Man unterscheidet gesättigte, einfach ungesättigte und mehrfach ungesättigte Fettsäuren. Besonders wichtig sind die essenziellen mehrfach ungesättigten Fettsäuren Linolsäure (Omega-6) und Alpha-Linolensäure (Omega-3).

Eine hohe Zufuhr gesättigter Fettsäuren (meist tierischen Ursprungs) kann das Risiko für Dyslipoproteinämien erhöhen, während ungesättigte Fettsäuren (Pflanzenöle, Fisch) protektiv wirken. Trans-Fettsäuren sollten vermieden werden.`
  },
  {
    id: "carbs",
    title: "Kohlenhydrate",
    category: "Makronährstoffe",
    icon: "grain",
    colorClass: "bg-orange-500",
    summary: "Die wichtigste Energiequelle für Gehirn und Muskeln. Komplexe Kohlenhydrate sorgen für einen stabilen Blutzuckerspiegel.",
    content: `Kohlenhydrate werden in Mono-, Di-, Oligo- und Polysaccharide eingeteilt. Glucose ist das zentrale Molekül im Kohlenhydratstoffwechsel und die obligate Energiequelle für Gehirn und Erythrozyten.

Ernährungsphysiologisch wertvoll sind komplexe Kohlenhydrate (Stärke) und Ballaststoffe, wie sie in Vollkornprodukten, Hülsenfrüchten und Gemüse vorkommen. Sie werden langsamer verdaut, was zu einem flacheren Blutzuckeranstieg führt (niedriger glykämischer Index).

Mono- und Disaccharide (Zucker) sollten nur in Maßen konsumiert werden, da eine hohe Zufuhr mit einem erhöhten Risiko für Adipositas und Diabetes Typ 2 assoziiert ist.`
  },
  {
    id: "fiber",
    title: "Nahrungsfasern (Ballaststoffe)",
    category: "Makronährstoffe",
    icon: "grass",
    colorClass: "bg-emerald-600",
    summary: "Unverdauliche Pflanzenbestandteile, die die Verdauung fördern und präventiv gegen Zivilisationskrankheiten wirken.",
    content: `Nahrungsfasern (Ballaststoffe) sind Bestandteile pflanzlicher Nahrung, die von den körpereigenen Enzymen des menschlichen Magen-Darm-Traktes nicht abgebaut werden. Man unterscheidet lösliche (z.B. Pektin, Beta-Glucane) und unlösliche (z.B. Cellulose, Lignin) Fasern.

Sie erhöhen das Stuhlvolumen, regen die Peristaltik an und binden Gallensäuren. Lösliche Ballaststoffe werden im Dickdarm von Bakterien zu kurzkettigen Fettsäuren (Acetat, Propionat, Butyrat) fermentiert, die die Darmschleimhaut ernähren.

Eine hohe Zufuhr (>30 g/Tag) senkt das Risiko für Adipositas, Hypertonie, koronare Herzkrankheiten und Typ-2-Diabetes.`
  },
  {
    id: "vitamins",
    title: "Vitamine",
    category: "Mikronährstoffe",
    icon: "pill",
    colorClass: "bg-purple-500",
    summary: "Organische Verbindungen, die der Körper für essenzielle Stoffwechselvorgänge benötigt, aber nicht selbst herstellen kann.",
    content: `Vitamine werden in fettlösliche (A, D, E, K) und wasserlösliche (B-Komplex, C) Vitamine eingeteilt.

Fettlösliche Vitamine können im Körper (v.a. Leber, Fettgewebe) gespeichert werden. Vitamin D nimmt eine Sonderstellung ein, da es bei ausreichender UV-Exposition in der Haut gebildet werden kann (Hormoncharakter).

Wasserlösliche Vitamine (außer B12) werden kaum gespeichert und müssen regelmäßig zugeführt werden. Sie fungieren oft als Coenzyme im Energiestoffwechsel (B-Vitamine) oder als Antioxidantien (Vitamin C). Ein Mangel führt zu spezifischen Hypovitaminosen (z.B. Skorbut bei Vitamin C-Mangel).`
  },
  {
    id: "minerals",
    title: "Mineralstoffe",
    category: "Mikronährstoffe",
    icon: "diamond",
    colorClass: "bg-indigo-500",
    summary: "Anorganische Nährstoffe, unterteilt in Mengenelemente und Spurenelemente, wichtig für Struktur und Funktion.",
    content: `Mineralstoffe sind anorganische Nährstoffe. Man unterteilt sie anhand ihres Gehalts im Körper in Mengenelemente (>50 mg/kg KG) und Spurenelemente (<50 mg/kg KG).

Wichtige Mengenelemente:
- Calcium: Knochenbau, Signalübertragung
- Magnesium: Enzymcofaktor, Muskelfunktion
- Natrium/Kalium: Wasserhaushalt, Nervenerregung

Wichtige Spurenelemente:
- Eisen: Sauerstofftransport (Hämoglobin)
- Iod: Schilddrüsenhormone
- Zink: Immunsystem, Wundheilung
- Selen: Antioxidativer Schutz

Die Bioverfügbarkeit variiert stark und kann durch andere Nahrungsbestandteile (z.B. Phytate) gehemmt oder gefördert werden.`
  },
  {
    id: "secondary",
    title: "Sekundäre Pflanzenstoffe",
    category: "Bioaktive Substanzen",
    icon: "local_florist",
    colorClass: "bg-teal-500",
    summary: "Nicht-nutritive, bioaktive Substanzen wie Carotinoide und Polyphenole mit gesundheitsfördernden Wirkungen.",
    content: `Sekundäre Pflanzenstoffe werden von Pflanzen nicht für den Energiestoffwechsel, sondern als Abwehrstoffe, Farb- oder Lockstoffe gebildet. Für den Menschen sind sie nicht essenziell, haben aber vielfältige gesundheitsfördernde Wirkungen.

Wichtige Gruppen:
- Carotinoide (z.B. Beta-Carotin, Lycopin): Antioxidativ, immunmodulierend.
- Polyphenole (z.B. Flavonoide, Anthocyane): Entzündungshemmend, gefäßschützend, antioxidativ.
- Glucosinolate (in Kohlarten): Senkung des Krebsrisikos.
- Phytoöstrogene (in Soja, Leinsamen): Hormonähnliche Wirkung.

Es wird empfohlen, diese Stoffe über eine vielfältige, pflanzenbasierte Ernährung ("Regenbogen-Diät") aufzunehmen, nicht über isolierte Supplemente.`
  }
];

const Nutrition: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    // Cleanup audio on unmount or modal close
    return () => {
      stopAudio();
    };
  }, [selectedArticle]);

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

  const playArticle = async (text: string) => {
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

      // Audio Decoding
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      audioContextRef.current = audioCtx;

      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Manual decoding for PCM 24000Hz (Specific to Gemini TTS output format)
      // The API returns raw PCM, not WAV/MP3. 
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
        <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">Ernährung</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-6 mb-10">
        <div className="max-w-3xl">
          <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight mb-3">
            Ernährungswissenschaft
          </h1>
          <p className="text-[#617589] dark:text-gray-300 text-base font-normal leading-relaxed">
            Fundiertes Wissen zu Nährstoffen, physiologischen Prozessen und modernen Ernährungsformen.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full max-w-lg">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text" 
            placeholder="Artikel durchsuchen..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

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
                      onClick={() => playArticle(selectedArticle.title + ". " + selectedArticle.content)}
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
                   Quelle: Basierend auf "Einführung in die Humanernährung" (Stehle & Ellinger).
                </p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Nutrition;