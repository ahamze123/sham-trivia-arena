import React, { useState } from 'react';
import { Trophy, Play, Trash2, Plus, Crown } from 'lucide-react';
import type { TournamentMatch, TournamentState } from '../types/game';
import { shuffle } from '../data/catalog';
import { soundEngine } from '../utils/sound';

interface TournamentViewProps {
  tournaments: TournamentState[];
  onCreateTournament: (t: TournamentState) => void;
  onDeleteTournament: (id: string) => void;
  onPlayMatch: (tournamentId: string, match: TournamentMatch) => void;
}

export function buildTournamentBracket(name: string, teamNames: string[], size: 4 | 8): TournamentState {
  const padded = shuffle(
    Array.from({ length: size }, (_, i) => teamNames[i]?.trim() || `فريق ${i + 1}`)
  );

  const matches: TournamentMatch[] = [];
  const totalRounds = size === 4 ? 2 : 3;

  // Round 0 matches
  for (let i = 0; i < size / 2; i++) {
    matches.push({
      id: `r0-m${i}`,
      round: 0,
      matchIndex: i,
      teamA: padded[i * 2],
      teamB: padded[i * 2 + 1],
      scoreA: null,
      scoreB: null,
      winner: null,
    });
  }

  // Subsequent rounds
  for (let r = 1; r < totalRounds; r++) {
    const count = size / Math.pow(2, r + 1);
    for (let i = 0; i < count; i++) {
      matches.push({
        id: `r${r}-m${i}`,
        round: r,
        matchIndex: i,
        teamA: null,
        teamB: null,
        scoreA: null,
        scoreB: null,
        winner: null,
      });
    }
  }

  return {
    id: `tourn-${Date.now()}`,
    name: name.trim() || 'بطولة سين جيم',
    size,
    teams: padded,
    matches,
    createdAt: Date.now(),
  };
}

export const TournamentView: React.FC<TournamentViewProps> = ({
  tournaments,
  onCreateTournament,
  onDeleteTournament,
  onPlayMatch,
}) => {
  const [selectedTournId, setSelectedTournId] = useState<string | null>(tournaments[0]?.id || null);
  const [tournName, setTournName] = useState('بطولة السهرة الكبرى');
  const [size, setSize] = useState<4 | 8>(4);
  const [teams, setTeams] = useState<string[]>([
    'الصقور',
    'الذئاب',
    'النمور',
    'الأسود',
    'الفرسان',
    'النجوم',
    'العمالقة',
    'الأبطال',
  ]);

  const activeTourn = tournaments.find((t) => t.id === selectedTournId) || tournaments[0] || null;

  const handleCreate = () => {
    soundEngine.playAwardPoints();
    const created = buildTournamentBracket(tournName, teams.slice(0, size), size);
    onCreateTournament(created);
    setSelectedTournId(created.id);
  };

  const getRoundLabel = (round: number, totalSize: 4 | 8) => {
    if (totalSize === 4) {
      return round === 0 ? 'نصف النهائي' : 'المباراة النهائية 🏆';
    }
    if (round === 0) return 'ربع النهائي';
    if (round === 1) return 'نصف النهائي';
    return 'المباراة النهائية 🏆';
  };

  const finalMatch = activeTourn
    ? activeTourn.matches[activeTourn.matches.length - 1]
    : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20">
      {/* Create New Tournament Card */}
      <div className="bg-[#f4f5f7] rounded-[30px] p-6 sm:p-8 border border-gray-200 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#100a0a] flex items-center gap-2">
              <Trophy className="w-7 h-7 text-[#a90000]" />
              <span>إنشاء بطولة جديدة</span>
            </h2>
            <p className="text-sm text-[#707070] font-semibold mt-1">
              قرعة عشوائية تلقائية — والعب كل مباراة مباشرة بلوحة سين جيم الكاملة!
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white p-1 rounded-full border border-gray-200">
            {([4, 8] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-4 py-1.5 rounded-full text-sm font-black cursor-pointer transition-colors ${
                  size === s ? 'bg-[#a90000] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {s} فرق
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <div className="sm:col-span-2 lg:col-span-4">
            <input
              type="text"
              value={tournName}
              onChange={(e) => setTournName(e.target.value)}
              placeholder="اسم البطولة"
              className="w-full py-2.5 px-5 rounded-full bg-white border border-gray-300 font-extrabold text-sm sm:text-base focus:outline-none focus:border-[#a90000]"
            />
          </div>
          {Array.from({ length: size }, (_, i) => (
            <input
              key={i}
              type="text"
              value={teams[i] || ''}
              onChange={(e) => {
                const next = [...teams];
                next[i] = e.target.value;
                setTeams(next);
              }}
              placeholder={`اسم الفريق ${i + 1}`}
              className="py-2.5 px-4 rounded-full bg-white border border-gray-300 font-bold text-sm focus:outline-none focus:border-[#ff7445]"
            />
          ))}
        </div>

        <button
          onClick={handleCreate}
          className="px-8 py-3 rounded-full sj-cta-gradient text-white font-black text-base shadow-md hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>إجراء القرعة وإنشاء البطولة</span>
        </button>
      </div>

      {/* Existing Tournaments Tabs & Active Bracket */}
      {tournaments.length > 0 && activeTourn && (
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {tournaments.map((t) => (
              <div
                key={t.id}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-black cursor-pointer transition-all ${
                  activeTourn.id === t.id
                    ? 'bg-[#232333] text-white border-[#232333]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#ff7445]'
                }`}
                onClick={() => setSelectedTournId(t.id)}
              >
                <span>{t.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTournament(t.id);
                  }}
                  className="text-red-400 hover:text-red-600 cursor-pointer"
                  title="حذف البطولة"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Champion Banner */}
          {finalMatch?.winner && (
            <div className="mb-8 p-6 rounded-[28px] bg-gradient-to-l from-[#ffbe27] via-[#ff8b1f] to-[#e61e25] text-white text-center shadow-xl animate-sj-pop">
              <Crown className="w-12 h-12 mx-auto mb-2 text-yellow-200" />
              <p className="text-sm font-bold opacity-90">بطل {activeTourn.name}</p>
              <h3 className="text-3xl sm:text-4xl font-black mt-1">🏆 {finalMatch.winner} 🏆</h3>
            </div>
          )}

          {/* Bracket Rounds Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from(
              { length: activeTourn.size === 4 ? 2 : 3 },
              (_, roundIdx) => roundIdx
            ).map((roundIdx) => {
              const roundMatches = activeTourn.matches.filter((m) => m.round === roundIdx);
              return (
                <div key={roundIdx} className="space-y-4">
                  <div className="text-center py-2 px-4 rounded-full bg-[#ff7445] text-white font-black text-sm">
                    {getRoundLabel(roundIdx, activeTourn.size)}
                  </div>

                  {roundMatches.map((m) => {
                    const ready = Boolean(m.teamA && m.teamB && !m.winner);
                    return (
                      <div
                        key={m.id}
                        className="bg-white rounded-3xl border-2 border-gray-200 p-4 shadow-sm"
                      >
                        <div className="space-y-2 mb-3">
                          {[
                            { name: m.teamA, score: m.scoreA },
                            { name: m.teamB, score: m.scoreB },
                          ].map((side, i) => {
                            const isWinner = Boolean(side.name && m.winner === side.name);
                            return (
                              <div
                                key={i}
                                className={`flex items-center justify-between px-4 py-2.5 rounded-2xl font-extrabold text-sm ${
                                  isWinner
                                    ? 'bg-green-50 border border-green-400 text-[#186a24]'
                                    : 'bg-[#f4f5f7] text-[#241f1f]'
                                }`}
                              >
                                <span className="truncate">
                                  {isWinner ? '👑 ' : ''}
                                  {side.name || 'بانتظار المتأهل...'}
                                </span>
                                <span className="font-black text-base">
                                  {side.score !== null ? side.score : '—'}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {ready && (
                          <button
                            onClick={() => onPlayMatch(activeTourn.id, m)}
                            className="w-full py-2 rounded-full bg-[#a90000] hover:bg-[#880000] text-white font-black text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Play className="w-4 h-4 fill-current" />
                            <span>ابدأ المباراة</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
