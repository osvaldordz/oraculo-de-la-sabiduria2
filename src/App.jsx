import React, { useState } from "react";
import { Sparkles, Library } from "lucide-react";
import cardsData from "./data/cards.json";
import PreparationStep from "./components/PreparationStep";
import QuestionStep from "./components/QuestionStep";
import SpreadStep from "./components/SpreadStep";
import DeckExplorerModal from "./components/DeckExplorerModal";

const RITUAL_STEPS = [
  { id: "prep", label: "1. Preparación" },
  { id: "question", label: "2. Pregunta" },
  { id: "spread", label: "3. Tirada y Lectura" },
];

export default function App() {
  const [step, setStep] = useState("prep"); // "prep" | "question" | "spread"
  const [question, setQuestion] = useState("");
  const [areaId, setAreaId] = useState("general");
  const [showExplorer, setShowExplorer] = useState(false);

  const handleNewConsultation = () => {
    setQuestion("");
    setAreaId("general");
    setStep("prep");
  };

  return (
    <div className="min-h-screen oracle-bg text-[#f3efe4] flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/40 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300/30 to-indigo-500/30 border border-amber-300/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h1 className="font-oracle text-xl sm:text-2xl font-semibold tracking-wide text-amber-50 leading-none">
                Oráculo de la Sabiduría
              </h1>
              <p className="text-[11px] text-amber-200/70 tracking-wider uppercase mt-0.5">
                Colette Baron-Reid · {cardsData.length} Cartas
              </p>
            </div>
          </div>

          {/* Step Indicator */}
          <nav aria-label="Progreso del ritual" className="hidden md:flex items-center gap-2">
            {RITUAL_STEPS.map((item, idx) => {
              const currentIdx = RITUAL_STEPS.findIndex((s) => s.id === step);
              const isActive = item.id === step;
              const isPast = idx < currentIdx;
              return (
                <span
                  key={item.id}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    isActive
                      ? "bg-amber-400/20 text-amber-100 border-amber-300/60"
                      : isPast
                      ? "bg-white/8 text-amber-200/80 border-white/15"
                      : "bg-transparent text-slate-400 border-white/8"
                  }`}
                >
                  {item.label}
                </span>
              );
            })}
          </nav>

          {/* Deck Explorer trigger */}
          <button
            type="button"
            onClick={() => setShowExplorer(true)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-amber-400/15 hover:border-amber-300/45 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
          >
            <Library className="w-3.5 h-3.5 text-amber-300" />
            Ver las {cardsData.length} cartas
          </button>
        </div>
      </header>

      {/* Main Ritual Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {step === "prep" && <PreparationStep onContinue={() => setStep("question")} />}

        {step === "question" && (
          <QuestionStep
            question={question}
            setQuestion={setQuestion}
            areaId={areaId}
            setAreaId={setAreaId}
            onBack={() => setStep("prep")}
            onContinue={() => setStep("spread")}
          />
        )}

        {step === "spread" && (
          <SpreadStep
            allCards={cardsData}
            question={question}
            areaId={areaId}
            onBackToQuestion={() => setStep("question")}
            onNewConsultation={handleNewConsultation}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 py-5 text-center text-xs text-slate-400/80 px-4">
        Basado fielmente en el libro-guía <em>Oráculo de la Sabiduría</em> de Colette Baron-Reid · Todas las lecturas respetan las reglas de interpretación al derecho e invertida.
      </footer>

      {/* Optional 52-card Deck Explorer Modal */}
      {showExplorer && (
        <DeckExplorerModal cards={cardsData} onClose={() => setShowExplorer(false)} />
      )}
    </div>
  );
}
