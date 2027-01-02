import { CATEGORIES_PART_1 } from './categoriesPart1';
import { CATEGORIES_PART_2 } from './categoriesPart2';
import { CATEGORIES_PART_3 } from './categoriesPart3';
import { CATEGORIES_PART_4 } from './categoriesPart4';
import { KIDS_CATEGORIES as RAW_KIDS_CATEGORIES } from './kidsCategories';
import { CURATION } from './curation';
import { SPECIAL_GAMES as RAW_SPECIAL_GAMES } from './modesData';
import {
  generateBiladAlShamBlendedQuestions,
  generateKidsShamQuestions,
  generateShamDramaQuestions,
  generateShamSlangProverbsQuestions,
} from './generators/biladAlShamEngine';
import {
  generateLotrTheatricalQuestions,
  generatePureMarvelQuestions,
  generateSupermarketQuestions,
} from './generators/lotrMarvelSupermarketEngine';
import {
  generateHarryPotterQuestions,
  generateKpopDemonHuntersQuestions,
  generateLegoDreamzzzQuestions,
  generateNinjagoQuestions,
  generateThatsSoRavenQuestions,
  generateZackAndCodyQuestions,
} from './generators/newFandomsEngine';
import {
  generateFunnyFactsQuestions,
  generateFunnySituationsQuestions,
  generateFunnyTrapsQuestions,
  generateKidsDinosaursQuestions,
  generateKidsFunnyRiddlesQuestions,
  generateKidsSpaceQuestions,
  generateKidsWeirdAnimalsQuestions,
  generateSuperKittiesQuestions,
} from './generators/kidsAndFunnyEngine';
import { applyVarietyBoost } from './generators/varietyBoosterEngine';
import {
  generateArabicLanguageQuestions,
  generateEnglishBrainTeasersQuestions,
  generateEnglishLanguageQuestions,
  generateKalimatArabiaQuestions,
  generateKalimatEnglishQuestions,
  generateNahouIrabQuestions,
} from './generators/languageBrainEngine';
import {
  generateIbhasShwayQuestions,
  generateLawenSuraQuestions,
  generateWaddehShwayQuestions,
  generateZoomQuestions,
} from './generators/visualAudioGamesEngine';
import {
  generateCartoonCelebsQuestions,
  generateHiddenLogosQuestions,
} from './generators/logosAndCelebsEngine';
import {
  generateBrandsQuestions,
  generateKidsEmojiQuestions,
  generateKidsGamingQuestions,
  generateKidsHeroesQuestions,
  generateKidsSpacetoonQuestions,
  generateLandmarksQuestions,
} from './generators/funGlobalEngine';
import {
  generateFlagsQuestions,
  generateKidsFlagsQuestions,
  generateWorldCapitalsQuestions,
} from './generators/worldGeoEngine';
import {
  generateClassicIslamicQuestions,
  generateClassicQuranQuestions,
  generateKidsIslamicQuestions,
  generateKidsQuranQuestions,
} from './generators/quranIslamicEngine';
import {
  generateKidsAnimalQuestions,
  generateKidsReverseWords,
} from './generators/kidsMegaEngine';
import {
  generateKidsCartoonsQuestions,
  generateKidsColorsShapesQuestions,
  generateKidsFoodQuestions,
  generateKidsNatureQuestions,
  generateKidsRiddlesQuestions,
  generateKidsVehiclesQuestions,
} from './generators/kidsMegaEnginePart2';
import {
  generateCarsQuestions,
} from './generators/classicMegaEngine1';
import {
  expandClassicRiddlesQuestions,
  expandFoodClassicQuestions,
  expandMiscSportsQuestions,
  generateAnimeQuestions,
  generateMoviesQuestions,
  generateVideoGamesQuestions,
} from './generators/classicMegaEngine2';
import {
  boostKidsCartoons,
  boostKidsGarden,
} from './generators/boostEngine';
import {
  boostAnimeHard,
  boostFoodEasy,
  boostKidsFood,
  boostKidsVehicles,
} from './generators/boostEngine2';
import { generateSoundQuestions } from './generators/soundGame';
import { generateWordGameQuestions } from './generators/wordGame';
import { tidyPrompt } from './tidyPrompts';
import type {
  ActiveGameSession,
  BoardTile,
  CategoryDefinition,
  GameLevel,
  GameModeTab,
  LifelineId,
  PointValue,
  QuestionItem,
  QuestionSeconds,
  SpecialGameDefinition,
} from '../types/game';
import { loadPlayedQuestionIds, loadReportedQuestions } from '../utils/storage';

/** Applies the editorial clean-up: drops repeated/unclear items, fixes wording, adds new items. */
function curate(id: string, items: QuestionItem[]): QuestionItem[] {
  const c = CURATION[id];
  if (!c) return items;
  const removed = new Set(c.remove);
  const veryEasy = new Set(c.easy);
  const kept = items
    .filter((q) => !removed.has(q.id))
    .map((q) => (c.edit?.[q.id] ? { ...q, ...c.edit[q.id] } : q))
    .map((q) => (veryEasy.has(q.id) ? { ...q, easyOnly: true } : q));
  return c.add ? [...kept, ...c.add] : kept;
}

function expandCategoryQuestions(cat: CategoryDefinition): CategoryDefinition {
  const q = cat.questions;
  let expanded: QuestionItem[] = q;

  switch (cat.id) {
    /* ==================== CLASSIC (35 Pure-Fun & Interactive Categories) ==================== */
    // بلاد الشام والسوق (4)
    case 'bilad-al-sham': expanded = generateBiladAlShamBlendedQuestions(q); break;
    case 'sham-drama': expanded = generateShamDramaQuestions(q); break;
    case 'sham-slang': expanded = generateShamSlangProverbsQuestions(q); break;
    case 'supermarket': expanded = generateSupermarketQuestions(q); break;

    // ألعاب الملاحظة والصوت والتحدي (6)
    case 'khammen-sot': expanded = generateSoundQuestions(); break;
    case 'zoom-cat': expanded = generateZoomQuestions(q); break;
    case 'lawen-sura': expanded = generateLawenSuraQuestions(q); break;
    case 'waddeh-shway': expanded = generateWaddehShwayQuestions(q); break;
    case 'ibhas-shway': expanded = generateIbhasShwayQuestions(q); break;
    case 'logos-hidden': expanded = generateHiddenLogosQuestions(q); break;
    case 'celebs-cartoon': expanded = generateCartoonCelebsQuestions(q); break;
    case 'jamad-hayawan': expanded = generateWordGameQuestions(); break;

    // أفلام ومسلسلات وفن (9)
    case 'lotr': expanded = generateLotrTheatricalQuestions(q); break;
    case 'marvel': expanded = generatePureMarvelQuestions(q); break;
    case 'harry-potter': expanded = generateHarryPotterQuestions(q); break;
    case 'kpop-demon-hunters': expanded = generateKpopDemonHuntersQuestions(q); break;
    case 'ninjago': expanded = generateNinjagoQuestions(q); break;
    case 'lego-dreamzzz': expanded = generateLegoDreamzzzQuestions(q); break;
    case 'thats-so-raven': expanded = generateThatsSoRavenQuestions(q); break;
    case 'zack-and-cody': expanded = generateZackAndCodyQuestions(q); break;
    case 'foreign-movies': expanded = generateMoviesQuestions(q); break;

    // ألغاز وتفكير (2 — منفصلة لغة عربية / لغة إنجليزية)
    case 'brain-teasers-ar': expanded = expandClassicRiddlesQuestions(q); break;
    case 'brain-teasers-en': expanded = generateEnglishBrainTeasersQuestions(q); break;

    // لغات وكلمات (5)
    case 'arabic-lang': expanded = generateArabicLanguageQuestions(q); break;
    case 'english-lang': expanded = generateEnglishLanguageQuestions(q); break;
    case 'kalimat-arabia': expanded = generateKalimatArabiaQuestions(q); break;
    case 'kalimat-english': expanded = generateKalimatEnglishQuestions(q); break;
    case 'nahou-irab': expanded = generateNahouIrabQuestions(q); break;

    // رياضة (1)
    case 'sports-misc': expanded = expandMiscSportsQuestions(q); break;

    // أنمي وألعاب ومنوعات (5)
    case 'anime': expanded = boostAnimeHard(generateAnimeQuestions(q)); break;
    case 'video-games': expanded = generateVideoGamesQuestions(q); break;
    case 'food-world': expanded = boostFoodEasy(expandFoodClassicQuestions(q)); break;
    case 'cars': expanded = generateCarsQuestions(q); break;
    case 'global-brands': expanded = generateBrandsQuestions(q); break;
    case 'funny-facts': expanded = generateFunnyFactsQuestions(q); break;
    case 'funny-situations': expanded = generateFunnySituationsQuestions(q); break;
    case 'funny-traps': expanded = generateFunnyTrapsQuestions(q); break;

    // سفر، عالم وإسلامي (4)
    case 'flags': expanded = generateFlagsQuestions(q); break;
    case 'geography': expanded = generateWorldCapitalsQuestions(generateLandmarksQuestions(q)); break;
    case 'quran': expanded = generateClassicQuranQuestions(q); break;
    case 'islamic': expanded = generateClassicIslamicQuestions(q); break;

    /* ==================== KIDS (20 Pure-Fun Categories) ==================== */
    case 'kids-superkitties': expanded = generateSuperKittiesQuestions(q); break;
    case 'kids-dinosaurs': expanded = generateKidsDinosaursQuestions(q); break;
    case 'kids-space': expanded = generateKidsSpaceQuestions(q); break;
    case 'kids-weird-animals': expanded = generateKidsWeirdAnimalsQuestions(q); break;
    case 'kids-funny-riddles': expanded = generateKidsFunnyRiddlesQuestions(q); break;
    case 'kids-animals': expanded = generateKidsAnimalQuestions(q); break;
    case 'kids-cartoons': expanded = boostKidsCartoons(generateKidsCartoonsQuestions(q)); break;
    case 'kids-colors': expanded = generateKidsColorsShapesQuestions(q); break;
    case 'kids-vehicles': expanded = boostKidsVehicles(generateKidsVehiclesQuestions(q)); break;
    case 'kids-garden': expanded = boostKidsGarden(generateKidsNatureQuestions(q)); break;
    case 'kids-gaming': expanded = generateKidsGamingQuestions(q); break;
    case 'kids-heroes': expanded = generateKidsHeroesQuestions(q); break;
    case 'kids-spacetoon': expanded = generateKidsSpacetoonQuestions(q); break;
    case 'kids-flags': expanded = generateKidsFlagsQuestions(q); break;
    case 'kids-sham': expanded = generateKidsShamQuestions(q); break;
    case 'kids-emoji': expanded = generateKidsEmojiQuestions(q); break;
    case 'kids-riddles': expanded = generateKidsRiddlesQuestions(q); break;
    case 'kids-reverse': expanded = generateKidsReverseWords(q); break;
    case 'kids-food': expanded = boostKidsFood(generateKidsFoodQuestions(q)); break;
    case 'kids-islamic': expanded = generateKidsIslamicQuestions(generateKidsQuranQuestions(q)); break;
    default: break;
  }

  // Inject high-variety hand-crafted questions across classic & kids categories
  expanded = applyVarietyBoost(cat.id, expanded);

  // Namespace every question ID by category so played-question history is 100% collision-free
  const namespaced = curate(cat.id, expanded).map((item) => ({
    ...tidyPrompt(item),
    id: `${cat.id}:${item.id}`,
  }));

  return { ...cat, questions: namespaced };
}

export const CLASSIC_CATEGORIES: CategoryDefinition[] = [
  ...CATEGORIES_PART_1,
  ...CATEGORIES_PART_4,
  ...CATEGORIES_PART_2,
  ...CATEGORIES_PART_3,
].map(expandCategoryQuestions);

export const KIDS_CATEGORIES: CategoryDefinition[] = RAW_KIDS_CATEGORIES.map(expandCategoryQuestions);

/**
 * Curated Bilad al-Sham Night Mode (سهرة الشام):
 * 7 top Levantine & interactive party categories (first 6 pre-selected for instant play!)
 */
const SHAM_MODE_IDS = [
  'bilad-al-sham',
  'sham-drama',
  'sham-slang',
  'supermarket',
  'food-world',
  'jamad-hayawan',
  'brain-teasers-ar',
];

export const SHAM_CATEGORIES: CategoryDefinition[] = SHAM_MODE_IDS.map((id) =>
  CLASSIC_CATEGORIES.find((c) => c.id === id)
)
  .filter((c): c is CategoryDefinition => Boolean(c))
  .map((c) => ({ ...c, accentColor: 'emerald' as const }));

export const SPECIAL_GAMES: SpecialGameDefinition[] = RAW_SPECIAL_GAMES.map((g) => ({
  ...g,
  questions: curate(g.id, g.questions).map((q) => ({ ...q, id: `${g.id}:${q.id}` })),
}));

export const TOTAL_BANK_QUESTIONS: number =
  CLASSIC_CATEGORIES.reduce((sum, c) => sum + c.questions.length, 0) +
  KIDS_CATEGORIES.reduce((sum, c) => sum + c.questions.length, 0) +
  SPECIAL_GAMES.reduce((sum, g) => sum + g.questions.length, 0);

function normalizeAnswer(answer: string): string {
  return answer
    .replace(/\(.*?\)/g, '')
    .split(/[—/]/)[0]
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/(عليه السلام|رضي الله عن(ه|ها)|رحمه الله)/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Generator families where the last ID part is the same subject seen from another angle. */
const SUBJECT_ID = /^(wgeo|jh|mrv|mov|cars?|brnd|wfb|bfw-ucl|fleg|wc|anm|vg|qr|isl-bt|kan|kfb)-[a-z]+-([A-Z]{2}|\d+)$/;

/** Everything that would make two questions feel like a repeat: same subject, picture, flag or answer. */
function repeatKeys(q: QuestionItem): string[] {
  const keys: string[] = [];
  const rawId = q.id.slice(q.id.indexOf(':') + 1);
  const subject = rawId.match(SUBJECT_ID);
  if (subject) keys.push(`subject:${subject[1]}:${subject[2]}`);
  if (q.visualChallenge) keys.push(`art:${q.visualChallenge.artId}`);
  if (q.visualBadge && /^\p{RI}{2}$/u.test(q.visualBadge)) keys.push(`flag:${q.visualBadge}`);
  if (q.words) keys.push(...q.words.map((w) => `answer:${normalizeAnswer(w.word)}`));
  else if (!q.visualGrid) keys.push(`answer:${normalizeAnswer(q.answer)}`);
  return keys;
}

const spoilerCache = new Map<string, { text: string; answers: string[] }>();

/** The question as plain words, and the names in its answer that are long enough to recognise. */
function spoilerParts(q: QuestionItem) {
  const key = `${q.id}|${q.question}`;
  let parts = spoilerCache.get(key);
  if (!parts) {
    const inBrackets = [...q.answer.matchAll(/\(([^)]*)\)/g)].map((m) => normalizeAnswer(m[1]));
    parts = {
      text: ` ${normalizeAnswer(q.question.replace(/[()—/]/g, ' '))} `,
      answers: q.words || q.visualGrid ? [] : [normalizeAnswer(q.answer), ...inBrackets].filter((a) => a.length > 3 && !/^\d+$/.test(a)),
    };
    spoilerCache.set(key, parts);
  }
  return parts;
}

/** One of the two questions says the answer of the other one out loud. */
function spoilsEachOther(a: QuestionItem, b: QuestionItem): boolean {
  const [x, y] = [spoilerParts(a), spoilerParts(b)];
  return x.answers.some((n) => y.text.includes(n)) || y.answers.some((n) => x.text.includes(n));
}

let bankIndex: { byId: Map<string, QuestionItem>; common: Set<string> } | null = null;

/** Lazy index of the whole bank; "common" answers (اليابان، 4، الأحمر…) are ignored in play history. */
function getBankIndex() {
  if (!bankIndex) {
    const byId = new Map<string, QuestionItem>();
    const counts = new Map<string, number>();
    [...CLASSIC_CATEGORIES, ...KIDS_CATEGORIES].forEach((c) =>
      c.questions.forEach((q) => {
        byId.set(q.id, q);
        repeatKeys(q).forEach((k) => counts.set(k, (counts.get(k) || 0) + 1));
      })
    );
    const common = new Set([...counts].filter(([k, n]) => k.startsWith('answer:') && n > 6).map(([k]) => k));
    bankIndex = { byId, common };
  }
  return bankIndex;
}

function collectSeenKeys(playedIds: Set<string>): Set<string> {
  const { byId, common } = getBankIndex();
  const seen = new Set<string>();
  playedIds.forEach((id) => {
    const q = byId.get(id);
    if (q) repeatKeys(q).forEach((k) => !common.has(k) && seen.add(k));
  });
  return seen;
}

/**
 * Generator template of a question ("ما هي عاصمة…", "علم أي دولة…"). One round should mix templates.
 * Hand-written questions have no template, so each one counts as unique.
 */
function getQuestionTemplateFamily(id: string): string {
  const local = id.slice(id.indexOf(':') + 1);
  if (/^(vbst-|nq2-(?!lwflag)|mrv-q-|hp-|rvn-|njg-|kdh-|znc-|lotr-|bsham-|sdrm-|trkd-|kshm-|khr-|kgm-|kspc-)/.test(local)) {
    return `unique-${local}`;
  }
  return local.replace(/-([A-Z]{2}|\d+)$/, '');
}

type Difficulty = 'veryEasy' | PointValue;

/**
 * Which questions a board value may hold at each level. "spare" ones are only used
 * once every "main" one has been played, so that nothing repeats too early.
 */
const LEVEL_MIX: Record<GameLevel, Record<PointValue, { main: Difficulty[]; spare: Difficulty[] }>> = {
  easy: {
    200: { main: ['veryEasy', 200], spare: [400] },
    400: { main: [200], spare: [400] },
    600: { main: [400], spare: [600] },
  },
  medium: {
    200: { main: [200], spare: ['veryEasy'] },
    400: { main: [200, 400], spare: [] },
    600: { main: [400, 600], spare: [] },
  },
  hard: {
    200: { main: [200], spare: [] },
    400: { main: [400], spare: [] },
    600: { main: [600], spare: [] },
  },
};

/** In the word game the value is the number of words (1, 2 or 3), so its questions never change value. */
const FIXED_VALUE_CATEGORIES = new Set(['jamad-hayawan']);

/** Questions that fit one board value at this level. The players' own categories keep the values they typed. */
function questionsForTier(
  categoryId: string,
  pool: QuestionItem[],
  tier: PointValue,
  level: GameLevel
): { pool: QuestionItem[]; spare: Set<string> } {
  const isBuiltIn = [...CLASSIC_CATEGORIES, ...KIDS_CATEGORIES].some((c) => c.id === categoryId);
  const mix = LEVEL_MIX[isBuiltIn && !FIXED_VALUE_CATEGORIES.has(categoryId) ? level : 'hard'][tier];
  const difficulty = (q: QuestionItem): Difficulty => (q.easyOnly ? 'veryEasy' : q.points);
  const main = pool.filter((q) => mix.main.includes(difficulty(q)));
  const spare = pool.filter((q) => mix.spare.includes(difficulty(q)));
  return { pool: [...main, ...spare], spare: new Set(spare.map((q) => q.id)) };
}

/**
 * Picks fresh, varied questions from a pool. Order of preference:
 * 1. no clash (same subject, picture or answer) with anything already on this board,
 * 2. never played — an already played question never beats a fresh one,
 * 3. no question of this category gives away the answer of another one,
 * 4. a question that belongs to this level (not a spare one),
 * 5. a question template not used yet in this category's round,
 * 6. subject/picture/answer not met in earlier games (in any category).
 * Once a pool is exhausted, the least recently played questions come back first.
 */
function pickDiverseQuestions(
  pool: QuestionItem[],
  count: number,
  playedIds: Set<string>,
  usedFamilies: Map<string, number>,
  seenKeys: Set<string>,
  usedKeys: Set<string>,
  spare: Set<string> = new Set(),
  /** Questions of this category that are on the board already */
  near: QuestionItem[] = []
): QuestionItem[] {
  const { common } = getBankIndex();
  const playedOrder = new Map([...playedIds].map((id, idx) => [id, idx]));
  const candidates = shuffle(pool).map((q) => ({
    q,
    keys: repeatKeys(q),
    family: getQuestionTemplateFamily(q.id),
    age: playedOrder.get(q.id) ?? -1,
  }));

  const picked: QuestionItem[] = [];
  while (picked.length < count && candidates.length > 0) {
    let best = 0;
    let bestScore = Infinity;
    candidates.forEach(({ q, keys, family, age }, idx) => {
      const score =
        (keys.some((k) => usedKeys.has(k) && !common.has(k)) ? 1e9 : 0) +
        (age >= 0 ? 1e6 + age * 10 : 0) +
        ([...near, ...picked].some((other) => spoilsEachOther(q, other)) ? 2e5 : 0) +
        (spare.has(q.id) ? 1e5 : 0) +
        (keys.some((k) => usedKeys.has(k) && common.has(k)) ? 5000 : 0) +
        (usedFamilies.get(family) || 0) * 1000 +
        (keys.some((k) => seenKeys.has(k)) ? 1 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = idx;
      }
    });
    const [choice] = candidates.splice(best, 1);
    choice.keys.forEach((k) => usedKeys.add(k));
    usedFamilies.set(choice.family, (usedFamilies.get(choice.family) || 0) + 1);
    picked.push(choice.q);
  }

  return picked;
}

/** Drops questions the player reported, unless that would leave the round without enough questions. */
function withoutReported(pool: QuestionItem[]): QuestionItem[] {
  const hidden = new Set(loadReportedQuestions().map((r) => r.id));
  if (hidden.size === 0) return pool;
  const visible = pool.filter((q) => !hidden.has(q.id));
  const enough = ([200, 400, 600] as const).every((p) => {
    const before = pool.filter((q) => q.points === p).length;
    return visible.filter((q) => q.points === p).length >= Math.min(2, before);
  });
  return enough ? visible : pool;
}

/** Another question of the same category and difficulty that is not on this board, or null. */
export function pickReplacementQuestion(session: ActiveGameSession, tile: BoardTile): QuestionItem | null {
  const category =
    [...CLASSIC_CATEGORIES, ...KIDS_CATEGORIES].find((c) => c.id === tile.categoryId) ||
    session.categories.find((c) => c.id === tile.categoryId);
  if (!category) return null;
  const onBoard = new Set(session.tiles.map((t) => t.question.id));
  const isBlur = tile.question.visualChallenge?.mode === 'blur';
  const visible = withoutReported(category.questions);
  const tier = isBlur
    ? { pool: visible, spare: new Set<string>() }
    : questionsForTier(category.id, visible, tile.points, session.level || 'hard');
  const pool = tier.pool.filter((q) => !onBoard.has(q.id));
  if (pool.length === 0) return null;
  const playedIds = new Set(loadPlayedQuestionIds());
  const usedKeys = new Set(session.tiles.flatMap((t) => repeatKeys(t.question)));
  const [q] = pickDiverseQuestions(pool, 1, playedIds, new Map(), collectSeenKeys(playedIds), usedKeys, tier.spare, session.tiles.filter((t) => t.categoryId === tile.categoryId).map((t) => t.question));
  return q ? { ...q, points: tile.points } : null;
}

/** After a tie: one more question, for whichever team answers first. */
export function createDecider(session: ActiveGameSession): BoardTile | null {
  const bank = [...CLASSIC_CATEGORIES, ...KIDS_CATEGORIES];
  const own = session.categories.map((c) => c.id);
  // Ready games and the players' own categories have no spare questions, so a general category helps out
  const ids = [...shuffle(own), ...shuffle(session.modeSource === 'kids' ? ['kids-animals', 'kids-food'] : ['geography', 'bilad-al-sham', 'food-world'])];
  for (const id of ids) {
    const category = bank.find((c) => c.id === id);
    if (!category || id === 'waddeh-shway') continue;
    const tile: BoardTile = {
      tileId: `decider-${session.tiles.filter((t) => t.decider).length + 1}`,
      categoryId: id,
      side: 'right',
      points: 200,
      question: category.questions[0],
      played: false,
      awardedTo: null,
      decider: true,
    };
    const question = pickReplacementQuestion(session, tile);
    if (question) return { ...tile, question };
  }
  return null;
}

/**
 * Games saved by an older version can hold questions whose sound no longer exists, or the old letter game.
 * Those get a new question from the same category.
 */
export function repairSavedSession(session: ActiveGameSession): ActiveGameSession {
  const { byId } = getBankIndex();
  let fixed = session;
  for (const tile of session.tiles) {
    const { soundKey, id } = tile.question;
    const outdated = Boolean(soundKey) || /^jamad-hayawan:jh-/.test(id);
    if (tile.played || !outdated || byId.has(id)) continue;
    const question = pickReplacementQuestion(fixed, tile);
    if (question) {
      fixed = { ...fixed, tiles: fixed.tiles.map((t) => (t.tileId === tile.tileId ? { ...t, question } : t)) };
    }
  }
  return fixed;
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createClassicGameSession(params: {
  gameName: string;
  categories: CategoryDefinition[];
  categoryOwners?: Record<string, 0 | 1>;
  team1Name: string;
  team2Name: string;
  team1Lifelines: LifelineId[];
  team2Lifelines: LifelineId[];
  team1Players?: string[];
  team2Players?: string[];
  modeSource?: GameModeTab;
  tournamentMatchId?: string;
  tournamentId?: string;
  level?: GameLevel;
  seconds?: QuestionSeconds;
}): ActiveGameSession {
  const level = params.level || 'hard';
  const playedIds = new Set(loadPlayedQuestionIds());
  const seenKeys = collectSeenKeys(playedIds);
  const usedKeys = new Set<string>();
  const tiles: BoardTile[] = [];

  params.categories.slice(0, 6).forEach((rawCat) => {
    const cat = { ...rawCat, questions: withoutReported(rawCat.questions) };
    const usedFamilies = new Map<string, number>();

    // Special scoring rule for "وضّح شوي": ALL 6 tiles start at 600 points and drop -200 per clarify click!
    if (cat.id === 'waddeh-shway') {
      const sixBlur = pickDiverseQuestions(cat.questions, 6, playedIds, usedFamilies, seenKeys, usedKeys);
      const sides: Array<'right' | 'left'> = ['right', 'left'];
      [0, 1, 2].forEach((rowIdx) => {
        sides.forEach((side, sideIdx) => {
          const q = sixBlur[rowIdx * 2 + sideIdx] || sixBlur[0];
          tiles.push({
            tileId: `${cat.id}-${side}-600-${rowIdx}`,
            categoryId: cat.id,
            side,
            colIndex: rowIdx,
            points: 600,
            question: { ...q, points: 600 },
            played: false,
            awardedTo: null,
          });
        });
      });
      return;
    }

    // Values can share questions at the easier levels, so each value skips what the previous one took
    const taken = new Set<string>();
    const near: QuestionItem[] = [];
    const pickTier = (tier: PointValue): QuestionItem[] => {
      const { pool, spare } = questionsForTier(cat.id, cat.questions, tier, level);
      const free = pool.filter((q) => !taken.has(q.id));
      const two = pickDiverseQuestions(free, 2, playedIds, usedFamilies, seenKeys, usedKeys, spare, near);
      two.forEach((q) => taken.add(q.id));
      near.push(...two);
      // A tiny category of the players' own: reuse what is there
      const any = two.length > 0 ? two : pool.length > 0 ? pool : cat.questions;
      return [any[0], any[1] || any[0]];
    };
    const q200 = pickTier(200);
    const q400 = pickTier(400);
    const q600 = pickTier(600);

    const sides: Array<'right' | 'left'> = ['right', 'left'];
    sides.forEach((side, idx) => {
      const pair: Array<{ pts: PointValue; q: QuestionItem }> = [
        { pts: 200, q: q200[idx] },
        { pts: 400, q: q400[idx] },
        { pts: 600, q: q600[idx] },
      ];
      pair.forEach(({ pts, q }) => {
        tiles.push({
          tileId: `${cat.id}-${side}-${pts}`,
          categoryId: cat.id,
          side,
          points: pts,
          question: { ...q, points: pts },
          played: false,
          awardedTo: null,
        });
      });
    });
  });

  const now = Date.now();
  return {
    id: `game-${now}-${Math.random().toString(36).slice(2, 7)}`,
    name: params.gameName.trim() || 'سهرة ليالي الشام',
    boardType: 'classic',
    modeSource: params.modeSource || 'classic',
    createdAt: now,
    updatedAt: now,
    categories: params.categories.slice(0, 6),
    categoryOwners: params.categoryOwners,
    tiles,
    teams: [
      {
        id: 0,
        name: params.team1Name.trim() || 'فريق الياسمين',
        score: 0,
        players: params.team1Players || [],
        lifelines: params.team1Lifelines.slice(0, 3),
        usedLifelines: [],
        correctCount: 0,
      },
      {
        id: 1,
        name: params.team2Name.trim() || 'فريق الأرز',
        score: 0,
        players: params.team2Players || [],
        lifelines: params.team2Lifelines.slice(0, 3),
        usedLifelines: [],
        correctCount: 0,
      },
    ],
    currentTurn: 0,
    stage: 'board',
    activeTileId: null,
    armedPitTeam: null,
    activeQuestionLifeline: null,
    completed: false,
    tournamentMatchId: params.tournamentMatchId,
    tournamentId: params.tournamentId,
    level,
    seconds: params.seconds,
  };
}

export function createSpecialGameSession(params: {
  special: SpecialGameDefinition;
  team1Name: string;
  team2Name: string;
  team1Lifelines: LifelineId[];
  team2Lifelines: LifelineId[];
  seconds?: QuestionSeconds;
}): ActiveGameSession {
  const { special } = params;
  const q200 = special.questions.filter((q) => q.points === 200);
  const q400 = special.questions.filter((q) => q.points === 400);
  const q600 = special.questions.filter((q) => q.points === 600);

  const tiles: BoardTile[] = [];
  const tiers: Array<{ pts: PointValue; list: QuestionItem[] }> = [
    { pts: 200, list: q200 },
    { pts: 400, list: q400 },
    { pts: 600, list: q600 },
  ];

  tiers.forEach(({ pts, list }) => {
    for (let i = 0; i < 6; i++) {
      const q = list[i] || list[i % list.length];
      const side: 'right' | 'left' = i < 3 ? 'right' : 'left';
      const colIndex = i < 3 ? i : i - 3;
      tiles.push({
        tileId: `${special.id}-${side}-${colIndex}-${pts}`,
        categoryId: special.id,
        side,
        colIndex,
        points: pts,
        question: { ...q, points: pts },
        played: false,
        awardedTo: null,
      });
    }
  });

  const now = Date.now();
  return {
    id: `special-${now}-${Math.random().toString(36).slice(2, 7)}`,
    name: special.title,
    seconds: params.seconds,
    boardType: 'special',
    modeSource: special.mode,
    createdAt: now,
    updatedAt: now,
    categories: [
      {
        id: special.id,
        name: special.title,
        group: special.tag,
        description: special.subtitle,
        artKey: special.artKey,
        questions: special.questions,
      },
    ],
    specialArtwork: {
      title: special.title,
      artKey: special.artKey,
      accentColor: special.accentColor,
    },
    tiles,
    teams: [
      {
        id: 0,
        name: params.team1Name.trim() || 'فريق أ',
        score: 0,
        players: [],
        lifelines: params.team1Lifelines.slice(0, 3),
        usedLifelines: [],
        correctCount: 0,
      },
      {
        id: 1,
        name: params.team2Name.trim() || 'فريق ب',
        score: 0,
        players: [],
        lifelines: params.team2Lifelines.slice(0, 3),
        usedLifelines: [],
        correctCount: 0,
      },
    ],
    currentTurn: 0,
    stage: 'board',
    activeTileId: null,
    armedPitTeam: null,
    activeQuestionLifeline: null,
    completed: false,
  };
}
