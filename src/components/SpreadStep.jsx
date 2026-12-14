import React, { useState, useEffect } from "react";
import {
  Shuffle,
  Sparkles,
  PlusCircle,
  RotateCcw,
  ArrowLeft,
  Compass,
  Loader2,
  BookOpen,
} from "lucide-react";
import CardBack from "./CardBack";
import OracleCard from "./OracleCard";
import CardInterpretation from "./CardInterpretation";
import {
  AREA_OPTIONS,
  SPREAD_POSITIONS,
  drawDeckCards,
  generateInterpretation,
} from "../utils/oracleLogic";

export default function SpreadStep({
  allCards,
  question,
  areaId,
  onBackToQuestion,
  onNewConsultation,
}) {
  const [phase, setPhase] = useState("ready"); // "ready" | "shuffling" | "spread"
  const [drawnCards, setDrawnCards] = useState([]);
  const [illuminationCandidate, setIlluminationCandidate] = useState(null);
  const [revealedIds, setRevealedIds] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [synthesis, setSynthesis] = useState(null);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const areaObj = AREA_OPTIONS.find((a) => a.id === areaId) || AREA_OPTIONS[0];
  const allCurrentRevealed =
    drawnCards.length > 0 && drawnCards.every((c) => revealedIds.includes(c.id));

  const handleShuffle = () => {
    setPhase("shuffling");
    setSynthesis(null);
    setRevealedIds([]);
    setSelectedIndex(null);

    setTimeout(() => {
      const { spread, illuminationCandidate: fourth } = drawDeckCards(allCards);
      setDrawnCards(spread);
      setIlluminationCandidate(fourth);
      setPhase("spread");
    }, 1500);
  };

  const handleCardClick = (index) => {
    const card = drawnCards[index];
    if (!card) return;
    if (!revealedIds.includes(card.id)) {
      setRevealedIds((prev) => [...prev, card.id]);
    }
    setSelectedIndex(index);
  };

  const handleDrawFourthCard = () => {
    if (!illuminationCandidate || drawnCards.length >= 4) return;
    setDrawnCards((prev) => [...prev, illuminationCandidate]);
    setSynthesis(null);
  };

  // Automatically generate personalized synthesis once all drawn cards are revealed
  useEffect(() => {
    let active = true;
    if (phase === "spread" && allCurrentRevealed) {
      setIsSynthesizing(true);
      generateInterpretation({ question, areaId, drawnCards })
        .then((res) => {
          if (active) setSynthesis(res);
        })
        .finally(() => {
          if (active) setIsSynthesizing(false);
        });
    }
    return () => {
      active = false;
    };
  }, [phase, allCurrentRevealed, question, areaId, drawnCards]);

  return (
    <div className="space-y-8">
      {/* Consultation summary banner */}
      <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-slate-900/55 backdrop-blur-md px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300/90 font-medium">
            <span className="inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              Enfoque: {areaObj.label}
            </span>
          </div>
          <p className="font-oracle text-lg sm:text-xl text-amber-50 mt-0.5 italic truncate sm:whitespace-normal">
            «{question}»
          </p>
        </div>

        <div className="flex items-center gap-2">
          {phase === "ready" && (
            <button
              type="button"
              onClick={onBackToQuestion}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-xs text-slate-300 hover:bg-white/8 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Editar pregunta
            </button>
          )}
          <button
            type="button"
            onClick={onNewConsultation}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-xs text-slate-300 hover:bg-white/8 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Nueva consulta
          </button>
        </div>
      </div>

      {/* PHASE: READY TO SHUFFLE OR SHUFFLING */}
      {(phase === "ready" || phase === "shuffling") && (
        <section className="max-w-2xl mx-auto rounded-3xl border border-amber-300/20 bg-slate-900/60 backdrop-blur-md p-8 sm:p-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          <span className="text-xs uppercase tracking-[0.26em] text-amber-300/85 font-semibold">
            Paso 3 · Barajar el mazo de 52 cartas
          </span>
          <h2 className="font-oracle text-3xl sm:text-4xl font-semibold text-amber-50 mt-2">
            {phase === "shuffling" ? "Mezclando las cartas..." : "Prepara la tirada de 3 cartas"}
          </h2>
          <p className="mt-2.5 text-sm text-slate-300/90 max-w-md mx-auto leading-relaxed">
            Concéntrate en tu pregunta mientras barajas. Cada carta tiene la posibilidad de salir al derecho o invertida para ofrecerte guía o protección.
          </p>

          {/* Deck visual */}
          <div className="relative h-72 flex items-center justify-center my-8">
            <div
              className={`absolute w-40 aspect-[544/800] transition-all duration-500 ${
                phase === "shuffling"
                  ? "animate-shuffle-left"
                  : "-translate-x-3 -rotate-3 opacity-85"
              }`}
            >
              <CardBack />
            </div>
            <div
              className={`absolute w-40 aspect-[544/800] transition-all duration-500 ${
                phase === "shuffling"
                  ? "animate-shuffle-right"
                  : "translate-x-3 rotate-3 opacity-85"
              }`}
            >
              <CardBack />
            </div>
            <div
              className={`relative w-40 aspect-[544/800] z-10 ${
                phase === "shuffling" ? "animate-shuffle-center" : "animate-float-slow"
              }`}
            >
              <CardBack />
            </div>
          </div>

          <button
            type="button"
            disabled={phase === "shuffling"}
            onClick={handleShuffle}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-semibold text-base shadow-[0_8px_32px_rgba(245,196,105,0.32)] hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
          >
            <Shuffle className={`w-4 h-4 ${phase === "shuffling" ? "animate-spin" : ""}`} />
            {phase === "shuffling" ? "Barajando el mazo..." : "Barajar el mazo"}
          </button>
        </section>
      )}

      {/* PHASE: SPREAD ON TABLE */}
      {phase === "spread" && (
        <div className="space-y-10">
          {/* Spread Instruction */}
          <div className="text-center">
            <span className="text-xs uppercase tracking-[0.26em] text-amber-300/85 font-semibold">
              {allCurrentRevealed
                ? "Cartas reveladas · Haz clic en cualquiera para ver su detalle"
                : "Paso 4 · Revela tus cartas de izquierda a derecha"}
            </span>
            <h2 className="font-oracle text-3xl sm:text-4xl font-semibold text-amber-50 mt-1.5">
              Tirada de Sabiduría: Pasado · Presente · Futuro
            </h2>
          </div>

          {/* Cards Grid */}
          <div
            className={`mx-auto grid gap-7 sm:gap-6 justify-items-center ${
              drawnCards.length === 4
                ? "max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                : "max-w-4xl grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {drawnCards.map((card, idx) => (
              <OracleCard
                key={card.id}
                card={card}
                position={SPREAD_POSITIONS[idx]}
                isRevealed={revealedIds.includes(card.id)}
                isSelected={selectedIndex === idx}
                onClick={() => handleCardClick(idx)}
                delayMs={idx * 90}
              />
            ))}
          </div>

          {/* Optional 4th Card (Tarjeta de iluminación) */}
          {allCurrentRevealed && drawnCards.length === 3 && (
            <div className="max-w-2xl mx-auto text-center rounded-2xl border border-amber-300/25 bg-amber-400/5 p-5">
              <p className="text-sm text-slate-200 leading-relaxed mb-3.5">
                <strong className="text-amber-200">Tarjeta de iluminación (opcional):</strong> Según el libro-guía, puedes sacar una 4.ª carta si sientes que necesitas una perspectiva adicional para aclarar la lectura.
              </p>
              <button
                type="button"
                onClick={handleDrawFourthCard}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-300/50 bg-amber-400/15 hover:bg-amber-400/25 text-amber-100 text-sm font-medium transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-amber-300" />
                Sacar 4.ª carta — Tarjeta de iluminación
              </button>
            </div>
          )}

          {/* Selected Card Detail Panel (or all revealed cards tabs) */}
          {revealedIds.length > 0 && (
            <div className="max-w-4xl mx-auto space-y-4">
              {/* Quick switcher tabs for revealed cards */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {drawnCards.map((card, idx) => {
                  const revealed = revealedIds.includes(card.id);
                  if (!revealed) return null;
                  const active = selectedIndex === idx;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                        active
                          ? "bg-amber-300 text-slate-950 border-amber-200 shadow"
                          : "bg-slate-900/70 text-slate-200 border-white/15 hover:border-amber-300/50"
                      }`}
                    >
                      {SPREAD_POSITIONS[idx].shortLabel}: {card.id}. {card.name}
                      {card.isReversed ? " (Invertida)" : ""}
                    </button>
                  );
                })}
              </div>

              {selectedIndex !== null &&
                drawnCards[selectedIndex] &&
                revealedIds.includes(drawnCards[selectedIndex].id) && (
                  <CardInterpretation
                    card={drawnCards[selectedIndex]}
                    position={SPREAD_POSITIONS[selectedIndex]}
                    areaId={areaId}
                  />
                )}
            </div>
          )}

          {/* Final Section: Interpretación para tu consulta ("¿Qué significa esto para ti?") */}
          {allCurrentRevealed && (
            <section className="max-w-4xl mx-auto rounded-3xl border border-amber-300/30 bg-gradient-to-b from-slate-900/85 to-[#0b0f26]/95 backdrop-blur-md p-6 sm:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-amber-300 font-semibold">
                    <BookOpen className="w-3.5 h-3.5" />
                    ¿Qué significa esto para ti?
                  </span>
                  <h2 className="font-oracle text-3xl sm:text-4xl font-semibold text-amber-50 mt-1">
                    Interpretación para tu consulta
                  </h2>
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full border border-white/15 bg-white/5 text-slate-300">
                  {synthesis?.source === "ai"
                    ? "Síntesis asistida por IA + Manual PDF"
                    : "Síntesis estructurada fiel al manual"}
                </span>
              </div>

              {isSynthesizing || !synthesis ? (
                <div className="py-10 flex items-center justify-center gap-3 text-amber-200">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-sm">Tejiendo la sabiduría de tus cartas...</span>
                </div>
              ) : (
                <div className="mt-6 space-y-6">
                  {/* Question & Area recap */}
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5">
                    <div className="text-xs uppercase tracking-widest text-amber-300/85 font-semibold">
                      Tu consulta ({synthesis.areaLabel})
                    </div>
                    <p className="font-oracle text-xl text-amber-50 italic mt-1">
                      «{synthesis.question}»
                    </p>
                    <p className="mt-3 text-sm text-slate-200/90 leading-relaxed">
                      {synthesis.arcSummary}
                    </p>
                  </div>

                  {/* Past -> Present -> Future (+ Illumination) */}
                  <div className="space-y-4">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-amber-200/90 font-semibold">
                      Evolución de tu camino (Pasado → Presente → Futuro)
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      {synthesis.timeline.map((step, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span className="text-xs uppercase tracking-wider font-semibold text-amber-300">
                              {step.stage}
                            </span>
                            <span className="text-xs text-slate-300/90 font-medium">
                              {step.cardTitle} · {step.orientation}
                            </span>
                          </div>
                          <p className="text-sm sm:text-[15px] text-slate-100/95 leading-relaxed">
                            {step.narrative}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Practical Reflective Advice */}
                  <div className="rounded-2xl border border-amber-300/30 bg-gradient-to-r from-amber-400/12 via-amber-300/8 to-violet-500/10 p-5 sm:p-6">
                    <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-200 font-semibold mb-2">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      Consejo práctico del Oráculo
                    </h3>
                    <p className="text-slate-100 leading-relaxed text-[15px]">
                      {synthesis.practicalAdvice}
                    </p>
                  </div>

                  <div className="pt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={onNewConsultation}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-semibold text-sm shadow-lg hover:brightness-105 transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Realizar una nueva consulta
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
