import React from 'react';
import { Flame, Trophy, Star, Moon, Globe, Sparkles, Compass } from 'lucide-react';
import type { GameModeTab } from '../types/game';

interface HeroModeHeaderProps {
  activeTab: GameModeTab;
  onSelectTab: (tab: GameModeTab) => void;
}

const MODE_COPY: Record<GameModeTab, { eyebrow: string; title: string; subtitle: string }> = {
  classic: {
    eyebrow: '✦ ٥٦ فئة متنوعة بدون تكرار ✦',
    title: 'سهرة ليالي الشام',
    subtitle: 'اختر بحرية من جميع الفئات: بلاد الشام، هاري بوتر، مارفل، نينجاغو، K-Pop Demon Hunters، زاك وكودي، رايفن، وفئات الصغار!',
  },
  sham: {
    eyebrow: '🌿 من الشام لبيروت لعمّان للقدس',
    title: 'سهرة بلاد الشام',
    subtitle: '٦ فئات شامية وتفاعلية جاهزة فوراً لبدء السهرة بضغطة زر — مع إمكانية التعديل!',
  },
  special: {
    eyebrow: '✨ سهرات جاهزة بـ ١٨ سؤالاً',
    title: 'سهرات وألعاب خاصة',
    subtitle: 'سهرة بلاد الشام، باب الحارة، والقرآن الكريم بتصميم بسيط وسريع',
  },
  ramadan: {
    eyebrow: '🌙 أجواء رمضانية دافئة',
    title: 'رمضانيات بلاد الشام',
    subtitle: '١٨ سؤالاً في أجواء الفوانيس والحلويات الشامية والسهرات العائلية',
  },
  tournament: {
    eyebrow: '🏆 تحدي الكبار',
    title: 'بطولة الديوان الإقصائية',
    subtitle: 'قرعة تلقائية لـ ٤ أو ٨ فرق مع لعب مباشر وتخزين للنتائج!',
  },
  worldcup: {
    eyebrow: '⚽ تاريخ المونديال',
    title: 'كأس العالم والأساطير',
    subtitle: '١٨ سؤالاً كروياً نارياً لعشاق المستديرة وكأس العالم',
  },
  kids: {
    eyebrow: '★ متعة وضحك بدون دراسة',
    title: 'ركن الصغار',
    subtitle: '١٦ فئة ترفيهية للأطفال: كرتون، إيموجي، ألعاب، سبيستون، وحزازير!',
  },
};

const MODE_CARDS: Array<{
  id: GameModeTab;
  label: string;
  sub: string;
  icon: React.ReactNode;
}> = [
  { id: 'classic', label: 'كل الفئات', sub: '٥٦ فئة شاملة', icon: <Compass className="w-4 h-4" /> },
  { id: 'sham', label: 'سهرة الشام', sub: 'جاهزة فوراً', icon: <Flame className="w-4 h-4" /> },
  { id: 'special', label: 'ألعاب خاصة', sub: '١٨ سؤالاً', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'ramadan', label: 'رمضانيات', sub: 'فوانيس الشام', icon: <Moon className="w-4 h-4" /> },
  { id: 'tournament', label: 'بطولة الديوان', sub: '٤ أو ٨ فرق', icon: <Trophy className="w-4 h-4" /> },
  { id: 'worldcup', label: 'كأس العالم', sub: 'أساطير الكرة', icon: <Globe className="w-4 h-4" /> },
  { id: 'kids', label: 'ركن الصغار', sub: '١٦ فئة ممتعة', icon: <Star className="w-4 h-4" /> },
];

export const HeroModeHeader: React.FC<HeroModeHeaderProps> = ({ activeTab, onSelectTab }) => {
  const copy = MODE_COPY[activeTab];

  return (
    <section className="relative overflow-hidden">
      {/* Clean, Simple Vibrant 4-Color Banner */}
      <div className="relative bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0F172A] text-white py-7 sm:py-9 px-4 overflow-hidden">
        {/* Soft minimalist glow accents */}
        <div className="pointer-events-none absolute -top-16 right-8 w-56 h-56 rounded-full bg-[#10B981]/20 blur-3xl animate-sham-glow" />
        <div
          className="pointer-events-none absolute -bottom-16 left-8 w-56 h-56 rounded-full bg-[#F59E0B]/20 blur-3xl animate-sham-glow"
          style={{ animationDelay: '1.6s' }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#FBBF24]/50 text-[#FBBF24] text-xs font-extrabold mb-3">
            {copy.eyebrow}
          </div>

          <h1 className="font-sham-display text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
            {copy.title}
          </h1>
          <p className="text-sm sm:text-base font-semibold text-white/85 max-w-2xl mx-auto leading-relaxed">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {/* Crisp 4-Color Accent Strip */}
      <div className="sham-ablaq-strip w-full" />

      {/* Clean Mode Tabs Bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-3 sm:px-6 shadow-2xs">
        <div className="max-w-7xl mx-auto flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-0.5">
          {MODE_CARDS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 text-right ${
                  active
                    ? 'bg-[#2563EB] border-[#1D4ED8] text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-[#2563EB] hover:bg-blue-50/50'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    active ? 'bg-[#F59E0B] text-[#0F172A]' : 'bg-blue-100 text-[#2563EB]'
                  }`}
                >
                  {tab.icon}
                </span>
                <div className="leading-tight">
                  <div className="text-xs sm:text-sm font-black whitespace-nowrap">{tab.label}</div>
                  <div className={`text-[10px] font-bold whitespace-nowrap ${active ? 'text-[#FBBF24]' : 'text-slate-500'}`}>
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
