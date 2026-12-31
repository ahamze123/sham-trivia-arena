import React from 'react';
import { Flame, Trophy, Star, Moon, Globe, Sparkles, Compass } from 'lucide-react';
import { ShamiLanternSvg, ShamLogo } from './Icons';
import type { GameModeTab } from '../types/game';

interface HeroModeHeaderProps {
  activeTab: GameModeTab;
  onSelectTab: (tab: GameModeTab) => void;
}

const MODE_COPY: Record<GameModeTab, { eyebrow: string; title: string; subtitle: string; detail: string }> = {
  classic: {
    eyebrow: 'أهلاً وسهلاً بديوان السهرة',
    title: 'سهرة ليالي الشام الكلاسيكية',
    subtitle: 'فريقان — كل فريق يختار ٣ فئات (٦ فئات × ٦ أسئلة = ٣٦ سؤالاً)',
    detail: '٣٥ فئة شاملة: بلاد الشام، خمّن الصوت، زوم، لوّن الصورة، وضّح شوي، ابحث شوي، LOTR، Marvel، سوبر ماركت، ولغات وألغاز منفصلة!',
  },
  sham: {
    eyebrow: 'على أصولها من الشام لبيروت لعمّان للقدس',
    title: 'سهرة بلاد الشام 🌿',
    subtitle: 'بلاد الشام المدموجة + دراما شامية + لهجات وأمثال + سوبر ماركت + جماد حيوان!',
    detail: '٦ فئات شامية وتفاعلية مختارة وجاهزة لبدء السهرة بضغطة زر — ويمكنك تعديلها بحرية!',
  },
  special: {
    eyebrow: 'سهرات جاهزة بطابع خاص',
    title: 'سهرات وألعاب خاصة',
    subtitle: 'ألعاب متخصصة جاهزة بـ ١٨ سؤالاً لكل سهرة',
    detail: 'سهرة بلاد الشام، باب الحارة والدراما الشامية، والقرآن الكريم بتصميم الديوان الشامي',
  },
  ramadan: {
    eyebrow: 'أجواء الفوانيس والقطايف وعرق السوس',
    title: 'رمضانيات بلاد الشام 🌙',
    subtitle: 'أسئلة تراثية ورمضانية دافئة لجمعات العائلة بعد الإفطار',
    detail: '١٨ سؤالاً في أجواء المسحراتي والدراما الرمضانية والحلويات الشامية',
  },
  tournament: {
    eyebrow: 'منافسة الكبار في الديوان',
    title: 'بطولة الديوان الإقصائية 🏆',
    subtitle: 'قرعة تلقائية لـ ٤ أو ٨ فرق لجمعات الأصدقاء والعائلة الكبيرة',
    detail: 'العب كل مباراة مباشرة داخل اللوحة الشامية وتوّج بطل السهرة!',
  },
  worldcup: {
    eyebrow: 'من الأوروغواي ١٩٣٠ حتى ٢٠٢٦',
    title: 'كأس العالم والأساطير ⚽',
    subtitle: 'تحدي كروي ناري في تاريخ المونديال والهدافين والنهائيات الخالدة',
    detail: '١٨ سؤالاً بـ ٣ مستويات صعوبة لعشاق كرة القدم',
  },
  kids: {
    eyebrow: 'ضحك ومتعة بدون دراسة ولا ملل',
    title: 'ركن الصغار ★',
    subtitle: '١٦ فئة ترفيهية ١٠٠٪ للأطفال بروح شامية دافئة!',
    detail: 'خمّن الإيموجي، أبطال مارفل والكرتون، ألعاب الفيديو، سبيستون، بلاد الشام للأطفال، وحزازير بدون تكرار!',
  },
};

const MODE_CARDS: Array<{
  id: GameModeTab;
  label: string;
  sub: string;
  icon: React.ReactNode;
}> = [
  { id: 'classic', label: 'السهرة الكلاسيك', sub: '٣٥ فئة شاملة', icon: <Compass className="w-4 h-4" /> },
  { id: 'sham', label: 'سهرة الشام 🌿', sub: 'جاهزة فوراً', icon: <Flame className="w-4 h-4" /> },
  { id: 'special', label: 'ألعاب خاصة', sub: '١٨ سؤالاً', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'ramadan', label: 'رمضانيات', sub: 'فوانيس الشام', icon: <Moon className="w-4 h-4" /> },
  { id: 'tournament', label: 'بطولة الديوان', sub: '٤ أو ٨ فرق', icon: <Trophy className="w-4 h-4" /> },
  { id: 'worldcup', label: 'كأس العالم', sub: 'أساطير الكرة', icon: <Globe className="w-4 h-4" /> },
  { id: 'kids', label: 'ركن الصغار', sub: '١٦ فئة ممتعة', icon: <Star className="w-4 h-4" /> },
];

export const HeroModeHeader: React.FC<HeroModeHeaderProps> = ({ activeTab, onSelectTab }) => {
  const copy = MODE_COPY[activeTab];

  const heroClass =
    activeTab === 'special'
      ? 'sham-hero-petra'
      : activeTab === 'ramadan'
        ? 'sham-hero-ramadan'
        : activeTab === 'worldcup'
          ? 'sham-hero-worldcup'
          : activeTab === 'kids'
            ? 'sham-hero-kids'
            : activeTab === 'sham'
              ? 'sham-hero-sham'
              : activeTab === 'tournament'
                ? 'sham-hero-night'
                : 'sham-hero-courtyard';

  return (
    <section className="relative overflow-hidden">
      {/* Main Damascene Courtyard Banner */}
      <div className={`relative ${heroClass} text-[#faf6ee] pt-8 pb-10 sm:pt-10 sm:pb-12 transition-all duration-500`}>
        {/* Translucent Damascene Geometric Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23f5d78e' stroke-width='1.1'%3E%3Cpath d='M40 6 L48 32 L74 40 L48 48 L40 74 L32 48 L6 40 L32 32 Z'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        {/* Hanging Shami Brass Lanterns on Left & Right */}
        <div className="pointer-events-none hidden md:block absolute top-0 right-10 lg:right-20 animate-sham-lantern opacity-90">
          <ShamiLanternSvg className="w-12 h-24 lg:w-14 lg:h-28" />
        </div>
        <div
          className="pointer-events-none hidden md:block absolute top-0 left-10 lg:left-20 animate-sham-lantern opacity-90"
          style={{ animationDelay: '1.4s' }}
        >
          <ShamiLanternSvg className="w-12 h-24 lg:w-14 lg:h-28" />
        </div>

        {/* Center Ornate Arch Content */}
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-black/25 border border-[#e6b44c]/50 text-[#f5d78e] text-xs sm:text-sm font-extrabold mb-4">
            <span>✦</span>
            <span>{copy.eyebrow}</span>
            <span>✦</span>
          </div>

          <div className="flex justify-center mb-2">
            <ShamLogo variant="gold" size="lg" />
          </div>

          <h1 className="font-sham-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-2 drop-shadow-sm">
            {copy.title}
          </h1>
          <p className="text-base sm:text-lg font-extrabold text-[#f5d78e] mb-1.5">
            {copy.subtitle}
          </p>
          <p className="text-xs sm:text-sm font-semibold text-[#faf6ee]/85 max-w-2xl mx-auto leading-relaxed">
            {copy.detail}
          </p>
        </div>
      </div>

      {/* Authentic Old-Damascus Ablaq Stone Architectural Strip */}
      <div className="sham-ablaq-strip w-full" />

      {/* Horizontal Shami Mosaic Mode Selector Shelf (Clean & Distinct from Seen Jeem!) */}
      <div className="bg-[#f3ecdc] border-b border-[#dfd1b4] py-3.5 px-3 sm:px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-start lg:justify-center gap-2 sm:gap-2.5 overflow-x-auto pb-1">
          {MODE_CARDS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-2.5 text-right ${
                  active
                    ? 'bg-[#0b3b28] border-[#c8922a] text-[#faf6ee] shadow-md -translate-y-0.5'
                    : 'bg-[#fffdf8] border-[#dfd1b4] text-[#1e1b18] hover:border-[#c8922a] hover:bg-[#fffaf0]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#c8922a] text-[#0b2a1e]'
                      : 'bg-[#efe7d6] text-[#0f5132]'
                  }`}
                >
                  {tab.icon}
                </span>
                <div className="leading-tight">
                  <div className="text-xs sm:text-sm font-black whitespace-nowrap">{tab.label}</div>
                  <div
                    className={`text-[10px] font-bold whitespace-nowrap ${
                      active ? 'text-[#f5d78e]' : 'text-[#6b5f52]'
                    }`}
                  >
                    {tab.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
