const fs = require('fs');
const path = require('path');

function makeGarmentSVG(type, color, accentColor) {
  let shape = '';
  if (type === 'jeans') {
    shape = `
      <path d="M 120 100 L 280 100 L 285 130 L 115 130 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <rect x="135" y="96" width="8" height="36" rx="2" fill="${accentColor}" />
      <rect x="196" y="96" width="8" height="36" rx="2" fill="${accentColor}" />
      <rect x="257" y="96" width="8" height="36" rx="2" fill="${accentColor}" />
      <path d="M 115 130 L 105 450 L 185 450 L 195 240 L 205 240 L 215 450 L 295 450 L 285 130 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 125 140 Q 140 180 165 170" stroke="${accentColor}" stroke-width="3" fill="none" />
      <path d="M 275 140 Q 260 180 235 170" stroke="${accentColor}" stroke-width="3" fill="none" />
      <path d="M 200 130 L 200 200 Q 190 215 185 210" stroke="${accentColor}" stroke-width="3" fill="none" />
      <line x1="105" y1="440" x2="185" y2="440" stroke="${accentColor}" stroke-width="3" />
      <line x1="215" y1="440" x2="295" y2="440" stroke="${accentColor}" stroke-width="3" />
    `;
  } else if (type === 'hoodie') {
    shape = `
      <path d="M 160 110 C 160 60 240 60 240 110 Z" fill="${accentColor}" stroke="#1a202c" stroke-width="4" />
      <path d="M 180 110 C 180 80 220 80 220 110 Z" fill="#edf2f7" stroke="#1a202c" stroke-width="3" />
      <path d="M 190 110 Q 190 145 185 155" stroke="#ffffff" stroke-width="3" fill="none" />
      <path d="M 210 110 Q 210 145 215 155" stroke="#ffffff" stroke-width="3" fill="none" />
      <path d="M 140 110 L 60 220 L 95 245 L 140 180 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 260 110 L 340 220 L 305 245 L 260 180 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 140 110 L 260 110 L 265 340 L 135 340 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 165 250 L 235 250 L 245 315 L 155 315 Z" fill="${accentColor}" stroke="#1a202c" stroke-width="3" />
      <rect x="135" y="330" width="130" height="20" rx="3" fill="${accentColor}" stroke="#1a202c" stroke-width="3" />
    `;
  } else if (type === 'kurta' || type === 'kameez') {
    shape = `
      <path d="M 175 95 C 185 85 215 85 225 95 L 220 110 C 210 102 190 102 180 110 Z" fill="${accentColor}" stroke="#1a202c" stroke-width="3" />
      <rect x="194" y="108" width="12" height="85" rx="2" fill="${accentColor}" stroke="#1a202c" stroke-width="2" />
      <circle cx="200" cy="125" r="2.5" fill="#ffffff" />
      <circle cx="200" cy="145" r="2.5" fill="#ffffff" />
      <circle cx="200" cy="165" r="2.5" fill="#ffffff" />
      <circle cx="200" cy="182" r="2.5" fill="#ffffff" />
      <path d="M 140 100 L 70 290 L 105 295 L 145 160 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 260 100 L 330 290 L 295 295 L 255 160 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 140 100 L 260 100 L 275 420 L 125 420 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <line x1="135" y1="330" x2="135" y2="420" stroke="${accentColor}" stroke-width="3" />
      <line x1="265" y1="330" x2="265" y2="420" stroke="${accentColor}" stroke-width="3" />
    `;
  } else if (type === 'jacket') {
    shape = `
      <path d="M 170 100 L 150 90 L 110 130 L 95 170 L 130 185 L 155 150 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 230 100 L 250 90 L 290 130 L 305 170 L 270 185 L 245 150 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 150 90 L 170 100 L 200 115 L 230 100 L 250 90 L 260 130 L 255 400 L 145 400 L 140 130 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 200 115 L 195 400" stroke="${accentColor}" stroke-width="3" />
      <path d="M 180 100 L 185 130" stroke="${accentColor}" stroke-width="3" fill="none" />
      <path d="M 220 100 L 215 130" stroke="${accentColor}" stroke-width="3" fill="none" />
      <rect x="150" y="220" width="30" height="22" rx="3" fill="${accentColor}" stroke="#1a202c" stroke-width="2" />
      <rect x="220" y="220" width="30" height="22" rx="3" fill="${accentColor}" stroke="#1a202c" stroke-width="2" />
      <circle cx="200" cy="140" r="3" fill="${accentColor}" />
      <circle cx="200" cy="165" r="3" fill="${accentColor}" />
      <circle cx="200" cy="190" r="3" fill="${accentColor}" />
    `;
  } else if (type === 'tshirt') {
    shape = `
      <path d="M 165 95 Q 200 120 235 95" stroke="${accentColor}" stroke-width="8" fill="none" stroke-linecap="round" />
      <path d="M 145 95 L 80 155 L 115 185 L 150 145 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 255 95 L 320 155 L 285 185 L 250 145 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <path d="M 145 95 L 255 95 L 260 330 L 140 330 Z" fill="${color}" stroke="#1a202c" stroke-width="4" />
      <rect x="175" y="160" width="50" height="26" rx="4" fill="${accentColor}" opacity="0.6" />
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="800" height="1000">
  <defs>
    <radialGradient id="bg" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </radialGradient>
    <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#0f172a" flood-opacity="0.18" />
    </filter>
  </defs>
  <rect width="400" height="500" fill="url(#bg)" />
  <circle cx="200" cy="45" r="12" fill="none" stroke="#94a3b8" stroke-width="3" />
  <line x1="200" y1="57" x2="200" y2="75" stroke="#94a3b8" stroke-width="3" />
  <g filter="url(#dropShadow)">
    ${shape}
  </g>
</svg>`;
}

const dir = path.resolve(__dirname, 'client/public/products');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const items = [
  // --- Jeans ---
  ['wide_leg_utility_jeans.svg', 'jeans', '#2563eb', '#1e40af'],
  ['washed_wide_leg_jeans.svg', 'jeans', '#60a5fa', '#3b82f6'],
  ['relaxed_skater_jeans.svg', 'jeans', '#1e3a8a', '#172554'],
  ['baggy_blue_denim.svg', 'jeans', '#3b82f6', '#1d4ed8'],
  ['streetwear_cargo_pants.svg', 'jeans', '#475569', '#334155'],

  // --- Shalwar Kameez ---
  ['charcoal_shalwar_kameez.svg', 'kameez', '#334155', '#1e293b'],
  ['classic_white_shalwar_kameez.svg', 'kameez', '#ffffff', '#cbd5e1'],
  ['pure_cotton_white_kameez.svg', 'kameez', '#ffffff', '#e2e8f0'],
  ['everyday_white_suit.svg', 'kameez', '#f8fafc', '#cbd5e1'],
  ['black_shalwar_kameez.svg', 'kameez', '#0f172a', '#1e293b'],
  ['festive_white_kameez.svg', 'kameez', '#ffffff', '#eab308'],

  // --- Kurtas ---
  ['mint_green_kurta.svg', 'kurta', '#86efac', '#4ade80'],
  ['pastel_yellow_kurta.svg', 'kurta', '#fef08a', '#facc15'],
  ['maroon_straight_kurta.svg', 'kurta', '#881337', '#9f1239'],
  ['pink_chikankari_kurta.svg', 'kurta', '#fbcfe8', '#f472b6'],
  ['navy_embroidered_kurta.svg', 'kurta', '#1e3a8a', '#2563eb'],
  ['royal_blue_kurta.svg', 'kurta', '#2563eb', '#3b82f6'],
  ['grey_short_sleeve_kurta.svg', 'kurta', '#94a3b8', '#64748b'],
  ['black_cotton_kurta.svg', 'kurta', '#18181b', '#27272a'],

  // --- Hoodies ---
  ['taupe_oversized_hoodie.svg', 'hoodie', '#a8a29e', '#78716c'],
  ['brown_pullover_hoodie.svg', 'hoodie', '#78350f', '#92400e'],
  ['cloud_white_hoodie.svg', 'hoodie', '#f8fafc', '#e2e8f0'],
  ['midnight_black_hoodie.svg', 'hoodie', '#09090b', '#18181b'],
  ['slogan_back_print_hoodie.svg', 'hoodie', '#18181b', '#27272a'],
  ['charcoal_zero_fuss_hoodie.svg', 'hoodie', '#3f3f46', '#27272a'],
  ['maroon_embroidered_hoodie.svg', 'hoodie', '#881337', '#9f1239'],
  ['lavender_cloud_hoodie.svg', 'hoodie', '#c084fc', '#a855f7'],
  ['neon_graphic_sweatshirt.svg', 'hoodie', '#22c55e', '#16a34a'],
  ['cyberpunk_oversized_hoodie.svg', 'hoodie', '#6366f1', '#4f46e5'],
  ['vibrant_tie_dye_hoodie.svg', 'hoodie', '#ec4899', '#db2777'],
  ['blush_pink_hoodie.svg', 'hoodie', '#f472b6', '#db2777'],

  // --- T-Shirts ---
  ['boxy_white_tee.svg', 'tshirt', '#ffffff', '#cbd5e1'],
  ['back_print_oversized_tee.svg', 'tshirt', '#f8fafc', '#94a3b8'],
  ['retro_badge_white_tee.svg', 'tshirt', '#ffffff', '#cbd5e1'],
  ['black_drop_shoulder_tee.svg', 'tshirt', '#18181b', '#27272a'],
  ['blush_pink_slogan_tee.svg', 'tshirt', '#fbcfe8', '#f472b6'],
  ['pink_oversized_tee.svg', 'tshirt', '#f472b6', '#db2777'],
  ['vintage_acid_wash_tee.svg', 'tshirt', '#52525b', '#3f3f46'],
  ['tshirt_123.svg', 'tshirt', '#e4e4e7', '#a1a1aa'],

  // --- Women ---
  ['emerald_printed_kameez_set.svg', 'kameez', '#059669', '#047857'],
  ['white_cotton_kurti.svg', 'kurta', '#ffffff', '#e2e8f0'],

  // --- Outerwear ---
  ['distressed_denim_jacket.svg', 'jacket', '#3b82f6', '#1d4ed8'],
  ['techwear_windbreaker.svg', 'jacket', '#18181b', '#3f3f46'],
  ['y2k_metallic_puffer_jacket.svg', 'jacket', '#94a3b8', '#64748b']
];

items.forEach(([file, type, color, accent]) => {
  const content = makeGarmentSVG(type, color, accent);
  fs.writeFileSync(path.join(dir, file), content, 'utf8');
});

console.log(`Generated ${items.length} clean, isolated SVGs in client/public/products`);

