import React from 'react';
import type { ActiveGameSession, AppRoute } from '../types/game';
import { Pic } from './ui';
import { LanguageSwitch, useEnglish } from '../utils/english';
import { setTv, useTv } from '../utils/tv';

export const HomeView: React.FC<{
  lastGame: ActiveGameSession | null;
  muted: boolean;
  darkMode: boolean;
  onToggleMute: () => void;
  onToggleDarkMode: () => void;
  onGo: (route: AppRoute) => void;
  onResume: (g: ActiveGameSession) => void;
  onJoinOnline: () => void;
  canInstall: boolean;
  onInstall: () => void;
}> = ({ lastGame, muted, darkMode, onToggleMute, onToggleDarkMode, onGo, onResume, onJoinOnline, canInstall, onInstall }) => {
  const { tr, english } = useEnglish();
  const { tv, can: canTv } = useTv();
  return (
    <div className="night flex min-h-[100dvh] flex-col px-5 safe-top safe-bottom">
      <div className="flex items-start justify-between">
        <button type="button" onClick={onToggleMute} aria-label={muted ? tr('شغّل الصوت') : tr('اكتم الصوت')} className="grid h-12 w-12 place-items-center">
          <Pic e={muted ? '🔇' : '🔊'} size={32} />
        </button>
        <LanguageSwitch />
        <button type="button" onClick={onToggleDarkMode} aria-label={darkMode ? tr('الوضع النهاري') : tr('الوضع الليلي')} className="grid h-12 w-12 place-items-center">
          <Pic e={darkMode ? '☀️' : '🌙'} size={32} />
        </button>
      </div>

      <main className="home mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-8 py-4 text-center">
        <div>
          <Pic e="🏮" size={150} className="swing mx-auto !block" />
          <h1 className={`mt-2 font-extrabold leading-tight ${english ? 'whitespace-nowrap text-[min(50px,12.6vw)]' : 'text-6xl'}`}>{tr('ليالي الشام')}</h1>
          <p className="mt-1 text-xl font-medium text-white/85">{tr('فريقين، أسئلة، ومين بيفوز؟')}</p>
        </div>

        <div className="home-keys grid w-full gap-8">
          <div className="grid w-full gap-4">
            <button type="button" className="key key-lamp key-big !min-h-[76px] !text-3xl" onClick={() => onGo('new')}>
              {tr('ابدأ اللعب')}
            </button>
            <button type="button" className="key key-t1" onClick={onJoinOnline}>
              <Pic e="🌍" size={28} /> {tr('انضم لغرفة أونلاين')}
            </button>
            {lastGame && (
              <button type="button" className="key key-blue" onClick={() => onResume(lastGame)}>
                <span className="min-w-0 truncate">{tr('كمّل آخر لعبة')} ({lastGame.teams[0].score} – {lastGame.teams[1].score})</span>
              </button>
            )}
          </div>

          <div className="grid w-full grid-cols-3 gap-3">
            {(
              [
                ['kids', '🧸', tr('للصغار')],
                ['ready', '🎁', tr('جاهزة')],
                ['tournament', '🏆', tr('بطولة')],
              ] as const
            ).map(([route, e, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => onGo(route)}
                className={`key !flex-col !gap-1 !py-3 ${english ? '!px-1 !text-[min(1.0625rem,4.2vw)]' : '!px-2'}`}
                style={{ '--face': '#2b3f96', '--edge': '#0f1a4b', color: '#fff' } as React.CSSProperties}
              >
                <Pic e={e} size={58} /> {label}
              </button>
            ))}
          </div>
        </div>
      </main>

      <nav className="mx-auto flex flex-wrap justify-center gap-x-6 text-lg font-bold text-white/85">
        <button type="button" className="min-h-12" onClick={() => onGo('rules')}>{tr('كيف نلعب')}</button>
        <button type="button" className="min-h-12" onClick={() => onGo('my-games')}>{tr('ألعابي')}</button>
        <button type="button" className="min-h-12" onClick={() => onGo('creator')}>{tr('أسئلتي')}</button>
        {canTv && <button type="button" className="min-h-12" aria-pressed={tv} onClick={() => setTv(!tv)}><Pic e="📺" size={26} /> {tv ? tr('أطفئ وضع التلفزيون') : tr('وضع التلفزيون')}</button>}
        {canInstall && <button type="button" className="min-h-12" onClick={onInstall}>{tr('نزّل التطبيق')}</button>}
      </nav>
    </div>
  );
};
