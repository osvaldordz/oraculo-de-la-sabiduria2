import React from "react";
import { Compass, Heart, Briefcase, Sparkles, ArrowLeft, ArrowRight, Info } from "lucide-react";
import { AREA_OPTIONS, MANUAL_EXAMPLE_QUESTIONS } from "../utils/oracleLogic";

const AREA_ICONS = {
  general: Compass,
  relationship: Heart,
  prosperity: Briefcase,
};

export default function QuestionStep({
  question,
  setQuestion,
  areaId,
  setAreaId,
  onBack,
  onContinue,
}) {
  const canProceed = question.trim().length >= 3;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (canProceed) onContinue();
  };

  return (
    <section className="max-w-3xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-amber-300/20 bg-slate-900/60 backdrop-blur-md p-6 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
      >
        <div className="text-center mb-7">
          <span className="text-xs uppercase tracking-[0.26em] text-amber-300/85 font-semibold">
            Paso 2 · Intención y enfoque
          </span>
          <h2 className="font-oracle text-3xl sm:text-4xl font-semibold text-amber-50 mt-2">
            Formula tu pregunta al Oráculo
          </h2>
          <p className="mt-2.5 text-sm text-slate-300/90 max-w-xl mx-auto">
            La forma en que preguntas es tan importante como la carta que eliges.
          </p>
        </div>

        {/* Manual reminder about No Yes/No questions */}
        <div className="mb-6 rounded-xl border border-amber-300/25 bg-amber-400/8 p-4 flex items-start gap-3 text-sm text-amber-100/90">
          <Info className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Recuerda:</strong> El Oráculo <strong>no responde preguntas de sí o no</strong>. Está diseñado para dialogar contigo mediante mensajes simbólicos que iluminan tu camino, tus aprendizajes y tus opciones más sabias.
          </p>
        </div>

        {/* Question textarea */}
        <div>
          <label
            htmlFor="oracle-question"
            className="block text-sm font-medium text-amber-100 mb-2"
          >
            Tu pregunta abierta
          </label>
          <textarea
            id="oracle-question"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ejemplo: ¿Qué necesito comprender en este momento sobre mi proyecto actual y cuál es el siguiente paso más sabio?"
            className="w-full rounded-2xl border border-white/15 bg-slate-950/70 px-4 py-3.5 text-slate-100 placeholder:text-slate-500 focus:border-amber-300/70 focus:outline-none focus:ring-2 focus:ring-amber-300/20 transition-all resize-none"
          />

          {/* Quick inspiration chips */}
          <div className="mt-3">
            <span className="text-xs text-slate-400 block mb-2">
              Inspiración del libro-guía (haz clic para usar como base):
            </span>
            <div className="flex flex-wrap gap-2">
              {MANUAL_EXAMPLE_QUESTIONS.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQuestion(sample)}
                  className="text-left text-xs px-3 py-1.5 rounded-full border border-white/12 bg-white/5 text-slate-300 hover:bg-amber-400/15 hover:border-amber-300/40 hover:text-amber-100 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Area selector */}
        <div className="mt-8">
          <span className="block text-sm font-medium text-amber-100 mb-3">
            Área principal de tu consulta
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {AREA_OPTIONS.map((area) => {
              const Icon = AREA_ICONS[area.id] || Sparkles;
              const selected = areaId === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setAreaId(area.id)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between ${
                    selected
                      ? "border-amber-300/80 bg-amber-400/15 shadow-[0_0_24px_rgba(245,196,105,0.18)]"
                      : "border-white/12 bg-slate-950/45 hover:border-white/25 hover:bg-slate-900/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          selected ? "bg-amber-300 text-slate-950" : "bg-white/8 text-amber-200"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      {selected && (
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-amber-300">
                          Elegida
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-slate-100 text-sm">{area.label}</h3>
                    <p className="text-[11px] font-medium text-amber-200/85 mt-0.5">
                      {area.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    {area.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-sm text-slate-300 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a la oración
          </button>

          <button
            type="submit"
            disabled={!canProceed}
            className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-semibold text-sm sm:text-base shadow-[0_8px_28px_rgba(245,196,105,0.28)] hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            Ir a barajar el mazo
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </section>
  );
}
