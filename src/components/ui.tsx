import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { categoryEmoji, emojiFile, type Picture } from '../utils/pictures';
import { categoryThumb } from '../data/realPhotos';
import { extractIsoFromFlagEmoji, flagUrlForIso } from '../data/countryFlags';
import { useEnglish } from '../utils/english';

const isFlag = (s: string) => /^\p{RI}{2}$/u.test(s) || s.startsWith('🏴');

/** A 3D picture for an emoji. Falls back to the phone's own emoji if there is no file. */
export const Pic: React.FC<{ e: string; size: number; className?: string; /** never taller than this share of the screen */ fit?: number }> = ({
  e,
  size,
  className = '',
  fit,
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [e]);
  const rem = `${size / 16}rem`;
  if (failed || isFlag(e)) {
    return (
      <span aria-hidden className={`inline-block leading-none ${className}`} style={{ fontSize: `${(size * 0.86) / 16}rem` }}>
        {e}
      </span>
    );
  }
  return (
    <img
      src={`${import.meta.env.BASE_URL}e3d/${emojiFile(e)}.webp`}
      alt=""
      width={size}
      height={size}
      draggable={false}
      onError={() => setFailed(true)}
      className={`pic ${className}`}
      style={fit ? { width: `min(${rem}, ${fit}dvh)`, height: `min(${rem}, ${fit}dvh)` } : { width: rem, height: rem }}
    />
  );
};

/** The picture of a category: a real photo for films, cartoons, anime and games, a 3D picture for the rest. */
export const CategoryPic: React.FC<{ category: { id: string; flagEmoji?: string }; size: number; className?: string }> = ({
  category,
  size,
  className = '',
}) => {
  const thumb = categoryThumb(category.id);
  if (!thumb) return <Pic e={categoryEmoji(category)} size={size} className={className} />;
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${thumb}`}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`object-cover ${className}`}
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem`, borderRadius: `${(size * 0.26) / 16}rem` }}
    />
  );
};

/** Real photograph / movie poster / character visual with automatic fallback & zero-crop framing for posters/portraits. */
const PhotoImg: React.FC<{ src: string; fallbackSrc?: string; caption: string }> = ({ src, fallbackSrc, caption }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [useContain, setUseContain] = useState(() => /\.png($|\?)/i.test(src));

  useEffect(() => {
    setImgSrc(src);
    setUseContain(/\.png($|\?)/i.test(src));
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={caption}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        const img = e.currentTarget;
        // Portrait posters, actor headshots & transparent character PNGs use object-contain so titles/faces are never cropped!
        if (img.naturalHeight > img.naturalWidth * 1.02 || /\.png($|\?)/i.test(imgSrc)) {
          setUseContain(true);
        } else {
          setUseContain(false);
        }
      }}
      onError={() => {
        if (imgSrc.includes('/500px-')) {
          setImgSrc(imgSrc.replace('/500px-', '/330px-'));
        } else if (imgSrc.includes('/330px-')) {
          setImgSrc(imgSrc.replace('/330px-', '/250px-'));
        } else if (fallbackSrc && imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={`q-photo-img mx-auto max-w-full rounded-3xl ${
        useContain ? 'object-contain bg-slate-900/90 p-1.5 shadow-lg' : 'object-cover object-center'
      }`}
      // Keeps its shape and gets smaller on short screens, so the buttons stay in view
      style={{ aspectRatio: '16 / 10', height: 'min(27dvh, 45dvh - 145px, (100vw - 2rem) / 1.6, 15rem)' }}
    />
  );
};

/** Crisp real country flag via FlagCDN (fixes Windows & old TV browsers that show "JP"/"SY" letters), with emoji fallback offline. */
const FlagView: React.FC<{ flag: string }> = ({ flag }) => {
  const iso = extractIsoFromFlagEmoji(flag);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [flag]);

  if (!iso || failed) {
    return <div className="q-flag text-center leading-none" style={{ fontSize: 'min(150px, 38vw, 19dvh)' }}>{flag}</div>;
  }
  return (
    <img
      src={flagUrlForIso(iso)}
      alt={flag}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="q-photo-img mx-auto max-w-full rounded-3xl object-cover shadow-md"
      style={{ aspectRatio: '16 / 10', height: 'min(27dvh, 45dvh - 145px, (100vw - 2rem) / 1.6, 15rem)' }}
    />
  );
};

/** The picture area of a question or an answer. */
export const PictureView: React.FC<{ picture: Picture; big?: boolean }> = ({ picture, big }) => {
  if (picture.kind === 'photo') {
    return <PhotoImg src={picture.src} fallbackSrc={picture.fallbackSrc} caption={picture.caption} />;
  }
  if (picture.kind === 'flag') {
    return <FlagView flag={picture.flag} />;
  }
  if (picture.kind === 'letter') {
    return (
      <div className="q-letter card mx-auto grid place-items-center h-[min(144px,18dvh)] w-[min(144px,18dvh)] text-[min(84px,11dvh)] font-extrabold leading-none text-[var(--blue)]">
        {picture.letter}
      </div>
    );
  }
  const n = picture.emojis.length;
  const size = n === 1 ? (big ? 150 : 128) : n === 2 ? 104 : n === 3 ? 88 : n <= 5 ? 66 : 52;
  return (
    <div className={`${n > 4 ? 'q-many' : ''} flex flex-wrap items-center justify-center gap-3`} dir="ltr">
      {picture.emojis.map((e, i) => (
        <Pic key={i} e={e} size={size} fit={n <= 2 ? 17 : 11} />
      ))}
    </div>
  );
};

/** A sheet from the bottom on phones, a centred box on big screens. */
export const Sheet: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, children }) => {
  const { tr } = useEnglish();
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close.current();
    document.addEventListener('keydown', onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55" onClick={onClose}>
      <div
        ref={box}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="sheet rise w-full sm:max-w-md max-h-[88dvh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[var(--bg)] text-[var(--ink)] p-5 safe-bottom outline-none"
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl font-extrabold">{title}</h2>
          <button type="button" onClick={onClose} aria-label={tr('إغلاق')} className="key key-round">
            <X className="w-6 h-6" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

/** Top bar of the inner pages. */
export const PageTop: React.FC<{ title: string; onBack: () => void; children?: React.ReactNode }> = ({
  title,
  onBack,
  children,
}) => {
  const { tr } = useEnglish();
  return (
    <div className="flex items-center gap-3 px-4 safe-top pb-3">
      <button type="button" onClick={onBack} aria-label={tr('رجوع')} className="key key-round">
        <svg viewBox="0 0 24 24" className="turns w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <h1 className="text-2xl max-[379px]:text-[19px] font-extrabold flex-1 min-w-0 truncate">{title}</h1>
      {children}
    </div>
  );
};
