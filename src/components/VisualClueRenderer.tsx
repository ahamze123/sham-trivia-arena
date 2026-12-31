import React, { useEffect, useState } from 'react';
import { Camera, Eye, Sparkles, ZoomIn } from 'lucide-react';
import type { VisualChallengeSpec, VisualGridSpec } from '../types/game';

/**
 * Clean, Zero-Overlap Realistic Photo Card used on EVERY Question & Answer screen.
 * Caption sits cleanly below the photo — zero text slapped over the image!
 */
export const QuestionAnswerPhoto: React.FC<{
  relPath?: string;
  absoluteUrl?: string;
  caption: string;
  variant: 'question' | 'answer';
}> = ({ relPath, absoluteUrl, caption, variant }) => {
  const base = import.meta.env.BASE_URL || './';
  const src = absoluteUrl || `${base}images/${relPath || 'cats/bilad_sham.jpg'}`;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  const isAnswer = variant === 'answer';

  return (
    <div
      className={`w-full max-w-md mx-auto rounded-2xl overflow-hidden border-2 shadow-xl transition-all duration-500 ${
        isAnswer
          ? 'border-[#10B981] ring-4 ring-[#F59E0B]/30 sham-reveal-bloom bg-[#0F172A]'
          : 'border-[#2563EB] bg-[#0F172A]'
      }`}
    >
      <div className="relative w-full aspect-[16/10] bg-slate-900 overflow-hidden">
        {!loaded && <div className="absolute inset-0 sham-shimmer-bg" />}
        <img
          src={src}
          alt={caption}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        />
      </div>

      {/* Dedicated in-flow caption strip cleanly below photo */}
      <div
        className={`px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-black border-t ${
          isAnswer
            ? 'bg-[#059669] text-white border-[#10B981]'
            : 'bg-[#1D4ED8] text-white border-[#2563EB]'
        }`}
      >
        <span className="flex items-center gap-1.5 min-w-0 truncate">
          {isAnswer ? (
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#FBBF24]" />
          ) : (
            <Camera className="w-3.5 h-3.5 shrink-0 text-[#FBBF24]" />
          )}
          <span className="truncate">{caption}</span>
        </span>
        <span
          className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-black ${
            isAnswer ? 'bg-[#F59E0B] text-[#0F172A]' : 'bg-white/15 text-white'
          }`}
        >
          {isAnswer ? 'صورة الإجابة' : 'صورة السؤال'}
        </span>
      </div>
    </div>
  );
};

/**
 * 100% Realistic Photographic Visual Clues (Zoom / Colorize / Blur)
 */
export const VisualScenePhoto: React.FC<{ artId: string; className?: string }> = ({
  artId,
  className = 'w-full h-full object-cover',
}) => {
  const [loaded, setLoaded] = useState(false);
  const base = import.meta.env.BASE_URL || './';
  const src = `${base}images/clues/${artId}.jpg`;

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  return (
    <div className="relative w-full h-full bg-slate-900">
      {!loaded && <div className="absolute inset-0 sham-shimmer-bg" />}
      <img
        src={src}
        alt={artId}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

export const VisualChallengeCard: React.FC<{
  spec: VisualChallengeSpec;
  revealed: boolean;
  /** Controlled blur hint step (0 -> 600 pts, 1 -> 400 pts, 2 -> 200 pts) */
  blurStep?: number;
  onBlurStepChange?: (nextStep: number) => void;
}> = ({ spec, revealed, blurStep, onBlurStepChange }) => {
  const [internalStep, setInternalStep] = useState(0);
  const hintStep = blurStep !== undefined ? blurStep : internalStep;

  const advanceBlur = () => {
    const next = Math.min(2, hintStep + 1);
    if (onBlurStepChange) onBlurStepChange(next);
    else setInternalStep(next);
  };

  const scale = spec.mode === 'zoom' && !revealed ? spec.zoomScale || 3.8 : 1;

  // For "وضّح شوي": Step 0 (600 pts) = 16px, Step 1 (400 pts) = 9px, Step 2 (200 pts) = 3.5px
  const blurRadius =
    spec.mode === 'blur' && !revealed
      ? hintStep === 0
        ? spec.blurPx || 16
        : hintStep === 1
          ? 9
          : 3.5
      : 0;

  const liveBlurPoints = Math.max(200, 600 - hintStep * 200);
  const nextBlurPoints = Math.max(200, liveBlurPoints - 200);

  const grayscale =
    spec.mode === 'colorize' && !revealed
      ? 'grayscale(100%) contrast(1.18) brightness(0.98)'
      : 'none';

  const filterValue = [
    blurRadius > 0 ? `blur(${blurRadius}px)` : '',
    grayscale !== 'none' ? grayscale : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-3">
      <div
        className={`w-full rounded-3xl overflow-hidden border-4 shadow-2xl bg-[#0F172A] transition-all duration-700 ${
          revealed
            ? 'border-[#10B981] ring-4 ring-[#F59E0B]/35 sham-reveal-bloom'
            : 'border-[#2563EB]'
        }`}
      >
        {/* Dedicated in-flow HUD header bar ABOVE photo — zero overlap */}
        <div
          className={`px-4 py-2 flex items-center justify-between gap-2 text-xs font-black border-b ${
            revealed
              ? 'bg-[#059669] text-white border-[#10B981]'
              : 'bg-[#1D4ED8] text-white border-[#2563EB]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            {revealed ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>الصورة الحقيقية الكاملة</span>
              </>
            ) : spec.mode === 'zoom' ? (
              <>
                <ZoomIn className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>زوم {scale.toFixed(1)}×</span>
              </>
            ) : spec.mode === 'colorize' ? (
              <>🎨 لوّن الصورة</>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>وضّح شوي • القيمة الحالية: {liveBlurPoints} نقطة</span>
              </>
            )}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#F59E0B] text-[#0F172A] text-[10px] font-black">
            {revealed ? 'صورة الإجابة' : spec.mode === 'blur' ? `${liveBlurPoints} نقطة` : 'صورة السؤال'}
          </span>
        </div>

        {/* Clean 4:3 visual clue viewport */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-900">
          <div
            className="w-full h-full transition-all duration-700 ease-out"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: spec.zoomOrigin || '50% 50%',
              filter: filterValue || 'none',
            }}
          >
            <VisualScenePhoto artId={spec.artId} className="w-full h-full object-cover" />
          </div>

          {!revealed && (spec.mode === 'zoom' || spec.mode === 'blur') && (
            <div className="pointer-events-none absolute inset-3 border border-white/30 rounded-2xl">
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 border-t-2 border-r-2 border-[#FBBF24]" />
              <span className="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-2 border-l-2 border-[#FBBF24]" />
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-2 border-r-2 border-[#FBBF24]" />
              <span className="absolute -bottom-0.5 -left-0.5 w-4 h-4 border-b-2 border-l-2 border-[#FBBF24]" />
            </div>
          )}
        </div>
      </div>

      {/* Progressive clarity button for "وضّح شوي": each click clears more AND reduces points by -200! */}
      {spec.mode === 'blur' && !revealed && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {hintStep < 2 ? (
            <button
              type="button"
              onClick={advanceBlur}
              className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] border-2 border-[#FBBF24] text-xs sm:text-sm font-black cursor-pointer shadow-md transition-transform hover:scale-105 active:scale-95"
            >
              🔍 وضّح شوي (-200 نقطة) ← تصبح {nextBlurPoints} نقطة
            </button>
          ) : (
            <span className="px-4 py-1.5 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E] text-[#E11D48] dark:text-rose-300 text-xs font-black">
              تم الوصول للحد الأدنى للتوضيح (200 نقطة)
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export const VisualGridCard: React.FC<{
  spec: VisualGridSpec;
  revealed: boolean;
}> = ({ spec, revealed }) => {
  const highlightSet = new Set(spec.highlightIndices);
  return (
    <div className="w-full overflow-x-auto py-1 flex justify-center">
      <div
        dir="ltr"
        className="inline-grid gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-3xl bg-slate-100 border-2 border-[#2563EB]/40 shadow-lg shrink-0"
        style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}
      >
        {spec.cells.map((cell, idx) => {
          const isTarget = revealed && highlightSet.has(idx);
          return (
            <div
              key={idx}
              className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-2xl font-black select-none transition-all duration-500 ${
                isTarget
                  ? 'bg-[#10B981] text-white ring-4 ring-[#F59E0B] scale-110 shadow-xl z-10 animate-bounce'
                  : 'bg-white text-[#0F172A] border border-slate-200 shadow-2xs'
              }`}
            >
              {cell}
            </div>
          );
        })}
      </div>
    </div>
  );
};
