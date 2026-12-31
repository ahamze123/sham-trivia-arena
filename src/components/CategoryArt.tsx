import React, { useState } from 'react';

const KNOWN_CAT_IMAGES = new Set([
  'bilad_sham',
  'sham_drama',
  'sham_slang',
  'supermarket',
  'khammen_sot',
  'zoom',
  'lawen',
  'waddeh',
  'ibhas',
  'jamad',
  'lotr',
  'marvel',
  'movies',
  'turkish',
  'music',
  'riddles',
  'brain_en',
  'arabic_lang',
  'english_lang',
  'kalimat_ar',
  'kalimat_en',
  'nahou',
  'football',
  'legends',
  'worldcup',
  'sports',
  'anime',
  'games',
  'food',
  'cars',
  'brands',
  'flags',
  'landmarks',
  'quran',
  'islamic',
  'kids_animals',
  'kids_cartoons',
  'kids_colors',
  'kids_vehicles',
  'kids_garden',
  'kids_gaming',
  'kids_heroes',
  'kids_spacetoon',
  'kids_football',
  'kids_sham',
  'kids_emoji',
  'kids_reverse',
  'kids_food',
  'kids_islamic',
  'ramadan',
  'custom',
]);

// Map legacy/custom keys to realistic photo keys
const ALIAS_MAP: Record<string, string> = {
  syria: 'bilad_sham',
  lebanon: 'bilad_sham',
  jordan: 'bilad_sham',
  palestine: 'bilad_sham',
  kids_cartoon: 'kids_cartoons',
};

/**
 * 100% Realistic Photographic Category Art (ZERO coded SVGs!)
 * Loads real high-detail generated JPEGs with shimmer transition & subtle cinematic vignette.
 */
export const CategoryArt: React.FC<{ artKey: string; className?: string }> = ({
  artKey,
  className = 'w-full h-full object-cover',
}) => {
  const [loaded, setLoaded] = useState(false);
  const mapped = ALIAS_MAP[artKey] || artKey;
  const safeKey = KNOWN_CAT_IMAGES.has(mapped) ? mapped : 'custom';
  const base = import.meta.env.BASE_URL || './';
  const src = `${base}images/cats/${safeKey}.jpg`;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#153b47]">
      {!loaded && <div className="absolute inset-0 sham-shimmer-bg" />}
      <img
        src={src}
        alt={artKey}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`${className} transition-all duration-500 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
      {/* Subtle luxury warm bottom vignette for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
    </div>
  );
};
