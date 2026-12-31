import React, { useState } from 'react';
import { Eye, Sparkles, ZoomIn } from 'lucide-react';
import type { VisualChallengeSpec, VisualGridSpec } from '../types/game';

/**
 * Crisp HD vector scenes used across:
 * - زوم (Zoom): zoomed-in detail on Question -> full zoom-out on Answer!
 * - لوّن الصورة (Colorize): grayscale/B&W on Question -> vibrant full color on Answer!
 * - وضّح شوي (Blur): heavily blurred on Question (+ optional progressive clarity hint) -> sharp HD on Answer!
 */
export const VisualSceneSvg: React.FC<{ artId: string; className?: string }> = ({
  artId,
  className = 'w-full h-full',
}) => {
  switch (artId) {
    case 'watermelon':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef9c3" />
          <path d="M35 62 A90 90 0 0 0 205 62 Z" fill="#15803d" stroke="#1e293b" strokeWidth="4" />
          <path d="M46 62 A78 78 0 0 0 194 62 Z" fill="#bbf7d0" />
          <path d="M54 62 A70 70 0 0 0 186 62 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="3" />
          <ellipse cx="90" cy="86" rx="4" ry="7" transform="rotate(-20 90 86)" fill="#1e293b" />
          <ellipse cx="120" cy="102" rx="4" ry="7" fill="#1e293b" />
          <ellipse cx="150" cy="86" rx="4" ry="7" transform="rotate(20 150 86)" fill="#1e293b" />
          <ellipse cx="105" cy="78" rx="3.5" ry="6" fill="#1e293b" />
          <ellipse cx="136" cy="78" rx="3.5" ry="6" fill="#1e293b" />
        </svg>
      );
    case 'pizza':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fff7ed" />
          <polygon points="120,20 42,152 198,152" fill="#facc15" stroke="#1e293b" strokeWidth="4" strokeLinejoin="round" />
          <path d="M38 148 Q120 172 202 148 L196 132 Q120 154 44 132 Z" fill="#d97706" stroke="#1e293b" strokeWidth="3.5" />
          <circle cx="118" cy="72" r="13" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <circle cx="92" cy="112" r="13" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <circle cx="146" cy="116" r="13" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <circle cx="120" cy="126" r="7" fill="#16a34a" />
          <circle cx="108" cy="96" r="5" fill="#1e293b" />
          <circle cx="138" cy="94" r="5" fill="#1e293b" />
        </svg>
      );
    case 'zebra':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#ecfccb" />
          <rect x="44" y="34" width="152" height="112" rx="28" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          <path d="M72 34 L86 92 L72 146 M102 34 L120 90 L102 146 M136 34 L152 94 L136 146 M168 34 L182 90 L168 146" stroke="#0f172a" strokeWidth="14" strokeLinecap="round" />
          <circle cx="62" cy="68" r="6" fill="#0f172a" />
        </svg>
      );
    case 'giraffe':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#e0f2fe" />
          <rect x="52" y="24" width="136" height="132" rx="24" fill="#fbbf24" stroke="#1e293b" strokeWidth="4" />
          <polygon points="74,42 104,48 96,74 68,68" fill="#92400e" />
          <polygon points="124,38 158,44 166,76 128,72" fill="#92400e" />
          <polygon points="82,92 118,88 122,126 86,128" fill="#92400e" />
          <polygon points="136,96 172,92 168,136 138,132" fill="#92400e" />
        </svg>
      );
    case 'ladybug':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dcfce7" />
          <circle cx="120" cy="96" r="56" fill="#dc2626" stroke="#1e293b" strokeWidth="4" />
          <path d="M84 54 A40 36 0 0 1 156 54 Z" fill="#1e293b" />
          <line x1="120" y1="52" x2="120" y2="152" stroke="#1e293b" strokeWidth="4" />
          <circle cx="94" cy="84" r="10" fill="#1e293b" />
          <circle cx="146" cy="84" r="10" fill="#1e293b" />
          <circle cx="96" cy="122" r="10" fill="#1e293b" />
          <circle cx="144" cy="122" r="10" fill="#1e293b" />
          <circle cx="106" cy="40" r="4" fill="#ffffff" />
          <circle cx="134" cy="40" r="4" fill="#ffffff" />
        </svg>
      );
    case 'soccer_ball':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dcfce7" />
          <circle cx="120" cy="90" r="64" fill="#ffffff" stroke="#1e293b" strokeWidth="4.5" />
          <polygon points="120,64 144,80 135,108 105,108 96,80" fill="#1e293b" />
          <path d="M120 64 V26 M144 80 L180 68 M135 108 L158 142 M105 108 L82 142 M96 80 L60 68" stroke="#1e293b" strokeWidth="3.5" />
        </svg>
      );
    case 'basketball':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#ffedd5" />
          <circle cx="120" cy="90" r="64" fill="#f97316" stroke="#1e293b" strokeWidth="4.5" />
          <line x1="56" y1="90" x2="184" y2="90" stroke="#1e293b" strokeWidth="4" />
          <line x1="120" y1="26" x2="120" y2="154" stroke="#1e293b" strokeWidth="4" />
          <path d="M74 44 Q112 90 74 136 M166 44 Q128 90 166 136" stroke="#1e293b" strokeWidth="4" />
        </svg>
      );
    case 'captain_shield':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#e0f2fe" />
          <circle cx="120" cy="90" r="66" fill="#dc2626" stroke="#1e293b" strokeWidth="4" />
          <circle cx="120" cy="90" r="50" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <circle cx="120" cy="90" r="34" fill="#dc2626" stroke="#1e293b" strokeWidth="3" />
          <circle cx="120" cy="90" r="20" fill="#1d4ed8" stroke="#1e293b" strokeWidth="3" />
          <polygon points="120,73 125,85 138,85 127,93 131,105 120,97 109,105 113,93 102,85 115,85" fill="#ffffff" />
        </svg>
      );
    case 'spiderman_mask':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dbeafe" />
          <ellipse cx="120" cy="90" rx="54" ry="66" fill="#dc2626" stroke="#1e293b" strokeWidth="4" />
          <path d="M120 24 V156 M66 90 H174 M80 46 L160 134 M160 46 L80 134" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M78 76 Q100 66 112 96 Q90 108 78 76 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <path d="M162 76 Q140 66 128 96 Q150 108 162 76 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
        </svg>
      );
    case 'ironman_mask':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fee2e2" />
          <path d="M74 34 H166 L176 92 L152 154 H88 L64 92 Z" fill="#b91c1c" stroke="#1e293b" strokeWidth="4" strokeLinejoin="round" />
          <path d="M84 48 H156 L162 94 L144 142 H96 L78 94 Z" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="86,84 112,90 108,98 84,92" fill="#38bdf8" stroke="#1e293b" strokeWidth="2.5" />
          <polygon points="154,84 128,90 132,98 156,92" fill="#38bdf8" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="100" y1="126" x2="140" y2="126" stroke="#1e293b" strokeWidth="4" />
        </svg>
      );
    case 'eiffel_tower':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#bae6fd" />
          <path d="M120 14 L112 72 L92 122 L66 164 H92 Q120 128 148 164 H174 L148 122 L128 72 Z" fill="#475569" stroke="#1e293b" strokeWidth="4" strokeLinejoin="round" />
          <rect x="98" y="76" width="44" height="10" fill="#334155" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="82" y="114" width="76" height="10" fill="#334155" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="52" cy="38" r="16" fill="#fde047" />
        </svg>
      );
    case 'pyramids':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fde68a" />
          <rect y="132" width="240" height="48" fill="#d97706" />
          <polygon points="24,134 94,42 164,134" fill="#f59e0b" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="94,42 164,134 126,134" fill="#b45309" />
          <polygon points="118,134 170,66 222,134" fill="#fbbf24" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="196" cy="36" r="16" fill="#ef4444" />
        </svg>
      );
    case 'petra':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#ffedd5" />
          <rect width="38" height="180" fill="#9a3412" />
          <rect x="202" width="38" height="180" fill="#9a3412" />
          <polygon points="72,62 120,30 168,62" fill="#fb923c" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="52" y="62" width="136" height="106" fill="#ea580c" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="64" y="72" width="14" height="96" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="90" y="72" width="14" height="96" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="136" y="72" width="14" height="96" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="162" y="72" width="14" height="96" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="110" y="108" width="20" height="60" fill="#1e293b" />
        </svg>
      );
    case 'dome_rock':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#bae6fd" />
          <rect x="44" y="96" width="152" height="64" fill="#e0f2fe" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="44" y="96" width="152" height="18" fill="#1d4ed8" stroke="#1e293b" strokeWidth="3" />
          <path d="M68 96 C68 28 172 28 172 96 Z" fill="#facc15" stroke="#1e293b" strokeWidth="4" />
          <line x1="120" y1="16" x2="120" y2="34" stroke="#1e293b" strokeWidth="4" />
          <path d="M98 160 V130 Q120 112 142 130 V160 Z" fill="#0f766e" stroke="#1e293b" strokeWidth="3" />
        </svg>
      );
    case 'lebanon_flag':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="45" fill="#dc2626" />
          <rect y="45" width="240" height="90" fill="#ffffff" />
          <rect y="135" width="240" height="45" fill="#dc2626" />
          <polygon points="120,54 90,88 150,88" fill="#16a34a" />
          <polygon points="120,72 82,110 158,110" fill="#16a34a" />
          <rect x="113" y="108" width="14" height="20" fill="#16a34a" />
        </svg>
      );
    case 'palestine_flag':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="60" fill="#0f172a" />
          <rect y="60" width="240" height="60" fill="#ffffff" />
          <rect y="120" width="240" height="60" fill="#16a34a" />
          <polygon points="0,0 98,90 0,180" fill="#dc2626" />
        </svg>
      );
    case 'jordan_flag':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="60" fill="#0f172a" />
          <rect y="60" width="240" height="60" fill="#ffffff" />
          <rect y="120" width="240" height="60" fill="#16a34a" />
          <polygon points="0,0 105,90 0,180" fill="#dc2626" />
          <polygon points="38,76 42,86 52,86 44,93 47,103 38,97 29,103 32,93 24,86 34,86" fill="#ffffff" />
        </svg>
      );
    case 'syria_flag':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="60" fill="#16a34a" />
          <rect y="60" width="240" height="60" fill="#ffffff" />
          <rect y="120" width="240" height="60" fill="#0f172a" />
          <polygon points="68,75 72,86 84,86 74,93 78,104 68,97 58,104 62,93 52,86 64,86" fill="#dc2626" />
          <polygon points="120,75 124,86 136,86 126,93 130,104 120,97 110,104 114,93 104,86 116,86" fill="#dc2626" />
          <polygon points="172,75 176,86 188,86 178,93 182,104 172,97 162,104 166,93 156,86 168,86" fill="#dc2626" />
        </svg>
      );
    case 'brazil_flag':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#16a34a" />
          <polygon points="120,24 214,90 120,156 26,90" fill="#facc15" />
          <circle cx="120" cy="90" r="36" fill="#1d4ed8" />
          <path d="M86 84 Q120 72 154 96" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'japan_flag':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#ffffff" />
          <circle cx="120" cy="90" r="48" fill="#dc2626" />
        </svg>
      );
    case 'olympic_rings':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f8fafc" />
          <circle cx="62" cy="74" r="28" stroke="#2563eb" strokeWidth="8" />
          <circle cx="120" cy="74" r="28" stroke="#0f172a" strokeWidth="8" />
          <circle cx="178" cy="74" r="28" stroke="#dc2626" strokeWidth="8" />
          <circle cx="91" cy="106" r="28" stroke="#facc15" strokeWidth="8" />
          <circle cx="149" cy="106" r="28" stroke="#16a34a" strokeWidth="8" />
        </svg>
      );
    case 'traffic_light':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#e2e8f0" />
          <rect x="86" y="16" width="68" height="148" rx="18" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <circle cx="120" cy="48" r="18" fill="#ef4444" />
          <circle cx="120" cy="90" r="18" fill="#facc15" />
          <circle cx="120" cy="132" r="18" fill="#22c55e" />
        </svg>
      );
    case 'rubiks_cube':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f1f5f9" />
          <rect x="54" y="24" width="132" height="132" rx="10" fill="#0f172a" />
          <rect x="60" y="30" width="38" height="38" rx="5" fill="#ef4444" />
          <rect x="101" y="30" width="38" height="38" rx="5" fill="#3b82f6" />
          <rect x="142" y="30" width="38" height="38" rx="5" fill="#facc15" />
          <rect x="60" y="71" width="38" height="38" rx="5" fill="#22c55e" />
          <rect x="101" y="71" width="38" height="38" rx="5" fill="#ffffff" />
          <rect x="142" y="71" width="38" height="38" rx="5" fill="#f97316" />
          <rect x="60" y="112" width="38" height="38" rx="5" fill="#facc15" />
          <rect x="101" y="112" width="38" height="38" rx="5" fill="#ef4444" />
          <rect x="142" y="112" width="38" height="38" rx="5" fill="#22c55e" />
        </svg>
      );
    case 'spongebob':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#bae6fd" />
          <rect x="62" y="24" width="116" height="96" rx="14" fill="#fde047" stroke="#1e293b" strokeWidth="4" />
          <rect x="62" y="114" width="116" height="16" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <rect x="62" y="130" width="116" height="24" fill="#92400e" stroke="#1e293b" strokeWidth="3.5" />
          <polygon points="120,114 112,138 120,148 128,138" fill="#dc2626" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="96" cy="64" r="16" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <circle cx="144" cy="64" r="16" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
          <circle cx="96" cy="64" r="7" fill="#38bdf8" />
          <circle cx="144" cy="64" r="7" fill="#38bdf8" />
          <rect x="106" y="92" width="12" height="12" fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="122" y="92" width="12" height="12" fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );
    case 'minion':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef3c7" />
          <rect x="74" y="20" width="92" height="140" rx="46" fill="#facc15" stroke="#1e293b" strokeWidth="4" />
          <path d="M74 112 H166 V134 C166 150 148 160 120 160 C92 160 74 150 74 134 Z" fill="#2563eb" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="74" y="56" width="92" height="14" fill="#1e293b" />
          <circle cx="120" cy="64" r="24" fill="#94a3b8" stroke="#1e293b" strokeWidth="3.5" />
          <circle cx="120" cy="64" r="16" fill="#ffffff" />
          <circle cx="120" cy="64" r="7" fill="#78350f" />
        </svg>
      );
    case 'pikachu':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef9c3" />
          <polygon points="74,64 56,16 96,46" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" />
          <polygon points="56,16 66,38 78,32" fill="#1e293b" />
          <polygon points="166,64 184,16 144,46" fill="#facc15" stroke="#1e293b" strokeWidth="3.5" />
          <polygon points="184,16 174,38 162,32" fill="#1e293b" />
          <circle cx="120" cy="100" r="54" fill="#facc15" stroke="#1e293b" strokeWidth="4" />
          <circle cx="96" cy="90" r="8" fill="#1e293b" />
          <circle cx="144" cy="90" r="8" fill="#1e293b" />
          <circle cx="84" cy="112" r="13" fill="#ef4444" />
          <circle cx="156" cy="112" r="13" fill="#ef4444" />
        </svg>
      );
    case 'creeper':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dcfce7" />
          <rect x="58" y="24" width="124" height="132" rx="10" fill="#22c55e" stroke="#1e293b" strokeWidth="4" />
          <rect x="76" y="46" width="28" height="28" fill="#0f172a" />
          <rect x="136" y="46" width="28" height="28" fill="#0f172a" />
          <rect x="104" y="74" width="32" height="44" fill="#0f172a" />
          <rect x="90" y="92" width="16" height="42" fill="#0f172a" />
          <rect x="134" y="92" width="16" height="42" fill="#0f172a" />
        </svg>
      );
    case 'pokeball':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f1f5f9" />
          <path d="M56 90 A64 64 0 0 1 184 90 Z" fill="#dc2626" stroke="#1e293b" strokeWidth="4" />
          <path d="M56 90 A64 64 0 0 0 184 90 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          <rect x="56" y="84" width="128" height="12" fill="#1e293b" />
          <circle cx="120" cy="90" r="20" fill="#ffffff" stroke="#1e293b" strokeWidth="6" />
          <circle cx="120" cy="90" r="8" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );
    case 'youtube_logo':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f8fafc" />
          <rect x="34" y="34" width="172" height="112" rx="30" fill="#ef4444" stroke="#1e293b" strokeWidth="4" />
          <polygon points="102,64 102,116 150,90" fill="#ffffff" />
        </svg>
      );
    case 'google_g':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#ffffff" />
          <path d="M120 34 A56 56 0 0 0 70 64" stroke="#ef4444" strokeWidth="20" />
          <path d="M70 64 A56 56 0 0 0 70 116" stroke="#facc15" strokeWidth="20" />
          <path d="M70 116 A56 56 0 0 0 164 126" stroke="#22c55e" strokeWidth="20" />
          <path d="M164 126 A56 56 0 0 0 176 90 H120" stroke="#3b82f6" strokeWidth="20" />
          <path d="M120 34 A56 56 0 0 1 160 50" stroke="#ef4444" strokeWidth="20" />
        </svg>
      );
    case 'pepsi_logo':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f8fafc" />
          <circle cx="120" cy="90" r="62" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          <path d="M62 78 A60 60 0 0 1 178 78 Q120 62 62 78 Z" fill="#dc2626" />
          <path d="M62 104 A60 60 0 0 0 178 104 Q120 124 62 104 Z" fill="#1d4ed8" />
        </svg>
      );
    case 'mcdonalds_m':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dc2626" />
          <path d="M48 142 C48 48 92 48 92 142 M92 142 C92 48 120 48 120 110 M120 110 C120 48 148 48 148 142 M148 142 C148 48 192 48 192 142" stroke="#facc15" strokeWidth="16" strokeLinecap="round" />
        </svg>
      );
    case 'ikea_logo':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#1d4ed8" />
          <ellipse cx="120" cy="90" rx="96" ry="52" fill="#facc15" />
          <text x="120" y="106" textAnchor="middle" fill="#1d4ed8" fontWeight="900" fontSize="48">IKEA</text>
        </svg>
      );
    case 'mastercard':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#1e293b" />
          <circle cx="96" cy="90" r="48" fill="#ef4444" />
          <circle cx="144" cy="90" r="48" fill="#facc15" fillOpacity="0.88" />
        </svg>
      );
    case 'starbucks':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f8fafc" />
          <circle cx="120" cy="90" r="64" fill="#00704a" stroke="#1e293b" strokeWidth="4" />
          <circle cx="120" cy="90" r="44" stroke="#ffffff" strokeWidth="4" strokeDasharray="6 4" />
          <polygon points="120,44 127,66 150,66 131,80 138,104 120,90 102,104 109,80 90,66 113,66" fill="#ffffff" />
        </svg>
      );
    case 'audi_rings':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#0f172a" />
          <circle cx="66" cy="90" r="28" stroke="#e2e8f0" strokeWidth="7" />
          <circle cx="102" cy="90" r="28" stroke="#e2e8f0" strokeWidth="7" />
          <circle cx="138" cy="90" r="28" stroke="#e2e8f0" strokeWidth="7" />
          <circle cx="174" cy="90" r="28" stroke="#e2e8f0" strokeWidth="7" />
        </svg>
      );
    case 'bmw_logo':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f1f5f9" />
          <circle cx="120" cy="90" r="64" fill="#0f172a" stroke="#94a3b8" strokeWidth="6" />
          <circle cx="120" cy="90" r="42" fill="#ffffff" />
          <path d="M120 48 A42 42 0 0 0 78 90 H120 Z" fill="#0284c7" />
          <path d="M120 132 A42 42 0 0 0 162 90 H120 Z" fill="#0284c7" />
        </svg>
      );
    case 'ferrari_shield':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fee2e2" />
          <path d="M68 24 H172 V96 C172 134 120 160 120 160 C120 160 68 134 68 96 Z" fill="#facc15" stroke="#1e293b" strokeWidth="4" />
          <rect x="68" y="24" width="104" height="12" fill="#16a34a" />
          <rect x="68" y="36" width="104" height="10" fill="#ffffff" />
          <rect x="68" y="46" width="104" height="10" fill="#dc2626" />
          <path d="M112 134 L106 106 L94 94 L114 78 L128 66 L142 78 L132 102 L144 134 H126 L120 112 Z" fill="#0f172a" />
        </svg>
      );
    case 'apple_fruit':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef2f2" />
          <path d="M120 56 C92 42 64 68 70 108 C75 140 100 154 120 146 C140 154 165 140 170 108 C176 68 148 42 120 56 Z" fill="#dc2626" stroke="#1e293b" strokeWidth="4" />
          <path d="M120 54 Q126 30 138 24" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="144" cy="40" rx="18" ry="9" transform="rotate(-24 144 40)" fill="#22c55e" stroke="#1e293b" strokeWidth="3" />
        </svg>
      );
    case 'pineapple':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef9c3" />
          <polygon points="120,16 100,58 140,58" fill="#16a34a" stroke="#1e293b" strokeWidth="3" />
          <polygon points="94,28 96,62 118,56" fill="#22c55e" stroke="#1e293b" strokeWidth="3" />
          <polygon points="146,28 144,62 122,56" fill="#22c55e" stroke="#1e293b" strokeWidth="3" />
          <ellipse cx="120" cy="112" rx="44" ry="54" fill="#f59e0b" stroke="#1e293b" strokeWidth="4" />
          <path d="M84 88 L152 138 M84 114 L138 156 M102 68 L158 112 M156 88 L88 138 M156 114 L102 156 M138 68 L82 112" stroke="#92400e" strokeWidth="3" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#ffe4e6" />
          <path d="M120 156 C86 138 64 96 76 66 C86 44 154 44 164 66 C176 96 154 138 120 156 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="4" />
          <path d="M88 54 L120 34 L152 54 L136 66 L120 52 L104 66 Z" fill="#16a34a" stroke="#1e293b" strokeWidth="3" />
          <circle cx="96" cy="84" r="3" fill="#fde047" />
          <circle cx="120" cy="88" r="3" fill="#fde047" />
          <circle cx="144" cy="84" r="3" fill="#fde047" />
          <circle cx="106" cy="114" r="3" fill="#fde047" />
          <circle cx="134" cy="114" r="3" fill="#fde047" />
          <circle cx="120" cy="134" r="3" fill="#fde047" />
        </svg>
      );
    case 'panda':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dcfce7" />
          <circle cx="72" cy="48" r="22" fill="#0f172a" />
          <circle cx="168" cy="48" r="22" fill="#0f172a" />
          <circle cx="120" cy="96" r="58" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          <ellipse cx="96" cy="90" rx="16" ry="20" transform="rotate(-18 96 90)" fill="#0f172a" />
          <ellipse cx="144" cy="90" rx="16" ry="20" transform="rotate(18 144 90)" fill="#0f172a" />
          <circle cx="98" cy="88" r="5" fill="#ffffff" />
          <circle cx="142" cy="88" r="5" fill="#ffffff" />
          <ellipse cx="120" cy="114" rx="10" ry="7" fill="#0f172a" />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#e0f2fe" />
          <ellipse cx="120" cy="96" rx="52" ry="64" fill="#0f172a" stroke="#1e293b" strokeWidth="4" />
          <ellipse cx="120" cy="108" rx="34" ry="46" fill="#ffffff" />
          <circle cx="102" cy="68" r="7" fill="#ffffff" />
          <circle cx="138" cy="68" r="7" fill="#ffffff" />
          <circle cx="102" cy="68" r="3" fill="#0f172a" />
          <circle cx="138" cy="68" r="3" fill="#0f172a" />
          <polygon points="108,80 132,80 120,98" fill="#f97316" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );
    case 'piano_keys':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f1f5f9" />
          <rect x="24" y="28" width="192" height="124" rx="10" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          <line x1="56" y1="28" x2="56" y2="152" stroke="#1e293b" strokeWidth="3" />
          <line x1="88" y1="28" x2="88" y2="152" stroke="#1e293b" strokeWidth="3" />
          <line x1="120" y1="28" x2="120" y2="152" stroke="#1e293b" strokeWidth="3" />
          <line x1="152" y1="28" x2="152" y2="152" stroke="#1e293b" strokeWidth="3" />
          <line x1="184" y1="28" x2="184" y2="152" stroke="#1e293b" strokeWidth="3" />
          <rect x="44" y="28" width="22" height="76" fill="#0f172a" />
          <rect x="76" y="28" width="22" height="76" fill="#0f172a" />
          <rect x="140" y="28" width="22" height="76" fill="#0f172a" />
          <rect x="172" y="28" width="22" height="76" fill="#0f172a" />
        </svg>
      );
    case 'chessboard':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef3c7" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={30 + c * 30}
                y={30 + r * 30}
                width="30"
                height="30"
                fill={(r + c) % 2 === 0 ? '#1e293b' : '#ffffff'}
                stroke="#1e293b"
                strokeWidth="1.5"
              />
            ))
          )}
        </svg>
      );
    case 'the_one_ring':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#1c1917" />
          <circle cx="120" cy="90" r="54" stroke="#f59e0b" strokeWidth="18" />
          <circle cx="120" cy="90" r="54" stroke="#fef08a" strokeWidth="6" strokeDasharray="10 8" />
          <circle cx="120" cy="90" r="45" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="120" cy="90" r="63" stroke="#b45309" strokeWidth="2.5" />
        </svg>
      );
    case 'hulk_fist':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f3e8ff" />
          <rect x="64" y="42" width="112" height="94" rx="22" fill="#16a34a" stroke="#1e293b" strokeWidth="4.5" />
          <line x1="92" y1="42" x2="92" y2="96" stroke="#1e293b" strokeWidth="4" />
          <line x1="120" y1="42" x2="120" y2="96" stroke="#1e293b" strokeWidth="4" />
          <line x1="148" y1="42" x2="148" y2="96" stroke="#1e293b" strokeWidth="4" />
          <rect x="64" y="92" width="66" height="28" rx="12" fill="#22c55e" stroke="#1e293b" strokeWidth="4" />
        </svg>
      );
    case 'thor_hammer':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#dbeafe" />
          <rect x="110" y="92" width="20" height="72" rx="6" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          <rect x="64" y="28" width="112" height="68" rx="10" fill="#94a3b8" stroke="#1e293b" strokeWidth="4.5" />
          <polygon points="184,22 170,48 184,48 174,76 202,42 186,42" fill="#facc15" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );
    case 'infinity_gauntlet':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#1e1b4b" />
          <rect x="68" y="34" width="104" height="118" rx="22" fill="#eab308" stroke="#fef08a" strokeWidth="4" />
          <circle cx="84" cy="64" r="9" fill="#a855f7" stroke="#fff" strokeWidth="2" />
          <circle cx="108" cy="58" r="9" fill="#3b82f6" stroke="#fff" strokeWidth="2" />
          <circle cx="132" cy="58" r="9" fill="#ef4444" stroke="#fff" strokeWidth="2" />
          <circle cx="156" cy="64" r="9" fill="#f97316" stroke="#fff" strokeWidth="2" />
          <circle cx="120" cy="96" r="13" fill="#facc15" stroke="#fff" strokeWidth="2.5" />
          <circle cx="82" cy="112" r="9" fill="#22c55e" stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#e0f2fe" />
          <path d="M24 148 A96 96 0 0 1 216 148" stroke="#ef4444" strokeWidth="12" />
          <path d="M36 148 A84 84 0 0 1 204 148" stroke="#f97316" strokeWidth="12" />
          <path d="M48 148 A72 72 0 0 1 192 148" stroke="#facc15" strokeWidth="12" />
          <path d="M60 148 A60 60 0 0 1 180 148" stroke="#22c55e" strokeWidth="12" />
          <path d="M72 148 A48 48 0 0 1 168 148" stroke="#3b82f6" strokeWidth="12" />
          <path d="M84 148 A36 36 0 0 1 156 148" stroke="#a855f7" strokeWidth="12" />
        </svg>
      );
    case 'donut':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fdf2f8" />
          <circle cx="120" cy="90" r="62" fill="#f59e0b" stroke="#1e293b" strokeWidth="4" />
          <circle cx="120" cy="90" r="54" fill="#ec4899" />
          <circle cx="120" cy="90" r="22" fill="#fdf2f8" stroke="#1e293b" strokeWidth="4" />
          <rect x="84" y="54" width="12" height="5" rx="2.5" transform="rotate(30 84 54)" fill="#facc15" />
          <rect x="140" y="52" width="12" height="5" rx="2.5" transform="rotate(-25 140 52)" fill="#38bdf8" />
          <rect x="150" y="106" width="12" height="5" rx="2.5" transform="rotate(40 150 106)" fill="#4ade80" />
          <rect x="80" y="114" width="12" height="5" rx="2.5" transform="rotate(-35 80 114)" fill="#ffffff" />
        </svg>
      );
    case 'burger':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef3c7" />
          <path d="M52 78 C52 34 188 34 188 78 Z" fill="#f59e0b" stroke="#1e293b" strokeWidth="4" />
          <rect x="44" y="78" width="152" height="16" rx="8" fill="#22c55e" stroke="#1e293b" strokeWidth="3" />
          <rect x="48" y="94" width="144" height="12" rx="4" fill="#facc15" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="46" y="106" width="148" height="22" rx="9" fill="#78350f" stroke="#1e293b" strokeWidth="3.5" />
          <path d="M52 128 H188 C188 148 176 154 164 154 H76 C64 154 52 148 52 128 Z" fill="#fbbf24" stroke="#1e293b" strokeWidth="4" />
        </svg>
      );
    case 'clock_face':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#f1f5f9" />
          <circle cx="120" cy="90" r="64" fill="#ffffff" stroke="#a90000" strokeWidth="8" />
          <line x1="120" y1="90" x2="120" y2="48" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="90" x2="154" y2="90" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="90" r="7" fill="#1e293b" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#e0f2fe" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="120"
              cy="34"
              rx="14"
              ry="28"
              transform={`rotate(${deg} 120 90)`}
              fill="#facc15"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
          ))}
          <circle cx="120" cy="90" r="34" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#0f172a" />
          <path d="M120 18 C144 44 148 90 144 128 H96 C92 90 96 44 120 18 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="4" />
          <path d="M104 42 Q120 20 136 42 Z" fill="#ef4444" />
          <circle cx="120" cy="74" r="15" fill="#38bdf8" stroke="#1e293b" strokeWidth="4" />
          <polygon points="96,104 72,134 96,128" fill="#ef4444" stroke="#1e293b" strokeWidth="3" />
          <polygon points="144,104 168,134 144,128" fill="#ef4444" stroke="#1e293b" strokeWidth="3" />
          <polygon points="106,128 120,168 134,128" fill="#facc15" />
        </svg>
      );
    case 'guitar':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fef3c7" />
          <rect x="112" y="12" width="16" height="84" fill="#78350f" stroke="#1e293b" strokeWidth="3" />
          <circle cx="120" cy="126" r="42" fill="#d97706" stroke="#1e293b" strokeWidth="4" />
          <circle cx="120" cy="96" r="28" fill="#d97706" stroke="#1e293b" strokeWidth="4" />
          <circle cx="120" cy="112" r="14" fill="#1e293b" />
          <line x1="117" y1="14" x2="117" y2="148" stroke="#fde68a" strokeWidth="1.5" />
          <line x1="123" y1="14" x2="123" y2="148" stroke="#fde68a" strokeWidth="1.5" />
        </svg>
      );
    case 'kunafa':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#fff7ed" />
          <ellipse cx="120" cy="100" rx="84" ry="52" fill="#d97706" stroke="#1e293b" strokeWidth="4" />
          <ellipse cx="120" cy="96" rx="74" ry="44" fill="#f97316" />
          <ellipse cx="120" cy="96" rx="48" ry="26" fill="#22c55e" fillOpacity="0.9" />
          <circle cx="100" cy="92" r="5" fill="#15803d" />
          <circle cx="124" cy="86" r="5" fill="#15803d" />
          <circle cx="140" cy="100" r="5" fill="#15803d" />
          <circle cx="112" cy="106" r="5" fill="#15803d" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none">
          <rect width="240" height="180" fill="#cfe2f3" />
          <circle cx="120" cy="90" r="52" fill="#ff7445" stroke="#1e293b" strokeWidth="4" />
          <text x="120" y="106" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="48">؟</text>
        </svg>
      );
  }
};

export const VisualChallengeCard: React.FC<{
  spec: VisualChallengeSpec;
  revealed: boolean;
}> = ({ spec, revealed }) => {
  const [hintStep, setHintStep] = useState(0);

  const scale = spec.mode === 'zoom' && !revealed ? spec.zoomScale || 3.8 : 1;
  const blurRadius =
    spec.mode === 'blur' && !revealed
      ? Math.max(3, (spec.blurPx || 11) - hintStep * 4)
      : 0;
  const grayscale = spec.mode === 'colorize' && !revealed ? 'grayscale(100%) contrast(1.15)' : 'none';

  const filterValue = [
    blurRadius > 0 ? `blur(${blurRadius}px)` : '',
    grayscale !== 'none' ? grayscale : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="my-4 flex flex-col items-center">
      <div className="relative w-64 h-48 sm:w-80 sm:h-60 rounded-3xl overflow-hidden border-4 border-[#c8922a] shadow-xl bg-[#fffdf8]">
        <div
          className="w-full h-full transition-all duration-700 ease-out"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: spec.zoomOrigin || '50% 50%',
            filter: filterValue || 'none',
          }}
        >
          <VisualSceneSvg artId={spec.artId} className="w-full h-full" />
        </div>

        {/* Mode HUD Pill */}
        <span className="absolute top-2.5 right-2.5 px-3 py-1 rounded-xl bg-[#0b3b28]/90 border border-[#c8922a]/70 text-[#f5d78e] text-[11px] font-black flex items-center gap-1 shadow-sm">
          {revealed ? (
            <>
              <Sparkles className="w-3.5 h-3.5 text-[#ffbe27]" />
              <span>الصورة الكاملة</span>
            </>
          ) : spec.mode === 'zoom' ? (
            <>
              <ZoomIn className="w-3.5 h-3.5 text-[#ff7445]" />
              <span>زوم {scale.toFixed(1)}×</span>
            </>
          ) : spec.mode === 'colorize' ? (
            <>🎨 لوّن الصورة</>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-[#6cafe5]" />
              <span>وضّح شوي</span>
            </>
          )}
        </span>
      </div>

      {/* Progressive clarity hint button for "وضّح شوي" */}
      {spec.mode === 'blur' && !revealed && hintStep < 2 && (
        <button
          type="button"
          onClick={() => setHintStep((s) => Math.min(2, s + 1))}
          className="mt-2.5 px-4 py-1.5 rounded-xl bg-[#fbf4e2] hover:bg-[#f4e5be] text-[#0b3b28] border border-[#c8922a] text-xs font-black cursor-pointer transition-colors"
        >
          🔍 وضّح شوي أكثر ({2 - hintStep} تلميح متبقي)
        </button>
      )}
    </div>
  );
};

export const VisualGridCard: React.FC<{
  spec: VisualGridSpec;
  revealed: boolean;
}> = ({ spec, revealed }) => {
  const highlightSet = new Set(spec.highlightIndices);
  return (
    <div className="my-4 flex justify-center">
      <div
        dir="ltr"
        className="inline-grid gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-3xl bg-[#f2ead8] border-2 border-[#c8922a]/50 shadow-inner"
        style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}
      >
        {spec.cells.map((cell, idx) => {
          const isTarget = revealed && highlightSet.has(idx);
          return (
            <div
              key={idx}
              className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-black select-none transition-all duration-300 ${
                isTarget
                  ? 'bg-[#22c55e] text-white ring-4 ring-[#ffbe27] scale-115 shadow-lg z-10'
                  : 'bg-white text-[#100a0a] shadow-2xs'
              }`}
            >
              {cell}
            </div>
          );
        })}
      </div>
    </div>
  );
};
