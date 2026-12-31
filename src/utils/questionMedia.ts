import type { CategoryDefinition, QuestionItem } from '../types/game';

export interface ResolvedMedia {
  /** Relative path under public/images/ (e.g. "cats/bilad_sham.jpg" or "clues/petra.jpg") */
  relPath: string;
  /** Human-readable Arabic caption */
  caption: string;
  /** True when photo is a specific subject match rather than the category fallback */
  isSpecific: boolean;
}

interface PhotoRule {
  relPath: string;
  caption: string;
  keywords: string[];
}

const ALIAS_CAT_KEY: Record<string, string> = {
  syria: 'bilad_sham',
  lebanon: 'bilad_sham',
  jordan: 'bilad_sham',
  palestine: 'bilad_sham',
  kids_cartoon: 'kids_cartoons',
};

const VALID_CAT_KEYS = new Set([
  'anime',
  'arabic_lang',
  'bilad_sham',
  'brain_en',
  'brands',
  'cars',
  'custom',
  'english_lang',
  'flags',
  'food',
  'football',
  'games',
  'ibhas',
  'islamic',
  'jamad',
  'kalimat_ar',
  'kalimat_en',
  'khammen_sot',
  'kids_animals',
  'kids_cartoons',
  'kids_colors',
  'kids_emoji',
  'kids_food',
  'kids_football',
  'kids_gaming',
  'kids_garden',
  'kids_heroes',
  'kids_islamic',
  'kids_reverse',
  'kids_sham',
  'kids_spacetoon',
  'kids_vehicles',
  'landmarks',
  'lawen',
  'legends',
  'lotr',
  'marvel',
  'movies',
  'music',
  'nahou',
  'quran',
  'ramadan',
  'riddles',
  'sham_drama',
  'sham_slang',
  'sports',
  'supermarket',
  'turkish',
  'waddeh',
  'worldcup',
  'zoom',
]);

// Map new fandom artKeys to crisp existing realistic photos for Q&A cards
const NEW_FANDOM_Q_PHOTO: Record<string, string> = {
  harry_potter: 'clues/castle.jpg',
  kpop_dh: 'cats/music.jpg',
  ninjago: 'cats/anime.jpg',
  raven: 'cats/movies.jpg',
  zack_cody: 'clues/cinema.jpg',
};

/**
 * Rich dictionary mapping Arabic & English topics/answers to verified realistic JPEG photos
 * in public/images/clues/ and public/images/cats/.
 */
const PHOTO_RULES: PhotoRule[] = [
  { relPath: 'clues/castle.jpg', caption: 'قلعة هوغوورتس وعالم السحر', keywords: ['هوغوورتس', 'هاري بوتر', 'hogwarts', 'harry potter'] },

  // Landmarks & Bilad al-Sham
  { relPath: 'clues/petra.jpg', caption: 'البتراء — الأردن', keywords: ['البتراء', 'الخزنة', 'المدينة الوردية', 'petra'] },
  { relPath: 'clues/dome_rock.jpg', caption: 'قبة الصخرة — القدس', keywords: ['قبة الصخرة', 'المسجد الأقصى', 'الأقصى', 'القدس', 'jerusalem'] },
  { relPath: 'clues/pyramids.jpg', caption: 'أهرامات الجيزة', keywords: ['الأهرامات', 'أهرامات', 'الهرم الأكبر', 'أبو الهول', 'pyramids', 'pyramid'] },
  { relPath: 'clues/eiffel_tower.jpg', caption: 'برج إيفل — باريس', keywords: ['برج إيفل', 'باريس', 'eiffel', 'paris'] },
  { relPath: 'clues/istanbul.jpg', caption: 'إسطنبول', keywords: ['إسطنبول', 'اسطنبول', 'البوسفور', 'istanbul'] },
  { relPath: 'clues/castle.jpg', caption: 'قلعة تاريخية', keywords: ['قلعة الأميرة', 'ديزني لاند', 'disneyland'] },
  { relPath: 'hero-courtyard.jpg', caption: 'البيت الدمشقي القديم', keywords: ['باب الحارة', 'حارة الضبع', 'البيت الدمشقي'] },

  // Country Flags (high-res realistic waving flags)
  { relPath: 'clues/syria_flag.jpg', caption: 'علم سوريا', keywords: ['علم سوريا', 'منتخب سوريا', '🇸🇾'] },
  { relPath: 'clues/lebanon_flag.jpg', caption: 'علم لبنان', keywords: ['علم لبنان', 'العلم اللبناني', 'شجرة الأرز', '🇱🇧'] },
  { relPath: 'clues/jordan_flag.jpg', caption: 'علم الأردن', keywords: ['علم الأردن', 'منتخب الأردن', 'المملكة الأردنية الهاشمية', '🇯🇴'] },
  { relPath: 'clues/palestine_flag.jpg', caption: 'علم فلسطين', keywords: ['علم فلسطين', '🇵🇸'] },
  { relPath: 'clues/japan_flag.jpg', caption: 'علم اليابان', keywords: ['علم اليابان', '🇯🇵'] },
  { relPath: 'clues/brazil_flag.jpg', caption: 'علم البرازيل', keywords: ['علم البرازيل', 'منتخب البرازيل', '🇧🇷'] },

  // Marvel, LOTR & Cartoons
  { relPath: 'clues/spiderman_mask.jpg', caption: 'سبايدرمان (Spider-Man)', keywords: ['سبايدرمان', 'الرجل العنكبوت', 'بيتر باركر', 'spider-man', 'spiderman'] },
  { relPath: 'clues/ironman_mask.jpg', caption: 'آيرون مان (Iron Man)', keywords: ['آيرون مان', 'الرجل الحديدي', 'توني ستارك', 'iron man', 'tony stark'] },
  { relPath: 'clues/captain_shield.jpg', caption: 'درع كابتن أمريكا', keywords: ['كابتن أمريكا', 'ستيف روجرز', 'الفيبرانيوم', 'captain america', 'vibranium'] },
  { relPath: 'clues/thor_hammer.jpg', caption: 'مطرقة ثور (ميولنير)', keywords: ['ميولنير', 'ستورمبريكر', 'mjolnir', 'thor'] },
  { relPath: 'clues/the_one_ring.jpg', caption: 'الخاتم الأوحد — Lord of the Rings', keywords: ['خاتم القوة', 'الخاتم الأوحد', 'سيد الخواتم', 'موردور', 'lord of the rings', 'mordor'] },
  { relPath: 'clues/spongebob.jpg', caption: 'سبونج بوب', keywords: ['سبونج بوب', 'بسيط نجم', 'شفيق حبار', 'مقرمش سلطع', 'spongebob'] },
  { relPath: 'clues/minion.jpg', caption: 'مينيون (Minion)', keywords: ['مينيون', 'مينيونز', 'minion'] },
  { relPath: 'clues/pikachu.jpg', caption: 'بيكاتشو (Pikachu)', keywords: ['بيكاتشو', 'pikachu'] },
  { relPath: 'clues/pokeball.jpg', caption: 'كرة بوكيمون', keywords: ['بوكيمون', 'pokemon', 'pokeball'] },
  { relPath: 'clues/creeper.jpg', caption: 'ماينكرافت (Minecraft)', keywords: ['ماينكرافت', 'كريبر', 'الكريبر', 'minecraft', 'creeper'] },
  { relPath: 'clues/controller.jpg', caption: 'ألعاب الفيديو', keywords: ['بلايستيشن', 'إكس بوكس', 'نينتندو سويتش', 'playstation', 'xbox', 'nintendo switch'] },

  // Food & Sweets & Drinks
  { relPath: 'clues/kunafa.jpg', caption: 'كنافة نابلسية وشامية', keywords: ['كنافة', 'الكنافة', 'kunafa'] },
  { relPath: 'clues/pizza.jpg', caption: 'بيتزا إيطالية', keywords: ['بيتزا', 'البيتزا', 'pizza'] },
  { relPath: 'clues/donut.jpg', caption: 'دونات وحلويات', keywords: ['دونات', 'الدونات', 'donut'] },
  { relPath: 'clues/apple_fruit.jpg', caption: 'تفاحة', keywords: ['تفاح', 'تفاحة', 'التفاح', '🍎'] },
  { relPath: 'clues/watermelon.jpg', caption: 'بطيخ', keywords: ['بطيخ', 'البطيخ', 'جبس', 'watermelon', '🍉'] },
  { relPath: 'clues/pineapple.jpg', caption: 'أناناس', keywords: ['أناناس', 'الأناناس', 'pineapple', '🍍'] },
  { relPath: 'clues/dallah.jpg', caption: 'قهوة عربية وضيافة', keywords: ['قهوة', 'القهوة', 'دلة القهوة', 'دلّة القهوة', 'coffee'] },
  { relPath: 'clues/grocery_cart.jpg', caption: 'سوبر ماركت ومشتريات', keywords: ['سوبر ماركت', 'السوبر ماركت', 'supermarket'] },

  // Animals & Nature & Space
  { relPath: 'clues/panda.jpg', caption: 'دب الباندا', keywords: ['الباندا', 'كونغ فو باندا', '🐼'] },
  { relPath: 'clues/giraffe.jpg', caption: 'الزرافة', keywords: ['زرافة', 'الزرافة', 'giraffe', '🦒'] },
  { relPath: 'clues/zebra.jpg', caption: 'الحمار الوحشي', keywords: ['الحمار الوحشي', 'حمار وحشي', 'zebra', '🦓'] },
  { relPath: 'clues/ladybug.jpg', caption: 'دعسوقة', keywords: ['دعسوقة', 'الدعسوقة', 'ladybug', '🐞'] },
  { relPath: 'clues/sunflower.jpg', caption: 'زهرة عبّاد الشمس', keywords: ['عباد الشمس', 'عبّاد الشمس', 'دوار الشمس', 'sunflower', '🌻'] },
  { relPath: 'clues/planets.jpg', caption: 'الفضاء والكواكب', keywords: ['كوكب المريخ', 'كوكب المشتري', 'زحل', 'الكواكب', 'مجرة', 'saturn', 'planets'] },
  { relPath: 'clues/rocket.jpg', caption: 'صاروخ فضائي', keywords: ['صاروخ', 'الصاروخ', 'الصاروخ الفضائي', 'مكوك فضائي'] },

  // Sports
  { relPath: 'clues/soccer_ball.jpg', caption: 'كرة القدم', keywords: ['كرة القدم', 'كرة قدم', 'هاتريك', 'football', 'soccer'] },
  { relPath: 'clues/basketball.jpg', caption: 'كرة السلة', keywords: ['كرة السلة', 'كرة سلة', 'nba', 'basketball', '🏀'] },
  { relPath: 'clues/olympic_rings.jpg', caption: 'الألعاب الأولمبية', keywords: ['أولمبياد', 'الأولمبياد', 'الأولمبية', 'olympic', 'olympics'] },
  { relPath: 'clues/trophy.jpg', caption: 'كأس البطولة', keywords: ['كأس العالم', 'المونديال', 'مونديال', 'world cup', '🏆'] },

  // Cars & Brands
  { relPath: 'clues/ferrari_car.jpg', caption: 'سيارة رياضية — فيراري', keywords: ['فيراري', 'ferrari'] },
  { relPath: 'clues/bmw_logo.jpg', caption: 'شعار BMW', keywords: ['بي إم دبليو', 'بي ام دبليو', 'bmw'] },
  { relPath: 'clues/audi_rings.jpg', caption: 'شعار Audi', keywords: ['أودي', 'اودي', 'audi'] },
  { relPath: 'clues/google_g.jpg', caption: 'جوجل (Google)', keywords: ['جوجل', 'غوغل', 'google'] },
  { relPath: 'clues/youtube_logo.jpg', caption: 'يوتيوب (YouTube)', keywords: ['يوتيوب', 'youtube'] },
  { relPath: 'clues/ikea_logo.jpg', caption: 'إيكيا (IKEA)', keywords: ['إيكيا', 'ايكيا', 'ikea'] },
  { relPath: 'clues/mastercard.jpg', caption: 'ماستركارد (Mastercard)', keywords: ['ماستركارد', 'بطاقة ائتمان', 'mastercard'] },

  // Music, Cinema, Puzzles, Islamic & Traffic
  { relPath: 'clues/piano_keys.jpg', caption: 'موسيقى وألحان', keywords: ['بيانو', 'البيانو', 'piano'] },
  { relPath: 'clues/cinema.jpg', caption: 'عالم السينما والأفلام', keywords: ['سينما', 'السينما', 'أوسكار', 'الأوسكار', 'هوليوود', 'cinema', 'oscar', 'hollywood'] },
  { relPath: 'clues/chess_puzzle.jpg', caption: 'شطرنج وذكاء', keywords: ['شطرنج', 'الشطرنج', 'chess'] },
  { relPath: 'clues/rubiks_cube.jpg', caption: 'مكعب روبيك وألوان', keywords: ['روبيك', 'مكعب روبيك', 'rubik'] },
  { relPath: 'clues/traffic_light.jpg', caption: 'إشارة المرور', keywords: ['إشارة المرور', 'traffic light', '🚦'] },
  { relPath: 'clues/fanous.jpg', caption: 'فانوس رمضاني شامي', keywords: ['شهر رمضان', 'في رمضان', 'رمضان المبارك', 'فانوس', 'الفانوس', 'المسحراتي', 'السحور', 'التراويح', 'ramadan'] },
  { relPath: 'clues/quran_book.jpg', caption: 'المصحف الشريف', keywords: ['القرآن', 'قرآن', 'المصحف', 'quran'] },
];

/**
 * Distinct secondary realistic photo per category artKey so the Answer screen
 * reveals a fresh, visually distinct realistic photo even when no single object keyword matches.
 */
const CATEGORY_ANSWER_FALLBACK: Record<string, { relPath: string; caption: string }> = {
  bilad_sham: { relPath: 'hero-courtyard.jpg', caption: 'أصالة بلاد الشام' },
  sham_drama: { relPath: 'hero-courtyard.jpg', caption: 'دراما الحارة الشامية' },
  sham_slang: { relPath: 'clues/dallah.jpg', caption: 'كلام وأمثال أهل الشام' },
  supermarket: { relPath: 'clues/grocery_cart.jpg', caption: 'منتجات السوبر ماركت' },
  khammen_sot: { relPath: 'clues/piano_keys.jpg', caption: 'تحدي الأصوات' },
  ibhas: { relPath: 'clues/rubiks_cube.jpg', caption: 'دقة الملاحظة' },
  jamad: { relPath: 'clues/chess_puzzle.jpg', caption: 'جماد حيوان إنسان بلاد' },
  lotr: { relPath: 'clues/the_one_ring.jpg', caption: 'ثلاثية سيد الخواتم' },
  marvel: { relPath: 'clues/captain_shield.jpg', caption: 'عالم مارفل السينمائي' },
  movies: { relPath: 'clues/cinema.jpg', caption: 'سينما وأفلام عالمية' },
  turkish: { relPath: 'clues/istanbul.jpg', caption: 'الدراما التركية' },
  music: { relPath: 'clues/piano_keys.jpg', caption: 'طرب وموسيقى' },
  riddles: { relPath: 'clues/chess_puzzle.jpg', caption: 'ألغاز وتفكير' },
  brain_en: { relPath: 'clues/rubiks_cube.jpg', caption: 'Brain Teasers' },
  arabic_lang: { relPath: 'hero-courtyard.jpg', caption: 'جمال اللغة العربية' },
  english_lang: { relPath: 'clues/cinema.jpg', caption: 'English Language' },
  kalimat_ar: { relPath: 'clues/dallah.jpg', caption: 'كلمات ومعاني عربية' },
  kalimat_en: { relPath: 'clues/rubiks_cube.jpg', caption: 'English Words' },
  nahou: { relPath: 'clues/chess_puzzle.jpg', caption: 'قواعد النحو والإعراب' },
  football: { relPath: 'clues/soccer_ball.jpg', caption: 'عالم كرة القدم' },
  legends: { relPath: 'clues/trophy.jpg', caption: 'أساطير المستديرة' },
  worldcup: { relPath: 'clues/trophy.jpg', caption: 'بطولة كأس العالم' },
  sports: { relPath: 'clues/olympic_rings.jpg', caption: 'رياضات عالمية' },
  anime: { relPath: 'clues/pikachu.jpg', caption: 'أنمي وسبيستون' },
  games: { relPath: 'clues/controller.jpg', caption: 'عالم ألعاب الفيديو' },
  food: { relPath: 'clues/kunafa.jpg', caption: 'مأكولات وحلويات' },
  cars: { relPath: 'clues/ferrari_car.jpg', caption: 'عالم السيارات' },
  brands: { relPath: 'clues/google_g.jpg', caption: 'براندات عالمية' },
  flags: { relPath: 'clues/olympic_rings.jpg', caption: 'أعلام ودول العالم' },
  landmarks: { relPath: 'clues/petra.jpg', caption: 'معالم وعواصم العالم' },
  quran: { relPath: 'clues/quran_book.jpg', caption: 'القرآن الكريم' },
  islamic: { relPath: 'clues/dome_rock.jpg', caption: 'ثقافة إسلامية وتاريخ' },
  kids_animals: { relPath: 'clues/panda.jpg', caption: 'عالم الحيوان' },
  kids_cartoons: { relPath: 'clues/spongebob.jpg', caption: 'عالم الكرتون' },
  kids_colors: { relPath: 'clues/rubiks_cube.jpg', caption: 'ألوان وأشكال' },
  kids_vehicles: { relPath: 'clues/rocket.jpg', caption: 'مركبات ومواصلات' },
  kids_garden: { relPath: 'clues/sunflower.jpg', caption: 'الطبيعة والغابة' },
  kids_gaming: { relPath: 'clues/creeper.jpg', caption: 'ألعاب الأطفال' },
  kids_heroes: { relPath: 'clues/spiderman_mask.jpg', caption: 'أبطال مارفل والكرتون' },
  kids_spacetoon: { relPath: 'clues/pikachu.jpg', caption: 'سبيستون وأنمي' },
  kids_football: { relPath: 'clues/soccer_ball.jpg', caption: 'نجوم كرة القدم' },
  kids_sham: { relPath: 'clues/petra.jpg', caption: 'بلاد الشام للصغار' },
  kids_emoji: { relPath: 'clues/donut.jpg', caption: 'تحدي الإيموجي' },
  kids_reverse: { relPath: 'clues/rubiks_cube.jpg', caption: 'الكلمات المعكوسة' },
  kids_food: { relPath: 'clues/kunafa.jpg', caption: 'أكلات وحلويات لذيذة' },
  kids_islamic: { relPath: 'clues/quran_book.jpg', caption: 'قصص الأنبياء' },
  ramadan: { relPath: 'clues/fanous.jpg', caption: 'رمضانيات بلاد الشام' },
  harry_potter: { relPath: 'clues/castle.jpg', caption: 'عالم هاري بوتر السحري' },
  kpop_dh: { relPath: 'celebration-bg.jpg', caption: 'حفل K-Pop Demon Hunters' },
  ninjago: { relPath: 'cats/anime.jpg', caption: 'أساتذة السبينجيتسو — نينجاغو' },
  raven: { relPath: 'clues/cinema.jpg', caption: 'ذاتس سو ريفن — That\'s So Raven' },
  zack_cody: { relPath: 'celebration-bg.jpg', caption: 'فندق تيبتون — Zack & Cody' },
  custom: { relPath: 'celebration-bg.jpg', caption: 'فئة مخصصة' },
};

/** Direct mapping for "خمّن الصوت" soundKey -> realistic answer photograph */
const SOUND_KEY_ANSWER_PHOTO: Record<string, { relPath: string; caption: string }> = {
  lion: { relPath: 'cats/kids_animals.jpg', caption: 'زئير الأسد' },
  cat: { relPath: 'cats/kids_animals.jpg', caption: 'مواء القطة' },
  dog: { relPath: 'cats/kids_animals.jpg', caption: 'نباح الكلب' },
  cow: { relPath: 'cats/kids_animals.jpg', caption: 'خوار البقرة' },
  rooster: { relPath: 'cats/kids_animals.jpg', caption: 'صياح الديك' },
  wolf: { relPath: 'cats/kids_animals.jpg', caption: 'عواء الذئب' },
  bird: { relPath: 'cats/kids_garden.jpg', caption: 'تغريد العصفور' },
  frog: { relPath: 'cats/kids_garden.jpg', caption: 'نقيق الضفدع' },
  duck: { relPath: 'cats/kids_animals.jpg', caption: 'صوت البطة' },
  owl: { relPath: 'cats/kids_garden.jpg', caption: 'صوت البومة' },
  police: { relPath: 'clues/traffic_light.jpg', caption: 'صافرة الشرطة' },
  ambulance: { relPath: 'clues/traffic_light.jpg', caption: 'سيارة الإسعاف' },
  train: { relPath: 'cats/kids_vehicles.jpg', caption: 'صفارة القطار' },
  car_horn: { relPath: 'clues/ferrari_car.jpg', caption: 'زمور السيارة' },
  ship_horn: { relPath: 'cats/kids_vehicles.jpg', caption: 'بوق السفينة' },
  airplane: { relPath: 'cats/kids_vehicles.jpg', caption: 'إقلاع الطائرة' },
  piano: { relPath: 'clues/piano_keys.jpg', caption: 'عزف البيانو' },
  oud: { relPath: 'cats/music.jpg', caption: 'عزف العود الشرقي' },
  darbuka: { relPath: 'cats/music.jpg', caption: 'إيقاع الطبلة' },
  violin: { relPath: 'cats/music.jpg', caption: 'عزف الكمان' },
  whistle: { relPath: 'clues/soccer_ball.jpg', caption: 'صافرة الحكم' },
  bell: { relPath: 'clues/fanous.jpg', caption: 'رنين الجرس' },
  alarm: { relPath: 'clues/rubiks_cube.jpg', caption: 'صوت المنبّه' },
  phone: { relPath: 'clues/google_g.jpg', caption: 'رنين الهاتف' },
  thunder: { relPath: 'cats/kids_garden.jpg', caption: 'صوت الرعد' },
  rain: { relPath: 'cats/kids_garden.jpg', caption: 'تساقط المطر' },
  heartbeat: { relPath: 'cats/sports.jpg', caption: 'نبض القلب' },
  camera: { relPath: 'clues/cinema.jpg', caption: 'غالق الكاميرا' },
  coin: { relPath: 'clues/controller.jpg', caption: 'عملة ألعاب الفيديو' },
  laser: { relPath: 'clues/rocket.jpg', caption: 'شعاع ليزر فضائي' },
  applause: { relPath: 'celebration-bg.jpg', caption: 'تصفيق الجمهور' },
  knock: { relPath: 'hero-courtyard.jpg', caption: 'طرق الباب' },
};

function safeCatArtKey(artKey?: string): string {
  if (!artKey) return 'bilad_sham';
  const mapped = ALIAS_CAT_KEY[artKey] || artKey;
  return VALID_CAT_KEYS.has(mapped) ? mapped : 'custom';
}

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

const LETTER = /[\p{L}\p{M}\p{N}]/u;

/**
 * Whole-word keyword search. A keyword inside a longer word is NOT a match:
 * "عود" must not fire on "السعودية", nor "مصر" on "المصري", nor "car" on "Oscar".
 * Only attached Arabic conjunctions/prepositions (و، ف، ب، ل، ك) are allowed in front.
 */
function hasWord(text: string, keyword: string): boolean {
  if (!LETTER.test(keyword[0])) return text.includes(keyword);
  for (let at = text.indexOf(keyword); at !== -1; at = text.indexOf(keyword, at + 1)) {
    const end = at + keyword.length;
    if (end < text.length && LETTER.test(text[end])) continue;
    let start = at;
    while (start > 0 && LETTER.test(text[start - 1])) start--;
    if (/^[وفبلك]{0,2}$/.test(text.slice(start, at))) return true;
  }
  return false;
}

function ruleMatchesText(rule: PhotoRule, textLower: string): boolean {
  return rule.keywords.some((kw) => hasWord(textLower, kw.toLowerCase()));
}

/**
 * Resolves a realistic, NON-SPOILING photograph for the Question screen.
 * - Never matches a photo whose keywords appear in the answer (prevents giving away the answer!).
 * - Exception: for Flag identification questions where the visual clue IS the flag itself, shows the waving flag photo.
 * - For "خمّن الصوت", always keeps the studio microphone photo so the sound isn't spoiled.
 */
export function resolveQuestionPhoto(
  question: QuestionItem,
  category?: CategoryDefinition | null
): ResolvedMedia {
  const rawKey = category?.artKey || '';
  const artKey = safeCatArtKey(rawKey);
  const catFallback: ResolvedMedia = {
    relPath: NEW_FANDOM_Q_PHOTO[rawKey] || `cats/${artKey}.jpg`,
    caption: category?.name || 'سؤال الديوان',
    isSpecific: false,
  };

  // Never spoil audio guessing games on the question screen!
  if (question.soundKey || category?.id === 'khammen-sot') {
    return {
      relPath: 'cats/khammen_sot.jpg',
      caption: 'استمع جيداً وخمّن الصوت',
      isSpecific: false,
    };
  }

  const qLower = normalize(`${question.question} ${question.visualBadge || ''} ${question.quoteText || ''}`);
  const aLower = normalize(question.answer);

  // Special case: Flag identification questions — showing the waving flag photo IS the visual question clue!
  if (category?.id === 'flags' || category?.id === 'kids-flags') {
    const flagRules = PHOTO_RULES.filter((r) => r.relPath.endsWith('_flag.jpg'));
    const flagMatch = flagRules.find((r) => ruleMatchesText(r, qLower));
    if (flagMatch) {
      return {
        relPath: flagMatch.relPath,
        caption: 'تعرّف على هذا العلم',
        isSpecific: true,
      };
    }
    return catFallback;
  }

  // For dedicated fandoms, keep Question photos strictly faithful to their fandom theme (never unrelated objects!)
  const FANDOM_STRICT_IDS = new Set([
    'harry-potter',
    'lotr',
    'marvel',
    'ninjago',
    'kpop-demon-hunters',
    'thats-so-raven',
    'zack-and-cody',
  ]);
  if (category?.id && FANDOM_STRICT_IDS.has(category.id)) {
    return catFallback;
  }

  // Look for a specific subject explicitly named in the question that does NOT spoil the answer
  for (const rule of PHOTO_RULES) {
    if (ruleMatchesText(rule, qLower) && !ruleMatchesText(rule, aLower)) {
      return {
        relPath: rule.relPath,
        caption: rule.caption,
        isSpecific: true,
      };
    }
  }

  return catFallback;
}

/**
 * Resolves a realistic photograph for the Answer reveal screen.
 * Prioritizes exact visual match to the Answer / SoundKey / Explanation,
 * falling back to a fresh complementary photo distinct from the question image.
 */
export function resolveAnswerPhoto(
  question: QuestionItem,
  category?: CategoryDefinition | null,
  questionPhotoRelPath?: string
): ResolvedMedia {
  const rawKey = category?.artKey || '';
  const artKey = safeCatArtKey(rawKey);

  // 1. Direct soundKey photo match for "خمّن الصوت"
  if (question.soundKey && SOUND_KEY_ANSWER_PHOTO[question.soundKey]) {
    const hit = SOUND_KEY_ANSWER_PHOTO[question.soundKey];
    return { relPath: hit.relPath, caption: hit.caption, isSpecific: true };
  }

  const aLower = normalize(question.answer);

  // 2. Specific match against the Answer (preferring a photo different from the Question photo)
  const answerMatches = PHOTO_RULES.filter((rule) => ruleMatchesText(rule, aLower));
  const distinctAnswerMatch = answerMatches.find((r) => r.relPath !== questionPhotoRelPath);
  if (distinctAnswerMatch) {
    return {
      relPath: distinctAnswerMatch.relPath,
      caption: distinctAnswerMatch.caption,
      isSpecific: true,
    };
  }
  if (answerMatches[0]) {
    return {
      relPath: answerMatches[0].relPath,
      caption: answerMatches[0].caption,
      isSpecific: true,
    };
  }

  // 3. Complementary category fallback photo (different from question photo whenever possible)
  const comp = CATEGORY_ANSWER_FALLBACK[rawKey] || CATEGORY_ANSWER_FALLBACK[artKey];
  if (comp && comp.relPath !== questionPhotoRelPath) {
    return {
      relPath: comp.relPath,
      caption: comp.caption,
      isSpecific: false,
    };
  }

  return {
    relPath: NEW_FANDOM_Q_PHOTO[rawKey] || `cats/${artKey}.jpg`,
    caption: category?.name || 'الإجابة الصحيحة',
    isSpecific: false,
  };
}
