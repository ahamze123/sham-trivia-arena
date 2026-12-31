import React, { useState } from 'react';
import { Eye, Sparkles, ZoomIn } from 'lucide-react';
import type { VisualChallengeSpec, VisualGridSpec } from '../types/game';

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
    <div className="my-4 flex flex-col items-center">
      <div
        className={`relative w-72 h-52 sm:w-96 sm:h-72 rounded-3xl overflow-hidden border-4 shadow-2xl bg-[#0e1e24] transition-all duration-700 ${
          revealed
            ? 'border-[#e6b44c] ring-4 ring-[#e6b44c]/35 sham-reveal-bloom'
            : 'border-[#c8922a]'
        }`}
      >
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

        {/* Camera viewfinder corner ticks when unrevealed in Zoom/Blur mode */}
        {!revealed && (spec.mode === 'zoom' || spec.mode === 'blur') && (
          <div className="pointer-events-none absolute inset-3 border border-[#f5d78e]/35 rounded-2xl">
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 border-t-2 border-r-2 border-[#f5d78e]" />
            <span className="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-2 border-l-2 border-[#f5d78e]" />
            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-2 border-r-2 border-[#f5d78e]" />
            <span className="absolute -bottom-0.5 -left-0.5 w-4 h-4 border-b-2 border-l-2 border-[#f5d78e]" />
          </div>
        )}

        {/* Mode HUD Pill */}
        <span className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-[#0b3b28]/90 backdrop-blur-xs border border-[#e6b44c]/70 text-[#f5d78e] text-xs font-black flex items-center gap-1.5 shadow-md">
          {revealed ? (
            <>
              <Sparkles className="w-3.5 h-3.5 text-[#f5d78e] animate-spin" style={{ animationDuration: '6s' }} />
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
      </div>

      {/* Progressive clarity hint button for "وضّح شوي" */}
      {spec.mode === 'blur' && !revealed && hintStep < 2 && (
        <button
          type="button"
          onClick={() => setHintStep((s) => Math.min(2, s + 1))}
          className="mt-3 px-5 py-2 rounded-xl bg-gradient-to-l from-[#c8922a] to-[#e6b44c] hover:brightness-105 text-[#0b2a1e] border border-[#f5d78e] text-xs sm:text-sm font-black cursor-pointer shadow-md transition-transform hover:scale-105 active:scale-95"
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
    <div className="my-4 flex justify-center">
      <div
        dir="ltr"
        className="inline-grid gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-3xl bg-[#f2ead8] border-2 border-[#c8922a]/70 shadow-lg"
        style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}
      >
        {spec.cells.map((cell, idx) => {
          const isTarget = revealed && highlightSet.has(idx);
          return (
            <div
              key={idx}
              className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-black select-none transition-all duration-500 ${
                isTarget
                  ? 'bg-[#0f5132] text-[#f5d78e] ring-4 ring-[#e6b44c] scale-125 shadow-xl z-10 animate-bounce'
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
