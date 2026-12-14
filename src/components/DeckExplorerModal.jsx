import React, { useState, useMemo } from "react";
import { X, Search, ShieldCheck, Sparkles } from "lucide-react";
import { formatCardTitle } from "../utils/oracleLogic";

export default function DeckExplorerModal({ cards, onClose }) {
  const [query, setQuery] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [previewReversed, setPreviewReversed] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter(
      (c) =>
        String(c.id) === q ||
        c.name.toLowerCase().includes(q) ||
        c.essentialMeanings.toLowerCase().includes(q)
    );
  }, [cards, query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Explorar las 52 cartas del Oráculo"
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl border border-amber-300/25 bg-[#0c1127] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-oracle text-2xl sm:text-3xl font-semibold text-amber-50">
              Archivo del Mazo ({cards.length} cartas)
            </h2>
            <p className="text-xs text-slate-400">
              Fuente única: manual oficial Oráculo de la Sabiduría de Colette Baron-Reid
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar carta o palabra clave..."
                className="pl-9 pr-3 py-1.5 rounded-full bg-slate-900 border border-white/15 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-300/60"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/8 hover:bg-white/15 text-slate-200 transition-colors cursor-pointer"
              aria-label="Cerrar explorador"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {selectedCard ? (
            <div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCard(null);
                  setPreviewReversed(false);
                }}
                className="mb-4 text-xs font-medium text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer"
              >
                ← Volver a las {cards.length} cartas
              </button>

              <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 items-start">
                <div className="flex flex-col items-center">
                  <img
                    src={selectedCard.image}
                    alt={selectedCard.name}
                    className={`w-full max-w-[250px] rounded-[18px] shadow-2xl transition-transform duration-500 ${
                      previewReversed ? "rotate-180" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setPreviewReversed((v) => !v)}
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 cursor-pointer"
                  >
                    {previewReversed ? (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        Ver al derecho
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5 text-violet-300" />
                        Probar vista invertida (180°)
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-4">
                  <h3 className="font-oracle text-3xl font-semibold text-amber-50">
                    {selectedCard.id}. {formatCardTitle(selectedCard.name)}
                  </h3>
                  {!previewReversed ? (
                    <>
                      <div className="rounded-xl bg-amber-400/10 border border-amber-300/25 p-3.5">
                        <span className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold">
                          Significados esenciales
                        </span>
                        <p className="text-sm text-amber-50 mt-1">
                          {selectedCard.essentialMeanings}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-widest text-amber-200 font-semibold mb-1">
                          El Mensaje del Oráculo
                        </h4>
                        <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                          {selectedCard.oracleMessage}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-widest text-rose-300 font-semibold mb-1">
                          Mensaje de relación
                        </h4>
                        <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                          {selectedCard.relationshipMessage}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-widest text-emerald-300 font-semibold mb-1">
                          Mensaje de prosperidad
                        </h4>
                        <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                          {selectedCard.prosperityMessage}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-xl bg-violet-500/10 border border-violet-300/30 p-4">
                      <h4 className="text-xs uppercase tracking-widest text-violet-300 font-semibold mb-1.5">
                        Significado de la protección (Invertida)
                      </h4>
                      <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-line">
                        {selectedCard.protectionMessage}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {filtered.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedCard(card)}
                  className="group text-center focus:outline-none cursor-pointer"
                >
                  <div className="aspect-[544/800] rounded-xl overflow-hidden border border-white/10 group-hover:border-amber-300/70 transition-all group-hover:-translate-y-1 shadow-md">
                    <img
                      src={card.image}
                      alt={card.name}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-slate-200 group-hover:text-amber-200 truncate">
                    {card.id}. {formatCardTitle(card.name)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
