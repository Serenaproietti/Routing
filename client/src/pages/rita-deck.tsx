import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { id: 1, type: "cover" },
  { id: 2, type: "context" },
  { id: 3, type: "comparison" },
  { id: 4, type: "value" },
  { id: 5, type: "team" },
  { id: 6, type: "closing" },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const transition = { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] };

function CoverSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mb-6"
      >
        <div className="w-24 h-1 bg-[#ed991d] mx-auto mb-8" />
        <h1 className="text-[9rem] font-black tracking-tighter leading-none text-white">
          RITA
          <span className="text-[#ed991d]">.</span>
        </h1>
        <div className="w-24 h-1 bg-[#ed991d] mx-auto mt-8" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-2xl text-zinc-400 font-light tracking-[0.2em] uppercase mt-6"
      >
        Risk Management Integrato<span className="text-[#ed991d]">.</span> Nativamente AI<span className="text-[#ed991d]">.</span>
      </motion.p>
    </div>
  );
}

function ContextSlide() {
  return (
    <div className="flex flex-col justify-center h-full px-20 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-xs font-bold tracking-[0.3em] text-[#ed991d] uppercase mb-2">02 — Il Contesto</p>
        <h2 className="text-5xl font-black text-white">
          Dal copilota all'organizzazione intelligente
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <p className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">Il Problema Diffuso</p>
          </div>
          <p className="text-zinc-300 text-lg leading-relaxed">
            La maggior parte delle organizzazioni usa l'AI come{" "}
            <span className="text-white font-semibold">copilota</span>{" "}
            — uno strumento per fare leggermente meglio quello che già faceva.
          </p>
          <p className="text-zinc-500 text-base mt-4 leading-relaxed">
            È lo stesso errore commesso con la digitalizzazione.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="bg-zinc-900 border border-zinc-700 rounded-xl p-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-[#ed991d]" />
            <p className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">La Distinzione che Conta</p>
          </div>
          <p className="text-zinc-300 text-lg leading-relaxed">
            C'è una differenza fondamentale tra un'azienda che{" "}
            <span className="text-white font-semibold">usa</span>{" "}
            l'intelligenza artificiale e un'azienda che{" "}
            <span className="text-[#ed991d] font-bold">è</span>{" "}
            un'intelligenza.
          </p>
          <p className="text-[#ed991d] text-base mt-4 font-semibold">
            RITA nasce da questa lettura del momento storico.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-8 border-l-2 border-zinc-700 pl-6"
      >
        <p className="text-zinc-500 text-sm italic leading-relaxed">
          "Il valore non sta nella velocità di esecuzione, ma nella possibilità di ripensare l'intera logica sottostante."
        </p>
        <p className="text-zinc-600 text-xs mt-2">
          Jack Dorsey & Roelof Botha — <em>From Hierarchy to Intelligence</em>, 31 marzo 2026
        </p>
      </motion.div>
    </div>
  );
}

function ComparisonSlide() {
  return (
    <div className="flex flex-col justify-center h-full px-20 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-xs font-bold tracking-[0.3em] text-[#ed991d] uppercase mb-2">03 — Il Modello</p>
        <h2 className="text-5xl font-black text-white">Due paradigmi a confronto</h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
              <span className="text-zinc-500 text-sm font-bold">A</span>
            </div>
            <div>
              <p className="text-zinc-400 text-xs tracking-widest uppercase font-bold">Il Modello Tradizionale</p>
              <p className="text-white font-bold text-lg">L'azienda che usa l'AI</p>
            </div>
          </div>
          <ul className="space-y-4">
            {[
              "Prende processi esistenti e li rende più veloci",
              "L'AI è un layer sopra un'organizzazione invariata",
              "Nessun ripensamento della logica sottostante",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-zinc-700 mt-1">—</span>
                <span className="text-zinc-400 text-base leading-snug">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 inline-block bg-zinc-800 rounded-full px-4 py-2">
            <span className="text-zinc-500 text-xs font-bold tracking-widest uppercase">AI come strumento</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="bg-zinc-900 border border-[#ed991d]/40 rounded-xl p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ed991d]/5 rounded-bl-full" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#ed991d]/20 flex items-center justify-center">
              <span className="text-[#ed991d] text-sm font-bold">B</span>
            </div>
            <div>
              <p className="text-[#ed991d]/70 text-xs tracking-widest uppercase font-bold">Il Modello RITA</p>
              <p className="text-white font-bold text-lg">L'azienda che è un'intelligenza</p>
            </div>
          </div>
          <ul className="space-y-4">
            {[
              "Costruita fin dall'origine attorno a un'intelligenza",
              "Capabilities modulari, world model, intelligence layer",
              "L'organizzazione stessa è il prodotto",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#ed991d] mt-1">→</span>
                <span className="text-zinc-300 text-base leading-snug">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 inline-block bg-[#ed991d]/10 border border-[#ed991d]/30 rounded-full px-4 py-2">
            <span className="text-[#ed991d] text-xs font-bold tracking-widest uppercase">AI come struttura</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ValueSlide() {
  const pillars = [
    {
      n: "01",
      title: "Seniority Executive",
      body: "Il cliente dialoga con chi ha governato il rischio in gruppi complessi. Il problema viene identificato nel contesto sistemico.",
    },
    {
      n: "02",
      title: "Team AI Nativo",
      body: "Agenti specializzati progettati e gestiti da AI specialist, in grado di affrontare task un tempo non eseguibili.",
    },
    {
      n: "03",
      title: "Velocità di Esecuzione",
      body: "Tempi di risposta non comparabili con le metodologie tradizionali, mantenendo livelli di accuratezza elevati.",
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full px-20 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-3"
      >
        <p className="text-xs font-bold tracking-[0.3em] text-[#ed991d] uppercase mb-2">04 — La Proposta di Valore</p>
        <h2 className="text-5xl font-black text-white">
          Non un applicativo.{" "}
          <span className="text-zinc-500">Un servizio professionale.</span>
        </h2>
        <p className="text-zinc-400 text-lg mt-3">
          RITA vende l'esecuzione di task che il mercato oggi non è in grado di eseguire con quel livello di qualità e in quel tempo.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-5 mt-8">
        {pillars.map((p, i) => (
          <motion.div
            key={p.n}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-7 flex flex-col"
          >
            <span className="text-[#ed991d] text-3xl font-black mb-4">{p.n}</span>
            <h3 className="text-white font-bold text-xl mb-3">{p.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed flex-1">{p.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-6 border-l-2 border-[#ed991d]/40 pl-6"
      >
        <p className="text-zinc-400 text-sm italic leading-relaxed">
          "Siamo un team che utilizza l'intelligenza artificiale come struttura agentica, dando la possibilità di fare cose che prima non erano possibili, in tempi estremamente rapidi."
        </p>
      </motion.div>
    </div>
  );
}

function TeamSlide() {
  const members = [
    {
      role: "Co-Fondatore — Executive Risk",
      name: "Nicola Allocca",
      bio: "Direttore Risk, Business Integrity & Resilience in Autostrade per l'Italia. Co-Chair Integrity & Compliance Task Force in Business at OECD. Docente Università di Roma Tor Vergata. MBA Hult.",
      tag: "Executive Senior",
    },
    {
      role: "Co-Fondatore — Strategy & Finance",
      name: "Fabio Tomassini",
      bio: "Presidente Starting Finance. CFO in Italo NTV, Garofalo Health Care, Maire Engineering. Consulenza in Bain & Company. Docente H-FARM e LUISS. MBA SDA Bocconi.",
      tag: "Executive Senior",
    },
    {
      role: "Co-Fondatrice — AI Specialist",
      name: "Serena Proietti",
      bio: "Specialista AI nativa. Responsabile della definizione del contesto operativo e della strutturazione degli ambiti di analisi nell'architettura agentica di RITA.",
      tag: "AI Specialist",
    },
    {
      role: "Co-Fondatore — AI Specialist",
      name: "Luca Peraccini",
      bio: "Specialista AI nativo. Responsabile dell'implementazione degli agenti, dell'irrobustimento dell'architettura e delle componenti tecnologiche della piattaforma.",
      tag: "AI Specialist",
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full px-20 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-xs font-bold tracking-[0.3em] text-[#ed991d] uppercase mb-2">05 — Il Team</p>
        <h2 className="text-5xl font-black text-white">Il team come vantaggio competitivo</h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-5">
        {members.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-[#ed991d]/15 border border-[#ed991d]/30 flex items-center justify-center shrink-0 mt-1">
              <span className="text-[#ed991d] font-black text-sm">
                {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#ed991d]/70 text-xs tracking-widest uppercase font-bold mb-1">{m.role}</p>
              <p className="text-white font-bold text-lg leading-tight mb-2">{m.name}</p>
              <p className="text-zinc-500 text-sm leading-relaxed">{m.bio}</p>
              <span className="inline-block mt-3 bg-zinc-800 rounded-full px-3 py-1 text-xs text-zinc-400 font-semibold tracking-wide">
                {m.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ClosingSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-16 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="w-16 h-px bg-[#ed991d] mx-auto mb-10" />
        <h2 className="text-5xl font-black text-white leading-tight mb-6">
          Il vantaggio competitivo non è un prodotto.{" "}
          <span className="text-[#ed991d]">È il modo in cui siamo organizzati.</span>
        </h2>
        <p className="text-zinc-400 text-xl leading-relaxed max-w-3xl mx-auto">
          Una società di consulenza nativamente AI — in cui la composizione tra{" "}
          <span className="text-white font-semibold">executive senior</span> e{" "}
          <span className="text-white font-semibold">AI specialist nativi</span>{" "}
          non è un accessorio del modello.{" "}
          <span className="text-[#ed991d] font-bold">È il modello.</span>
        </p>
        <div className="w-16 h-px bg-[#ed991d] mx-auto mt-10 mb-8" />
        <p className="text-zinc-600 text-xs tracking-[0.3em] uppercase font-bold">
          RITA — Risk Management Integrato. Nativamente AI.
        </p>
      </motion.div>
    </div>
  );
}

const slideComponents = [
  CoverSlide,
  ContextSlide,
  ComparisonSlide,
  ValueSlide,
  TeamSlide,
  ClosingSlide,
];

export default function RitaDeck() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= slides.length) return;
      setDirection(next > current ? 1 : -1);
      setCurrent(next);
    },
    [current]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(current + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go]);

  const SlideComponent = slideComponents[current];

  return (
    <div className="fixed inset-0 bg-black flex flex-col" style={{ zIndex: 9999 }}>
      {/* Slide area */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            className="absolute inset-0 flex items-center justify-center"
          >
            <SlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="h-16 border-t border-zinc-900 flex items-center justify-between px-10 bg-black/90 backdrop-blur shrink-0">
        {/* Dot indicators */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-6 h-2 bg-[#ed991d]"
                  : "w-2 h-2 bg-zinc-700 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>

        <p className="text-zinc-600 text-xs tracking-widest uppercase font-bold">
          RITA<span className="text-[#ed991d]">.</span>
        </p>

        {/* Prev / Next */}
        <div className="flex gap-3">
          <button
            onClick={() => go(current - 1)}
            disabled={current === 0}
            className="w-9 h-9 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-600 disabled:opacity-20 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => go(current + 1)}
            disabled={current === slides.length - 1}
            className="w-9 h-9 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-600 disabled:opacity-20 transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
