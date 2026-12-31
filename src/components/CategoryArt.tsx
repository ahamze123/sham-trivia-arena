import React from 'react';
import {
  BookOpen,
  Brain,
  Building2,
  Car,
  Clapperboard,
  Compass,
  Crown,
  Dumbbell,
  Eye,
  Film,
  Flag,
  Flower2,
  Gamepad2,
  Globe2,
  Grid3x3,
  Languages,
  Landmark,
  Lightbulb,
  MessageCircle,
  Mic2,
  Moon,
  Music,
  Palette,
  PawPrint,
  Repeat2,
  Rocket,
  Shield,
  ShoppingCart,
  Smile,
  Sparkles,
  Star,
  Swords,
  Tag,
  Target,
  Trophy,
  Tv,
  UtensilsCrossed,
  Volume2,
  Wand2,
  ZoomIn,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Simple, Uniform, Clean Coded Category Logos!
 * Every single category uses the SAME vibrant Indigo-Blue identity (#2563EB -> #1D4ED8)
 * with crisp white/amber minimalist vector icons — zero visual clutter, instant render.
 */
const CATEGORY_ICON_MAP: Record<string, { Icon: LucideIcon; tag?: string }> = {
  // Bilad al-Sham & Supermarket
  bilad_sham: { Icon: Landmark, tag: 'الشام' },
  sham_drama: { Icon: Tv, tag: 'دراما' },
  sham_slang: { Icon: MessageCircle, tag: 'أمثال' },
  supermarket: { Icon: ShoppingCart, tag: 'سوق' },

  // Interactive Challenges
  khammen_sot: { Icon: Volume2, tag: 'صوت' },
  zoom: { Icon: ZoomIn, tag: 'زوم' },
  lawen: { Icon: Palette, tag: 'ألوان' },
  waddeh: { Icon: Eye, tag: '600↓' },
  ibhas: { Icon: Target, tag: 'بحث' },
  jamad: { Icon: Grid3x3, tag: 'حروف' },

  // Entertainment & Fandoms (including 5 new categories!)
  lotr: { Icon: Crown, tag: 'LOTR' },
  marvel: { Icon: Shield, tag: 'MCU' },
  harry_potter: { Icon: Wand2, tag: 'HP' },
  kpop_dh: { Icon: Mic2, tag: 'K-POP' },
  ninjago: { Icon: Swords, tag: 'NINJA' },
  raven: { Icon: Sparkles, tag: 'RAVEN' },
  zack_cody: { Icon: Building2, tag: 'HOTEL' },
  movies: { Icon: Clapperboard, tag: 'أفلام' },
  turkish: { Icon: Film, tag: 'تركي' },
  music: { Icon: Music, tag: 'طرب' },

  // Brain Teasers & Languages
  riddles: { Icon: Brain, tag: 'عربي' },
  brain_en: { Icon: Lightbulb, tag: 'EN' },
  arabic_lang: { Icon: BookOpen, tag: 'عربي' },
  english_lang: { Icon: Languages, tag: 'EN' },
  kalimat_ar: { Icon: MessageCircle, tag: 'كلمات' },
  kalimat_en: { Icon: Languages, tag: 'WORDS' },
  nahou: { Icon: BookOpen, tag: 'نحو' },

  // Sports
  football: { Icon: Trophy, tag: 'كرة' },
  legends: { Icon: Star, tag: 'أساطير' },
  worldcup: { Icon: Globe2, tag: 'مونديال' },
  sports: { Icon: Dumbbell, tag: 'رياضة' },

  // Anime, Gaming, Fun & World
  anime: { Icon: Sparkles, tag: 'أنمي' },
  games: { Icon: Gamepad2, tag: 'ألعاب' },
  food: { Icon: UtensilsCrossed, tag: 'أكلات' },
  cars: { Icon: Car, tag: 'سيارات' },
  brands: { Icon: Tag, tag: 'ماركات' },
  flags: { Icon: Flag, tag: 'أعلام' },
  landmarks: { Icon: Compass, tag: 'معالم' },
  quran: { Icon: BookOpen, tag: 'قرآن' },
  islamic: { Icon: Moon, tag: 'إسلامي' },
  ramadan: { Icon: Moon, tag: 'رمضان' },

  // Kids (same clean uniform style!)
  kids_animals: { Icon: PawPrint, tag: 'صغار' },
  kids_cartoons: { Icon: Tv, tag: 'صغار' },
  kids_cartoon: { Icon: Tv, tag: 'صغار' },
  kids_colors: { Icon: Palette, tag: 'صغار' },
  kids_vehicles: { Icon: Rocket, tag: 'صغار' },
  kids_garden: { Icon: Flower2, tag: 'صغار' },
  kids_gaming: { Icon: Gamepad2, tag: 'صغار' },
  kids_heroes: { Icon: Shield, tag: 'صغار' },
  kids_spacetoon: { Icon: Star, tag: 'صغار' },
  kids_football: { Icon: Trophy, tag: 'صغار' },
  kids_sham: { Icon: Landmark, tag: 'صغار' },
  kids_emoji: { Icon: Smile, tag: 'صغار' },
  kids_reverse: { Icon: Repeat2, tag: 'صغار' },
  kids_food: { Icon: UtensilsCrossed, tag: 'صغار' },
  kids_islamic: { Icon: Moon, tag: 'صغار' },
  custom: { Icon: Sparkles, tag: 'خاص' },
};

const ALIAS_MAP: Record<string, string> = {
  syria: 'bilad_sham',
  lebanon: 'bilad_sham',
  jordan: 'bilad_sham',
  palestine: 'bilad_sham',
  kids_cartoon: 'kids_cartoons',
};

export const CategoryArt: React.FC<{
  artKey: string;
  className?: string;
  compact?: boolean;
}> = ({ artKey, className = 'w-full h-full', compact = false }) => {
  const key = ALIAS_MAP[artKey] || artKey;
  const entry = CATEGORY_ICON_MAP[key] || CATEGORY_ICON_MAP.custom;
  const Icon = entry.Icon;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] flex items-center justify-center select-none ${className}`}
    >
      {/* Minimalist subtle geometric rings */}
      <div className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-8 -left-6 w-24 h-24 rounded-full bg-[#F59E0B]/15" />

      {/* Crisp Centered Coded Vector Emblem */}
      <div
        className={`relative z-10 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-[2px] flex items-center justify-center shadow-sm ${
          compact ? 'w-8 h-8 rounded-lg' : 'w-14 h-14 sm:w-16 sm:h-16'
        }`}
      >
        <Icon
          className={`text-[#FBBF24] drop-shadow-xs ${
            compact ? 'w-4 h-4 stroke-[2.4]' : 'w-8 h-8 sm:w-9 sm:h-9 stroke-[2.2]'
          }`}
        />
      </div>
    </div>
  );
};
