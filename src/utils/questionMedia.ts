import type { CategoryDefinition, QuestionItem } from '../types/game';
import {
  extractIsoFromFlagEmoji,
  findCountryFlagInText,
  flagUrlForIso,
  matchKeywordSafe,
} from '../data/countryFlags';
import { WIKI_ENTITY_PHOTOS, type EntityPhotoEntry } from '../data/entityPhotos';
import { ENTERTAINMENT_PHOTOS } from '../data/entertainmentPhotos';

export interface ResolvedMedia {
  /** Direct external URL (Wikimedia / FlagCDN) when matched */
  url?: string;
  /** Local image path under public/images/ (primary when url is absent, or automatic offline fallback!) */
  relPath: string;
  /** Human-readable Arabic caption */
  caption: string;
  /** True when matched to a specific entity/character/poster/flag rather than neutral category backdrop */
  isSpecific: boolean;
}

interface LocalPhotoRule {
  relPath: string;
  caption: string;
  tags: string[];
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
  'anime', 'arabic_lang', 'bilad_sham', 'brain_en', 'brands', 'cars', 'custom',
  'english_lang', 'flags', 'food', 'football', 'games', 'ibhas', 'islamic',
  'jamad', 'kalimat_ar', 'kalimat_en', 'khammen_sot', 'kids_animals',
  'kids_cartoons', 'kids_colors', 'kids_emoji', 'kids_food', 'kids_football',
  'kids_gaming', 'kids_garden', 'kids_heroes', 'kids_islamic', 'kids_reverse',
  'kids_sham', 'kids_spacetoon', 'kids_vehicles', 'landmarks', 'lawen',
  'legends', 'lotr', 'marvel', 'movies', 'music', 'nahou', 'quran', 'ramadan',
  'riddles', 'sham_drama', 'sham_slang', 'sports', 'supermarket', 'turkish',
  'waddeh', 'worldcup', 'zoom',
]);

const NEW_FANDOM_LOCAL_FALLBACK: Record<string, string> = {
  harry_potter: 'real/alnwick.jpg',
  kpop_dh: 'fandoms/kpop_huntrx_stage.jpg',
  ninjago: 'fandoms/ninjago_monastery.jpg',
  lego_dreamzzz: 'fandoms/dreamzzz_team.jpg',
  raven: 'fandoms/raven_fashion_studio.jpg',
  zack_cody: 'fandoms/zack_tipton_lobby.jpg',
  kids_superkitties: 'fandoms/superkitties_team.jpg',
  kids_dinosaurs: 'cats/kids_animals.jpg',
  kids_space: 'clues/planets.jpg',
  kids_weird_animals: 'cats/kids_animals.jpg',
  kids_funny_riddles: 'clues/rubiks_cube.jpg',
  funny_facts: 'clues/rubiks_cube.jpg',
  funny_situations: 'hero-courtyard.jpg',
  funny_traps: 'clues/chess_puzzle.jpg',
};

/**
 * Bespoke Local Realistic Scenes & Iconic Props (strictly 1-to-1 matched — NEVER grouped with unrelated objects/siblings!)
 */
const BESPOKE_LOCAL_RULES: LocalPhotoRule[] = [
  // Iconic Landmarks & Local High-Res Clues
  { relPath: 'clues/eiffel_tower.jpg', caption: 'برج إيفل — باريس', tags: ['place'], keywords: ['برج إيفل', 'إيفل', 'eiffel', 'باريس', 'paris'] },

  // Marvel specific locations & iconic props (strict 1-to-1!)
  { relPath: 'fandoms/marvel_wakanda.jpg', caption: 'مملكة واكاندا (Wakanda)', tags: ['marvel'], keywords: ['واكاندا', 'wakanda', 'الفيبرانيوم', 'العشبة القلبية', 'vibranium'] },
  { relPath: 'fandoms/marvel_asgard.jpg', caption: 'مملكة أسغارد وجسر البايفروست', tags: ['marvel'], keywords: ['أسغارد', 'asgard', 'البايفروست', 'bifrost', 'نيدافيلير', 'الأورو'] },
  { relPath: 'fandoms/marvel_infinity_stones.jpg', caption: 'الأحجار الأبدية (Infinity Stones)', tags: ['marvel'], keywords: ['الأحجار الأبدية', 'الفضاء (أزرق)', 'حجر الروح', 'حجر الزمن', 'حجر الواقع', 'حجر العقل', 'الأيثر', 'التيسراكت', 'فورمير', 'infinity stones', '6 أحجار'] },
  { relPath: 'fandoms/marvel_sanctum.jpg', caption: 'المعبد السحري — كامار-تاج', tags: ['marvel'], keywords: ['كامار-تاج', 'أغاموتو', 'دورمامو', 'الداركهولد', 'kamar-taj', 'darkhold'] },
  { relPath: 'fandoms/marvel_stark_tower.jpg', caption: 'برج ستارك — تكنولوجيا آيرون مان', tags: ['marvel'], keywords: ['برج ستارك', 'جارفيس', 'فرايدي', 'إيديث', 'فيرونيكا', 'jarvis', 'friday', 'edith'] },
  { relPath: 'fandoms/marvel_quantum.jpg', caption: 'عالم الكم (Quantum Realm)', tags: ['marvel'], keywords: ['عالم الكم', 'جزيئات بيم', 'quantum realm', 'tva', 'هيئة تباين الزمن'] },
  { relPath: 'fandoms/marvel_shawarma.jpg', caption: 'الشاورما — المنتقمون (2012)', tags: ['marvel'], keywords: ['الشاورما', 'shawarma'] },
  { relPath: 'clues/captain_shield.jpg', caption: 'درع كابتن أمريكا', tags: ['marvel'], keywords: ['درع كابتن أمريكا', 'درعاً دائرياً'] },
  { relPath: 'clues/thor_hammer.jpg', caption: 'مطرقة ثور (ميولنير)', tags: ['marvel'], keywords: ['ميولنير', 'مطرقة ثور', 'mjolnir'] },

  // Harry Potter — STRICT 1-TO-1 OBJECTS & LOCATIONS (Golden Snitch != Patronus, Potions != Wands!)
  { relPath: 'fandoms/hp_golden_snitch.jpg', caption: 'السنيتش الذهبية (Golden Snitch)', tags: ['hp'], keywords: ['السنيتش الذهبية', 'السنيتش', 'golden snitch', 'snitch'] },
  { relPath: 'fandoms/hp_quidditch.jpg', caption: 'لعبة الكويدتش السحرية (Quidditch)', tags: ['hp'], keywords: ['الكويدتش', 'quidditch', 'المكانس الطائرة'] },
  { relPath: 'fandoms/hp_fawkes_phoenix.jpg', caption: 'فوكس — طائر العنقاء (Fawkes)', tags: ['hp'], keywords: ['فوكس', 'طائر العنقاء', 'fawkes', 'phoenix'] },
  { relPath: 'fandoms/hp_patronus_stag.jpg', caption: 'تعويذة الباترونوس (Expecto Patronum)', tags: ['hp'], keywords: ['إكسبكتو باترونوم', 'باترونوم', 'باترونوس', 'patronus', 'أيل / غزال'] },
  { relPath: 'fandoms/hp_sorting_hat.jpg', caption: 'قبعة التنسيق (Sorting Hat)', tags: ['hp'], keywords: ['قبعة التنسيق', 'sorting hat'] },
  { relPath: 'fandoms/hp_sorting_houses.jpg', caption: 'منازل هوغوورتس الأربعة', tags: ['hp'], keywords: ['غريفندور', 'سليذرين', 'رافنكلو', 'هافلباف', 'المنازل الأربعة', 'gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'] },
  { relPath: 'real/platform934.jpg', caption: 'الرصيف 9¾ — محطة كينغز كروس', tags: ['hp'], keywords: ['الرصيف 9', 'الرصيف', '9¾', 'platform 9'] },
  { relPath: 'real/kings_cross.jpg', caption: 'محطة كينغز كروس — لندن', tags: ['hp'], keywords: ['كينغز كروس', 'kings cross'] },
  { relPath: 'fandoms/hp_hogwarts_express.jpg', caption: 'قطار هوغوورتس السريع', tags: ['hp'], keywords: ['قطار هوغوورتس', 'hogwarts express'] },
  { relPath: 'fandoms/hp_great_hall.jpg', caption: 'قلعة هوغوورتس والقاعة الكبرى', tags: ['hp'], keywords: ['هوغوورتس', 'hogwarts', 'غرفة المتطلبات', 'جيش دمبلدور'] },
  { relPath: 'fandoms/hp_diagon_alley.jpg', caption: 'حارة دياغون وبنك غرينغوتس', tags: ['hp'], keywords: ['حارة دياغون', 'غرينغوتس', 'diagon alley', 'gringotts'] },
  { relPath: 'fandoms/hp_wands_shop.jpg', caption: 'العصي والتعويذات السحرية', tags: ['hp'], keywords: ['عصا الإلدر', 'عصا', 'وينغارديوم', 'لوموس', 'إكسبليارموس', 'أفادا', 'كروشيو', 'إمبيريو', 'سيكتومسيمبرا', 'أوبليفييت', 'elder wand'] },
  { relPath: 'real/old_map.jpg', caption: 'خريطة النهّابين (Marauder\'s Map)', tags: ['hp'], keywords: ['خريطة النهّابين', 'النهّابين', 'المشاغبة', 'marauder'] },
  { relPath: 'real/hourglass.jpg', caption: 'محوّل الزمن (Time-Turner)', tags: ['hp'], keywords: ['محوّل الزمن', 'time-turner', 'الأداة الزمنية'] },
  { relPath: 'real/cauldron.jpg', caption: 'الجرعات والوصفات السحرية (Potions)', tags: ['hp'], keywords: ['فيليكس فيليسيس', 'فيليكس', 'جرعة التحوّل', 'جرعة', 'الوصفات السحرية', 'potions', 'polyjuice'] },
  { relPath: 'real/mirror.jpg', caption: 'مرآة إيريسيد (Mirror of Erised)', tags: ['hp'], keywords: ['مرآة إيريسيد', 'mirror of erised'] },
  { relPath: 'real/snowy_owl.jpg', caption: 'هيدويغ — البومة البيضاء (Hedwig)', tags: ['hp'], keywords: ['هيدويغ', 'hedwig', 'البومة البيضاء'] },
  { relPath: 'real/tarantula.jpg', caption: 'أراغوغ — العنكبوت العملاق (Aragog)', tags: ['hp'], keywords: ['أراغوغ', 'aragog'] },
  { relPath: 'real/mandrake.jpg', caption: 'نبتة الماندريك الصارخة (Mandrake)', tags: ['hp'], keywords: ['الماندريك', 'mandrake'] },
  { relPath: 'clues/chess_puzzle.jpg', caption: 'الشطرنج السحري — هوغوورتس', tags: ['hp'], keywords: ['الشطرنج السحري', 'مباراة الشطرنج'] },

  // Lord of the Rings — STRICT 1-TO-1 LOCATIONS & ITEMS
  { relPath: 'fandoms/lotr_shire.jpg', caption: 'المقاطعة (The Shire — هوبتون)', tags: ['lotr'], keywords: ['المقاطعة', 'the shire', 'هوبتون'] },
  { relPath: 'fandoms/lotr_rivendell.jpg', caption: 'ريفنديل (Rivendell)', tags: ['lotr'], keywords: ['ريفنديل', 'rivendell', 'لوثلورين'] },
  { relPath: 'fandoms/lotr_moria.jpg', caption: 'مناجم موريا (Mines of Moria)', tags: ['lotr'], keywords: ['موريا', 'ميلون', 'moria', 'mellon', 'الميثريل'] },
  { relPath: 'fandoms/lotr_helms_deep.jpg', caption: 'قلعة هلمز ديب (Helm\'s Deep)', tags: ['lotr'], keywords: ['هلمز ديب', 'helm\'s deep', 'إيدوراس', 'أوروك-هاي'] },
  { relPath: 'fandoms/lotr_minas_tirith.jpg', caption: 'ميناس تيريث — المدينة البيضاء', tags: ['lotr'], keywords: ['ميناس تيريث', 'minas tirith', 'منارات غوندور', 'بيلينور', 'أوسغيلياث'] },
  { relPath: 'fandoms/lotr_mount_doom.jpg', caption: 'جبل الهلاك وموردور (Mount Doom)', tags: ['lotr'], keywords: ['موردور', 'جبل الهلاك', 'mount doom', 'mordor', 'ميناس مورغول'] },
  { relPath: 'clues/the_one_ring.jpg', caption: 'الخاتم الأوحد (The One Ring)', tags: ['lotr'], keywords: ['الخاتم الأوحد', 'خاتم القوة', 'the one ring'] },
  { relPath: 'real/horses.jpg', caption: 'شادوفاكس — سيد الخيول (Shadowfax)', tags: ['lotr'], keywords: ['شادوفاكس', 'shadowfax'] },
  { relPath: 'real/bread.jpg', caption: 'خبز الليمباس الإلفي (Lembas)', tags: ['lotr'], keywords: ['الليمباس', 'lembas'] },
  { relPath: 'real/tarantula.jpg', caption: 'شيلوب — العنكبوت العملاقة (Shelob)', tags: ['lotr'], keywords: ['شيلوب', 'shelob'] },

  // Ninjago — 12 RICH DEDICATED CHARACTER, ELEMENT & LOCATION VISUALS! (Strictly 1-to-1 — zero unrelated villains/parents bundled!)
  { relPath: 'fandoms/ninjago_kai_fire.jpg', caption: 'كاي — نينجا النار الأحمر (Kai)', tags: ['ninjago'], keywords: ['عنصر النار', 'كاي', 'سيف النار', 'kai'] },
  { relPath: 'fandoms/ninjago_jay_lightning.jpg', caption: 'جاي — نينجا البرق الأزرق (Jay)', tags: ['ninjago'], keywords: ['عنصر البرق', 'جاي', 'نونشاكو البرق', 'jay'] },
  { relPath: 'fandoms/ninjago_cole_earth.jpg', caption: 'كول — نينجا الأرض الأسود (Cole)', tags: ['ninjago'], keywords: ['عنصر الأرض', 'كول', 'منجل الزلازل', 'cole', 'master of the mountain'] },
  { relPath: 'fandoms/ninjago_zane_ice.jpg', caption: 'زين — نينجا الجليد والتيتانيوم (Zane)', tags: ['ninjago'], keywords: ['عنصر الجليد', 'زين', 'تيتانيوم', 'نيندرويد', 'روبوت آلي', 'إمبراطور الجليد', 'zane'] },
  { relPath: 'fandoms/ninjago_nya_water.jpg', caption: 'نيا — نينجا الماء وساموراي إكس (Nya)', tags: ['ninjago'], keywords: ['عنصر الماء', 'نيا', 'ساموراي إكس', 'seabound', 'nya'] },
  { relPath: 'fandoms/ninjago_master_wu.jpg', caption: 'المعلم وو (Master Wu)', tags: ['ninjago'], keywords: ['المعلم وو', 'سيد السبينجيتسو الأول', 'master wu', 'sensei wu'] },
  { relPath: 'fandoms/ninjago_garmadon.jpg', caption: 'اللورد غارمادون (Lord Garmadon)', tags: ['ninjago'], keywords: ['اللورد غارمادون', 'lord garmadon', 'أقنعة الأوني', 'أبناء غارمادون'] },
  { relPath: 'fandoms/ninjago_dragon.jpg', caption: 'لويد — النينجا الأخضر والتنين (Lloyd)', tags: ['ninjago'], keywords: ['لويد غارمادون', 'لويد', 'النينجا الأخضر', 'الطاقة', 'القوة الذهبية', 'التنين الفائق', 'lloyd'] },
  { relPath: 'fandoms/ninjago_monastery.jpg', caption: 'دير السبينجيتسو (Monastery of Spinjitzu)', tags: ['ninjago'], keywords: ['دير السبينجيتسو', 'سبينجيتسو', 'إيرجيتسو', 'الإمكانات الكاملة', 'spinjitzu'] },
  { relPath: 'fandoms/ninjago_bounty.jpg', caption: 'سفينة القدر (Destiny\'s Bounty)', tags: ['ninjago'], keywords: ['ديستنيز باونتي', 'سفينة القدر', 'skybound'] },
  { relPath: 'fandoms/ninjago_weapons.jpg', caption: 'الأسلحة الذهبية الأربعة وشفرات الزمن', tags: ['ninjago'], keywords: ['الأسلحة الذهبية', 'القمم الذهبية', 'شفرات الزمن', 'كروكس', 'أكرونيكس'] },
  { relPath: 'fandoms/ninjago_serpentine.jpg', caption: 'قبائل السيربنتين — نينجاغو', tags: ['ninjago'], keywords: ['السيربنتين', 'سيربنتين', 'بايثور', 'المفترس العظيم', 'أسفيرا', 'أناكوندراي'] },

  // K-Pop Demon Hunters specific scenes (strictly 1-to-1!)
  { relPath: 'fandoms/kpop_huntrx_stage.jpg', caption: 'فرقة HUNTR/X — KPop Demon Hunters', tags: ['kpop'], keywords: ['هانتريكس', 'huntr/x', 'رومي', 'ميرا', 'زوي', 'golden', 'takedown', 'what it sounds like'] },
  { relPath: 'fandoms/kpop_honmoon.jpg', caption: 'حاجز الهونمون الذهبي (The Honmoon)', tags: ['kpop'], keywords: ['هونمون', 'honmoon', 'الحاجز السحري'] },
  { relPath: 'fandoms/kpop_saja_stage.jpg', caption: 'فرقة Saja Boys — KPop Demon Hunters', tags: ['kpop'], keywords: ['ساجا بويز', 'saja boys', 'جينو', 'آبي', 'رومانس', 'ميستري', 'بيبي', 'your idol', 'soda pop'] },
  { relPath: 'fandoms/kpop_korean_tiger.jpg', caption: 'ديربي وسوسي — الفن الكوري الشعبي', tags: ['kpop'], keywords: ['ديربي', 'سوسي', 'derpy', 'sussie'] },
  { relPath: 'fandoms/kpop_energy_sword.jpg', caption: 'أسلحة صائدات الشياطين', tags: ['kpop'], keywords: ['نصف شيطانة', 'علامات شيطانية', 'خناجر', 'سيف كوري', 'رمح كوري'] },

  // That's So Raven specific scenes (ZERO bridge pictures!)
  { relPath: 'fandoms/raven_bayside_high.jpg', caption: 'ثانوية بايسايد (Bayside High)', tags: ['raven'], keywords: ['بايسايد', 'ثانوية بايسايد', 'bayside'] },
  { relPath: 'fandoms/raven_fashion_studio.jpg', caption: 'تصميم الأزياء — رايفن باكستر', tags: ['raven'], keywords: ['تصميم الأزياء', 'مصممة أزياء', 'أزياء'] },
  { relPath: 'fandoms/raven_chill_grill.jpg', caption: 'مطعم The Chill Grill', tags: ['raven'], keywords: ['تشيل غريل', 'chill grill', 'طاهٍ محترف', 'صاحب مطعم'] },
  { relPath: 'fandoms/raven_vision_glow.jpg', caption: 'الرؤى المستقبلية — Oh Snap!', tags: ['raven'], keywords: ['رؤية لمحات', 'المستقبل', 'رؤى', 'الرؤية', 'oh snap', 'أوه سناب'] },

  // Zack & Cody specific scenes (ZERO Boston/bridge fallback pictures — Boston ONLY if answer is Boston!)
  { relPath: 'fandoms/zack_tipton_lobby.jpg', caption: 'ردهة فندق تيبتون (The Tipton Hotel)', tags: ['zack'], keywords: ['فندق تيبتون', 'فنادق تيبتون', 'ردهة', 'الجناح 2330', 'الجناح 613', 'suite 613'] },
  { relPath: 'fandoms/zack_candy_counter.jpg', caption: 'كشك الحلوى — فندق تيبتون', tags: ['zack'], keywords: ['كشك الحلوى', 'candy counter'] },
  { relPath: 'real/cruise_ship.jpg', caption: 'السفينة السياحية S.S. Tipton', tags: ['zack'], keywords: ['سفينة سياحية', 'السفينة', 's.s. tipton', 'مدير السفينة'] },
  { relPath: 'real/boston.jpg', caption: 'مدينة بوسطن — ماساتشوستس', tags: ['zack'], keywords: ['بوسطن', 'boston'] },

  // LEGO DREAMZzz — 10 bespoke 3D LEGO CGI visuals (strictly 1-to-1 matched on answers!)
  { relPath: 'fandoms/dreamzzz_mateo_zblob.jpg', caption: 'ماتيو وزي-بلوب (Mateo & Z-Blob)', tags: ['dreamzzz'], keywords: ['ماتيو', 'mateo', 'زي-بلوب', 'z-blob', 'دوم بلوب', 'doom blob', 'قلم رصاص', 'pencil staff', 'آلي زي-بلوب'] },
  { relPath: 'fandoms/dreamzzz_izzie_bunchu.jpg', caption: 'إيزي وبونشو (Izzie & Bunchu)', tags: ['dreamzzz'], keywords: ['إيزي', 'izzie', 'بونشو', 'bunchu', 'النروال', 'narwhal', 'عالم الحلوى', 'candy realm'] },
  { relPath: 'fandoms/dreamzzz_cooper_crex.jpg', caption: 'كوبر والديناصور الآلي C-Rex', tags: ['dreamzzz'], keywords: ['كوبر', 'cooper', 'سي-ريكس', 'c-rex', 'سيارة التمساح', 'crocodile car'] },
  { relPath: 'fandoms/dreamzzz_zoey_zian.jpg', caption: 'زوي وزيان ودراجة القطة (Zoey & Zian)', tags: ['dreamzzz'], keywords: ['زوي', 'zoey', 'زيان', 'zian', 'دراجة القطة', 'catbike', 'cat motorcycle', 'بو أوكورو', 'beau okoro', 'أغنية والدتها'] },
  { relPath: 'fandoms/dreamzzz_oz_castillo.jpg', caption: 'السيد أوز والسيدة كاستيلو وألبرت', tags: ['dreamzzz'], keywords: ['السيد أوز', 'mr. oz', 'حافلة الفضاء', 'spacebus', 'ألبرت', 'albert', 'السيدة كاستيلو', 'mrs. castillo', 'سلحفاة عملاقة', 'turtle van'] },
  { relPath: 'fandoms/dreamzzz_nightmare_king.jpg', caption: 'ملك الكوابيس وسفينة القرش (Nightmare King)', tags: ['dreamzzz'], keywords: ['ملك الكوابيس', 'nightmare king', 'سفينة القرش', 'shark ship', 'غريمسبون', 'grimspawn', 'صائد الليل', 'night hunter', 'حارس الكوابيس', 'grimkeeper', 'سنيك وسنيفل', 'سوزان', 'بيغاسوس', 'pegasus'] },
  { relPath: 'fandoms/dreamzzz_never_witch.jpg', caption: 'الساحرة الأبدية وغراب منتصف الليل (Never Witch)', tags: ['dreamzzz'], keywords: ['الساحرة الأبدية', 'never witch', 'غراب منتصف الليل', 'midnight raven', 'العالم الغامض', 'murky realm', 'ذكرياتهم', 'memories'] },
  { relPath: 'fandoms/dreamzzz_castle_nocturnia.jpg', caption: 'قلعة نوكتورنيا والساعة الرملية وساندمان', tags: ['dreamzzz'], keywords: ['قلعة نوكتورنيا', 'castle nocturnia', 'مكتب الليل', 'night bureau', 'مكتب النور', 'bright bureau', 'الساعة الرملية', 'hourglass', 'ساندمان', 'sandman', 'موقد / مصنع الأحلام', 'dream forge', 'دريملينغز', 'dreamlings', 'وايلدوريا', 'wildoria'] },
  { relPath: 'fandoms/dreamzzz_logan_cyber.jpg', caption: 'لوغان وأستريد والعالم السيبراني (Cyber Realm)', tags: ['dreamzzz'], keywords: ['لوغان', 'logan', 'أستريد', 'astrid', 'العالم السيبراني', 'cyber realm', 'سايبرلينغز', 'cyberlings', 'ذا برين', 'the brain', 'هابي آب', 'happy app', 'دريم سماشر', 'dreamsmasher', 'زيرو', 'zero', 'مخلوق أزرق', 'اللعبة السيبرانية'] },
  { relPath: 'fandoms/dreamzzz_team.jpg', caption: 'فريق مطاردي الأحلام — LEGO DREAMZzz', tags: ['dreamzzz'], keywords: ['ليغو', 'lego', 'بروكلين', 'brooklyn', 'فرانسيس', 'صناعة الأحلام', 'dream crafting', 'اختبارات مطاردي الأحلام', '2023'] },

  // SuperKitties (القطط الخارقة) — 6 bespoke 1-to-1 character & HQ illustrations!
  { relPath: 'fandoms/superkitties_ginny.jpg', caption: 'جيني — قائدة القطط الخارقة (Ginny)', tags: ['superkitties'], keywords: ['جيني', 'ginny', 'المخالب الخارقة', 'power claws'] },
  { relPath: 'fandoms/superkitties_sparks.jpg', caption: 'سباركس — القط المخترع (Sparks)', tags: ['superkitties'], keywords: ['سباركس', 'sparks', 'سوبر كيتي كيت', 'superkitty kit'] },
  { relPath: 'fandoms/superkitties_buddy.jpg', caption: 'بادي — القط القوي (Buddy)', tags: ['superkitties'], keywords: ['بادي', 'buddy', 'كرة الفرو', 'furball blitz'] },
  { relPath: 'fandoms/superkitties_bitsy.jpg', caption: 'بيتسي — القطة السريعة (Bitsy)', tags: ['superkitties'], keywords: ['بيتسي', 'bitsy', 'أحذية بيتسي', 'bitsy boots'] },
  { relPath: 'fandoms/superkitties_cavern.jpg', caption: 'كهف القطط الخارقة (SuperKitty Cavern)', tags: ['superkitties'], keywords: ['كهف القطط الخارقة', 'superkitty cavern', "purr'n'play", 'بير آند بلاي'] },
  { relPath: 'fandoms/superkitties_team.jpg', caption: 'فريق القطط الخارقة (SuperKitties)', tags: ['superkitties'], keywords: ['سوبر كيتيز، مياو', '4 قطط', 'سو-بير تشارجد', 'su-purr charged'] },

  // Classic Brands, Sports, Puzzles, Market & Food Clues (no specific supermarket brands hijacked by grocery cart!)
  { relPath: 'clues/google_g.jpg', caption: 'جوجل (Google)', tags: ['brand'], keywords: ['جوجل', 'غوغل', 'أندرويد', 'كروم', 'google'] },
  { relPath: 'clues/youtube_logo.jpg', caption: 'يوتيوب (YouTube)', tags: ['brand'], keywords: ['يوتيوب', 'youtube'] },
  { relPath: 'clues/ikea_logo.jpg', caption: 'إيكيا (IKEA)', tags: ['brand'], keywords: ['إيكيا', 'ايكيا', 'ikea'] },
  { relPath: 'clues/mastercard.jpg', caption: 'ماستركارد (Mastercard)', tags: ['brand'], keywords: ['ماستركارد', 'mastercard'] },
  { relPath: 'clues/olympic_rings.jpg', caption: 'الألعاب الأولمبية', tags: ['sport'], keywords: ['أولمبي', 'أولمبياد', 'الأولمبية', 'olympic'] },
  { relPath: 'clues/rubiks_cube.jpg', caption: 'مكعب روبيك وألعاب الذكاء', tags: ['puzzle'], keywords: ['روبيك', 'مكعب', 'rubik'] },
  { relPath: 'clues/chess_puzzle.jpg', caption: 'الشطرنج والتفكير الاستراتيجي', tags: ['puzzle', 'sport'], keywords: ['شطرنج', 'الشطرنج', 'chess'] },
  { relPath: 'clues/grocery_cart.jpg', caption: 'السوبر ماركت السعودي والشامي', tags: ['market'], keywords: ['سوبر ماركت', 'بقالة', 'عربة التسوق'] },
  { relPath: 'clues/fanous.jpg', caption: 'فانوس رمضان المضيء', tags: ['islamic'], keywords: ['فانوس', 'رمضانيات', 'رمضان'] },
  { relPath: 'clues/donut.jpg', caption: 'الدونات والحلويات', tags: ['food'], keywords: ['دونات', 'donut', '🍩'] },
  { relPath: 'clues/pineapple.jpg', caption: 'الأناناس', tags: ['nature', 'food'], keywords: ['أناناس', 'الأناناس', 'pineapple', '🍍'] },
  { relPath: 'clues/basketball.jpg', caption: 'كرة السلة', tags: ['sport'], keywords: ['كرة السلة', 'السلة', 'basketball', '🏀'] },
  { relPath: 'clues/soccer_ball.jpg', caption: 'كرة القدم', tags: ['sport', 'football'], keywords: ['كرة القدم', 'هاتريك', 'هدف', 'مرمى', 'football', 'soccer', '⚽'] },
  { relPath: 'clues/piano_keys.jpg', caption: 'البيانو والمفاتيح الموسيقية', tags: ['music'], keywords: ['بيانو', 'البيانو', 'piano'] },
  { relPath: 'clues/traffic_light.jpg', caption: 'إشارة المرور', tags: ['vehicle'], keywords: ['إشارة المرور', 'إشارات المرور', 'traffic light', '🚦'] },
  { relPath: 'clues/creeper.jpg', caption: 'ماينكرافت — الكريبر (Creeper)', tags: ['gaming'], keywords: ['كريبر', 'الكريبر', 'creeper'] },
  { relPath: 'real/chicken.jpg', caption: 'الدجاجة (Chicken)', tags: ['animal', 'zack'], keywords: ['الدجاجة', 'دجاجة', 'دادلي', 'dudley', 'chicken'] },
];

/** Exact SoundKey -> Verified Real Wikimedia/Local Photo for "خمّن الصوت" Answers! */
const SOUND_KEY_TO_ENTITY: Record<string, { wikiId?: string; localRel?: string; caption: string }> = {
  nokia_tune: { wikiId: 'nokia_phone', caption: 'هاتف نوكيا الكلاسيكي' },
  gran_vals: { wikiId: 'nokia_phone', caption: 'هاتف نوكيا الكلاسيكي (Gran Vals)' },
  police_siren: { wikiId: 'police_car', caption: 'سيارة الشرطة' },
  siren: { wikiId: 'ambulance', caption: 'صفارة سيارة إسعاف أو شرطة' },
  jaws_theme: { wikiId: 'shark', caption: 'القرش — فيلم الفك المفترس' },
  morse_sos: { wikiId: 'morse_key', caption: 'جهاز التلغراف وشفرة مورس SOS' },
  harry_potter: { localRel: 'fandoms/hp_hogwarts_express.jpg', caption: 'عالم هاري بوتر' },
  ambulance: { wikiId: 'ambulance', caption: 'سيارة الإسعاف' },
  heartbeat: { wikiId: 'ecg_heart', caption: 'نبضات القلب' },
  alarm_clock: { wikiId: 'clock', caption: 'ساعة المنبّه' },
  clock_alarm: { wikiId: 'clock', caption: 'منبّه الساعة' },
  clock_tick: { wikiId: 'clock', caption: 'تكات الساعة' },
  doorbell: { localRel: 'hero-courtyard.jpg', caption: 'جرس الباب' },
  door_wood_creaks: { localRel: 'hero-courtyard.jpg', caption: 'باب خشبي' },
  rev_door_wood_knock: { localRel: 'hero-courtyard.jpg', caption: 'طرق على الباب' },
  referee_whistle: { wikiId: 'whistle_obj', caption: 'صافرة حكم المباراة' },
  phone_ring: { wikiId: 'telephone', caption: 'رنين الهاتف الأرضي' },
  busy_signal: { wikiId: 'telephone', caption: 'الخط مشغول — الهاتف' },
  car_horn: { wikiId: 'ferrari_real', caption: 'زمور السيارة' },
  engine: { wikiId: 'ferrari_real', caption: 'محرّك سيارة' },
  bird_chirp: { wikiId: 'parrot', caption: 'تغريد العصافير' },
  cat_meow: { wikiId: 'cat', caption: 'مواء القطة' },
  rev_cat: { wikiId: 'cat', caption: 'مواء قطة' },
  rev_dog: { wikiId: 'dog', caption: 'نباح كلب' },
  rev_cow: { wikiId: 'cow', caption: 'خوار بقرة' },
  rooster: { wikiId: 'rooster', caption: 'صياح الديك' },
  rev_rooster: { wikiId: 'rooster', caption: 'صياح ديك' },
  hen: { localRel: 'real/chicken.jpg', caption: 'دجاجة' },
  sheep: { localRel: 'real/sheep.jpg', caption: 'خروف' },
  frog: { wikiId: 'frog', caption: 'نقيق الضفدع' },
  cricket: { wikiId: 'cricket_bug', caption: 'صرصور الليل' },
  crickets: { wikiId: 'cricket_bug', caption: 'صرصور الليل' },
  footsteps: { wikiId: 'footprints', caption: 'خطوات المشي' },
  clapping: { localRel: 'celebration-bg.jpg', caption: 'تصفيق الجمهور' },
  happy_birthday: { wikiId: 'birthday_cake', caption: 'كعكة عيد الميلاد' },
  helicopter: { wikiId: 'helicopter', caption: 'مروحية (هليكوبتر)' },
  train: { wikiId: 'shinkansen', caption: 'القطار' },
  train_horn: { wikiId: 'shinkansen', caption: 'بوق القطار' },
  airplane: { wikiId: 'airplane', caption: 'الطائرة' },
  sea_waves: { wikiId: 'ocean', caption: 'أمواج وشاطئ البحر' },
  church_bells: { wikiId: 'bell_obj', caption: 'أجراس الكنيسة' },
  thunderstorm: { wikiId: 'lightning_bolt', caption: 'رعد وعاصفة' },
  keyboard_typing: { wikiId: 'keyboard', caption: 'لوحة المفاتيح' },
  crackling_fire: { wikiId: 'fire_flame', caption: 'نار مشتعلة بالحطب' },
  korobeiniki: { wikiId: 'arcade', caption: 'لعبة تتريس (Tetris)' },
  twinkle_star: { wikiId: 'telescope', caption: 'أغنية النجوم (Twinkle Twinkle)' },
  wedding_march: { wikiId: 'wedding_arch', caption: 'موسيقى الزفاف' },
  i_piano: { localRel: 'clues/piano_keys.jpg', caption: 'آلة البيانو' },
  i_organ: { localRel: 'clues/piano_keys.jpg', caption: 'آلة الأرغن (الأورغ)' },
  i_guitar: { wikiId: 'guitar_inst', caption: 'آلة الغيتار' },
  i_violin: { wikiId: 'violin_inst', caption: 'آلة الكمان' },
  i_cello: { wikiId: 'violin_bow', caption: 'آلة التشيلو' },
  i_trumpet: { wikiId: 'snd_trumpet', caption: 'آلة البوق (Trumpet)' },
  i_sax: { wikiId: 'snd_sax', caption: 'آلة الساكسفون (Saxophone)' },
  i_flute: { wikiId: 'snd_flute', caption: 'آلة الفلوت (Flute)' },
  i_harp: { wikiId: 'snd_harp', caption: 'آلة القيثارة (Harp)' },
  i_xylophone: { wikiId: 'snd_xylophone', caption: 'آلة الإكسيليفون (Xylophone)' },
  i_clarinet: { wikiId: 'snd_clarinet', caption: 'آلة الكلارينيت (Clarinet)' },
  i_trombone: { wikiId: 'snd_trombone', caption: 'آلة الترومبون (Trombone)' },
  crow: { wikiId: 'snd_crow', caption: 'الغراب (Crow)' },
  rev_crow: { wikiId: 'snd_crow', caption: 'نعيق الغراب' },
  fireworks: { wikiId: 'snd_fireworks', caption: 'الألعاب النارية' },
  brushing_teeth: { wikiId: 'snd_toothbrush', caption: 'تنظيف الأسنان بالفرشاة' },
  vacuum_cleaner: { wikiId: 'snd_vacuum', caption: 'المكنسة الكهربائية' },
  washing_machine: { wikiId: 'snd_washer', caption: 'غسالة الملابس' },
  chainsaw: { wikiId: 'snd_chainsaw', caption: 'المنشار الكهربائي' },
  hand_saw: { wikiId: 'snd_chainsaw', caption: 'المنشار اليدوي' },
  beethoven_5: { wikiId: 'beethoven', caption: 'السيمفونية الخامسة — بيتهوفن' },
  fur_elise: { wikiId: 'beethoven', caption: 'إلى إليزا — بيتهوفن' },
  ode_to_joy: { wikiId: 'beethoven', caption: 'نشيد الفرح — بيتهوفن' },
  turkish_march: { wikiId: 'mozart', caption: 'المارش التركي — موتسارت' },
  vivaldi_spring: { wikiId: 'spring_flowers', caption: 'الربيع — الفصول الأربعة لفيفالدي' },
  hijaz_scale: { wikiId: 'oud_inst', caption: 'مقام الحجاز الشرقي' },
};

/**
 * 100% NEUTRAL, NON-COMPETING CATEGORY BACKDROPS!
 * STRICT TRIVIA RULE: NEVER place a specific competing movie, character, car brand, company logo,
 * dish, country landmark, vehicle, animal, sport, or musical instrument in a fallback pool!
 * That guarantees ZERO wrong answers are ever reflected in a Question or Answer image.
 */
const NEUTRAL_CATEGORY_POOLS: Record<string, Array<{ wikiId?: string; entId?: string; localRel?: string; caption: string }>> = {
  'foreign-movies': [
    { localRel: 'clues/cinema.jpg', caption: 'أفلام ومسلسلات عالمية' },
    { localRel: 'real/popcorn.jpg', caption: 'ليلة سينما ومسلسلات' },
  ],
  marvel: [
    { localRel: 'cats/marvel.jpg', caption: 'عالم مارفل السينمائي (MCU)' },
    { localRel: 'clues/cinema.jpg', caption: 'أفلام مارفل' },
  ],
  'harry-potter': [
    { localRel: 'real/old_library.jpg', caption: 'عالم هاري بوتر السحري' },
    { localRel: 'real/alnwick.jpg', caption: 'عالم السحر — Harry Potter' },
  ],
  lotr: [
    { localRel: 'cats/lotr.jpg', caption: 'ثلاثية سيد الخواتم (Lord of the Rings)' },
    { localRel: 'clues/cinema.jpg', caption: 'الأرض الوسطى — LOTR' },
  ],
  ninjago: [
    { entId: 'ninjago_movie', caption: 'عالم LEGO Ninjago' },
    { localRel: 'fandoms/ninjago_monastery.jpg', caption: 'عالم نينجاغو — دير السبينجيتسو' },
  ],
  'lego-dreamzzz': [
    { localRel: 'fandoms/dreamzzz_team.jpg', caption: 'فريق مطاردي الأحلام — LEGO DREAMZzz' },
    { localRel: 'fandoms/dreamzzz_castle_nocturnia.jpg', caption: 'عالم الأحلام — قلعة نوكتورنيا' },
  ],
  'kpop-demon-hunters': [
    { entId: 'kpop_poster', caption: 'فيلم KPop Demon Hunters' },
    { localRel: 'real/concert.jpg', caption: 'مسرح KPop Demon Hunters' },
  ],
  'thats-so-raven': [
    { entId: 'raven_logo', caption: "مسلسل That's So Raven" },
    { localRel: 'fandoms/raven_fashion_studio.jpg', caption: "عالم That's So Raven" },
  ],
  'zack-and-cody': [
    { entId: 'zack_show_alt', caption: 'The Suite Life of Zack & Cody' },
    { localRel: 'fandoms/zack_tipton_lobby.jpg', caption: 'عالم Zack & Cody — فندق تيبتون' },
  ],
  'sham-drama': [
    { localRel: 'hero-courtyard.jpg', caption: 'الدراما الشامية والعربية' },
    { localRel: 'cats/sham_drama.jpg', caption: 'نجوم الدراما العربية' },
  ],
  'special-bab-al-hara': [
    { localRel: 'hero-courtyard.jpg', caption: 'أجواء الحارة الشامية' },
    { localRel: 'cats/sham_drama.jpg', caption: 'ليالي الدراما الشامية' },
  ],
  anime: [
    { localRel: 'cats/anime.jpg', caption: 'عالم الأنمي والمانجا' },
    { localRel: 'real/torii.jpg', caption: 'أنمي وسبيستون' },
  ],
  'kids-spacetoon': [
    { entId: 'ani_spacetoon', caption: 'قناة شباب المستقبل — سبيستون' },
    { localRel: 'cats/kids_spacetoon.jpg', caption: 'ذكريات سبيستون' },
  ],
  'kids-cartoons': [
    { localRel: 'cats/kids_cartoons.jpg', caption: 'عالم ديزني والكرتون' },
    { localRel: 'real/popcorn.jpg', caption: 'أفلام الكرتون' },
  ],
  'kids-heroes': [
    { localRel: 'cats/kids_heroes.jpg', caption: 'أبطال الكرتون والمغامرات' },
    { localRel: 'cats/kids_cartoons.jpg', caption: 'عالم الأبطال' },
  ],
  'video-games': [
    { localRel: 'clues/controller.jpg', caption: 'عالم ألعاب الفيديو' },
    { localRel: 'real/retro_pad.jpg', caption: 'ألعاب الفيديو' },
  ],
  'kids-gaming': [
    { localRel: 'cats/kids_gaming.jpg', caption: 'ألعاب الفيديو للأطفال' },
    { localRel: 'clues/controller.jpg', caption: 'عالم الألعاب' },
  ],
  'kids-superkitties': [
    { localRel: 'fandoms/superkitties_team.jpg', caption: 'فريق الأبطال الصغار' },
    { entId: 'sk_show_logo', caption: 'مغامرات الأبطال — ديزني جونيور' },
    { localRel: 'fandoms/superkitties_cavern.jpg', caption: 'المقر السري للأبطال' },
  ],
  'kids-dinosaurs': [
    { localRel: 'cats/kids_animals.jpg', caption: 'عالم الديناصورات والأحافير' },
    { wikiId: 'dino_fossil', caption: 'رحلة في عصر الديناصورات' },
  ],
  'kids-space': [
    { localRel: 'clues/planets.jpg', caption: 'عالم الفضاء والكواكب' },
    { wikiId: 'spc_milkyway', caption: 'مجرة درب التبانة والنجوم' },
  ],
  'kids-weird-animals': [
    { localRel: 'cats/kids_animals.jpg', caption: 'غرائب الحيوانات المضحكة' },
    { wikiId: 'forest_green', caption: 'مواقف طريفة من عالم الحيوان' },
  ],
  'kids-funny-riddles': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'نكت وحزازير مضحكة للصغار' },
    { localRel: 'celebration-bg.jpg', caption: 'ضحك ومرح العائلة' },
  ],
  'funny-facts': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'معلومات غريبة ومضحكة!' },
    { localRel: 'celebration-bg.jpg', caption: 'هل تصدق هذه الحقيقة؟' },
  ],
  'funny-situations': [
    { localRel: 'hero-courtyard.jpg', caption: 'مواقف شامية وعائلية مضحكة' },
    { localRel: 'cats/sham_slang.jpg', caption: 'ضحك وأجواء البيت الشامي' },
  ],
  'funny-traps': [
    { localRel: 'clues/chess_puzzle.jpg', caption: 'فخ ذكي — ركّز قبل الجواب!' },
    { localRel: 'clues/rubiks_cube.jpg', caption: 'انتبه من الفخ!' },
  ],
  // Non-entertainment categories — STRICTLY neutral (0 competing cars, brands, dishes, countries, animals, instruments!)
  cars: [
    { localRel: 'cats/cars.jpg', caption: 'عالم السيارات والمحركات' },
    { localRel: 'clues/traffic_light.jpg', caption: 'تحدي السيارات' },
  ],
  'global-brands': [
    { localRel: 'cats/brands.jpg', caption: 'الشركات والبراندات العالمية' },
    { localRel: 'clues/grocery_cart.jpg', caption: 'عالم العلامات التجارية' },
  ],
  supermarket: [
    { localRel: 'clues/grocery_cart.jpg', caption: 'السوبر ماركت السعودي والشامي' },
    { localRel: 'cats/supermarket.jpg', caption: 'منتجات السوبر ماركت' },
  ],
  'food-world': [
    { localRel: 'cats/food.jpg', caption: 'أكلات الشام والعالم' },
    { localRel: 'hero-courtyard.jpg', caption: 'المطبخ الشرقي والعالمي' },
  ],
  'kids-food': [
    { localRel: 'cats/kids_food.jpg', caption: 'أكلات وحلويات للأطفال' },
    { localRel: 'cats/food.jpg', caption: 'أشهى المأكولات' },
  ],
  'bilad-al-sham': [
    { localRel: 'cats/bilad_sham.jpg', caption: 'بلاد الشام — سوريا ولبنان والأردن وفلسطين' },
    { localRel: 'hero-courtyard.jpg', caption: 'تراث وجمال بلاد الشام' },
  ],
  'kids-sham': [
    { localRel: 'cats/kids_sham.jpg', caption: 'بلاد الشام للأطفال' },
    { localRel: 'hero-courtyard.jpg', caption: 'بيوت وتراث بلاد الشام' },
  ],
  'special-sham-nights': [
    { localRel: 'hero-courtyard.jpg', caption: 'ليالي الشام الأصيلة' },
    { localRel: 'cats/bilad_sham.jpg', caption: 'سحر بلاد الشام' },
  ],
  geography: [
    { wikiId: 'map_obj', caption: 'خريطة العالم والجغرافيا' },
    { wikiId: 'compass_obj', caption: 'بوصلة الاستكشاف' },
  ],
  'logos-hidden': [
    { localRel: 'cats/brands.jpg', caption: 'خمّن الشعار المخفي' },
    { localRel: 'clues/grocery_cart.jpg', caption: 'شعارات عالمية' },
  ],
  'celebs-cartoon': [
    { localRel: 'cats/sham_drama.jpg', caption: 'مشاهير بالكرتون' },
    { localRel: 'clues/cinema.jpg', caption: 'نجوم الغناء والتمثيل' },
  ],
  'sports-misc': [
    { localRel: 'clues/olympic_rings.jpg', caption: 'الألعاب الأولمبية والرياضات' },
    { localRel: 'cats/sports.jpg', caption: 'عالم الرياضة' },
  ],
  'kids-vehicles': [
    { localRel: 'cats/kids_vehicles.jpg', caption: 'وسائل المواصلات والمركبات' },
    { localRel: 'clues/traffic_light.jpg', caption: 'الطرق والمركبات' },
  ],
  'kids-animals': [
    { localRel: 'cats/kids_animals.jpg', caption: 'عالم الحيوان والطبيعة' },
    { wikiId: 'forest_green', caption: 'الطبيعة والبرية' },
  ],
  'kids-garden': [
    { localRel: 'cats/kids_garden.jpg', caption: 'الطبيعة والغابة والبستان' },
    { wikiId: 'garden_orchard', caption: 'بستان الطبيعة' },
  ],
  'kids-colors': [
    { wikiId: 'rainbow', caption: 'ألوان قوس قزح' },
    { localRel: 'cats/kids_colors.jpg', caption: 'عالم الألوان والأشكال' },
  ],
  quran: [
    { wikiId: 'quran_manuscript', caption: 'القرآن الكريم' },
    { wikiId: 'islamic_calligraphy', caption: 'آيات الذكر الحكيم' },
    { wikiId: 'crescent_moon', caption: 'نور القرآن' },
  ],
  islamic: [
    { wikiId: 'islamic_calligraphy', caption: 'التاريخ والحضارة الإسلامية' },
    { wikiId: 'crescent_moon', caption: 'قصص الأنبياء والإسلام' },
    { wikiId: 'quran_manuscript', caption: 'التراث الإسلامي' },
  ],
  'kids-islamic': [
    { wikiId: 'crescent_moon', caption: 'قصص الأنبياء للأطفال' },
    { wikiId: 'quran_manuscript', caption: 'نور الإسلام' },
    { wikiId: 'islamic_calligraphy', caption: 'تعاليم الإسلام' },
  ],
  'special-quran-1': [
    { wikiId: 'quran_manuscript', caption: 'الجزء الأول من القرآن الكريم' },
    { wikiId: 'islamic_calligraphy', caption: 'آيات الجزء الأول' },
  ],
  'ramadan-2026': [
    { localRel: 'clues/fanous.jpg', caption: 'فانوس رمضان المبارك' },
    { wikiId: 'crescent_moon', caption: 'هلال شهر رمضان' },
  ],
  'arabic-lang': [
    { wikiId: 'islamic_calligraphy', caption: 'جمال الخط واللغة العربية' },
    { wikiId: 'library', caption: 'كنوز الأدب العربي' },
    { wikiId: 'dictionary', caption: 'المعجم العربي' },
  ],
  'nahou-irab': [
    { wikiId: 'islamic_calligraphy', caption: 'النحو والإعراب' },
    { wikiId: 'pencil_notebook', caption: 'قواعد اللغة العربية' },
  ],
  'kalimat-arabia': [
    { wikiId: 'dictionary', caption: 'معاني الكلمات العربية' },
    { wikiId: 'islamic_calligraphy', caption: 'مفردات اللغة العربية' },
  ],
  'english-lang': [
    { wikiId: 'dictionary', caption: 'English Language & Grammar' },
    { wikiId: 'library', caption: 'English Literature' },
  ],
  'kalimat-english': [
    { wikiId: 'dictionary', caption: 'English Vocabulary' },
    { wikiId: 'pencil_notebook', caption: 'English Words Challenge' },
  ],
  'brain-teasers-ar': [
    { localRel: 'clues/chess_puzzle.jpg', caption: 'ألغاز وتفكير عميق' },
    { localRel: 'clues/rubiks_cube.jpg', caption: 'تحدي الذكاء' },
    { wikiId: 'hourglass', caption: 'فكّر بذكاء' },
  ],
  'brain-teasers-en': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'Brain Teaser Challenge' },
    { localRel: 'clues/chess_puzzle.jpg', caption: 'Logic & Riddles' },
    { wikiId: 'hourglass', caption: 'Think Fast' },
  ],
  'sham-slang': [
    { localRel: 'hero-courtyard.jpg', caption: 'البيت الدمشقي والأمثال الشامية' },
    { localRel: 'cats/sham_slang.jpg', caption: 'لهجات وأمثال بلاد الشام' },
  ],
  'kids-riddles': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'تحدي الحزازير والألغاز' },
    { localRel: 'clues/chess_puzzle.jpg', caption: 'فوازير وذكاء للصغار' },
    { wikiId: 'hourglass', caption: 'فكّر بسرعة!' },
  ],
  'kids-reverse': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'اقلب الحروف!' },
    { wikiId: 'pencil_notebook', caption: 'تحدي الأحرف المبعثرة' },
  ],
  'kids-emoji': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'خمّن الإيموجي!' },
    { wikiId: 'rainbow', caption: 'تحدي الرموز التعبيرية' },
  ],
  'ibhas-shway': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'قوة الملاحظة السريعة' },
    { localRel: 'clues/chess_puzzle.jpg', caption: 'ابحث بدقة وتركيز!' },
  ],
  'jamad-hayawan': [
    { wikiId: 'pencil_notebook', caption: 'إنسان حيوان جماد نبات' },
    { wikiId: 'map_obj', caption: 'تحدي الحروف السريع' },
  ],
};

const WIKI_BY_ID = new Map(WIKI_ENTITY_PHOTOS.map((e) => [e.id, e]));
const ENT_BY_ID = new Map(ENTERTAINMENT_PHOTOS.map((e) => [e.id, e]));

const COUNTRY_LANDMARK_BY_ISO = new Map<string, EntityPhotoEntry>();
for (const e of WIKI_ENTITY_PHOTOS) {
  for (const t of e.tags) {
    if (t.startsWith('country_')) {
      const iso = t.slice('country_'.length);
      if (!COUNTRY_LANDMARK_BY_ISO.has(iso)) COUNTRY_LANDMARK_BY_ISO.set(iso, e);
    }
  }
}

/**
 * STRICT domain tags per category — eliminates 100% of cross-genre hijacking
 * (no gorillas in Anime, no cargo trains in Frozen, no wooden doors/Alps in Sham Drama, no fruits in Global Brands!).
 */
const STRICT_DOMAIN_TAGS: Record<string, string[]> = {
  'foreign-movies': ['movie', 'actor'],
  marvel: ['marvel', 'actor'],
  'harry-potter': ['hp', 'actor'],
  lotr: ['lotr', 'actor'],
  ninjago: ['ninjago'],
  'lego-dreamzzz': ['dreamzzz'],
  'kpop-demon-hunters': ['kpop', 'actor'],
  'thats-so-raven': ['raven', 'actor'],
  'zack-and-cody': ['zack', 'actor'],
  'sham-drama': ['sham_drama'],
  'special-bab-al-hara': ['sham_drama'],
  anime: ['anime'],
  'kids-spacetoon': ['anime'],
  'kids-cartoons': ['cartoon'],
  'kids-heroes': ['cartoon'],
  'video-games': ['gaming'],
  'kids-gaming': ['gaming'],
  cars: ['car'],
  'global-brands': ['brand'],
  supermarket: ['market', 'brand', 'food'],
  'food-world': ['food', 'nature'],
  'kids-food': ['food', 'nature'],
  'kids-animals': ['animal'],
  'kids-superkitties': ['superkitties'],
  'kids-dinosaurs': ['dino'],
  'kids-space': ['space'],
  'kids-weird-animals': ['animal'],
  'funny-facts': ['funny', 'animal', 'food', 'nature', 'place'],
  'funny-situations': ['funny', 'sham_drama'],
  'funny-traps': ['funny', 'animal', 'food', 'nature', 'place'],
  'kids-garden': ['nature', 'food', 'animal'],
  'kids-vehicles': ['vehicle', 'car'],
  'sports-misc': ['sport'],
  quran: ['islamic', 'place', 'sham', 'nature', 'animal', 'food'],
  islamic: ['islamic', 'place', 'sham', 'nature', 'animal', 'food'],
  'kids-islamic': ['islamic', 'place', 'sham', 'nature', 'animal', 'food'],
  'special-quran-1': ['islamic', 'place', 'sham', 'nature', 'animal', 'food'],
  'bilad-al-sham': ['sham', 'place', 'food', 'nature'],
  'kids-sham': ['sham', 'place', 'food', 'nature'],
  'special-sham-nights': ['sham', 'place', 'food', 'nature'],
  geography: ['place', 'sham', 'nature'],
};

/** Categories that are allowed to match FlagCDN country flags in general text */
const ALLOW_FLAGS_CATS = new Set([
  'geography', 'flags', 'kids-flags', 'bilad-al-sham', 'kids-sham', 'special-sham-nights',
  'food-world', 'kids-food', 'cars', 'global-brands', 'sports-misc', 'supermarket',
  'kids-emoji', 'funny-facts', 'funny-traps',
]);

/** Concrete real-world tags safe for Answer-only cross-domain rescue (e.g. a real animal/food/place Answer inside a movie/gaming category). */
const ANSWER_RESCUE_TAGS = ['animal', 'nature', 'food', 'place', 'sham', 'vehicle'];
const ANSWER_RESCUE_OBJ_IDS = new Set([
  'diamond', 'rainbow', 'sword_obj', 'obj_crystal_ball', 'obj_spinning_top',
  'obj_snowman', 'obj_backpack', 'snd_toothbrush', 'nat_thermometer', 'nat_pumice',
  'nat_mercury', 'nat_mars', 'nat_jupiter', 'saturn', 'sun_real', 'lightning_bolt',
]);

/** True when a Question asks "Who is the actor / author / director / composer who..." so Q should NOT consume the actor portrait before Answer! */
function isPersonRoleQuestion(q: string): boolean {
  return /(?:من هو|من هي|من هما|من|ما اسم)\s+(?:الممثل|الممثلة|الممثلتان|المخرج|المخرجة|مؤلف|المؤلف|الفنان|الفنانة|المغني|المغنية|الشاعر|الكاتب|صاحب هذه الأعمال)/.test(q);
}

/** True when a Question describes ingredients/clues to guess a dish/brand/fruit/animal (avoid showing a competing dish/ingredient on Q!). */
function isDescriptionGuessQuestion(q: string, catId?: string): boolean {
  if (!catId) return false;
  if (['food-world', 'kids-food', 'bilad-al-sham', 'kids-sham', 'ramadan-2026'].includes(catId)) {
    if (/^(?:ما اسم (?:هذه الأكلة|الأكلة|طبق|الشراب|الكعكة|الجبن|الجبنة|الخبز|الحلوى|المقبلات|المدرج الروماني)|ما هو الفرق بين الزبدة)/.test(q)) {
      return true;
    }
  }
  if (['supermarket', 'global-brands'].includes(catId)) {
    if (/ما اسم (?:المنتج|جبنة|أشهر ماركة)|ما هي (?:العلامة التجارية|الماركة)/.test(q)) {
      return true;
    }
  }
  if (catId === 'kids-garden' && /^(?:احزر (?:الفاكهة|الخضار)|أي جزء من أجزاء النبات|ما الجزء)/.test(q)) {
    return true;
  }
  if (catId === 'kids-animals' && /^احزر الحيوان/.test(q)) {
    return true;
  }
  if (catId === 'kids-superkitties' && /^ما اسم (?:الأخطبوط|الجرو|القطة البرية|الطائر)/.test(q)) {
    return true;
  }
  return false;
}

/** Riddles & language games: never match entity words inside the Question (prevents hints/distractions) */
const NO_QUESTION_WORD_MATCH_CATS = new Set([
  'brain-teasers-ar', 'brain-teasers-en', 'kids-riddles', 'kids-reverse', 'kids-colors',
  'kids-funny-riddles', 'funny-facts', 'funny-situations', 'funny-traps',
  'arabic-lang', 'english-lang', 'kalimat-arabia', 'kalimat-english', 'nahou-irab', 'sham-slang',
  'lego-dreamzzz',
]);

function safeCatFallbackRel(artKey?: string): string {
  if (!artKey) return 'cats/bilad_sham.jpg';
  if (NEW_FANDOM_LOCAL_FALLBACK[artKey]) return NEW_FANDOM_LOCAL_FALLBACK[artKey];
  const mapped = ALIAS_CAT_KEY[artKey] || artKey;
  return VALID_CAT_KEYS.has(mapped) ? `cats/${mapped}.jpg` : 'cats/custom.jpg';
}

function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

interface Candidate {
  url?: string;
  relPath: string;
  caption: string;
  score: number;
  idKey: string;
}

function sanitizeQuestionCaption(caption: string, answerText: string): string {
  const ansWords = answerText
    .toLowerCase()
    .replace(/[()«»"'،,.؟!—\-:]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !['في', 'من', 'على', 'إلى', 'عن', 'أو', 'مع', 'هذا', 'هذه', 'الذي', 'التي', 'رقم', 'مدينة', 'دولة', 'نادي', 'سورة', 'فيلم', 'مسلسل', 'سلسلة'].includes(w));
  const capLower = caption.toLowerCase();
  const leaks = ansWords.some((w) => capLower.includes(w));
  if (!leaks) return caption;
  const beforeDash = caption.split(/[—–-]/)[0]?.trim();
  if (beforeDash && beforeDash.length >= 3 && !ansWords.some((w) => beforeDash.toLowerCase().includes(w))) {
    return beforeDash;
  }
  return 'تلميح بصري للسؤال';
}

function isCountryNameInText(flagEntry: { nameAr: string; keywords: string[] }, textLower: string): boolean {
  const baseName = flagEntry.nameAr.replace(/\(.*?\)/g, '').trim().toLowerCase();
  if (baseName.length >= 3 && matchKeywordSafe(textLower, baseName)) return true;
  const parenMatch = flagEntry.nameAr.match(/\(([^)]+)\)/);
  if (parenMatch && parenMatch[1].trim().length >= 3 && matchKeywordSafe(textLower, parenMatch[1].trim().toLowerCase())) {
    return true;
  }
  const primaryKw = flagEntry.keywords[0]?.toLowerCase();
  if (primaryKw && matchKeywordSafe(textLower, primaryKw)) return true;
  const engKw = flagEntry.keywords.find((k) => /^[a-z ]{3,}$/i.test(k));
  if (engKw && matchKeywordSafe(textLower, engKw.toLowerCase())) return true;
  return false;
}

/** Normalizes image identity so 500px-Foo.jpg and 330px-Foo.jpg are recognized as the same photo! */
function canonicalImageKey(key?: string): string {
  if (!key) return '';
  return key.split('?')[0].replace(/\/\d+px-/, '/');
}

function matchEntryList(
  entries: Array<{ url?: string; relPath?: string; caption: string; tags: string[]; keywords: string[] }>,
  lower: string,
  forbidLower: string | null,
  forbiddenText: string | null,
  allowedTags: string[] | undefined,
  fallbackRel: string,
  excludeKey: string | undefined,
  baseBoost: number,
  out: Candidate[]
) {
  const canonExclude = canonicalImageKey(excludeKey);
  for (const entry of entries) {
    if (allowedTags && !entry.tags.some((t) => allowedTags.includes(t))) continue;

    let bestKwLen = 0;
    let matchedPrimary = false;
    let anyForbidMatch = false;
    const primaryKw = entry.keywords[0]?.toLowerCase() || '';
    const primaryInForbid = Boolean(forbidLower && primaryKw && matchKeywordSafe(forbidLower, primaryKw));

    for (let i = 0; i < entry.keywords.length; i++) {
      const k = entry.keywords[i].toLowerCase();
      if (forbidLower && matchKeywordSafe(forbidLower, k)) {
        anyForbidMatch = true;
      }
      if (matchKeywordSafe(lower, k)) {
        if (i === 0) matchedPrimary = true;
        if (k.length > bestKwLen) bestKwLen = k.length;
      }
    }

    // Strict anti-spoiler: if ANY keyword is in the Answer, reject unless it matched Q on its own primary subject
    // AND that primary subject is NOT in the Answer!
    const spoiled = anyForbidMatch && !(matchedPrimary && !primaryInForbid);
    if (bestKwLen > 0 && !spoiled) {
      const idKey = entry.url || entry.relPath || '';
      if (!idKey || canonicalImageKey(idKey) === canonExclude) continue;
      let score = bestKwLen * 10 + baseBoost;
      if (matchedPrimary) score += 20;
      const cap = forbiddenText ? sanitizeQuestionCaption(entry.caption, forbiddenText) : entry.caption;
      out.push({
        url: entry.url,
        relPath: entry.relPath || fallbackRel,
        caption: cap,
        score,
        idKey,
      });
    }
  }
}

function collectCandidates(
  searchText: string,
  forbiddenText: string | null,
  catId: string | undefined,
  fallbackRel: string,
  excludeKey?: string
): Candidate[] {
  const lower = searchText.toLowerCase();
  const forbidLower = forbiddenText ? forbiddenText.toLowerCase() : null;
  const allowedTags = catId ? STRICT_DOMAIN_TAGS[catId] : undefined;
  const out: Candidate[] = [];

  // 1. HIGHEST PRIORITY: 317 Official Movie Posters, Series Posters, Real Characters, Anime, Cartoons, Games & Arab Actors!
  matchEntryList(ENTERTAINMENT_PHOTOS, lower, forbidLower, forbiddenText, allowedTags, fallbackRel, excludeKey, 55, out);

  // 2. Bespoke local fandom scenes & iconic clues
  matchEntryList(BESPOKE_LOCAL_RULES, lower, forbidLower, forbiddenText, allowedTags, fallbackRel, excludeKey, 30, out);

  // 3. 477 Verified Wikimedia Commons real-world photos (landmarks, foods, cars, brands, animals, nature, music, Islamic)
  matchEntryList(WIKI_ENTITY_PHOTOS, lower, forbidLower, forbiddenText, allowedTags, fallbackRel, excludeKey, 15, out);

  // 4. Real 195+ FlagCDN country flags (ONLY in geography/world categories — NEVER hijacking movies/cartoons!)
  if (!catId || ALLOW_FLAGS_CATS.has(catId)) {
    const flagEntry = findCountryFlagInText(lower);
    if (flagEntry) {
      const flagSpoiled = forbidLower !== null && isCountryNameInText(flagEntry, forbidLower);
      const flagUrl = flagUrlForIso(flagEntry.iso);
      if (!flagSpoiled && flagUrl !== excludeKey) {
        out.push({
          url: flagUrl,
          relPath: fallbackRel,
          caption: `علم ${flagEntry.nameAr}`,
          score: 32,
          idKey: flagUrl,
        });
      }
    }
  }

  out.sort((a, b) => b.score - a.score);
  return out;
}

function pickFromNeutralPool(
  catId: string | undefined,
  seed: string,
  fallbackRel: string,
  excludeKey?: string
): ResolvedMedia | null {
  if (!catId || !NEUTRAL_CATEGORY_POOLS[catId]) return null;
  const pool = NEUTRAL_CATEGORY_POOLS[catId];
  const start = hashStr(seed) % pool.length;
  for (let offset = 0; offset < pool.length; offset++) {
    const item = pool[(start + offset) % pool.length];
    if (item.entId) {
      const e = ENT_BY_ID.get(item.entId);
      if (e && e.url !== excludeKey) {
        return { url: e.url, relPath: fallbackRel, caption: item.caption, isSpecific: true };
      }
    } else if (item.wikiId) {
      const w = WIKI_BY_ID.get(item.wikiId);
      if (w && w.url !== excludeKey) {
        return { url: w.url, relPath: fallbackRel, caption: item.caption, isSpecific: true };
      }
    } else if (item.localRel && item.localRel !== excludeKey) {
      return { relPath: item.localRel, caption: item.caption, isSpecific: true };
    }
  }
  return null;
}

/**
 * Resolves a realistic, NON-SPOILING photograph for the Question screen.
 * - NEVER shows a competing wrong movie/character/car/brand/dish/landmark!
 * - If the Question names a specific non-spoiling movie/character/subject, shows THAT exact real photo/poster.
 * - Otherwise shows a 100% neutral category backdrop!
 */
export function resolveQuestionPhoto(
  question: QuestionItem,
  category?: CategoryDefinition | null
): ResolvedMedia {
  const catId = category?.id;
  const fallbackRel = safeCatFallbackRel(category?.artKey);

  // Never spoil audio guessing games!
  if (question.soundKey || catId === 'khammen-sot') {
    return {
      relPath: 'cats/khammen_sot.jpg',
      caption: 'استمع جيداً وخمّن الصوت',
      isSpecific: false,
    };
  }

  // Flag identification categories: showing the exact real FlagCDN flag IS the visual question clue!
  if (catId === 'flags' || catId === 'kids-flags') {
    const isoFromEmoji = extractIsoFromFlagEmoji(`${question.visualBadge || ''} ${question.question}`);
    if (isoFromEmoji) {
      return {
        url: flagUrlForIso(isoFromEmoji),
        relPath: 'cats/flags.jpg',
        caption: 'تعرّف على هذا العلم',
        isSpecific: true,
      };
    }
    const flagEntry = findCountryFlagInText(`${question.question} ${question.answer}`);
    if (flagEntry) {
      return {
        url: flagUrlForIso(flagEntry.iso),
        relPath: 'cats/flags.jpg',
        caption: 'تعرّف على هذا العلم',
        isSpecific: true,
      };
    }
  }

  // Riddles, language games, actor/creator lookup questions, and description-guess questions:
  // display a clean neutral thematic photo on Q so the exact Answer reveals cleanly with ZERO competing clues!
  if (
    (catId && NO_QUESTION_WORD_MATCH_CATS.has(catId)) ||
    isPersonRoleQuestion(question.question) ||
    isDescriptionGuessQuestion(question.question, catId)
  ) {
    const poolPick = pickFromNeutralPool(catId, `${question.id}:q`, fallbackRel);
    if (poolPick) return poolPick;
  }

  const qText = `${question.question} ${question.quoteText || ''}`;
  const aText = question.answer;

  // Match ONLY an exact, non-spoiling subject explicitly referenced in the Question text!
  const candidates = collectCandidates(qText, aText, catId, fallbackRel);
  if (candidates.length > 0) {
    const best = candidates[0];
    return {
      url: best.url,
      relPath: best.relPath,
      caption: best.caption,
      isSpecific: true,
    };
  }

  // Neutral non-competing category backdrop (ZERO wrong answers reflected!)
  const poolPick = pickFromNeutralPool(catId, `${question.id}:q`, fallbackRel);
  if (poolPick) return poolPick;

  return {
    relPath: fallbackRel,
    caption: category?.name || 'سؤال الديوان',
    isSpecific: false,
  };
}

/** True when the Answer is a pure number, year, count, short quote, or explanatory phrase (NOT a named character/place/object). */
function isAbstractOrNumericAnswer(answer: string): boolean {
  const clean = answer.trim();
  if (/^\d/.test(clean) || /^["«“]/.test(clean)) return true;
  if (/^(نعم|لا|عام \d|رقم \d|الرقم \d|كل \d|سنة \d|الموسم|حوالي \d|رأى \d|لأن|لتسافر|منفصلان|أشقر|بيعت|لقطة|تتجمد|تحوّل|ضحّى|تمنى|حبسه|من مشاعر|أنه |أنها )/.test(clean)) {
    return true;
  }
  return false;
}

/** Collects concrete real-world Answer matches across animal/nature/food/place/vehicle + safe concrete objects. */
const NO_ANSWER_RESCUE_CATS = new Set([
  'sham-drama', 'special-bab-al-hara', 'supermarket', 'global-brands',
  'cars', 'sports-misc', 'ramadan-2026',
]);

function collectAnswerRescueCandidates(
  answerText: string,
  catId: string | undefined,
  questionText: string,
  fallbackRel: string,
  excludeKey?: string
): Candidate[] {
  if (catId && NO_ANSWER_RESCUE_CATS.has(catId)) return [];
  if (catId === 'video-games' && /الشركة أو الاستوديو/.test(questionText)) return [];
  const tags = catId === 'anime' ? ['food'] : ANSWER_RESCUE_TAGS;
  const lower = answerText.toLowerCase();
  const out: Candidate[] = [];
  matchEntryList(BESPOKE_LOCAL_RULES, lower, null, null, tags, fallbackRel, excludeKey, 30, out);
  const safeWiki = WIKI_ENTITY_PHOTOS.filter(
    (e) => e.tags.some((t) => tags.includes(t)) || (catId !== 'anime' && ANSWER_RESCUE_OBJ_IDS.has(e.id))
  );
  matchEntryList(safeWiki, lower, null, null, undefined, fallbackRel, excludeKey, 15, out);
  out.sort((a, b) => b.score - a.score);
  return out;
}

/**
 * Resolves an exact, specific realistic photograph / official movie poster / character image for the Answer screen.
 * - Guarantees Q !== A (0% duplicate Q/A photos).
 * - NEVER shows a wrong/unrelated movie, character, or competing item as fallback!
 */
export function resolveAnswerPhoto(
  question: QuestionItem,
  category?: CategoryDefinition | null,
  questionMedia?: ResolvedMedia | string
): ResolvedMedia {
  const catId = category?.id;
  const baseFallback = safeCatFallbackRel(category?.artKey);
  const qRelPath = typeof questionMedia === 'string' ? questionMedia : questionMedia?.relPath;
  const fallbackRel =
    baseFallback === qRelPath
      ? baseFallback === 'celebration-bg.jpg'
        ? 'hero-courtyard.jpg'
        : 'celebration-bg.jpg'
      : baseFallback;
  const excludeKey =
    typeof questionMedia === 'string'
      ? questionMedia
      : questionMedia?.url || questionMedia?.relPath;

  // 1. Exact soundKey real photo for "خمّن الصوت"
  if (question.soundKey && SOUND_KEY_TO_ENTITY[question.soundKey]) {
    const hit = SOUND_KEY_TO_ENTITY[question.soundKey];
    if (hit.wikiId) {
      const w = WIKI_BY_ID.get(hit.wikiId);
      if (w) return { url: w.url, relPath: fallbackRel, caption: hit.caption, isSpecific: true };
    }
    if (hit.localRel) {
      return { relPath: hit.localRel, caption: hit.caption, isSpecific: true };
    }
  }

  // 2. For Flags / Kids-Flags: reveal a REAL landmark/city photo of that exact country!
  if (catId === 'flags' || catId === 'kids-flags') {
    const iso =
      extractIsoFromFlagEmoji(`${question.visualBadge || ''} ${question.question}`) ||
      findCountryFlagInText(`${question.answer} ${question.question}`)?.iso;
    if (iso && COUNTRY_LANDMARK_BY_ISO.has(iso)) {
      const lmk = COUNTRY_LANDMARK_BY_ISO.get(iso)!;
      if (lmk.url !== excludeKey) {
        return { url: lmk.url, relPath: fallbackRel, caption: lmk.caption, isSpecific: true };
      }
    }
    const worldMap = WIKI_BY_ID.get('map_obj');
    if (worldMap && worldMap.url !== excludeKey) {
      return { url: worldMap.url, relPath: fallbackRel, caption: question.answer, isSpecific: true };
    }
  }

  // 3. HIGHEST PRIORITY: exact character/poster/entity match on the ANSWER itself (never explanation text, which can mention other entities!)
  const answerCandidates = collectCandidates(
    question.answer,
    null,
    catId,
    fallbackRel,
    excludeKey
  );
  if (answerCandidates.length > 0) {
    const best = answerCandidates[0];
    return {
      url: best.url,
      relPath: best.relPath,
      caption: best.caption,
      isSpecific: true,
    };
  }

  // 4. Answer-only Country Flag / Landmark check (works even if a movie/fandom/kids Answer IS a real country like Germany, England, Australia, Lebanon!)
  const ansFlag = findCountryFlagInText(question.answer);
  if (ansFlag) {
    const flagUrl = flagUrlForIso(ansFlag.iso);
    if (canonicalImageKey(flagUrl) !== canonicalImageKey(excludeKey)) {
      return { url: flagUrl, relPath: fallbackRel, caption: `علم ${ansFlag.nameAr}`, isSpecific: true };
    }
    const lmk = COUNTRY_LANDMARK_BY_ISO.get(ansFlag.iso);
    if (lmk && canonicalImageKey(lmk.url) !== canonicalImageKey(excludeKey)) {
      return { url: lmk.url, relPath: fallbackRel, caption: lmk.caption, isSpecific: true };
    }
  }

  // 4b. Answer-only concrete real-world rescue (e.g. "القطة" in Minecraft, "التفاح الأحمر" in Death Note, "الرامن" in Naruto,
  // "فأر"/"سيارة"/"شيكاغو" in That's So Raven, "دادلي (الدجاجة)"/"سياتل" in Zack & Cody, "الصحراء"/"الكهوف" in Kids Animals!)
  if (!catId || !NO_QUESTION_WORD_MATCH_CATS.has(catId) || catId === 'funny-facts' || catId === 'funny-traps') {
    const rescueCandidates = collectAnswerRescueCandidates(question.answer, catId, question.question, fallbackRel, excludeKey);
    if (rescueCandidates.length > 0) {
      const best = rescueCandidates[0];
      return {
        url: best.url,
        relPath: best.relPath,
        caption: best.caption,
        isSpecific: true,
      };
    }
  }

  // 5. ONLY when the Answer is numeric/year/quote/count/abstract phrase (NEVER a named character/place/object!):
  // show the Question's exact subject if different from Q!
  if (isAbstractOrNumericAnswer(question.answer)) {
    const qSubjectCandidates = collectCandidates(
      `${question.question} ${question.answer}`,
      null,
      catId,
      fallbackRel,
      excludeKey
    );
    if (qSubjectCandidates.length > 0) {
      const best = qSubjectCandidates[0];
      return {
        url: best.url,
        relPath: best.relPath,
        caption: best.caption,
        isSpecific: true,
      };
    }
  }

  // 6. Clean neutral category backdrop (NEVER a random competing entity!)
  const poolPick = pickFromNeutralPool(catId, `${question.id}:ans`, fallbackRel, excludeKey);
  if (poolPick) return poolPick;

  if (fallbackRel !== excludeKey) {
    return {
      relPath: fallbackRel,
      caption: category?.name || 'الإجابة الصحيحة',
      isSpecific: false,
    };
  }

  return {
    relPath: 'celebration-bg.jpg',
    caption: question.answer,
    isSpecific: false,
  };
}
