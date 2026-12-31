import React from 'react';
import type { LifelineDefinition, LifelineId } from '../types/game';

export const LIFELINES: LifelineDefinition[] = [
  {
    id: 'two_answers',
    name: 'جاوب جوابين',
    timing: 'after',
    timingLabel: 'تستخدمها بعد ما تشوف السؤال',
    description: 'متردد بجوابين؟ هذه لك. جاوب بالاثنين عشان تضمن النقاط',
    color: '#6cafe5',
    ringColor: '#6cafe5',
  },
  {
    id: 'call_friend',
    name: 'اتصال بصديق',
    timing: 'after',
    timingLabel: 'تستخدمها بعد ما تشوف السؤال',
    description: 'صديقك اللي يعرف كل شي هذا وقته اتصل فيه! عندك دقيقة كاملة',
    color: '#22a522',
    ringColor: '#22a522',
  },
  {
    id: 'pit',
    name: 'الحفرة',
    timing: 'before',
    timingLabel: 'تستخدمها قبل ما تشوف السؤال',
    description: 'احفر لهم! جاوب صح، واخصم عدد النقاط اللي فزت فيها من نقاط الفريق الثاني',
    color: '#a66a3c',
    ringColor: '#a66a3c',
  },
  {
    id: 'rest',
    name: 'استريح',
    timing: 'after',
    timingLabel: 'تستخدمها بعد ما تشوف السؤال',
    description: 'اختار أكثر شخص مثقف ضدك، وخليه يستريح عن المشاركة في إجابة هذا السؤال',
    color: '#d94848',
    ringColor: '#d94848',
  },
  {
    id: 'trap',
    name: 'الفخ',
    timing: 'after',
    timingLabel: 'تستخدمها بعد ما تشوف السؤال',
    description: 'ما عرفت الجواب؟ حوّل السؤال للفريق الثاني! وإذا جاوب غلط رح ينقص نقاط السؤال',
    color: '#e2ba34',
    ringColor: '#e2ba34',
    isNew: true,
  },
];

export function getLifelineDef(id: LifelineId): LifelineDefinition {
  return LIFELINES.find((l) => l.id === id) || LIFELINES[0];
}

export const SeenJeemLogo: React.FC<{
  variant?: 'gradient' | 'white' | 'orange';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}> = ({ variant = 'gradient', size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-9',
    md: 'h-11',
    lg: 'h-16',
    xl: 'h-24',
  };

  const gradId = `sj-logo-grad-${variant}-${size}`;

  return (
    <svg
      viewBox="0 0 120 84"
      className={`${sizes[size]} w-auto select-none ${className}`}
      aria-label="سين جيم"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e61e25" />
          <stop offset="60%" stopColor="#ff6a33" />
          <stop offset="100%" stopColor="#ff9e3d" />
        </linearGradient>
      </defs>
      <text
        x="60"
        y="37"
        textAnchor="middle"
        fill={variant === 'white' ? '#ffffff' : variant === 'orange' ? '#ff7445' : `url(#${gradId})`}
        fontFamily="Cairo, sans-serif"
        fontWeight="900"
        fontSize="40"
        letterSpacing="-1"
      >
        سين
      </text>
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill={variant === 'white' ? '#ffffff' : variant === 'orange' ? '#ff7445' : `url(#${gradId})`}
        fontFamily="Cairo, sans-serif"
        fontWeight="900"
        fontSize="42"
        letterSpacing="-1"
      >
        جيم
      </text>
    </svg>
  );
};

export const LifelineIconSvg: React.FC<{
  id: LifelineId;
  className?: string;
  color?: string;
}> = ({ id, className = 'w-6 h-6', color }) => {
  const stroke = color || getLifelineDef(id).color;
  switch (id) {
    case 'two_answers':
      // Victory / Peace two fingers hand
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
      // Opposing up/down arrows (الحفرة)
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
      // Stop hand (استريح)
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
      // Bomb (الفخ)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <circle cx="14.5" cy="18.5" r="7.5" stroke={stroke} strokeWidth="2.4" />
          <path d="M19.8 13.2 22 11M22 11c1.2-1.5 2.7-2 4-1.5M24 6.5l.8 1.8M27.5 10l-1.8.6" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="1.4" fill={stroke} />
        </svg>
      );
  }
};
