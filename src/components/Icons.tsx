import React from 'react';
import type { LifelineDefinition, LifelineId } from '../types/game';

export const LIFELINES: LifelineDefinition[] = [
  {
    id: 'two_answers',
    name: 'جاوب جوابين',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'محتار بين جوابين؟ إلك محاولتين بنفس السؤال لتضمن النقاط!',
    color: '#1e6f8c',
    ringColor: '#1e6f8c',
  },
  {
    id: 'call_friend',
    name: 'اتصال بصديق',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'دقّ لصاحبك الفهمان! معك دقيقة كاملة تتشاور معه.',
    color: '#166a45',
    ringColor: '#166a45',
  },
  {
    id: 'pit',
    name: 'الحفرة',
    timing: 'before',
    timingLabel: 'تُفعَّل قبل فتح السؤال',
    description: 'احفر للمنافس! إذا جاوبت صح تاخد النقاط وتنخصم نفسها من الفريق الثاني.',
    color: '#9c6644',
    ringColor: '#9c6644',
  },
  {
    id: 'rest',
    name: 'استريح',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'اختر أذكى لاعب بالفريق المنافس وخلّيه يستريح عن هالسؤال!',
    color: '#b84a39',
    ringColor: '#b84a39',
  },
  {
    id: 'trap',
    name: 'الفخ',
    timing: 'after',
    timingLabel: 'تُستخدم بعد رؤية السؤال',
    description: 'حوّل السؤال للفريق المنافس! إذا أخطأ بالإجابة ينخصم منه نقاط السؤال.',
    color: '#c8922a',
    ringColor: '#c8922a',
    isNew: true,
  },
];

export function getLifelineDef(id: LifelineId): LifelineDefinition {
  return LIFELINES.find((l) => l.id === id) || LIFELINES[0];
}

/**
 * Custom Shami Brand Emblem: Damascene 8-Pointed Brass Star + Calligraphy ("ليالي الشام")
 */
export const ShamLogo: React.FC<{
  variant?: 'gold' | 'white' | 'emerald';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}> = ({ variant = 'gold', size = 'md', className = '' }) => {
  const iconSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };
  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl sm:text-5xl',
    xl: 'text-5xl sm:text-6xl',
  };

  const titleColor =
    variant === 'emerald'
      ? 'text-[#0b3b28]'
      : variant === 'white'
        ? 'text-[#faf6ee]'
        : 'text-[#f5d78e]';
  const subColor =
    variant === 'emerald'
      ? 'text-[#9c6c18]'
      : 'text-[#e5c988]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="ليالي الشام">
      <svg viewBox="0 0 64 64" className={`${iconSizes[size]} shrink-0 drop-shadow-sm`} fill="none">
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          rx="4"
          fill={variant === 'emerald' ? '#0f5132' : '#0b3b28'}
          stroke="#e6b44c"
          strokeWidth="2.8"
        />
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          rx="4"
          transform="rotate(45 32 32)"
          fill={variant === 'emerald' ? '#0f5132' : '#0b3b28'}
          stroke="#e6b44c"
          strokeWidth="2.8"
        />
        <circle cx="32" cy="32" r="14" fill="#153b47" stroke="#f5d78e" strokeWidth="2" />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#f5d78e"
          fontFamily="Amiri, Cairo, serif"
          fontWeight="700"
          fontSize="22"
        >
          ش
        </text>
      </svg>
      <div className="leading-none text-right">
        <div className={`font-sham-display font-bold tracking-tight ${textSizes[size]} ${titleColor}`}>
          ليالي الشام
        </div>
        {size !== 'sm' && (
          <div className={`text-[10px] sm:text-xs font-extrabold tracking-wide mt-0.5 ${subColor}`}>
            ديوان المسابقات والتحدّي
          </div>
        )}
      </div>
    </div>
  );
};

/** Decorative Hanging Shami Brass Lantern SVG for Courtyard Hero & Celebration */
export const ShamiLanternSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-28' }) => (
  <svg viewBox="0 0 64 140" className={className} fill="none">
    <line x1="32" y1="0" x2="32" y2="34" stroke="#e6b44c" strokeWidth="2.4" />
    <circle cx="32" cy="38" r="5" stroke="#e6b44c" strokeWidth="2.4" fill="#0b3b28" />
    <path d="M18 54 Q32 36 46 54 Z" fill="#c8922a" stroke="#f5d78e" strokeWidth="2" />
    <path d="M16 54 H48 L42 104 H22 Z" fill="#153b47" fillOpacity="0.85" stroke="#e6b44c" strokeWidth="2.5" />
    {/* Warm Glowing Arch Pane */}
    <path d="M24 98 V70 Q32 58 40 70 V98 Z" fill="#f5d78e" fillOpacity="0.9" />
    <path d="M28 96 V76 Q32 68 36 76 V96 Z" fill="#fffbeb" />
    <path d="M20 104 H44 L32 122 Z" fill="#c8922a" stroke="#f5d78e" strokeWidth="2" />
    <circle cx="32" cy="127" r="4" fill="#f5d78e" />
  </svg>
);

export const LifelineIconSvg: React.FC<{
  id: LifelineId;
  className?: string;
  color?: string;
}> = ({ id, className = 'w-6 h-6', color }) => {
  const stroke = color || getLifelineDef(id).color;
  switch (id) {
    case 'two_answers':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path
            d="M12.5 16V7.5a1.8 1.8 0 0 1 3.6 0V14m0-5.2a1.8 1.8 0 0 1 3.5.3l-.4 6.5m0-1.6a1.7 1.7 0 0 1 3.3.5l-.4 4.3a7.2 7.2 0 0 1-7.1 6.4h-.8a6.8 6.8 0 0 1-6.7-6.8v-4.2a1.8 1.8 0 0 1 3.6 0V16"
            stroke={stroke}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 18.5c1.6-.6 3.5-.4 4.7.8" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'call_friend':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path
            d="M9.6 6.8c.7-.6 1.8-.5 2.4.2l2.3 2.9c.5.7.4 1.6-.2 2.2l-1.4 1.3a11.2 11.2 0 0 0 5.9 5.9l1.3-1.4c.6-.6 1.5-.7 2.2-.2l2.9 2.3c.7.6.8 1.7.2 2.4l-1.4 1.5c-1.1 1.2-2.9 1.6-4.5 1.1-5.6-1.8-10.5-6.7-12.3-12.3-.5-1.6-.1-3.4 1.1-4.5l1.5-1.4Z"
            stroke={stroke}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'pit':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path
            d="M11 8v15m0 0-3.5-3.5M11 23l3.5-3.5M21 24V9m0 0-3.5 3.5M21 9l3.5 3.5"
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rest':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path
            d="M11 16V8.5a1.5 1.5 0 1 1 3 0V14m0-7a1.5 1.5 0 1 1 3 0v7m0-5.5a1.5 1.5 0 1 1 3 0V15m0-3.5a1.5 1.5 0 1 1 3 0v6.2a7.3 7.3 0 0 1-7.3 7.3H15a6.5 6.5 0 0 1-6.2-4.6l-1.6-5.2a1.6 1.6 0 0 1 2.9-1.2L11 16Z"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'trap':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <circle cx="14.5" cy="18.5" r="7.5" stroke={stroke} strokeWidth="2.4" />
          <path d="M19.8 13.2 22 11M22 11c1.2-1.5 2.7-2 4-1.5M24 6.5l.8 1.8M27.5 10l-1.8.6" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="1.4" fill={stroke} />
        </svg>
      );
  }
};
