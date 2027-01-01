import type { CategoryDefinition, QuestionItem } from '../types/game';
import {
  extractIsoFromFlagEmoji,
  findCountryFlagInText,
  flagUrlForIso,
  matchKeywordSafe,
} from '../data/countryFlags';
import { WIKI_ENTITY_PHOTOS } from '../data/entityPhotos';

export interface ResolvedMedia {
  /** Direct external URL (Wikimedia Commons / FlagCDN) when matched */
  url?: string;
  /** Local image path under public/images/ (primary when url is absent, or automatic offline fallback!) */
  relPath: string;
  /** Human-readable Arabic caption */
  caption: string;
  /** True when matched to a specific entity/scene/flag rather than generic category fallback */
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
  harry_potter: 'fandoms/hp_great_hall.jpg',
  kpop_dh: 'fandoms/kpop_huntrx_stage.jpg',
  ninjago: 'fandoms/ninjago_monastery.jpg',
  raven: 'fandoms/raven_fashion_studio.jpg',
  zack_cody: 'fandoms/zack_tipton_lobby.jpg',
};

/**
 * 35 Bespoke Local Realistic Fandom Photos + Key Local Clues
 * Gives Marvel, Harry Potter, LOTR, Ninjago, K-Pop Demon Hunters, That's So Raven & Zack & Cody
 * rich scene-by-scene & artifact-by-artifact realistic visuals!
 */
const BESPOKE_LOCAL_RULES: LocalPhotoRule[] = [
  // ---- MARVEL (12 bespoke scenes + clues!) ----
  { relPath: 'fandoms/marvel_stark_tower.jpg', caption: 'برج ستارك — عالم مارفل', tags: ['marvel'], keywords: ['توني ستارك', 'ستارك', 'جارفيس', 'فرايدي', 'إيديث', 'ألترون', 'فيرونيكا', 'أوباديا', 'هوارد ستارك', 'بيبر بوتس', 'نيويورك', 'شيلد', 'نيك فيوري', 'mark 85', 'stark', 'ultron', 'jarvis', 'friday', 'shield', 'iron man'] },
  { relPath: 'fandoms/marvel_wakanda.jpg', caption: 'مملكة واكاندا المتطورة', tags: ['marvel'], keywords: ['واكاندا', 'بلاك بانثر', 'تي تشالا', 'شوري', 'كيلمونغر', 'الفيبرانيوم', 'العشبة القلبية', 'wakanda', 'black panther', 'vibranium', 'killmonger'] },
  { relPath: 'fandoms/marvel_asgard.jpg', caption: 'مملكة أسغارد وجسر البايفروست', tags: ['marvel'], keywords: ['أسغارد', 'ثور', 'لوكي', 'أودين', 'هيلا', 'البايفروست', 'هايمدال', 'نيدافيلير', 'إيتري', 'الأورو', 'ساكار', 'غور', 'ستورمبريكر', 'asgard', 'ragnarok', 'bifrost', 'hela', 'loki'] },
  { relPath: 'fandoms/marvel_infinity_stones.jpg', caption: 'الأحجار الأبدية وقفاز ثانوس', tags: ['marvel'], keywords: ['ثانوس', 'الأحجار الأبدية', 'حجر', 'فورمير', 'تيتان', 'إيبوني ماو', 'الأيثر', 'التيسراكت', 'endgame', 'infinity', 'thanos', '14,000,605', '3000'] },
  { relPath: 'fandoms/marvel_sanctum.jpg', caption: 'المعبد السحري — دكتور سترينج', tags: ['marvel'], keywords: ['دكتور سترينج', 'ستيفن سترينج', 'كامار-تاج', 'أغاموتو', 'دورمامو', 'الداركهولد', 'واندا', 'سكارليت ويتش', 'أغاثا', 'doctor strange', 'wandavision', 'scarlet witch', 'darkhold'] },
  { relPath: 'fandoms/marvel_web_nyc.jpg', caption: 'نيويورك — عالم سبايدرمان', tags: ['marvel'], keywords: ['سبايدرمان', 'بيتر باركر', 'كوينز', 'العفريت الأخضر', 'أوكتافيوس', 'ميستيريو', 'النسر', 'فينوم', 'ديرديفيل', 'هيلز كيتشن', 'no way home', 'homecoming', 'far from home', 'spider-man'] },
  { relPath: 'fandoms/marvel_quantum.jpg', caption: 'عالم الكم والمجرة — مارفل', tags: ['marvel'], keywords: ['آنت-مان', 'سكوت لانغ', 'عالم الكم', 'بيم', 'حراس المجرة', 'ستار لورد', 'بيتر كويل', 'روكيت', 'غروت', 'غامورا', 'نيبيولا', 'يوندو', 'إيغو', 'نووير', 'تاسرفيس', 'غالاكتوس', 'سيلفر سيرفر', 'tva', 'غوس', 'كابتن مارفل', 'quantum', 'guardians', 'groot'] },
  { relPath: 'fandoms/marvel_shawarma.jpg', caption: 'الأفنجرز — الشاورما والمعارك', tags: ['marvel'], keywords: ['الشاورما', 'المنتقمون', 'الأفنجرز', 'هايدرا', 'جندي الشتاء', 'باكي', 'سوكوفيا', 'فيجن', 'هوك آي', 'بلاك ويدو', 'الأرملة السوداء', 'هالك', 'غاما', 'بروس بانر', 'وولفرين', 'الأدامانتيوم', 'ديدبول', 'إكس-من', 'ماغنيتو', 'دكتور دوم', 'شانغ تشي', 'الحلقات العشر', 'مون نايت', 'زيمو', 'ريد سكال', 'فالكون', 'سام ويلسون', 'shawarma', 'avengers', 'civil war', 'hydra'] },
  { relPath: 'clues/ironman_mask.jpg', caption: 'خوذة آيرون مان (Iron Man)', tags: ['marvel'], keywords: ['آيرون مان', 'الرجل الحديدي', 'iron man'] },
  { relPath: 'clues/spiderman_mask.jpg', caption: 'قناع سبايدرمان (Spider-Man)', tags: ['marvel'], keywords: ['سبايدرمان', 'الرجل العنكبوت', 'spider-man', 'spiderman'] },
  { relPath: 'clues/captain_shield.jpg', caption: 'درع كابتن أمريكا (Vibranium)', tags: ['marvel'], keywords: ['كابتن أمريكا', 'ستيف روجرز', 'captain america'] },
  { relPath: 'clues/thor_hammer.jpg', caption: 'مطرقة ثور الأسطورية (ميولنير)', tags: ['marvel'], keywords: ['ميولنير', 'مطرقة ثور', 'ثور', 'mjolnir', 'thor'] },

  // ---- HARRY POTTER (7 bespoke scenes!) ----
  { relPath: 'fandoms/hp_hogwarts_express.jpg', caption: 'قطار هوغوورتس — الرصيف 9¾', tags: ['hp'], keywords: ['قطار', 'الرصيف', 'كينغز كروس', 'هوغسميد', 'بتربير', 'هاغريد', 'فلافي', 'حجر الفلاسفة', 'نيكولاس فلاميل', 'platform'] },
  { relPath: 'fandoms/hp_great_hall.jpg', caption: 'القاعة الكبرى في هوغوورتس', tags: ['hp'], keywords: ['هوغوورتس', 'دمبلدور', 'معركة هوغوورتس', 'بيلاتريكس', 'مولي ويزلي', 'نيفيل', 'جيني', 'فريد وجورج', 'منازل', 'ألباس', 'شطرنج', 'الأمير الهجين', 'سناب', 'hogwarts'] },
  { relPath: 'fandoms/hp_sorting_hat.jpg', caption: 'قبعة التنسيق ومنازل هوغوورتس', tags: ['hp'], keywords: ['قبعة التنسيق', 'غريفندور', 'سليذرين', 'رافنكلو', 'هافلباف', 'مالفوي', 'دراكو', 'أمبريدج', 'جيش دمبلدور', 'غرفة المتطلبات', 'لونا', 'sorting hat', 'gryffindor'] },
  { relPath: 'fandoms/hp_diagon_alley.jpg', caption: 'حارة دياغون وبنك غرينغوتس', tags: ['hp'], keywords: ['حارة دياغون', 'غرينغوتس', 'الموغلز', 'دوبي', 'أزكابان', 'الدمنتورات', 'سيريوس بلاك', 'غريمولد', 'تنين', 'أبيرفورث', 'ميرتل', 'diagon alley', 'gringotts', 'azkaban', 'dobby'] },
  { relPath: 'fandoms/hp_wands_shop.jpg', caption: 'عصي أوليفاندر والتعويذات السحرية', tags: ['hp'], keywords: ['عصا', 'أوليفاندر', 'الإلدر', 'تعويذة', 'وينغارديوم', 'لوموس', 'إكسبليارموس', 'أفادا', 'كروشيو', 'إمبيريو', 'سيكتومسيمبرا', 'أوبليفييت', 'هوركروكس', 'الهوركروكسات', 'مقدسات الموت', 'فولدمورت', 'توم ريدل', 'ناغيني', 'كويريل', 'ندبة', 'إكسير', 'فيليكس', 'جرعة', 'ماندريك', 'wand', 'horcrux', 'voldemort'] },
  { relPath: 'fandoms/hp_patronus_stag.jpg', caption: 'تعويذة الباترونوس والغابة المحرمة', tags: ['hp'], keywords: ['باترونوم', 'باترونوس', 'خريطة النهّابين', 'النهّابين', 'محوّل الزمن', 'بيتيغرو', 'سكابرز', 'لوبين', 'مستذئب', 'بكبيك', 'ثيسترالز', 'باسيليسك', 'حجرة الأسرار', 'أراغوغ', 'الكويدتش', 'السنيتش', 'دورة السحرة', 'سيدريك', 'مودي', 'فوكس', 'عنقاء', 'patronus', 'marauder', 'quidditch', 'snitch'] },
  { relPath: 'clues/castle.jpg', caption: 'قلعة هوغوورتس الأثرية', tags: ['hp'], keywords: ['قلعة هوغوورتس', 'السحر', 'ساحر'] },

  // ---- LORD OF THE RINGS (7 bespoke scenes!) ----
  { relPath: 'fandoms/lotr_shire.jpg', caption: 'المقاطعة (The Shire) — أرض الهوبيت', tags: ['lotr'], keywords: ['المقاطعة', 'هوبيت', 'فرودو', 'سام', 'بيلبو', 'ميري', 'بيبين', 'shire', 'frodo', 'hobbit', 'bilbo'] },
  { relPath: 'fandoms/lotr_rivendell.jpg', caption: 'ريفنديل — وادي الإلف', tags: ['lotr'], keywords: ['ريفنديل', 'رفقة الخاتم', 'إلروند', 'آروين', 'ليغولاس', 'غالادريل', 'لوثلورين', 'إلف', 'rivendell', 'fellowship', 'legolas', 'elf'] },
  { relPath: 'fandoms/lotr_moria.jpg', caption: 'مناجم موريا والبالروغ', tags: ['lotr'], keywords: ['موريا', 'ميلون', 'بالروغ', 'غيملي', 'أقزام', 'غاندالف', 'moria', 'mellon', 'balrog', 'gimli', 'gandalf'] },
  { relPath: 'fandoms/lotr_helms_deep.jpg', caption: 'قلعة هلمز ديب وروهان', tags: ['lotr'], keywords: ['هلمز ديب', 'روهان', 'ثيودين', 'إيوين', 'البرجين', 'سارومان', 'أيزنغارد', 'إنت', 'أشجار', 'أوروك', 'helm', 'rohan', 'two towers', 'saruman'] },
  { relPath: 'fandoms/lotr_minas_tirith.jpg', caption: 'ميناس تيريث — المدينة البيضاء', tags: ['lotr'], keywords: ['ميناس تيريث', 'غوندور', 'أراغورن', 'أندوريل', 'نارسيل', 'بورومير', 'فارامير', 'عودة الملك', 'النازغول', 'minas tirith', 'gondor', 'aragorn', 'anduril'] },
  { relPath: 'fandoms/lotr_mount_doom.jpg', caption: 'جبل الهلاك وموردور', tags: ['lotr'], keywords: ['موردور', 'جبل الهلاك', 'ساورون', 'غولوم', 'سميغول', 'شيلوب', 'البوابة السوداء', 'mordor', 'mount doom', 'sauron', 'gollum'] },
  { relPath: 'clues/the_one_ring.jpg', caption: 'الخاتم الأوحد (The One Ring)', tags: ['lotr'], keywords: ['الخاتم الأوحد', 'الخاتم', 'سيد الخواتم', 'the one ring', 'lotr'] },

  // ---- NINJAGO (5 bespoke scenes!) ----
  { relPath: 'fandoms/ninjago_monastery.jpg', caption: 'دير السبينجيتسو — نينجاغو', tags: ['ninjago'], keywords: ['دير السبينجيتسو', 'المعلم وو', 'سبينجيتسو', 'إيرجيتسو', 'زين', 'كول', 'جاي', 'كاي', 'نيا', 'داريث', 'بيكسال', 'جوليان', 'الإمكانات الكاملة', 'ساموراي', 'monastery', 'spinjitzu', 'wu'] },
  { relPath: 'fandoms/ninjago_bounty.jpg', caption: 'سفينة القدر (Destiny\'s Bounty)', tags: ['ninjago'], keywords: ['سفينة القدر', 'ديستنيز باونتي', 'ناداخان', 'skybound', 'seabound', 'وجيرا', 'كالمار', 'قراصنة', 'تايرا', 'bounty', 'nadakhan'] },
  { relPath: 'fandoms/ninjago_weapons.jpg', caption: 'الأسلحة الذهبية الأربعة', tags: ['ninjago'], keywords: ['الأسلحة الذهبية', 'سيف النار', 'نونشاكو', 'منجل', 'شوريكين', 'كروكس', 'أكرونيكس', 'الزمن', 'تشين', 'سكايلور', 'الكريستالي', 'القمم الذهبية', 'golden weapons', 'chen'] },
  { relPath: 'fandoms/ninjago_dragon.jpg', caption: 'النينجا الأخضر والتنين الذهبي', tags: ['ninjago'], keywords: ['لويد', 'النينجا الأخضر', 'النينجا الذهبي', 'غارمادون', 'الأوفرلورد', 'مورو', 'الأوني', 'أوميغا', 'فيرستبورن', 'آرين', 'سورا', 'ريو', 'dragons rising', 'ميساكو', 'التنين', 'lloyd', 'garmadon', 'morro'] },
  { relPath: 'fandoms/ninjago_serpentine.jpg', caption: 'قبائل السيربنتين والمعبد القديم', tags: ['ninjago'], keywords: ['سيربنتين', 'السيربنتين', 'بايثور', 'المفترس العظيم', 'أسفيرا', 'أناكوندراي', 'هايبنوبراي', 'هارومي', 'أبناء غارمادون', 'الجمجمة', 'فانجيليس', 'برايم إمباير', 'ساموكاي', 'أكيتا', 'serpentine', 'pythor', 'harumi'] },

  // ---- K-POP DEMON HUNTERS (5 bespoke scenes!) ----
  { relPath: 'fandoms/kpop_huntrx_stage.jpg', caption: 'مسرح فرقة HUNTR/X — K-Pop', tags: ['kpop'], keywords: ['هانتريكس', 'رومي', 'ميرا', 'زوي', 'golden', 'takedown', 'how it\'s done', 'what it sounds like', 'بوبي', 'صن لايت', 'سوني', 'نتفليكس', 'huntr/x', 'rumi', 'mira', 'zoey'] },
  { relPath: 'fandoms/kpop_honmoon.jpg', caption: 'حاجز الهونمون الذهبي السحري', tags: ['kpop'], keywords: ['هونمون', 'الحاجز', 'free', 'معجبين', 'غناء', 'صوت', 'honmoon', 'sing-along'] },
  { relPath: 'fandoms/kpop_saja_stage.jpg', caption: 'مسرح فرقة Saja Boys الشياطين', tags: ['kpop'], keywords: ['ساجا بويز', 'جينو', 'آبي', 'رومانس', 'ميستري', 'بيبي', 'غوي-ما', 'your idol', 'soda pop', 'شياطين', 'saja', 'jinu', 'gwi-ma'] },
  { relPath: 'fandoms/kpop_korean_tiger.jpg', caption: 'ديربي وسوسي — الفن الشعبي الكوري', tags: ['kpop'], keywords: ['ديربي', 'سوسي', 'مينهوا', 'عقعق', 'نمر', 'سيلين', 'هيلر هان', 'ماغي كانغ', 'derpy', 'sussie', 'minhwa', 'celine'] },
  { relPath: 'fandoms/kpop_energy_sword.jpg', caption: 'أسلحة صائدات الشياطين المتوهجة', tags: ['kpop'], keywords: ['سيف', 'رمح', 'خناجر', 'علامات', 'أنماط', 'نصف شيطانة', 'تضحية', 'sain-geom', 'gok-do'] },

  // ---- THAT'S SO RAVEN (3 bespoke scenes!) ----
  { relPath: 'fandoms/raven_fashion_studio.jpg', caption: 'استوديو تصميم الأزياء — رايفن', tags: ['raven'], keywords: ['أزياء', 'مصممة', 'دونا كابونا', 'تنكّر', 'فستان', 'ألانا', 'بيانكا', 'تيفاني', 'مسابقة', 'متجر', 'fashion', 'donna'] },
  { relPath: 'fandoms/raven_chill_grill.jpg', caption: 'مطعم The Chill Grill وثانوية بايسايد', tags: ['raven'], keywords: ['تشيل غريل', 'فيكتور', 'تانيا', 'كوري', 'إيدي', 'تشيلسي', 'بايسايد', 'ستانلي', 'رودريغيز', 'ويليام', 'لاري', 'ليونيل', 'ديفون', 'بويز إن موشن', 'chill grill', 'bayside', 'cory', 'eddie', 'chelsea'] },
  { relPath: 'fandoms/raven_vision_glow.jpg', caption: 'الرؤية المستقبلية — Oh Snap!', tags: ['raven'], keywords: ['رؤية', 'رؤى', 'المستقبل', 'oh snap', 'فيفيان', 'بوكر', 'نيا', 'raven\'s home', '100 حلقة', 'ديزني', 'visions'] },

  // ---- ZACK & CODY (2 bespoke scenes!) ----
  { relPath: 'fandoms/zack_tipton_lobby.jpg', caption: 'ردهة فندق تيبتون — Zack & Cody', tags: ['zack'], keywords: ['تيبتون', 'موسبي', 'ردهة', 'الجناح 2330', 'إستيبان', 'آروين', 'موريل', 'كاري', 'إيفانا', '613', 'prndl', 'سبنسر', 'كيرت', 'زاك', 'كودي', 'tipton', 'moseby', 'esteban', 'arwin'] },
  { relPath: 'fandoms/zack_candy_counter.jpg', caption: 'كشك الحلوى ولندن ومادي — تيبتون', tags: ['zack'], keywords: ['مادي', 'لندن تيبتون', 'ياي مي', 'كشك الحلوى', 'دادلي', 'بيلي', 'وودي', 'ماركوس', 'توتويلر', 'لانس', 'نيا موسبي', 'باولو', 'مايا', 'maddie', 'london tipton', 'yay me', 'bailey', 'woody'] },

  // ---- CLASSIC LOCAL CLUES (Cartoons, Gaming, Brands, Sports) ----
  { relPath: 'clues/spongebob.jpg', caption: 'سبونج بوب (SpongeBob)', tags: ['cartoon'], keywords: ['سبونج بوب', 'بسيط', 'شفيق', 'مقرمش', 'spongebob'] },
  { relPath: 'clues/minion.jpg', caption: 'المينيونز (Minions)', tags: ['cartoon'], keywords: ['مينيون', 'مينيونز', 'minion'] },
  { relPath: 'clues/pikachu.jpg', caption: 'بيكاتشو (Pikachu)', tags: ['anime', 'cartoon'], keywords: ['بيكاتشو', 'pikachu'] },
  { relPath: 'clues/pokeball.jpg', caption: 'بوكيمون (Pokémon)', tags: ['anime', 'gaming'], keywords: ['بوكيمون', 'pokemon', 'pokeball'] },
  { relPath: 'clues/creeper.jpg', caption: 'ماينكرافت — الكريبر (Minecraft)', tags: ['gaming'], keywords: ['ماينكرافت', 'كريبر', 'النيذرايت', 'النذر', 'إندر', 'ستيف', 'minecraft', 'creeper'] },
  { relPath: 'clues/controller.jpg', caption: 'ألعاب الفيديو والتحكم', tags: ['gaming'], keywords: ['روبلوكس', 'روبوكس', 'فورتنايت', 'أمونغ أس', 'صب واي', 'فيفا', 'روكيت ليغ', 'ببجي', 'gta', 'counter-strike', 'elden ring', 'god of war', 'fortnite', 'roblox', 'pubg', 'among us'] },
  { relPath: 'clues/google_g.jpg', caption: 'جوجل (Google)', tags: ['brand'], keywords: ['جوجل', 'غوغل', 'أندرويد', 'كروم', 'google'] },
  { relPath: 'clues/youtube_logo.jpg', caption: 'يوتيوب (YouTube)', tags: ['brand'], keywords: ['يوتيوب', 'youtube'] },
  { relPath: 'clues/ikea_logo.jpg', caption: 'إيكيا (IKEA)', tags: ['brand'], keywords: ['إيكيا', 'ايكيا', 'ikea'] },
  { relPath: 'clues/mastercard.jpg', caption: 'ماستركارد (Mastercard)', tags: ['brand'], keywords: ['ماستركارد', 'فيزا', 'بطاقة', 'mastercard'] },
  { relPath: 'clues/olympic_rings.jpg', caption: 'الألعاب الأولمبية', tags: ['sport'], keywords: ['أولمبي', 'أولمبياد', 'الأولمبية', 'ميدالية', 'olympic'] },
  { relPath: 'clues/rubiks_cube.jpg', caption: 'مكعب روبيك وألعاب الذكاء', tags: ['puzzle'], keywords: ['روبيك', 'مكعب', 'أضلاع', 'سداسي', 'ثلاثي الأبعاد', 'rubik'] },
  { relPath: 'clues/chess_puzzle.jpg', caption: 'الشطرنج والتفكير الاستراتيجي', tags: ['puzzle', 'sport'], keywords: ['شطرنج', 'الشطرنج', 'لغز', 'النمط', 'التسلسل', 'chess'] },
  { relPath: 'clues/grocery_cart.jpg', caption: 'رفوف السوبر ماركت', tags: ['market'], keywords: ['سوبر ماركت', 'بنده', 'العثيم', 'الدانوب', 'التميمي', 'بقالة', 'ديمة', 'قودي', 'حلواني', 'باجة', 'العلالي', 'كودرد', 'كينزا', 'ميموريز', 'فيمتو', 'تونو', 'سيزر', 'supermarket'] },
  { relPath: 'clues/dallah.jpg', caption: 'دلّة القهوة العربية والضيافة الشامية', tags: ['sham'], keywords: ['دلّة', 'دلة', 'فنجان', 'هيل', 'ضيافة', 'مثل شامي', 'شامية'] },
  { relPath: 'clues/fanous.jpg', caption: 'فانوس رمضان المضيء', tags: ['islamic'], keywords: ['فانوس', 'رمضانيات', 'رمضان'] },
  { relPath: 'clues/donut.jpg', caption: 'الدونات والحلويات', tags: ['food'], keywords: ['دونات', 'donut', '🍩'] },
  { relPath: 'clues/pineapple.jpg', caption: 'الأناناس', tags: ['nature'], keywords: ['أناناس', 'الأناناس', 'pineapple', '🍍'] },
  { relPath: 'clues/ladybug.jpg', caption: 'الدعسوقة (Ladybug)', tags: ['animal', 'cartoon'], keywords: ['دعسوقة', 'الدعسوقة', 'ميراكولوس', 'تيكي', 'مارينيت', 'ladybug', '🐞'] },
  { relPath: 'clues/basketball.jpg', caption: 'كرة السلة', tags: ['sport'], keywords: ['كرة السلة', 'السلة', 'سلام دانك', 'basketball', '🏀'] },
  { relPath: 'clues/soccer_ball.jpg', caption: 'كرة القدم', tags: ['football'], keywords: ['كرة القدم', 'هاتريك', 'هدف', 'مرمى', 'الكابتن ماجد', 'football', 'soccer', '⚽'] },
  { relPath: 'clues/piano_keys.jpg', caption: 'البيانو والمفاتيح الموسيقية', tags: ['music'], keywords: ['بيانو', 'البيانو', 'piano'] },
  { relPath: 'clues/traffic_light.jpg', caption: 'إشارة المرور', tags: ['vehicle'], keywords: ['إشارة المرور', 'إشارات المرور', 'traffic light', '🚦'] },
];

/** Exact SoundKey -> Verified Real Wikimedia/Local Photo for "خمّن الصوت" Answers! */
const SOUND_KEY_TO_ENTITY: Record<string, { wikiId?: string; localRel?: string; caption: string }> = {
  nokia_tune: { wikiId: 'nokia_phone', caption: 'هاتف نوكيا الكلاسيكي' },
  police_siren: { wikiId: 'police_car', caption: 'سيارة الشرطة' },
  police: { wikiId: 'police_car', caption: 'سيارة الشرطة' },
  pink_panther: { wikiId: 'leopard', caption: 'النمر الوردي (The Pink Panther)' },
  jaws_theme: { wikiId: 'shark', caption: 'القرش — فيلم الفك المفترس (Jaws)' },
  morse_sos: { wikiId: 'morse_key', caption: 'جهاز التلغراف وشفرة مورس SOS' },
  harry_potter: { localRel: 'fandoms/hp_hogwarts_express.jpg', caption: 'عالم هاري بوتر (Hedwig\'s Theme)' },
  ambulance: { wikiId: 'ambulance', caption: 'سيارة الإسعاف' },
  ambulance_siren: { wikiId: 'ambulance', caption: 'سيارة الإسعاف' },
  heartbeat: { wikiId: 'ecg_heart', caption: 'نبضات القلب' },
  alarm: { wikiId: 'clock', caption: 'ساعة المنبّه' },
  alarm_clock: { wikiId: 'clock', caption: 'ساعة المنبّه' },
  clock_tick: { wikiId: 'clock', caption: 'تكات الساعة' },
  doorbell: { wikiId: 'door_obj', caption: 'جرس الباب' },
  knock: { wikiId: 'door_obj', caption: 'طرق الباب' },
  whistle: { wikiId: 'whistle_obj', caption: 'صافرة الحكم' },
  referee_whistle: { wikiId: 'whistle_obj', caption: 'صافرة حكم المباراة' },
  phone: { wikiId: 'telephone', caption: 'رنين الهاتف الأرضي' },
  phone_ring: { wikiId: 'telephone', caption: 'رنين الهاتف الأرضي' },
  busy_signal: { wikiId: 'telephone', caption: 'الخط مشغول — الهاتف' },
  car_horn: { wikiId: 'ferrari_real', caption: 'زمور السيارة' },
  bird: { wikiId: 'parrot', caption: 'تغريد العصافير' },
  birds: { wikiId: 'parrot', caption: 'زقزقة العصافير' },
  bird_chirp: { wikiId: 'parrot', caption: 'زقزقة وتغريد العصافير' },
  cat: { wikiId: 'cat', caption: 'مواء القطة' },
  cat_meow: { wikiId: 'cat', caption: 'مواء القطة' },
  dog: { wikiId: 'dog', caption: 'نباح الكلب' },
  lion: { wikiId: 'lion', caption: 'زئير الأسد' },
  cow: { wikiId: 'cow', caption: 'خوار البقرة' },
  rooster: { wikiId: 'rooster', caption: 'صياح الديك' },
  wolf: { wikiId: 'wolf', caption: 'عواء الذئب' },
  frog: { wikiId: 'frog', caption: 'نقيق الضفدع' },
  duck: { wikiId: 'duck', caption: 'صوت البطة' },
  owl: { wikiId: 'owl', caption: 'صوت البومة' },
  cricket: { wikiId: 'cricket_bug', caption: 'صرصور الليل' },
  happy_birthday: { wikiId: 'birthday_cake', caption: 'كعكة عيد الميلاد' },
  coin: { wikiId: 'coin_gold', caption: 'عملة ألعاب الفيديو الذهبية' },
  mario_coin: { wikiId: 'coin_gold', caption: 'عملة سوبر ماريو الذهبية' },
  mario_theme: { wikiId: 'nintendo_switch', caption: 'سوبر ماريو — نينتندو' },
  super_mario_theme: { wikiId: 'nintendo_switch', caption: 'لحن سوبر ماريو — نينتندو' },
  mario_jump: { wikiId: 'nintendo_switch', caption: 'قفزة ألعاب الفيديو الكلاسيكية' },
  retro_jump: { wikiId: 'arcade', caption: 'قفزة ألعاب الفيديو الكلاسيكية (Retro)' },
  retro_gameover: { wikiId: 'arcade', caption: 'نهاية اللعبة (Game Over)' },
  game_over: { wikiId: 'arcade', caption: 'نهاية اللعبة (Game Over)' },
  tetris: { wikiId: 'arcade', caption: 'لعبة تتريس الكلاسيكية' },
  tetris_theme: { wikiId: 'arcade', caption: 'لحن لعبة تتريس (Tetris)' },
  twinkle: { wikiId: 'telescope', caption: 'أغنية النجوم (Twinkle Twinkle)' },
  twinkle_star: { wikiId: 'telescope', caption: 'أغنية النجوم (Twinkle Twinkle Little Star)' },
  microwave: { wikiId: 'microwave', caption: 'فرن الميكروويف' },
  microwave_beep: { wikiId: 'microwave', caption: 'جرس فرن الميكروويف' },
  laser: { wikiId: 'star_wars', caption: 'شعاع الليزر — حرب النجوم' },
  laser_blaster: { wikiId: 'star_wars', caption: 'شعاع الليزر الفضائي' },
  darth_vader: { wikiId: 'star_wars', caption: 'دارث فيدر — حرب النجوم' },
  imperial_march: { wikiId: 'star_wars', caption: 'المسيرة الإمبراطورية — Star Wars' },
  ufo_spaceship: { wikiId: 'space_rocket', caption: 'مركبة فضائية (UFO)' },
  boxing_bell: { wikiId: 'boxing_ring', caption: 'جرس حلبة الملاكمة' },
  train: { wikiId: 'shinkansen', caption: 'صفارة القطار' },
  train_horn: { wikiId: 'shinkansen', caption: 'بوق القطار' },
  ship_horn: { wikiId: 'cruise_ship', caption: 'بوق السفينة' },
  airplane: { wikiId: 'airplane', caption: 'إقلاع الطائرة' },
  sonar: { wikiId: 'submarine', caption: 'سونار الغواصة تحت الماء' },
  sonar_ping: { wikiId: 'submarine', caption: 'نبض سونار الغواصة' },
  beethoven: { wikiId: 'beethoven', caption: 'السيمفونية الخامسة — بيتهوفن' },
  beethoven_5: { wikiId: 'beethoven', caption: 'السيمفونية الخامسة — بيتهوفن' },
  fur_elise: { wikiId: 'beethoven', caption: 'مقطوعة فور إليز — بيتهوفن' },
  wedding: { wikiId: 'wedding_arch', caption: 'موسيقى الزفاف والزفة' },
  wedding_march: { wikiId: 'wedding_arch', caption: 'موسيقى الزفاف (Wedding March)' },
  piano: { localRel: 'clues/piano_keys.jpg', caption: 'عزف البيانو' },
  piano_scale: { localRel: 'clues/piano_keys.jpg', caption: 'السلم الموسيقي على البيانو' },
  oud: { wikiId: 'oud_inst', caption: 'عزف العود الشرقي' },
  oriental_hijaz: { wikiId: 'oud_inst', caption: 'مقام الحجاز الشرقي — العود' },
  darbuka: { wikiId: 'darbuka', caption: 'إيقاع الطبلة' },
  violin: { wikiId: 'violin_inst', caption: 'عزف الكمان' },
  mission_impossible: { wikiId: 'camera_obj', caption: 'موسيقى Mission: Impossible' },
  bell: { wikiId: 'bell_obj', caption: 'رنين الجرس' },
  church_bells: { wikiId: 'bell_obj', caption: 'أجراس الكنيسة' },
  thunder: { wikiId: 'lightning_bolt', caption: 'صوت الرعد والبرق' },
  thunderstorm: { wikiId: 'lightning_bolt', caption: 'رعد وعاصفة' },
  rain: { wikiId: 'cloud', caption: 'تساقط المطر' },
  camera: { wikiId: 'camera_obj', caption: 'غالق الكاميرا' },
  applause: { localRel: 'celebration-bg.jpg', caption: 'تصفيق الجمهور' },
  clapping: { localRel: 'celebration-bg.jpg', caption: 'تصفيق الجمهور' },
  // Exact real-recording keys from f28ef787 soundGame.ts:
  sheep: { localRel: 'real/sheep.jpg', caption: 'خروف' },
  hen: { localRel: 'real/chicken.jpg', caption: 'دجاجة' },
  crickets: { wikiId: 'cricket_bug', caption: 'صرصور الليل' },
  footsteps: { wikiId: 'footprints', caption: 'خطوات المشي' },
  siren: { wikiId: 'ambulance', caption: 'صفارة سيارة إسعاف أو شرطة' },
  helicopter: { wikiId: 'helicopter', caption: 'مروحية (هليكوبتر)' },
  keyboard_typing: { wikiId: 'keyboard', caption: 'الكتابة على لوحة المفاتيح' },
  clock_alarm: { wikiId: 'clock', caption: 'منبّه الساعة' },
  door_wood_creaks: { wikiId: 'door_obj', caption: 'باب خشبي' },
  rev_door_wood_knock: { wikiId: 'door_obj', caption: 'طرق على الباب' },
  crackling_fire: { wikiId: 'fire_flame', caption: 'نار مشتعلة بالحطب' },
  engine: { wikiId: 'ferrari_real', caption: 'محرّك سيارة' },
  sea_waves: { wikiId: 'ocean', caption: 'أمواج وشاطئ البحر' },
  gran_vals: { wikiId: 'nokia_phone', caption: 'نغمة نوكيا (Gran Vals)' },
  korobeiniki: { wikiId: 'arcade', caption: 'لعبة تتريس (Tetris)' },
  i_piano: { localRel: 'clues/piano_keys.jpg', caption: 'آلة البيانو' },
  i_organ: { localRel: 'clues/piano_keys.jpg', caption: 'آلة الأرغن (الأورغ)' },
  i_guitar: { wikiId: 'guitar_inst', caption: 'آلة الغيتار' },
  i_violin: { wikiId: 'violin_inst', caption: 'آلة الكمان' },
  i_cello: { wikiId: 'violin_bow', caption: 'آلة التشيلو' },
  ode_to_joy: { wikiId: 'beethoven', caption: 'نشيد الفرح — بيتهوفن' },
  turkish_march: { wikiId: 'mozart', caption: 'المارش التركي — موتسارت' },
  vivaldi_spring: { wikiId: 'spring_flowers', caption: 'الربيع — الفصول الأربعة لفيفالدي' },
  hijaz_scale: { wikiId: 'oud_inst', caption: 'مقام الحجاز الشرقي' },
  rev_dog: { wikiId: 'dog', caption: 'نباح كلب' },
  rev_rooster: { wikiId: 'rooster', caption: 'صياح ديك' },
  rev_cat: { wikiId: 'cat', caption: 'مواء قطة' },
  rev_cow: { wikiId: 'cow', caption: 'خوار بقرة' },
};

/**
 * Multi-photo thematic pools per category so even abstract questions (grammar, idioms, math riddles)
 * rotate across rich varied real photos instead of repeating 1 single generic card!
 */
const CATEGORY_SCENE_POOLS: Record<string, Array<{ wikiId?: string; localRel?: string; caption: string }>> = {
  marvel: [
    { localRel: 'fandoms/marvel_stark_tower.jpg', caption: 'عالم مارفل — برج ستارك' },
    { localRel: 'fandoms/marvel_wakanda.jpg', caption: 'عالم مارفل — واكاندا' },
    { localRel: 'fandoms/marvel_asgard.jpg', caption: 'عالم مارفل — أسغارد' },
    { localRel: 'fandoms/marvel_infinity_stones.jpg', caption: 'عالم مارفل — الأحجار الأبدية' },
    { localRel: 'fandoms/marvel_sanctum.jpg', caption: 'عالم مارفل — المعبد السحري' },
    { localRel: 'fandoms/marvel_web_nyc.jpg', caption: 'عالم مارفل — نيويورك' },
    { localRel: 'fandoms/marvel_quantum.jpg', caption: 'عالم مارفل — عالم الكم' },
    { localRel: 'fandoms/marvel_shawarma.jpg', caption: 'عالم مارفل — المنتقمون' },
  ],
  'harry-potter': [
    { localRel: 'fandoms/hp_hogwarts_express.jpg', caption: 'هاري بوتر — قطار هوغوورتس' },
    { localRel: 'fandoms/hp_great_hall.jpg', caption: 'هاري بوتر — القاعة الكبرى' },
    { localRel: 'fandoms/hp_sorting_hat.jpg', caption: 'هاري بوتر — قبعة التنسيق' },
    { localRel: 'fandoms/hp_diagon_alley.jpg', caption: 'هاري بوتر — حارة دياغون' },
    { localRel: 'fandoms/hp_wands_shop.jpg', caption: 'هاري بوتر — عصي أوليفاندر' },
    { localRel: 'fandoms/hp_patronus_stag.jpg', caption: 'هاري بوتر — الغابة السحرية' },
  ],
  lotr: [
    { localRel: 'fandoms/lotr_shire.jpg', caption: 'سيد الخواتم — المقاطعة' },
    { localRel: 'fandoms/lotr_rivendell.jpg', caption: 'سيد الخواتم — ريفنديل' },
    { localRel: 'fandoms/lotr_moria.jpg', caption: 'سيد الخواتم — مناجم موريا' },
    { localRel: 'fandoms/lotr_helms_deep.jpg', caption: 'سيد الخواتم — هلمز ديب' },
    { localRel: 'fandoms/lotr_minas_tirith.jpg', caption: 'سيد الخواتم — ميناس تيريث' },
    { localRel: 'fandoms/lotr_mount_doom.jpg', caption: 'سيد الخواتم — موردور' },
  ],
  ninjago: [
    { localRel: 'fandoms/ninjago_monastery.jpg', caption: 'نينجاغو — دير السبينجيتسو' },
    { localRel: 'fandoms/ninjago_bounty.jpg', caption: 'نينجاغو — سفينة القدر' },
    { localRel: 'fandoms/ninjago_weapons.jpg', caption: 'نينجاغو — الأسلحة الذهبية' },
    { localRel: 'fandoms/ninjago_dragon.jpg', caption: 'نينجاغو — التنين الأخضر' },
    { localRel: 'fandoms/ninjago_serpentine.jpg', caption: 'نينجاغو — معبد السيربنتين' },
  ],
  'kpop-demon-hunters': [
    { localRel: 'fandoms/kpop_huntrx_stage.jpg', caption: 'K-Pop Demon Hunters — المسرح' },
    { localRel: 'fandoms/kpop_honmoon.jpg', caption: 'K-Pop Demon Hunters — الهونمون' },
    { localRel: 'fandoms/kpop_saja_stage.jpg', caption: 'K-Pop Demon Hunters — ساجا بويز' },
    { localRel: 'fandoms/kpop_korean_tiger.jpg', caption: 'K-Pop Demon Hunters — ديربي وسوسي' },
    { localRel: 'fandoms/kpop_energy_sword.jpg', caption: 'K-Pop Demon Hunters — أسلحة الصائدات' },
  ],
  'thats-so-raven': [
    { localRel: 'fandoms/raven_fashion_studio.jpg', caption: 'That\'s So Raven — عالم الأزياء' },
    { localRel: 'fandoms/raven_chill_grill.jpg', caption: 'That\'s So Raven — Chill Grill' },
    { localRel: 'fandoms/raven_vision_glow.jpg', caption: 'That\'s So Raven — الرؤية المستقبلية' },
    { wikiId: 'golden_gate', caption: 'سان فرانسيسكو — That\'s So Raven' },
  ],
  'zack-and-cody': [
    { localRel: 'fandoms/zack_tipton_lobby.jpg', caption: 'Zack & Cody — فندق تيبتون' },
    { localRel: 'fandoms/zack_candy_counter.jpg', caption: 'Zack & Cody — كشك الحلوى' },
    { wikiId: 'cruise_ship', caption: 'Zack & Cody — السفينة S.S. Tipton' },
    { wikiId: 'boston', caption: 'بوسطن — فندق تيبتون' },
  ],
  quran: [
    { wikiId: 'quran_manuscript', caption: 'المصحف الشريف' },
    { wikiId: 'kaaba', caption: 'المسجد الحرام — مكة المكرمة' },
    { wikiId: 'prophets_mosque', caption: 'المسجد النبوي الشريف' },
    { wikiId: 'al_aqsa', caption: 'المسجد الأقصى المبارك' },
    { wikiId: 'islamic_calligraphy', caption: 'الخط العربي والقرآن' },
    { wikiId: 'crescent_moon', caption: 'نور الهلال' },
  ],
  islamic: [
    { wikiId: 'kaaba', caption: 'مكة المكرمة' },
    { wikiId: 'prophets_mosque', caption: 'المدينة المنورة' },
    { wikiId: 'umayyad_mosque', caption: 'الجامع الأموي الكبير' },
    { wikiId: 'cordoba_mosque', caption: 'الحضارة الأندلسية — قرطبة' },
    { wikiId: 'qarawiyyin', caption: 'جامع القرويين التاريخي' },
    { wikiId: 'astrolabe', caption: 'علوم الحضارة الإسلامية' },
  ],
  'kids-islamic': [
    { wikiId: 'kaaba', caption: 'الكعبة المشرفة' },
    { wikiId: 'prophets_mosque', caption: 'المسجد النبوي' },
    { wikiId: 'quran_manuscript', caption: 'القرآن وقصص الأنبياء' },
    { wikiId: 'crescent_moon', caption: 'هلال الإسلام' },
  ],
  'arabic-lang': [
    { wikiId: 'islamic_calligraphy', caption: 'جمال الخط العربي' },
    { wikiId: 'library', caption: 'كنوز الأدب واللغة' },
    { wikiId: 'dictionary', caption: 'المعجم العربي' },
    { wikiId: 'pencil_notebook', caption: 'فنون الكتابة العربية' },
  ],
  'nahou-irab': [
    { wikiId: 'islamic_calligraphy', caption: 'النحو والإعراب' },
    { wikiId: 'dictionary', caption: 'قواعد اللغة العربية' },
    { wikiId: 'pencil_notebook', caption: 'الإعراب الصحيح' },
  ],
  'kalimat-arabia': [
    { wikiId: 'islamic_calligraphy', caption: 'مفردات اللغة العربية' },
    { wikiId: 'dictionary', caption: 'معاني الكلمات العربية' },
    { wikiId: 'library', caption: 'تراث الكلمة العربية' },
  ],
  'english-lang': [
    { wikiId: 'shakespeare', caption: 'English Literature' },
    { wikiId: 'dictionary', caption: 'English Vocabulary & Grammar' },
    { wikiId: 'big_ben', caption: 'London — English Language' },
    { wikiId: 'library', caption: 'Classic Library' },
  ],
  'kalimat-english': [
    { wikiId: 'dictionary', caption: 'English Words' },
    { wikiId: 'library', caption: 'English Vocabulary' },
    { wikiId: 'pencil_notebook', caption: 'Word Challenge' },
  ],
  'brain-teasers-ar': [
    { localRel: 'clues/chess_puzzle.jpg', caption: 'لغز وتفكير عميق' },
    { localRel: 'clues/rubiks_cube.jpg', caption: 'تحدي الذكاء' },
    { wikiId: 'hourglass', caption: 'فكّر بذكاء' },
    { wikiId: 'compass_obj', caption: 'اكتشف الحل' },
  ],
  'brain-teasers-en': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'Brain Teaser Challenge' },
    { localRel: 'clues/chess_puzzle.jpg', caption: 'Logic & Riddles' },
    { wikiId: 'hourglass', caption: 'Think Fast' },
    { wikiId: 'magnifying_glass', caption: 'Spot the Clue' },
  ],
  'sham-slang': [
    { localRel: 'hero-courtyard.jpg', caption: 'البيت الدمشقي الأصيل' },
    { localRel: 'clues/dallah.jpg', caption: 'جلسة القهوة والأمثال الشامية' },
    { wikiId: 'umayyad_mosque', caption: 'أصالة الشام' },
    { wikiId: 'raouche', caption: 'لهجات بلاد الشام' },
  ],
  'kids-reverse': [
    { localRel: 'clues/rubiks_cube.jpg', caption: 'اقلب الحروف!' },
    { wikiId: 'pencil_notebook', caption: 'لعبة الكلمات المعكوسة' },
    { wikiId: 'magnifying_glass', caption: 'فك الشيفرة السريعة' },
  ],
  geography: [
    { wikiId: 'map_obj', caption: 'خريطة العالم والجغرافيا' },
    { wikiId: 'compass_obj', caption: 'بوصلة الاستكشاف' },
    { wikiId: 'mountain_peak', caption: 'تضاريس وجبال العالم' },
    { wikiId: 'ocean', caption: 'بحار ومحيطات العالم' },
    { wikiId: 'island_obj', caption: 'جزر ومعالم الأرض' },
    { wikiId: 'desert', caption: 'صحاري وعجائب الطبيعة' },
  ],
  'bilad-al-sham': [
    { wikiId: 'umayyad_mosque', caption: 'دمشق — بلاد الشام' },
    { wikiId: 'raouche', caption: 'بيروت — بلاد الشام' },
    { wikiId: 'petra_real', caption: 'البتراء — بلاد الشام' },
    { wikiId: 'al_aqsa', caption: 'القدس — بلاد الشام' },
    { wikiId: 'baalbek', caption: 'بعلبك — آثار الشام' },
    { wikiId: 'citadel_aleppo', caption: 'قلعة حلب التاريخية' },
  ],
  'kids-sham': [
    { wikiId: 'umayyad_mosque', caption: 'أصالة دمشق والشام' },
    { wikiId: 'petra_real', caption: 'عجائب البتراء في الأردن' },
    { wikiId: 'cedars_god', caption: 'أرز لبنان الأخضر' },
    { wikiId: 'dome_of_rock', caption: 'القدس وفلسطين الجميلة' },
    { localRel: 'hero-courtyard.jpg', caption: 'بيوت وحارات بلاد الشام' },
  ],
  'sham-drama': [
    { localRel: 'hero-courtyard.jpg', caption: 'الحارة والبيت الشامي' },
    { wikiId: 'umayyad_mosque', caption: 'أجواء الدراما الدمشقية' },
    { localRel: 'clues/dallah.jpg', caption: 'جلسة الحارة الشامية' },
    { wikiId: 'citadel_aleppo', caption: 'عراقة الشام والدراما' },
    { wikiId: 'camera_obj', caption: 'كواليس الدراما الشامية' },
  ],
  'special-bab-al-hara': [
    { localRel: 'hero-courtyard.jpg', caption: 'أجواء الحارة الشامية' },
    { wikiId: 'umayyad_mosque', caption: 'دمشق القديمة' },
    { localRel: 'clues/dallah.jpg', caption: 'مضافة الحارة' },
    { wikiId: 'hama_norias', caption: 'تراث الشام الأصيل' },
  ],
  'special-sham-nights': [
    { localRel: 'hero-courtyard.jpg', caption: 'ليالي الشام الأصيلة' },
    { wikiId: 'umayyad_mosque', caption: 'سحر دمشق' },
    { wikiId: 'raouche', caption: 'كورنيش بيروت' },
    { wikiId: 'petra_real', caption: 'سحر الأردن' },
    { wikiId: 'al_aqsa', caption: 'عبق القدس' },
  ],
  'special-quran-1': [
    { wikiId: 'quran_manuscript', caption: 'المصحف الشريف — الجزء الأول' },
    { wikiId: 'kaaba', caption: 'المسجد الحرام' },
    { wikiId: 'prophets_mosque', caption: 'المسجد النبوي الشريف' },
    { wikiId: 'islamic_calligraphy', caption: 'آيات الذكر الحكيم' },
  ],
  'ramadan-2026': [
    { localRel: 'clues/fanous.jpg', caption: 'فانوس رمضان المبارك' },
    { wikiId: 'crescent_moon', caption: 'هلال شهر رمضان' },
    { wikiId: 'qatayef', caption: 'حلويات رمضان الشامية' },
    { wikiId: 'date_palm', caption: 'إفطار رمضان والتمر' },
    { wikiId: 'umayyad_mosque', caption: 'أجواء ليالي رمضان' },
  ],
  'turkish-drama': [
    { wikiId: 'hagia_sophia', caption: 'إسطنبول — الدراما التركية' },
    { wikiId: 'topkapi', caption: 'قصور إسطنبول التاريخية' },
    { wikiId: 'cappadocia', caption: 'جمال تركيا وكبادوكيا' },
    { wikiId: 'turkish_tea', caption: 'الشاي التركي وأجواء المسلسلات' },
  ],
  'foreign-movies': [
    { wikiId: 'netflix_hq', caption: 'عالم الأفلام والمسلسلات' },
    { wikiId: 'camera_obj', caption: 'كاميرا السينما وهوليوود' },
    { wikiId: 'sony_hq', caption: 'استوديوهات السينما العالمية' },
    { wikiId: 'star_wars', caption: 'ملحمة السينما العالمية' },
    { wikiId: 'golden_gate', caption: 'مواقع تصوير السينما' },
  ],
  anime: [
    { wikiId: 'tokyo_skytree', caption: 'طوكيو — عاصمة الأنمي' },
    { wikiId: 'mount_fuji', caption: 'اليابان — عالم الأنمي والمانجا' },
    { wikiId: 'sword_obj', caption: 'قتالات ومعارك الأنمي' },
    { wikiId: 'bamboo_forest', caption: 'عالم الأنمي الياباني' },
    { wikiId: 'lightning_bolt', caption: 'القوى الخارقة في الأنمي' },
    { wikiId: 'fire_flame', caption: 'روح الحماس في الأنمي' },
  ],
  'video-games': [
    { localRel: 'clues/controller.jpg', caption: 'عالم ألعاب الفيديو' },
    { wikiId: 'ps5', caption: 'بلايستيشن وألعاب الكونسول' },
    { wikiId: 'xbox_console', caption: 'أجهزة الجيل الجديد' },
    { wikiId: 'nintendo_switch', caption: 'عالم نينتندو والألعاب' },
    { wikiId: 'arcade', caption: 'كلاسيكيات ألعاب الفيديو' },
    { wikiId: 'coin_gold', caption: 'تحديات ومراحل الألعاب' },
  ],
  'kids-gaming': [
    { localRel: 'clues/controller.jpg', caption: 'ألعاب الأطفال الممتعة' },
    { wikiId: 'nintendo_switch', caption: 'نينتندو والمغامرات' },
    { wikiId: 'ps5', caption: 'عالم البلايستيشن' },
    { wikiId: 'lego_bricks', caption: 'ألعاب البناء والمغامرة' },
    { wikiId: 'arcade', caption: 'ألعاب التحدي والمرح' },
  ],
  'football-world': [
    { wikiId: 'bernabeu', caption: 'ملاعب كرة القدم الأوروبية' },
    { wikiId: 'camp_nou', caption: 'ملاعب كرة القدم العالمية' },
    { wikiId: 'anfield', caption: 'الدوريات الكبرى' },
    { wikiId: 'old_trafford', caption: 'أعرق أندية العالم' },
    { wikiId: 'ucl_trophy', caption: 'دوري أبطال أوروبا' },
    { wikiId: 'san_siro', caption: 'تاريخ الكرة العالمية' },
  ],
  'football-legends': [
    { wikiId: 'ballon_dor', caption: 'جائزة الكرة الذهبية والأساطير' },
    { wikiId: 'wc_trophy', caption: 'أساطير المونديال' },
    { wikiId: 'ucl_trophy', caption: 'أبطال الكرة العالمية' },
    { wikiId: 'wembley', caption: 'ملاعب الأساطير' },
    { wikiId: 'maracana', caption: 'تاريخ نجوم كرة القدم' },
    { localRel: 'clues/soccer_ball.jpg', caption: 'نجوم المستديرة' },
  ],
  'kids-football': [
    { localRel: 'clues/soccer_ball.jpg', caption: 'نجوم كرة القدم للأطفال' },
    { wikiId: 'camp_nou', caption: 'الملاعب العالمية الكبرى' },
    { wikiId: 'bernabeu', caption: 'عالم الأندية والنجوم' },
    { wikiId: 'wc_trophy', caption: 'كأس العالم والأبطال' },
    { wikiId: 'ballon_dor', caption: 'أفضل لاعبي العالم' },
  ],
  'worldcup-cat': [
    { wikiId: 'wc_trophy', caption: 'كأس العالم لكرة القدم' },
    { wikiId: 'maracana', caption: 'ملاعب المونديال التاريخية' },
    { wikiId: 'wembley', caption: 'ذكريات كأس العالم' },
    { localRel: 'clues/soccer_ball.jpg', caption: 'كرة المونديال' },
  ],
  'worldcup-legends-2026': [
    { wikiId: 'wc_trophy', caption: 'كأس العالم 2026' },
    { wikiId: 'maracana', caption: 'تاريخ المونديال' },
    { wikiId: 'ballon_dor', caption: 'أساطير كأس العالم' },
    { localRel: 'clues/soccer_ball.jpg', caption: 'المونديال العالمي' },
  ],
  'sports-misc': [
    { localRel: 'clues/olympic_rings.jpg', caption: 'الألعاب الأولمبية والرياضات' },
    { localRel: 'clues/basketball.jpg', caption: 'عالم الرياضات المتنوعة' },
    { wikiId: 'boxing_ring', caption: 'رياضات القوة والتحدي' },
    { wikiId: 'f1_car', caption: 'رياضة السرعة والسباقات' },
    { wikiId: 'baseball_bat', caption: 'الرياضات العالمية' },
  ],
  'world-music': [
    { wikiId: 'oud_inst', caption: 'العود والطرب العربي الأصيل' },
    { wikiId: 'violin_inst', caption: 'الآلات الوترية والموسيقى' },
    { wikiId: 'guitar_inst', caption: 'الموسيقى العالمية' },
    { localRel: 'clues/piano_keys.jpg', caption: 'أنغام البيانو والألحان' },
    { wikiId: 'darbuka', caption: 'الإيقاع الشرقي' },
    { wikiId: 'spotify_app', caption: 'عالم الأغاني والنجوم' },
  ],
  cars: [
    { wikiId: 'ferrari_real', caption: 'عالم السيارات الرياضية' },
    { wikiId: 'porsche', caption: 'هندسة السيارات العالمية' },
    { wikiId: 'mercedes', caption: 'فخامة صناعة السيارات' },
    { wikiId: 'bmw_car', caption: 'عالم المحركات والسرعة' },
    { wikiId: 'lamborghini', caption: 'السيارات الخارقة' },
    { wikiId: 'f1_car', caption: 'سباقات السرعة والمحركات' },
  ],
  'kids-vehicles': [
    { wikiId: 'shinkansen', caption: 'القطارات ووسائل النقل' },
    { wikiId: 'airplane', caption: 'الطائرات والسفر الجوي' },
    { wikiId: 'fire_truck', caption: 'سيارات الخدمات والطوارئ' },
    { wikiId: 'cruise_ship', caption: 'السفن والمواصلات البحرية' },
    { wikiId: 'bus_red', caption: 'وسائل المواصلات البرية' },
    { localRel: 'clues/traffic_light.jpg', caption: 'الطرق وإشارات المرور' },
  ],
  'global-brands': [
    { wikiId: 'apple_store', caption: 'أشهر العلامات التجارية العالمية' },
    { wikiId: 'nike_brand', caption: 'عالم الماركات والشعارات' },
    { wikiId: 'amazon_hq', caption: 'شركات التكنولوجيا والتجارة' },
    { wikiId: 'rolex', caption: 'الماركات الفاخرة' },
    { wikiId: 'cocacola', caption: 'الشعارات العالمية الشهيرة' },
    { wikiId: 'starbucks', caption: 'علامات عالمية يومية' },
  ],
  supermarket: [
    { localRel: 'clues/grocery_cart.jpg', caption: 'السوبر ماركت السعودي والشامي' },
    { wikiId: 'nestle_hq', caption: 'منتجات الرفوف اليومية' },
    { wikiId: 'chocolate', caption: 'الحلويات والمقرمشات' },
    { wikiId: 'cheese', caption: 'الألبان والأجبان' },
  ],
  'food-world': [
    { wikiId: 'mansaf', caption: 'أشهى أطباق الشرق والعالم' },
    { wikiId: 'pizza_real', caption: 'المطبخ الإيطالي والعالمي' },
    { wikiId: 'sushi', caption: 'أطباق المطبخ الآسيوي' },
    { wikiId: 'baklava', caption: 'الحلويات الشرقية الأصيلة' },
    { wikiId: 'hummus', caption: 'المقبّلات والمطبخ الشامي' },
    { wikiId: 'croissant', caption: 'المخبوزات العالمية' },
  ],
  'kids-food': [
    { wikiId: 'pizza_real', caption: 'الأكلات اللذيذة للأطفال' },
    { wikiId: 'ice_cream', caption: 'الحلويات والمثلجات' },
    { wikiId: 'strawberry_cake', caption: 'المخبوزات والكيك' },
    { wikiId: 'french_fries', caption: 'الوجبات السريعة المحبوبة' },
    { localRel: 'clues/donut.jpg', caption: 'أطيب الحلويات' },
  ],
  'kids-animals': [
    { wikiId: 'savanna', caption: 'مملكة الحيوانات والطبيعة' },
    { wikiId: 'forest_green', caption: 'غابات وموائل الحيوانات' },
    { wikiId: 'ocean', caption: 'عالم البحار والكائنات' },
    { wikiId: 'desert', caption: 'حيوانات الصحراء والطبيعة' },
    { wikiId: 'bamboo_forest', caption: 'حياة البرية المذهلة' },
  ],
  'kids-garden': [
    { wikiId: 'garden_orchard', caption: 'بستان الفواكه والخضار' },
    { wikiId: 'spring_flowers', caption: 'حديقة الزهور والطبيعة' },
    { wikiId: 'forest_green', caption: 'الأشجار والنباتات' },
    { wikiId: 'autumn_leaves', caption: 'فصول الطبيعة الجميلة' },
    { localRel: 'clues/pineapple.jpg', caption: 'خيرات البستان' },
  ],
  'kids-colors': [
    { wikiId: 'rainbow', caption: 'ألوان قوس قزح الزاهية' },
    { wikiId: 'spring_flowers', caption: 'ألوان الزهور والطبيعة' },
    { wikiId: 'sunset_horizon', caption: 'تدرجات ألوان السماء' },
    { wikiId: 'autumn_leaves', caption: 'ألوان الطبيعة الدافئة' },
    { wikiId: 'lego_bricks', caption: 'المكعبات والألوان المرحة' },
  ],
  'kids-riddles': [
    { wikiId: 'brain_puzzle', caption: 'فوازير وألغاز ذكية' },
    { wikiId: 'magnifying_glass', caption: 'ابحث عن الحل!' },
    { wikiId: 'hourglass', caption: 'فكّر بسرعة!' },
    { localRel: 'clues/rubiks_cube.jpg', caption: 'تحدي الفوازير' },
    { wikiId: 'key_obj', caption: 'مفتاح اللغز' },
  ],
  'kids-emoji': [
    { wikiId: 'brain_puzzle', caption: 'خمّن الإيموجي!' },
    { wikiId: 'magnifying_glass', caption: 'اقرأ الرموز بذكاء' },
    { wikiId: 'rainbow', caption: 'تحدي الرموز التعبيرية' },
    { localRel: 'clues/rubiks_cube.jpg', caption: 'لعبة الإيموجي المرحة' },
  ],
  'kids-cartoons': [
    { localRel: 'clues/castle.jpg', caption: 'عالم أفلام الكرتون الساحر' },
    { wikiId: 'rainbow', caption: 'مغامرات الكرتون المرحة' },
    { wikiId: 'lego_bricks', caption: 'شخصيات الكرتون المحبوبة' },
    { wikiId: 'space_rocket', caption: 'عالم الخيال والرسوم المتحركة' },
  ],
  'kids-heroes': [
    { wikiId: 'lightning_bolt', caption: 'عالم الأبطال والمغامرات' },
    { wikiId: 'space_rocket', caption: 'مهمات الإنقاذ والبطولة' },
    { localRel: 'clues/castle.jpg', caption: 'أبطال الكرتون الشجعان' },
    { wikiId: 'fire_flame', caption: 'قوة الأبطال الخارقين' },
  ],
  'kids-spacetoon': [
    { wikiId: 'space_rocket', caption: 'كواكب قناة سبيستون' },
    { wikiId: 'saturn', caption: 'كواكب المغامرة والأكشن' },
    { wikiId: 'tokyo_skytree', caption: 'كلاسيكيات الأنمي العربي' },
    { localRel: 'clues/soccer_ball.jpg', caption: 'ذكريات سبيستون الذهبية' },
  ],
  'ibhas-shway': [
    { wikiId: 'magnifying_glass', caption: 'ابحث بدقة وتركيز!' },
    { wikiId: 'brain_puzzle', caption: 'قوة الملاحظة السريعة' },
    { wikiId: 'telescope', caption: 'اكتشف الرمز المختلف' },
    { localRel: 'clues/rubiks_cube.jpg', caption: 'تحدي البصر والتركيز' },
  ],
  'jamad-hayawan': [
    { wikiId: 'pencil_notebook', caption: 'لعبة إنسان حيوان جماد بلاد' },
    { wikiId: 'map_obj', caption: 'جولة البلدان والحيوانات' },
    { wikiId: 'compass_obj', caption: 'سرعة البديهة والحروف' },
    { wikiId: 'savanna', caption: 'عالم الحيوان والطبيعة' },
  ],
  'khammen-sot': [
    { localRel: 'hero-courtyard.jpg', caption: 'أصوات ومقولات الدراما الشامية' },
    { wikiId: 'oud_inst', caption: 'عالم الأصوات والموسيقى' },
  ],
};

const WIKI_BY_ID = new Map(WIKI_ENTITY_PHOTOS.map((e) => [e.id, e]));
const COUNTRY_LANDMARK_BY_ISO = new Map<string, (typeof WIKI_ENTITY_PHOTOS)[number]>();
for (const e of WIKI_ENTITY_PHOTOS) {
  for (const t of e.tags) {
    if (t.startsWith('country_')) {
      const iso = t.slice('country_'.length);
      if (!COUNTRY_LANDMARK_BY_ISO.has(iso)) COUNTRY_LANDMARK_BY_ISO.set(iso, e);
    }
  }
}

const FANDOM_TAG_BY_CAT: Record<string, string> = {
  marvel: 'marvel',
  'harry-potter': 'hp',
  lotr: 'lotr',
  ninjago: 'ninjago',
  'kpop-demon-hunters': 'kpop',
  'thats-so-raven': 'raven',
  'zack-and-cody': 'zack',
};

const PREFERRED_TAG_BY_CAT: Record<string, string[]> = {
  'bilad-al-sham': ['sham', 'place'],
  'sham-drama': ['sham', 'drama'],
  'sham-slang': ['sham'],
  supermarket: ['market', 'food', 'brand'],
  'football-world': ['football'],
  'football-legends': ['football'],
  'worldcup-cat': ['football', 'place'],
  'kids-football': ['football'],
  'sports-misc': ['sport'],
  'world-music': ['music'],
  'food-world': ['food', 'nature'],
  'kids-food': ['food', 'nature'],
  cars: ['car'],
  'global-brands': ['brand'],
  'kids-animals': ['animal'],
  'kids-garden': ['nature', 'animal'],
  'kids-vehicles': ['vehicle', 'car'],
  'kids-gaming': ['gaming'],
  'video-games': ['gaming'],
  anime: ['anime', 'cartoon'],
  'kids-spacetoon': ['anime', 'cartoon'],
  'kids-cartoons': ['cartoon', 'animal'],
  'kids-heroes': ['cartoon', 'animal'],
  'turkish-drama': ['turkish', 'place'],
  'foreign-movies': ['movie', 'actor'],
  quran: ['islamic'],
  islamic: ['islamic', 'place'],
  'kids-islamic': ['islamic'],
  geography: ['place'],
};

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
    .filter((w) => w.length >= 3 && !['في', 'من', 'على', 'إلى', 'عن', 'أو', 'مع', 'هذا', 'هذه', 'الذي', 'التي', 'رقم', 'مدينة', 'دولة', 'نادي', 'سورة'].includes(w));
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

const ISLAMIC_CATS = new Set(['quran', 'islamic', 'kids-islamic', 'special-quran-1']);
const ISLAMIC_ALLOWED_TAGS = new Set(['islamic', 'place', 'sham', 'nature', 'animal', 'food', 'object', 'vehicle']);
const NO_QUESTION_WORD_MATCH_CATS = new Set([
  'brain-teasers-ar', 'brain-teasers-en', 'kids-riddles', 'kids-reverse', 'kids-colors',
  'arabic-lang', 'english-lang', 'kalimat-arabia', 'kalimat-english', 'nahou-irab', 'sham-slang',
]);

function collectCandidates(
  searchText: string,
  forbiddenText: string | null,
  catId: string | undefined,
  fallbackRel: string,
  excludeKey?: string
): Candidate[] {
  const lower = searchText.toLowerCase();
  const forbidLower = forbiddenText ? forbiddenText.toLowerCase() : null;
  const prefTags = catId ? PREFERRED_TAG_BY_CAT[catId] || [] : [];
  const fandomTag = catId ? FANDOM_TAG_BY_CAT[catId] : undefined;
  const isIslamicCat = Boolean(catId && ISLAMIC_CATS.has(catId));
  const out: Candidate[] = [];

  // 1. Bespoke local fandom & clue rules
  for (const rule of BESPOKE_LOCAL_RULES) {
    if (fandomTag && !rule.tags.includes(fandomTag)) continue;
    if (isIslamicCat && !rule.tags.some((t) => ISLAMIC_ALLOWED_TAGS.has(t))) continue;
    let bestKwLen = 0;
    let matchedPrimary = false;
    let anyForbidMatch = false;
    const primaryKw = rule.keywords[0]?.toLowerCase() || '';
    const primaryInForbid = Boolean(forbidLower && primaryKw && matchKeywordSafe(forbidLower, primaryKw));
    for (let i = 0; i < rule.keywords.length; i++) {
      const k = rule.keywords[i].toLowerCase();
      if (forbidLower && matchKeywordSafe(forbidLower, k)) {
        anyForbidMatch = true;
      }
      if (matchKeywordSafe(lower, k)) {
        if (i === 0) matchedPrimary = true;
        if (k.length > bestKwLen) bestKwLen = k.length;
      }
    }
    const spoiled = anyForbidMatch && !(matchedPrimary && !primaryInForbid);
    if (bestKwLen > 0 && !spoiled) {
      const idKey = rule.relPath;
      if (idKey === excludeKey) continue;
      let score = bestKwLen * 10 + 18;
      if (fandomTag && rule.tags.includes(fandomTag)) score += 45;
      if (prefTags.some((t) => rule.tags.includes(t))) score += 20;
      const cap = forbiddenText ? sanitizeQuestionCaption(rule.caption, forbiddenText) : rule.caption;
      out.push({ relPath: rule.relPath, caption: cap, score, idKey });
    }
  }

  // 2. Verified Wikimedia Commons 483 real-world photos
  for (const entry of WIKI_ENTITY_PHOTOS) {
    if (fandomTag && !entry.tags.includes(fandomTag) && !entry.tags.includes('actor')) continue;
    if (isIslamicCat && !entry.tags.some((t) => ISLAMIC_ALLOWED_TAGS.has(t))) continue;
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
    const spoiled = anyForbidMatch && !(matchedPrimary && !primaryInForbid);
    if (bestKwLen > 0 && !spoiled) {
      const idKey = entry.url;
      if (idKey === excludeKey) continue;
      let score = bestKwLen * 10 + 12;
      if (fandomTag && entry.tags.includes(fandomTag)) score += 35;
      if (prefTags.some((t) => entry.tags.includes(t))) score += 25;
      const cap = forbiddenText ? sanitizeQuestionCaption(entry.caption, forbiddenText) : entry.caption;
      out.push({
        url: entry.url,
        relPath: fallbackRel,
        caption: cap,
        score,
        idKey,
      });
    }
  }

  // 3. Real 195+ FlagCDN country flags (when not in a fictional fandom)
  if (!fandomTag) {
    const flagEntry = findCountryFlagInText(lower);
    if (flagEntry) {
      // Only block a country flag on the Question screen if the COUNTRY NAME ITSELF is in the Answer
      // (so "What is the capital of Canada?" safely shows Canada's flag, while "Which country is Toronto in?" blocks it!)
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

function pickFromScenePool(
  catId: string | undefined,
  seed: string,
  fallbackRel: string,
  excludeKey?: string
): ResolvedMedia | null {
  if (!catId || !CATEGORY_SCENE_POOLS[catId]) return null;
  const pool = CATEGORY_SCENE_POOLS[catId];
  const start = hashStr(seed) % pool.length;
  for (let offset = 0; offset < pool.length; offset++) {
    const item = pool[(start + offset) % pool.length];
    if (item.wikiId) {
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
 * - Flags/Kids-Flags: displays the exact crisp FlagCDN flag (all 195+ countries!).
 * - Khammen Sot: strictly shows non-spoiling studio headphones photo.
 * - All other categories: matches specific non-spoiling Wikimedia / Bespoke Fandom / Flag photo,
 *   rotating across multi-scene thematic pools when abstract (zero single-image monotony!).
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

  const qText = `${question.question} ${question.quoteText || ''} ${question.visualBadge || ''}`;
  const aText = question.answer;

  // Riddles & language games: never match entity words inside the Question (prevents hints/distractions);
  // instead rotate across our real multi-scene category photo pool!
  if (catId && NO_QUESTION_WORD_MATCH_CATS.has(catId)) {
    const poolPick = pickFromScenePool(catId, `${question.id}:q`, fallbackRel);
    if (poolPick) return poolPick;
  }

  // Match specific non-spoiling photo explicitly referenced in the Question text!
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

  // Multi-scene category pool (so Harry Potter, Marvel, LOTR, Ninjago, K-Pop DH, Raven, Zack & Cody,
  // Quran, Islamic, Languages, Brain Teasers, Sham Slang & Kids Reverse all display rich varied scenes!)
  const poolPick = pickFromScenePool(catId, `${question.id}:q`, fallbackRel);
  if (poolPick) return poolPick;

  return {
    relPath: fallbackRel,
    caption: category?.name || 'سؤال الديوان',
    isSpecific: false,
  };
}

/**
 * Resolves an exact, specific realistic photograph for the Answer reveal screen.
 * - Guarantees a photo DIFFERENT from the Question photo (0% same Q/A!).
 * - Flags/Kids-Flags: reveals a real Wikimedia landmark/city photo of that exact country!
 * - Khammen Sot: reveals the exact real Wikimedia photo of the sound source!
 * - All other categories: prioritizes exact entity match on Answer -> Explanation -> Question subject -> Pool!
 */
export function resolveAnswerPhoto(
  question: QuestionItem,
  category?: CategoryDefinition | null,
  questionMedia?: ResolvedMedia | string
): ResolvedMedia {
  const catId = category?.id;
  const baseFallback = safeCatFallbackRel(category?.artKey);
  const qRelPath = typeof questionMedia === 'string' ? questionMedia : questionMedia?.relPath;
  // Guarantee a distinct local offline fallback for Answer so even 100% offline Q !== A!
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

  // 3. Highest priority: exact entity/flag/fandom match on the ANSWER itself!
  const answerCandidates = collectCandidates(
    `${question.answer} ${question.explanation || ''}`,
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

  // 4. For Geography / World Cup / Cars / Brands / Food where answer is a country, also reveal its landmark if flag was on Q!
  const ansFlag = findCountryFlagInText(question.answer);
  if (ansFlag) {
    const flagUrl = flagUrlForIso(ansFlag.iso);
    if (flagUrl !== excludeKey) {
      return { url: flagUrl, relPath: fallbackRel, caption: `علم ${ansFlag.nameAr}`, isSpecific: true };
    }
    const lmk = COUNTRY_LANDMARK_BY_ISO.get(ansFlag.iso);
    if (lmk && lmk.url !== excludeKey) {
      return { url: lmk.url, relPath: fallbackRel, caption: lmk.caption, isSpecific: true };
    }
  }

  // 5. Next priority: exact match on Question + Answer combined (for numeric/year/abstract answers like "9 أعضاء" or "1991")
  const combinedCandidates = collectCandidates(
    `${question.question} ${question.answer} ${question.visualBadge || ''}`,
    null,
    catId,
    fallbackRel,
    excludeKey
  );
  if (combinedCandidates.length > 0) {
    const best = combinedCandidates[0];
    return {
      url: best.url,
      relPath: best.relPath,
      caption: best.caption,
      isSpecific: true,
    };
  }

  // 6. Distinct thematic scene from the category's multi-scene pool
  const poolPick = pickFromScenePool(catId, `${question.id}:ans`, fallbackRel, excludeKey);
  if (poolPick) return poolPick;

  // 7. Guaranteed distinct local fallback (never identical to Question!)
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
