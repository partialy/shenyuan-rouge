// High-Definition Graphic Material Asset Library for Roguelike Survivor
// Provides stylized vector/pixel asset images for heroes, monsters, bosses, and items

export interface AssetDefinition {
  id: string;
  name: string;
  svg: string;
}

// Convert raw SVG string to base64 Data URI
function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

// 1. HERO GRAPHIC ASSETS
export const HERO_SVG_TEMPLATES: Record<string, string> = {
  knight: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="kArmor" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="50%" stop-color="#64748b"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="kGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="kCape" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
    <linearGradient id="kBlade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="60%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <filter id="kGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
  <!-- Cape -->
  <path d="M 30 35 Q 20 65 24 85 Q 50 90 70 85 Q 76 65 68 35 Z" fill="url(#kCape)"/>
  <!-- Body Armor -->
  <rect x="34" y="36" width="32" height="34" rx="6" fill="url(#kArmor)" stroke="#1e293b" stroke-width="2"/>
  <!-- Gold Armor Inlay -->
  <path d="M 42 42 L 50 56 L 58 42 L 50 48 Z" fill="url(#kGold)"/>
  <rect x="36" y="60" width="28" height="6" rx="2" fill="url(#kGold)" stroke="#92400e" stroke-width="1.5"/>
  <!-- Pauldrons (Shoulders) -->
  <circle cx="28" cy="40" r="9" fill="url(#kArmor)" stroke="url(#kGold)" stroke-width="2"/>
  <circle cx="72" cy="40" r="9" fill="url(#kArmor)" stroke="url(#kGold)" stroke-width="2"/>
  <!-- Knight Helmet -->
  <rect x="36" y="14" width="28" height="26" rx="7" fill="url(#kArmor)" stroke="#1e293b" stroke-width="2"/>
  <!-- Helmet Crest & Wings -->
  <path d="M 50 6 L 56 16 L 44 16 Z" fill="url(#kGold)"/>
  <path d="M 50 4 L 50 16" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
  <!-- Visor Slit with Cyan Glow -->
  <rect x="40" y="24" width="20" height="5" rx="2" fill="#0f172a"/>
  <rect x="42" y="25" width="16" height="3" rx="1.5" fill="#38bdf8" filter="url(#kGlow)"/>
  <!-- Holy Runic Greatsword -->
  <g transform="translate(18, 2) rotate(15 76 46)">
    <!-- Hilt -->
    <rect x="74" y="58" width="6" height="18" rx="2" fill="#78350f" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="77" cy="78" r="4.5" fill="url(#kGold)"/>
    <rect x="65" y="54" width="24" height="6" rx="2" fill="url(#kGold)" stroke="#92400e" stroke-width="1.5"/>
    <!-- Blade -->
    <path d="M 72 54 L 77 6 L 82 54 Z" fill="url(#kBlade)" stroke="#ffffff" stroke-width="1" filter="url(#kGlow)"/>
    <line x1="77" y1="12" x2="77" y2="52" stroke="#ffffff" stroke-width="1.5"/>
  </g>
  <!-- Armored Greaves -->
  <rect x="36" y="70" width="11" height="20" rx="3" fill="url(#kArmor)" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="53" y="70" width="11" height="20" rx="3" fill="url(#kArmor)" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 33 88 L 47 88 L 47 94 L 31 94 Z" fill="#1e293b"/>
  <path d="M 53 88 L 67 88 L 69 94 L 53 94 Z" fill="#1e293b"/>
</svg>`,

  wizard: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="wRobe" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="70%" stop-color="#b91c1c"/>
      <stop offset="100%" stop-color="#7f1d1d"/>
    </linearGradient>
    <linearGradient id="wGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <linearGradient id="wFlame" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="40%" stop-color="#fb923c"/>
      <stop offset="100%" stop-color="#ef4444"/>
    </linearGradient>
    <filter id="wGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Flowing Wizard Robe -->
  <path d="M 32 36 L 68 36 L 78 88 L 22 88 Z" fill="url(#wRobe)" stroke="#450a0a" stroke-width="2"/>
  <!-- Gold Arcane Inscription on Robe -->
  <path d="M 46 36 L 46 88 M 54 36 L 54 88" stroke="url(#wGold)" stroke-width="2"/>
  <circle cx="50" cy="55" r="5" fill="none" stroke="url(#wGold)" stroke-width="2"/>
  <rect x="22" y="84" width="56" height="5" fill="url(#wGold)"/>
  <!-- Face & Beard/Mantle -->
  <circle cx="50" cy="30" r="12" fill="#fed7aa"/>
  <path d="M 40 32 Q 50 48 60 32 Z" fill="#f8fafc"/>
  <!-- Glowing Fiery Eyes -->
  <circle cx="45" cy="28" r="2.5" fill="#f59e0b"/>
  <circle cx="55" cy="28" r="2.5" fill="#f59e0b"/>
  <!-- Pointed Archmage Hat -->
  <path d="M 22 28 Q 50 18 78 28 Q 50 22 22 28 Z" fill="#991b1b" stroke="url(#wGold)" stroke-width="2"/>
  <path d="M 28 26 Q 50 16 54 2 Q 58 14 70 26 Z" fill="url(#wRobe)" stroke="#7f1d1d" stroke-width="2"/>
  <circle cx="54" cy="4" r="4.5" fill="url(#wGold)" filter="url(#wGlow)"/>
  <!-- Spellcaster Fire Staff -->
  <g transform="translate(74, 10)">
    <!-- Wooden Shaft -->
    <rect x="0" y="20" width="5" height="65" rx="2.5" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>
    <circle cx="2.5" cy="18" r="8" fill="url(#wGold)" stroke="#b45309" stroke-width="2"/>
    <!-- Swirling Flame Core -->
    <circle cx="2.5" cy="18" r="7" fill="url(#wFlame)" filter="url(#wGlow)"/>
    <!-- Flame Sparks -->
    <path d="M 2.5 4 Q -6 12 2.5 18 Q 10 12 2.5 4 Z" fill="#fef08a" filter="url(#wGlow)"/>
  </g>
</svg>`,

  ninja: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="nSuit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="60%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="nScarf" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="50%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="nBlade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a7f3d0"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <filter id="nGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Shadow Silhouette -->
  <!-- Legs -->
  <rect x="34" y="68" width="12" height="24" rx="4" fill="url(#nSuit)" stroke="#0f172a" stroke-width="1.5"/>
  <rect x="54" y="68" width="12" height="24" rx="4" fill="url(#nSuit)" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Torso & Straps -->
  <rect x="32" y="36" width="36" height="34" rx="7" fill="url(#nSuit)" stroke="#0f172a" stroke-width="2"/>
  <line x1="34" y1="38" x2="66" y2="68" stroke="#047857" stroke-width="3"/>
  <line x1="66" y1="38" x2="34" y2="68" stroke="#047857" stroke-width="3"/>
  <!-- Masked Head -->
  <circle cx="50" cy="24" r="14" fill="url(#nSuit)" stroke="#0f172a" stroke-width="2"/>
  <rect x="38" y="20" width="24" height="7" rx="2" fill="#020617"/>
  <!-- Glowing Emerald Eyes -->
  <circle cx="44" cy="23.5" r="2.5" fill="#34d399" filter="url(#nGlow)"/>
  <circle cx="56" cy="23.5" r="2.5" fill="#34d399" filter="url(#nGlow)"/>
  <!-- Flowing Emerald Shinobi Scarf -->
  <path d="M 34 32 Q 50 38 66 32 Q 85 45 92 65 Q 82 52 66 40 Q 50 44 34 34 Z" fill="url(#nScarf)" filter="url(#nGlow)"/>
  <!-- Dual Ninjato Katanas on Back & Hand -->
  <g transform="translate(10, 8) rotate(-25 30 30)">
    <line x1="20" y1="5" x2="20" y2="75" stroke="#cbd5e1" stroke-width="3"/>
    <line x1="20" y1="5" x2="20" y2="75" stroke="#34d399" stroke-width="1.5" filter="url(#nGlow)"/>
    <rect x="16" y="55" width="8" height="4" fill="#0f172a"/>
    <rect x="18" y="59" width="4" height="16" fill="#10b981"/>
  </g>
</svg>`,

  paladin: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="pGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="40%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>
    <linearGradient id="pWhite" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="60%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <filter id="pHaloGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Golden Radiant Halo -->
  <ellipse cx="50" cy="12" rx="22" ry="7" fill="none" stroke="url(#pGold)" stroke-width="3.5" filter="url(#pHaloGlow)"/>
  <!-- Winged Shoulder Pauldrons -->
  <path d="M 20 38 Q 30 25 40 40 L 30 52 Z" fill="url(#pGold)" stroke="#78350f" stroke-width="1.5"/>
  <path d="M 80 38 Q 70 25 60 40 L 70 52 Z" fill="url(#pGold)" stroke="#78350f" stroke-width="1.5"/>
  <!-- Torso Plate -->
  <rect x="34" y="34" width="32" height="36" rx="6" fill="url(#pWhite)" stroke="#475569" stroke-width="2"/>
  <!-- Golden Sun Cross Crest -->
  <circle cx="50" cy="50" r="8" fill="url(#pGold)"/>
  <path d="M 50 38 L 50 62 M 38 50 L 62 50" stroke="#ffffff" stroke-width="3"/>
  <!-- Head & Circlet -->
  <circle cx="50" cy="24" r="11" fill="#fde68a"/>
  <rect x="40" y="16" width="20" height="4" rx="2" fill="url(#pGold)"/>
  <!-- Glowing Divine Eyes -->
  <circle cx="46" cy="23" r="2" fill="#0284c7"/>
  <circle cx="54" cy="23" r="2" fill="#0284c7"/>
  <!-- Divine Aegis Shield -->
  <g transform="translate(10, 36)">
    <path d="M 4 4 L 24 4 L 20 32 L 14 38 L 8 32 Z" fill="url(#pGold)" stroke="#ffffff" stroke-width="2" filter="url(#pHaloGlow)"/>
    <circle cx="14" cy="18" r="5" fill="#38bdf8"/>
  </g>
  <!-- Legs -->
  <rect x="36" y="70" width="11" height="22" rx="3" fill="url(#pWhite)" stroke="#475569" stroke-width="1.5"/>
  <rect x="53" y="70" width="11" height="22" rx="3" fill="url(#pWhite)" stroke="#475569" stroke-width="1.5"/>
</svg>`,

  necro: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="ncPurple" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9333ea"/>
      <stop offset="60%" stop-color="#581c87"/>
      <stop offset="100%" stop-color="#3b0764"/>
    </linearGradient>
    <linearGradient id="ncSoul" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e9d5ff"/>
      <stop offset="50%" stop-color="#c084fc"/>
      <stop offset="100%" stop-color="#7e22ce"/>
    </linearGradient>
    <filter id="ncGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Flowing Gothic Shroud -->
  <path d="M 30 34 Q 50 32 70 34 L 84 90 L 16 90 Z" fill="url(#ncPurple)" stroke="#1e1b4b" stroke-width="2"/>
  <!-- Soul Orbs floating around -->
  <circle cx="20" cy="40" r="5" fill="url(#ncSoul)" filter="url(#ncGlow)"/>
  <circle cx="80" cy="48" r="4" fill="url(#ncSoul)" filter="url(#ncGlow)"/>
  <circle cx="30" cy="20" r="3.5" fill="url(#ncSoul)" filter="url(#ncGlow)"/>
  <!-- Dark Hood -->
  <path d="M 32 30 Q 50 8 68 30 Q 72 45 50 45 Q 28 45 32 30 Z" fill="#2e1065" stroke="#1e1b4b" stroke-width="2"/>
  <!-- Void Face & Glowing Violet Soul Eyes -->
  <ellipse cx="50" cy="30" rx="10" ry="8" fill="#090514"/>
  <circle cx="46" cy="29" r="2.5" fill="#d8b4fe" filter="url(#ncGlow)"/>
  <circle cx="54" cy="29" r="2.5" fill="#d8b4fe" filter="url(#ncGlow)"/>
  <!-- Crown of Skulls -->
  <path d="M 40 18 L 45 12 L 50 16 L 55 12 L 60 18 Z" fill="#d8b4fe"/>
  <!-- Giant Soul Scythe -->
  <g transform="translate(62, 8)">
    <line x1="8" y1="12" x2="8" y2="86" stroke="#475569" stroke-width="3.5"/>
    <path d="M 8 16 Q 30 4 36 24 Q 24 20 8 26 Z" fill="url(#ncSoul)" stroke="#f3e8ff" stroke-width="1.5" filter="url(#ncGlow)"/>
  </g>
</svg>`
};

// 2. MONSTER GRAPHIC ASSETS (Regular & Elite)
export const ENEMY_SVG_TEMPLATES: Record<string, string> = {
  bat: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="batGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#090514"/>
    </linearGradient>
    <filter id="batGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Wings Left -->
  <path d="M 44 48 Q 25 15 4 32 Q 18 52 28 50 Q 32 64 42 58 Z" fill="url(#batGrad)" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Wings Right -->
  <path d="M 56 48 Q 75 15 96 32 Q 82 52 72 50 Q 68 64 58 58 Z" fill="url(#batGrad)" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Furry Body -->
  <ellipse cx="50" cy="50" rx="12" ry="16" fill="#1e1b4b" stroke="#0f172a" stroke-width="2"/>
  <!-- Pointed Ears -->
  <polygon points="42,36 38,20 46,30" fill="#312e81"/>
  <polygon points="58,36 62,20 54,30" fill="#312e81"/>
  <!-- Glowing Crimson Eyes -->
  <circle cx="45" cy="46" r="3" fill="#ef4444" filter="url(#batGlow)"/>
  <circle cx="55" cy="46" r="3" fill="#ef4444" filter="url(#batGlow)"/>
  <!-- Vampire Fangs -->
  <polygon points="46,55 48,59 47,55" fill="#ffffff"/>
  <polygon points="54,55 52,59 53,55" fill="#ffffff"/>
</svg>`,

  skeleton: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="skBone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="70%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <filter id="skGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Ribcage and Spine -->
  <rect x="47" y="44" width="6" height="28" fill="url(#skBone)"/>
  <path d="M 34 50 Q 50 56 66 50 M 36 58 Q 50 64 64 58 M 38 66 Q 50 72 62 66" stroke="url(#skBone)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <!-- Skull -->
  <path d="M 32 30 C 32 16 68 16 68 30 C 68 38 62 44 58 44 L 42 44 C 38 44 32 38 32 30 Z" fill="url(#skBone)" stroke="#475569" stroke-width="2"/>
  <!-- Eye Sockets with Ice Blue Flame -->
  <ellipse cx="43" cy="28" rx="4.5" ry="5.5" fill="#0f172a"/>
  <ellipse cx="57" cy="28" rx="4.5" ry="5.5" fill="#0f172a"/>
  <circle cx="43" cy="28" r="2.5" fill="#38bdf8" filter="url(#skGlow)"/>
  <circle cx="57" cy="28" r="2.5" fill="#38bdf8" filter="url(#skGlow)"/>
  <!-- Nose and Teeth -->
  <polygon points="50,33 48,37 52,37" fill="#0f172a"/>
  <rect x="43" y="40" width="14" height="4" fill="#475569"/>
  <line x1="46" y1="40" x2="46" y2="44" stroke="#ffffff" stroke-width="1.5"/>
  <line x1="50" y1="40" x2="50" y2="44" stroke="#ffffff" stroke-width="1.5"/>
  <line x1="54" y1="40" x2="54" y2="44" stroke="#ffffff" stroke-width="1.5"/>
  <!-- Rusty Scimitar Weapon -->
  <g transform="translate(68, 38) rotate(20)">
    <path d="M 4 20 Q 14 0 24 -8 Q 18 10 10 24 Z" fill="#94a3b8" stroke="#78350f" stroke-width="1.5"/>
    <rect x="2" y="22" width="6" height="12" fill="#451a03"/>
  </g>
  <!-- Leg Bones -->
  <line x1="42" y1="72" x2="38" y2="94" stroke="url(#skBone)" stroke-width="4"/>
  <line x1="58" y1="72" x2="62" y2="94" stroke="url(#skBone)" stroke-width="4"/>
</svg>`,

  zombie: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="zSkin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4ade80"/>
      <stop offset="60%" stop-color="#16a34a"/>
      <stop offset="100%" stop-color="#14532d"/>
    </linearGradient>
    <filter id="zGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Tattered Rags Body -->
  <rect x="32" y="38" width="36" height="34" rx="6" fill="#3f3f46" stroke="#18181b" stroke-width="2"/>
  <path d="M 32 68 L 38 76 L 44 68 L 50 76 L 56 68 L 62 76 L 68 68 Z" fill="#3f3f46"/>
  <!-- Rotting Green Head -->
  <rect x="34" y="16" width="32" height="26" rx="8" fill="url(#zSkin)" stroke="#14532d" stroke-width="2"/>
  <!-- Exposed Brain/Bone Patch -->
  <circle cx="56" cy="18" r="5" fill="#f43f5e"/>
  <!-- Glowing Mutated Eyes -->
  <circle cx="44" cy="26" r="3.5" fill="#facc15" filter="url(#zGlow)"/>
  <circle cx="56" cy="28" r="2.5" fill="#facc15" filter="url(#zGlow)"/>
  <!-- Stitched Mouth -->
  <line x1="42" y1="36" x2="58" y2="34" stroke="#052e16" stroke-width="2"/>
  <line x1="46" y1="33" x2="46" y2="37" stroke="#052e16" stroke-width="1.5"/>
  <line x1="52" y1="33" x2="52" y2="37" stroke="#052e16" stroke-width="1.5"/>
  <!-- Reaching Zombie Arms -->
  <rect x="14" y="44" width="22" height="8" rx="3" fill="url(#zSkin)" stroke="#14532d" stroke-width="1.5"/>
  <rect x="64" y="44" width="22" height="8" rx="3" fill="url(#zSkin)" stroke="#14532d" stroke-width="1.5"/>
  <!-- Legs -->
  <rect x="36" y="74" width="10" height="20" rx="3" fill="url(#zSkin)"/>
  <rect x="54" y="74" width="10" height="20" rx="3" fill="url(#zSkin)"/>
</svg>`,

  orc: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="orcSkin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f87171"/>
      <stop offset="60%" stop-color="#dc2626"/>
      <stop offset="100%" stop-color="#7f1d1d"/>
    </linearGradient>
    <linearGradient id="orcHorn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#a16207"/>
    </linearGradient>
  </defs>
  <!-- Massive Muscular Torso -->
  <rect x="24" y="32" width="52" height="42" rx="10" fill="url(#orcSkin)" stroke="#450a0a" stroke-width="2.5"/>
  <!-- Spiked Iron Harness -->
  <line x1="28" y1="36" x2="72" y2="70" stroke="#18181b" stroke-width="5"/>
  <line x1="72" y1="36" x2="28" y2="70" stroke="#18181b" stroke-width="5"/>
  <circle cx="50" cy="53" r="5" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
  <!-- Orc Horned Head -->
  <rect x="32" y="14" width="36" height="26" rx="8" fill="url(#orcSkin)" stroke="#450a0a" stroke-width="2"/>
  <!-- Huge Horns -->
  <path d="M 32 20 Q 14 12 18 0 Q 28 8 34 16 Z" fill="url(#orcHorn)" stroke="#451a03" stroke-width="1.5"/>
  <path d="M 68 20 Q 86 12 82 0 Q 72 8 66 16 Z" fill="url(#orcHorn)" stroke="#451a03" stroke-width="1.5"/>
  <!-- Glowing Fierce Eyes -->
  <circle cx="44" cy="22" r="3" fill="#facc15"/>
  <circle cx="56" cy="22" r="3" fill="#facc15"/>
  <!-- Tusks protruding upward -->
  <polygon points="40,36 43,26 46,36" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
  <polygon points="60,36 57,26 54,36" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
  <!-- Spiked War Mace in Hand -->
  <g transform="translate(74, 18) rotate(25)">
    <rect x="4" y="24" width="6" height="48" rx="2" fill="#78350f"/>
    <circle cx="7" cy="18" r="12" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <polygon points="7,4 3,12 11,12" fill="#e2e8f0"/>
    <polygon points="7,32 3,24 11,24" fill="#e2e8f0"/>
    <polygon points="-7,18 1,14 1,22" fill="#e2e8f0"/>
    <polygon points="21,18 13,14 13,22" fill="#e2e8f0"/>
  </g>
</svg>`,

  necromancer: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="cultistRobe" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6b21a8"/>
      <stop offset="70%" stop-color="#3b0764"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <filter id="cultistGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Deep Purple Robe -->
  <path d="M 28 32 L 72 32 L 80 90 L 20 90 Z" fill="url(#cultistRobe)" stroke="#1e1b4b" stroke-width="2"/>
  <!-- Cultist Hood -->
  <path d="M 26 30 Q 50 4 74 30 Q 64 48 50 48 Q 36 48 26 30 Z" fill="#2e1065" stroke="#1e1b4b" stroke-width="2"/>
  <!-- Void Face with Emerald Cursed Eyes -->
  <ellipse cx="50" cy="30" rx="10" ry="8" fill="#020617"/>
  <circle cx="45" cy="30" r="3" fill="#22c55e" filter="url(#cultistGlow)"/>
  <circle cx="55" cy="30" r="3" fill="#22c55e" filter="url(#cultistGlow)"/>
  <!-- Necrotic Skull Staff -->
  <g transform="translate(74, 8)">
    <rect x="2" y="24" width="4" height="66" fill="#78350f"/>
    <!-- Glowing Green Skull -->
    <circle cx="4" cy="18" r="8" fill="#e2e8f0" stroke="#22c55e" stroke-width="2" filter="url(#cultistGlow)"/>
    <circle cx="1.5" cy="16" r="2" fill="#22c55e"/>
    <circle cx="6.5" cy="16" r="2" fill="#22c55e"/>
  </g>
</svg>`,

  ghost: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="ghostGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.9"/>
      <stop offset="70%" stop-color="#38bdf8" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0.1"/>
    </linearGradient>
    <filter id="ghostGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Floating Ethereal Spectral Wisp -->
  <path d="M 28 40 C 28 16 72 16 72 40 C 72 65 82 82 72 88 C 64 82 56 92 50 84 C 44 92 36 82 28 88 C 18 82 28 65 28 40 Z" fill="url(#ghostGrad)" stroke="#e0f2fe" stroke-width="2" filter="url(#ghostGlow)"/>
  <!-- Glowing Soul Eyes -->
  <ellipse cx="42" cy="38" rx="4" ry="6" fill="#0369a1"/>
  <ellipse cx="58" cy="38" rx="4" ry="6" fill="#0369a1"/>
  <circle cx="42" cy="38" r="2.5" fill="#f0f9ff" filter="url(#ghostGlow)"/>
  <circle cx="58" cy="38" r="2.5" fill="#f0f9ff" filter="url(#ghostGlow)"/>
  <ellipse cx="50" cy="50" rx="4" ry="6" fill="#0369a1"/>
</svg>`
};

// 3. EPIC BOSS GRAPHIC ASSETS
export const BOSS_SVG_TEMPLATES: Record<string, string> = {
  vampire_lord: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="vCape" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="50%" stop-color="#991b1b"/>
      <stop offset="100%" stop-color="#450a0a"/>
    </linearGradient>
    <linearGradient id="vGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#ca8a04"/>
    </linearGradient>
    <filter id="vGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Grand Vampire High-Collar Cape -->
  <path d="M 20 25 L 60 45 L 100 25 L 110 105 Q 60 118 10 105 Z" fill="url(#vCape)" stroke="#7f1d1d" stroke-width="2"/>
  <path d="M 28 28 L 60 52 L 92 28 L 98 100 Q 60 110 22 100 Z" fill="#090514"/>
  <!-- Royal Gothic Vestments -->
  <rect x="42" y="44" width="36" height="46" rx="6" fill="#18181b" stroke="url(#vGold)" stroke-width="2"/>
  <!-- Crimson Gem Brooch & Gold Chains -->
  <circle cx="60" cy="52" r="5" fill="#ef4444" stroke="url(#vGold)" stroke-width="2" filter="url(#vGlow)"/>
  <path d="M 46 62 Q 60 70 74 62" stroke="url(#vGold)" stroke-width="2" fill="none"/>
  <!-- Aristocratic Pale Head -->
  <rect x="46" y="20" width="28" height="26" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
  <!-- Blood-Red Glowing Vampire Eyes -->
  <circle cx="53" cy="30" r="3" fill="#dc2626" filter="url(#vGlow)"/>
  <circle cx="67" cy="30" r="3" fill="#dc2626" filter="url(#vGlow)"/>
  <!-- Vampire Fangs & Smirk -->
  <path d="M 54 39 Q 60 43 66 39" stroke="#7f1d1d" stroke-width="1.5" fill="none"/>
  <polygon points="55,39 57,44 58,39" fill="#ffffff"/>
  <polygon points="65,39 63,44 62,39" fill="#ffffff"/>
  <!-- Blood Lord Crown -->
  <polygon points="46,20 52,10 60,16 68,10 74,20" fill="url(#vGold)" stroke="#78350f" stroke-width="1.5"/>
  <!-- Blood Orbs circling boss -->
  <circle cx="22" cy="55" r="6" fill="#ef4444" filter="url(#vGlow)"/>
  <circle cx="98" cy="55" r="6" fill="#ef4444" filter="url(#vGlow)"/>
</svg>`,

  abyssal_dragon: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" width="140" height="140">
  <defs>
    <linearGradient id="drgScale" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4338ca"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="drgFire" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </linearGradient>
    <filter id="drgGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Massive Spiked Void Dragon Wings -->
  <path d="M 60 55 Q 25 15 4 38 Q 20 65 32 75 Q 48 95 62 80 Z" fill="url(#drgScale)" stroke="#6366f1" stroke-width="2.5"/>
  <path d="M 80 55 Q 115 15 136 38 Q 120 65 108 75 Q 92 95 78 80 Z" fill="url(#drgScale)" stroke="#6366f1" stroke-width="2.5"/>
  <!-- Wing Finger Spikes -->
  <polygon points="4,38 12,28 16,38" fill="#e0e7ff"/>
  <polygon points="136,38 128,28 124,38" fill="#e0e7ff"/>
  <!-- Wyrm Body & Scales -->
  <ellipse cx="70" cy="72" rx="26" ry="34" fill="url(#drgScale)" stroke="#312e81" stroke-width="3"/>
  <!-- Spiked Armored Underbelly -->
  <path d="M 58 55 Q 70 60 82 55 L 80 95 Q 70 102 60 95 Z" fill="#312e81" stroke="#6366f1" stroke-width="1.5"/>
  <!-- Fierce Dragon Head & Massive Horns -->
  <path d="M 52 38 L 70 16 L 88 38 L 82 56 L 58 56 Z" fill="url(#drgScale)" stroke="#4338ca" stroke-width="2.5"/>
  <!-- Ancient Crown Horns -->
  <path d="M 56 24 Q 38 6 42 -4 Q 54 8 60 18 Z" fill="#6366f1" stroke="#e0e7ff" stroke-width="1.5"/>
  <path d="M 84 24 Q 102 6 98 -4 Q 86 8 80 18 Z" fill="#6366f1" stroke="#e0e7ff" stroke-width="1.5"/>
  <!-- Burning Molten Void Eyes -->
  <ellipse cx="62" cy="36" rx="3.5" ry="4.5" fill="#f97316" filter="url(#drgGlow)"/>
  <ellipse cx="78" cy="36" rx="3.5" ry="4.5" fill="#f97316" filter="url(#drgGlow)"/>
  <!-- Hellfire Breath Sparks from Maw -->
  <path d="M 64 52 Q 70 56 76 52 Q 70 64 64 52 Z" fill="url(#drgFire)" filter="url(#drgGlow)"/>
</svg>`,

  lich_king: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130" width="130" height="130">
  <defs>
    <linearGradient id="lFrost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
    <linearGradient id="lRobe" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3b0764"/>
      <stop offset="60%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <filter id="lGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Frost Shroud Robe -->
  <path d="M 36 42 L 94 42 L 108 115 L 22 115 Z" fill="url(#lRobe)" stroke="#0284c7" stroke-width="2.5"/>
  <!-- Floating Frozen Necrotic Soul Orbs Orbiting -->
  <circle cx="18" cy="50" r="7" fill="url(#lFrost)" filter="url(#lGlow)"/>
  <circle cx="112" cy="50" r="7" fill="url(#lFrost)" filter="url(#lGlow)"/>
  <circle cx="65" cy="118" r="8" fill="url(#lFrost)" filter="url(#lGlow)"/>
  <!-- Spiked Pauldrons -->
  <polygon points="26,45 14,30 36,36" fill="#334155" stroke="url(#lFrost)" stroke-width="2"/>
  <polygon points="104,45 116,30 94,36" fill="#334155" stroke="url(#lFrost)" stroke-width="2"/>
  <!-- Ancient Lich Skull -->
  <path d="M 44 26 C 44 12 86 12 86 26 C 86 36 78 44 72 44 L 58 44 C 52 44 44 36 44 26 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
  <!-- Spiked Crown of Domination -->
  <polygon points="42,22 48,4 56,14 65,0 74,14 82,4 88,22" fill="#1e293b" stroke="url(#lFrost)" stroke-width="2.5"/>
  <circle cx="65" cy="12" r="3" fill="#38bdf8" filter="url(#lGlow)"/>
  <!-- Frigid Glowing Cyan Eye Flames -->
  <ellipse cx="56" cy="28" rx="4.5" ry="6" fill="#020617"/>
  <ellipse cx="74" cy="28" rx="4.5" ry="6" fill="#020617"/>
  <circle cx="56" cy="28" r="3" fill="#38bdf8" filter="url(#lGlow)"/>
  <circle cx="74" cy="28" r="3" fill="#38bdf8" filter="url(#lGlow)"/>
  <!-- Spectral Ribcage Glow -->
  <circle cx="65" cy="65" r="10" fill="url(#lFrost)" opacity="0.4" filter="url(#lGlow)"/>
</svg>`
};

// 4. ITEM & CHEST GRAPHIC ASSETS
export const ITEM_SVG_TEMPLATES: Record<string, string> = {
  chest: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="chGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="40%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>
    <linearGradient id="chWood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#92400e"/>
      <stop offset="100%" stop-color="#451a03"/>
    </linearGradient>
    <filter id="chGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <!-- Chest Body -->
  <rect x="18" y="44" width="64" height="42" rx="8" fill="url(#chWood)" stroke="#1c1917" stroke-width="3"/>
  <!-- Gold Bands -->
  <rect x="18" y="44" width="64" height="6" fill="url(#chGold)"/>
  <rect x="18" y="80" width="64" height="6" fill="url(#chGold)"/>
  <rect x="28" y="44" width="8" height="42" fill="url(#chGold)"/>
  <rect x="64" y="44" width="8" height="42" fill="url(#chGold)"/>
  <!-- Domed Chest Lid -->
  <path d="M 16 44 C 16 22 84 22 84 44 Z" fill="url(#chWood)" stroke="#1c1917" stroke-width="3"/>
  <path d="M 16 40 C 16 22 84 22 84 40 Z" fill="none" stroke="url(#chGold)" stroke-width="5"/>
  <!-- Golden Keyhole Lock & Radiant Glow -->
  <circle cx="50" cy="56" r="10" fill="url(#chGold)" stroke="#78350f" stroke-width="2" filter="url(#chGlow)"/>
  <circle cx="50" cy="54" r="3.5" fill="#1c1917"/>
  <polygon points="48,55 52,55 51,61 49,61" fill="#1c1917"/>
  <!-- Sparkling Magic Stars -->
  <polygon points="50,14 52,22 60,24 52,26 50,34 48,26 40,24 48,22" fill="#fef08a" filter="url(#chGlow)"/>
</svg>`,

  exp_blue: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <defs>
    <linearGradient id="gemBlue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <filter id="gemGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <polygon points="30,6 52,30 30,54 8,30" fill="url(#gemBlue)" stroke="#ffffff" stroke-width="2" filter="url(#gemGlow)"/>
  <polygon points="30,12 44,30 30,48 16,30" fill="#38bdf8" opacity="0.6"/>
  <polygon points="30,12 36,30 30,38 24,30" fill="#ffffff" opacity="0.8"/>
</svg>`,

  exp_green: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <defs>
    <linearGradient id="gemGreen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#4ade80"/>
      <stop offset="100%" stop-color="#15803d"/>
    </linearGradient>
    <filter id="gemGlowG" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <polygon points="30,4 54,30 30,56 6,30" fill="url(#gemGreen)" stroke="#ffffff" stroke-width="2" filter="url(#gemGlowG)"/>
  <polygon points="30,10 46,30 30,50 14,30" fill="#22c55e" opacity="0.6"/>
</svg>`,

  exp_red: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <defs>
    <linearGradient id="gemRed" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#f43f5e"/>
      <stop offset="100%" stop-color="#9f1239"/>
    </linearGradient>
    <filter id="gemGlowR" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <polygon points="30,2 56,30 30,58 4,30" fill="url(#gemRed)" stroke="#ffffff" stroke-width="2.5" filter="url(#gemGlowR)"/>
  <polygon points="30,8 48,30 30,52 12,30" fill="#e11d48" opacity="0.6"/>
</svg>`,

  gold: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <defs>
    <linearGradient id="goldCoin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>
    <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.5" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <circle cx="30" cy="30" r="24" fill="url(#goldCoin)" stroke="#fef08a" stroke-width="2.5" filter="url(#goldGlow)"/>
  <circle cx="30" cy="30" r="18" fill="none" stroke="#78350f" stroke-width="2" stroke-dasharray="3,2"/>
  <polygon points="30,16 34,24 43,26 36,32 38,41 30,36 22,41 24,32 17,26 26,24" fill="#fef08a"/>
</svg>`,

  health: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <defs>
    <linearGradient id="potGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fda4af"/>
      <stop offset="40%" stop-color="#f43f5e"/>
      <stop offset="100%" stop-color="#881337"/>
    </linearGradient>
    <filter id="potGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.5" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <circle cx="30" cy="36" r="18" fill="url(#potGrad)" stroke="#ffffff" stroke-width="2" filter="url(#potGlow)"/>
  <rect x="24" y="10" width="12" height="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <rect x="22" y="6" width="16" height="6" rx="2" fill="#78350f"/>
  <!-- White Medical Cross -->
  <rect x="27" y="28" width="6" height="16" fill="#ffffff" rx="1"/>
  <rect x="22" y="33" width="16" height="6" fill="#ffffff" rx="1"/>
</svg>`
};

// 5. Pre-rendered Base64 Data URI dictionary for fast UI usage (<img src={...} />)
export const GAME_ASSETS: Record<string, string> = {
  // Heroes
  knight: svgToDataUri(HERO_SVG_TEMPLATES.knight),
  wizard: svgToDataUri(HERO_SVG_TEMPLATES.wizard),
  ninja: svgToDataUri(HERO_SVG_TEMPLATES.ninja),
  paladin: svgToDataUri(HERO_SVG_TEMPLATES.paladin),
  necro: svgToDataUri(HERO_SVG_TEMPLATES.necro),

  // Regular Enemies
  bat: svgToDataUri(ENEMY_SVG_TEMPLATES.bat),
  skeleton: svgToDataUri(ENEMY_SVG_TEMPLATES.skeleton),
  zombie: svgToDataUri(ENEMY_SVG_TEMPLATES.zombie),
  orc: svgToDataUri(ENEMY_SVG_TEMPLATES.orc),
  necromancer: svgToDataUri(ENEMY_SVG_TEMPLATES.necromancer),
  ghost: svgToDataUri(ENEMY_SVG_TEMPLATES.ghost),

  // Bosses
  vampire_lord: svgToDataUri(BOSS_SVG_TEMPLATES.vampire_lord),
  abyssal_dragon: svgToDataUri(BOSS_SVG_TEMPLATES.abyssal_dragon),
  lich_king: svgToDataUri(BOSS_SVG_TEMPLATES.lich_king),

  // Items
  chest: svgToDataUri(ITEM_SVG_TEMPLATES.chest),
  exp_blue: svgToDataUri(ITEM_SVG_TEMPLATES.exp_blue),
  exp_green: svgToDataUri(ITEM_SVG_TEMPLATES.exp_green),
  exp_red: svgToDataUri(ITEM_SVG_TEMPLATES.exp_red),
  gold: svgToDataUri(ITEM_SVG_TEMPLATES.gold),
  health: svgToDataUri(ITEM_SVG_TEMPLATES.health)
};

// 6. Preloaded HTMLImageElement Cache for Canvas 60fps Rendering
const imageCache: Map<string, HTMLImageElement> = new Map();

export function preloadGameAssets() {
  if (typeof window === 'undefined') return;

  Object.entries(GAME_ASSETS).forEach(([key, dataUri]) => {
    if (!imageCache.has(key)) {
      const img = new Image();
      img.src = dataUri;
      imageCache.set(key, img);
    }
  });
}

export function getAssetImage(key: string): HTMLImageElement | null {
  if (typeof window === 'undefined') return null;

  let img = imageCache.get(key);
  if (!img) {
    const dataUri = GAME_ASSETS[key];
    if (dataUri) {
      img = new Image();
      img.src = dataUri;
      imageCache.set(key, img);
    }
  }
  return img && img.complete ? img : null;
}

// Auto-run preloader in browser environment
if (typeof window !== 'undefined') {
  preloadGameAssets();
}
