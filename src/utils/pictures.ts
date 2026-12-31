import type { CategoryDefinition, QuestionItem } from '../types/game';
import { PAIR_PICTURES, WORD_PICTURES, baseForms, normalizeArabic } from '../data/emojiWords';
import { resolveAnswerPhoto, resolveQuestionPhoto } from './questionMedia';
import { photoOfEmoji, realAnswerPhoto, realCategoryPhoto, realQuestionPhoto, showsRealPhotos } from '../data/realPhotos';
import { COUNTRY_FLAGS } from '../data/generators/worldGeoEngine';

/** The one picture shown with a question or an answer. */
export type Picture =
  | { kind: 'photo'; src: string; caption: string }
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

/** Riddles and word games: a picture of a word in the question would mislead or give a hint. */
const NO_QUESTION_WORDS = new Set([
  'brain-teasers-ar', 'brain-teasers-en', 'kids-riddles', 'kids-reverse', 'kids-colors', 'arabic-lang', 'english-lang',
  'kalimat-arabia', 'kalimat-english', 'nahou-irab', 'sham-slang', 'jamad-hayawan',
]);

/** The 3D picture (or flag) of a single word, if we have one. */
export function wordPicture(word: string): string | undefined {
  return COUNTRY_FLAGS.get(word) || wordPictures(word)[0];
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
    const hit = forms.map((f) => WORD_PICTURES.get(f)).find(Boolean);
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
const photoAt = (relPath: string, caption = ''): Picture => ({ kind: 'photo', src: `${base()}images/${relPath}`, caption });

/** A single 3D picture is swapped for a real photo when there is one. */
function realOrEmoji(emojis: string[], category?: CategoryDefinition | null): Picture {
  const photo = emojis.length === 1 && photoOfEmoji(emojis[0], category?.id);
  return photo ? photoAt(photo) : { kind: 'emoji', emojis };
}

export function questionPicture(question: QuestionItem, category?: CategoryDefinition | null): Picture | null {
  if (question.imageUrl) return { kind: 'photo', src: question.imageUrl, caption: '' };
  if (question.soundKey || question.visualChallenge || question.visualGrid || question.words) return null;

  const badge = question.visualBadge?.trim();
  if (category && showsRealPhotos(category.id)) {
    const named = realQuestionPhoto(category.id, question.question, question.answer);
    if (named) return photoAt(named);
    const older = resolveQuestionPhoto({ ...question, visualBadge: undefined }, category);
    if (older.isSpecific) return photoAt(older.relPath, older.caption);
    return photoAt(realCategoryPhoto(category.id, question.id, question.answer));
  }
  if (badge && badgeIsSafe(question, category?.id)) {
    if (isFlag(badge)) return { kind: 'flag', flag: badge };
    const letter = badge.match(/^\S+\s+([\u0621-\u064A]\u0640?)$/);
    if (letter) return { kind: 'letter', letter: letter[1] };
    const emojis = splitEmojis(badge);
    if (emojis.length) return realOrEmoji(emojis, category);
  }

  const plain = { ...question, visualBadge: undefined };
  if (category && !NO_QUESTION_WORDS.has(category.id)) {
    const photo = resolveQuestionPhoto(plain, category);
    if (photo.isSpecific) return photoAt(photo.relPath, photo.caption);
    const spoilers = new Set([...wordPictures(question.answer), ...(badge ? splitEmojis(badge) : [])]);
    const hit = wordPictures(question.question, category.id).find((e) => !spoilers.has(e));
    if (hit) return realOrEmoji([hit], category);
  }
  return { kind: 'emoji', emojis: [categoryEmoji(category)] };
}

export function answerPicture(question: QuestionItem, category?: CategoryDefinition | null): Picture | null {
  if (question.answerImageUrl) return { kind: 'photo', src: question.answerImageUrl, caption: '' };
  if (question.visualChallenge || question.visualGrid || question.words) return null;
  if (question.imageUrl) return { kind: 'photo', src: question.imageUrl, caption: '' };

  const badge = question.visualBadge?.trim();
  const shown = questionPicture(question, category);
  if (shown?.kind === 'flag' || shown?.kind === 'letter') return shown;
  if (category && showsRealPhotos(category.id)) {
    const own = realAnswerPhoto(category.id, question.answer);
    if (own) return photoAt(own);
    const older = resolveAnswerPhoto(question, category, undefined);
    if (older.isSpecific) return photoAt(older.relPath, older.caption);
    const flag = COUNTRY_FLAGS.get(question.answer.replace(/\s*\(.*\)\s*/g, ' ').trim());
    return flag ? { kind: 'flag', flag } : shown;
  }
  if (category?.id !== 'jamad-hayawan') {
    if (!question.soundKey) {
      const photo = resolveAnswerPhoto(question, category, undefined);
      if (photo.isSpecific) return photoAt(photo.relPath, photo.caption);
      const flag = COUNTRY_FLAGS.get(question.answer.replace(/\s*\(.*\)\s*/g, ' ').trim());
      if (flag) return { kind: 'flag', flag };
    }
    if (badge && !badgeIsSafe(question, category?.id) && !isFlag(badge)) {
      return realOrEmoji(splitEmojis(badge), category);
    }
    if (badge && category?.id === 'kids-emoji') return { kind: 'emoji', emojis: splitEmojis(badge) };
    // Only the main part of the answer: what is in brackets is often an aside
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
