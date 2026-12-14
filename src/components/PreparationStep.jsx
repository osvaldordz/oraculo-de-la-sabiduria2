import React from "react";
import { Sparkles, Feather, ArrowRight } from "lucide-react";

export default function PreparationStep({ onContinue }) {
  return (
    <section className="max-w-3xl mx-auto">
      <div className="rounded-3xl border border-amber-300/20 bg-slate-900/60 backdrop-blur-md p-6 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full bg-amber-400/10 border border-amber-300/35 flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(245,196,105,0.2)]">
            <Sparkles className="w-6 h-6 text-amber-300" />
          </div>

          <span className="text-xs uppercase tracking-[0.26em] text-amber-300/85 font-semibold">
            Paso 1 · Preparación sagrada
          </span>
          <h2 className="font-oracle text-3xl sm:text-4xl font-semibold text-amber-50 mt-2">
            Entra en un espacio de calma y claridad
          </h2>
          <p className="mt-4 text-slate-300 leading-relaxed max-w-2xl text-[15px]">
            El <em>Oráculo de la Sabiduría</em> es un lenguaje simbólico y un diálogo sagrado para reflexionar sobre dónde has estado, dónde te encuentras ahora y hacia dónde se orienta tu camino.
          </p>
        </div>

        {/* Serenity Prayer from Colette Baron-Reid's guide */}
        <div className="mt-8 rounded-2xl border border-amber-200/25 bg-gradient-to-b from-amber-500/10 to-indigo-950/50 p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.22em] text-amber-200/90 font-semibold mb-3">
            <Feather className="w-3.5 h-3.5 text-amber-300" />
            Oración de la Serenidad del Libro-Guía
          </div>
          <blockquote className="font-oracle italic text-xl sm:text-2xl text-amber-50/95 leading-relaxed max-w-2xl mx-auto">
            «Dios, dame la paz para aceptar las cosas que no puedo cambiar, el estímulo para las cosas que puedo hacer y la sabiduría para encontrar diferencias. Hazme saber lo que necesito hacer para servir tus deseos y guíame hacia adelante con claridad, conciencia profunda, sinceridad y amor. Por favor muéstrame la imagen especular de la verdad. Amén.»
          </blockquote>
          <p className="mt-4 text-xs text-amber-200/70">
            — Propuesta por Colette Baron-Reid para iniciar cada lectura
          </p>
        </div>

        {/* Calm readiness reminder from page 5 of the manual */}
        <div className="mt-6 rounded-xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300/90 leading-relaxed">
          <strong className="text-amber-200 font-medium">Nota del manual:</strong> La lectura refleja la energía de tus pensamientos. El mejor momento para consultar el Oráculo es cuando respiras hondo, te sientes estable y estás abierto a aprender, sin ansiedad ni apego forzado a un resultado.
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-semibold text-sm sm:text-base shadow-[0_8px_30px_rgba(245,196,105,0.3)] hover:shadow-[0_10px_38px_rgba(245,196,105,0.45)] hover:brightness-105 transition-all cursor-pointer"
          >
            Me siento en calma, continuar
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
