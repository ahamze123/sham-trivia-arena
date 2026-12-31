import React, { useEffect, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Download,
  BookmarkCheck,
  PlusCircle,
  HelpCircle,
  Sparkles,
  Maximize2,
  Minimize2,
} from 'lucide-react';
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
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if unsupported by browser
    }
  };

  const navItems: Array<{
    id: AppRoute;
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    { id: 'home', label: 'الديوان', mobileLabel: 'الديوان', icon: <Sparkles className="w-3.5 h-3.5 shrink-0" /> },
    {
      id: 'my-games',
      label: 'سهراتي',
      mobileLabel: 'سهراتي',
      icon: <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />,
      badge: savedGamesCount > 0 ? savedGamesCount : undefined,
    },
    { id: 'creator', label: 'صانع الفئات', mobileLabel: 'صانع فئة', icon: <PlusCircle className="w-3.5 h-3.5 shrink-0" /> },
    { id: 'rules', label: 'قوانين السهرة', mobileLabel: 'القوانين', icon: <HelpCircle className="w-3.5 h-3.5 shrink-0" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-b-2 border-[#2563EB]/60 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 md:gap-5 min-w-0">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity shrink-0"
              title="الصفحة الرئيسية — ليالي الشام"
            >
              <ShamLogo variant="gold" size="sm" />
            </button>

            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                      active
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-md font-black ${
                          active ? 'bg-[#F59E0B] text-[#0F172A]' : 'bg-[#F43F5E] text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl bg-white/10 border border-white/15 text-[#FBBF24] hover:bg-white/20 transition-colors cursor-pointer"
              title={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onToggleMute}
              className="p-2 rounded-xl bg-white/10 border border-white/15 text-[#FBBF24] hover:bg-white/20 transition-colors cursor-pointer"
              title={muted ? 'تشغيل الأصوات' : 'كتم الأصوات'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {canInstallPwa && (
              <button
                onClick={onInstallPwa}
                className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">تثبيت</span>
              </button>
            )}
          </div>
        </div>

        {/* Clean 4-column mobile nav bar (zero horizontal overflow at 390px!) */}
        <nav className="md:hidden grid grid-cols-4 gap-1.5 pb-2 pt-1.5 border-t border-white/10">
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 px-1.5 rounded-xl text-[11px] font-extrabold transition-all cursor-pointer flex items-center justify-center gap-1 min-w-0 ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-white/5 text-slate-200 hover:bg-white/15'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.mobileLabel}</span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] px-1 rounded font-black shrink-0 ${
                      active ? 'bg-[#F59E0B] text-[#0F172A]' : 'bg-[#F43F5E] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
