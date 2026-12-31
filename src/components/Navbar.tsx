import React from 'react';
import { Volume2, VolumeX, Download, BookmarkCheck, PlusCircle, HelpCircle, Sparkles } from 'lucide-react';
import { ShamLogo } from './Icons';
import type { AppRoute } from '../types/game';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  savedGamesCount: number;
  muted: boolean;
  onToggleMute: () => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  savedGamesCount,
  muted,
  onToggleMute,
  canInstallPwa,
  onInstallPwa,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0b3b28]/95 backdrop-blur-md border-b-2 border-[#c8922a]/50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Right side (RTL start): Damascene Emblem + Navigation */}
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
            title="الصفحة الرئيسية — ليالي الشام"
          >
            <ShamLogo variant="gold" size="sm" />
          </button>

          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3.5 sm:px-4 py-1.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                route === 'home'
                  ? 'bg-[#e6b44c] text-[#0b2a1e] shadow-sm'
                  : 'text-[#faf6ee]/90 hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>الديوان</span>
            </button>

            <button
              onClick={() => onNavigate('my-games')}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                route === 'my-games'
                  ? 'bg-[#e6b44c] text-[#0b2a1e] shadow-sm'
                  : 'text-[#faf6ee]/90 hover:bg-white/10'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>سهراتي</span>
              {savedGamesCount > 0 && (
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-md font-black ${
                    route === 'my-games' ? 'bg-[#0b3b28] text-[#f5d78e]' : 'bg-[#b84a39] text-white'
                  }`}
                >
                  {savedGamesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('creator')}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer hidden sm:flex items-center gap-1.5 ${
                route === 'creator'
                  ? 'bg-[#e6b44c] text-[#0b2a1e] shadow-sm'
                  : 'text-[#faf6ee]/90 hover:bg-white/10'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>صانع الفئات</span>
            </button>

            <button
              onClick={() => onNavigate('rules')}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer hidden md:flex items-center gap-1.5 ${
                route === 'rules'
                  ? 'bg-[#e6b44c] text-[#0b2a1e] shadow-sm'
                  : 'text-[#faf6ee]/90 hover:bg-white/10'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>قوانين السهرة</span>
            </button>
          </nav>
        </div>

        {/* Left side (RTL end): Mobile quick actions + Sound + Install PWA */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('creator')}
            className="sm:hidden p-2 rounded-xl text-[#faf6ee] hover:bg-white/10 cursor-pointer"
            title="صانع الفئات"
          >
            <PlusCircle className="w-5 h-5" />
          </button>

          <button
            onClick={() => onNavigate('rules')}
            className="md:hidden p-2 rounded-xl text-[#faf6ee] hover:bg-white/10 cursor-pointer"
            title="قوانين السهرة"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            onClick={onToggleMute}
            className="p-2 rounded-xl bg-white/10 border border-[#e6b44c]/40 text-[#f5d78e] hover:bg-white/20 transition-colors cursor-pointer"
            title={muted ? 'تشغيل الأصوات' : 'كتم الأصوات'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {canInstallPwa && (
            <button
              onClick={onInstallPwa}
              className="px-3.5 py-1.5 rounded-xl bg-[#c8922a] hover:bg-[#b57e1f] text-[#0b2a1e] text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">تثبيت التطبيق</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
