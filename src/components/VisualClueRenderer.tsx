import React, { useState } from 'react';
import type { VisualChallengeSpec, VisualGridSpec, WordKind, WordPuzzleItem } from '../types/game';
import { Pic } from './ui';
import { wordPicture } from '../utils/pictures';

/** Picture games: zoomed in, without colours, or blurred. The answer shows the whole picture. */
export const VisualChallengeCard: React.FC<{
  spec: VisualChallengeSpec;
  revealed: boolean;
  /** Blur step: 0 → 600 points, 1 → 400, 2 → 200 */
  blurStep?: number;
  onBlurStepChange?: (nextStep: number) => void;
}> = ({ spec, revealed, blurStep, onBlurStepChange }) => {
  const [ownStep, setOwnStep] = useState(0);
  const step = blurStep ?? ownStep;
  const clearer = () => (onBlurStepChange ? onBlurStepChange(Math.min(2, step + 1)) : setOwnStep(Math.min(2, step + 1)));

  const scale = spec.mode === 'zoom' && !revealed ? spec.zoomScale || 3.8 : 1;
  const blur = spec.mode === 'blur' && !revealed ? [spec.blurPx || 16, 9, 3.5][step] : 0;
  const grey = spec.mode === 'colorize' && !revealed;

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="w-full overflow-hidden rounded-3xl bg-[var(--card)]" style={{ aspectRatio: '4 / 3', maxHeight: '34dvh' }}>
        <img
          src={`${import.meta.env.BASE_URL}images/clues/${spec.artId}.jpg`}
          alt=""
          className="h-full w-full object-cover transition-all duration-700"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: spec.zoomOrigin || '50% 50%',
            filter: blur ? `blur(${blur}px)` : grey ? 'grayscale(1) contrast(1.15)' : 'none',
          }}
        />
      </div>
      {spec.mode === 'blur' && !revealed && step < 2 && (
        <button type="button" onClick={clearer} className="key">
          وضّح شوي <span className="text-[var(--t2-text)]" dir="ltr">−200</span>
        </button>
      )}
    </div>
  );
};

/** "ابحث شوي": the right cell lights up with the answer. */
export const VisualGridCard: React.FC<{ spec: VisualGridSpec; revealed: boolean }> = ({ spec, revealed }) => {
  const right = new Set(spec.highlightIndices);
  return (
    <div
      dir="ltr"
      className="card grid w-full max-w-md gap-1 p-3"
      style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}
    >
      {spec.cells.map((cell, i) => (
        <span
          key={i}
          className={`grid aspect-square place-items-center rounded-lg font-bold leading-none ${
            revealed && right.has(i) ? 'pop bg-[var(--lamp)] text-[#14213d]' : revealed ? 'opacity-35' : ''
          }`}
          style={{ fontSize: `min(${Math.round(250 / spec.cols)}px, ${Math.round(66 / spec.cols)}vw)` }}
        >
          {cell}
        </span>
      ))}
    </div>
  );
};

const KIND_PIC: Record<WordKind, string> = { إنسان: '🙂', حيوان: '🐾', جماد: '🪑', نبات: '🌿', بلاد: '🗺️' };

/** "إنسان حيوان جماد نبات": letter boxes with a few letters open; the answer opens them all. */
export const WordBoxes: React.FC<{ words: WordPuzzleItem[]; revealed: boolean }> = ({ words, revealed }) => (
  <div className="grid w-full max-w-lg gap-5">
    {words.map(({ kind, word, show }) => {
      const letters = [...word];
      const open = new Set(show);
      return (
        <div key={word} className="grid justify-items-center gap-2">
          <span className="flex items-center gap-2 text-xl font-bold">
            <Pic e={(revealed && kind !== 'إنسان' && wordPicture(word)) || KIND_PIC[kind]} size={revealed ? 44 : 34} />
            {kind}
          </span>
          <div className="flex w-full justify-center gap-1.5" role="img" aria-label={revealed ? word : letters.map((l, i) => (open.has(i) ? l : 'فراغ')).join(' ')}>
            {letters.map((letter, i) => {
              const given = open.has(i);
              return (
                <span
                  key={i}
                  className={`grid h-[min(56px,8dvh)] min-w-0 max-w-12 flex-1 place-items-center rounded-xl text-[min(30px,4.6dvh)] font-extrabold leading-none ${
                    given
                      ? 'bg-[var(--blue)] text-white'
                      : revealed
                        ? 'pop bg-[var(--lamp)] text-[#14213d]'
                        : 'border-[3px] border-dashed border-[var(--blue)] bg-[var(--card)]'
                  }`}
                >
                  {given || revealed ? letter : ''}
                </span>
              );
            })}
          </div>
        </div>
      );
    })}
  </div>
);
