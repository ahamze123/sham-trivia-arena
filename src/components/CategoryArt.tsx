import React from 'react';

interface CategoryArtProps {
  artKey: string;
  className?: string;
}

/**
 * Hand-crafted flat vector cartoon illustrations matching Seen Jeem's signature
 * thick-outline style on soft sky-blue (#cfe2f3) and warm pastel cards.
 */
export const CategoryArt: React.FC<CategoryArtProps> = ({ artKey, className = 'w-full h-full' }) => {
  switch (artKey) {
    /* ==================== BILAD AL-SHAM ARTWORK ==================== */
    case 'syria':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          {/* Umayyad Mosque & Damascene Arch + Jasmine */}
          <rect x="26" y="66" width="108" height="48" rx="4" fill="#fef3c7" stroke="#1e293b" strokeWidth="2.8" />
          <path d="M56 66 C56 38 104 38 104 66 Z" fill="#d97706" stroke="#1e293b" strokeWidth="2.8" />
          {/* 3 Damascene striped arches */}
          <path d="M40 114 V90 Q52 78 64 90 V114 Z" fill="#78350f" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M68 114 V86 Q80 72 92 86 V114 Z" fill="#b45309" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M96 114 V90 Q108 78 120 90 V114 Z" fill="#78350f" stroke="#1e293b" strokeWidth="2.4" />
          {/* Minaret */}
          <rect x="122" y="30" width="14" height="84" rx="2" fill="#fffbeb" stroke="#1e293b" strokeWidth="2.6" />
          <path d="M120 30 L129 14 L138 30 Z" fill="#16a34a" stroke="#1e293b" strokeWidth="2.4" />
          {/* Damascene White Jasmine Flower */}
          <circle cx="34" cy="34" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          <circle cx="44" cy="40" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          <circle cx="24" cy="40" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          <circle cx="34" cy="46" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          <circle cx="34" cy="40" r="5" fill="#facc15" stroke="#1e293b" strokeWidth="1.8" />
        </svg>
      );

    case 'lebanon':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          {/* Mediterranean sea + snow-capped mountain */}
          <path d="M0 100 Q80 90 160 100 L160 130 L0 130 Z" fill="#0284c7" stroke="#1e293b" strokeWidth="2.4" />
          <polygon points="10,100 54,44 98,100" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="54,44 41,62 67,62" fill="#ffffff" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
          {/* Iconic Lebanese Cedar Tree */}
          <rect x="97" y="80" width="12" height="24" rx="2" fill="#78350f" stroke="#1e293b" strokeWidth="2.6" />
          <polygon points="103,20 74,48 132,48" fill="#15803d" stroke="#1e293b" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="103,38 66,68 140,68" fill="#16a34a" stroke="#1e293b" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="103,56 60,86 146,86" fill="#22c55e" stroke="#1e293b" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="28" cy="28" r="11" fill="#fde047" stroke="#1e293b" strokeWidth="2.4" />
        </svg>
      );

    case 'jordan':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fde6d2" />
          {/* Rose-Red Canyon Cliffs + Petra Treasury (Al-Khazneh) */}
          <path d="M0 0 H30 L24 130 H0 Z" fill="#c2410c" stroke="#1e293b" strokeWidth="2.6" />
          <path d="M130 0 H160 V130 H136 Z" fill="#c2410c" stroke="#1e293b" strokeWidth="2.6" />
          {/* Upper Temple */}
          <polygon points="52,48 80,28 108,48" fill="#fb923c" stroke="#1e293b" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="64" y="48" width="32" height="20" fill="#fdba74" stroke="#1e293b" strokeWidth="2.4" />
          {/* Lower Facade & Columns */}
          <rect x="38" y="68" width="84" height="54" fill="#ea580c" stroke="#1e293b" strokeWidth="2.8" />
          <rect x="46" y="74" width="8" height="48" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.2" />
          <rect x="62" y="74" width="8" height="48" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.2" />
          <rect x="90" y="74" width="8" height="48" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.2" />
          <rect x="106" y="74" width="8" height="48" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.2" />
          {/* Treasury Dark Entrance */}
          <rect x="72" y="90" width="16" height="32" fill="#1e293b" />
        </svg>
      );

    case 'palestine':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          {/* Dome of the Rock (Al-Aqsa Jerusalem) */}
          <rect x="28" y="76" width="104" height="40" rx="4" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.8" />
          <rect x="28" y="76" width="104" height="12" fill="#1d4ed8" stroke="#1e293b" strokeWidth="2.4" />
          {/* Golden Dome */}
          <path d="M46 76 C46 28 114 28 114 76 Z" fill="#facc15" stroke="#1e293b" strokeWidth="3" />
          <line x1="80" y1="16" x2="80" y2="30" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="14" r="5" fill="#fde047" stroke="#1e293b" strokeWidth="2.2" />
          {/* Arches */}
          <path d="M44 116 V98 Q52 90 60 98 V116 Z" fill="#0f766e" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M70 116 V96 Q80 86 90 96 V116 Z" fill="#1e293b" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M100 116 V98 Q108 90 116 98 V116 Z" fill="#0f766e" stroke="#1e293b" strokeWidth="2.2" />
          {/* Olive Branch */}
          <path d="M16 42 Q28 30 36 22" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="22" cy="30" rx="6" ry="3.5" transform="rotate(-30 22 30)" fill="#22c55e" stroke="#1e293b" strokeWidth="1.8" />
          <ellipse cx="32" cy="32" rx="6" ry="3.5" transform="rotate(25 32 32)" fill="#22c55e" stroke="#1e293b" strokeWidth="1.8" />
        </svg>
      );

    case 'sham_drama':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          {/* Retro TV with Levantine Tarboosh & Mustache */}
          <rect x="28" y="34" width="104" height="72" rx="14" fill="#991b1b" stroke="#1e293b" strokeWidth="3" />
          <rect x="38" y="44" width="64" height="52" rx="8" fill="#fef3c7" stroke="#1e293b" strokeWidth="2.5" />
          {/* Classic Tarboosh (Fez) + Iconic Bab al-Hara Mustache */}
          <path d="M58 64 L62 49 H78 L82 64 Z" fill="#dc2626" stroke="#1e293b" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M78 51 Q86 54 85 64" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M56 76 Q63 70 70 76 Q77 70 84 76 Q77 82 70 78 Q63 82 56 76 Z" fill="#1e293b" />
          {/* TV Knobs & Antenna */}
          <circle cx="116" cy="58" r="5.5" fill="#fde047" stroke="#1e293b" strokeWidth="2" />
          <circle cx="116" cy="76" r="5.5" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />
          <path d="M68 34 L54 16 M92 34 L106 16" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'sham_slang':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          {/* Fun Chat Bubbles ("شو؟" / "هلق!") */}
          <rect x="24" y="24" width="76" height="44" rx="18" fill="#ff7445" stroke="#1e293b" strokeWidth="3" />
          <polygon points="44,68 34,82 58,68" fill="#ff7445" stroke="#1e293b" strokeWidth="2.6" strokeLinejoin="round" />
          <text x="62" y="53" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="22">شو؟!</text>
          <rect x="60" y="64" width="76" height="42" rx="18" fill="#16a34a" stroke="#1e293b" strokeWidth="3" />
          <polygon points="114,106 126,118 102,106" fill="#16a34a" stroke="#1e293b" strokeWidth="2.6" strokeLinejoin="round" />
          <text x="98" y="92" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="20">ولك</text>
        </svg>
      );

    case 'turkish':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fee2e2" />
          {/* Crimson Banner + Crescent & Star + Dramatic Spotlight */}
          <circle cx="80" cy="65" r="44" fill="#dc2626" stroke="#1e293b" strokeWidth="3" />
          <path d="M84 40 A24 24 0 1 0 84 90 A18 18 0 1 1 84 40 Z" fill="#ffffff" />
          <polygon points="98,55 101,62 109,63 103,68 105,76 98,71 91,76 93,68 87,63 95,62" fill="#fde047" stroke="#1e293b" strokeWidth="1.5" />
        </svg>
      );

    /* ==================== GLOBAL & FUN ARTWORK ==================== */
    case 'landmarks':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M0 104 Q80 94 160 104 L160 130 L0 130 Z" fill="#f59e0b" stroke="#1e293b" strokeWidth="2.4" />
          <polygon points="18,104 54,48 90,104" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="54,48 90,104 68,104" fill="#d97706" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
          <path d="M116 24 L104 104 H112 L116 84 L120 104 H128 Z" fill="#475569" stroke="#1e293b" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="106" y1="68" x2="126" y2="68" stroke="#1e293b" strokeWidth="3" />
          <circle cx="32" cy="28" r="11" fill="#fde047" stroke="#1e293b" strokeWidth="2.4" />
        </svg>
      );

    case 'brands':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M44 36 H94 L126 68 L84 110 L44 70 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="62" cy="54" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2.4" />
          <polygon points="88,62 91,70 100,71 93,76 95,85 88,80 81,85 83,76 76,71 85,70" fill="#fde047" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case 'legends':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M52 30 L34 46 L46 60 L54 54 V104 H106 V54 L114 60 L126 46 L108 30 H92 Q80 42 68 30 Z" fill="#2563eb" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <text x="80" y="84" textAnchor="middle" fill="#fde047" fontWeight="900" fontSize="34">10</text>
        </svg>
      );

    case 'quran':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M35 112 V56 Q80 16 125 56 V112 Z" fill="#e0f2fe" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="4 3" />
          <path d="M46 108 L80 76 L114 108" stroke="#78350f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 108 L80 76 L114 108" stroke="#b45309" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 58 Q57 48 80 62 Q103 48 126 58 L120 90 Q100 80 80 92 Q60 80 40 90 Z" fill="#fffbeb" stroke="#1e293b" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M80 62 V92" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M48 66 H70 M47 74 H70 M90 66 H112 M90 74 H113" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="80" cy="34" r="10" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.4" />
        </svg>
      );

    case 'islamic':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <rect x="34" y="68" width="92" height="44" rx="4" fill="#fef3c7" stroke="#1e293b" strokeWidth="2.8" />
          <path d="M52 68 C52 34 108 34 108 68 Z" fill="#10b981" stroke="#1e293b" strokeWidth="2.8" />
          <path d="M80 28 V42" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="80" cy="24" r="5" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.2" />
          <rect x="26" y="42" width="14" height="70" rx="3" fill="#ffffff" stroke="#1e293b" strokeWidth="2.6" />
          <path d="M25 42 L33 26 L41 42 Z" fill="#059669" stroke="#1e293b" strokeWidth="2.4" />
          <rect x="120" y="42" width="14" height="70" rx="3" fill="#ffffff" stroke="#1e293b" strokeWidth="2.6" />
          <path d="M119 42 L127 26 L135 42 Z" fill="#059669" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M68 112 V88 Q80 74 92 88 V112 Z" fill="#065f46" stroke="#1e293b" strokeWidth="2.6" />
        </svg>
      );

    case 'geography':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <circle cx="80" cy="64" r="42" fill="#38bdf8" stroke="#1e293b" strokeWidth="3" />
          <path d="M54 44 Q70 36 82 48 Q95 56 85 72 Q70 78 60 66 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M98 42 Q112 46 116 62 Q105 72 95 62 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M58 84 Q75 88 86 96 Q70 104 54 94 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M114 34 C114 23 130 23 130 34 C130 43 122 52 122 52 C122 52 114 43 114 34 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="122" cy="34" r="3.5" fill="#ffffff" />
        </svg>
      );

    case 'flags':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <line x1="42" y1="26" x2="42" y2="108" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="44" y="30" width="44" height="28" rx="4" fill="#ef4444" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="44" y="39" width="44" height="10" fill="#ffffff" />
          <rect x="44" y="49" width="44" height="9" fill="#16a34a" />
          <line x1="94" y1="42" x2="94" y2="112" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="96" y="46" width="44" height="28" rx="4" fill="#2563eb" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="118" cy="60" r="7" fill="#fbbf24" />
        </svg>
      );

    case 'riddles':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <rect x="36" y="36" width="54" height="54" rx="12" fill="#f97316" stroke="#1e293b" strokeWidth="2.8" />
          <text x="63" y="72" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="30">؟</text>
          <circle cx="102" cy="58" r="24" fill="#ffffff" fillOpacity="0.85" stroke="#1e293b" strokeWidth="3.5" />
          <circle cx="102" cy="58" r="16" fill="#bae6fd" />
          <line x1="119" y1="76" x2="136" y2="96" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
          <line x1="119" y1="76" x2="136" y2="96" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'music':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <rect x="65" y="24" width="30" height="48" rx="15" fill="#94a3b8" stroke="#1e293b" strokeWidth="3" />
          <path d="M68 40 H92 M68 50 H92 M68 60 H92" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M54 58 C54 78 106 78 106 58" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <line x1="80" y1="74" x2="80" y2="104" stroke="#1e293b" strokeWidth="3.5" />
          <line x1="62" y1="104" x2="98" y2="104" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="48" r="7" fill="#ef4444" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M45 48 V26 L56 22" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="122" cy="44" r="7" fill="#f59e0b" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M129 44 V24 L138 28" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'movies':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <rect x="34" y="48" width="92" height="58" rx="8" fill="#1e293b" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M34 48 L126 48 L120 30 L28 30 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="2.8" />
          <path d="M46 30 L56 48 M70 30 L80 48 M94 30 L104 48" stroke="#1e293b" strokeWidth="6" />
          <polygon points="72,66 72,90 94,78" fill="#fbbf24" />
        </svg>
      );

    case 'marvel':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <circle cx="80" cy="65" r="42" fill="#dc2626" stroke="#1e293b" strokeWidth="3" />
          <circle cx="80" cy="65" r="31" fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="80" cy="65" r="21" fill="#dc2626" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="80" cy="65" r="12" fill="#1d4ed8" stroke="#1e293b" strokeWidth="2.2" />
          <polygon points="80,55 83,62 90,62 84,66 86,73 80,69 74,73 76,66 70,62 77,62" fill="#ffffff" />
        </svg>
      );

    case 'football':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M0 95 H160 V130 H0 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="80" cy="62" r="36" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <polygon points="80,46 92,55 87,70 73,70 68,55" fill="#1e293b" />
          <path d="M80 46 V26 M92 55 L112 49 M87 70 L102 86 M73 70 L58 86 M68 55 L48 49" stroke="#1e293b" strokeWidth="2.6" />
        </svg>
      );

    case 'worldcup':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#d1fae5" />
          <path d="M58 28 H102 L96 64 C94 76 66 76 64 64 Z" fill="#facc15" stroke="#1e293b" strokeWidth="3" />
          <path d="M58 36 C42 36 42 58 60 58" stroke="#1e293b" strokeWidth="3" />
          <path d="M102 36 C118 36 118 58 100 58" stroke="#1e293b" strokeWidth="3" />
          <rect x="73" y="73" width="14" height="20" fill="#eab308" stroke="#1e293b" strokeWidth="2.8" />
          <rect x="56" y="93" width="48" height="14" rx="4" fill="#15803d" stroke="#1e293b" strokeWidth="2.8" />
          <circle cx="80" cy="48" r="8" fill="#fef08a" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case 'sports':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <circle cx="64" cy="66" r="30" fill="#f97316" stroke="#1e293b" strokeWidth="3" />
          <path d="M34 66 H94 M64 36 V96 M43 45 Q64 66 43 87 M85 45 Q64 66 85 87" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="112" cy="76" r="18" fill="#facc15" stroke="#1e293b" strokeWidth="2.8" />
          <path d="M104 34 L112 58 L120 34" fill="#ef4444" stroke="#1e293b" strokeWidth="2.5" />
          <text x="112" y="82" textAnchor="middle" fill="#1e293b" fontWeight="900" fontSize="16">1</text>
        </svg>
      );

    case 'anime':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <ellipse cx="80" cy="74" rx="48" ry="14" fill="#facc15" stroke="#1e293b" strokeWidth="3" />
          <path d="M48 70 C48 38 112 38 112 70 Z" fill="#fde047" stroke="#1e293b" strokeWidth="3" />
          <path d="M48 64 H112 V72 H48 Z" fill="#dc2626" stroke="#1e293b" strokeWidth="2.4" />
          <polygon points="124,24 128,33 138,34 131,40 133,50 124,45 115,50 117,40 110,34 120,33" fill="#f97316" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case 'games':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M44 46 H116 C128 46 136 58 134 74 L130 94 C128 104 116 106 110 96 L100 84 H60 L50 96 C44 106 32 104 30 94 L26 74 C24 58 32 46 44 46 Z" fill="#475569" stroke="#1e293b" strokeWidth="3" />
          <path d="M54 58 V74 M46 66 H62" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="106" cy="60" r="4.5" fill="#22c55e" />
          <circle cx="116" cy="68" r="4.5" fill="#ef4444" />
          <circle cx="106" cy="76" r="4.5" fill="#3b82f6" />
          <circle cx="96" cy="68" r="4.5" fill="#facc15" />
        </svg>
      );

    case 'cars':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M26 84 L38 56 H108 L130 74 L136 88 H26 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 58 L54 44 H98 L110 58 Z" fill="#bae6fd" stroke="#1e293b" strokeWidth="2.8" />
          <circle cx="52" cy="88" r="14" fill="#334155" stroke="#1e293b" strokeWidth="3" />
          <circle cx="52" cy="88" r="6" fill="#e2e8f0" />
          <circle cx="110" cy="88" r="14" fill="#334155" stroke="#1e293b" strokeWidth="3" />
          <circle cx="110" cy="88" r="6" fill="#e2e8f0" />
        </svg>
      );

    case 'food':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#cfe2f3" />
          <path d="M40 62 C40 34 120 34 120 62 Z" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" />
          <rect x="34" y="62" width="92" height="10" rx="5" fill="#22c55e" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="36" y="72" width="88" height="14" rx="6" fill="#78350f" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M40 86 H120 C120 100 112 104 104 104 H56 C48 104 40 100 40 86 Z" fill="#fbbf24" stroke="#1e293b" strokeWidth="3" />
          <circle cx="64" cy="48" r="2.5" fill="#fef3c7" />
          <circle cx="84" cy="44" r="2.5" fill="#fef3c7" />
          <circle cx="100" cy="50" r="2.5" fill="#fef3c7" />
        </svg>
      );

    case 'ramadan':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#1e293b" />
          <path d="M80 14 V28" stroke="#fbbf24" strokeWidth="3" />
          <path d="M62 38 L80 24 L98 38 Z" fill="#f59e0b" stroke="#fef3c7" strokeWidth="2" />
          <rect x="60" y="38" width="40" height="52" rx="6" fill="#fbbf24" stroke="#fef3c7" strokeWidth="2.5" />
          <rect x="68" y="46" width="24" height="36" rx="12" fill="#fef9c3" />
          <path d="M56 90 H104 L98 104 H62 Z" fill="#d97706" stroke="#fef3c7" strokeWidth="2" />
          <path d="M126 30 A14 14 0 1 0 136 52 A11 11 0 1 1 126 30 Z" fill="#fde047" />
          <circle cx="34" cy="36" r="3" fill="#fde047" />
          <circle cx="42" cy="56" r="2" fill="#fef08a" />
        </svg>
      );

    /* ==================== FUN KIDS ARTWORK ==================== */
    case 'kids_animals':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <circle cx="80" cy="64" r="38" fill="#ea580c" stroke="#1e293b" strokeWidth="3" />
          <circle cx="80" cy="64" r="26" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.8" />
          <circle cx="70" cy="58" r="3.5" fill="#1e293b" />
          <circle cx="90" cy="58" r="3.5" fill="#1e293b" />
          <polygon points="80,66 74,72 86,72" fill="#78350f" />
          <path d="M72 78 Q80 84 88 78" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'kids_cartoon':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <rect x="44" y="58" width="72" height="48" rx="4" fill="#a855f7" stroke="#1e293b" strokeWidth="2.8" />
          <rect x="38" y="42" width="18" height="64" fill="#ec4899" stroke="#1e293b" strokeWidth="2.6" />
          <path d="M36 42 L47 22 L58 42 Z" fill="#3b82f6" stroke="#1e293b" strokeWidth="2.4" />
          <rect x="104" y="42" width="18" height="64" fill="#ec4899" stroke="#1e293b" strokeWidth="2.6" />
          <path d="M102 42 L113 22 L124 42 Z" fill="#3b82f6" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M68 106 V82 Q80 68 92 82 V106 Z" fill="#fde047" stroke="#1e293b" strokeWidth="2.6" />
        </svg>
      );

    case 'kids_colors':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <path
            d="M80 24 C44 24 24 46 28 74 C31 96 54 108 78 106 C92 105 94 94 90 86 C86 78 96 72 106 76 C122 82 136 68 134 50 C131 32 108 24 80 24 Z"
            fill="#fed7aa"
            stroke="#1e293b"
            strokeWidth="3"
          />
          <circle cx="54" cy="52" r="9" fill="#ef4444" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="78" cy="42" r="9" fill="#facc15" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="104" cy="48" r="9" fill="#3b82f6" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="52" cy="76" r="9" fill="#22c55e" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="74" cy="88" r="8" fill="#a855f7" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="114" cy="66" r="6" fill="#fef3c7" stroke="#1e293b" strokeWidth="2.2" />
        </svg>
      );

    case 'kids_reverse':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <circle cx="80" cy="65" r="38" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <path d="M56 54 H104 L94 44" stroke="#f97316" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M104 76 H56 L66 86" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'kids_garden':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#dcfce7" />
          <path d="M0 98 Q80 86 160 98 L160 130 L0 130 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="126" cy="28" r="14" fill="#facc15" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="76" y1="64" x2="76" y2="104" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
          <circle cx="76" cy="40" r="12" fill="#f43f5e" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="94" cy="54" r="12" fill="#f43f5e" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="58" cy="54" r="12" fill="#f43f5e" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="65" cy="70" r="12" fill="#f43f5e" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="87" cy="70" r="12" fill="#f43f5e" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="76" cy="56" r="12" fill="#fde047" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );

    case 'kids_football':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <path d="M0 94 H160 V130 H0 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="80" cy="62" r="34" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <polygon points="80,47 91,56 87,69 73,69 69,56" fill="#2563eb" stroke="#1e293b" strokeWidth="2" />
          <path d="M80 47 V28 M91 56 L110 50 M87 69 L100 84 M73 69 L60 84 M69 56 L50 50" stroke="#1e293b" strokeWidth="2.5" />
          <polygon points="126,20 129,28 138,29 131,34 133,43 126,38 119,43 121,34 114,29 123,28" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case 'kids_vehicles':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <path d="M72 22 C86 22 96 42 96 68 H64 C64 42 74 22 80 22 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="3" />
          <circle cx="80" cy="50" r="9" fill="#bae6fd" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M64 60 L50 76 H64 Z M96 60 L110 76 H96 Z" fill="#3b82f6" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M72 68 L80 94 L88 68 Z" fill="#facc15" stroke="#f97316" strokeWidth="2.5" />
          <circle cx="32" cy="34" r="4" fill="#f59e0b" />
          <circle cx="128" cy="40" r="5" fill="#3b82f6" />
        </svg>
      );

    case 'kids_food':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <polygon points="80,108 56,60 104,60" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="68" cy="52" r="17" fill="#f472b6" stroke="#1e293b" strokeWidth="2.8" />
          <circle cx="92" cy="52" r="17" fill="#60a5fa" stroke="#1e293b" strokeWidth="2.8" />
          <circle cx="80" cy="34" r="17" fill="#fde047" stroke="#1e293b" strokeWidth="2.8" />
          <circle cx="80" cy="18" r="6" fill="#ef4444" stroke="#1e293b" strokeWidth="2.2" />
        </svg>
      );

    case 'kids_emoji':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          {/* Fun Smiling Emoji + Sunglasses */}
          <circle cx="80" cy="65" r="38" fill="#facc15" stroke="#1e293b" strokeWidth="3" />
          <rect x="50" y="50" width="26" height="16" rx="5" fill="#1e293b" />
          <rect x="84" y="50" width="26" height="16" rx="5" fill="#1e293b" />
          <line x1="76" y1="56" x2="84" y2="56" stroke="#1e293b" strokeWidth="3.5" />
          <path d="M62 78 Q80 94 98 78" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="128,24 131,32 139,33 133,38 135,46 128,41 121,46 123,38 117,33 125,32" fill="#f43f5e" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case 'kids_heroes':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fee2e2" />
          {/* Superhero Mask & Lightning Bolt */}
          <path d="M26 56 Q80 34 134 56 L126 84 Q100 94 80 78 Q60 94 34 84 Z" fill="#dc2626" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="58" cy="65" rx="14" ry="8" fill="#ffffff" stroke="#1e293b" strokeWidth="2.4" />
          <ellipse cx="102" cy="65" rx="14" ry="8" fill="#ffffff" stroke="#1e293b" strokeWidth="2.4" />
          <polygon points="84,18 70,40 82,40 76,58 92,34 80,34" fill="#facc15" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );

    case 'kids_gaming':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#dcfce7" />
          {/* Pixelated Grass Cube (Minecraft vibe) + Joystick */}
          <rect x="44" y="30" width="72" height="72" rx="12" fill="#78350f" stroke="#1e293b" strokeWidth="3" />
          <path d="M44 42 C44 35 49 30 56 30 H104 C111 30 116 35 116 42 V56 H102 V64 H88 V54 H72 V64 H58 V56 H44 Z" fill="#22c55e" stroke="#1e293b" strokeWidth="2.6" />
          <rect x="60" y="72" width="12" height="12" fill="#1e293b" />
          <rect x="88" y="72" width="12" height="12" fill="#1e293b" />
          <rect x="72" y="82" width="16" height="12" fill="#1e293b" />
        </svg>
      );

    case 'kids_spacetoon':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#e0e7ff" />
          {/* Spacetoon Ringed Planet + Star */}
          <ellipse cx="80" cy="68" rx="54" ry="18" transform="rotate(-18 80 68)" stroke="#f97316" strokeWidth="7" />
          <circle cx="80" cy="66" r="28" fill="#3b82f6" stroke="#1e293b" strokeWidth="3" />
          <path d="M34 80 Q80 94 126 52" stroke="#facc15" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="122,20 125,28 134,29 127,34 129,43 122,38 115,43 117,34 110,29 119,28" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );

    case 'kids_sham':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <path d="M0 100 Q80 88 160 100 L160 130 L0 130 Z" fill="#16a34a" stroke="#1e293b" strokeWidth="2.4" />
          {/* Mini Cedar + Golden Dome + Sun */}
          <rect x="44" y="80" width="8" height="20" fill="#78350f" stroke="#1e293b" strokeWidth="2.2" />
          <polygon points="48,36 26,64 70,64" fill="#15803d" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="48,54 22,84 74,84" fill="#22c55e" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="86" y="74" width="52" height="28" rx="3" fill="#fffbeb" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M94 74 C94 46 130 46 130 74 Z" fill="#facc15" stroke="#1e293b" strokeWidth="2.6" />
          <circle cx="80" cy="26" r="10" fill="#fde047" stroke="#1e293b" strokeWidth="2.2" />
        </svg>
      );

    case 'bilad_sham':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#d1fae5" />
          {/* Warm Levantine Sky + Sun */}
          <circle cx="80" cy="24" r="12" fill="#facc15" stroke="#1e293b" strokeWidth="2.4" />
          {/* Left: Lebanese Cedar */}
          <rect x="26" y="88" width="8" height="22" fill="#78350f" stroke="#1e293b" strokeWidth="2.2" />
          <polygon points="30,42 12,70 48,70" fill="#15803d" stroke="#1e293b" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="30,60 8,90 52,90" fill="#16a34a" stroke="#1e293b" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Center: Jerusalem Golden Dome */}
          <rect x="56" y="76" width="48" height="34" rx="3" fill="#fffbeb" stroke="#1e293b" strokeWidth="2.4" />
          <rect x="56" y="76" width="48" height="8" fill="#1d4ed8" stroke="#1e293b" strokeWidth="2" />
          <path d="M62 76 C62 48 98 48 98 76 Z" fill="#facc15" stroke="#1e293b" strokeWidth="2.6" />
          {/* Right: Petra Rose Facade & Damascus Jasmine */}
          <polygon points="108,68 130,50 152,68" fill="#fb923c" stroke="#1e293b" strokeWidth="2.4" />
          <rect x="110" y="68" width="40" height="42" fill="#ea580c" stroke="#1e293b" strokeWidth="2.4" />
          <rect x="125" y="86" width="10" height="24" fill="#1e293b" />
          <rect y="108" width="160" height="22" fill="#059669" stroke="#1e293b" strokeWidth="2.2" />
        </svg>
      );

    case 'lotr':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#1c1917" />
          {/* Mount Doom Glow */}
          <polygon points="14,130 80,44 146,130" fill="#44403c" stroke="#78716c" strokeWidth="2" />
          <ellipse cx="80" cy="48" rx="22" ry="8" fill="#f97316" fillOpacity="0.6" />
          {/* The One Ring */}
          <circle cx="80" cy="68" r="34" stroke="#f59e0b" strokeWidth="11" />
          <circle cx="80" cy="68" r="34" stroke="#fef08a" strokeWidth="3.5" strokeDasharray="7 5" />
          <circle cx="80" cy="68" r="28.5" stroke="#b45309" strokeWidth="1.5" />
          <circle cx="80" cy="68" r="39.5" stroke="#b45309" strokeWidth="1.5" />
        </svg>
      );

    case 'supermarket':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#dcfce7" />
          {/* Grocery items peeking out */}
          <rect x="52" y="28" width="18" height="32" rx="4" fill="#ef4444" stroke="#1e293b" strokeWidth="2.4" />
          <rect x="74" y="22" width="20" height="38" rx="4" fill="#2563eb" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="106" cy="42" r="14" fill="#facc15" stroke="#1e293b" strokeWidth="2.4" />
          {/* Shopping Cart */}
          <path d="M24 36 H40 L52 84 H116 L128 48 H44" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
          <line x1="48" y1="64" x2="122" y2="64" stroke="#94a3b8" strokeWidth="2.4" />
          <line x1="68" y1="48" x2="72" y2="84" stroke="#94a3b8" strokeWidth="2.4" />
          <line x1="96" y1="48" x2="94" y2="84" stroke="#94a3b8" strokeWidth="2.4" />
          <circle cx="62" cy="100" r="9" fill="#16a34a" stroke="#1e293b" strokeWidth="3" />
          <circle cx="106" cy="100" r="9" fill="#16a34a" stroke="#1e293b" strokeWidth="3" />
        </svg>
      );

    case 'khammen_sot':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#ede9fe" />
          {/* Speaker + Waves */}
          <path d="M28 52 H50 L82 28 V102 L50 78 H28 Z" fill="#7c3aed" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <path d="M96 48 Q112 65 96 82" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M110 36 Q134 65 110 94" stroke="#ec4899" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M124 24 Q152 65 124 106" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'zoom':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#e0f2fe" />
          {/* Zoomed colorful target inside Magnifier */}
          <line x1="100" y1="84" x2="132" y2="114" stroke="#78350f" strokeWidth="12" strokeLinecap="round" />
          <circle cx="72" cy="58" r="36" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <circle cx="72" cy="58" r="24" fill="#ff7445" />
          <circle cx="72" cy="58" r="12" fill="#facc15" />
          <path d="M52 44 Q60 34 72 34" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'lawen':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="80" height="130" fill="#cbd5e1" />
          <rect x="80" width="80" height="130" fill="#fef08a" />
          {/* Half grayscale / half colorful palette circle */}
          <path d="M80 24 A41 41 0 0 0 80 106 Z" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
          <path d="M80 24 A41 41 0 0 1 80 106 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="3" />
          <circle cx="98" cy="48" r="8" fill="#3b82f6" />
          <circle cx="104" cy="70" r="8" fill="#22c55e" />
          <circle cx="94" cy="88" r="7" fill="#facc15" />
          <line x1="80" y1="14" x2="80" y2="116" stroke="#1e293b" strokeWidth="3" strokeDasharray="5 4" />
        </svg>
      );

    case 'waddeh':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#dbeafe" />
          {/* Focus Eye + Corner Brackets */}
          <path d="M24 44 V26 H42 M118 26 H136 V44 M24 86 V104 H42 M118 104 H136 V86" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 65 Q80 26 132 65 Q80 104 28 65 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
          <circle cx="80" cy="65" r="18" fill="#0ea5e9" stroke="#1e293b" strokeWidth="3" />
          <circle cx="80" cy="65" r="8" fill="#0f172a" />
          <circle cx="86" cy="59" r="3.5" fill="#ffffff" />
        </svg>
      );

    case 'ibhas':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#f1f5f9" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const isTarget = r === 1 && c === 2;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={22 + c * 30}
                  y={20 + r * 30}
                  width="24"
                  height="24"
                  rx="6"
                  fill={isTarget ? '#22c55e' : '#ffffff'}
                  stroke={isTarget ? '#f59e0b' : '#94a3b8'}
                  strokeWidth={isTarget ? '3.5' : '2'}
                />
              );
            })
          )}
          <circle cx="94" cy="62" r="5" fill="#ffffff" />
        </svg>
      );

    case 'jamad':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          {/* Party Notepad with 4 Columns */}
          <rect x="22" y="18" width="116" height="94" rx="10" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <rect x="22" y="18" width="116" height="22" rx="8" fill="#ff7445" stroke="#1e293b" strokeWidth="3" />
          <line x1="51" y1="40" x2="51" y2="112" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="80" y1="40" x2="80" y2="112" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="109" y1="40" x2="109" y2="112" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="22" y1="64" x2="138" y2="64" stroke="#e2e8f0" strokeWidth="2" />
          <line x1="22" y1="88" x2="138" y2="88" stroke="#e2e8f0" strokeWidth="2" />
          <text x="80" y="34" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="13">أ • ب • ت • ج</text>
          <text x="80" y="82" textAnchor="middle" fill="#a90000" fontWeight="900" fontSize="22">إنسان حيوان</text>
        </svg>
      );

    case 'brain_en':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#e0e7ff" />
          <circle cx="80" cy="58" r="34" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="68" y="92" width="24" height="14" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
          <text x="80" y="69" textAnchor="middle" fill="#1e293b" fontWeight="900" fontSize="28">EN</text>
          <path d="M80 12 V20 M36 58 H28 M132 58 H124 M46 26 L52 32 M114 26 L108 32" stroke="#4f46e5" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'arabic_lang':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fef3c7" />
          <rect x="28" y="20" width="104" height="90" rx="14" fill="#0f766e" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="36" y="28" width="88" height="74" rx="8" fill="#14b8a6" stroke="#fde047" strokeWidth="2.5" />
          <text x="80" y="82" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="54">ض</text>
        </svg>
      );

    case 'english_lang':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#dbeafe" />
          <rect x="22" y="24" width="116" height="74" rx="22" fill="#2563eb" stroke="#1e293b" strokeWidth="3.5" />
          <polygon points="50,96 38,116 74,96" fill="#2563eb" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
          <text x="80" y="72" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="34">ABC</text>
        </svg>
      );

    case 'kalimat_ar':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#ffedd5" />
          <rect x="18" y="42" width="38" height="44" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <rect x="61" y="34" width="38" height="44" rx="8" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
          <rect x="104" y="42" width="38" height="44" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <text x="37" y="72" textAnchor="middle" fill="#78350f" fontWeight="900" fontSize="24">م</text>
          <text x="80" y="64" textAnchor="middle" fill="#a90000" fontWeight="900" fontSize="24">ل</text>
          <text x="123" y="72" textAnchor="middle" fill="#78350f" fontWeight="900" fontSize="24">ك</text>
        </svg>
      );

    case 'kalimat_en':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#e0f2fe" />
          <rect x="14" y="44" width="32" height="42" rx="7" fill="#ffffff" stroke="#0369a1" strokeWidth="3" />
          <rect x="48" y="36" width="32" height="42" rx="7" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
          <rect x="82" y="44" width="32" height="42" rx="7" fill="#ffffff" stroke="#0369a1" strokeWidth="3" />
          <rect x="116" y="36" width="32" height="42" rx="7" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
          <text x="30" y="73" textAnchor="middle" fill="#0f172a" fontWeight="900" fontSize="22">W</text>
          <text x="64" y="65" textAnchor="middle" fill="#0369a1" fontWeight="900" fontSize="22">O</text>
          <text x="98" y="73" textAnchor="middle" fill="#0f172a" fontWeight="900" fontSize="22">R</text>
          <text x="132" y="65" textAnchor="middle" fill="#0369a1" fontWeight="900" fontSize="22">D</text>
        </svg>
      );

    case 'nahou':
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#fce7f3" />
          {/* Scroll + Fountain Pen Nib */}
          <rect x="24" y="22" width="112" height="86" rx="12" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <text x="80" y="66" textAnchor="middle" fill="#9d174d" fontWeight="900" fontSize="34">نَحْوٌ</text>
          <line x1="42" y1="84" x2="118" y2="84" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
          <line x1="56" y1="95" x2="104" y2="95" stroke="#fda4af" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'custom':
    default:
      return (
        <svg viewBox="0 0 160 130" className={className} fill="none">
          <rect width="160" height="130" fill="#d1fae5" />
          <polygon
            points="80,22 93,50 124,54 101,75 107,106 80,91 53,106 59,75 36,54 67,50"
            fill="#fbbf24"
            stroke="#1e293b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="66" r="10" fill="#10b981" stroke="#1e293b" strokeWidth="2.4" />
        </svg>
      );
  }
};
