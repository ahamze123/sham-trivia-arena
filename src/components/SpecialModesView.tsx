import React, { useState } from 'react';
import { Play, X, Sparkles } from 'lucide-react';
import type { LifelineId, SpecialGameDefinition } from '../types/game';
import { CategoryArt } from './CategoryArt';
import { LIFELINES, LifelineIconSvg } from './Icons';
import { soundEngine } from '../utils/sound';

interface SpecialModesViewProps {
  mode: 'special' | 'ramadan' | 'worldcup';
  games: SpecialGameDefinition[];
  onStartSpecialGame: (params: {
    special: SpecialGameDefinition;
    team1Name: string;
    team2Name: string;
    team1Lifelines: LifelineId[];
    team2Lifelines: LifelineId[];
  }) => void;
}

const DEFAULT_LIFELINES: LifelineId[] = ['two_answers', 'call_friend', 'pit'];

export const SpecialModesView: React.FC<SpecialModesViewProps> = ({
  mode,
  games,
  onStartSpecialGame,
}) => {
  const [selectedSpecial, setSelectedSpecial] = useState<SpecialGameDefinition | null>(null);
  const [team1Name, setTeam1Name] = useState('فريق الياسمين');
  const [team2Name, setTeam2Name] = useState('فريق الأرز');
  const [team1Lifelines, setTeam1Lifelines] = useState<LifelineId[]>(DEFAULT_LIFELINES);
  const [team2Lifelines, setTeam2Lifelines] = useState<LifelineId[]>(DEFAULT_LIFELINES);

  const filtered = games.filter((g) => g.mode === mode);

  const toggleLL = (team: 0 | 1, id: LifelineId) => {
    soundEngine.playClick();
    const setter = team === 0 ? setTeam1Lifelines : setTeam2Lifelines;
    setter((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleLaunch = () => {
    if (!selectedSpecial) return;
    soundEngine.playAwardPoints();
    onStartSpecialGame({
      special: selectedSpecial,
      team1Name: team1Name.trim() || 'فريق أ',
      team2Name: team2Name.trim() || 'فريق ب',
      team1Lifelines: team1Lifelines.length === 3 ? team1Lifelines : DEFAULT_LIFELINES,
      team2Lifelines: team2Lifelines.length === 3 ? team2Lifelines : DEFAULT_LIFELINES,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-xl bg-[#f2ead8] border border-[#d6c299] text-[#0b3b28] text-xs font-black mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#c8922a]" />
          <span>مجانية وجاهزة للعب الفوري</span>
        </span>
        <h2 className="font-sham-display text-3xl sm:text-4xl font-bold text-[#0b3b28] mb-2">
          {mode === 'special'
            ? 'مكتبة السهرات الخاصة'
            : mode === 'ramadan'
              ? 'رمضانيات ليالي الشام 🌙'
              : 'إصدارات كأس العالم ⚽'}
        </h2>
        <p className="text-sm sm:text-base text-[#5e5244] font-semibold max-w-xl mx-auto">
          كل سهرة مكونة من ١٨ سؤالاً متخصصاً بـ ٣ مستويات صعوبة (٢٠٠ - ٤٠٠ - ٦٠٠) مع لوحة الديوان الشامية الكاملة ووسائل المساعدة!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((game) => (
          <div
            key={game.id}
            onClick={() => {
              soundEngine.playClick();
              setSelectedSpecial(game);
            }}
            className="group bg-[#fffdf8] rounded-3xl border-2 border-[#dfd1b4] hover:border-[#c8922a] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#efe7d6] relative overflow-hidden">
              <CategoryArt artKey={game.artKey} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a]/60 text-xs font-black shadow-sm">
                مجاني • 18 سؤال
              </span>
              <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-[#0e1e24]/90 text-[#faf6ee] text-xs font-bold">
                {game.tag}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-black text-[#0b3b28] mb-1.5">{game.title}</h3>
                <p className="text-sm text-[#5e5244] font-semibold leading-relaxed mb-4">
                  {game.subtitle}
                </p>
              </div>
              <button
                type="button"
                className="w-full py-2.5 rounded-xl sham-cta-emerald text-[#f5d78e] font-black text-base flex items-center justify-center gap-2 transition-transform group-hover:scale-[1.02] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>ابدأ السهرة</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Team Setup Modal for Special Game */}
      {selectedSpecial && (
        <div
          onClick={() => setSelectedSpecial(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fffdf8] rounded-3xl border-2 border-[#c8922a] max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl animate-sj-pop my-8"
          >
            <div className="flex items-start justify-between gap-3 mb-5 pb-3 border-b border-[#e6d8bd]">
              <div className="text-right min-w-0">
                <span className="inline-block px-3.5 py-1 rounded-xl bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] text-xs font-black mb-1.5">
                  {selectedSpecial.tag}
                </span>
                <h3 className="font-sham-display text-2xl sm:text-3xl font-bold text-[#0b3b28] leading-tight">
                  {selectedSpecial.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5e5244] font-semibold mt-1">
                  أدخل أسماء الفريقين واختر ٣ وسائل مساعدة لكل فريق
                </p>
              </div>
              <button
                onClick={() => setSelectedSpecial(null)}
                className="w-9 h-9 rounded-xl bg-[#efe7d6] hover:bg-[#e2d4b7] text-[#1e1b18] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              {[0, 1].map((idx) => {
                const isFirst = idx === 0;
                const val = isFirst ? team1Name : team2Name;
                const setVal = isFirst ? setTeam1Name : setTeam2Name;
                const lls = isFirst ? team1Lifelines : team2Lifelines;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-4 border ${
                      isFirst ? 'bg-[#eef7f1] border-[#0f5132]/30' : 'bg-[#fdf1ee] border-[#b84a39]/30'
                    }`}
                  >
                    <label
                      className={`block text-sm font-black mb-2 ${
                        isFirst ? 'text-[#0b3b28]' : 'text-[#8f3426]'
                      }`}
                    >
                      {isFirst ? 'الفريق الأول' : 'الفريق الثاني'}
                    </label>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setVal(e.target.value)}
                      className="w-full py-2 px-4 rounded-xl bg-white border border-[#d6c299] font-bold text-sm mb-3 focus:outline-none focus:border-[#0f5132]"
                    />
                    <p className="text-xs font-bold text-[#5e5244] mb-2">
                      وسائل المساعدة ({lls.length}/3):
                    </p>
                    <div className="flex items-center justify-between gap-1.5">
                      {LIFELINES.map((ll) => {
                        const active = lls.includes(ll.id);
                        return (
                          <button
                            key={ll.id}
                            type="button"
                            onClick={() => toggleLL(idx as 0 | 1, ll.id)}
                            title={ll.name}
                            className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center border-2 transition-all cursor-pointer ${
                              active ? 'scale-110 shadow-sm' : 'opacity-40 grayscale'
                            }`}
                            style={{ borderColor: ll.color }}
                          >
                            <LifelineIconSvg id={ll.id} className="w-5 h-5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <button
                onClick={handleLaunch}
                className="px-12 py-3.5 rounded-2xl sham-cta-emerald text-[#f5d78e] font-black text-lg shadow-lg hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>ابدأ السهرة</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
