import React from 'react';
import { Plus, Trophy } from 'lucide-react';
import { SeenJeemLogo } from './Icons';
import type { GameModeTab } from '../types/game';

interface HeroModeHeaderProps {
  activeTab: GameModeTab;
  onSelectTab: (tab: GameModeTab) => void;
}

const MODE_COPY: Record<GameModeTab, { title: string; subtitle: string; detail: string }> = {
  classic: {
    title: 'إنشاء لعبة',
    subtitle: 'فريقان — كل فريق يختار ٣ فئات (المجموع ٦ فئات × ٦ أسئلة = ٣٦ سؤالاً)',
    detail: '٣٥ فئة ترفيهية وتفاعلية: بلاد الشام، خمّن الصوت، زوم، لوّن الصورة، وضّح شوي، ابحث شوي، LOTR، Marvel، سوبر ماركت، ولغات وألغاز منفصلة!',
  },
  special: {
    title: 'ألعاب خاصة',
    subtitle: 'ألعاب سهرة جاهزة كل لعبة منها في مجال ممتع ومميز',
    detail: 'سهرة بلاد الشام، باب الحارة والدراما الشامية، والقرآن الكريم — ١٨ سؤالاً لكل لعبة',
  },
  ramadan: {
    title: 'رمضانيات بلاد الشام',
    subtitle: 'أجواء الشهر الفضيل، القطايف وعرق السوس، والدراما الرمضانية الشامية',
    detail: '١٨ سؤالاً ممتعاً لسهرات رمضان وجمعات العائلة والأصدقاء',
  },
  tournament: {
    title: 'إنشاء بطولة',
    subtitle: 'نظام البطولات الإقصائية لسهرات الأصدقاء والجمعات الكبيرة',
    detail: 'أنشئ جدول بطولة لـ ٤ أو ٨ فرق والعب كل مباراة مباشرة داخل سين جيم',
  },
  worldcup: {
    title: 'كأس العالم',
    subtitle: 'رحلة كروية عبر تاريخ المونديال من ١٩٣٠ حتى ٢٠٢٦',
    detail: 'اختبروا ثقافتكم الكروية في أساطير ونهائيات كأس العالم',
  },
  kids: {
    title: 'سين كيدز',
    subtitle: '١٦ فئة ترفيهية ١٠٠٪ للأطفال بدون ملل ولا دراسة!',
    detail: 'إيموجي، أبطال خارقون، ألعاب فيديو، سبيستون، ديزني، بلاد الشام للأطفال، وحزازير بدون تكرار!',
  },
  sham: {
    title: 'سهرة الشام 🌿',
    subtitle: 'بلاد الشام (سوريا • لبنان • الأردن • فلسطين) + سوبر ماركت + جماد حيوان!',
    detail: 'اخترنا لكم أشهر ٦ فئات شامية وتفاعلية جاهزة للعب فوراً — ويمكنكم تبديلها أو تعديلها بحرية!',
  },
};

export const HeroModeHeader: React.FC<HeroModeHeaderProps> = ({ activeTab, onSelectTab }) => {
  const copy = MODE_COPY[activeTab];

  const heroClass =
    activeTab === 'special'
      ? 'sj-special-banner'
      : activeTab === 'ramadan'
        ? 'sj-ramadan-banner'
        : activeTab === 'worldcup'
          ? 'sj-worldcup-banner'
          : activeTab === 'kids'
            ? 'sj-kids-banner'
            : activeTab === 'sham'
              ? 'sj-sham-banner'
              : 'sj-hero-gradient';

  return (
    <section className={`relative ${heroClass} text-white pt-8 pb-24 sm:pb-28 overflow-hidden transition-all duration-500`}>
      {/* Subtle radial glow accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute top-10 -left-16 w-64 h-64 rounded-full bg-black/10 blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <div className="flex justify-center mb-3">
          <SeenJeemLogo variant="white" size="lg" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-2 drop-shadow-xs">
          {copy.title}
        </h1>
        <p className="text-base sm:text-xl font-bold text-white/95 mb-1">{copy.subtitle}</p>
        <p className="text-sm sm:text-base font-semibold text-white/85">{copy.detail}</p>
      </div>

      {/* 7 Curved Mode Tabs sitting on the bottom arc */}
      <div className="relative z-20 max-w-6xl mx-auto px-2 sm:px-4 mt-8 sm:mt-10 -mb-20 sm:-mb-24">
        <div className="flex items-end justify-center gap-1.5 sm:gap-2.5 overflow-x-auto pb-1 pt-6 no-scrollbar">
          {/* 1. ألعاب خاصة */}
          <button
            onClick={() => onSelectTab('special')}
            className={`shrink-0 w-[108px] sm:w-[132px] h-[82px] sm:h-[94px] rounded-t-[34px] bg-[#00b0c4] text-white font-black flex flex-col items-center justify-center shadow-md transition-all cursor-pointer border-2 ${
              activeTab === 'special'
                ? 'border-white -translate-y-2 scale-105 shadow-xl'
                : 'border-transparent hover:-translate-y-1 opacity-95'
            }`}
          >
            <span className="text-lg sm:text-xl leading-none">ألعاب</span>
            <span className="mt-1 px-2.5 py-0.5 rounded-md bg-[#e63926] text-[11px] sm:text-xs font-extrabold">
              خاصة
            </span>
          </button>

          {/* 2. رمضانيات */}
          <button
            onClick={() => onSelectTab('ramadan')}
            className={`shrink-0 w-[108px] sm:w-[132px] h-[82px] sm:h-[94px] rounded-t-[34px] bg-[#2e2e32] text-white font-black flex flex-col items-center justify-center shadow-md transition-all cursor-pointer border-2 ${
              activeTab === 'ramadan'
                ? 'border-[#ffbe27] -translate-y-2 scale-105 shadow-xl'
                : 'border-transparent hover:-translate-y-1 opacity-95'
            }`}
          >
            <span className="text-sm sm:text-base leading-tight">رمضانيات</span>
            <span className="text-[11px] text-[#ffbe27] font-bold">سين جيم 🌙</span>
          </button>

          {/* 3. إنشاء بطولة */}
          <button
            onClick={() => onSelectTab('tournament')}
            className={`relative shrink-0 w-[112px] sm:w-[136px] h-[90px] sm:h-[102px] rounded-t-[36px] bg-white text-[#a90000] font-black flex flex-col items-center justify-center shadow-md transition-all cursor-pointer border-2 ${
              activeTab === 'tournament'
                ? 'border-[#a90000] -translate-y-2 scale-105 shadow-xl'
                : 'border-gray-100 hover:-translate-y-1'
            }`}
          >
            <span className="absolute -top-4 w-9 h-9 rounded-full bg-[#e64427] text-white flex items-center justify-center shadow-md border-2 border-white">
              <Trophy className="w-4 h-4" />
            </span>
            <span className="text-sm sm:text-base mt-2">إنشاء بطولة</span>
          </button>

          {/* 4. إنشاء لعبة — Prominent Taller Center Crimson Tab */}
          <button
            onClick={() => onSelectTab('classic')}
            className={`relative shrink-0 w-[118px] sm:w-[144px] h-[108px] sm:h-[120px] rounded-t-[38px] bg-[#a90000] text-white font-black flex flex-col items-center justify-center shadow-lg transition-all cursor-pointer border-2 ${
              activeTab === 'classic'
                ? 'border-white -translate-y-1.5 scale-105 shadow-2xl'
                : 'border-transparent hover:-translate-y-1 opacity-95'
            }`}
          >
            <span className="absolute -top-4 w-10 h-10 rounded-full bg-[#e64427] text-white flex items-center justify-center shadow-md border-2 border-white">
              <Plus className="w-6 h-6 stroke-[3]" />
            </span>
            <span className="text-base sm:text-lg leading-tight mt-2">إنشاء</span>
            <span className="text-base sm:text-lg leading-tight">لعبة</span>
          </button>

          {/* 5. كأس العالم */}
          <button
            onClick={() => onSelectTab('worldcup')}
            className={`shrink-0 w-[108px] sm:w-[132px] h-[86px] sm:h-[96px] rounded-t-[34px] bg-[#378e6a] text-white font-black flex flex-col items-center justify-center shadow-md transition-all cursor-pointer border-2 ${
              activeTab === 'worldcup'
                ? 'border-white -translate-y-2 scale-105 shadow-xl'
                : 'border-transparent hover:-translate-y-1 opacity-95'
            }`}
          >
            <span className="text-base sm:text-lg leading-tight">كأس</span>
            <span className="text-base sm:text-lg leading-tight">العالم ⚽</span>
          </button>

          {/* 6. سين كيدز */}
          <button
            onClick={() => onSelectTab('kids')}
            className={`shrink-0 w-[108px] sm:w-[132px] h-[82px] sm:h-[94px] rounded-t-[34px] bg-[#ffbe27] text-white font-black flex flex-col items-center justify-center shadow-md transition-all cursor-pointer border-2 ${
              activeTab === 'kids'
                ? 'border-white -translate-y-2 scale-105 shadow-xl'
                : 'border-transparent hover:-translate-y-1 opacity-95'
            }`}
          >
            <span className="text-lg sm:text-xl leading-none drop-shadow-xs">سين</span>
            <span className="text-base sm:text-lg leading-tight drop-shadow-xs">كيدز ★</span>
          </button>

          {/* 7. سهرة الشام */}
          <button
            onClick={() => onSelectTab('sham')}
            className={`shrink-0 w-[108px] sm:w-[132px] h-[82px] sm:h-[94px] rounded-t-[34px] bg-[#1b804e] text-white font-black flex flex-col items-center justify-center shadow-md transition-all cursor-pointer border-2 ${
              activeTab === 'sham'
                ? 'border-white -translate-y-2 scale-105 shadow-xl'
                : 'border-transparent hover:-translate-y-1 opacity-95'
            }`}
          >
            <span className="text-base sm:text-lg leading-none">سهرة</span>
            <span className="mt-1 px-2.5 py-0.5 rounded-md bg-[#e61e25] text-[11px] sm:text-xs font-extrabold">
              الشام 🌿
            </span>
          </button>
        </div>
      </div>

      {/* Signature convex white arc curve at the bottom of the hero */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path d="M0,70 L0,40 Q720,-15 1440,40 L1440,70 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
};
