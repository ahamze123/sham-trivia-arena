import type { CategoryDefinition, QuestionItem } from '../types/game';
import { PAIR_PICTURES, baseForms, normalizeArabic, pictureOfToken } from '../data/emojiWords';
import { resolveAnswerPhoto, resolveQuestionPhoto, type ResolvedMedia } from './questionMedia';
import { photoOfEmoji, realCategoryPhoto, showsRealPhotos } from '../data/realPhotos';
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

const GENERIC = new Set(['📖', '🗺️', '🍽️', '🎬', '📺', '🎵', '🎤', '🐾', '📝', '🎮', '💰', '🎨', '📚', '🏠', '📜', '✏️']);

const ISLAMIC_OK = new Set([
  '🕌', '🕋', '📖', '🤲', '📿', '🌙', '⭐', '🌕', '☀️', '🐘', '🐝', '🐜', '🕷️', '🐄', '🐋', '🐪', '🐦', '⛵', '🌊', '🏔️',
  '🌴', '💧', '🌧️', '🔥', '⚔️', '🛡️', '🏹', '🗺️', '🍇', '🫒', '💨', '⛈️', '🌾', '🏜️',
]);
const ISLAMIC = new Set(['quran', 'islamic', 'kids-islamic', 'special-quran-1']);

export function wordPicture(word: string): string | undefined {
  return GEO_COUNTRY_FLAGS.get(word) || wordPictures(word)[0];
}

const isFlag = (s?: string) => Boolean(s && /^\p{RI}{2}$/u.test(s.trim()));

function wordPictures(text: string, categoryId?: string): string[] {
  const clean = normalizeArabic(text);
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

function realOrEmoji(emojis: string[], category?: CategoryDefinition | null): Picture {
  const photo = emojis.length === 1 && photoOfEmoji(emojis[0], category?.id);
  return photo ? photoAt(photo) : { kind: 'emoji', emojis };
}

export function questionPicture(question: QuestionItem, category?: CategoryDefinition | null): Picture | null {
  if (question.imageUrl) return { kind: 'photo', src: question.imageUrl, caption: '' };
  if (question.soundKey || question.visualChallenge || question.visualGrid || question.words) return null;

  const badge = question.visualBadge?.trim();

  // Keep Guess-the-Emoji visual riddle intact on Question screen!
  if (category?.id === 'kids-emoji' && badge) {
    const emojis = splitEmojis(badge);
    if (emojis.length) return { kind: 'emoji', emojis };
  }

  // Keep Arabic letter clues & flag emojis intact
  if (badge && badgeIsSafe(question, category?.id)) {
    const letter = badge.match(/^\S+\s+([\u0621-\u064A]\u0640?)$/);
    if (letter) return { kind: 'letter', letter: letter[1] };
    if (isFlag(badge)) return { kind: 'flag', flag: badge };
  }

  // Flag categories: display crisp FlagCDN flag on Question
  if (category?.id === 'flags' || category?.id === 'kids-flags') {
    const flagMedia = resolveQuestionPhoto(question, category);
    if (flagMedia.isSpecific) return mediaToPicture(flagMedia);
  }

  const plain = { ...question, visualBadge: undefined };

  // ALL categories (including Movies, Marvel, Harry Potter, LOTR, Ninjago, KPop DH, Raven, Zack & Cody,
  // Sham Drama, Anime, Cartoons, Games): resolve strictly through our official 317-poster/character +
  // 477-Wikimedia + 195-FlagCDN + neutral-backdrop engine (ZERO animal stand-ins, ZERO competing wrong clues!).
  if (category) {
    const resolved = resolveQuestionPhoto(plain, category);
    if (resolved.isSpecific) return mediaToPicture(resolved);
    if (showsRealPhotos(category.id)) {
      return photoAt(realCategoryPhoto(category.id, question.id, question.answer));
    }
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
  const qFallbackRel =
    shown?.kind === 'photo' && shown.fallbackSrc?.startsWith(`${base()}images/`)
      ? shown.fallbackSrc.slice(`${base()}images/`.length)
      : undefined;
  const qMediaHint = qExclude
    ? { url: qExclude.startsWith('http') ? qExclude : undefined, relPath: qFallbackRel || qExclude, caption: '', isSpecific: true }
    : undefined;

  // Audio guessing game: keep multi-sound badges for mix_*, reveal exact real photo for single sounds!
  if (question.soundKey) {
    if (question.soundKey.startsWith('mix_') && badge) {
      return { kind: 'emoji', emojis: splitEmojis(badge) };
    }
    const soundMedia = resolveAnswerPhoto(question, category, undefined);
    if (soundMedia.isSpecific) return mediaToPicture(soundMedia);
    if (badge && !isFlag(badge)) return realOrEmoji(splitEmojis(badge), category);
    return shown;
  }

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

export function emojiFile(emoji: string): string {
  return [...emoji]
    .map((c) => c.codePointAt(0)!.toString(16))
    .filter((h) => h !== 'fe0f')
    .join('-');
}
