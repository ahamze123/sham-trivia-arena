import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { TournamentMatch, TournamentState } from '../types/game';
import { PageTop, Pic, Sheet } from './ui';
import { shuffle } from '../data/catalog';
import { loadShortGame, saveShortGame } from '../utils/storage';
import { soundEngine } from '../utils/sound';
import { useEnglish } from '../utils/english';

export function buildTournamentBracket(name: string, teamNames: string[], size: 4 | 8, short = false): TournamentState {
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
    name: name.trim() || 'بطولتنا',
    size,
    teams: padded,
    matches,
    createdAt: Date.now(),
    short,
  };
}

const roundName = (round: number, size: 4 | 8) => {
  const last = size === 4 ? 1 : 2;
  return round === last ? 'النهائي' : round === last - 1 ? 'نصف النهائي' : 'ربع النهائي';
};

export const TournamentView: React.FC<{
  tournaments: TournamentState[];
  onCreateTournament: (t: TournamentState) => void;
  onDeleteTournament: (id: string) => void;
  onPlayMatch: (tournamentId: string, match: TournamentMatch) => void;
  /** The tournament that was just played */
  initialId: string | null;
  /** This match has a game that is not finished yet */
  isStarted: (tournament: TournamentState, match: TournamentMatch) => boolean;
  onBack: () => void;
}> = ({ tournaments, onCreateTournament, onDeleteTournament, onPlayMatch, initialId, isStarted, onBack }) => {
  const { tr, teamOf } = useEnglish();
  const [openId, setOpenId] = useState<string | null>(initialId || tournaments[0]?.id || null);
  const [creating, setCreating] = useState(tournaments.length === 0);
  const [size, setSize] = useState<4 | 8>(4);
  const [short, setShort] = useState(loadShortGame);
  const [names, setNames] = useState<string[]>(Array(8).fill(''));
  const [deleting, setDeleting] = useState(false);

  const t = creating ? null : tournaments.find((x) => x.id === openId) || tournaments[0] || null;
  const champion = t?.matches[t.matches.length - 1].winner;

  const create = () => {
    soundEngine.playAwardPoints();
    const made = buildTournamentBracket('', names.slice(0, size), size, short);
    onCreateTournament(made);
    setOpenId(made.id);
    setCreating(false);
  };

  return (
    <div>
      <PageTop title={tr('بطولة')} onBack={onBack}>
        {t && (
          <>
            <button type="button" className="key key-round" aria-label={tr('احذف البطولة')} onClick={() => setDeleting(true)}><Trash2 className="h-5 w-5" /></button>
            <button type="button" className="key !min-h-12" onClick={() => setCreating(true)}>{tr('جديدة')}</button>
          </>
        )}
      </PageTop>
      <main className="mx-auto max-w-2xl px-4 py-3 safe-bottom">
        {!t ? (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-3">
              {([4, 8] as const).map((n) => (
                <button key={n} type="button" aria-pressed={size === n} className={`key ${size === n ? 'key-blue' : ''}`} onClick={() => setSize(n)}>
                  {n === 4 ? tr('4 فرق') : tr('8 فرق')}
                </button>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: size }, (_, i) => (
                <input key={i} className="field" value={names[i]} maxLength={22} placeholder={teamOf(`فريق ${i + 1}`)} aria-label={tr('اسم الفريق {n}', { n: i + 1 })}
                  onChange={(e) => setNames((p) => p.map((v, j) => (j === i ? e.target.value : v)))} />
              ))}
            </div>
            <div role="group" aria-label={tr('كل مباراة')} className="flex items-center gap-2">
              <span className="text-base font-bold">{tr('كل مباراة')}</span>
              <div className="grid flex-1 grid-cols-2 gap-2">
                {[false, true].map((v) => (
                  <button key={String(v)} type="button" className="chip level" aria-pressed={short === v} onClick={() => { soundEngine.playClick(); setShort(v); saveShortGame(v); }}>
                    {v ? tr('18 سؤال') : tr('36 سؤال')}
                  </button>
                ))}
              </div>
            </div>
            <button type="button" className="key key-lamp key-big" onClick={create}>{tr('اعمل القرعة')}</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {champion && (
              <div className="pop rounded-3xl bg-[var(--blue)] p-5 text-center text-white">
                <Pic e="🏆" size={90} />
                <p className="text-3xl font-extrabold">{tr('{name} بطل البطولة!', { name: teamOf(champion) })}</p>
              </div>
            )}
            {Array.from({ length: t.size === 4 ? 2 : 3 }, (_, r) => (
              <section key={r}>
                <h2 className="mb-2 text-xl font-extrabold">{tr(roundName(r, t.size))}</h2>
                <div className="grid grid-cols-1 gap-3">
                  {t.matches.filter((m) => m.round === r).map((m) => (
                    <div key={m.id} className="card flex items-center gap-3 p-4">
                      <div className="min-w-0 flex-1 text-lg font-bold">
                        {([[m.teamA, m.scoreA], [m.teamB, m.scoreB]] as const).map(([name, score], i) => (
                          <p key={i} className={`flex justify-between gap-2 ${m.winner && m.winner !== name ? 'opacity-50' : ''}`}>
                            <span className="truncate">{name ? teamOf(name) : tr('بانتظار الفائز')}</span>
                            {score !== null && <span className="tabular-nums">{score}</span>}
                          </p>
                        ))}
                      </div>
                      {m.teamA && m.teamB && !m.winner && (
                        <button type="button" className="key key-lamp" onClick={() => onPlayMatch(t.id, m)}>{isStarted(t, m) ? tr('كمّلوا') : tr('العبوا')}</button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
      {deleting && t && (
        <Sheet title={tr('نحذف البطولة؟')} onClose={() => setDeleting(false)}>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="key" onClick={() => setDeleting(false)}>{tr('لا')}</button>
            <button type="button" className="key key-t2" onClick={() => { onDeleteTournament(t.id); setDeleting(false); if (tournaments.length <= 1) setCreating(true); }}>{tr('احذفها')}</button>
          </div>
        </Sheet>
      )}
    </div>
  );
};
