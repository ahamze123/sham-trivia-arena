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
  const [team1Name, setTeam1Name] = useState('فريق أ');
  const [team2Name, setTeam2Name] = useState('فريق ب');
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
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#f4f5f7] text-[#a90000] text-xs font-black mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>مجانية وجاهزة للعب الفوري</span>
        </span>
        <h2 className="text-3xl font-black text-[#100a0a] mb-2">
          {mode === 'special'
            ? 'مكتبة الألعاب الخاصة'
            : mode === 'ramadan'
              ? 'ألعاب رمضانيات سين جيم'
              : 'إصدارات كأس العالم'}
        </h2>
        <p className="text-sm sm:text-base text-[#707070] font-semibold max-w-xl mx-auto">
          كل لعبة مكونة من ١٨ سؤالاً متخصصاً بـ ٣ مستويات صعوبة (٢٠٠ - ٤٠٠ - ٦٠٠) مع لوحة سين جيم الكاملة ووسائل المساعدة!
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
            className="group bg-white rounded-[26px] border-2 border-gray-200 hover:border-[#ff7445] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#cfe2f3] relative overflow-hidden">
              <CategoryArt artKey={game.artKey} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1b804e] text-white text-xs font-black shadow-sm">
                مجاني • 18 سؤال
              </span>
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#232333]/90 text-white text-xs font-bold">
                {game.tag}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-black text-[#100a0a] mb-1.5">{game.title}</h3>
                <p className="text-sm text-[#707070] font-semibold leading-relaxed mb-4">
                  {game.subtitle}
                </p>
              </div>
              <button
                type="button"
                className="w-full py-2.5 rounded-full text-white font-black text-base flex items-center justify-center gap-2 transition-transform group-hover:scale-[1.02] cursor-pointer"
                style={{ backgroundColor: game.accentColor }}
              >
                <Play className="w-4 h-4 fill-current" />
                <span>العب الآن</span>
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
            className="bg-white rounded-[30px] max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl animate-sj-pop my-8"
          >
            <button
              onClick={() => setSelectedSpecial(null)}
              className="absolute top-5 left-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <span
                className="inline-block px-4 py-1 rounded-full text-white text-xs font-black mb-2"
                style={{ backgroundColor: selectedSpecial.accentColor }}
              >
                {selectedSpecial.tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#100a0a]">
                {selectedSpecial.title}
              </h3>
              <p className="text-sm text-[#707070] font-semibold mt-1">
                أدخل أسماء الفريقين واختر ٣ وسائل مساعدة لكل فريق
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              {[0, 1].map((idx) => {
                const isFirst = idx === 0;
                const val = isFirst ? team1Name : team2Name;
                const setVal = isFirst ? setTeam1Name : setTeam2Name;
                const lls = isFirst ? team1Lifelines : team2Lifelines;
                return (
                  <div key={idx} className="bg-[#f4f5f7] rounded-2xl p-4">
                    <label className="block text-sm font-black text-[#a90000] mb-2">
                      {isFirst ? 'الفريق الأول' : 'الفريق الثاني'}
                    </label>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setVal(e.target.value)}
                      className="w-full py-2 px-4 rounded-full bg-white border border-gray-300 font-bold text-sm mb-3 focus:outline-none focus:border-[#ff7445]"
                    />
                    <p className="text-xs font-bold text-gray-600 mb-2">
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
                            className={`w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 transition-all cursor-pointer ${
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
                className="px-12 py-3.5 rounded-full sj-cta-gradient text-white font-black text-lg shadow-lg hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>ابدأ اللعب</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
