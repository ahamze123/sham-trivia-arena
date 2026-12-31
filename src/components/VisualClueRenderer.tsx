import React, { useEffect, useState } from 'react';
import { Camera, Eye, Sparkles, ZoomIn } from 'lucide-react';
import type { VisualChallengeSpec, VisualGridSpec } from '../types/game';

/**
 * Clean, Zero-Overlap Realistic Photo Card used on EVERY Question & Answer screen.
 * Caption sits in its own dedicated bottom footer bar (never overlapping the photo!).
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
          ? 'border-[#e6b44c] ring-4 ring-[#e6b44c]/30 sham-reveal-bloom bg-[#0b3b28]'
          : 'border-[#c8922a] bg-[#0e1e24]'
      }`}
    >
      {/* Photo viewport — strictly clean with zero text slapped over the subject */}
      <div className="relative w-full aspect-[16/10] bg-[#153b47] overflow-hidden">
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

      {/* In-flow caption strip cleanly separated below the photograph */}
      <div
        className={`px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-black border-t ${
          isAnswer
            ? 'bg-[#0b3b28] text-[#f5d78e] border-[#e6b44c]/40'
            : 'bg-[#153b47] text-[#f5d78e] border-[#c8922a]/40'
        }`}
      >
        <span className="flex items-center gap-1.5 min-w-0 truncate">
          {isAnswer ? (
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#f5d78e]" />
          ) : (
            <Camera className="w-3.5 h-3.5 shrink-0 text-[#f5d78e]" />
          )}
          <span className="truncate">{caption}</span>
        </span>
        <span
          className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-black ${
            isAnswer
              ? 'bg-[#e6b44c] text-[#0b2a1e]'
              : 'bg-black/30 text-[#faf6ee] border border-[#c8922a]/40'
          }`}
        >
          {isAnswer ? 'صورة الإجابة' : 'صورة السؤال'}
        </span>
      </div>
    </div>
  );
};

/**
 * 100% Realistic Photographic Visual Clues (ZERO coded SVGs!)
 * Powers:
 * - زوم (Zoom): ultra-close cropped real photo -> smooth cinematic zoom-out reveal!
 * - لوّن الصورة (Colorize): high-contrast B&W real photo -> vibrant full-color bloom reveal!
 * - وضّح شوي (Blur): optical lens blur (+ 2 progressive focus steps) -> crystal-sharp HD reveal!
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
    <div className="relative w-full h-full bg-[#153b47]">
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
}> = ({ spec, revealed }) => {
  const [hintStep, setHintStep] = useState(0);

  const scale = spec.mode === 'zoom' && !revealed ? spec.zoomScale || 3.8 : 1;
  const blurRadius =
    spec.mode === 'blur' && !revealed
      ? Math.max(3, (spec.blurPx || 12) - hintStep * 4)
      : 0;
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
        className={`w-full rounded-3xl overflow-hidden border-4 shadow-2xl bg-[#0e1e24] transition-all duration-700 ${
          revealed
            ? 'border-[#e6b44c] ring-4 ring-[#e6b44c]/35 sham-reveal-bloom'
            : 'border-[#c8922a]'
        }`}
      >
        {/* Dedicated in-flow HUD header bar ABOVE the photo — NEVER overlaps the image! */}
        <div
          className={`px-4 py-2 flex items-center justify-between gap-2 text-xs font-black border-b ${
            revealed
              ? 'bg-[#0b3b28] text-[#f5d78e] border-[#e6b44c]/45'
              : 'bg-[#0e1e24] text-[#f5d78e] border-[#c8922a]/40'
          }`}
        >
          <span className="flex items-center gap-1.5">
            {revealed ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#f5d78e]" />
                <span>الصورة الحقيقية الكاملة</span>
              </>
            ) : spec.mode === 'zoom' ? (
              <>
                <ZoomIn className="w-3.5 h-3.5 text-[#f5d78e]" />
                <span>زوم {scale.toFixed(1)}×</span>
              </>
            ) : spec.mode === 'colorize' ? (
              <>🎨 لوّن الصورة</>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-[#f5d78e]" />
                <span>وضّح شوي</span>
              </>
            )}
          </span>
          <span className="text-[10px] font-extrabold opacity-80">
            {revealed ? 'الإجابة المصوّرة' : 'تحدي بصري'}
          </span>
        </div>

        {/* Clean 4:3 visual clue viewport */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#153b47]">
          <div
            className="w-full h-full transition-all duration-1000 ease-out"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: spec.zoomOrigin || '50% 50%',
              filter: filterValue || 'none',
            }}
          >
            <VisualScenePhoto artId={spec.artId} className="w-full h-full object-cover" />
          </div>

          {/* Subtle camera viewfinder corner ticks when unrevealed in Zoom/Blur mode */}
          {!revealed && (spec.mode === 'zoom' || spec.mode === 'blur') && (
            <div className="pointer-events-none absolute inset-3 border border-[#f5d78e]/30 rounded-2xl">
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 border-t-2 border-r-2 border-[#f5d78e]" />
              <span className="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-2 border-l-2 border-[#f5d78e]" />
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-2 border-r-2 border-[#f5d78e]" />
              <span className="absolute -bottom-0.5 -left-0.5 w-4 h-4 border-b-2 border-l-2 border-[#f5d78e]" />
            </div>
          )}
        </div>
      </div>

      {/* Progressive clarity hint button for "وضّح شوي" */}
      {spec.mode === 'blur' && !revealed && hintStep < 2 && (
        <button
          type="button"
          onClick={() => setHintStep((s) => Math.min(2, s + 1))}
          className="px-5 py-2 rounded-xl bg-gradient-to-l from-[#c8922a] to-[#e6b44c] hover:brightness-105 text-[#0b2a1e] border border-[#f5d78e] text-xs sm:text-sm font-black cursor-pointer shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          🔍 وضّح شوي أكثر ({2 - hintStep} تلميح متبقي)
        </button>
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
        className="inline-grid gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-3xl bg-[#f2ead8] border-2 border-[#c8922a]/70 shadow-lg shrink-0"
        style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}
      >
        {spec.cells.map((cell, idx) => {
          const isTarget = revealed && highlightSet.has(idx);
          return (
            <div
              key={idx}
              className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-2xl font-black select-none transition-all duration-500 ${
                isTarget
                  ? 'bg-[#0f5132] text-[#f5d78e] ring-4 ring-[#e6b44c] scale-110 shadow-xl z-10 animate-bounce'
                  : 'bg-[#fffdf8] text-[#1e1b18] border border-[#e4d5b7] shadow-2xs'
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
