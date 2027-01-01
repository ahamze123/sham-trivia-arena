import React, { useState } from 'react';
import type { VisualChallengeSpec, VisualGridSpec, WordKind, WordPuzzleItem } from '../types/game';
import { Pic } from './ui';
import { wordPicture } from '../utils/pictures';
import { KIND_ENGLISH, useEnglish } from '../utils/english';

/** Picture games: zoomed in, without colours, blurred, or hidden-object search. The answer reveals the target/full picture. */
export const VisualChallengeCard: React.FC<{
  spec: VisualChallengeSpec;
  revealed: boolean;
  /** Blur step: 0 → 600 points, 1 → 400, 2 → 200 */
  blurStep?: number;
  onBlurStepChange?: (nextStep: number) => void;
}> = ({ spec, revealed, blurStep, onBlurStepChange }) => {
  const { tr } = useEnglish();
  const [ownStep, setOwnStep] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const localSrc = `${import.meta.env.BASE_URL}images/${spec.artId.includes('/') ? spec.artId : `clues/${spec.artId}`}.jpg`;
  const [imgSrc, setImgSrc] = useState(spec.imageUrl || localSrc);

  React.useEffect(() => {
    setImgSrc(spec.imageUrl || localSrc);
    setExpanded(false);
  }, [spec.imageUrl, localSrc]);

  const step = blurStep ?? ownStep;
  const clearer = () => (onBlurStepChange ? onBlurStepChange(Math.min(2, step + 1)) : setOwnStep(Math.min(2, step + 1)));

  const scale = spec.mode === 'zoom' && !revealed ? spec.zoomScale || 3.8 : 1;
  // Stronger blur progression so Medium (step 1 = 400 pts) stays genuinely challenging!
  const blur = spec.mode === 'blur' && !revealed ? [spec.blurPx || 28, 17, 7][step] : 0;
  const grey = spec.mode === 'colorize' && !revealed;
  const isFind = spec.mode === 'find';
  const isDiff = spec.mode === 'diff';
  const isHideLogo = spec.mode === 'hide-logo';
  const useContain = Boolean(spec.imageUrl && spec.mode === 'colorize');

  const handleImgError = () => {
    if (imgSrc.includes('/500px-')) {
      setImgSrc(imgSrc.replace('/500px-', '/330px-'));
    } else if (imgSrc.includes('/330px-')) {
      setImgSrc(imgSrc.replace('/330px-', '/250px-'));
    } else if (imgSrc !== localSrc) {
      setImgSrc(localSrc);
    }
  };

  if (isHideLogo) {
    const masks = spec.logoMasks || [{ x: 18, y: 24, w: 64, h: 30 }];
    return (
      <div className="q-pic q-photo flex w-full max-w-md flex-col items-center gap-2">
        <div className="flex w-full items-center justify-center rounded-3xl bg-white p-3 shadow-lg ring-2 ring-white/15">
          <div className="relative inline-flex max-h-[36dvh] max-w-full overflow-hidden rounded-xl">
            <img
              src={imgSrc}
              alt=""
              referrerPolicy="no-referrer"
              onError={handleImgError}
              className="block h-auto max-h-[36dvh] w-auto max-w-full select-none object-contain"
            />
            {masks.map((m, idx) => (
              <div
                key={idx}
                className={`pointer-events-none absolute flex items-center justify-center rounded-lg border-2 border-[#ffc233] bg-[#0f172a] shadow-[0_4px_18px_rgba(15,23,42,0.85)] transition-all duration-700 ${
                  revealed ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
                }`}
                style={{
                  left: `${m.x}%`,
                  top: `${m.y}%`,
                  width: `${m.w}%`,
                  height: `${m.h}%`,
                }}
              >
                <span className="font-black leading-none text-[#ffc233]" style={{ fontSize: 'clamp(14px, 3dvh, 28px)' }}>
                  ؟
                </span>
              </div>
            ))}
          </div>
        </div>
        {!revealed && (
          <span className="text-xs font-bold text-[var(--soft)]">
            🏷️ {tr('الشعار مخفي — خمّن المنتج من شكل ولون العبوة!')}
          </span>
        )}
      </div>
    );
  }

  if (isFind || isDiff) {
    const spots =
      isDiff && spec.targets?.length
        ? spec.targets
        : [{ x: spec.targetX ?? 50, y: spec.targetY ?? 50, r: spec.targetRadius ?? 10 }];
    const ratio = isDiff ? '1168 / 402' : '16 / 9';
    return (
      <>
        <div className={`q-pic q-photo flex w-full ${isDiff ? 'max-w-3xl' : 'max-w-2xl'} flex-col items-center gap-2`}>
          <div
            onClick={() => setExpanded(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setExpanded(true);
            }}
            title={tr('اضغط لتكبير الصورة')}
            className="relative w-full cursor-zoom-in overflow-hidden rounded-3xl bg-slate-950 shadow-xl ring-2 ring-white/15"
            style={{ aspectRatio: ratio, maxHeight: '44dvh' }}
          >
            <img
              src={imgSrc}
              alt=""
              onError={handleImgError}
              className="h-full w-full object-cover transition-all duration-500"
              style={{ filter: revealed ? 'brightness(0.8)' : 'none' }}
            />
            {revealed &&
              spots.map((pt, idx) => (
                <div
                  key={idx}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-[#ffc233] shadow-[0_0_0_4px_rgba(232,54,93,0.95),0_0_28px_rgba(255,194,51,0.95)] animate-pulse"
                  style={{
                    left: `${pt.x}%`,
                    top: `${pt.y}%`,
                    width: `${isDiff ? Math.max(7, (pt.r ?? 8) * 0.9) : Math.max(11, (pt.r ?? 10) * 1.15)}%`,
                    aspectRatio: '1 / 1',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,194,51,0.08) 65%, transparent 100%)',
                  }}
                />
              ))}
          </div>
          {!revealed && (
            <button type="button" onClick={() => setExpanded(true)} className="text-sm font-bold text-[var(--soft)] underline-offset-4 hover:underline">
              🔍 {tr('اضغط على الصورة لتكبيرها والبحث بدقة')}
            </button>
          )}
        </div>
        {expanded && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6"
            onClick={() => setExpanded(false)}
          >
            <div className="relative w-full max-w-6xl overflow-hidden rounded-2xl shadow-2xl" style={{ aspectRatio: ratio }} onClick={(e) => e.stopPropagation()}>
              <img src={imgSrc} alt="" onError={handleImgError} className="h-full w-full object-cover" />
              {revealed &&
                spots.map((pt, idx) => (
                  <div
                    key={idx}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-[#ffc233] shadow-[0_0_0_5px_rgba(232,54,93,0.95),0_0_36px_rgba(255,194,51,1)] animate-pulse"
                    style={{
                      left: `${pt.x}%`,
                      top: `${pt.y}%`,
                      width: `${isDiff ? Math.max(7, (pt.r ?? 8) * 0.85) : Math.max(10, (pt.r ?? 10) * 1.1)}%`,
                      aspectRatio: '1 / 1',
                    }}
                  />
                ))}
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="absolute right-3 top-3 rounded-full bg-black/75 px-4 py-2 text-base font-extrabold text-white shadow-lg"
              >
                ✕ {tr('إغلاق')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="q-pic q-photo flex w-full max-w-md flex-col items-center gap-4">
      <div
        className={`w-full overflow-hidden rounded-3xl ${useContain ? 'bg-white/95 p-3 shadow-md' : 'bg-[var(--card)]'}`}
        style={{ aspectRatio: '4 / 3', maxHeight: '34dvh' }}
      >
        <img
          src={imgSrc}
          alt=""
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className={`h-full w-full transition-all duration-700 ${useContain ? 'object-contain' : 'object-cover'}`}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: spec.zoomOrigin || '50% 50%',
            filter: blur ? `blur(${blur}px)` : grey ? 'grayscale(1) contrast(1.18)' : 'none',
          }}
        />
      </div>
      {spec.mode === 'blur' && !revealed && step < 2 && (
        <button type="button" onClick={clearer} className="key">
          {tr('وضّح شوي')} <span className="text-[var(--t2-text)]" dir="ltr">−200</span>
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
      className="q-pic q-grid card grid w-full max-w-md gap-1 p-3 sm:max-w-[min(28rem,40dvh)]"
      style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))`, containerType: 'inline-size', '--cols': spec.cols } as React.CSSProperties}
    >
      {spec.cells.map((cell, i) => (
        <span
          key={i}
          className={`grid aspect-square place-items-center rounded-lg font-bold leading-none ${
            revealed && right.has(i) ? 'pop bg-[var(--lamp)] text-[#14213d]' : revealed ? 'opacity-35' : ''
          }`}
          style={{ fontSize: `${(74 / spec.cols).toFixed(1)}cqw` }}
        >
          {cell}
        </span>
      ))}
    </div>
  );
};

const KIND_PIC: Record<WordKind, string> = { إنسان: '🙂', حيوان: '🐾', جماد: '🪑', نبات: '🌿', بلاد: '🗺️' };

/** "إنسان حيوان جماد نبات": letter boxes with a few letters open; the answer opens them all. */
export const WordBoxes: React.FC<{
  words: WordPuzzleItem[];
  revealed: boolean;
  /** The English words and their open letters, in the same order */
  english?: Array<[string, number[]]>;
}> = ({ words, revealed, english }) => (
  <div dir={english ? 'ltr' : 'rtl'} className="q-words grid w-full max-w-lg gap-5">
    {words.map(({ kind, word: arabic, show }, at) => {
      const word = english?.[at]?.[0] || arabic;
      const letters = [...word];
      const open = new Set(english?.[at]?.[1] || show);
      return (
        <div key={word} className="grid justify-items-center gap-2">
          <span className="flex items-center gap-2 text-xl font-bold">
            <Pic e={(revealed && kind !== 'إنسان' && wordPicture(arabic)) || KIND_PIC[kind]} size={revealed ? 44 : 34} />
            {english ? KIND_ENGLISH[kind] : kind}
          </span>
          <div className="flex w-full justify-center gap-1.5" role="img" aria-label={revealed ? word : letters.map((l, i) => (open.has(i) ? l : english ? 'blank' : 'فراغ')).join(' ')}>
            {letters.map((letter, i) => {
              if (letter === ' ') return <span key={i} className="w-2 shrink-0" />;
              const given = open.has(i);
              return (
                <span
                  key={i}
                  className={`q-box grid h-[min(56px,8dvh)] min-w-0 max-w-12 flex-1 place-items-center rounded-xl font-extrabold uppercase leading-none ${letters.length > 9 ? 'text-[min(22px,4.6dvh)]' : 'text-[min(30px,4.6dvh)]'} ${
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
