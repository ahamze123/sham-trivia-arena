import React from 'react';
import { Volume2, VolumeX, Download, BookmarkCheck, PlusCircle, HelpCircle, Play } from 'lucide-react';
import { SeenJeemLogo } from './Icons';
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
    <header className="sticky top-0 z-40 bg-[#f4f4f6]/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Right side (RTL start): Logo + Navigation */}
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
            title="الصفحة الرئيسية — سين جيم"
          >
            <SeenJeemLogo variant="gradient" size="sm" />
          </button>

          <nav className="flex items-center gap-1.5 sm:gap-3">
            <button
              onClick={() => onNavigate('home')}
              className={`px-4 py-1.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                route === 'home'
                  ? 'bg-[#a90000] text-white shadow-sm'
                  : 'text-[#241f1f] hover:bg-gray-200/70'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>العب</span>
            </button>

            <button
              onClick={() => onNavigate('my-games')}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                route === 'my-games'
                  ? 'bg-[#a90000] text-white shadow-sm'
                  : 'text-[#241f1f] hover:bg-gray-200/70'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>ألعابي</span>
              {savedGamesCount > 0 && (
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full font-extrabold ${
                    route === 'my-games' ? 'bg-white text-[#a90000]' : 'bg-[#ff7445] text-white'
                  }`}
                >
                  {savedGamesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('creator')}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer hidden sm:flex items-center gap-1.5 ${
                route === 'creator'
                  ? 'bg-[#a90000] text-white shadow-sm'
                  : 'text-[#241f1f] hover:bg-gray-200/70'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>صانع الأسئلة</span>
            </button>

            <button
              onClick={() => onNavigate('rules')}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer hidden md:flex items-center gap-1.5 ${
                route === 'rules'
                  ? 'bg-[#a90000] text-white shadow-sm'
                  : 'text-[#241f1f] hover:bg-gray-200/70'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>طريقة اللعب</span>
            </button>
          </nav>
        </div>

        {/* Left side (RTL end): Mobile quick actions + Sound + Install PWA */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('creator')}
            className="sm:hidden p-2 rounded-full text-[#241f1f] hover:bg-gray-200 cursor-pointer"
            title="صانع الأسئلة"
          >
            <PlusCircle className="w-5 h-5" />
          </button>

          <button
            onClick={() => onNavigate('rules')}
            className="md:hidden p-2 rounded-full text-[#241f1f] hover:bg-gray-200 cursor-pointer"
            title="طريقة اللعب"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            onClick={onToggleMute}
            className="p-2 rounded-full bg-white border border-gray-200 text-[#241f1f] hover:border-[#ff7445] hover:text-[#a90000] transition-colors cursor-pointer"
            title={muted ? 'تشغيل الأصوات' : 'كتم الأصوات'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {canInstallPwa && (
            <button
              onClick={onInstallPwa}
              className="px-3.5 py-1.5 rounded-full bg-[#1b804e] hover:bg-[#156a40] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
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
