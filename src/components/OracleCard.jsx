import React from "react";
import { ShieldCheck, Sparkles, Eye } from "lucide-react";
import CardBack from "./CardBack";
import { formatCardTitle } from "../utils/oracleLogic";

export default function OracleCard({
  card,
  position,
  isRevealed,
  isSelected,
  onClick,
  delayMs = 0,
}) {
  const formattedName = formatCardTitle(card.name);

  return (
    <div
      className="flex flex-col items-center w-full max-w-[240px] mx-auto"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {/* Position Header */}
      <div className="mb-3 text-center">
        <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-amber-300/85 font-semibold">
          {position.title}
        </span>
        <p className="text-xs text-slate-300/80 italic mt-0.5">{position.prompt}</p>
      </div>

      {/* 3D Flip Container */}
      <button
        type="button"
        onClick={onClick}
        aria-label={
          isRevealed
            ? `Ver detalle de ${formattedName} (${card.isReversed ? "Invertida" : "Al derecho"})`
            : `Voltear ${position.title}`
        }
        className={`group relative w-full aspect-[544/800] perspective-1200 focus:outline-none cursor-pointer transition-transform duration-300 ${
          !isRevealed ? "hover:-translate-y-1.5" : "hover:-translate-y-1"
        }`}
      >
        <div
          className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-out ${
            isRevealed ? "rotate-y-180" : ""
          }`}
        >
          {/* Face Down (Back) */}
          <div className="absolute inset-0 backface-hidden rounded-[18px]">
            <CardBack
              className={`transition-shadow duration-300 ${
                !isRevealed
                  ? "group-hover:shadow-[0_0_32px_rgba(245,196,105,0.3)] group-hover:border-amber-200/70"
                  : ""
              }`}
            />
            {!isRevealed && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-amber-300/40 text-[11px] font-medium text-amber-200 backdrop-blur-sm shadow-lg group-hover:bg-amber-400/20 transition-colors">
                  <Eye className="w-3 h-3" />
                  Toca para revelar
                </span>
              </div>
            )}
          </div>

          {/* Face Up (Front) */}
          <div
            className={`absolute inset-0 backface-hidden rotate-y-180 rounded-[18px] overflow-hidden transition-all duration-300 ${
              isSelected
                ? "ring-2 ring-amber-300 shadow-[0_0_36px_rgba(245,196,105,0.35)]"
                : "ring-1 ring-white/20 shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
            }`}
          >
            <img
              src={card.image}
              alt={`Carta ${card.id}: ${formattedName}`}
              className={`w-full h-full object-contain transition-transform duration-500 ${
                card.isReversed ? "rotate-180" : ""
              }`}
              loading="eager"
            />
          </div>
        </div>
      </button>

      {/* Revealed Status Badge */}
      <div className="mt-3 min-h-[54px] flex flex-col items-center text-center">
        {isRevealed ? (
          <>
            <h4 className="font-oracle text-xl font-semibold text-amber-100 leading-tight">
              {card.id}. {formattedName}
            </h4>
            {card.isReversed ? (
              <span className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-violet-500/20 text-violet-200 border border-violet-300/35">
                <ShieldCheck className="w-3.5 h-3.5 text-violet-300" />
                Invertida — Mensaje de Protección
              </span>
            ) : (
              <span className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-400/15 text-amber-200 border border-amber-300/35">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Al derecho
              </span>
            )}
          </>
        ) : (
          <span className="text-xs text-slate-400/80 mt-1">Haz clic en la carta para girarla</span>
        )}
      </div>
    </div>
  );
}
