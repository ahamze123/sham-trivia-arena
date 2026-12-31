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
  // New Fandoms (Harry Potter, Ninjago, K-Pop Demon Hunters, That's So Raven, Zack & Cody)
  { relPath: 'clues/castle.jpg', caption: 'قلعة هوغوورتس وعالم السحر', keywords: ['هوغوورتس', 'هاري بوتر', 'دمبلدور', 'غريفندور', 'سليذرين', 'فولدمورت', 'هوركروكس', 'دير السبينجيتسو', 'hogwarts', 'harry potter', 'voldemort', 'dumbledore', 'gryffindor', 'horcrux'] },
  { relPath: 'clues/fanous.jpg', caption: 'سحر وتعويذات مضيئة', keywords: ['لوموس', 'باترونوم', 'عصا', 'تعويذة', 'مقدسات الموت', 'أوليفاندر', 'رؤية', 'المستقبل', 'lumos', 'patronus', 'wand', 'visions'] },
  { relPath: 'clues/piano_keys.jpg', caption: 'موسيقى وحفلات K-Pop', keywords: ['هانتريكس', 'ساجا بويز', 'هونمون', 'رومي', 'جينو', 'توايس', 'huntr/x', 'saja', 'honmoon', 'golden', 'takedown', 'soda pop', 'kpop', 'twice'] },
  { relPath: 'clues/thor_hammer.jpg', caption: 'الأسلحة الذهبية والسبينجيتسو', keywords: ['نينجاغو', 'سبينجيتسو', 'لويد', 'غارمادون', 'المعلم وو', 'الأسلحة الذهبية', 'مورو', 'بايثور', 'ninjago', 'spinjitzu', 'lloyd', 'garmadon'] },
  { relPath: 'clues/dallah.jpg', caption: 'فندق تيبتون والمطعم', keywords: ['تيبتون', 'موسبي', 'زاك', 'كودي', 'إستيبان', 'تشيل غريل', 'باكستر', 'رايفن', 'tipton', 'moseby', 'zack', 'cody', 'chill grill', 'raven'] },

  // Landmarks & Bilad al-Sham
  { relPath: 'clues/petra.jpg', caption: 'البتراء — الأردن', keywords: ['البتراء', 'الخزنة', 'المدينة الوردية', 'petra'] },
  { relPath: 'clues/dome_rock.jpg', caption: 'قبة الصخرة — القدس', keywords: ['قبة الصخرة', 'المسجد الأقصى', 'الأقصى', 'القدس', 'jerusalem', 'aqsa'] },
  { relPath: 'clues/pyramids.jpg', caption: 'أهرامات الجيزة', keywords: ['الأهرام', 'أهرامات', 'الهرم', 'الجيزة', 'أبو الهول', 'مصر', 'القاهرة', 'pyramid', 'egypt'] },
  { relPath: 'clues/eiffel_tower.jpg', caption: 'برج إيفل — باريس', keywords: ['برج إيفل', 'إيفل', 'باريس', 'فرنسا', 'eiffel', 'paris', 'france'] },
  { relPath: 'clues/istanbul.jpg', caption: 'إسطنبول', keywords: ['إسطنبول', 'اسطنبول', 'البوسفور', 'تركيا', 'التركي', 'التركية', 'istanbul', 'turkey'] },
  { relPath: 'clues/castle.jpg', caption: 'قلعة تاريخية', keywords: ['قلعة', 'حصن', 'قصر', 'حلب', 'بعلبك', 'عجلون', 'الكرك', 'castle'] },
  { relPath: 'hero-courtyard.jpg', caption: 'البيت الدمشقي القديم', keywords: ['دمشق', 'الشام', 'الجامع الأموي', 'الأموي', 'باب الحارة', 'الياسمين', 'damascus'] },

  // Country Flags (high-res realistic waving flags)
  { relPath: 'clues/syria_flag.jpg', caption: 'علم سوريا', keywords: ['سوريا', 'السورية', 'السوري', 'syria', '🇸🇾'] },
  { relPath: 'clues/lebanon_flag.jpg', caption: 'علم لبنان', keywords: ['لبنان', 'اللبناني', 'اللبنانية', 'بيروت', 'الأرز', 'lebanon', '🇱🇧'] },
  { relPath: 'clues/jordan_flag.jpg', caption: 'علم الأردن', keywords: ['الأردن', 'الاردن', 'الأردني', 'عمّان', 'عمان', 'jordan', '🇯🇴'] },
  { relPath: 'clues/palestine_flag.jpg', caption: 'علم فلسطين', keywords: ['فلسطين', 'الفلسطيني', 'الفلسطينية', 'نابلس', 'يافا', 'حيفا', 'غزة', 'palestine', '🇵🇸'] },
  { relPath: 'clues/japan_flag.jpg', caption: 'علم اليابان', keywords: ['اليابان', 'الياباني', 'طوكيو', 'شينكانسن', 'japan', 'tokyo', '🇯🇵'] },
  { relPath: 'clues/brazil_flag.jpg', caption: 'علم البرازيل', keywords: ['البرازيل', 'البرازيلي', 'بيليه', 'نيمار', 'رونالدو الظاهرة', 'brazil', '🇧🇷'] },

  // Marvel, LOTR & Cartoons
  { relPath: 'clues/spiderman_mask.jpg', caption: 'سبايدرمان (Spider-Man)', keywords: ['سبايدرمان', 'الرجل العنكبوت', 'بيتر باركر', 'spider-man', 'spiderman'] },
  { relPath: 'clues/ironman_mask.jpg', caption: 'آيرون مان (Iron Man)', keywords: ['آيرون مان', 'الرجل الحديدي', 'توني ستارك', 'iron man', 'tony stark'] },
  { relPath: 'clues/captain_shield.jpg', caption: 'درع كابتن أمريكا', keywords: ['كابتن أمريكا', 'ستيف روجرز', 'الفيبرانيوم', 'captain america', 'vibranium'] },
  { relPath: 'clues/thor_hammer.jpg', caption: 'مطرقة ثور (ميولنير)', keywords: ['ثور', 'ميولنير', 'أسغارد', 'thor', 'mjolnir', 'asgard'] },
  { relPath: 'clues/the_one_ring.jpg', caption: 'الخاتم الأوحد — Lord of the Rings', keywords: ['الخاتم', 'فرودو', 'غاندالف', 'أراغورن', 'موردور', 'سيد الخواتم', 'سميغول', 'غولوم', 'ring', 'frodo', 'gandalf', 'mordor', 'sauron', 'aragorn', 'legolas', 'shire'] },
  { relPath: 'clues/spongebob.jpg', caption: 'سبونج بوب', keywords: ['سبونج بوب', 'بسيط', 'شفيق', 'مقرمش', 'spongebob'] },
  { relPath: 'clues/minion.jpg', caption: 'مينيون (Minion)', keywords: ['مينيون', 'مينيونز', 'minion'] },
  { relPath: 'clues/pikachu.jpg', caption: 'بيكاتشو (Pikachu)', keywords: ['بيكاتشو', 'pikachu'] },
  { relPath: 'clues/pokeball.jpg', caption: 'كرة بوكيمون', keywords: ['بوكيمون', 'pokemon', 'pokeball'] },
  { relPath: 'clues/creeper.jpg', caption: 'ماينكرافت (Minecraft)', keywords: ['ماينكرافت', 'كريبر', 'النيذرايت', 'minecraft', 'creeper', 'netherite'] },
  { relPath: 'clues/controller.jpg', caption: 'ألعاب الفيديو', keywords: ['بلايستيشن', 'إكس بوكس', 'نينتندو', 'فيفا', 'فورتنايت', 'روبلوكس', 'ماريو', 'سونيك', 'playstation', 'nintendo', 'xbox', 'fortnite', 'mario', 'sonic', 'roblox'] },

  // Food & Sweets & Drinks
  { relPath: 'clues/kunafa.jpg', caption: 'كنافة نابلسية وشامية', keywords: ['كنافة', 'الكنافة', 'نابلسية', 'حلويات', 'قطايف', 'بقلاوة', 'معمول', 'kunafa'] },
  { relPath: 'clues/pizza.jpg', caption: 'بيتزا إيطالية', keywords: ['بيتزا', 'البيتزا', 'إيطالي', 'باستا', 'معكرونة', 'pizza'] },
  { relPath: 'clues/donut.jpg', caption: 'دونات وحلويات', keywords: ['دونات', 'كيك', 'شوكولاتة', 'بوظة', 'آيس كريم', 'donut', 'chocolate', 'cake'] },
  { relPath: 'clues/apple_fruit.jpg', caption: 'تفاحة', keywords: ['تفاح', 'تفاحة', 'apple', '🍎'] },
  { relPath: 'clues/watermelon.jpg', caption: 'بطيخ', keywords: ['بطيخ', 'البطيخ', 'جبس', 'watermelon', '🍉'] },
  { relPath: 'clues/pineapple.jpg', caption: 'أناناس', keywords: ['أناناس', 'الأناناس', 'pineapple', '🍍'] },
  { relPath: 'clues/dallah.jpg', caption: 'قهوة عربية وضيافة', keywords: ['قهوة', 'القهوة', 'دلة', 'فنجان', 'هيل', 'شاي', 'متة', 'coffee', 'tea'] },
  { relPath: 'clues/grocery_cart.jpg', caption: 'سوبر ماركت ومشتريات', keywords: ['سوبر ماركت', 'المراعي', 'نادك', 'بندة', 'كارفور', 'الدانوب', 'التميمي', 'البيك', 'شيبس', 'بسكويت', 'عصير', 'حليب', 'لبن', 'جبنة', 'زيتون', 'مكدوس', 'زعتر', 'supermarket'] },

  // Animals & Nature & Space
  { relPath: 'clues/panda.jpg', caption: 'دب الباندا', keywords: ['باندا', 'الباندا', 'خيزران', 'panda', '🐼'] },
  { relPath: 'clues/giraffe.jpg', caption: 'الزرافة', keywords: ['زرافة', 'الزرافة', 'giraffe', '🦒'] },
  { relPath: 'clues/zebra.jpg', caption: 'الحمار الوحشي', keywords: ['الحمار الوحشي', 'حمار وحشي', 'zebra', '🦓'] },
  { relPath: 'clues/ladybug.jpg', caption: 'دعسوقة', keywords: ['دعسوقة', 'الدعسوقة', 'حشرة', 'فراشة', 'نحلة', 'ladybug', '🐞'] },
  { relPath: 'clues/sunflower.jpg', caption: 'زهرة عبّاد الشمس', keywords: ['عباد الشمس', 'عبّاد الشمس', 'دوار الشمس', 'زهرة', 'وردة', 'نبات', 'شجرة', 'sunflower', '🌻'] },
  { relPath: 'clues/planets.jpg', caption: 'الفضاء والكواكب', keywords: ['كوكب', 'الكواكب', 'المريخ', 'المشتري', 'زحل', 'الشمس', 'القمر', 'مجرة', 'الفضاء', 'planet', 'mars', 'saturn', 'moon', 'space'] },
  { relPath: 'clues/rocket.jpg', caption: 'صاروخ فضائي', keywords: ['صاروخ', 'الصاروخ', 'رواد الفضاء', 'ناسا', 'rocket', 'nasa', '🚀'] },

  // Sports
  { relPath: 'clues/soccer_ball.jpg', caption: 'كرة القدم', keywords: ['كرة القدم', 'ميسي', 'رونالدو', 'مبابي', 'هالاند', 'صلاح', 'ريال مدريد', 'برشلونة', 'دوري أبطال', 'هدف', 'مرمى', 'football', 'soccer', 'messi', 'ronaldo', '⚽'] },
  { relPath: 'clues/basketball.jpg', caption: 'كرة السلة', keywords: ['كرة السلة', 'السلة', 'جوردان', 'ليبرون', 'nba', 'basketball', '🏀'] },
  { relPath: 'clues/olympic_rings.jpg', caption: 'الألعاب الأولمبية', keywords: ['أولمبي', 'أولمبياد', 'الأولمبية', 'ميدالية', 'سباحة', 'تنس', 'ملاكمة', 'olympic'] },
  { relPath: 'clues/trophy.jpg', caption: 'كأس البطولة', keywords: ['كأس العالم', 'المونديال', 'بطل العالم', 'الكأس الذهبية', 'بطولة', 'نهائي', 'world cup', 'trophy', '🏆'] },

  // Cars & Brands
  { relPath: 'clues/ferrari_car.jpg', caption: 'سيارة رياضية — فيراري', keywords: ['فيراري', 'لامبورغيني', 'بورش', 'بوغاتي', 'تويوتا', 'مرسيدس', 'سيارة', 'فورمولا', 'ferrari', 'porsche', 'mercedes', 'toyota', 'car'] },
  { relPath: 'clues/bmw_logo.jpg', caption: 'شعار BMW', keywords: ['بي إم دبليو', 'بي ام دبليو', 'bmw'] },
  { relPath: 'clues/audi_rings.jpg', caption: 'شعار Audi', keywords: ['أودي', 'اودي', 'audi'] },
  { relPath: 'clues/google_g.jpg', caption: 'جوجل (Google)', keywords: ['جوجل', 'غوغل', 'أندرويد', 'كروم', 'google'] },
  { relPath: 'clues/youtube_logo.jpg', caption: 'يوتيوب (YouTube)', keywords: ['يوتيوب', 'youtube'] },
  { relPath: 'clues/ikea_logo.jpg', caption: 'إيكيا (IKEA)', keywords: ['إيكيا', 'ايكيا', 'ikea'] },
  { relPath: 'clues/mastercard.jpg', caption: 'ماستركارد (Mastercard)', keywords: ['ماستركارد', 'فيزا', 'بنك', 'بطاقة', 'mastercard'] },

  // Music, Cinema, Puzzles, Islamic & Traffic
  { relPath: 'clues/piano_keys.jpg', caption: 'موسيقى وألحان', keywords: ['بيانو', 'عود', 'كمان', 'غيتار', 'أغنية', 'موسيقى', 'فيروز', 'أم كلثوم', 'عبد الحليم', 'صباح فخري', 'أصالة', 'جورج وسوف', 'piano', 'music', 'guitar', '🎵'] },
  { relPath: 'clues/cinema.jpg', caption: 'عالم السينما والأفلام', keywords: ['فيلم', 'سينما', 'أوسكار', 'مسلسل', 'مخرج', 'ممثل', 'هوليوود', 'ديزني', 'cinema', 'movie', 'oscar', 'film', '🎬'] },
  { relPath: 'clues/chess_puzzle.jpg', caption: 'شطرنج وذكاء', keywords: ['شطرنج', 'الشطرنج', 'لغز', 'ذكاء', 'تفكير', 'منطق', 'chess', 'puzzle', 'riddle'] },
  { relPath: 'clues/rubiks_cube.jpg', caption: 'مكعب روبيك وألوان', keywords: ['روبيك', 'مكعب', 'لون', 'ألوان', 'قوس قزح', 'rubik', 'color'] },
  { relPath: 'clues/traffic_light.jpg', caption: 'إشارة المرور', keywords: ['إشارة المرور', 'إشارات المرور', 'traffic light'] },
  { relPath: 'clues/fanous.jpg', caption: 'فانوس رمضاني شامي', keywords: ['رمضان', 'فانوس', 'مسحراتي', 'إفطار', 'سحور', 'تراويح', 'عيد', 'هلال', 'ramadan'] },
  { relPath: 'clues/quran_book.jpg', caption: 'المصحف الشريف', keywords: ['قرآن', 'القرآن', 'سورة', 'آية', 'النبي', 'الرسول', 'موسى', 'يوسف', 'إبراهيم', 'سليمان', 'نوح', 'يونس', 'الكعبة', 'مكة', 'المدينة', 'الصحابة', 'quran'] },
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
  harry_potter: { relPath: 'clues/the_one_ring.jpg', caption: 'عالم هاري بوتر السحري' },
  kpop_dh: { relPath: 'celebration-bg.jpg', caption: 'حفل K-Pop Demon Hunters' },
  ninjago: { relPath: 'clues/castle.jpg', caption: 'أساتذة السبينجيتسو — نينجاغو' },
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

function ruleMatchesText(rule: PhotoRule, textLower: string): boolean {
  return rule.keywords.some((kw) => textLower.includes(kw.toLowerCase()));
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
    const flagMatch = flagRules.find((r) => ruleMatchesText(r, `${qLower} ${aLower}`));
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

  const aLower = normalize(`${question.answer} ${question.explanation || ''}`);

  // 2. Specific match against Answer & Explanation (preferring a photo different from the Question photo)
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
