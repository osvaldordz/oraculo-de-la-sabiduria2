import React from "react";
import { ShieldCheck, Sparkles, Heart, Briefcase, KeyRound } from "lucide-react";
import { AREA_OPTIONS, formatCardTitle, getActiveCardMeaning } from "../utils/oracleLogic";

/**
 * Displays a revealed card's meaning strictly following the PDF guide rules:
 * - Upright: Significados esenciales + El Mensaje del Oráculo + (Relaciones or Prosperidad if selected). NEVER Protection.
 * - Reversed: ONLY Significado de la protección + positive reassurance note.
 */
export default function CardInterpretation({ card, position, areaId }) {
  const active = getActiveCardMeaning(card, areaId);
  const areaObj = AREA_OPTIONS.find((a) => a.id === areaId) || AREA_OPTIONS[0];
  const formattedName = formatCardTitle(card.name);

  return (
    <article className="rounded-2xl border border-white/12 bg-slate-900/65 backdrop-blur-md p-5 sm:p-7 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-amber-300/85 font-semibold">
            {position.title} · {position.prompt}
          </span>
          <h3 className="font-oracle text-2xl sm:text-3xl font-semibold text-amber-50 mt-1">
            {card.id}. {formattedName}
          </h3>
        </div>

        {card.isReversed ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-violet-500/20 text-violet-100 border border-violet-300/40">
            <ShieldCheck className="w-4 h-4 text-violet-300" />
            Invertida — Mensaje de Protección
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-400/15 text-amber-100 border border-amber-300/40">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Al derecho · Enfoque: {areaObj.label}
          </span>
        )}
      </div>

      {/* Body strictly adhering to manual rules */}
      {active.mode === "reversed" ? (
        <div className="mt-5 space-y-5">
          {/* Positive reminder from the PDF */}
          <div className="rounded-xl bg-violet-500/10 border border-violet-300/25 p-4 text-sm text-violet-100/95 leading-relaxed">
            <p className="font-medium text-violet-200 mb-1">
              Señal positiva de cuidado y dirección divina
            </p>
            <p className="text-violet-100/85">
              Según el manual de Colette Baron-Reid, recibir una carta invertida no es motivo de temor ni algo negativo: te recuerda que estás protegido, amado y guiado hacia una mejor manera de hacer las cosas. Para evitar confusión, lee únicamente el <strong>Significado de la protección</strong>.
            </p>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-violet-300 font-semibold mb-2">
              <ShieldCheck className="w-4 h-4" />
              Significado de la protección
            </h4>
            <p className="text-slate-100/95 leading-relaxed whitespace-pre-line text-[15px]">
              {active.primaryText}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {/* Significados esenciales */}
          <div className="rounded-xl bg-amber-400/8 border border-amber-300/25 p-4">
            <h4 className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-amber-300 font-semibold mb-1.5">
              <KeyRound className="w-3.5 h-3.5" />
              Significados esenciales (Palabras clave)
            </h4>
            <p className="text-amber-50/95 font-medium leading-relaxed text-[15px]">
              {active.keywords}
            </p>
          </div>

          {/* El Mensaje del Oráculo */}
          <div>
            <h4 className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-amber-200/90 font-semibold mb-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              El Mensaje del Oráculo (Significado profético)
            </h4>
            <p className="text-slate-100/95 leading-relaxed whitespace-pre-line text-[15px]">
              {active.primaryText}
            </p>
          </div>

          {/* Area-specific message if Relationship or Prosperity */}
          {areaId === "relationship" && active.areaText && (
            <div className="pt-4 border-t border-white/10">
              <h4 className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-rose-300 font-semibold mb-2">
                <Heart className="w-4 h-4" />
                Mensaje de relación
              </h4>
              <p className="text-slate-100/95 leading-relaxed whitespace-pre-line text-[15px]">
                {active.areaText}
              </p>
            </div>
          )}

          {areaId === "prosperity" && active.areaText && (
            <div className="pt-4 border-t border-white/10">
              <h4 className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-emerald-300 font-semibold mb-2">
                <Briefcase className="w-4 h-4" />
                Mensaje de prosperidad / éxito
              </h4>
              <p className="text-slate-100/95 leading-relaxed whitespace-pre-line text-[15px]">
                {active.areaText}
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
