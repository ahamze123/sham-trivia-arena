import React from 'react';
import { Flame, Trophy, Star, Moon, Globe, Sparkles, Compass } from 'lucide-react';
import { ShamLogo } from './Icons';
import type { GameModeTab } from '../types/game';

interface HeroModeHeaderProps {
  activeTab: GameModeTab;
  onSelectTab: (tab: GameModeTab) => void;
}

const MODE_COPY: Record<GameModeTab, { eyebrow: string; title: string; subtitle: string; detail: string }> = {
  classic: {
    eyebrow: 'أهلاً وسهلاً بديوان السهرة',
    title: 'سهرة ليالي الشام الشاملة',
    subtitle: 'فريقان — اختر بحرية من جميع الـ ٥١ فئة (كلاسيك + صغار + تحديات تفاعلية)!',
    detail: 'بلاد الشام، خمّن الصوت، زوم، لوّن الصورة، وضّح شوي، ابحث شوي، LOTR، Marvel، سوبر ماركت، لغات، ألغاز منفصلة، وفئات الصغار كلها معاً!',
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
  { id: 'classic', label: 'كل الفئات', sub: '٥١ فئة شاملة', icon: <Compass className="w-4 h-4" /> },
  { id: 'sham', label: 'سهرة الشام 🌿', sub: 'جاهزة فوراً', icon: <Flame className="w-4 h-4" /> },
  { id: 'special', label: 'ألعاب خاصة', sub: '١٨ سؤالاً', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'ramadan', label: 'رمضانيات', sub: 'فوانيس الشام', icon: <Moon className="w-4 h-4" /> },
  { id: 'tournament', label: 'بطولة الديوان', sub: '٤ أو ٨ فرق', icon: <Trophy className="w-4 h-4" /> },
  { id: 'worldcup', label: 'كأس العالم', sub: 'أساطير الكرة', icon: <Globe className="w-4 h-4" /> },
  { id: 'kids', label: 'ركن الصغار', sub: '١٦ فئة ممتعة', icon: <Star className="w-4 h-4" /> },
];

export const HeroModeHeader: React.FC<HeroModeHeaderProps> = ({ activeTab, onSelectTab }) => {
  const copy = MODE_COPY[activeTab];
  const base = import.meta.env.BASE_URL || './';
  const heroBgUrl = `${base}images/hero-courtyard.jpg`;

  const dustSpecs = [
    { left: '12%', bottom: '8%', size: 5, dur: '5.5s', delay: '0s' },
    { left: '24%', bottom: '12%', size: 4, dur: '6.8s', delay: '1.2s' },
    { left: '38%', bottom: '6%', size: 6, dur: '5.2s', delay: '0.6s' },
    { left: '54%', bottom: '10%', size: 4, dur: '7.1s', delay: '2.1s' },
    { left: '68%', bottom: '8%', size: 5, dur: '5.8s', delay: '0.9s' },
    { left: '80%', bottom: '14%', size: 6, dur: '6.4s', delay: '1.8s' },
    { left: '90%', bottom: '10%', size: 4, dur: '5.4s', delay: '2.6s' },
  ];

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
      {/* Main Photorealistic Damascene Courtyard Banner with Floating Golden VFX */}
      <div className={`relative ${heroClass} text-[#faf6ee] pt-9 pb-11 sm:pt-12 sm:pb-14 transition-all duration-500 overflow-hidden`}>
        {/* Realistic Old Damascus Courtyard Photography Backdrop */}
        <img
          src={heroBgUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50 scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07261a]/65 via-[#0b3b28]/55 to-[#081d22]/85" />

        {/* Ambient Breathing Warm Golden Lantern Glows */}
        <div className="pointer-events-none absolute -top-12 right-10 w-64 h-64 rounded-full bg-[#e6b44c]/30 blur-3xl animate-sham-glow" />
        <div
          className="pointer-events-none absolute -top-12 left-10 w-64 h-64 rounded-full bg-[#e6b44c]/30 blur-3xl animate-sham-glow"
          style={{ animationDelay: '1.8s' }}
        />

        {/* Floating Golden Lantern Dust Particles VFX */}
        {dustSpecs.map((p, idx) => (
          <span
            key={idx}
            className="sham-dust-particle"
            style={{
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.dur,
              animationDelay: p.delay,
            }}
          />
        ))}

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
