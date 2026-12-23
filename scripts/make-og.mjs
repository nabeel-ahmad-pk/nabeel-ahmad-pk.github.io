import sharp from "sharp";

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="72%" cy="38%" r="55%">
      <stop offset="0%" stop-color="#B8F36B" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#080A0D" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#F2F4F7" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="#080A0D"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <g stroke="#F2F4F7" stroke-opacity="0.16" fill="none">
    <circle cx="905" cy="250" r="150"/>
    <circle cx="905" cy="250" r="108" stroke-opacity="0.10"/>
    <circle cx="905" cy="250" r="58" stroke="#B8F36B" stroke-opacity="0.55"/>
    <path d="M905 100 L1035 250 L905 400 L775 250 Z" stroke="#B8F36B" stroke-opacity="0.22"/>
    <line x1="905" y1="250" x2="1035" y2="250" stroke="#B8F36B" stroke-opacity="0.35"/>
    <line x1="905" y1="250" x2="905" y2="400" stroke="#B8F36B" stroke-opacity="0.35"/>
  </g>
  <circle cx="1035" cy="250" r="5" fill="#B8F36B"/>
  <circle cx="905" cy="400" r="4" fill="#8FE6F2"/>

  <rect x="64" y="60" width="42" height="42" fill="none" stroke="#B8F36B" stroke-opacity="0.6"/>
  <text x="75" y="88" font-family="DejaVu Sans" font-size="17" font-weight="bold" fill="#F2F4F7">NA</text>
  <rect x="100" y="58" width="7" height="7" fill="#B8F36B"/>

  <text x="64" y="160" font-family="DejaVu Sans Mono" font-size="14" letter-spacing="5" fill="#929BA7">SENIOR SOFTWARE ENGINEER</text>
  <text x="64" y="250" font-family="DejaVu Sans" font-size="86" font-weight="bold" letter-spacing="-2" fill="#F2F4F7">NABEEL</text>
  <text x="64" y="336" font-family="DejaVu Sans" font-size="86" font-weight="bold" letter-spacing="-2" fill="#F2F4F7">AHMAD<tspan fill="#B8F36B">.</tspan></text>

  <line x1="64" y1="392" x2="700" y2="392" stroke="#F2F4F7" stroke-opacity="0.14"/>
  <text x="64" y="440" font-family="DejaVu Sans" font-size="23" fill="#F2F4F7" fill-opacity="0.82">Full stack, AI systems, and scalable SaaS platforms.</text>
  <text x="64" y="476" font-family="DejaVu Sans" font-size="23" fill="#F2F4F7" fill-opacity="0.5">Engineered for production.</text>

  <g font-family="DejaVu Sans Mono" font-size="12" letter-spacing="3" fill="#929BA7">
    <text x="64" y="566">REACT</text>
    <text x="150" y="566">NEXT.JS</text>
    <text x="250" y="566">PYTHON</text>
    <text x="345" y="566">DJANGO</text>
    <text x="437" y="566">RAG</text>
    <text x="497" y="566">POSTGRES</text>
    <text x="605" y="566">AWS</text>
  </g>
  <text x="64" y="596" font-family="DejaVu Sans Mono" font-size="11" letter-spacing="2" fill="#B8F36B" fill-opacity="0.75">LAHORE, PAKISTAN — PORTFOLIO 2026</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("app/opengraph-image.png");
console.log("OG image written: app/opengraph-image.png");
