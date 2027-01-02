import { baseForms, normalizeArabic } from './emojiWords';

/**
 * Real photos for the film, cartoon, anime and game categories.
 *
 * They show real places, animals and things that belong to the story (the train bridge of the
 * Hogwarts Express, a clownfish for Nemo), plus the realistic pictures the game already had.
 *
 * One rule per line:  photo | words in the question | words in the answer
 *  - "real/x" is public/images/real/x.jpg (credits in CREDITS.md), "clues/x" and "cats/x" are older pictures.
 *  - A word in the question may show the photo with the question, unless it is also in the answer.
 *  - Words are matched whole, with or without "ال". Several words are separated by commas.
 *  - The first rule that matches wins. "-" means: no photo of its own.
 */

const ANIMALS = `
real/lion | أسد | أسد, لبؤة
real/tiger | نمر | نمر
real/elephant | فيل | فيل
real/bear | دب | دب, دبدوب
real/fox | ثعلب | ثعلب
real/wolf | ذئب | ذئب
real/rabbit | أرنب | أرنب, أرنبة
real/sheep | خروف | خروف
real/chicken | ديك, دجاجة | ديك, دجاجة
real/white_duck | بطة | بطة
real/sea_turtle | سلحفاة, سلاحف | سلحفاة, سلاحف
real/frog | ضفدع | ضفدع
real/snowy_owl | بومة | بومة
real/eagle | نسر, نسور, صقر | نسر, نسور, صقر
real/squirrel | سنجاب | سنجاب
real/hedgehog | قنفذ | قنفذ
real/snail | حلزون, حلزونة | حلزون, حلزونة
real/starfish | نجم البحر, نجمة البحر | نجم البحر, نجمة البحر
real/crab | سلطعون | سلطعون
real/shark | قرش | قرش
real/macaw | ببغاء | ببغاء
real/canary | كناري | كناري
real/mouse | فأر | فأر
real/capuchin | قرد | قرد
real/gorilla | غوريلا | غوريلا
real/raccoon | راكون | راكون
real/stag | أيل, غزال | أيل, غزال
real/cobra | أفعى, أفاعي, ثعبان, ثعابين | أفعى, ثعبان, أفاعي
real/tarantula | عنكبوت | عنكبوت
real/chameleon | حرباء | حرباء
real/platypus | خلد الماء | خلد الماء
real/donkey | حمار | حمار
real/horses | حصان, خيول | حصان, خيول
real/cat | قط, قطة | قط, قطة
real/german_shepherd | كلب | كلب
`;

const KIDS = `
real/onion | | شريك
clues/minion | | المينيونز, مينيونز
real/lamp | | مصباح مكتبي, لوكسو
real/carpet | | البساط
real/backpack | حقيبة الظهر | دورا
real/candy | | فتيات القوة, السكر
real/cat | | غامبول, دورايمون, هيلو كيتي
clues/soccer_ball | الكابتن ماجد | wakabayashi, hyuga
real/platypus | | فينياس
clues/zebra | | مدغشقر
clues/ferrari_car | | ماطر, مايتر, xlr8
real/pocket_watch | | بن تن, أومنيتريكس, غوين, فور آرمز
real/horses | | وودي
real/lightning | | داش
real/bison | | آنغ
real/german_shepherd | | رايدر
real/orange_juice | | برتقالي
real/clownfish | نيمو | نيمو, سمكة المهرج
real/blue_tang | السمكة الزرقاء | دوري
real/starfish | | بسيط
real/snail | | gary
real/crab | | سلطع, krabs
clues/spongebob | سبونج بوب | سبونج بوب, شفيق, شمشون
real/lion | الأسد الملك | سيمبا, موفاسا, سكار, نالا
real/mandrill | | رافيكي
real/hornbill | | زازو
real/elephant | | دامبو
real/white_duck | | بطوط, donald
real/great_dane | | سكوبي دو, بلوتو, بندق, كلب
real/german_shepherd | | تشيس, باو باترول, دورية المخلب
real/dalmatian | مرقش | مارشال, مرقش
real/platypus | | بيري
real/roadrunner | | بيب بيب
real/canary | | تويتي
real/macaw | | إياغو
real/gorilla | | تيرك, دونكي كونغ
real/capuchin | | abu, موجو جوجو
real/chameleon | | باسكال
real/squirrel | | ساندي
real/snowman | رجل الثلج | أولاف
real/alps | فروزن, ملكة الثلج | إلسا, anna, هايدي, فروزون, جبال الألب
real/balloon | بالون, بالونات | كارل
real/chicken | | هاي هاي
real/tropical_island | | موانا, ماوي
real/sheep | | شون
real/rabbit | | باغز باني, الأرنب الأبيض, جودي
real/fox | | سنقر, تيلز
real/great_wall | الصين, صينية, صيني | مولان, موشو
real/scottish_castle | اسكتلندا, اسكتلندية | ميريدا
real/colombia | كولومبيا, إنكانتو | ميرابيل
real/robot | روبوت, روبوتات | وول إي, بيماكس, إيغمان, أسترو بوت
real/trex | ديناصور, ديناصورات | ريكس
real/spinning_tops | | آندي, جيسي, بي بليد
real/black_panther | | باغيرا
real/bear | | بالو, ويني, ماشا
real/tall_ship | قرصان, قراصنة | الكابتن هوك, hook, هوكينز
real/rat | جرذ | ريمي, سبلينتر
real/mouse | ميكي ماوس, ميكي | ميني ماوس, 1928
real/cat | | توم
real/sloth | العصر الجليدي | سيد ماني
real/sea_turtle | | آرييل, سلاحف, أوغواي, ليوناردو
real/big_ben | بيتر بان | تينكر بيل, تينكر
real/dunes | علاء الدين | علاء الدين, ياسمين, بساط
real/rose | الجميلة والوحش | belle
real/fairy_castle | أميرة, سندريلا | سندريلا, رابونزل, سنو وايت
real/wolf | | ماوكلي
real/viking_ship | فايكنغ, فايكينغ | أبو سن, حازوق, غضب الليل
real/hedgehog | | سونيك
real/echidna | | ناكلز
real/red_panda | | شيفو
real/snow_leopard | | تاي لونغ
real/black_cat | | بلاغ, القط الأسود
clues/ladybug | | تيكي, دعسوقة
clues/ferrari_car | سيارة سباق, سباق سيارات, سيارات | برق بنزين, sally
real/lava | | هيت بلاست, زوكو
real/golden_gate | | هيرو هامادا
real/new_york | نيويورك | أبريل, شريدر, نيويورك
real/bison | | أبا
`;

const ANIME = `
real/volleyball | كرة الطائرة, هايكيو | هيناتا, هايكيو
real/chainsaw | تشينسو | دينجي, تشينسو
real/cards | أوراق, البطاقات, يوغي | يوغي, هيسوكا, كايتو, الساحر الأسود, التنين الأبيض, ساكورا
real/typewriter | مؤلف | أودا, كيشيموتو, إيساياما, تورياما, توغاشي, أوياما, كوبو, ميورا
real/komodo | | دراغون بول, كرات التنين, كرات تنين, غوكو, غوهان, فيجيتا
real/great_wall | خلف ثلاثة | ماريا, هجوم العمالقة, إيرين
real/emerald | الخيميائي | الخيميائي, إلريك, التبادل
clues/apple_fruit | | ريوك
real/old_library | | مذكرة الموت, بلاك كلوفر, أستا
clues/chess_puzzle | | ليلوش, كود غياس
real/broom | المداخن | روميو, عهد الأصدقاء, الإخوة السود
real/masks | | كانيكي
real/tarantula | | كرولو
real/trex | | تايتشي, الديجيتال
real/tropical_island | | عدنان, عبسي
real/tall_ship | | قبعة القش
real/fox | | ناروتو
real/cat | | نوبيتا
real/capuchin | | جوليكور
real/wolf | | كاسر
real/tall_ship | قراصنة, قرصان, سفينة, ون بيس | لوفي, ون بيس, غوينغ ميري, روجر, لاف تيل, نامق
real/stag | | تشوبر
real/katana | سيف, سياف | وادو, زانغيتسو, زورو, إيتشيغو, بليتش, قاتل الشياطين, تانجيرو, تنفس الشمس, غاتس, بيرسيرك
real/viking_ship | فايكنغ, فايكينغ, فايكنج | ثورفين, فينلاند
real/fox | ثعلب | كيوبي, 9 ذيول
real/tiger | | رمية النمر
real/gorilla | | العملاق القرد
real/great_dane | | كابي
real/alps | | هايدي
real/trex | ديناصور | أغومون
real/spinning_tops | بلابل, بلبل | بي بليد
clues/ferrari_car | | سيارات السباق
clues/planets | | كوكب, كواكب, سبيستون
clues/soccer_ball | كرة القدم | ماجد, عامر, فواز, بسام, وليد, أنور, إينازوما, بلو لوك, إيساغي
clues/basketball | كرة السلة | حسان, سلام دانك, فادي
real/microphone | غنى, غنت, شارات, شارة, المغنية, المغني | رشا رزق, طارق العربي
clues/eiffel_tower | | كوزيت, البؤساء
real/hourglass | السفر عبر الزمن | شتاينز, أوكابي
clues/pikachu | | بيكاتشو
clues/pokeball | بوكيمون | بوكيمون, آش
real/tokyo_tower | اليابان, طوكيو | طوكيو, كونان, كيرا, سينشي, هيبارا, ران
real/torii | | المخطوفة, غيبلي
real/robot | روبوت, الآلي | فليد, غريندايزر
real/lightning | | كيلوا, تحويل
real/tropical_island | | الجزيرة المفقودة
real/black_hole | | الفراغ اللانهائي
real/fairy_castle | | سالي
clues/apple_fruit | | تفاح
real/moon | | الأكاتسوكي
`;

const GAMES = `
real/gold_coins | العملة | روبوكس, في بوكس, مونوبولي
real/cards | البطاقات | كلاش رويال
real/komodo | | ender, بالدورز
real/sea_turtle | السلحفاة | باوزر
real/trex | | يوشي, العظام
real/masks | | أكو
real/nebula | الفضاء, فضائية | أمونغ, المحتال
real/fairy_castle | | بيتش
real/scottish_castle | | لينك, زيلدا, إلدن
real/typewriter | الروائي | مارتن
real/raccoon | | ريزدنت
real/ant | الحشرات | هوللو
real/old_map | صائد الكنوز | أنتشارتد
real/cobra | | mgs
clues/creeper | | موجانغ, ستيف, أليكس, إندرمان, نيذرايت, غولم, الواردن
real/retro_pad | | باك مان, ماريو, لويجي, بونغ, أشباح
real/horses | | داتش
real/hedgehog | قنفذ | سونيك
real/fox | | تيلز
real/gorilla | | دونكي كونغ
real/emerald | زمرد, زمردات | زمردات
real/cat | | القطة, توم المتكلم
real/lava | | نذر, nether
clues/watermelon | | فروت نينجا
real/toy_bricks | مكعبات | تتريس, روبلوكس
clues/creeper | ماينكرافت | ماينكرافت, كريبر
cats/kids_gaming | | ماينكرافت, نينتندو
clues/soccer_ball | كرة القدم | fc, ألتيميت تيم
clues/ferrari_car | سباق | ماريو كارت, روكيت ليغ
clues/controller | | بلايستيشن, نينتندو سويتش
real/retro_pad | | نينتندو
real/robot | روبوت | أسترو بوت, ديترويت
real/himeji | ساموراي, اليابان | تسوشيما, سيكيرو
real/viking_ship | الإسكندنافية, النوردية | غود أوف وور, أتريوس
real/colosseum | روما | أساسنز كريد
clues/dome_rock | | القدس
real/dunes | | داست, red dead
real/chicken | | chicken
real/wolf | | ويتشر
real/great_wall | | ووكونغ
real/new_york | | gta
clues/pikachu | | تشاريزارد
real/macaw | | أنغري بيردز
real/capuchin | قرد | ووكونغ
`;

const HARRY_POTTER = `
real/broom | مكنسة, مكانس | كويدتش, كرام, سنيتش, جيني
real/sock | جورب, جوربا | دوبي
real/gold_coins | غوبلن | غرينغوتس
real/black_dog | | سيريوس, فلافي
real/great_dane | | هاغريد
real/cauldron | وصفات, جرعة | سناب, جرعة, فيليكس
real/mirror | | إيريسيد
real/komodo | تنين | تنين
real/peacock | | فوكس, العنقاء
real/mandrake | | ماندريك
real/old_map | الخريطة السحرية, خريطة | خريطة النهابين, أقسم رسميا, المشاغبة
real/candy | | ألباس دمبلدور, فريد
real/cat | | أمبريدج
real/raven | | الرمادية
real/moon | | لونا
real/cobra | | فولدمورت, ريدل, دراكو
clues/chess_puzzle | | رون ويزلي
real/emerald | حجر الفلاسفة | الفلاسفة, فلاميل
real/snowman | | هوغسميد
real/lamp | | لوموس, مطفئ
real/big_ben | | موغلز
clues/cinema | | أفلام, ريكمان
real/snowy_owl | بومة | هيدويغ
real/platform934 | | رصيف
real/kings_cross | كينغز كروس | رصيف
real/lightning | | صاعقة, برق
real/cobra | أفعى, ثعباني, ناغيني | باسيليسك, نيفيل
real/stag | | أيل, باترونوم
real/hourglass | الأداة الزمنية, الزمنية | محول الزمن
real/rat | سكابرز, فأر | بيتيغرو
real/tarantula | عنكبوت | أراغوغ
real/old_market | شارع, متجر | دياغون
- | | سيف, سليذرين
real/lion | | غريفندور
real/eagle | الحصان المجنح | بكبيك
real/horses | المجنحة الشبحية | ثيسترالز
real/wolf | مستذئب | لوبين
real/old_library | كتاب, مكتبة | حكاية الإخوة
real/moon | | ريموس لوبين
real/train_bridge | قطار | قطار
real/big_ben | | غريمولد بليس
clues/chess_puzzle | شطرنج | شطرنج
real/alnwick | قاعة, منزل, مدرسة | هوغوورتس, غرفة المتطلبات
`;

const MARVEL = `
real/ant | نملة, هانك بيم | آنت, بيم, الكم
real/black_widow | | الأرملة السوداء, بلاك ويدو, ناتالي
real/octopus | | أوكتافيوس, هايدرا
real/cards | | لوكي, ميستيريو
real/pocket_watch | | تباين الزمن, 5 سنوات, احتمالا
real/old_library | كتاب | داركهولد
real/broom | الساحرة | أغاثا
real/typewriter | المؤلف | ستان لي
real/mirror | | سترينج
real/masks | | أوزبورن
real/katana | السيف | ديدبول, نيكروسورد
real/scottish_castle | | دكتور دوم
real/wolf | | باكي
clues/chess_puzzle | | بروفيسور إكس
real/emerald | الأحجار الأبدية | ثانوس
real/nebula | | غامورا, يوندو, كويل, تاسرفيس
clues/cinema | المخرجان | روسو, endgame
clues/spiderman_mask | سبايدرمان, بيتر باركر, spider man | توم هولاند, توبي, سبايدرمان
clues/ironman_mask | آيرون مان, توني ستارك, iron man | آيرون مان, توني ستارك, iron man, روبرت داوني, هوارد ستارك, بيبر
clues/captain_shield | كابتن أمريكا, ستيف روجرز, captain america | كابتن أمريكا, ستيف روجرز, فيبرانيوم, على يسارك
clues/thor_hammer | ثور, ميولنير, ستورمبريكر, thor | ميولنير, ستورمبريكر, أورو
real/raccoon | راكون | روكيت
real/black_panther | black panther, بلاك بانثر, تي تشالا, واكاندا | واكاندا, شوري, كيلمونغر
real/temple_nepal | نيبال | كامار
real/shawarma | | شاورما
real/new_york | نيويورك | نيويورك, كوينز, ديرديفيل
real/wolverine | مخالب, wolverine | وولفرين, أدامانتيوم
real/viking_ship | أسغارد | أسغارد, asgard, بايفروست, أودين
real/eagle | | النسر, فالكون
real/robot | روبوت, ذكي الصوتي, مساعد, مساعدة | فيجن, جارفيس, فرايدي, فيرونيكا, إيديث
real/emerald | حجر الزمن | أغاموتو, أحجار
real/nebula | مجرة, كوكب, كواكب | نيبيولا, كوكب, نووير, غالاكتوس, فضاء
real/black_hole | | لا نهائية
real/moon | قمر, القمر | خونسو
real/cat | قط | غوس
real/lightning | كهربائية | ويبلاش, غاما
`;

const LOTR = `
real/bread | الخبز, خبز | ليمباس
real/crystal_ball | الكرة البلورية | بلانتير
real/octopus | المائي ذي المجسات | المراقب
real/horses | | غاندالف, أراغورن, المهر
real/pocket_watch | | ساعات
real/microphone | أغنية, غنى | حافة الليل
real/waterfall | | أرغوناث
clues/cinema | الممثل | سيركيس, مورتنسن, ماكيلين, كريستوفر لي, 2001
clues/the_one_ring | خاتم, خواتم | خاتم, غولوم, ساورون, إيسيلدور, ديغول, أقزام
real/volcano | موردور, جبل الهلاك | جبل الهلاك, باراد دور, البوابة السوداء, موردور
real/hobbiton | هوبيت, هوبتون | مقاطعة, باغينز, روزي, ميري, بيبين, هوبيت, ساموايز, there and back again
real/lava | الناري, حمم, بركانية | بالروغ, قضم
real/mont_st_michel | غوندور, ميناس تيريث | ميناس تيريث, دينيثور, بورومير, فارامير
real/alps | نيوزيلندا, جبل, جبال | كارادراس, منارات, نيوزيلندا
real/waterfall | إلف, إلفية, ريفنديل | إلروند, غالادريل, آروين, هالدير, ليغولاس
real/elephant | فيل | أوليفانت
real/eagle | | نسور
real/tarantula | عنكبوت, عنكبوتة | شيلوب
real/horses | حصان, خيول, فرسان | شادوفاكس, إيومير, إيدوراس
real/scottish_castle | قلعة, روهان | هلمز ديب, ثيودن, ميناس مورغول
real/old_library | روايات, مؤلف, كتاب | تولكين
real/concert | | هوارد شور
clues/cinema | مخرج, أوسكار | بيتر جاكسون, أوسكار
`;

const NINJAGO = `
real/komodo | تنين, تنانين | التنين, فيرستبورن
real/masks | أقنعة | أقنعة
real/toy_bricks | | عام 2011
real/katana | سيف, أسلحة | سيف
real/tall_ship | سفينة | ديستنيز, ناداخان
real/lava | نار | نار, كاي
real/lightning | برق | برق, طاقة
real/alps | جليد | جليد, القمم
real/volcano | أرض | أرض, زلازل, كول
real/waterfall | ماء, بحر | ماء, بحر, نيا, كالمار
real/toy_bricks | مكعبات, ليغو | ليغو
real/golden_temple | معبد, دير | دير
real/cobra | أفاعي, أفعى, ثعابين | سيربنتين, مفترس, بايثور, أسفيرا, هايبنوبراي
real/robot | روبوت, الآلي | روبوت, بيكسال, جوليان, زين, أوفرلورد
real/hourglass | زمن | كروكس, التقديم السريع
real/wolf | ذئب | أكيتا
real/katana | | غارمادون
clues/controller | | أوناغامي
`;

const KPOP = `
real/rainbow | | ألوان قوس قزح
real/microphone | | آردن, آهن, بيونغ, يونجين, هونغ, سونغ وون
real/concert | | هانتريكس, ساجا بويز, صن لايت
real/seoul_tower | برج | نامسان, سيول
real/tiger | نمر | ديربي, مينهوا
real/magpie | طائر, عقعق | سوسي
real/katana | | سيف
real/microphone | غناء, صوت, غنت | صوتها, توايس
real/concert | أغنية, حفل, أغاني | أغنية, نجمات, معجبين, حماس
real/korea_palace | كوري, كورية, تقليدي, كوريا | سيول, حاصد, رمح, خناجر
clues/cinema | مخرجا, استوديو, منصة | نتفليكس, سوني, ماغي كانغ
`;

const MOVIES = `
real/bicycle | stranger things | stranger things
real/chocolate | forrest gump | forrest gump
real/masks | la casa de papel, قناع | la casa de papel, قناع
real/lamp | the office | the office
real/spinning_tops | toy story | andy
real/titanic | titanic, تيتانيك | titanic, ملك العالم
real/black_hole | interstellar, بين النجوم | interstellar, 7 سنوات
real/spinning_tops | inception, استهلال, بلبل | inception, بلبل
real/colosseum | gladiator, مصارع | gladiator
real/cafe | friends, مقهى, أصدقاء | سنترال بيرك, friends, pivot
real/dunes | dune, كثيب, breaking bad, صحراء | dune, breaking bad, والتر وايت, اللون الأزرق
real/trex | jurassic, ديناصورات, ديناصور | jurassic
real/tall_ship | pirates, قراصنة | pirates
real/alcatraz | prison break, shutter island, سجن, shawshank | prison break, shutter island, shawshank
real/viking_ship | vikings, فايكنغ, فايكينغ | vikings
real/scottish_castle | game of thrones, house of the dragon, عروش | game of thrones, house of the dragon
real/alps | | winter is coming
real/big_ben | sherlock, شرلوك, لندن | sherlock
real/new_york | suits, godfather, john wick, نيويورك | suits, godfather, john wick
real/snowman | home alone | home alone
real/tropical_island | lost, جزيرة | lost
real/alnwick | harry potter, هاري بوتر | harry potter
clues/the_one_ring | lord of the rings, سيد الخواتم | lord of the rings
real/korea_palace | squid game, parasite, كوري, كورية | squid game, parasite, 456
clues/ferrari_car | fast, سيارات | fast
real/waterfall | avatar, أفاتار | أفاتار
real/chernobyl | chernobyl, تشيرنوبل, مفاعل | chernobyl
clues/eiffel_tower | | باريس
`;

const RAVEN = `
real/crystal_ball | رؤية, رؤيتها, المستقبل | رؤية, الرؤية, تتجمد
real/masks | | التنكر
real/cauldron | مطعم | طاه
real/raven | | رايفن
clues/cinema | | أنيليز, أورلاندو, كايل ماسي, مواسم, مرتين, 2003
real/golden_gate | سان فرانسيسكو | سان فرانسيسكو
real/painted_ladies | | سان فرانسيسكو
real/seattle | | سياتل
clues/basketball | رياضة | كرة السلة
real/mouse | فأر | فأر
real/big_ben | | إنجلترا
real/hotel | فندق | تيبتون
real/concert | فرقة, راب | بويز
clues/cinema | قناة, الممثل, الممثلة | ديزني
`;

const ZACK = `
real/suitcase | الحقائب | إستيبان
real/candy | الحلوى | مادي
real/orange_juice | | العصائر
real/broom | النظافة | موريل
real/bread | طهاة | باولو
clues/ferrari_car | القيادة | بريندل
clues/cinema | الممثل, الممثلة, الممثلان | ديلان, آشلي, بريندا, إيفرون, فيل لويس, أدريان, براين, movie, مواسم, 2005
real/boston | | بوسطن
real/hotel | فندق, ردهة | تيبتون, الجناح
real/cruise_ship | سفينة, on deck | سفينة, on deck, deck
real/chicken | دجاجة | دادلي
real/microphone | مغني, مغنية | مغنية, كيرت
real/hotel | كلبة لندن |
real/great_dane | كلبة | إيفانا
real/horses | ريفية | كانساس, بيلي
real/old_library | جامعة, مدرسة | ييل
`;

interface Rule { photo: string; inQuestion: string[][]; inAnswer: string[][] }

const tokensOf = (text: string) =>
  normalizeArabic(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

const parseWords = (s: string) => s.split(',').map(tokensOf).filter((w) => w.length);

function parse(...tables: string[]): Rule[] {
  return tables
    .join('\n')
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [photo, q, a] = l.split('|');
      const name = photo.trim();
      return { photo: name === '-' ? name : `${name}.jpg`, inQuestion: parseWords(q), inAnswer: parseWords(a) };
    });
}

/** Photos shown when nothing in the question has a photo of its own. They fit any question of the category. */
interface RealSet { rules: Rule[]; pool: string[]; thumb: string }

const pool = (s: string) => s.trim().split(/\s+/).map((p) => `${p}.jpg`);

export const REAL_SETS: Record<string, RealSet> = {
  'harry-potter': {
    rules: parse(HARRY_POTTER),
    pool: pool('real/alnwick real/train_bridge real/old_library real/cathedral real/old_market real/kings_cross'),
    thumb: 'harry-potter',
  },
  marvel: { rules: parse(MARVEL), pool: pool('cats/marvel real/new_york cats/marvel real/nebula'), thumb: 'marvel' },
  lotr: {
    rules: parse(LOTR),
    pool: pool('real/hobbiton real/volcano real/alps real/mont_st_michel real/scottish_castle real/waterfall'),
    thumb: 'lotr',
  },
  ninjago: { rules: parse(NINJAGO), pool: pool('real/toy_bricks real/himeji real/golden_temple real/torii'), thumb: 'ninjago' },
  'lego-dreamzzz': { rules: [], pool: ['fandoms/dreamzzz_team.jpg', 'fandoms/dreamzzz_castle_nocturnia.jpg'], thumb: 'lego-dreamzzz' },
  'kpop-demon-hunters': {
    rules: parse(KPOP),
    pool: pool('real/seoul_tower real/korea_palace real/concert real/microphone'),
    thumb: 'kpop-demon-hunters',
  },
  'foreign-movies': { rules: parse(MOVIES), pool: pool('clues/cinema real/popcorn'), thumb: 'foreign-movies' },
  'thats-so-raven': { rules: parse(RAVEN), pool: pool('real/golden_gate real/painted_ladies clues/cinema'), thumb: 'thats-so-raven' },
  'zack-and-cody': { rules: parse(ZACK), pool: pool('real/hotel real/boston real/cruise_ship'), thumb: 'zack-and-cody' },
  anime: {
    rules: parse(ANIME, ANIMALS),
    pool: pool('real/mount_fuji real/himeji real/torii real/tokyo_tower real/golden_temple cats/anime'),
    thumb: 'anime',
  },
  'video-games': { rules: parse(GAMES, ANIMALS), pool: pool('clues/controller real/retro_pad cats/kids_gaming'), thumb: 'video-games' },
  'kids-cartoons': {
    rules: parse(KIDS, ANIMALS),
    pool: pool('real/popcorn clues/castle real/balloon real/fairy_castle real/spinning_tops'),
    thumb: 'kids-cartoons',
  },
  'kids-heroes': {
    rules: parse(KIDS, ANIMALS),
    pool: pool('cats/kids_heroes real/new_york real/lightning real/golden_gate'),
    thumb: 'kids-heroes',
  },
  'kids-spacetoon': {
    rules: parse(ANIME, KIDS, ANIMALS),
    pool: pool('clues/planets real/mount_fuji real/tokyo_tower real/nebula real/torii'),
    thumb: 'kids-spacetoon',
  },
  'kids-gaming': { rules: parse(GAMES, KIDS, ANIMALS), pool: pool('cats/kids_gaming clues/controller real/retro_pad'), thumb: 'kids-gaming' },
  'kids-superkitties': { rules: [], pool: ['fandoms/superkitties_team.jpg', 'fandoms/superkitties_cavern.jpg'], thumb: 'kids-superkitties' },
};

/** Categories where a single 3D animal is swapped for a real photo of it. */
const ANIMAL_CATEGORIES = new Set(['kids-animals', 'kids-garden', 'kids-riddles', 'kids-reverse', 'khammen-sot', 'brain-teasers-ar']);

/** Animals and things with a real photo. */
const PHOTO_OF_EMOJI: Record<string, string> = Object.fromEntries(
  `🦁 lion 🐯 tiger 🐅 tiger 🐘 elephant 🐻 bear 🦊 fox 🐺 wolf 🐰 rabbit 🐇 rabbit 🐑 sheep 🐔 chicken 🐓 chicken 🦆 white_duck
   🐢 sea_turtle 🐸 frog 🦉 snowy_owl 🦅 eagle 🐿️ squirrel 🦔 hedgehog 🐌 snail 🦀 crab 🦈 shark 🦜 macaw 🐭 mouse 🐁 mouse 🐀 rat
   🐒 capuchin 🐵 capuchin 🦍 gorilla 🦝 raccoon 🦌 stag 🐍 cobra 🕷️ tarantula 🦎 chameleon 🦥 sloth 🐴 horses 🐎 horses 🐱 cat 🐈 cat
   🐈‍⬛ black_cat 🦬 bison  🫏 donkey  ⛄ snowman ☃️ snowman 🤖 robot 🦖 trex 🌕 moon 🌙 moon`
    .trim()
    .split(/\s+/)
    .reduce<[string, string][]>((list, x, i, all) => (i % 2 ? [...list, [all[i - 1].replace(/\ufe0f/g, ''), `real/${x}.jpg`]] : list), [])
    .concat([['🐼', 'clues/panda.jpg'], ['🦒', 'clues/giraffe.jpg'], ['🦓', 'clues/zebra.jpg'], ['🐞', 'clues/ladybug.jpg']])
);

export const photoOfEmoji = (emoji: string, categoryId?: string): string | undefined =>
  categoryId && ANIMAL_CATEGORIES.has(categoryId) ? PHOTO_OF_EMOJI[emoji.replace(/\ufe0f/g, '')] : undefined;

/** Older category pictures that are shown again; the others in images/cats stay out of the offline copy. */
export const USED_CATEGORY_PICTURES = Object.values(REAL_SETS)
  .flatMap((s) => [...s.pool, ...s.rules.map((r) => r.photo)])
  .filter((p, i, all) => p.startsWith('cats/') && all.indexOf(p) === i);

function has(text: string[][], phrase: string[]): boolean {
  return text.some((_, i) => i + phrase.length <= text.length && phrase.every((w, j) => text[i + j].includes(w)));
}
const forms = (text: string) => tokensOf(text).map(baseForms);
const hasAny = (text: string[][], phrases: string[][]) => phrases.some((p) => has(text, p));

const pick = (id: string, n: number) => {
  let h = 7;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return ((h ^ (h >>> 11)) >>> 0) % n;
};

/** True for the categories that always show a photo. */
export const showsRealPhotos = (categoryId?: string) => Boolean(categoryId && REAL_SETS[categoryId]);

/** The photo of something named in the question. Never something named in the answer. */
export function realQuestionPhoto(categoryId: string, question: string, answer: string): string | undefined {
  const q = forms(question);
  const a = forms(answer);
  return REAL_SETS[categoryId]?.rules.find((r) => hasAny(q, r.inQuestion) && !hasAny(a, r.inQuestion))?.photo;
}

/** A photo that fits the whole category, the same one each time for a question. Skips photos of the answer. */
export function realCategoryPhoto(categoryId: string, id: string, answer: string): string {
  const { rules, pool: photos } = REAL_SETS[categoryId];
  const a = forms(answer);
  const safe = photos.filter((p) => !rules.some((r) => r.photo === p && (hasAny(a, r.inQuestion) || hasAny(a, r.inAnswer))));
  const from = safe.length ? safe : photos;
  return from[pick(id, from.length)];
}

/** The photo of the answer itself, if there is one. */
export function realAnswerPhoto(categoryId: string, answer: string): string | undefined {
  const set = REAL_SETS[categoryId];
  if (!set) return undefined;
  // What is in brackets is often an aside, so the main part comes first
  for (const text of [answer.replace(/\(.*?\)/g, ' '), answer]) {
    const a = forms(text);
    const hit = set.rules.find((r) => hasAny(a, r.inAnswer));
    if (hit) return hit.photo === '-' ? undefined : hit.photo;
  }
  return undefined;
}

/** The small photo on a category's card. */
export const categoryThumb = (categoryId?: string): string | undefined =>
  categoryId && REAL_SETS[categoryId] ? `thumb/${REAL_SETS[categoryId].thumb}.jpg` : undefined;
