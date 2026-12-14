import React from "react";

/**
 * Ornate, uniform mystical card back inspired by the sacred spiral medallion
 * on the cover of "Oráculo de la Sabiduría".
 */
export default function CardBack({ className = "" }) {
  return (
    <div
      className={`relative w-full h-full rounded-[18px] overflow-hidden select-none shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-amber-300/40 bg-gradient-to-br from-[#13193b] via-[#1c2352] to-[#0c1028] ${className}`}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(232, 193, 112, 0.20) 0%, rgba(114, 152, 212, 0.08) 45%, transparent 72%)",
        }}
      />

      {/* Sacred Geometry SVG Pattern */}
      <svg
        viewBox="0 0 272 400"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer double border */}
        <rect
          x="10"
          y="10"
          width="252"
          height="380"
          rx="14"
          stroke="url(#goldGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <rect
          x="17"
          y="17"
          width="238"
          height="366"
          rx="10"
          stroke="url(#goldGrad)"
          strokeWidth="0.7"
          strokeDasharray="3 3"
          strokeOpacity="0.45"
        />

        {/* Corner flourishes */}
        {[
          "M24 40 Q24 24 40 24",
          "M248 40 Q248 24 232 24",
          "M24 360 Q24 376 40 376",
          "M248 360 Q248 376 232 376",
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke="url(#goldGrad)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
          />
        ))}

        {/* Top & bottom stars */}
        <circle cx="136" cy="48" r="2.2" fill="#f3d796" opacity="0.85" />
        <circle cx="136" cy="352" r="2.2" fill="#f3d796" opacity="0.85" />
        <path
          d="M136 38 L138.4 45.6 L146 48 L138.4 50.4 L136 58 L133.6 50.4 L126 48 L133.6 45.6 Z"
          fill="#f3d796"
          opacity="0.7"
        />
        <path
          d="M136 342 L138.4 349.6 L146 352 L138.4 354.4 L136 362 L133.6 354.4 L126 352 L133.6 349.6 Z"
          fill="#f3d796"
          opacity="0.7"
        />

        {/* Central celestial medallion */}
        <circle
          cx="136"
          cy="200"
          r="86"
          stroke="url(#goldGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
        <circle
          cx="136"
          cy="200"
          r="76"
          stroke="url(#goldGrad)"
          strokeWidth="0.7"
          strokeDasharray="2 4"
          strokeOpacity="0.55"
        />
        <circle
          cx="136"
          cy="200"
          r="52"
          stroke="url(#goldGrad)"
          strokeWidth="0.9"
          strokeOpacity="0.5"
        />

        {/* 12-point compass rays */}
        {Array.from({ length: 12 }).map((_, idx) => {
          const angle = (idx * 30 * Math.PI) / 180;
          const x1 = 136 + Math.cos(angle) * 56;
          const y1 = 200 + Math.sin(angle) * 56;
          const x2 = 136 + Math.cos(angle) * 74;
          const y2 = 200 + Math.sin(angle) * 74;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#f3d796"
              strokeWidth={idx % 3 === 0 ? "1.2" : "0.6"}
              opacity={idx % 3 === 0 ? "0.7" : "0.4"}
            />
          );
        })}

        {/* Sacred spiral / crescent moon core */}
        <path
          d="M136 156 C160 156 178 175 178 200 C178 224 159 242 136 242 C116 242 102 226 102 206 C102 189 115 176 132 176 C146 176 156 187 156 200 C156 211 147 219 136 219 C127 219 121 212 121 203 C121 196 127 191 134 191"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.9"
        />
        <circle cx="136" cy="200" r="3.5" fill="#f3d796" opacity="0.9" />

        {/* Subtle motto */}
        <text
          x="136"
          y="96"
          textAnchor="middle"
          fill="#f3d796"
          fillOpacity="0.68"
          fontSize="8.5"
          letterSpacing="3.2"
          fontFamily="Cormorant Garamond, Georgia, serif"
        >
          ORÁCULO DE LA SABIDURÍA
        </text>
        <text
          x="136"
          y="310"
          textAnchor="middle"
          fill="#f3d796"
          fillOpacity="0.62"
          fontSize="8"
          letterSpacing="2.8"
          fontFamily="Cormorant Garamond, Georgia, serif"
        >
          PREGUNTA Y SABRÁS
        </text>

        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="272" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f6e2b3" />
            <stop offset="50%" stopColor="#c99b43" />
            <stop offset="100%" stopColor="#f2d694" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
