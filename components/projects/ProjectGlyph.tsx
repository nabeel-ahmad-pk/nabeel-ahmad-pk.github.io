import { cn } from "@/lib/utils";

type Variant = "pipeline" | "ingest" | "distributed" | "city" | "placeholder" | "vault" | "inventory";
const MAP: Record<string, Variant> = {
  "arii-ai": "pipeline",
  medicipher: "ingest",
  cheezious: "distributed",
  "sms-smart": "city",
  "block-by-block": "city",
  "legacy-suite": "vault",
  "digital-signage": "inventory",
};

/** Abstract, custom schematic per project. Decorative only. */
export default function ProjectGlyph({
  slug,
  className,
  animate = false,
}: {
  slug: string;
  className?: string;
  animate?: boolean;
}) {
  const variant = MAP[slug] ?? "pipeline";
  const stroke = "rgba(242,244,247,0.28)";
  const dim = "rgba(242,244,247,0.12)";
  const lime = "#c2f36b";
  const cyan = "#78ddf0";

  return (
    <svg viewBox="0 0 320 220" className={cn("h-full w-full", className)} aria-hidden role="presentation">
      <defs>
        <pattern id={`grid-${slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(242,244,247,0.05)" strokeWidth="0.6" />
        </pattern>
        <linearGradient id={`fade-${slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={lime} stopOpacity="0.14" />
          <stop offset="100%" stopColor={cyan} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <rect width="320" height="220" fill={`url(#grid-${slug})`} />

      {variant === "pipeline" && (
        <g>
          <rect x="18" y="18" width="284" height="184" fill={`url(#fade-${slug})`} opacity="0.5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect
                x={26 + i * 46}
                y={84 + (i % 2) * 12}
                width="30"
                height="46"
                fill="#0b0e12"
                stroke={i === 4 ? lime : stroke}
                strokeWidth="0.8"
              />
              <line x1={38 + i * 46} y1={92 + (i % 2) * 12} x2={48 + i * 46} y2={92 + (i % 2) * 12} stroke={i === 4 ? lime : dim} strokeWidth="1" />
              <line x1={38 + i * 46} y1={100 + (i % 2) * 12} x2={52 + i * 46} y2={100 + (i % 2) * 12} stroke={dim} strokeWidth="1" />
              {i < 5 && (
                <line
                  x1={56 + i * 46}
                  y1={107 + (i % 2) * 12}
                  x2={72 + i * 46}
                  y2={107 + ((i + 1) % 2) * 12}
                  stroke={lime}
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                  strokeDasharray={animate ? "3 3" : "0"}
                  className={animate ? "animate-dash" : undefined}
                />
              )}
            </g>
          ))}
          <circle cx="258" cy="150" r="2.5" fill={lime} />
          <text x="26" y="196" fill="rgba(242,244,247,0.4)" fontSize="7" fontFamily="monospace" letterSpacing="1.5">
            GUARD · INTENT · POLICY · PLAN · EXECUTE
          </text>
        </g>
      )}

      {variant === "ingest" && (
        <g>
          <rect x="18" y="18" width="284" height="184" stroke={dim} strokeWidth="0.8" fill="none" />
          <path d="M30 46 h44 l10 10 h-54 z" fill="none" stroke={stroke} strokeWidth="0.9" />
          <text x="30" y="72" fill="rgba(242,244,247,0.45)" fontSize="7" fontFamily="monospace">MDS.ZIP</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={104 + i * 50} y="40" width="40" height="7" fill={i < 2 ? lime : "rgba(242,244,247,0.14)"} />
              <rect x={104 + i * 50} y="52" width="40" height="7" fill={i < 1 ? lime : "rgba(242,244,247,0.08)"} />
              <text x={104 + i * 50} y="76" fill="rgba(242,244,247,0.35)" fontSize="6" fontFamily="monospace">{`S${i + 1}`}</text>
            </g>
          ))}
          <line x1="30" y1="120" x2="290" y2="120" stroke={dim} strokeWidth="0.8" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={30 + i * 55} y="136" width="40" height="30" fill="#0b0e12" stroke={i === 1 ? lime : stroke} strokeWidth="0.7" />
          ))}
          <circle cx="272" cy="178" r="3" fill={cyan} />
        </g>
      )}

      {variant === "distributed" && (
        <g>
          <rect x="132" y="92" width="56" height="30" fill="#0b0e12" stroke={lime} strokeWidth="0.9" />
          <text x="146" y="111" fill={lime} fontSize="6.5" fontFamily="monospace">GATEWAY</text>
          {[
            [40, 30],
            [120, 22],
            [200, 26],
            [280, 36],
            [40, 160],
            [120, 170],
            [200, 168],
            [280, 158],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1={160} y1={iy(y)} x2={x} y2={y + 12} stroke={stroke} strokeWidth="0.7" strokeDasharray="2 2" />
              <rect x={x - 22} y={y} width="44" height="24" fill="#0b0e12" stroke={i % 3 === 0 ? cyan : stroke} strokeWidth="0.7" />
            </g>
          ))}
          <line x1="160" y1="122" x2="160" y2="196" stroke={lime} strokeOpacity="0.4" strokeWidth="0.8" />
          <text x="24" y="212" fill="rgba(242,244,247,0.4)" fontSize="7" fontFamily="monospace" letterSpacing="1">ORDER · DISPATCH · TRACK · PAY</text>
        </g>
      )}

      {variant === "vault" && (
        <g>
          <circle cx="160" cy="112" r="52" fill="none" stroke={stroke} strokeWidth="0.9" />
          <circle cx="160" cy="112" r="40" fill="none" stroke={dim} strokeWidth="0.9" strokeDasharray="4 4" />
          <circle cx="160" cy="112" r="14" fill="none" stroke={lime} strokeWidth="0.9" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <g key={a}>
                <line x1={160} y1={112} x2={160 + Math.cos(r) * 52} y2={112 + Math.sin(r) * 52} stroke={dim} strokeWidth="0.7" />
                <circle cx={160 + Math.cos(r) * 52} cy={112 + Math.sin(r) * 52} r="2.4" fill={a % 120 === 0 ? lime : cyan} />
              </g>
            );
          })}
          <rect x="152" y="106" width="16" height="12" fill="#0b0e12" stroke={lime} strokeWidth="0.8" />
          <text x="24" y="200" fill="rgba(242,244,247,0.4)" fontSize="7" fontFamily="monospace" letterSpacing="1">ASSETS · RECIPIENTS · WILLS</text>
        </g>
      )}

      {variant === "inventory" && (
        <g>
          {[0, 1, 2, 3, 4].map((r) => (
            <g key={r}>
              <rect x="24" y={28 + r * 32} width="272" height="24" fill="rgba(242,244,247,0.02)" stroke={dim} strokeWidth="0.6" />
              <rect x="32" y={36 + r * 32} width="28" height="8" fill={`rgba(184,243,107,${0.6 - r * 0.1})`} />
              <rect x="76" y={38 + r * 32} width={90 - r * 10} height="4" fill="rgba(242,244,247,0.2)" />
              <rect x="196" y={36 + r * 32} width="50" height="8" fill="rgba(242,244,247,0.1)" />
              <rect x="262" y={36 + r * 32} width="20" height="8" fill={r < 2 ? lime : "rgba(242,244,247,0.15)"} />
            </g>
          ))}
          <text x="24" y="206" fill="rgba(242,244,247,0.4)" fontSize="7" fontFamily="monospace" letterSpacing="1">SKU · STOCK · ORDER</text>
        </g>
      )}

      {variant === "city" && (
        <g>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const zone = (r < 2 && c < 2) || (r < 2 && c > 3) || (r > 2 && c === 1) || (r > 2 && c > 2);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={28 + c * 52}
                  y={26 + r * 42}
                  width="42"
                  height="32"
                  fill={zone ? "rgba(194,243,107,0.10)" : "rgba(255,255,255,0.02)"}
                  stroke={zone ? lime : dim}
                  strokeWidth={zone ? "0.9" : "0.5"}
                />
              );
            })
          )}
          <path d="M24 20 H296 M24 68 H296 M24 112 H296 M24 194 H296" stroke={dim} strokeWidth="0.6" />
          {[
            [70, 42],
            [176, 84],
            [244, 128],
            [96, 168],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill={i % 2 === 0 ? lime : cyan} />
              <circle cx={x} cy={y} r="7" fill="none" stroke={i % 2 === 0 ? lime : cyan} strokeOpacity="0.35" strokeWidth="0.7" />
            </g>
          ))}
          <text x="28" y="212" fill="rgba(245,247,250,0.4)" fontSize="7" fontFamily="monospace" letterSpacing="1.2">
            PROGRAM · ZONE · SHIFT · WORK · REPORT
          </text>
        </g>
      )}

      {variant === "placeholder" && (
        <g>
          <rect x="18" y="18" width="284" height="184" fill="none" stroke={dim} strokeWidth="0.8" strokeDasharray="5 5" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={38 + i * 84} y={66} width="70" height="52" fill="none" stroke={stroke} strokeWidth="0.7" strokeDasharray="3 3" />
              <line x1={52 + i * 84} y1={82} x2={94 + i * 84} y2={82} stroke={dim} strokeWidth="2" />
              <line x1={52 + i * 84} y1={92} x2={82 + i * 84} y2={92} stroke={dim} strokeWidth="2" />
            </g>
          ))}
          <text x="120" y="150" fill={lime} fontSize="7" fontFamily="monospace" letterSpacing="2">AWAITING CONTENT</text>
          <text x="108" y="164" fill="rgba(242,244,247,0.3)" fontSize="6" fontFamily="monospace">NO VERIFIED SOURCE</text>
        </g>
      )}
    </svg>
  );
}

function iy(y: number) {
  return y < 100 ? 92 : 122;
}
