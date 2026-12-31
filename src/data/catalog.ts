import { CATEGORIES_PART_1 } from './categoriesPart1';
import { CATEGORIES_PART_2 } from './categoriesPart2';
import { CATEGORIES_PART_3 } from './categoriesPart3';
import { CATEGORIES_PART_4 } from './categoriesPart4';
import { KIDS_CATEGORIES as RAW_KIDS_CATEGORIES } from './kidsCategories';
import { SPECIAL_GAMES } from './modesData';
import {
  generateBiladAlShamBlendedQuestions,
  generateKidsShamQuestions,
  generateShamDramaQuestions,
  generateShamSlangProverbsQuestions,
  generateTurkishDramaQuestions,
} from './generators/biladAlShamEngine';
import {
  generateLotrTheatricalQuestions,
  generatePureMarvelQuestions,
  generateSupermarketQuestions,
} from './generators/lotrMarvelSupermarketEngine';
import {
  generateHarryPotterQuestions,
  generateKpopDemonHuntersQuestions,
  generateNinjagoQuestions,
  generateThatsSoRavenQuestions,
  generateZackAndCodyQuestions,
} from './generators/newFandomsEngine';
import { applyVarietyBoost } from './generators/varietyBoosterEngine';
import {
  generateArabicLanguageQuestions,
  generateEnglishBrainTeasersQuestions,
  generateEnglishLanguageQuestions,
  generateJamadHayawanQuestions,
  generateKalimatArabiaQuestions,
  generateKalimatEnglishQuestions,
  generateNahouIrabQuestions,
} from './generators/languageBrainEngine';
import {
  generateIbhasShwayQuestions,
  generateKhammenSotQuestions,
  generateLawenSuraQuestions,
  generateWaddehShwayQuestions,
  generateZoomQuestions,
} from './generators/visualAudioGamesEngine';
import {
  generateBrandsQuestions,
  generateFootballLegendsQuestions,
  generateGlobalMusicQuestions,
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
  generateKidsFootballQuestions,
  generateKidsNatureQuestions,
  generateKidsRiddlesQuestions,
  generateKidsVehiclesQuestions,
} from './generators/kidsMegaEnginePart2';
import {
  generateCarsQuestions,
  generateWorldCupQuestions,
  generateWorldFootballQuestions,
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
  boostWorldFootball,
} from './generators/boostEngine';
import {
  boostAnimeHard,
  boostFoodEasy,
  boostKidsFood,
  boostKidsFootballEasy,
  boostKidsVehicles,
} from './generators/boostEngine2';
import type {
  ActiveGameSession,
  BoardTile,
  CategoryDefinition,
  GameModeTab,
  LifelineId,
  PointValue,
  QuestionItem,
  SpecialGameDefinition,
} from '../types/game';
import { loadPlayedQuestionIds } from '../utils/storage';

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
    case 'khammen-sot': expanded = generateKhammenSotQuestions(q); break;
    case 'zoom-cat': expanded = generateZoomQuestions(q); break;
    case 'lawen-sura': expanded = generateLawenSuraQuestions(q); break;
    case 'waddeh-shway': expanded = generateWaddehShwayQuestions(q); break;
    case 'ibhas-shway': expanded = generateIbhasShwayQuestions(q); break;
    case 'jamad-hayawan': expanded = generateJamadHayawanQuestions(q); break;

    // أفلام ومسلسلات وفن (10)
    case 'lotr': expanded = generateLotrTheatricalQuestions(q); break;
    case 'marvel': expanded = generatePureMarvelQuestions(q); break;
    case 'harry-potter': expanded = generateHarryPotterQuestions(q); break;
    case 'kpop-demon-hunters': expanded = generateKpopDemonHuntersQuestions(q); break;
    case 'ninjago': expanded = generateNinjagoQuestions(q); break;
    case 'thats-so-raven': expanded = generateThatsSoRavenQuestions(q); break;
    case 'zack-and-cody': expanded = generateZackAndCodyQuestions(q); break;
    case 'foreign-movies': expanded = generateMoviesQuestions(q); break;
    case 'turkish-drama': expanded = generateTurkishDramaQuestions(q); break;
    case 'world-music': expanded = generateGlobalMusicQuestions(q); break;

    // ألغاز وتفكير (2 — منفصلة لغة عربية / لغة إنجليزية)
    case 'brain-teasers-ar': expanded = expandClassicRiddlesQuestions(q); break;
    case 'brain-teasers-en': expanded = generateEnglishBrainTeasersQuestions(q); break;

    // لغات وكلمات (5)
    case 'arabic-lang': expanded = generateArabicLanguageQuestions(q); break;
    case 'english-lang': expanded = generateEnglishLanguageQuestions(q); break;
    case 'kalimat-arabia': expanded = generateKalimatArabiaQuestions(q); break;
    case 'kalimat-english': expanded = generateKalimatEnglishQuestions(q); break;
    case 'nahou-irab': expanded = generateNahouIrabQuestions(q); break;

    // كرة قدم ورياضة (4)
    case 'football-world': expanded = boostWorldFootball(generateWorldFootballQuestions(q)); break;
    case 'football-legends': expanded = generateFootballLegendsQuestions(q); break;
    case 'worldcup-cat': expanded = generateWorldCupQuestions(q); break;
    case 'sports-misc': expanded = expandMiscSportsQuestions(q); break;

    // أنمي وألعاب ومنوعات (5)
    case 'anime': expanded = boostAnimeHard(generateAnimeQuestions(q)); break;
    case 'video-games': expanded = generateVideoGamesQuestions(q); break;
    case 'food-world': expanded = boostFoodEasy(expandFoodClassicQuestions(q)); break;
    case 'cars': expanded = generateCarsQuestions(q); break;
    case 'global-brands': expanded = generateBrandsQuestions(q); break;

    // سفر، عالم وإسلامي (4)
    case 'flags': expanded = generateFlagsQuestions(q); break;
    case 'geography': expanded = generateWorldCapitalsQuestions(generateLandmarksQuestions(q)); break;
    case 'quran': expanded = generateClassicQuranQuestions(q); break;
    case 'islamic': expanded = generateClassicIslamicQuestions(q); break;

    /* ==================== KIDS (16 Pure-Fun Categories) ==================== */
    case 'kids-animals': expanded = generateKidsAnimalQuestions(q); break;
    case 'kids-cartoons': expanded = boostKidsCartoons(generateKidsCartoonsQuestions(q)); break;
    case 'kids-colors': expanded = generateKidsColorsShapesQuestions(q); break;
    case 'kids-vehicles': expanded = boostKidsVehicles(generateKidsVehiclesQuestions(q)); break;
    case 'kids-garden': expanded = boostKidsGarden(generateKidsNatureQuestions(q)); break;
    case 'kids-gaming': expanded = generateKidsGamingQuestions(q); break;
    case 'kids-heroes': expanded = generateKidsHeroesQuestions(q); break;
    case 'kids-spacetoon': expanded = generateKidsSpacetoonQuestions(q); break;
    case 'kids-football': expanded = boostKidsFootballEasy(generateKidsFootballQuestions(q)); break;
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
  const namespaced = expanded.map((item) => ({
    ...item,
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
 * 8 top Levantine & interactive party categories (first 6 pre-selected for instant play!)
 */
const SHAM_MODE_IDS = [
  'bilad-al-sham',
  'sham-drama',
  'sham-slang',
  'supermarket',
  'food-world',
  'jamad-hayawan',
  'turkish-drama',
  'brain-teasers-ar',
];

export const SHAM_CATEGORIES: CategoryDefinition[] = SHAM_MODE_IDS.map((id) =>
  CLASSIC_CATEGORIES.find((c) => c.id === id)
)
  .filter((c): c is CategoryDefinition => Boolean(c))
  .map((c) => ({ ...c, accentColor: 'emerald' as const }));

export { SPECIAL_GAMES };

export const TOTAL_BANK_QUESTIONS: number =
  CLASSIC_CATEGORIES.reduce((sum, c) => sum + c.questions.length, 0) +
  KIDS_CATEGORIES.reduce((sum, c) => sum + c.questions.length, 0) +
  SPECIAL_GAMES.reduce((sum, g) => sum + g.questions.length, 0);

/**
 * Computes exact unplayed question counts and how many complete fresh 6-question
 * games (2 Easy 200 + 2 Med 400 + 2 Hard 600) remain for a category.
 */
export function getCategoryFreshStats(
  cat: CategoryDefinition,
  playedSet: Set<string>
): { total: number; unplayed: number; freshRounds: number; maxRounds: number } {
  let eTotal = 0, mTotal = 0, hTotal = 0;
  let eLeft = 0, mLeft = 0, hLeft = 0;

  for (const q of cat.questions) {
    const isFresh = !playedSet.has(q.id);
    if (q.points === 200) {
      eTotal++;
      if (isFresh) eLeft++;
    } else if (q.points === 400) {
      mTotal++;
      if (isFresh) mLeft++;
    } else {
      hTotal++;
      if (isFresh) hLeft++;
    }
  }

  // Special rule for "وضّح شوي": every tile starts at 600 points (6 distinct blurred photos per round)
  if (cat.id === 'waddeh-shway') {
    const unplayed = cat.questions.filter((q) => !playedSet.has(q.id)).length;
    return {
      total: cat.questions.length,
      unplayed,
      freshRounds: Math.floor(unplayed / 6),
      maxRounds: Math.floor(cat.questions.length / 6),
    };
  }

  return {
    total: cat.questions.length,
    unplayed: eLeft + mLeft + hLeft,
    freshRounds: Math.min(Math.floor(eLeft / 2), Math.floor(mLeft / 2), Math.floor(hLeft / 2)),
    maxRounds: Math.min(Math.floor(eTotal / 2), Math.floor(mTotal / 2), Math.floor(hTotal / 2)),
  };
}

export const FAQ_ITEMS = [
  {
    q: 'كم عدد الفئات والأسئلة في السهرة الكلاسيكية؟',
    a: 'يختار كل فريق ٣ فئات بإجمالي ٦ فئات في السهرة الواحدة، وتحتوي كل فئة في اللوحة على ٦ أسئلة مقسمة إلى ٣ مستويات (سؤالان سهل بـ ٢٠٠ نقطة، سؤالان متوسط بـ ٤٠٠ نقطة، وسؤالان صعب بـ ٦٠٠ نقطة) بمجموع ٣٦ سؤالاً في السهرة الواحدة.',
  },
  {
    q: 'هل تتكرر الأسئلة إذا أعدنا اختيار نفس الفئة مرة أخرى؟',
    a: 'لا! يحفظ التطبيق سجل جميع الأسئلة التي لعبتموها سابقاً، ويختار لكم أسئلة جديدة تماماً في كل مرة تعيدون فيها نفس الفئة لتكرار اللعب عشرات المرات دون تكرار!',
  },
  {
    q: 'هل يجب على الفريق اختيار أسئلة من فئاته فقط؟',
    a: 'لا! في كل دور يحق للفريق اختيار أي سؤال وبأي مستوى صعوبة (٢٠٠ / ٤٠٠ / ٦٠٠) من أي فئة من الفئات الست الموجودة على اللوحة، سواء اختارها فريقه أو الفريق المنافس.',
  },
  {
    q: 'كيف تعمل فئات الصوت والملاحظة التفاعلية (خمّن الصوت، زوم، لوّن الصورة، وضّح شوي، ابحث شوي)؟',
    a: 'فئة "خمّن الصوت" تشغّل أصواتاً ونغمات حقيقية عبر زر الصوت؛ وفئة "زوم" تعرض صورة مقرّبة ترجع لحجمها الكامل عند الإجابة؛ وفئة "لوّن الصورة" تظهر بالأبيض والأسود ثم تتلوّن؛ وفئة "وضّح شوي" تتيح زراً لتوضيح الصورة تدريجياً؛ وفئة "ابحث شوي" تظلّل الخلية الصحيحة بالأخضر والذهبي!',
  },
  {
    q: 'ما هو وضع "سهرة الشام" الجديد؟',
    a: 'وضع خاص مجهز مباشرة بأمتع فئات بلاد الشام (بلاد الشام المدموجة لسوريا ولبنان والأردن وفلسطين، دراما شامية وعربية، لهجات وأمثال شامية، سوبر ماركت السعودية والشام، أكلات الشام والعالم، وجماد حيوان إنسان بلاد) لبدء السهرة بضغطة زر!',
  },
  {
    q: 'كم مدة الوقت (التايمر) للإجابة على السؤال؟',
    a: 'الفريق الذي عليه الدور لديه دقيقة واحدة كاملة (٦٠ ثانية) للإجابة، وبعدها يحصل الفريق المنافس على ١٠ ثوانٍ فقط في حال محاولة السرقة أو الإجابة.',
  },
  {
    q: 'كيف تعمل وسيلة المساعدة "الحفرة" و"الفخ"؟',
    a: 'الحفرة تُفعَّل من اللوحة الرئيسية قبل فتح السؤال: إذا جاوبت صح يُخصم نفس النقاط من المنافس! أما الفخ فيُفعَّل بعد رؤية السؤال لتحويله إلى المنافس، وإذا أخطأ يُخصم منه نفس النقاط!',
  },
  {
    q: 'هل يمكنني إيقاف اللعبة والعودة لها لاحقاً أو إنشاء أسئلتي الخاصة؟',
    a: 'نعم! جميع ألعابك تُحفظ تلقائياً في قسم "ألعابي" داخل جهازك للرجوع لها في أي وقت، كما يمكنك إنشاء فئات وأسئلة خاصة بك مع صور عبر قسم "صانع الأسئلة".',
  },
];

/**
 * Extracts template family prefix from namespaced question ID (e.g. "cars:car-ct-12" -> "car-ct")
 * so every 6-question round maximizes variety and avoids picking repetitive templates back-to-back!
 */
function getQuestionTemplateFamily(id: string): string {
  const local = id.includes(':') ? id.split(':').slice(1).join(':') : id;
  // Hand-crafted unique questions (e.g. mrv-q-5, hp-12, vbst-..., lotr-3) count as unique families
  if (/^(vbst-|mrv-q-|hp-|rvn-|njg-|kdh-|znc-|lotr-|bsham-|sdrm-|trkd-|kshm-|khr-|kgm-|kspc-)/.test(local)) {
    return `unique-${local}`;
  }
  return local.replace(/-\d+$/, '');
}

function pickDiverseTierQuestions(
  pool: QuestionItem[],
  tier: PointValue | 'ANY',
  count: number,
  playedIds: Set<string>,
  usedFamilies: Map<string, number>
): QuestionItem[] {
  const tierPool = tier === 'ANY' ? pool : pool.filter((q) => q.points === tier);
  const unplayed = shuffle(tierPool.filter((q) => !playedIds.has(q.id)));
  const played = shuffle(tierPool.filter((q) => playedIds.has(q.id)));
  const ordered = [...unplayed, ...played];

  const picked: QuestionItem[] = [];
  const pickedIds = new Set<string>();

  // Pass 1: strictly prefer unused template families (max 1 per template family per round!)
  for (const item of ordered) {
    if (picked.length >= count) break;
    const fam = getQuestionTemplateFamily(item.id);
    if ((usedFamilies.get(fam) || 0) === 0) {
      picked.push(item);
      pickedIds.add(item.id);
      usedFamilies.set(fam, 1);
    }
  }

  // Pass 2: if still short, allow least-used template families
  if (picked.length < count) {
    const remaining = ordered
      .filter((item) => !pickedIds.has(item.id))
      .sort((a, b) => (usedFamilies.get(getQuestionTemplateFamily(a.id)) || 0) - (usedFamilies.get(getQuestionTemplateFamily(b.id)) || 0));
    for (const item of remaining) {
      if (picked.length >= count) break;
      const fam = getQuestionTemplateFamily(item.id);
      picked.push(item);
      pickedIds.add(item.id);
      usedFamilies.set(fam, (usedFamilies.get(fam) || 0) + 1);
    }
  }

  // Pass 3: safety fallback if tiny custom category
  while (picked.length < count && pool.length > 0) {
    const fallback = pool[picked.length % pool.length];
    picked.push({ ...fallback, points: tier === 'ANY' ? fallback.points : tier });
  }

  return picked;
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
}): ActiveGameSession {
  const playedIds = new Set(loadPlayedQuestionIds());
  const tiles: BoardTile[] = [];

  params.categories.slice(0, 6).forEach((cat) => {
    const usedFamilies = new Map<string, number>();

    // Special scoring rule for "وضّح شوي": ALL 6 tiles start at 600 points and drop -200 per clarify click!
    if (cat.id === 'waddeh-shway') {
      const sixBlur = pickDiverseTierQuestions(cat.questions, 'ANY', 6, playedIds, usedFamilies);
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

    const q200 = pickDiverseTierQuestions(cat.questions, 200, 2, playedIds, usedFamilies);
    const q400 = pickDiverseTierQuestions(cat.questions, 400, 2, playedIds, usedFamilies);
    const q600 = pickDiverseTierQuestions(cat.questions, 600, 2, playedIds, usedFamilies);

    const sides: Array<'right' | 'left'> = ['right', 'left'];
    sides.forEach((side, idx) => {
      const pair: Array<{ pts: PointValue; q: QuestionItem }> = [
        { pts: 200, q: q200[idx] || q200[0] },
        { pts: 400, q: q400[idx] || q400[0] },
        { pts: 600, q: q600[idx] || q600[0] },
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
  };
}

export function createSpecialGameSession(params: {
  special: SpecialGameDefinition;
  team1Name: string;
  team2Name: string;
  team1Lifelines: LifelineId[];
  team2Lifelines: LifelineId[];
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
