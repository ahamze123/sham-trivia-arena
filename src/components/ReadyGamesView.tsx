import React, { useState } from 'react';
import type { SpecialGameDefinition } from '../types/game';
import { PageTop, Pic } from './ui';
import { TeamsSheet, type StartGameParams } from './NewGameView';
import { shortName } from './GamePlayView';
import { categoryEmoji } from '../utils/pictures';
import { soundEngine } from '../utils/sound';
import { useEnglish } from '../utils/english';

export const ReadyGamesView: React.FC<{
  games: SpecialGameDefinition[];
  onStart: (p: { special: SpecialGameDefinition } & Pick<StartGameParams, 'team1Name' | 'team2Name' | 'team1Lifelines' | 'team2Lifelines' | 'seconds'>) => void;
  onSham: () => void;
  onBack: () => void;
}> = ({ games, onStart, onSham, onBack }) => {
  const { nameOf, tr } = useEnglish();
  const [chosen, setChosen] = useState<SpecialGameDefinition | null>(null);
  return (
    <div>
      <PageTop title={tr('ألعاب جاهزة')} onBack={onBack} />
      <main className="mx-auto grid max-w-2xl gap-4 px-4 py-3 safe-bottom">
        <button type="button" className="key !justify-start !p-4 text-start" onClick={onSham}>
          <Pic e="☕" size={64} />
          <span>
            <span className="block text-xl font-extrabold">{tr('سهرة الشام')}</span>
            <span className="block text-base font-medium text-[var(--soft)]">{tr('6 فئات شامية، 36 سؤال')}</span>
          </span>
        </button>
        {games.map((g) => (
          <button key={g.id} type="button" className="key !justify-start !p-4 text-start" onClick={() => { soundEngine.playClick(); setChosen(g); }}>
            <Pic e={categoryEmoji(g)} size={64} />
            <span>
              <span className="block text-xl font-extrabold">{shortName(nameOf(g.id, g.title))}</span>
              <span className="block text-base font-medium text-[var(--soft)]">{tr('لعبة قصيرة، 18 سؤال')}</span>
            </span>
          </button>
        ))}
      </main>
      {chosen && <TeamsSheet title={shortName(nameOf(chosen.id, chosen.title))} onClose={() => setChosen(null)} onStart={(p) => onStart({ special: chosen, ...p })} />}
    </div>
  );
};
