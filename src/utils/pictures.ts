import type { CategoryDefinition, QuestionItem } from '../types/game';
import { PAIR_PICTURES, baseForms, normalizeArabic, pictureOfToken } from '../data/emojiWords';
import { resolveAnswerPhoto, resolveQuestionPhoto, type ResolvedMedia } from './questionMedia';
import { photoOfEmoji, realAnswerPhoto, realCategoryPhoto, realQuestionPhoto, showsRealPhotos } from '../data/realPhotos';
import { COUNTRY_FLAGS as GEO_COUNTRY_FLAGS } from '../data/generators/worldGeoEngine';
import { extractIsoFromFlagEmoji, flagUrlForIso } from '../data/countryFlags';

/** The one picture shown with a question or an answer. */
export type Picture =
  | { kind: 'photo'; src: string; fallbackSrc?: string; caption: string }
  | { kind: 'emoji'; emojis: string[] }
  | { kind: 'flag'; flag: string }
  | { kind: 'letter'; letter: string };

const CATEGORY_EMOJI: Record<string, string> = {
  'bilad-al-sham': '🌿', 'sham-drama': '🎭', 'sham-slang': '💬', supermarket: '🛒',
  flags: '🚩', geography: '🌍', 'khammen-sot': '🔊', 'zoom-cat': '🔍', 'lawen-sura': '🎨',
  'waddeh-shway': '👓', 'ibhas-shway': '🎯', 'jamad-hayawan': '✍️', 'arabic-lang': '📖',
  'english-lang': '🔤', 'kalimat-arabia': '✨', 'kalimat-english': '📝', 'nahou-irab': '✏️',
  lotr: '💍', marvel: '🦸', 'harry-potter': '🧙', 'kpop-demon-hunters': '🎤', ninjago: '🥷',
  'thats-so-raven': '🔮', 'zack-and-cody': '🏨', 'foreign-movies': '🎬', 'world-music': '🎵',
  'brain-teasers-ar': '🧠', 'brain-teasers-en': '💡', 'food-world': '🍽️', cars: '🏎️',
  'global-brands': '🛍️', 'sports-misc': '🏅', anime: '⚔️', 'video-games': '🎮',
  quran: '📖', islamic: '🕌',
  'kids-animals': '🦁', 'kids-cartoons': '🏰', 'kids-colors': '🌈', 'kids-vehicles': '🚗',
  'kids-garden': '🌻', 'kids-gaming': '🕹️', 'kids-heroes': '🦸‍♂️', 'kids-spacetoon': '🚀',
  'kids-flags': '🏁', 'kids-sham': '🌿', 'kids-emoji': '😍', 'kids-riddles': '🤔',
  'kids-reverse': '🔄', 'kids-food': '🍕', 'kids-islamic': '🌙',
  'special-sham-nights': '🌿', 'special-bab-al-hara': '🎭', 'special-quran-1': '📖', 'ramadan-2026': '🏮',
};

export function categoryEmoji(category?: { id: string; flagEmoji?: string } | null): string {
  if (!category) return '✨';
  return CATEGORY_EMOJI[category.id] || category.flagEmoji || '⭐';
}

/** Pictures that say little on their own; a more exact word in the same sentence wins. */
const GENERIC = new Set(['📖', '🗺️', '🍽️', '🎬', '📺', '🎵', '🎤', '🐾', '📝', '🎮', '💰', '🎨', '📚', '🏠', '📜', '✏️']);

/** Religious questions only ever show places, nature and objects — never people. */
const ISLAMIC_OK = new Set([
  '🕌', '🕋', '📖', '🤲', '📿', '🌙', '⭐', '🌕', '☀️', '🐘', '🐝', '🐜', '🕷️', '🐄', '🐋', '🐪', '🐦', '⛵', '🌊', '🏔️',
  '🌴', '💧', '🌧️', '🔥', '⚔️', '🛡️', '🏹', '🗺️', '🍇', '🫒', '💨', '⛈️', '🌾', '🏜️',
]);
const ISLAMIC = new Set(['quran', 'islamic', 'kids-islamic', 'special-quran-1']);

/** The 3D picture (or flag) of a single word, if we have one. */
export function wordPicture(word: string): string | undefined {
  return GEO_COUNTRY_FLAGS.get(word) || wordPictures(word)[0];
}

const isFlag = (s?: string) => Boolean(s && /^\p{RI}{2}$/u.test(s.trim()));

function wordPictures(text: string, categoryId?: string): string[] {
  const clean = normalizeArabic(text);
  // Names of surahs and verses are not about the thing itself ("آية الكرسي" is not a chair)
  if (/(^|[^\p{L}])(سوره|ايه) /u.test(clean) && categoryId !== 'kids-islamic') return ['📖'];
  const tokens = clean.split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(baseForms);
  const found: string[] = [];
  for (const [a, b, emoji] of PAIR_PICTURES) {
    if (tokens.some((f) => f.includes(a)) && tokens.some((f) => f.includes(b))) found.push(emoji);
  }
  for (const forms of tokens) {
    const hit = pictureOfToken(forms, categoryId);
    if (hit) found.push(hit);
  }
  const allowed = categoryId && ISLAMIC.has(categoryId) ? found.filter((e) => ISLAMIC_OK.has(e)) : found;
  return [...allowed.filter((e) => !GENERIC.has(e)), ...allowed.filter((e) => GENERIC.has(e))];
}

function splitEmojis(badge: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    return [...new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment(badge)]
      .map((s) => s.segment)
      .filter((s) => s.trim());
  }
  return badge.split(/\s+/).filter(Boolean);
}

/**
 * Kids' questions carry a small picture. It is safe to show when the question is about that
 * picture ("ماذا نسمي صغير الأسد؟") but gives the answer away otherwise ("احزر الحيوان").
 */
function badgeIsSafe(question: QuestionItem, categoryId?: string): boolean {
  if (question.soundKey) return false;
  if (categoryId === 'kids-emoji') return true;
  if (/:h3-/.test(question.id)) return true;
  if (!categoryId?.startsWith('kids-')) return true;
  return /يُسمى (صوت|صغير)|أين يعيش/.test(question.question);
}

const base = () => import.meta.env.BASE_URL || './';
const photoAt = (relPath: string, caption = ''): Picture => ({
  kind: 'photo',
  src: `${base()}images/${relPath}`,
  fallbackSrc: `${base()}images/${relPath}`,
  caption,
});

function mediaToPicture(m: ResolvedMedia): Picture {
  const local = `${base()}images/${m.relPath}`;
  return {
    kind: 'photo',
    src: m.url || local,
    fallbackSrc: local,
    caption: m.caption,
  };
}

function pictureKey(pic: Picture | null): string | undefined {
  if (!pic) return undefined;
  if (pic.kind === 'photo') {
    const b = `${base()}images/`;
    return pic.src.startsWith(b) ? pic.src.slice(b.length) : pic.src;
  }
  if (pic.kind === 'flag') {
    const iso = extractIsoFromFlagEmoji(pic.flag);
    return iso ? flagUrlForIso(iso) : undefined;
  }
  return undefined;
}

/** A single 3D picture is swapped for a real photo when there is one. */
function realOrEmoji(emojis: string[], category?: CategoryDefinition | null): Picture {
  const photo = emojis.length === 1 && photoOfEmoji(emojis[0], category?.id);
  return photo ? photoAt(photo) : { kind: 'emoji', emojis };
}

export function questionPicture(question: QuestionItem, category?: CategoryDefinition | null): Picture | null {
  if (question.imageUrl) return { kind: 'photo', src: question.imageUrl, caption: '' };
  if (question.soundKey || question.visualChallenge || question.visualGrid || question.words) return null;

  const badge = question.visualBadge?.trim();

  // Keep Guess-the-Emoji visual riddle intact on the Question screen!
  if (category?.id === 'kids-emoji' && badge) {
    const emojis = splitEmojis(badge);
    if (emojis.length) return { kind: 'emoji', emojis };
  }

  // Keep Arabic letter box clues intact when present
  if (badge && badgeIsSafe(question, category?.id)) {
    const letter = badge.match(/^\S+\s+([\u0621-\u064A]\u0640?)$/);
    if (letter) return { kind: 'letter', letter: letter[1] };
    if (isFlag(badge)) return { kind: 'flag', flag: badge };
  }

  // Flag categories: always display crisp FlagCDN flag on the Question screen
  if (category?.id === 'flags' || category?.id === 'kids-flags') {
    const flagMedia = resolveQuestionPhoto(question, category);
    if (flagMedia.isSpecific) return mediaToPicture(flagMedia);
  }

  const plain = { ...question, visualBadge: undefined };

  // Film, cartoon, anime & game categories: prefer curated local real/*.jpg, then 4-tier bespoke/Wikimedia engine
  if (category && showsRealPhotos(category.id)) {
    const named = realQuestionPhoto(category.id, question.question, question.answer);
    if (named) return photoAt(named);
    const resolved = resolveQuestionPhoto(plain, category);
    if (resolved.isSpecific) return mediaToPicture(resolved);
    return photoAt(realCategoryPhoto(category.id, question.id, question.answer));
  }

  // All other categories: 4-tier real photo engine (483 Wikimedia 500px + 195 FlagCDN + bespoke + multi-scene pools)
  // Automatically respects ISLAMIC (no people) and NO_QUESTION_WORDS (non-spoiling pools for riddles/word games)
  if (category) {
    const resolved = resolveQuestionPhoto(plain, category);
    if (resolved.isSpecific) return mediaToPicture(resolved);
  }

  if (badge && badgeIsSafe(question, category?.id)) {
    const emojis = splitEmojis(badge);
    if (emojis.length) return realOrEmoji(emojis, category);
  }

  return { kind: 'emoji', emojis: [categoryEmoji(category)] };
}

export function answerPicture(question: QuestionItem, category?: CategoryDefinition | null): Picture | null {
  if (question.answerImageUrl) return { kind: 'photo', src: question.answerImageUrl, caption: '' };
  if (question.visualChallenge || question.visualGrid || question.words) return null;
  if (question.imageUrl) return { kind: 'photo', src: question.imageUrl, caption: '' };

  const badge = question.visualBadge?.trim();
  const shown = questionPicture(question, category);
  if (shown?.kind === 'letter') return shown;

  const qExclude = pictureKey(shown);
  const qFallbackRel = shown?.kind === 'photo' && shown.fallbackSrc?.startsWith(`${base()}images/`)
    ? shown.fallbackSrc.slice(`${base()}images/`.length)
    : undefined;
  const qMediaHint = qExclude
    ? { url: qExclude.startsWith('http') ? qExclude : undefined, relPath: qFallbackRel || qExclude, caption: '', isSpecific: true }
    : undefined;

  // Audio guessing game: keep multi-sound 2-3 emoji badges for mix_* questions, show exact real photo for single sounds!
  if (question.soundKey) {
    if (question.soundKey.startsWith('mix_') && badge) {
      return { kind: 'emoji', emojis: splitEmojis(badge) };
    }
    const soundMedia = resolveAnswerPhoto(question, category, undefined);
    if (soundMedia.isSpecific) return mediaToPicture(soundMedia);
    if (badge && !isFlag(badge)) return realOrEmoji(splitEmojis(badge), category);
    return shown;
  }

  // Film, cartoon, anime & game categories: prefer curated local real/*.jpg answer (if != Q), else 4-tier engine!
  if (category && showsRealPhotos(category.id)) {
    const own = realAnswerPhoto(category.id, question.answer);
    if (own && own !== qExclude) return photoAt(own);
    const resolved = resolveAnswerPhoto(question, category, qMediaHint);
    if (resolved.isSpecific) return mediaToPicture(resolved);
    return shown;
  }

  // All other categories (including Flags -> country landmark reveal!, Kids-Emoji -> real object reveal!,
  // Geography, Bilad al-Sham, Cars, Brands, Food, Music, Sports, Islamic, Animals, Riddles, Languages):
  if (category?.id !== 'jamad-hayawan') {
    const resolved = resolveAnswerPhoto(question, category, qMediaHint);
    if (resolved.isSpecific) return mediaToPicture(resolved);
    const flag = GEO_COUNTRY_FLAGS.get(question.answer.replace(/\s*\(.*\)\s*/g, ' ').trim());
    if (flag) return { kind: 'flag', flag };
    if (badge && !badgeIsSafe(question, category?.id) && !isFlag(badge)) {
      return realOrEmoji(splitEmojis(badge), category);
    }
    const hit =
      wordPictures(question.answer.replace(/\(.*?\)/g, ' '), category?.id)[0] ||
      wordPictures(question.answer, category?.id)[0];
    if (hit) return realOrEmoji([hit], category);
  }

  return shown;
}

/** File name of a 3D picture in public/e3d (code points without the emoji selector). */
export function emojiFile(emoji: string): string {
  return [...emoji]
    .map((c) => c.codePointAt(0)!.toString(16))
    .filter((h) => h !== 'fe0f')
    .join('-');
}
