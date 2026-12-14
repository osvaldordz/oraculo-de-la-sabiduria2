export const AREA_OPTIONS = [
  {
    id: "general",
    label: "General",
    subtitle: "El Mensaje del Oráculo",
    description:
      "Sabiduría amplia para iluminar tu situación actual, comprender tus opciones y ver tu próximo paso.",
  },
  {
    id: "relationship",
    label: "Relaciones / Amor",
    subtitle: "Mensaje del Oráculo + Mensaje de relación",
    description:
      "Amor de pareja, vínculos familiares, amistades y conexiones del corazón pasadas o presentes.",
  },
  {
    id: "prosperity",
    label: "Prosperidad / Trabajo / Proyectos",
    subtitle: "Mensaje del Oráculo + Mensaje de prosperidad",
    description:
      "Carrera, vocación, proyectos creativos, negocios, finanzas y abundancia sostenible.",
  },
];

export const SPREAD_POSITIONS = [
  {
    key: "past",
    shortLabel: "Pasado",
    title: "Carta 1 · Pasado",
    prompt: "¿Dónde he estado?",
  },
  {
    key: "present",
    shortLabel: "Presente",
    title: "Carta 2 · Presente",
    prompt: "¿Dónde estoy ahora?",
  },
  {
    key: "future",
    shortLabel: "Futuro posible",
    title: "Carta 3 · Futuro posible",
    prompt: "¿A dónde me llevará todo esto?",
  },
  {
    key: "illumination",
    shortLabel: "Iluminación",
    title: "Carta 4 · Tarjeta de iluminación",
    prompt: "Perspectiva adicional para aclarar",
  },
];

export const MANUAL_EXAMPLE_QUESTIONS = [
  "¿Qué necesito comprender y hacer en este momento respecto a mi situación actual?",
  "¿Cuál es el siguiente paso correcto para avanzar con claridad en este asunto?",
  "¿Qué aprendizaje esencial me ofrece esta etapa y hacia dónde me conduce?",
  "¿Hay algo importante en esta situación que aún no he logrado ver?",
];

const LOWERCASE_WORDS = new Set([
  "de",
  "del",
  "la",
  "las",
  "el",
  "los",
  "en",
  "y",
  "o",
  "para",
  "por",
  "con",
  "sin",
  "un",
  "una",
  "al",
]);

export function formatCardTitle(rawName) {
  if (!rawName) return "";
  const words = rawName.trim().toLowerCase().split(/\s+/);
  return words
    .map((word, idx) => {
      if (idx > 0 && LOWERCASE_WORDS.has(word)) return word;
      return word.replace(/^([¿¡"']*)([a-záéíóúüñ])/, (_, pre, ch) => pre + ch.toUpperCase());
    })
    .join(" ");
}

/**
 * Fisher-Yates shuffle + 50/50 upright/reversed roll for every card.
 * Guarantees 3 unique spread cards and a non-overlapping remaining deck
 * for the optional 4th Illumination card.
 */
export function drawDeckCards(allCards) {
  const pool = [...allCards];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const withOrientation = pool.map((card) => ({
    ...card,
    isReversed: Math.random() < 0.5,
  }));

  return {
    spread: withOrientation.slice(0, 3),
    illuminationCandidate: withOrientation[3],
  };
}

/**
 * Extract the leading 1-2 sentences of a message cleanly for synthesis.
 */
function extractCoreSentences(text, maxSentences = 2) {
  if (!text) return "";
  const flat = text.replace(/\s+/g, " ").trim();
  const sentences = flat.match(/[^.!?]+[.!?]+(?:\s|$)/g);
  if (!sentences || sentences.length === 0) {
    return flat.slice(0, 260);
  }
  return sentences.slice(0, maxSentences).join(" ").trim();
}

/**
 * Return strictly the active text fields allowed by the manual's rules.
 */
export function getActiveCardMeaning(card, areaId) {
  if (card.isReversed) {
    return {
      mode: "reversed",
      primaryText: card.protectionMessage,
      keywords: null,
      areaText: null,
    };
  }

  let areaText = null;
  if (areaId === "relationship") {
    areaText = card.relationshipMessage;
  } else if (areaId === "prosperity") {
    areaText = card.prosperityMessage;
  }

  return {
    mode: "upright",
    keywords: card.essentialMeanings,
    primaryText: card.oracleMessage,
    areaText,
  };
}

/**
 * Build a cohesive, faithful local synthesis when no external LLM key is configured.
 */
export function buildLocalSynthesis({ question, areaId, drawnCards }) {
  const areaObj = AREA_OPTIONS.find((a) => a.id === areaId) || AREA_OPTIONS[0];
  const [past, present, future, illumination] = drawnCards;

  const describeSlot = (card, positionLabel) => {
    const active = getActiveCardMeaning(card, areaId);
    const title = `${card.id}. ${formatCardTitle(card.name)}`;
    if (active.mode === "reversed") {
      return {
        title,
        orientation: "Invertida (Mensaje de Protección)",
        focus: extractCoreSentences(active.primaryText, 2),
        note: "Te recuerda hacer una pausa consciente: estás protegido y guiado hacia una mejor manera de actuar.",
      };
    }
    const areaExcerpt = active.areaText ? ` ${extractCoreSentences(active.areaText, 1)}` : "";
    return {
      title,
      orientation: "Al derecho",
      keywords: active.keywords,
      focus: `${extractCoreSentences(active.primaryText, 2)}${areaExcerpt}`,
      note: `Su energía central apunta a: ${active.keywords}`,
    };
  };

  const pastInfo = describeSlot(past, "Pasado");
  const presentInfo = describeSlot(present, "Presente");
  const futureInfo = describeSlot(future, "Futuro posible");
  const illumInfo = illumination ? describeSlot(illumination, "Tarjeta de iluminación") : null;

  const reversedCount = drawnCards.filter((c) => c.isReversed).length;

  let arcTone = "";
  if (reversedCount === 0) {
    arcTone =
      "Las tres cartas principales se muestran al derecho, señalando un flujo abierto donde tu conciencia y tus decisiones pueden manifestarse con claridad.";
  } else if (reversedCount === drawnCards.length) {
    arcTone =
      "Todas las cartas emergen invertidas: lejos de ser un mal augurio, el Oráculo despliega un manto especial de cuidado y protección, invitándote a observar antes de precipitarte y elegir un camino más sabio.";
  } else {
    arcTone =
      "Tu tirada combina energías al derecho con cartas invertidas de protección: donde hay apertura puedes avanzar con confianza, y donde aparece una carta invertida el Espíritu te invita a detenerte, ajustar la mirada y proteger tu bienestar.";
  }

  let practicalAdvice = "";
  if (future.isReversed) {
    practicalAdvice = `El futuro posible aún no está escrito en piedra: el mensaje de protección de «${formatCardTitle(
      future.name
    )}» aparece precisamente para prevenir tropiezos. Si hoy aplicas la enseñanza de «${formatCardTitle(
      present.name
    )}» con serenidad y honestidad, transformarás cualquier advertencia en oportunidad.`;
  } else if (present.isReversed) {
    practicalAdvice = `Tu punto de mayor poder está justo en el presente: escucha el cuidado de «${formatCardTitle(
      present.name
    )}» invertida antes de dar el siguiente paso. Al actuar con prudencia y verdad ahora, te alinearás naturalmente con la promesa de «${formatCardTitle(
      future.name
    )}».`;
  } else {
    practicalAdvice = `Como enseña Colette Baron-Reid en el manual, el futuro nace de tus elecciones conscientes en el presente. Honra lo aprendido en «${formatCardTitle(
      past.name
    )}», encarna la energía de «${formatCardTitle(
      present.name
    )}» y da un paso concreto y sereno hacia «${formatCardTitle(future.name)}».`;
  }

  if (areaId === "relationship") {
    practicalAdvice +=
      " En el plano afectivo, prioriza la sinceridad del corazón, el respeto mutuo y la escucha compasiva.";
  } else if (areaId === "prosperity") {
    practicalAdvice +=
      " En tu trabajo y proyectos, alinea tus acciones prácticas con tu propósito auténtico y confía en la abundancia sostenible.";
  }

  return {
    source: "local",
    areaLabel: areaObj.label,
    question,
    arcSummary: arcTone,
    timeline: [
      {
        stage: "Pasado · ¿Dónde he estado?",
        cardTitle: pastInfo.title,
        orientation: pastInfo.orientation,
        narrative: `Tu punto de partida viene marcado por ${pastInfo.title} (${pastInfo.orientation}). ${pastInfo.focus}`,
      },
      {
        stage: "Presente · ¿Dónde estoy ahora?",
        cardTitle: presentInfo.title,
        orientation: presentInfo.orientation,
        narrative: `En este instante, ${presentInfo.title} (${presentInfo.orientation}) refleja dónde te encuentras frente a tu consulta. ${presentInfo.focus}`,
      },
      {
        stage: "Futuro posible · ¿A dónde me llevará todo esto?",
        cardTitle: futureInfo.title,
        orientation: futureInfo.orientation,
        narrative: `Si mantienes tu rumbo actual, la tendencia apunta hacia ${futureInfo.title} (${futureInfo.orientation}). ${futureInfo.focus}`,
      },
      ...(illumInfo
        ? [
            {
              stage: "Tarjeta de iluminación · Perspectiva adicional",
              cardTitle: illumInfo.title,
              orientation: illumInfo.orientation,
              narrative: `Como luz aclaratoria sobre toda la lectura, ${illumInfo.title} (${illumInfo.orientation}) añade este matiz esencial: ${illumInfo.focus}`,
            },
          ]
        : []),
    ],
    practicalAdvice,
  };
}

/**
 * Optional AI synthesis when VITE_GEMINI_API_KEY or VITE_OPENAI_API_KEY is present.
 * Falls back cleanly to buildLocalSynthesis if unavailable or on error.
 */
export async function generateInterpretation({ question, areaId, drawnCards }) {
  const geminiKey = import.meta.env?.VITE_GEMINI_API_KEY?.trim();
  const openAiKey = import.meta.env?.VITE_OPENAI_API_KEY?.trim();

  if (!geminiKey && !openAiKey) {
    return buildLocalSynthesis({ question, areaId, drawnCards });
  }

  const areaObj = AREA_OPTIONS.find((a) => a.id === areaId) || AREA_OPTIONS[0];
  const cardBlocks = drawnCards
    .map((card, idx) => {
      const pos = SPREAD_POSITIONS[idx];
      const active = getActiveCardMeaning(card, areaId);
      if (active.mode === "reversed") {
        return `- ${pos.title} (${pos.prompt}): Carta ${card.id} "${card.name}" [INVERTIDA - usar ÚNICAMENTE Significado de la protección]:\n  Protección: ${active.primaryText}`;
      }
      return `- ${pos.title} (${pos.prompt}): Carta ${card.id} "${card.name}" [AL DERECHO]:\n  Palabras clave: ${active.keywords}\n  Mensaje del Oráculo: ${active.primaryText}${
        active.areaText ? `\n  Mensaje de ${areaObj.label}: ${active.areaText}` : ""
      }`;
    })
    .join("\n\n");

  const systemPrompt = `Eres la voz cálida, sabia y espiritual del libro-guía "Oráculo de la Sabiduría" de Colette Baron-Reid.
Responde en español elegante y sereno, basándote EXCLUSIVAMENTE en los textos proporcionados de cada carta y respetando estrictamente si salió AL DERECHO o INVERTIDA (si salió invertida, recuerda que es protección positiva y jamás mezcles los otros significados).
Devuelve únicamente un JSON válido con esta estructura exacta:
{
  "arcSummary": "Párrafo breve que resume el hilo conductor Pasado -> Presente -> Futuro respecto a la pregunta.",
  "timeline": [
    { "stage": "Pasado · ¿Dónde he estado?", "cardTitle": "...", "orientation": "...", "narrative": "..." },
    { "stage": "Presente · ¿Dónde estoy ahora?", "cardTitle": "...", "orientation": "...", "narrative": "..." },
    { "stage": "Futuro posible · ¿A dónde me llevará todo esto?", "cardTitle": "...", "orientation": "...", "narrative": "..." }
  ],
  "practicalAdvice": "Consejo práctico y reflexivo fiel al tono del manual."
}`;

  const userPrompt = `Pregunta del consultante: "${question}"
Área de consulta: ${areaObj.label}

Cartas reveladas:
${cardBlocks}

Conecta de forma coherente la evolución Pasado -> Presente -> Futuro${
    drawnCards.length > 3 ? " (incluyendo un 4.º elemento en timeline para la Tarjeta de iluminación)" : ""
  } respondiendo directamente a la pregunta del consultante.`;

  try {
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
          }),
        }
      );
      if (!res.ok) throw new Error("Gemini API error");
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsed = JSON.parse(raw);
      return { source: "ai", areaLabel: areaObj.label, question, ...parsed };
    }

    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.7,
        }),
      });
      if (!res.ok) throw new Error("OpenAI API error");
      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content;
      const parsed = JSON.parse(raw);
      return { source: "ai", areaLabel: areaObj.label, question, ...parsed };
    }
  } catch {
    // Graceful fallback to local synthesis
  }

  return buildLocalSynthesis({ question, areaId, drawnCards });
}
