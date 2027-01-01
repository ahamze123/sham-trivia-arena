import type { PointValue, QuestionItem } from '../../types/game';
import { dedupeQuestions, makeQ } from './types';

export type BilingualRow = [PointValue, string, string, string, string];

function buildFromBilingual(prefix: string, base: QuestionItem[], rows: BilingualRow[]): QuestionItem[] {
  return dedupeQuestions([
    ...base,
    ...rows.map(([pts, qAr, aAr], i) => makeQ(`${prefix}-${i}`, pts, qAr, aAr)),
  ]);
}

/* ============================================================================
 * 1. SUPERKITTIES (القطط الخارقة) — 60 Canon Disney Junior Questions!
 * ========================================================================== */
export const SUPERKITTIES_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'ما اسم القطة البرتقالية الشجاعة قائدة فريق "القطط الخارقة" (SuperKitties)؟', 'جيني (Ginny)', 'What is the name of the brave orange tabby leader of the SuperKitties?', 'Ginny'],
  [200, 'ما لون البدلة الخارقة التي ترتديها القائدة "جيني" (Ginny)؟', 'الوردي (Pink)', 'What color is Ginny’s SuperKitty suit?', 'Pink'],
  [200, 'ما اسم القط الذكي المخترع الذي يرتدي البدلة البنفسجية في "القطط الخارقة"؟', 'سباركس (Sparks)', 'What is the name of the tech-smart kitten in the purple suit?', 'Sparks'],
  [200, 'ما اسم القط القوي اللطيف الذي يرتدي البدلة البرتقالية في "القطط الخارقة"؟', 'بادي (Buddy)', 'What is the name of the strong, big-hearted kitten in the orange suit?', 'Buddy'],
  [200, 'ما اسم القطة البيضاء الصغيرة والسريعة جداً التي ترتدي البدلة الزرقاء الفاتحة (الفيروزي)؟', 'بيتسي (Bitsy)', 'What is the name of the tiny, super-fast white kitten in the teal suit?', 'Bitsy'],
  [200, 'كم عدد القطط الأساسية في فريق "القطط الخارقة" في الموسم الأول؟', '4 قطط (جيني، سباركس، بادي، وبيتسي)', 'How many main kittens are on the SuperKitties team in Season 1?', '4 kittens (Ginny, Sparks, Buddy, and Bitsy)'],
  [200, 'ما اسم المدينة الملونة التي يحميها فريق "القطط الخارقة"؟', 'كيتيديل (Kittydale)', 'What is the name of the colorful town protected by the SuperKitties?', 'Kittydale'],
  [200, 'ما هي القوة الخارقة التي تتميز بها القطة الصغيرة "بيتسي" (Bitsy)؟', 'السرعة الخارقة (Super-Speed)', 'What is Bitsy’s main superpower?', 'Super-Speed'],
  [200, 'ما هي القوة الخارقة التي يتميز بها القط "بادي" (Buddy)؟', 'القوة الجسدية الخارقة (Super-Strength)', 'What is Buddy’s main superpower?', 'Super-Strength'],
  [200, 'ما لون فراء القطة الصغيرة السريعة "بيتسي"؟', 'أبيض بالكامل', 'What color is Bitsy’s fur?', 'White'],
  [200, 'ما لون بدلة القط المخترع "سباركس" (Sparks)؟', 'البنفسجي (Purple)', 'What color is Sparks’s superhero suit?', 'Purple'],
  [200, 'ما لون بدلة القط القوي "بادي" (Buddy)؟', 'البرتقالي (Orange)', 'What color is Buddy’s superhero suit?', 'Orange'],
  [200, 'ما اسم الجرو المدلل الشرير الذي يريد كل شيء لنفسه في "القطط الخارقة"؟', 'السيد بابي بوز (Mr. Puppypaws)', 'Who is the spoiled puppy villain who wants everything for himself?', 'Mr. Puppypaws'],
  [200, 'ما نوع الحيوان الذي تمثله الشريرة المخترعة "لاب رات" (Lab Rat)؟', 'فأرة / جرذ عالمة مجنونة (Rat)', 'What kind of animal is the mad-scientist villain Lab Rat?', 'A rat'],
  [200, 'ما نوع الحيوان الذي يمثله اللص الشرير "كات بيرغلار" (Cat Burglar)؟', 'قط لص ماكر (Cat)', 'What kind of animal is the sneaky thief villain Cat Burglar?', 'A cat'],
  [200, 'ما نوع الطائر الذي تمثله الشريرة المغرورة "زازا" (Zsa-Zsa)؟', 'طائر الكوكاتو (ببغاء أبيض متوّج — Cockatoo)', 'What kind of bird is the dramatic villain Zsa-Zsa?', 'A cockatoo'],
  [200, 'من هو أصغر عضو سناً وحجماً في فريق "القطط الخارقة"؟', 'بيتسي (Bitsy)', 'Who is the youngest and smallest member of the SuperKitties?', 'Bitsy'],
  [200, 'على أي قناة ومنصة شهيرة يُعرض مسلسل "القطط الخارقة" (SuperKitties)؟', 'ديزني جونيور وديزني بلس (Disney Junior / Disney+)', 'Which network airs the animated show SuperKitties?', 'Disney Junior and Disney+'],
  [200, 'ما هي القوة التي تستخدمها القائدة "جيني" لتسلق الجدران والإمساك بالأشياء؟', 'المخالب الخارقة (Power Claws)', 'What power does Ginny use to climb walls and grab things?', 'Power Claws'],
  [200, 'ما اسم الصيحة الحماسية التي يطلقها الفريق معاً عند التحول؟', '"سوبر كيتيز، مياو!" (SuperKitties, meow!)', 'What cheerful team cheer do they shout together?', '"SuperKitties, meow!"'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'ما اسم مركز اللعب الذي تبدأ فيه القطط يومها كقطط عادية لطيفة في كيتيديل؟', 'بير آند بلاي (Purr\'N\'Play)', 'What is the name of the indoor playspace where the kittens hang out as normal pets?', 'Purr\'N\'Play'],
  [400, 'ما اسم المقر السري تحت الأرض الذي تتحول فيه القطط إلى "القطط الخارقة"؟', 'كهف القطط الخارقة (SuperKitty Cavern)', 'What is the secret underground base beneath Purr\'N\'Play called?', 'The SuperKitty Cavern'],
  [400, 'ما اسم الحذاء السحري الذي يمنح "بيتسي" سرعتها الفائقة؟', 'أحذية بيتسي السريعة (Bitsy Boots)', 'What special footwear gives Bitsy her super-speed?', 'Bitsy Boots'],
  [400, 'ما اسم الجهاز الذكي المتطور الذي يحمله "سباركس" ويخترع به الأدوات؟', 'حقيبة وجهاز سوبر كيتي كيت (SuperKitty Kit)', 'What high-tech gadget device does Sparks use to scan clues and invent gear?', 'The SuperKitty Kit'],
  [400, 'ما اسم الحركة الخاصة التي يتكوّر فيها "بادي" مثل كرة فرو ضخمة لتحطيم العوائق؟', 'اندفاع كرة الفرو (Furball Blitz)', 'What is Buddy’s signature move where he rolls into a giant ball of fur?', 'Furball Blitz'],
  [400, 'ما اسم الأخطبوط الصامت الوفي الذي يعمل مساعداً للشريرة "لاب رات"؟', 'أوتو (Otto)', 'What is the name of Lab Rat’s loyal mute octopus assistant?', 'Otto'],
  [400, 'ماذا يحب الشرّير "كات بيرغلار" سرقته من أنحاء كيتيديل أكثر من أي شيء؟', 'الأشياء اللامعة وكرات الصوف والكنوز', 'What does Cat Burglar love stealing most around Kittydale?', 'Shiny things, yarn, and treasures'],
  [400, 'ما هي العبارة المضحكة التي تقولها القطط عندما يقع أحدها في خطأ صغير؟', '"أوبسي كيتي!" (Oopsie Kitty!)', 'What cute phrase do the SuperKitties say when someone makes a small mistake?', 'Oopsie Kitty!'],
  [400, 'كيف تعرف "القطط الخارقة" بوجود مشكلة أو حيوان يحتاج للمساعدة في كيتيديل؟', 'عبر نداء "سوبر كيتي كول" (SuperKitty Call) وأطواقها المضيئة', 'How do the SuperKitties get alerted to trouble in Kittydale?', 'The SuperKitty Call on their glowing collars'],
  [400, 'ما لون فراء القط المخترع "سباركس" (Sparks)؟', 'أصفر بنغالي مرقط بالذهبي', 'What color and pattern is Sparks’s fur?', 'Yellow Bengal with gold spots'],
  [400, 'ما لون فراء القط القوي "بادي" (Buddy)؟', 'أبيض مع بقع رمادية مزرقة (كاليكو)', 'What color is Buddy’s fur?', 'White with blue-gray patches'],
  [400, 'ما هي الصفة المميزة للقطة "جيني" عند قيادة الفريق في المهمات الصعبة؟', 'الشجاعة الفائقة والتفكير السريع والرشاقة', 'What leadership traits make Ginny a great team leader?', 'Bravery, agility, and quick thinking'],
  [400, 'ما هي أكثر صفة تسبب المشاكل للشريرة "زازا" (Zsa-Zsa) الكوكاتو؟', 'حبها المبالغ فيه للفت الأنظار والاستعراض المسرحي', 'What habit usually gets Zsa-Zsa the cockatoo into trouble?', 'Wanting to be the center of attention with theatrical schemes'],
  [400, 'ماذا يفعل "القطط الخارقة" عادةً مع الأشرار بعد إيقاف خطتهم في نهاية الحلقة؟', 'يعلمونهم درساً لطيفاً عن اللطف والمشاركة والاعتذار', 'What do the SuperKitties usually teach the villains after stopping them?', 'Kindness, sharing, empathy, and saying sorry'],
  [400, 'من هو العضو الأكبر حجماً بين القطط الأربع الأساسية والذي يعشق الطعام اللذيذ؟', 'بادي (Buddy)', 'Which of the four main kittens is the biggest and loves food?', 'Buddy'],
  [400, 'ما نوع السلالة اللطيفة قصيرة الأرجل التي تنتمي إليها القطة "بيتسي"؟', 'قطة مانشكين (Munchkin Kitten)', 'What adorable short-legged cat breed is Bitsy?', 'A Munchkin kitten'],
  [400, 'ماذا تصنع الشريرة "لاب رات" في مختبرها لإثارة الفوضى في المدينة؟', 'اختراعات مجنونة مثل أشعة الليزر وآلات الجبن العملاقة', 'What does Lab Rat build in her lab to cause chaos?', 'Wacky inventions like lasers and giant cheese machines'],
  [400, 'ما الاسم الفرعي المميز للموسم الثاني من "القطط الخارقة" ببدلات مطوّرة؟', 'سو-بير تشارجد (Su-Purr Charged)', 'What is the special subtitle of SuperKitties Season 2 with upgraded suits?', 'Su-Purr Charged'],
  [400, 'كيف تصل القطط من ملعب Purr\'N\'Play إلى مقرها السري تحت الأرض؟', 'تنزلق عبر زحليقة سرية إلى "كهف القطط الخارقة"', 'How do the kittens enter their secret cavern from Purr\'N\'Play?', 'By sliding down a secret slide into the SuperKitty Cavern'],
  [400, 'ما هو الهدف الحقيقي لمهمات "القطط الخارقة" في كيتيديل؟', 'حماية الحيوانات والناس وجعل المدينة مكاناً أكثر لطفاً ومحبة', 'What is the main mission of the SuperKitties in Kittydale?', 'Protecting pets and people and making Kittydale a kinder place'],

  // ---- HARD (600) — 20 questions ----
  [600, 'ما اسم القطة البرية الودودة من غابة كيتيديل التي انضمت لاحقاً لتصبح "القطة الخارقة الخامسة"؟', 'ويلا (Willa)', 'What is the name of the friendly wildcat from the Wild Jungle who becomes the 5th SuperKitty?', 'Willa'],
  [600, 'ما اسم الغابة البرية المجاورة للمدينة التي تعيش فيها القطة الخارقة الجديدة "ويلا"؟', 'غابة كيتيديل البرية (Kittydale Wild Jungle)', 'What is the jungle area near Kittydale where Willa lives called?', 'Kittydale Wild Jungle'],
  [600, 'ما اسم مجموعة الأشرار الأنيقين الجدد الذين ظهروا في المواسم اللاحقة من "القطط الخارقة"؟', 'ذا غلامسترز / غلامستردام (The Glamsters / Glamsterdam)', 'Who are the stylish mischievous animal villains introduced in later seasons?', 'The Glamsters (Glamsterdam)'],
  [600, 'ما هي الهواية الرقمية اللطيفة التي تقوم بها "بيتسي" على جهازها اللوحي لتوثيق المهمات؟', 'تصوير فيديوهات "فلوغ" (Case Vlogs) عن مغامرات الفريق', 'What fun hobby does Bitsy do on her tablet about their missions?', 'Recording SuperKitty case vlogs'],
  [600, 'من هي المؤلفة والمبتكرة التي أبدعت مسلسل "القطط الخارقة" (SuperKitties)؟', 'بولا روزنثال (Paula Rosenthal)', 'Who created the animated TV series SuperKitties?', 'Paula Rosenthal'],
  [600, 'في أي عام عُرضت الحلقة الأولى من مسلسل "القطط الخارقة" لأول مرة على ديزني جونيور؟', 'عام 2023 (يناير 2023)', 'In what year did SuperKitties premiere on Disney Junior?', '2023 (January 2023)'],
  [600, 'ما اسم الرقصة الموسيقية الشهيرة والمحبوبة التي يؤديها الأخطبوط "أوتو" مساعد لاب رات؟', 'رقصة أوتو (The Otto Dance)', 'What is the name of the famous musical dance performed by Otto the octopus?', 'The Otto Dance'],
  [600, 'من هو الاستوديو التلفزيوني الكبير الذي ينتج مسلسل "القطط الخارقة" بالتعاون مع ديزني؟', 'سوني بيكتشرز تيليفيجن كيدز (Sony Pictures Television – Kids)', 'Which major studio produces SuperKitties alongside Disney?', 'Sony Pictures Television – Kids'],
  [600, 'ما اسم الأوضاع المتطورة التي حصل عليها جهاز "SuperKitty Kit" الخاص بسباركس في المواسم الجديدة؟', 'وضع التيربو ووضع القط البري (Turbo & Wildcat Modes)', 'What upgraded modes does Sparks’s SuperKitty Kit gain in later seasons?', 'Turbo Mode and Wildcat Mode'],
  [600, 'بماذا تتصف سلالة القطط التي ينتمي إليها "سباركس" بلونه الأصفر المنقّط؟', 'القط البنغالي (Bengal Cat)', 'What spotted cat breed is Sparks?', 'Bengal cat'],
  [600, 'بماذا تتصف سلالة القطط التي ينتمي إليها "بادي" القوي واللطيف؟', 'القط البريطاني قصير الشعر (British Shorthair)', 'What cat breed is Buddy?', 'British Shorthair'],
  [600, 'ما اسم الحلقة الأولى الافتتاحية التي ظهرت فيها "القطط الخارقة" وهي توقف كات بيرغلار؟', 'مغامرة الخيوط الكبرى (The Great Yarn Caper)', 'What is the title of the very first SuperKitties episode?', 'The Great Yarn Caper'],
  [600, 'ماذا يستخدم "السيد بابي بوز" غالباً لتنفيذ خططه المدللة في كيتيديل؟', 'نوبات الغضب والآلات التي يسرقها أو يستولي عليها ليلفت الانتباه', 'How does Mr. Puppypaws usually try to get his way in Kittydale?', 'Throwing tantrums and snatching toys or machines for attention'],
  [600, 'ما هما الحاستين الفائقتين اللتين تستخدمهما كل "القطط الخارقة" معاً لتحديد مكان المشكلة؟', 'السمع الخارق والبصر الخارق (Super-Hearing & Vision)', 'Which two heightened senses help all the SuperKitties track trouble?', 'Super-Hearing and Super-Vision'],
  [600, 'ما هو لون الزي الذي ترتديه "جيني" في بدلتها المطورة مع خطوط القط البري؟', 'الوردي مع لمسات زرقاء وذهبية وبنفسجية', 'What accent colors appear on Ginny’s upgraded pink suit?', 'Light blue, gold, and purple wildcat stripes'],
  [600, 'ما اسم الطائر المغني الذي يحب الأضواء والمسرح ويضع ريشه بتفاخر في كل حلقة يظهر فيها؟', 'زازا (Zsa-Zsa)', 'Which showy bird villain loves spotlights and grand stages?', 'Zsa-Zsa'],
  [600, 'ماذا تفعل "القطط الخارقة" عندما ينتهي الخطر قبل أن يلاحظ البشر غيابهم عن Purr\'N\'Play؟', 'يعودون سراً إلى الملعب ويتصرفون كقطط لطيفة نائمة أو تلعب', 'What do the SuperKitties do once a mission ends so humans never find out?', 'Sneak back to Purr\'N\'Play and act like cute ordinary kittens'],
  [600, 'أي قطتين في الفريق تعتمدان أكثر على الذكاء والسرعة بدلاً من القوة العضلية؟', 'سباركس (الذكاء) وبيتسي (السرعة)', 'Which two SuperKitties rely most on brains and speed rather than muscle?', 'Sparks (brains) and Bitsy (speed)'],
  [600, 'ما اسم الصديق الأخطبوط الذي يحاول أحياناً تهدئة "لاب رات" عندما تبالغ في تجاربها؟', 'أوتو (Otto)', 'Which octopus friend sometimes tries to calm Lab Rat down?', 'Otto'],
  [600, 'ما القيمة التربوية الأهم التي يتعلمها الأطفال في كل حلقة من "القطط الخارقة"؟', 'التعاطف واللطف والعمل الجماعي وحل المشكلات بدون أذى', 'What core lesson does every SuperKitties episode celebrate?', 'Empathy, kindness, teamwork, and gentle problem-solving'],
];

/* ============================================================================
 * 2. KIDS DINOSAURS (عالم الديناصورات) — 60 Fun Kid-Friendly Questions!
 * ========================================================================== */
export const KIDS_DINOSAURS_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'ما اسم أشهر ديناصور مفترس ضخم يُلقّب بـ "ملك الديناصورات" وله ذراعان صغيرتان؟', 'تي-ريكس (تيرانوصور — T-Rex)', 'What is the most famous giant meat-eating dinosaur with tiny arms?', 'T-Rex (Tyrannosaurus rex)'],
  [200, 'ما اسم الديناصور العاشب الشهير الذي يملك 3 قرون حادة على وجهه ودرعاً خلف رأسه؟', 'ترايسيراتوبس (Triceratops)', 'Which plant-eating dinosaur has three sharp horns on its face and a big frill?', 'Triceratops'],
  [200, 'ما اسم الديناصور العملاق صاحب الرقبة الطويلة جداً الذي يأكل أوراق الأشجار العالية؟', 'براكيوصور (Brachiosaurus)', 'Which giant dinosaur had an extra-long neck to eat leaves from tall trees?', 'Brachiosaurus'],
  [200, 'كيف كانت تتكاثر جميع الديناصورات: بالولادة أم بوضع البيض؟', 'بوضع البيض (في أعشاش على الأرض)', 'Did dinosaurs have babies by giving live birth or laying eggs?', 'By laying eggs'],
  [200, 'هل عاش الإنسان القديم في نفس زمن الديناصورات؟', 'لا! انقرضت الديناصورات قبل ظهور الإنسان بملايين السنين', 'Did humans ever live at the same time as dinosaurs?', 'No! Dinosaurs went extinct millions of years before humans'],
  [200, 'ما هي الكارثة الفضائية الشهيرة التي تسببت في انقراض الديناصورات قبل 66 مليون سنة؟', 'اصطدام كويكب / نيزك عملاق بالأرض', 'What giant event from space caused the dinosaurs to go extinct 66 million years ago?', 'A giant asteroid / meteorite impact'],
  [200, 'ما اسم الديناصور الذي يمتلك صفّين من الصفائح العظمية الكبيرة على ظهره وذيلاً بأشواك؟', 'ستيغوصور (Stegosaurus)', 'Which dinosaur had big bony plates along its back and spikes on its tail?', 'Stegosaurus'],
  [200, 'ما اسم الزاحف المجنّح الشهير الذي كان يحلّق في سماء عصر الديناصورات؟', 'التيروداكتيل / البتيرانودون (Pteranodon)', 'What famous flying reptile soared through the skies alongside dinosaurs?', 'Pterodactyl / Pteranodon'],
  [200, 'ما اسم البقايا العظمية المتحجّرة في الصخور التي نعرف منها أشكال الديناصورات؟', 'الأحافير / الحفريات (Fossils)', 'What are the preserved dinosaur bones and footprints found in rock called?', 'Fossils'],
  [200, 'ما معنى كلمة "ديناصور" (Dinosaur) في اللغة اليونانية القديمة؟', 'السحلية المرعبة / العظيمة (Terrible Lizard)', 'What does the word "Dinosaur" mean in Greek?', 'Terrible lizard'],
  [200, 'ما اسم الديناصور السريع والذكي الذي يصطاد في مجموعات وظهر كثيراً في أفلام Jurassic Park؟', 'فيلوسيرابتور (Velociraptor)', 'Which fast, clever pack-hunting dinosaur became famous in Jurassic Park?', 'Velociraptor'],
  [200, 'ماذا كان يأكل الديناصور "تي-ريكس": اللحوم أم الأعشاب؟', 'اللحوم (آكل لحوم مفترس)', 'Was T-Rex a meat-eater or a plant-eater?', 'A meat-eater (carnivore)'],
  [200, 'ماذا كان يأكل الديناصور "براكيوصور" طويل الرقبة: اللحوم أم النباتات؟', 'النباتات وأوراق الأشجار (عاشب)', 'Was the long-necked Brachiosaurus a meat-eater or a plant-eater?', 'A plant-eater (herbivore)'],
  [200, 'أين يذهب الأطفال لمشاهدة هياكل الديناصورات الحقيقية العملاقة؟', 'متحف التاريخ الطبيعي (Museum)', 'Where can kids visit to see giant real dinosaur skeletons?', 'A Natural History Museum'],
  [200, 'ما اسم الزاحف البحري العملاق الذي كان يسبح في المحيطات في عصر الديناصورات؟', 'الموزاصور (Mosasaurus)', 'What giant sea reptile swam in the oceans during the age of dinosaurs?', 'Mosasaurus'],
  [200, 'كم عدداً من القرون يملك ديناصور الترايسيراتوبس (Triceratops)؟', '3 قرون', 'How many horns did Triceratops have on its head?', '3 horns'],
  [200, 'ما هي الكائنات الحية التي تعيش معنا اليوم وتُعد الأحفاد المباشرة للديناصورات؟', 'الطيور (Birds)', 'Which living animals today are the direct descendants of dinosaurs?', 'Birds'],
  [200, 'ما اسم الديناصور المدرّع الذي يشبه الدبابة ويملك مطرقة عظمية ثقيلة في طرف ذيله؟', 'أنكيلوصور (Ankylosaurus)', 'Which armored tank-like dinosaur had a heavy bone club on its tail?', 'Ankylosaurus'],
  [200, 'ما اسم الديناصور المفترس الضخم الذي يملك شراعاً ضخماً على ظهره وكان يجيد السباحة؟', 'سبينوصور (Spinosaurus)', 'Which giant predator had a huge sail on its back and loved swimming?', 'Spinosaurus'],
  [200, 'كم إصبعاً كان في كل يد صغيرة من يدي الـ "تي-ريكس"؟', 'إصبعان فقط في كل يد!', 'How many fingers did T-Rex have on each tiny hand?', 'Only 2 fingers on each hand!'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'ما اسم الديناصور طويل الرقبة والذيل جداً الذي يشبه السوط ويُعد من أطول الديناصورات؟', 'ديبلودوكس (Diplodocus)', 'Which super-long dinosaur had a whip-like tail and a long neck?', 'Diplodocus'],
  [400, 'ما اسم العالم المتخصص في الحفر والبحث عن عظام وأحافير الديناصورات؟', 'عالم الحفريات / الأحافير (Paleontologist)', 'What do we call a scientist who digs up and studies dinosaur fossils?', 'A paleontologist'],
  [400, 'ما اسم الصمغ الشجري المتحجّر الذهبي الذي وُجدت بداخله حشرات من عصر الديناصورات؟', 'الكهرمان (Amber)', 'What golden fossilized tree resin sometimes traps ancient insects from dinosaur times?', 'Amber'],
  [400, 'أي ديناصور كان أكبر حجماً وأطول من تي-ريكس بفضل شراعه الظهري الضخم؟', 'سبينوصور (Spinosaurus)', 'Which sail-backed dinosaur was even longer than T-Rex?', 'Spinosaurus'],
  [400, 'ما اسم الديناصور الذي يمتلك عرفاً أنبوبياً طويلاً خلف رأسه يشبه البوق لإصدار الأصوات؟', 'باراصورولوفس (Parasaurolophus)', 'Which duck-billed dinosaur had a long curved crest on its head like a trumpet?', 'Parasaurolophus'],
  [400, 'كم كان حجم دماغ ديناصور الستيغوصور العملاق مقارنة بحجم جسمه؟', 'صغير جداً بحجم حبة الجوز!', 'How big was the giant Stegosaurus’s brain?', 'Tiny — about the size of a walnut!'],
  [400, 'هل كانت بعض الديناصورات مثل الفيلوسيرابتور مغطاة بالريش؟', 'نعم! اكتشف العلماء أن كثيراً منها كان له ريش ملون', 'Did some dinosaurs like Velociraptor actually have feathers?', 'Yes! Scientists proved many had feathers'],
  [400, 'في أي قارات العالم عثر العلماء على أحافير الديناصورات؟', 'في جميع القارات السبع (حتى القارة القطبية الجنوبية!)', 'On how many continents have dinosaur fossils been discovered?', 'All 7 continents (even Antarctica!)'],
  [400, 'ماذا كانت تبتلع بعض الديناصورات العاشبة الكبيرة لمساعدة معدتها على طحن النباتات؟', 'حجارة ملساء صغيرة (تُسمى حصى المعدة)', 'What did some plant-eating dinosaurs swallow to help grind leaves in their stomachs?', 'Smooth stones (gastroliths)'],
  [400, 'ما هو طول أسنان ديناصور تي-ريكس الحادة تقريباً؟', 'بطول حبة الموز الكبيرة (نحو 20–30 سم مع الجذر)!', 'Roughly how big were T-Rex’s sharp teeth?', 'About the size of bananas!'],
  [400, 'ما اسم الكارثة الطبيعية النارية التي ساهمت مع النيزك في تغيير مناخ الأرض قديماً؟', 'ثوران البراكين العملاقة (Volcanoes)', 'What fiery natural disasters also erupted near the end of the dinosaur era?', 'Giant volcanoes'],
  [400, 'بماذا كان يستخدم الأنكيلوصور المطرقة الثقيلة الموجودة في نهاية ذيله؟', 'للدفاع عن نفسه وضرب سيقان الديناصورات المفترسة', 'How did Ankylosaurus use the heavy club at the end of its tail?', 'To smash predators in self-defense'],
  [400, 'ما اسم السلسلة السينمائية الأشهر التي أعادت الديناصورات للحياة في حديقة ضخمة؟', 'جوراسيك بارك (Jurassic Park)', 'What is the most famous movie series about a dinosaur theme park?', 'Jurassic Park'],
  [400, 'هل كان التيروداكتيل الطائر والموزاصور البحري يُصنّفان علمياً كديناصورات حقيقية؟', 'لا، هما زواحف طائرة وبحرية عاشت في نفس عصر الديناصورات', 'Were Pteranodon and Mosasaurus technically dinosaurs?', 'No — they were flying and marine reptiles living at the same time'],
  [400, 'كم كان الحجم الحقيقي للفيلوسيرابتور في الطبيعة مقارنة بالأفلام؟', 'صغير بحجم الديك الرومي تقريباً (وليس عملاقاً كما في الأفلام!)', 'How big was a real Velociraptor compared to the movies?', 'About the size of a turkey!'],
  [400, 'لماذا كان لـ "سبينوصور" فك طويل ورفيع يشبه التمساح؟', 'لأنه كان يصطاد الأسماك العملاقة في الأنهار', 'Why did Spinosaurus have a long narrow snout like a crocodile?', 'For catching giant fish in rivers'],
  [400, 'كم سنة تقريباً عاشت الديناصورات على كوكب الأرض قبل انقراضها؟', 'أكثر من 165 مليون سنة!', 'About how long did dinosaurs rule the Earth?', 'Over 165 million years!'],
  [400, 'بماذا كان الستيغوصور يحمي نفسه من الحيوانات المفترسة؟', 'بأربع أشواك حادة طويلة في نهاية ذيله (Thagomizer)', 'What weapon did Stegosaurus have at the tip of its tail?', 'Four sharp tail spikes'],
  [400, 'ما اسم أكبر بيضة ديناصور عُثر عليها تقريباً من حيث الحجم؟', 'بحجم كرة السلة الكبيرة!', 'About how big were the largest dinosaur eggs ever found?', 'About the size of a basketball!'],
  [400, 'كيف كان يمشي "البراكيوصور" والـ "ترايسيراتوبس": على قدمين أم على أربع؟', 'على أربع أرجل قوية', 'Did Brachiosaurus and Triceratops walk on two legs or four?', 'On four sturdy legs'],

  // ---- HARD (600) — 20 questions ----
  [600, 'ما هي العصور الثلاثة الشهيرة التي عاشت فيها الديناصورات بالترتيب؟', 'الترياسي، الجوراسي، والطباشيري (Triassic, Jurassic, Cretaceous)', 'What are the three geological periods of the Age of Dinosaurs in order?', 'Triassic, Jurassic, and Cretaceous'],
  [600, 'في أي عصر عاش "تي-ريكس" و"ترايسيراتوبس": الجوراسي أم الطباشيري؟', 'العصر الطباشيري (Cretaceous) — وليس الجوراسي!', 'Did T-Rex and Triceratops live in the Jurassic or Cretaceous period?', 'The Cretaceous period (not the Jurassic!)'],
  [600, 'أين سقط الكويكب العملاق الذي أنهى عصر الديناصورات قبل 66 مليون سنة؟', 'في شبه جزيرة يوكاتان في المكسيك (فوهة تشيكشولوب)', 'Where on Earth did the dinosaur-ending asteroid crash?', 'The Yucatán Peninsula in Mexico (Chicxulub crater)'],
  [600, 'ما اسم أكبر ديناصور عاشب عملاق تم اكتشافه في أمريكا الجنوبية وبلغ وزنه عشرات الأطنان؟', 'أرجنتينوصور (Argentinosaurus) / باتاغوتيتان', 'What is the name of one of the heaviest giant dinosaurs ever discovered in South America?', 'Argentinosaurus (or Patagotitan)'],
  [600, 'ما اسم الديناصور الصغير السريع الذي يُعد من أصغر الديناصورات المعروفة بحجم الدجاجة؟', 'كومبسوغناثوس (Compsognathus)', 'What is the name of the famous tiny chicken-sized dinosaur?', 'Compsognathus'],
  [400, 'أي ديناصور يُعرف بـ "رأس القبة" لأن جمجمته كانت سميكة جداً للتناطح؟', 'باكيسيفالوصور (Pachycephalosaurus)', 'Which dinosaur had a super-thick dome-shaped skull for headbutting?', 'Pachycephalosaurus'],
  [600, 'ما اسم أول طائر بدائي ذي ريش وأسنان يربط بين الديناصورات والطيور؟', 'أركيوبتركس (Archaeopteryx)', 'What famous feathered fossil links dinosaurs and modern birds?', 'Archaeopteryx'],
  [600, 'ما اسم القارة العملاقة الواحدة التي كانت تجمع كل يابسة الأرض عندما ظهرت الديناصورات الأولى؟', 'بانجيا (Pangaea)', 'What was the single supercontinent called when the first dinosaurs appeared?', 'Pangaea'],
  [600, 'ما اسم العالم البريطاني الذي اخترع كلمة "ديناصور" عام 1842؟', 'ريتشارد أوين (Richard Owen)', 'Which British scientist invented the word "dinosaur" in 1842?', 'Richard Owen'],
  [600, 'كيف استطاع العلماء معرفة ألوان بعض الديناصورات ذات الريش؟', 'من خلال فحص صبغات مجهرية (ميلانوسومات) محفوظة في أحافير الريش', 'How did scientists figure out the colors of some feathered dinosaurs?', 'By studying microscopic pigment cells preserved in fossil feathers'],
  [600, 'ما اسم الديناصور الذي امتلك أطول مخالب مخيفة تشبه السيوف لكنه كان يأكل النباتات؟', 'ثيريزينوصور (Therizinosaurus)', 'Which dinosaur had giant sword-like claws but was actually a plant-eater?', 'Therizinosaurus'],
  [600, 'ما اسم الديناصور المفترس الضخم من أمريكا الجنوبية الذي ينافس تي-ريكس في الحجم؟', 'غيغانوتوصور (Giganotosaurus)', 'Which massive South American carnivore rivaled T-Rex in size?', 'Giganotosaurus'],
  [600, 'كم كان عدد الأسنان في فم الديناصور ذي منقار البطة (الهادروصور)؟', 'مئات الأسنان المتراصة (تصل إلى أكثر من 1000 سن تتجدد باستمرار!)', 'How many teeth could a duck-billed dinosaur (hadrosaur) have?', 'Over 1,000 tightly packed teeth!'],
  [600, 'ما اسم الديناصور المفترس السريع ذي القرنين الصغيرين فوق عينيه مثل الثور؟', 'كارنوتوروس (Carnotaurus)', 'Which fast predatory dinosaur had two bull-like horns above its eyes?', 'Carnotaurus'],
  [600, 'ما اسم الحشرة التي تسبّب ذكرها الشهير في فيلم Jurassic Park باستخراج دم الديناصورات من الكهرمان؟', 'البعوضة (Mosquito)', 'Which insect trapped in amber inspired the story of Jurassic Park?', 'A mosquito'],
  [600, 'أي منهما كان أقرب زمنياً لنا اليوم: "تي-ريكس" أم الفارق الزمني بين "تي-ريكس" و"ستيغوصور"؟', 'تي-ريكس أقرب لنا زمنياً (66 مليون سنة) من المسافة بينه وبين ستيغوصور (80+ مليون سنة)!', 'Did T-Rex live closer in time to humans or to Stegosaurus?', 'Closer to humans! (80+ million years separated Stegosaurus and T-Rex)'],
  [600, 'ما اسم هيكل "تي-ريكس" الأكثر اكتمالاً وشهرةً المعروض في متحف شيكاغو؟', 'سو (Sue)', 'What is the nickname of the most famous complete T-Rex skeleton in Chicago?', 'Sue'],
  [600, 'ما اسم المجموعة العلمية التي تنتمي إليها الديناصورات العملاقة طويلة الرقبة مثل براكيوصور وديبلودوكس؟', 'الصوروبودات (Sauropods)', 'What scientific group do long-necked giants like Brachiosaurus and Diplodocus belong to?', 'Sauropods'],
  [600, 'ما اسم الديناصور الذي سُمّي "سارق البيض" بالخطأ بينما كان في الحقيقة يحمي عشه وبيضه؟', 'أوفيرابتور (Oviraptor)', 'Which dinosaur was wrongly named "egg thief" when it was really protecting its own nest?', 'Oviraptor'],
  [600, 'ماذا حدث للثدييات الصغيرة بعد انقراض الديناصورات العملاقة؟', 'ازدهرت وتطورت لتملأ الأرض لاحقاً', 'What happened to small mammals after the giant dinosaurs disappeared?', 'They thrived and evolved into the mammals we know today'],
];

/* ============================================================================
 * 3. KIDS SPACE & PLANETS (الفضاء والكواكب للصغار) — 60 Fun Space Questions!
 * ========================================================================== */
export const KIDS_SPACE_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'كم عدد الكواكب في مجموعتنا الشمسية؟', '8 كواكب', 'How many planets are in our Solar System?', '8 planets'],
  [200, 'ما هو الكوكب الذي نعيش عليه جميعاً ويُعرف بالكوكب الأزرق؟', 'كوكب الأرض (Earth)', 'Which planet do we live on, known as the Blue Planet?', 'Earth'],
  [200, 'أي كوكب يُعرف بـ "الكوكب الأحمر" بسبب تراب الحديد الصدئ على سطحه؟', 'كوكب المريخ (Mars)', 'Which planet is famous as the "Red Planet"?', 'Mars'],
  [200, 'أي كوكب مشهور بحلقاته الدائرية الرائعة المكونة من الجليد والصخور؟', 'كوكب زحل (Saturn)', 'Which planet is famous for its huge sparkling rings?', 'Saturn'],
  [200, 'ما هو أكبر كوكب في مجموعتنا الشمسية بالكامل؟', 'كوكب المشتري (Jupiter)', 'What is the biggest planet in our Solar System?', 'Jupiter'],
  [200, 'ما هو أقرب كوكب إلى الشمس وأصغر كوكب في المجموعة الشمسية؟', 'كوكب عطارد (Mercury)', 'What is the smallest planet and the closest one to the Sun?', 'Mercury'],
  [200, 'هل الشمس كوكب أم نجم عملاق متوهج؟', 'نجم عملاق متوهج (Star)', 'Is the Sun a planet or a giant glowing star?', 'A giant glowing star'],
  [200, 'ما اسم الجرم السماوي المضيء الذي يدور حول الأرض ويظهر في السماء ليلاً؟', 'القمر (The Moon)', 'What bright body orbits Earth and shines in the night sky?', 'The Moon'],
  [200, 'ماذا نسمي الشخص الذي يرتدي بدلة خاصة ويسافر في الصواريخ إلى الفضاء؟', 'رائد الفضاء (Astronaut)', 'What do we call a person who travels into outer space?', 'An astronaut'],
  [200, 'لماذا يطفو رواد الفضاء في الهواء داخل المحطة الفضائية وكأنهم يطيرون؟', 'بسبب انعدام الجاذبية (Microgravity)', 'Why do astronauts float in the air inside a space station?', 'Because of zero/micro-gravity'],
  [200, 'ما اسم المجرة الحلزونية الضخمة التي تقع فيها شمسنا وكوكب الأرض؟', 'مجرة درب التبانة (Milky Way)', 'What is the name of the galaxy where Earth and the Sun live?', 'The Milky Way'],
  [200, 'ما اسم المركبة الضخمة التي تنطلق بنيران قوية لتحمل رواد الفضاء خارج الأرض؟', 'الصاروخ الفضائي (Space Rocket)', 'What powerful vehicle blasts off with fire to carry astronauts into space?', 'A space rocket'],
  [200, 'كم قمراً طبيعياً يدور حول كوكب الأرض؟', 'قمر واحد فقط', 'How many natural moons orbit Earth?', '1 moon'],
  [200, 'ما اسم أبعد كوكب أزرق عاصف عن الشمس في المجموعة الشمسية؟', 'كوكب نبتون (Neptune)', 'What is the farthest windy blue planet from the Sun?', 'Neptune'],
  [200, 'ما اسم الظاهرة الجميلة التي يغطي فيها القمر قرص الشمس في النهار فتظلم السماء للحظات؟', 'كسوف الشمس (Solar Eclipse)', 'What happens when the Moon blocks the Sun during the daytime?', 'A solar eclipse'],
  [200, 'ما اسم الكوكب القزم الصغير الذي كان يُعد الكوكب التاسع سابقاً؟', 'بلوتو (Pluto)', 'Which famous dwarf planet used to be counted as the 9th planet?', 'Pluto'],
  [200, 'هل يمكننا سماع صوت الصراخ أو الموسيقى في الفضاء الخارجي المفتوح؟', 'لا! الفضاء صامت تماماً لأنه لا يوجد هواء ينقل الصوت', 'Can you hear sounds in outer space?', 'No! Space is totally silent because there is no air'],
  [200, 'ما اسم الكرات الجليدية الفضائية ذات الذيل الطويل المضيء عندما تقترب من الشمس؟', 'المذنّبات (Comets)', 'What icy space objects grow a long glowing tail near the Sun?', 'Comets'],
  [200, 'ما اسم الكوكب اللامع جداً الذي نراه أحياناً عند الفجر والغروب وهو أسخن كوكب؟', 'كوكب الزهرة (Venus)', 'Which super-bright planet is the hottest planet in our Solar System?', 'Venus'],
  [200, 'ما هي الأداة المقربة التي ننظر بها إلى النجوم والكواكب البعيدة من الأرض؟', 'التلسكوب (المقراب — Telescope)', 'What instrument helps us look closely at distant stars and planets?', 'A telescope'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'من هو أول إنسان في التاريخ مشى على سطح القمر عام 1969؟', 'نيل أرمسترونغ (Neil Armstrong)', 'Who was the first human ever to walk on the Moon in 1969?', 'Neil Armstrong'],
  [400, 'ما اسم الرحلة الفضائية التاريخية التي هبطت بأول البشر على القمر؟', 'أبولو 11 (Apollo 11)', 'What was the name of the historic mission that landed humans on the Moon?', 'Apollo 11'],
  [400, 'ما اسم البيت الفضائي العملاق الذي يعيش ويعمل فيه رواد الفضاء وهم يدورون حول الأرض؟', 'محطة الفضاء الدولية (ISS)', 'What is the giant space home orbiting Earth where astronauts live and work?', 'The International Space Station (ISS)'],
  [400, 'ما اسم العربات الآلية الذكية التي أرسلتها ناسا لتتجول وتصور سطح كوكب المريخ؟', 'عربات الروفر (مثل كيريوسيتي وبيرسيفيرانس — Rovers)', 'What are the robotic cars exploring the surface of Mars called?', 'Mars Rovers (like Curiosity and Perseverance)'],
  [400, 'أي كوكب في المجموعة الشمسية يدور مائلاً على جنبه تماماً مثل برميل يتدحرج؟', 'كوكب أورانوس (Uranus)', 'Which planet spins sideways on its side like a rolling barrel?', 'Uranus'],
  [400, 'ما اسم العاصفة العملاقة الحمراء المستمرة منذ مئات السنين على سطح كوكب المشتري؟', 'البقعة الحمراء العظيمة (The Great Red Spot)', 'What is the giant centuries-old storm on Jupiter called?', 'The Great Red Spot'],
  [400, 'ما اسم الأضواء الملونة الخضراء والبنفسجية الراقصة في سماء القطبين ليلاً؟', 'الشفق القطبي (Aurora)', 'What are the glowing green and purple dancing lights in the polar sky called?', 'Aurora (Northern/Southern Lights)'],
  [400, 'كم تستغرق الأرض تقريباً لتكمل دورة كاملة حول الشمس (سنة واحدة)؟', '365 يوماً وربع اليوم', 'How long does Earth take to orbit the Sun once?', '365 and a quarter days'],
  [400, 'كم ساعة تستغرق الأرض لتدور حول نفسها دورة واحدة تصنع الليل والنهار؟', '24 ساعة', 'How long does Earth take to spin once to make day and night?', '24 hours'],
  [400, 'ما اسم المنطقة الفضائية ذات الجاذبية الهائلة التي لا يستطيع حتى الضوء الهروب منها؟', 'الثقب الأسود (Black Hole)', 'What space object has gravity so strong that even light cannot escape it?', 'A black hole'],
  [400, 'ما اسم التلسكوب الفضائي الشهير الذي التقط أجمل صور المجرات منذ عام 1990؟', 'تلسكوب هابل الفضائي (Hubble)', 'What famous space telescope has taken iconic space photos since 1990?', 'The Hubble Space Telescope'],
  [400, 'ماذا يحدث لوزنك لو وقفت على سطح القمر مقارنة بوزنك على الأرض؟', 'يصبح وزنك أخف 6 مرات فتستطيع القفز عالياً جداً!', 'What happens to your weight if you stand on the Moon?', 'You weigh 6 times less, so you can jump super high!'],
  [400, 'لماذا ستبقى آثار أقدام رواد الفضاء على القمر ملايين السنين دون أن تُمحى؟', 'لأنه لا توجد رياح ولا أمطار على القمر تمحوها', 'Why will astronauts’ footprints on the Moon stay there for millions of years?', 'Because there is no wind or rain on the Moon'],
  [400, 'كم دقيقة يستغرق ضوء الشمس تقريباً ليصل إلينا على كوكب الأرض؟', 'حوالي 8 دقائق و20 ثانية', 'About how long does sunlight take to travel from the Sun to Earth?', 'About 8 minutes and 20 seconds'],
  [400, 'ما اسم الظاهرة التي نراها كخطوط مضيئة سريعة في سماء الليل وتسمى "النجوم المتساقطة"؟', 'الشهب (Shooting Stars / Meteors)', 'What are the bright streaks flashing across the night sky called?', 'Meteors (shooting stars)'],
  [400, 'هل يستطيع رائد الفضاء الوقوف على سطح كوكب المشتري أو زحل؟', 'لا! لأنهما كوكبان غازيان عملاقان بلا أرض صلبة', 'Could an astronaut stand on Jupiter or Saturn?', 'No! They are gas giants with no solid surface'],
  [400, 'ما اسم أول تلسكوب فضائي عملاق باللون الذهبي أُطلق حديثاً ليرى أعمق المجرات؟', 'تلسكوب جيمس ويب الفضائي (James Webb)', 'What is the new golden space telescope seeing deeper into space than ever?', 'The James Webb Space Telescope'],
  [400, 'أي كوكب يمتلك أطول وأسرع رياح عاتية في المجموعة الشمسية بأكملها؟', 'كوكب نبتون (Neptune)', 'Which planet has the fastest, wildest winds in the Solar System?', 'Neptune'],
  [400, 'ما اسم المذنّب الشهير الذي يزور سماء الأرض مرة كل 76 سنة تقريباً؟', 'مذنّب هالي (Halley\'s Comet)', 'Which famous comet visits Earth’s skies about once every 76 years?', 'Halley’s Comet'],
  [400, 'كم مرة يشاهد رواد محطة الفضاء الدولية شروق الشمس وغروبها في يوم واحد؟', '16 مرة في اليوم الواحد!', 'How many sunrises do astronauts on the ISS see every single day?', '16 sunrises every day!'],

  // ---- HARD (600) — 20 questions ----
  [600, 'ما هو الكوكب الوحيد في المجموعة الشمسية الذي يدور حول نفسه بالعكس (الشمس تشرق فيه من الغرب)؟', 'كوكب الزهرة (Venus) (ومعه أورانوس المائل)', 'Which planet spins backwards so the Sun rises in the west?', 'Venus'],
  [600, 'ما اسم أعلى بركان وجبل في المجموعة الشمسية كلها، ويقع على كوكب المريخ؟', 'جبل أوليمبوس مونس (Olympus Mons — ارتفاعه 3 أضعاف إيفرست!)', 'What is the tallest volcano in the entire Solar System, located on Mars?', 'Olympus Mons (3× taller than Everest!)'],
  [600, 'ما اسم أول مخلوق حي (كلبة شهيرة) سافر في مدار حول الأرض عام 1957؟', 'الكلبة لايكا (Laika)', 'What was the name of the famous dog that orbited Earth in 1957?', 'Laika'],
  [600, 'من هو أول إنسان في التاريخ سافر إلى الفضاء الخارجي عام 1961؟', 'يوري غاغارين (Yuri Gagarin)', 'Who was the very first human to travel into outer space in 1961?', 'Yuri Gagarin'],
  [600, 'أي كوكب غازي خفيف الكثافة لدرجة أنه لو وُجد بحر عملاق يكفيه لطفا فوق الماء؟', 'كوكب زحل (Saturn)', 'Which giant planet is so light in density that it could float in a giant bathtub?', 'Saturn'],
  [600, 'ما اسم أكبر قمر في المجموعة الشمسية كلها، ويدور حول كوكب المشتري؟', 'غانيميد (Ganymede)', 'What is the largest moon in the entire Solar System (orbiting Jupiter)?', 'Ganymede'],
  [600, 'ما اسم أكبر قمر يدور حول كوكب زحل وله غلاف جوي سميك وبحيرات ميثان؟', 'تيتان (Titan)', 'What is Saturn’s largest moon, famous for its thick atmosphere?', 'Titan'],
  [600, 'ما اسم المروحية الصغيرة المذهلة التي طارت لأول مرة في سماء كوكب المريخ؟', 'إنجينويتي (Ingenuity)', 'What was the name of NASA’s tiny helicopter that flew on Mars?', 'Ingenuity'],
  [600, 'أين يقع "حزام الكويكبات" الرئيسي المليء بالصخور الفضائية؟', 'بين كوكبي المريخ والمشتري', 'Where is the main Asteroid Belt located in our Solar System?', 'Between Mars and Jupiter'],
  [600, 'ما اسم القمرين الصغيرين اللذين يدوران حول كوكب المريخ؟', 'فوبوس وديموس (Phobos & Deimos)', 'What are the names of Mars’s two tiny moons?', 'Phobos and Deimos'],
  [600, 'لماذا يطول قامة رواد الفضاء حوالي 3 إلى 5 سم أثناء وجودهم في الفضاء؟', 'لأن انعدام الجاذبية يسمح لفقرات الظهر بالتمدد قليلاً!', 'Why do astronauts actually grow about 2 inches taller in space?', 'Zero gravity lets their spine stretch out!'],
  [600, 'ما اسم أقرب نجم إلينا بعد الشمس؟', 'بروكسيما سنتوري (Proxima Centauri)', 'What is the closest star to Earth after the Sun?', 'Proxima Centauri'],
  [600, 'ما اسم المركبة الفضائية التي غادرت المجموعة الشمسية وهي أبعد جسم صنعه الإنسان؟', 'فوييجر 1 (Voyager 1)', 'Which spacecraft is the farthest human-made object from Earth?', 'Voyager 1'],
  [600, 'ما اسم المجرة الحلزونية العملاقة الأقرب لمجرتنا درب التبانة؟', 'مجرة أندروميدا (المرأة المسلسلة — Andromeda)', 'What is the closest major galaxy to our Milky Way?', 'The Andromeda Galaxy'],
  [600, 'على أي كوكب يكون "اليوم الواحد" أطول من "السنة الكاملة" عليه؟', 'كوكب الزهرة (Venus)!', 'On which planet is a single day longer than its entire year?', 'Venus!'],
  [600, 'ما هي الكلمات الشهيرة التي قالها نيل أرمسترونغ لحظة وضعه قدمه على القمر؟', '"خطوة صغيرة لإنسان، وقفزة عملاقة للبشرية"', 'What famous line did Neil Armstrong say when stepping onto the Moon?', '"One small step for man, one giant leap for mankind"'],
  [600, 'كيف يأكل رواد الفضاء الخبز والملح في الفضاء دون أن تتطاير الفتات؟', 'يستخدمون خبز التورتيلا وملحاً سائلاً بدل الفتات!', 'How do astronauts eat bread and salt without crumbs floating everywhere?', 'They use tortillas and liquid salt!'],
  [600, 'ما اسم العالم الفلكي الإيطالي الذي وجّه التلسكوب نحو السماء واكتشف أقمار المشتري عام 1610؟', 'غاليليو غاليلي (Galileo Galilei)', 'Which scientist pointed a telescope at Jupiter and discovered its moons in 1610?', 'Galileo Galilei'],
  [600, 'في أي فصل يبدو كوكب بلوتو مزيناً ببقعة جليدية ضخمة على شكل "قلب"؟', 'قلب بلوتو الجليدي (منطقة تومبو — Tombaugh Regio)', 'What cute shape was discovered in bright ice on Pluto’s surface?', 'A giant heart shape!'],
  [600, 'هل يمكن لرائد الفضاء أن يبكي وتسيل دموعه على خده في الفضاء؟', 'لا! تتجمع الدموع على شكل كرات ماء صغيرة فوق العين بسبب انعدام الجاذبية', 'Do tears run down an astronaut’s cheeks in space?', 'No! In zero gravity, tears form floating water bubbles on their eyes'],
];

/* ============================================================================
 * 4. KIDS WEIRD & FUNNY ANIMALS (مواقف وغرائب الحيوانات المضحكة) — 60 Questions!
 * ========================================================================== */
export const KIDS_WEIRD_ANIMALS_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'ما هو الحيوان الأسترالي اللطيف الذي يُلقّب بـ "أسعد حيوان في العالم" لأنه يبتسم دائماً للصور؟', 'الكوكا (Quokka)', 'Which cute Australian animal is called the "happiest animal on Earth" for always smiling?', 'The Quokka'],
  [200, 'ما الحيوان البحري العجيب الذي يملك 3 قلوب و9 أدمغة ودمه لونه أزرق؟', 'الأخطبوط (Octopus)', 'Which sea creature has 3 hearts, 9 brains, and blue blood?', 'The Octopus'],
  [200, 'ما هو الطائر الوردي الطويل الذي يعشق النوم والوقوف على ساق واحدة فقط؟', 'طائر الفلامنغو (Flamingo)', 'Which pink bird loves standing and even sleeping on just one leg?', 'The Flamingo'],
  [200, 'ما هو الحيوان الضخم الوحيد تقريباً بين الثدييات البرية الذي لا يستطيع القفز أبداً؟', 'الفيل (Elephant)', 'Which giant land mammal cannot jump at all?', 'The Elephant'],
  [200, 'ما هو الحيوان الكسول جداً الذي يتحرك ببطء شديد وينام معلقاً على الأشجار معظم يومه؟', 'الكسلان (Sloth)', 'Which super-slow animal hangs upside down in trees most of the day?', 'The Sloth'],
  [200, 'ما هو الحيوان الأسترالي المضحك الذي تكون فضلاته على شكل "مكعبات" مربعة تماماً؟', 'الومبت (Wombat)', 'Which funny Australian animal produces cube-shaped poop?', 'The Wombat'],
  [200, 'كيف يطلب طائر البطريق اللطيف الزواج من بطريقة رومانسية مضحكة؟', 'يقدم لها أجمل حصاة (حجر صغير أملس) يجدها على الشاطئ!', 'How does a penguin propose to its mate?', 'By gifting the smoothest pebble it can find!'],
  [200, 'ماذا يفعل "ثعلب البحر" اللطيف مع صديقه عندما ينامان فوق الماء حتى لا ينجرفا بعيداً؟', 'يمسكان بأيدي بعضهما وهما نائمان!', 'What adorable thing do sea otters do while sleeping in the water?', 'They hold hands so they don’t drift apart!'],
  [200, 'ما لون لسان الزرافة الطويل جداً الذي تستخدمه لقطف أوراق الأشجار؟', 'بنفسجي مائل للأزرق الداكن (ليحميها من حروق الشمس!)', 'What color is a giraffe’s super-long tongue?', 'Dark purple-blue (to prevent sunburn!)'],
  [200, 'ما هو الحيوان اللطيف الودود الذي يُعد أكبر قارض في العالم وتحب كل الحيوانات الجلوس فوقه؟', 'الكابيبارا (Capybara)', 'Which super-chill giant rodent is friends with almost every animal?', 'The Capybara'],
  [200, 'كم تبلغ مدة نوم الكوالا تقريباً في اليوم الواحد؟', 'حتى 20–22 ساعة في اليوم!', 'Up to how many hours a day does a koala sleep?', 'Up to 20–22 hours a day!'],
  [200, 'بماذا تتذوق الفراشة رحيق الأزهار اللذيذ؟', 'بأقدامها (أرجلها)!', 'What body part does a butterfly use to taste flowers?', 'Its feet!'],
  [200, 'أي حيوان صحراوي يملك 3 جفون في كل عين ليحمي نفسه من رمال العواصف؟', 'الجمل (Camel)', 'Which desert animal has 3 eyelids on each eye to block sand?', 'The Camel'],
  [200, 'ما هو أسرع حيوان بري في العالم، ومع ذلك لا يستطيع الزئير بل يموء مثل القطط؟', 'الفهد الصياد (Cheetah)', 'Which fastest land animal cannot roar and actually meows like a house cat?', 'The Cheetah'],
  [200, 'كيف ينام الدولفين الذكي في البحر دون أن يغرق أو يتوقف عن التنفس؟', 'ينام بنصف دماغه فقط ويبقي عيناً واحدة مفتوحة!', 'How does a dolphin sleep without drowning?', 'With half its brain asleep and one eye open!'],
  [200, 'ما هو الطائر الضخم الذي يملك عيناً أكبر من حجم دماغه كله؟', 'النعامة (Ostrich)', 'Which giant bird has an eyeball bigger than its own brain?', 'The Ostrich'],
  [200, 'ما لون جلد الدب القطبي الحقيقي تحت فرائه الأبيض؟', 'أسود بالكامل! (وفراؤه شفاف يعكس الضوء)', 'What color is a polar bear’s skin underneath its white fur?', 'Black! (And its fur is actually clear)'],
  [200, 'ما هو الحيوان البحري الوحيد الذي يحمل فيه الأب (الذكر) البيض والصغار في بطنه؟', 'حصان البحر (Seahorse)', 'In which sea creature does the dad carry the babies instead of the mom?', 'The Seahorse'],
  [200, 'كم سنة يستطيع الحلزون الصغير أن ينام متواصلاً إذا كان الطقس جافاً جداً؟', 'حتى 3 سنوات متواصلة!', 'Up to how many years can a snail sleep straight if the weather is too dry?', 'Up to 3 years!'],
  [200, 'ما هو الحيوان الجبلي المضحك الذي يبصق عندما ينزعج أو يغضب؟', 'اللاما (Llama)', 'Which fluffy mountain animal famously spits when annoyed?', 'The Llama'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'لماذا يصبح لون طائر الفلامنغو وردياً مع أنه يولد بريش رمادي؟', 'بسبب طعامه المفضل من الروبيان والطحالب الوردية!', 'Why are flamingos pink when they are born gray?', 'Because of the shrimp and algae they eat!'],
  [400, 'كيف يبلع الضفدع طعامه بطريقة عجيبة ومضحكة؟', 'يغمض عينيه بقوة ويدفعهما للأسفل لمساعدة الطعام على النزول!', 'What weird thing does a frog do with its eyes to swallow food?', 'It pulls its eyeballs down to push food down its throat!'],
  [400, 'ما لون العرق الطبيعي العجيب الذي يفرزه فرس النهر لحماية جلده من الشمس؟', 'وردي محمّر (مثل واقي شمس طبيعي!)', 'What color is the natural sunscreen sweat that hippos make?', 'Pinkish-red!'],
  [400, 'ما هو الحيوان الغريب في أستراليا الذي له منقار بطة وذيل قندس ويضع البيض مع أنه من الثدييات؟', 'خلد الماء (منقار البط — Platypus)', 'Which weird Australian mammal has a duck bill and lays eggs?', 'The Platypus'],
  [400, 'ما اسم المخلوق المائي المكسيكي الوردي الذي يبتسم دائماً ويستطيع إنبات يده وذيله مجدداً؟', 'الأكسولوتل (Axolotl)', 'Which smiling Mexican water creature can regrow its own legs and tail?', 'The Axolotl'],
  [400, 'ماذا يفعل الماعز المغربي في غابات الأرغان بطريقة مدهشة ومضحكة؟', 'يتسلق الأشجار العالية ويقف على أغصانها ليأكل الثمار!', 'What hilarious thing do goats in Morocco do in argan forests?', 'They climb right up into the trees and balance on branches!'],
  [400, 'ما اسم الحوت القطبي الملقب بـ "وحيد قرن البحر" لأن له ناباً حلزونياً طويلاً على رأسه؟', 'النروال (Narwhal)', 'Which Arctic whale is called the "unicorn of the sea" for its long spiral tusk?', 'The Narwhal'],
  [400, 'هل صحيح أن البقر يتخذ لنفسه "أفضل صديق" ويحزن إذا ابتعد عنه؟', 'نعم! أثبتت الدراسات أن للأبقار أصدقاء مفضلين يتوترن عند الفراق', 'Do cows actually have best friends?', 'Yes! Studies show cows get stressed when separated from their best friend'],
  [400, 'أي حيوان صحراوي ظريف يقف منتصباً على رجليه الخلفيتين كالحارس ويراقب السماء؟', 'الميركات / السرقاط (Meerkat)', 'Which cute desert animal stands upright on two feet like a lookout guard?', 'The Meerkat'],
  [400, 'إلى أي جهة تنعطف الخفافيش دائماً تقريباً عند خروجها من الكهف ليلاً؟', 'إلى جهة اليسار!', 'Which way do bats almost always turn when flying out of a cave?', 'To the left!'],
  [400, 'كيف تتعرف النملة على صديقاتها وتخبرهن بمكان السكر والطعام؟', 'عن طريق قرون الاستشعار وترك أثر رائحة على الأرض', 'How do ants tell their friends where yummy food is?', 'Using their antennae and scent trails'],
  [400, 'هل تستطيع البومة تحريك عينيها يميناً ويساراً مثلنا؟', 'لا! عيناها ثابتتان، لذلك تدير رأسها تقريباً دورة كاملة (270 درجة)!', 'Can an owl move its eyes side to side like humans?', 'No! Its eyes are fixed, so it turns its whole head 270 degrees!'],
  [400, 'ما هو الحيوان البحري المدهش الذي يغيّر لون جلده وملمسه في أقل من ثانية ليختفي تماماً؟', 'الأخطبوط (أو الحبار)', 'Which sea animal changes both color and skin texture in under a second?', 'The Octopus (or Cuttlefish)'],
  [400, 'كيف يضحك الجرذان والفئران عندما تدغدغها في بطنها؟', 'تضحك بصوت عالٍ جداً فوق سمع البشر وتقفز فرحاً!', 'What happens when scientists tickle rats on the belly?', 'They giggle in ultrasonic chirps and hop with joy!'],
  [400, 'هل تملك سمكة القرش أي عظام في جسمها؟', 'لا! هيكلها كله من الغضاريف المرنة (مثل طرف أنفنا!)', 'How many bones does a shark have in its body?', 'Zero! Its whole skeleton is made of flexible cartilage'],
  [400, 'ما اسم الطائر الصغير الوحيد الذي يستطيع الطيران إلى الخلف (ريفرس)!', 'الطائر الطنّان (Hummingbird)', 'Which tiny bird is the only bird that can fly backwards?', 'The Hummingbird'],
  [400, 'هل يستطيع التمساح إخراج لسانه خارج فمه؟', 'لا! لسانه ملتصق بقاع فمه ولا يخرج أبداً', 'Can a crocodile stick its tongue out?', 'No! Its tongue is attached to the bottom of its mouth'],
  [400, 'ما هي الحشرة التي ترقص "رقصة الاهتزاز" لتشرح لزميلاتها عنوان حقل الزهور؟', 'النحلة (Honeybee — Waggle Dance)', 'Which insect does a "waggle dance" to give directions to flowers?', 'The Honeybee'],
  [400, 'كم عظمة موجودة في رقبة الزرافة الطويلة جداً مقارنة برقبة الإنسان؟', 'نفس العدد بالضبط: 7 عظمات فقط (لكنها ضخمة جداً)!', 'How many neck bones does a giraffe have compared to a human?', 'The exact same number: 7!'],
  [400, 'أي حيوان ذكي يملك بصمات أصابع مطابقة تقريباً لبصمات الإنسان؟', 'الكوالا (Koala)', 'Which cute Australian animal has fingerprints almost identical to humans?', 'The Koala'],

  // ---- HARD (600) — 20 questions ----
  [600, 'ما اسم القشريات البحرية الملونة الصغيرة التي تضرب بلكمة سريعة جداً تغلي الماء حولها؟', 'جمبري السرعوف (Mantis Shrimp)', 'Which colorful sea creature punches so fast it makes the water boil?', 'The Mantis Shrimp'],
  [600, 'ما اسم الحيوان المضحك الذي يتظاهر بالموت التام ويغلق عينيه عندما يشعر بالخطر؟', 'الأبوسوم (Opossum)', 'Which animal famously "plays dead" whenever it gets scared?', 'The Opossum'],
  [600, 'كم عيوناً يملك العنكبوت عادةً، وكم عيوناً يملك النحل؟', 'معظم العناكب لها 8 عيون، والنحلة لها 5 عيون!', 'How many eyes does a honeybee have?', '5 eyes! (2 big compound eyes + 3 tiny eyes on top)'],
  [600, 'ما هو الكائن البحري الذي يملك أسناناً مجهرية تفوق 10,000 سن على لسانه الصغير؟', 'الحلزون (Snail)', 'Which tiny garden creature has thousands of microscopic teeth on its tongue?', 'The Snail'],
  [600, 'لماذا يأكل الباندا الخيزران طوال اليوم لمدة 12 ساعة تقريباً؟', 'لأن الخيزران قليل السعرات الغذائية فيحتاج لأكل كميات هائلة!', 'Why do pandas spend up to 12 hours a day eating bamboo?', 'Because bamboo is very low in nutrients, so they must eat tons of it!'],
  [600, 'ما هو الثديي الصغير الوحيد الذي يستطيع الطيران الحقيقي بجناحيه؟', 'الخفاش (Bat)', 'What is the only mammal capable of true powered flight?', 'The Bat'],
  [600, 'كم قلباً يملك دودة الأرض الصغيرة تحت التربة؟', '5 أزواج من القلوب (أقواس أبهرية تضخ الدم)', 'How many heart-like arches does an earthworm have?', '5 pairs of hearts'],
  [600, 'أين توجد أذن الجندب (صرصور الحقل)؟', 'على ساقيه الأماميتين (أو بطنه)!', 'Where are a cricket’s ears located?', 'On its front legs!'],
  [600, 'لماذا لا يمشي الكنغر ولا طائر الإيمو إلى الخلف أبداً؟', 'بسبب شكل أقدامهما وذيل الكنغر الضخم (ولهذا هما على شعار أستراليا رمزاً للتقدم للأمام!)', 'Why are the kangaroo and emu on Australia’s coat of arms?', 'Because neither animal can walk backwards — symbolizing moving forward!'],
  [600, 'كيف يميز السنجاب مكان الجوز الذي دفنه تحت التراب في الشتاء؟', 'بذاكرة مكانية مذهلة وحاسة شم قوية (وينسى بعضها فتنمو أشجاراً جديدة!)', 'What nice accident happens when squirrels forget where they buried nuts?', 'New oak and nut trees grow!'],
  [600, 'ما هو الحيوان البحري الذي لا يملك دماغاً ولا قلباً ومع ذلك يعيش منذ ملايين السنين؟', 'قنديل البحر (Jellyfish)', 'Which sea creature has no brain and no heart yet has lived for millions of years?', 'The Jellyfish'],
  [600, 'كيف تتواصل الفيلة أحياناً مع بعضها عبر مسافات بعيدة تصل لعدة كيلومترات؟', 'عبر اهتزازات منخفضة تشعر بها بأقدامها في الأرض!', 'How can elephants sense calls from miles away?', 'Through low ground vibrations felt in their feet!'],
  [600, 'ما اسم السمكة التي تبتلع الماء وتنتفخ فجأة مثل بالون مليء بالأشواك عند الخوف؟', 'السمكة المنتفخة (Pufferfish)', 'Which fish inflates itself into a spiky balloon when scared?', 'The Pufferfish'],
  [600, 'هل تستطيع الكلاب الرؤية بالألوان أم بالأبيض والأسود فقط؟', 'ترى بالألوان، خاصة الأزرق والأصفر (وليس بالأبيض والأسود فقط!)', 'Do dogs only see in black and white?', 'No! Dogs can see shades of blue and yellow'],
  [600, 'كم تبلغ مدة حمل الفيلة الأنثى قبل أن تلد الدغفل الصغير؟', 'حوالي سنتين كاملتين (22 شهراً)!', 'How long is an elephant pregnant before her baby is born?', 'Almost 2 whole years (22 months)!'],
  [600, 'ما هو الحيوان الأسرع في عالم البحار الذي يسبح بسرعة تفوق 100 كم/ساعة؟', 'سمكة أبو شراع (Sailfish)', 'What is the fastest swimming fish in the ocean?', 'The Sailfish'],
  [600, 'ما الحيوان الذي يضع أنفه في ذيله الكثيف كبطانية دافئة عند النوم؟', 'الثعلب الأحمر (أو الباندا الأحمر)', 'Which animal wraps its fluffy tail around its nose like a warm blanket?', 'The Red Fox (and Red Panda)'],
  [600, 'ما الحيوان الذي ينظف أسنان التمساح المفتوح الفم دون أن يأكله التمساح؟', 'طائر الزقزاق المصري (Plover Bird)', 'Which brave little bird cleans leftovers right out of a crocodile’s mouth?', 'The Egyptian Plover bird'],
  [600, 'كم عضلة تملك القطة في كل أذن لتحركها في كل اتجاه؟', '32 عضلة في كل أذن!', 'How many muscles does a cat have in each ear?', '32 muscles in each ear!'],
  [600, 'ما هو الكائن البحري الذي يملك 3 أضعاف عدد الألوان التي يراها الإنسان في عينيه؟', 'جمبري السرعوف (Mantis Shrimp — يملك 16 مستقبل لون مقابل 3 لدى البشر!)', 'Which sea creature has 16 color receptors in its eyes compared to humans’ 3?', 'The Mantis Shrimp'],
];

/* ============================================================================
 * 5. KIDS FUNNY RIDDLES (نكت وحزازير مضحكة للصغار) — 60 Pure Laugh Questions!
 * ========================================================================== */
export const KIDS_FUNNY_RIDDLES_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'حزورة مضحكة: لماذا لا يستطيع الفيل ركوب الدراجة الهوائية؟', 'لأنه لا يملك إبهاماً يدق به جرس الدراجة! (أو لأنه ضخم جداً)', 'Funny riddle: Why can’t an elephant ride a bicycle?', 'Because it has no thumb to ring the bell!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي يمشي بلا أرجل ويبكي بلا عيون؟', 'السحابة / الغيمة!', 'Funny riddle: What travels without legs and cries without eyes?', 'A cloud!'],
  [200, 'حزورة مضحكة: لماذا تخاف السمكة من الإنترنت؟', 'لأن فيه كلمة "نت" (شبكة صيد)!', 'Funny riddle: Why are fish afraid of the internet?', 'Because it has a "Net"!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي له أسنان كثيرة ولكنه لا يعض أبداً؟', 'المشط!', 'Funny riddle: What has lots of teeth but can never bite?', 'A comb!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي له رقبة طويلة ولكن ليس له رأس؟', 'الزجاجة / القنينة!', 'Funny riddle: What has a neck but no head?', 'A bottle!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي له أربع أرجل ولكنه لا يستطيع المشي؟', 'الطاولة أو الكرسي!', 'Funny riddle: What has four legs but can’t walk?', 'A table or chair!'],
  [200, 'حزورة مضحكة: لماذا لا يأكل القطار الحلوى؟', 'لأنه يفضل "السكة" (السكر) على الأرض — أو لأنه يشبع بالوقود!', 'Funny riddle: What is a dinosaur’s favorite sleep time?', 'When it’s "dino-snoring"! (In Arabic: wordplay on train tracks/sugar)'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي كلما أخذت منه كَبُرَ أكثر؟', 'الحفرة!', 'Funny riddle: What gets bigger the more you take away from it?', 'A hole!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي يدخل الماء ولا يبتل أبداً؟', 'الضوء (أو الظل)!', 'Funny riddle: What goes into water and never gets wet?', 'Light (or a shadow)!'],
  [200, 'حزورة مضحكة: لماذا ينام الديك وهو مغمض عينيه؟', 'لأنه لا يستطيع النوم وعيناه مفتوحتان طبعاً!', 'Funny riddle: Why does a rooster close its eyes when it sleeps?', 'Because it can’t sleep with them open!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي يصعد وينزل ولا يتحرك من مكانه أبداً؟', 'الدرج (السلم)!', 'Funny riddle: What goes up and down without ever moving?', 'Stairs!'],
  [200, 'حزورة مضحكة: لماذا تقف الطيور على سلك الكهرباء ولا تتكلم؟', 'لأنها لا تملك رصيد مكالمات!', 'Funny riddle: Why don’t birds chat on telephone wires?', 'Because they have no phone credit!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي له عين واحدة ولكنه لا يرى بها؟', 'الإبرة!', 'Funny riddle: What has one eye but cannot see?', 'A needle!'],
  [200, 'حزورة مضحكة: ما هو البيت الذي ليس فيه أبواب ولا شبابيك ولا يسكنه إنسان؟', 'بيت الشعر (أو بيت العنكبوت)!', 'Funny riddle: What house has no doors or windows?', 'A spider’s web (or a line of poetry in Arabic)!'],
  [200, 'حزورة مضحكة: لماذا الفيل كبير وضخم ورمادي؟', 'لأنه لو كان صغيراً وأبيض لكان حبة أسبرين!', 'Funny riddle: Why is an elephant big, heavy, and gray?', 'Because if it were tiny and white, it’d be an aspirin!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي يقرصك بقوة ولكنك لا تراه أبداً؟', 'الجوع (أو البرد)!', 'Funny riddle: What pinches you hard even though you can never see it?', 'Hunger (or the cold)!'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي إذا غليته تجمّد وصار صلباً؟', 'البيضة!', 'Funny riddle: What turns hard instead of melting when you boil it?', 'An egg!'],
  [200, 'حزورة مضحكة: ما هو الشيء المليء بالثقوب ومع ذلك يحتفظ بالماء داخله؟', 'الإسفنجة!', 'Funny riddle: What is full of holes yet still holds water?', 'A sponge!'],
  [200, 'حزورة مضحكة: لماذا لا يذهب الحمار الوحشي إلى طبيب العيون؟', 'لأنه يرى كل شيء بالأبيض والأسود أصلاً!', 'Funny riddle: What is black and white and read all over?', 'A newspaper! (Arabic: zebra black-and-white joke)'],
  [200, 'حزورة مضحكة: ما هو الشيء الذي يطير بلا أجنحة ويهرب كلما أردت الإمساك به؟', 'الوقت (أو الدخان)!', 'Funny riddle: What flies without wings and can never be caught?', 'Time (or smoke)!'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'حزورة مضحكة: كيف نضع فيلاً عملاقاً داخل الثلاجة في 3 خطوات فقط؟', '1) نفتح الثلاجة، 2) ندخل الفيل، 3) نغلق الثلاجة!', 'Funny riddle: How do you put a giant elephant in a fridge in 3 steps?', '1) Open the fridge, 2) Put the elephant in, 3) Close the fridge!'],
  [400, 'حزورة مضحكة: والآن كيف نضع الزرافة في الثلاجة في 4 خطوات؟', '1) نفتح الثلاجة، 2) نُخرج الفيل!، 3) ندخل الزرافة، 4) نغلق الثلاجة!', 'Funny riddle: Now how do you put a giraffe in the fridge in 4 steps?', '1) Open it, 2) Take the elephant out!, 3) Put the giraffe in, 4) Close it!'],
  [400, 'حزورة مضحكة: أقام الأسد حفلة عيد ميلاد لكل حيوانات الغابة فحضر الجميع إلا حيواناً واحداً، من هو؟', 'الزرافة — لأنها ما زالت داخل الثلاجة!', 'Funny riddle: The Lion threw a party and every animal came except one. Who?', 'The giraffe — it’s still inside the fridge!'],
  [400, 'حزورة مضحكة: لماذا يركض الكنغر بسرعة في أستراليا؟', 'لأنه لو مشى ببطء لتأخر على المدرسة!', 'Funny riddle: What do you call a sleeping dinosaur?', 'A dino-snore!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي يقع على الأرض ولا ينكسر، وإذا وقع في الماء يذوب؟', 'الورق (أو قطعة الثلج/السكر)!', 'Funny riddle: What doesn’t break when dropped on the floor, but disappears in water?', 'A paper tissue (or sugar cube)!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي يتكلم كل لغات العالم بدون أن يتعلمها؟', 'صدى الصوت!', 'Funny riddle: What speaks every language in the world without ever learning one?', 'An echo!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي يخصّك وحدك ولكن أصدقاءك يستخدمونه أكثر منك؟', 'اسمك!', 'Funny riddle: What belongs to you, yet everyone else uses it more than you do?', 'Your name!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي يأكل الحديد والخشب ولا يشبع، وإذا شرب الماء مات فوراً؟', 'النار!', 'Funny riddle: What eats wood and iron, never gets full, and dies if it drinks water?', 'Fire!'],
  [400, 'حزورة مضحكة: طماطماية عم تركض بالشارع ووقعت، شو قالت لها أمها؟', '"قومي يا كاتشب!"', 'Funny joke: Two tomatoes were racing and one fell behind. What did the other say?', '"Catch up!" (Ketchup!)'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي له أوراق كثيرة ولكنه ليس شجرة ولا نباتاً؟', 'الكتاب (أو الدفتر)!', 'Funny riddle: What has lots of leaves/pages but isn’t a tree?', 'A book!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي يلف حول البيت كله ولا يتحرك خطوة واحدة؟', 'السور / الحائط!', 'Funny riddle: What goes all the way around a house without moving?', 'A fence / wall!'],
  [400, 'حزورة مضحكة: لماذا لا يستطيع رجل الثلج أن يدخل غرفة المدفأة؟', 'لأنه سيصبح "بركة ماء" خلال دقيقتين!', 'Funny riddle: Why doesn’t a snowman ever sit by the fireplace?', 'Because he’d turn into a puddle!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي نرميه عندما نحتاجه ونرفعه عندما لا نحتاجه؟', 'مرساة السفينة (الهلب)!', 'Funny riddle: What do you throw out when you need it and pull back in when you don’t?', 'A ship’s anchor!'],
  [400, 'حزورة مضحكة: لماذا يرتدي الأخطبوط 8 قفازات في الشتاء؟', 'لأنه إذا بردت أذرعه الثمانية فلن يستطيع اللعب!', 'Funny riddle: Why does it take an octopus so long to get dressed in winter?', 'Because it has to put on 8 gloves!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي له وجه ويدان ولكنه لا يملك أرجلاً ولا ذراعين؟', 'الساعة!', 'Funny riddle: What has a face and two hands, but no arms or legs?', 'A clock!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي إذا أضفت إليه حرفاً طار، وإذا تركته مشى على الأرض؟', 'فيل ← فيل / قط ← قطار (أو: نمل ← ؟، والأشهر: القطار / قمر)!', 'Funny riddle: What starts with T, ends with T, and has T in it?', 'A teapot!'],
  [400, 'حزورة مضحكة: لماذا حمل الموزة معها شمسية في الحديقة؟', 'لأنها خافت أن تتحول إلى "موز مقلي" من الشمس!', 'Funny riddle: Why did the banana go to the doctor?', 'Because it wasn’t peeling well!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي تشتريه لتأكل به ولكنك لا تأكله أبداً؟', 'الملعقة (أو الصحن)!', 'Funny riddle: What do you buy to eat with, yet you never eat it?', 'A spoon (or a plate)!'],
  [400, 'حزورة مضحكة: أين تجد محيطات وبحاراً وأنهاراً ومدناً بدون نقطة ماء واحدة؟', 'على الخريطة!', 'Funny riddle: Where can you find oceans, rivers, and cities with not a single drop of water?', 'On a map!'],
  [400, 'حزورة مضحكة: ما هو الشيء الذي كلما تقدم للأمام زاد طوله ثم يختفي عندما يظهر النور؟', 'الظل (أو الشمعة تنقص)!', 'Funny riddle: What follows you everywhere in the sun and disappears in the dark?', 'Your shadow!'],

  // ---- HARD (600) — 20 questions ----
  [600, 'حزورة ذكية مضحكة: رجل يمشي تحت المطر الغزير بدون شمسية ولا قبعة، ومع ذلك لم تبتل شعرة واحدة في رأسه! لماذا؟', 'لأنه أصلع (ليس عنده شعر أصلاً)!', 'Trick riddle: A man walked in heavy rain with no umbrella or hat, yet not a single hair on his head got wet. Why?', 'He was bald!'],
  [600, 'حزورة ذكية مضحكة: كم حيواناً من كل نوع أخذ "موسى" عليه السلام معه في السفينة؟', 'صفر! صاحب السفينة كان النبي "نوح" عليه السلام وليس موسى!', 'Trick riddle: How many of each animal did Moses take on the ark?', 'Zero! Noah built the ark, not Moses!'],
  [600, 'حزورة ذكية مضحكة: إذا وقعت بيضة طازجة من ارتفاع متر واحد على أرضية صلبة، كيف لا تنكسر؟', 'لأن الأرضية الصلبة قوية جداً ولن تنكسر بسبب بيضة! (أو قبل أن تلمس الأرض)', 'Trick riddle: How can you drop a raw egg onto a concrete floor without cracking it?', 'Concrete floors are super hard — an egg won’t crack the floor!'],
  [600, 'حزورة ذكية مضحكة: ما هي الكلمة التي ينطقها جميع الناس في العالم دائماً "غلط"؟', 'كلمة "غلط"!', 'Trick riddle: Which word in the dictionary is always spelled incorrectly?', 'The word "incorrectly" ("غلط" in Arabic)!'],
  [600, 'حزورة ذكية مضحكة: إذا كان معك عود كبريت واحد فقط ودخلت غرفة مظلمة فيها شمعة ومصباح ومدفأة، ماذا تشعل أولاً؟', 'عود الكبريت نفسه!', 'Trick riddle: You have one match in a dark room with a candle, a lamp, and a heater. What do you light first?', 'The match!'],
  [600, 'حزورة ذكية مضحكة: ديك صعد فوق سطح مائل ووضع بيضة، هل تتدحرج يميناً أم يساراً؟', 'الديك لا يبيض أصلاً! الدجاجة هي التي تبيض!', 'Trick riddle: A rooster lays an egg on a slanted roof. Which way does it roll?', 'Neither — roosters don’t lay eggs!'],
  [600, 'حزورة ذكية مضحكة: ما هو الشيء الذي يمر عبر الزجاج بسهولة دون أن يكسره؟', 'الضوء!', 'Trick riddle: What passes right through glass without breaking it?', 'Light!'],
  [600, 'حزورة ذكية مضحكة: أب وأم عندهما 4 بنات، ولكل بنت أخ واحد فقط، كم عدد أولادهم جميعاً؟', '5 أولاد (4 بنات وأخ واحد مشترك لهن جميعاً)!', 'Trick riddle: Parents have 4 daughters, and each daughter has 1 brother. How many kids total?', '5 kids (4 sisters sharing 1 brother)!'],
  [600, 'حزورة ذكية مضحكة: إذا كان هناك 3 تفاحات على الطاولة وأخذت منها تفاحتين، كم تفاحة معك الآن؟', 'تفاحتان (التي أخذتها أنت)!', 'Trick riddle: There are 3 apples on a table and you take away 2. How many do YOU have?', '2 apples!'],
  [600, 'حزورة ذكية مضحكة: قطار كهربائي حديث يسير بسرعة نحو الشمال والريح تهب نحو الغرب، إلى أي جهة يذهب دخانه؟', 'القطار الكهربائي ليس له دخان أصلاً!', 'Trick riddle: An electric train travels north while wind blows west. Which way does the smoke blow?', 'Electric trains don’t make smoke!'],
  [600, 'حزورة ذكية مضحكة: في أي شهر من السنة يتكلم الناس أقل ما يمكن؟', 'شهر فبراير (شباط) — لأنه أقصر شهر في السنة!', 'Trick riddle: Which month of the year do people talk the least?', 'February — it’s the shortest month!'],
  [600, 'حزورة ذكية مضحكة: ما هو الشيء الذي يمتلك مفاتيح كثيرة جداً لكنه لا يستطيع فتح باب واحد؟', 'البيانو (أو لوحة المفاتيح)!', 'Trick riddle: What has lots of keys but can’t open a single door?', 'A piano (or a keyboard)!'],
  [600, 'حزورة ذكية مضحكة: ما هو السؤال الوحيد الذي لا يمكنك أبداً الإجابة عنه بصدق بكلمة "نعم"؟', '"هل أنت نائم الآن؟"', 'Trick riddle: What question can you never honestly answer "yes" to?', '"Are you asleep right now?"'],
  [600, 'حزورة ذكية مضحكة: شيء أصفر في السماء ويطير ويقول "صوصو"، ما هو؟', 'كتكوت مسافر بالطائرة!', 'Silly joke: What’s yellow, high in the sky, and goes "cheep cheep"?', 'A baby chick flying on an airplane!'],
  [600, 'حزورة ذكية مضحكة: ما هو الشيء الذي يبدأ بحرف النون وينتهي بحرف النون ولا يوجد في وسطه شيء؟', 'كلمة "نون" (أو حرف النون)!', 'Word riddle: What begins with E, ends with E, and usually has only one letter inside?', 'An envelope! (Arabic wordplay: "نون")'],
  [600, 'حزورة ذكية مضحكة: لماذا يرتدي السائق نظارة شمسية في الليل في النكتة؟', 'لأن مستقبله مشرق جداً!', 'Silly joke: Why did the kid wear sunglasses at night?', 'Because their future is so bright!'],
  [600, 'حزورة ذكية مضحكة: ما هو الشيء الذي تكسره بمجرد أن تنطق باسمه؟', 'الصمت!', 'Clever riddle: What breaks the instant you say its name?', 'Silence!'],
  [600, 'حزورة ذكية مضحكة: ما هو الشيء الذي يصبح أخف وزناً كلما ملأته أكثر؟', 'البالون المملوء بالهيليوم!', 'Clever riddle: What gets lighter the more you fill it up?', 'A helium balloon!'],
  [600, 'حزورة ذكية مضحكة: سائق شاحنة سار في شارع ذي اتجاه واحد بالعكس أمام شرطي المرور ولم يخالفه الشرطي! لماذا؟', 'لأنه كان يمشي على قدميه ولم يكن يقود شاحنته!', 'Trick riddle: A truck driver went the wrong way down a one-way street past a police officer and didn’t get a ticket. Why?', 'He was walking, not driving!'],
  [600, 'حزورة ذكية مضحكة: ما هو الشيء الذي يركض طوال اليوم ولكنه لا يتعب ولا يمشي أبداً؟', 'النهر الجاري!', 'Clever riddle: What runs all day long, never gets tired, and never walks?', 'A river!'],
];

/* ============================================================================
 * 6. FUNNY & BIZARRE REAL FACTS (معلومات غريبة ومضحكة) — 60 True-But-Wild Facts!
 * ========================================================================== */
export const FUNNY_FACTS_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'هل تصدق؟ ما هو الحيوان الوطني الرسمي لدولة اسكتلندا؟', 'وحيد القرن الأسطوري (اليونيكورن — Unicorn)!', 'Believe it or not: What is the official national animal of Scotland?', 'The Unicorn!'],
  [200, 'هل تصدق؟ أي فاكهة صفراء محبوبة تُصنّف علمياً كـ "توت" (Berry) بينما الفراولة ليست من التوت؟', 'الموز (Banana)!', 'Believe it or not: Which yellow fruit is scientifically a berry, while strawberries are not?', 'Bananas!'],
  [200, 'هل تصدق؟ ما هو الطعام الطبيعي الوحيد الذي لا يفسد أبداً وقد وُجد صالحاً للأكل في مقابر الفراعنة بعد 3,000 عام؟', 'العسل الطبيعي (Honey)', 'Which natural food never spoils and was found still edible in 3,000-year-old Egyptian tombs?', 'Honey!'],
  [200, 'هل تصدق؟ ما هو المنتج الغذائي الأحمر الشهير الذي كان يُباع كـ "دواء للمعدة" في ثلاثينيات القرن التاسع عشر؟', 'الكاتشب (Ketchup)!', 'Which popular red condiment was sold as stomach medicine in the 1830s?', 'Ketchup!'],
  [200, 'هل تصدق؟ ما الغرض الغريب الذي اختُرع لأجله "غلاف الفقاعات البلاستيكي" (Bubble Wrap) في البداية؟', 'ورق جدران (Wallpaper) للغرف!', 'What was Bubble Wrap originally invented to be used as?', 'Textured wallpaper!'],
  [200, 'هل تصدق؟ ما هي الدولة التي خسرت "حرباً رسمية" ضد طيور الإيمو عام 1932؟', 'أستراليا (حرب الإيمو العظمى — Great Emu War)!', 'Which country famously lost a real 1932 "war" against Emus?', 'Australia (The Great Emu War)!'],
  [200, 'هل تصدق؟ ما هي الأداة التي بدأت شركة "نينتندو" اليابانية بصناعتها عام 1889 قبل ألعاب الفيديو بـ 100 عام؟', 'أوراق اللعب اليدوية (هانافودا — Hanafuda)!', 'What did Nintendo manufacture back in 1889, long before video games?', 'Handmade playing cards (Hanafuda)!'],
  [200, 'هل تصدق؟ أيهما أقدم وجوداً على كوكب الأرض: أسماك القرش أم الأشجار؟', 'أسماك القرش أقدم من الأشجار بنحو 50 مليون سنة!', 'Which existed on Earth first: sharks or trees?', 'Sharks — by about 50 million years!'],
  [200, 'هل تصدق؟ أيهما أقدم تاريخياً: جامعة أكسفورد البريطانية أم إمبراطورية الأزتيك في المكسيك؟', 'جامعة أكسفورد أقدم بأكثر من 300 عام!', 'Which is older: Oxford University or the Aztec Empire?', 'Oxford University — by over 300 years!'],
  [200, 'هل تصدق؟ هل عاشت الملكة كليوباترا زمنياً أقرب لبناء أهرامات الجيزة أم لاختراع الآيفون؟', 'أقرب لاختراع الآيفون والهبوط على القمر منها لبناء الأهرامات!', 'Did Cleopatra live closer in time to the Great Pyramid or to the iPhone?', 'Closer to the iPhone!'],
  [200, 'هل تصدق؟ هل يمكن للإنسان أن يعطس وعيناه مفتوحتان تماماً في الحالة الطبيعية؟', 'شبه مستحيل (رد فعل عصبي لا إرادي يغلق العينين تلقائياً)', 'Why do people almost always close their eyes when sneezing?', 'It’s an automatic reflex'],
  [200, 'هل تصدق؟ ما هو لون الجزرة الأصلي في التاريخ قبل أن يطوّر الهولنديون الجزر البرتقالي؟', 'بنفسجي وأصفر (وليس برتقالياً)!', 'What color were most carrots originally before orange ones were bred?', 'Purple and yellow!'],
  [200, 'هل تصدق؟ كم يزن متوسط سحابة ركامية بيضاء تطفو برقة في السماء؟', 'نحو 500 طن (ما يعادل وزن 100 فيل تقريباً)!', 'About how much does an average fluffy cumulus cloud weigh?', 'About 500 tons (roughly 100 elephants)!'],
  [200, 'هل تصدق؟ من هو الكائن الذي يملك بصمة لسان فريدة لا تتشابه مع أي شخص آخر مثل بصمة الإصبع؟', 'الإنسان! (بصمة لسانك فريدة مثل بصمة إصبعك)', 'Which part of the human body is just as unique as a fingerprint?', 'Your tongue print!'],
  [200, 'هل تصدق؟ ما هي الدولة التي تضم عدداً من الأهرامات أكثر من مصر؟', 'السودان (يضم أكثر من 200 هرم نوبي)!', 'Which country actually has more pyramids than Egypt?', 'Sudan (over 200 pyramids)!'],
  [200, 'هل تصدق؟ في أي دولة توجد مدينة اسمها "باتمان" (Batman) فعلاً؟', 'تركيا (مدينة بطمان / Batman)!', 'In which country is there a real city named "Batman"?', 'Turkey!'],
  [200, 'هل تصدق؟ لماذا يزداد طول "برج إيفل" في باريس نحو 15 سم خلال فصل الصيف؟', 'لأن المعدن يتمدد بالحرارة في الصيف!', 'Why is the Eiffel Tower about 15 cm taller in summer than in winter?', 'Thermal expansion — the iron expands in the heat!'],
  [200, 'هل تصدق؟ هل الفول السوداني (Peanut) يُصنف علمياً من المكسرات أم من البقوليات؟', 'من البقوليات (أقرب للبازلاء والفاصولياء وليس من المكسرات)!', 'Are peanuts scientifically nuts or legumes?', 'Legumes (related to peas and beans)!'],
  [200, 'هل تصدق؟ ما اسم المخترع الشهير الذي دُفن رماده في علبة "برينغلز" (Pringles) بناءً على وصيته؟', 'فريدريك باور (مخترع أنبوب علبة برينغلز نفسه)!', 'Who famously had part of his ashes buried in a Pringles can?', 'Fredric Baur — the designer of the Pringles can!'],
  [200, 'هل تصدق؟ هل الحبر الذي تستهلكه في حياتك أكبر أم عدد المرات التي ترمش فيها عيناك في يوم واحد؟', 'الإنسان يرمش بين 15,000 و20,000 مرة في اليوم الواحد!', 'Roughly how many times does a human blink in a single day?', 'About 15,000 to 20,000 times!'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'هل تصدق؟ ما هو الاسم الرسمي الطريف لمجموعة من طيور الفلامنغو؟', '"فلامبوينس" (Flamboyance — أي التباهي والبريق)!', 'What is the fun official name for a group of flamingos?', 'A flamboyance!'],
  [400, 'هل تصدق؟ ما هي المهنة الغريبة التي كان يعمل بها مخترع غزل البنات (Cotton Candy)؟', 'طبيب أسنان (ويليام موريسون عام 1897)!', 'What ironic profession did the co-inventor of cotton candy have?', 'He was a dentist!'],
  [400, 'هل تصدق؟ ما هي الفاكهة التي تحمل بذورها على قشرتها الخارجية بدلاً من داخلها؟', 'الفراولة (نحو 200 بذرة على السطح الخارجي)!', 'Which popular fruit wears its seeds on the outside?', 'The Strawberry!'],
  [400, 'هل تصدق؟ ما هو المشروب الغازي الذي تم ابتكاره في البداية ليُباع في الصيدليات كمنشّط عام 1886؟', 'كوكاكولا (Coca-Cola)', 'Which world-famous soda was first sold at a pharmacy soda fountain in 1886?', 'Coca-Cola!'],
  [400, 'هل تصدق؟ ما هي الكلمة الإنجليزية "Jiffy" التي نظنها مجرد مزحة — هل هي وحدة قياس حقيقية؟', 'نعم! وحدة وقت علمية تعادل 1/100 من الثانية!', 'Is a "jiffy" actually a real unit of time?', 'Yes! About 1/100th of a second!'],
  [400, 'هل تصدق؟ في أي دولة توجد آلة بيع آلية (Vending Machine) تقريباً لكل 30 شخصاً وتبيع كل شيء حتى الموز والبيض؟', 'اليابان (Japan)!', 'Which country has millions of vending machines selling everything from hot ramen to bananas?', 'Japan!'],
  [400, 'هل تصدق؟ ما هي الدولة الوحيدة في العالم التي لا يملك علمها شكلاً مستطيلاً ولا مربعاً؟', 'نيبال (علمها على شكل مثلثين متراكبين)!', 'Which country has the only national flag that isn’t rectangular or square?', 'Nepal!'],
  [400, 'هل تصدق؟ ما هو الطعام الوحيد الذي تمكن رواد الفضاء من زراعته وأكله لأول مرة في الفضاء عام 2015؟', 'الخس الأحمر الطازج!', 'What fresh vegetable did astronauts first grow and eat in space in 2015?', 'Fresh red romaine lettuce!'],
  [400, 'هل تصدق؟ كم عدد العظام في جسم الطفل الرضيع مقارنة بالشخص البالغ؟', 'الرضيع يولد بنحو 300 عظمة، وتلتحم لتصبح 206 عند البالغ!', 'Who has more bones: a newborn baby or an adult?', 'A baby! (~300 bones vs 206 in an adult)'],
  [400, 'هل تصدق؟ ما هي الشركة المصنّعة لإطارات السيارات التي تُعد أيضاً أكبر منتج للإطارات الصغيرة في العالم (ألعاب ليغو)؟', 'شركة ليغو (LEGO) تنتج أكثر من 300 مليون إطار مطاطي صغير سنوياً!', 'Which company is technically the world’s largest tire manufacturer by number of tires?', 'LEGO! (over 300 million tiny tires a year)'],
  [400, 'هل تصدق؟ في سويسرا، ما هو القانون اللطيف الغريب الخاص بتربية حيوان "الخنزير الغيني" (Guinea Pig)؟', 'ممنوع امتلاك واحد فقط — يجب تربية اثنين معاً حتى لا يشعر بالوحدة!', 'What adorable law exists in Switzerland about owning a guinea pig?', 'It’s illegal to own just one — you must have at least two so it isn’t lonely!'],
  [400, 'هل تصدق؟ ما هو الشيء الذي يخاف منه أصحاب "فوبيا الأراكيبيوتيروفوبيا" (Arachibutyrophobia)؟', 'الخوف من التصاق زبدة الفول السوداني بسقف الفم!', 'What hilarious thing is "Arachibutyrophobia" the fear of?', 'Peanut butter sticking to the roof of your mouth!'],
  [400, 'هل تصدق؟ أي حرف في الأبجدية الإنجليزية لا يظهر إطلاقاً في أسماء جميع الولايات الأمريكية الخمسين؟', 'حرف Q!', 'Which letter of the English alphabet never appears in any of the 50 US state names?', 'The letter Q!'],
  [400, 'هل تصدق؟ ما هي الدولة التي تمتلك أكثر من نصف بحيرات العالم الطبيعية؟', 'كندا (Canada)!', 'Which country holds more than half of all the natural lakes in the world?', 'Canada!'],
  [400, 'هل تصدق؟ ما الاسم الحقيقي الطريف لمساحة الغطاء الصغير على طرف رباط الحذاء البلاستيكي؟', 'أغليت (Aglet)!', 'What is the tiny plastic tip at the end of a shoelace called?', 'An aglet!'],
  [400, 'هل تصدق؟ هل تستطيع الدندنة (Humming) وأنت تمسك أنفك مغلقاً تماماً؟', 'جربها الآن! مستحيل لأن الهواء يجب أن يخرج من الأنف!', 'Can you hum while pinching your nose completely shut?', 'Try it! It’s impossible because air has to escape through your nose!'],
  [400, 'هل تصدق؟ أي طائر يستطيع تذكر وجوه البشر لسنوات وإخبار بقية الطيور إذا كنت لطيفاً معه أو أزعجته؟', 'الغراب (Crow)!', 'Which clever bird remembers human faces for years and holds grudges?', 'The Crow!'],
  [400, 'هل تصدق؟ ما هي الدولة التي فيها عدد الأغنام يفوق عدد السكان بأكثر من 5 أضعاف؟', 'نيوزيلندا (New Zealand)!', 'In which country do sheep outnumber humans by about 5 to 1?', 'New Zealand!'],
  [400, 'هل تصدق؟ ما هي اللغة التي أُرسلت بها أول رسالة "سبام" أو كلمة "شامبو" — من أي لغة جاءت كلمة "شامبو" (Shampoo)؟', 'من اللغة الهندية ("تشامبو" وتعني التدليك)!', 'Which language does the word "Shampoo" come from?', 'Hindi ("champo", meaning to massage)!'],
  [400, 'هل تصدق؟ في أي عام اختُرع "فتاحة العلب" مقارنة باختراع "العلب المعدنية" نفسها؟', 'بعد 48 سنة كاملة! (كانوا يفتحون العلب بالمطرقة والإزميل!)', 'How long after tin cans were invented was the can opener finally invented?', '48 years later! People used hammers and chisels!'],

  // ---- HARD (600) — 20 questions ----
  [600, 'هل تصدق؟ ما هي الدولة الأوروبية التي استأجرت نفسها بالكامل عبر موقع Airbnb يوماً ما؟ (أو يمكن استئجارها لليلة؟)', 'ليختنشتاين (Liechtenstein — عام 2011 مقابل 70 ألف دولار لليلة!)', 'Which tiny European country could briefly be rented out for $70,000 a night in 2011?', 'Liechtenstein!'],
  [600, 'هل تصدق؟ كم استمرت أقصر حرب مسجلة في التاريخ البشري (بين بريطانيا وزنجبار عام 1896)؟', '38 إلى 45 دقيقة فقط!', 'How long did the shortest recorded war in history (Anglo-Zanzibar War, 1896) last?', 'Only 38 to 45 minutes!'],
  [600, 'هل تصدق؟ ما هو الكوكب الذي تم اكتشافه بالحسابات الرياضية على الورق قبل أن يراه أي إنسان بالتلسكوب؟', 'كوكب نبتون (Neptune — عام 1846)!', 'Which planet was discovered using math before anyone ever saw it through a telescope?', 'Neptune!'],
  [600, 'هل تصدق؟ ما اسم العمدة الفخري المضحك الذي حكم بلدة "تالكييتنا" في ألاسكا لمدة 20 عاماً؟', 'قط برتقالي اسمه "ستابز" (Mayor Stubbs)!', 'Who served as the honorary mayor of Talkeetna, Alaska for 20 years?', 'An orange cat named Mayor Stubbs!'],
  [600, 'هل تصدق؟ أي دولة لم تعتمد "اللون البنفسجي" في علمها إلا دولتان فقط في العالم كله (دومينيكا ونيكاراغوا) — لماذا؟', 'لأن الصبغة البنفسجية كانت أغلى من الذهب قديماً!', 'Why do almost no national flags in the world use the color purple?', 'Because purple dye used to be more expensive than gold!'],
  [600, 'هل تصدق؟ ما اسم الصديق المبتكر الذي اخترع "الميكروويف" بالصدفة بعدما ذاب لوح شوكولاتة في جيبه؟', 'بيرسي سبنسر (Percy Spencer — عام 1945)!', 'How was the microwave oven accidentally invented by Percy Spencer in 1945?', 'A chocolate bar melted in his pocket next to a radar tube!'],
  [600, 'هل تصدق؟ ما هي الدولة التي تمتلك أكبر عدد من المناطق الزمنية في العالم (12 منطقة زمنية) بسبب أراضيها عبر البحار؟', 'فرنسا (France)!', 'Which country spans the most time zones in the world (12 time zones)?', 'France!'],
  [600, 'هل تصدق؟ هل صحيح أن القمر يبتعد عن كوكب الأرض قليلاً كل سنة؟', 'نعم! يبتعد حوالي 3.8 سم كل عام (بنفس سرعة نمو أظافرنا)!', 'Is the Moon slowly drifting away from Earth?', 'Yes — about 3.8 cm per year (as fast as fingernails grow)!'],
  [600, 'هل تصدق؟ ما هي الحشرة التي تم إدخالها في أول "خطأ برمجي" حقيقي سُمّي بـ (Computer Bug) عام 1947؟', 'عثة / فراشة ليلية حقيقية علقت داخل حاسوب هارفارد!', 'What caused the first famous literal "computer bug" in 1947?', 'A real moth stuck inside a Harvard computer!'],
  [600, 'هل تصدق؟ ما اسم الرائحة الترابية الجميلة التي نشمّها عندما يسقط المطر على الأرض الجافة؟', 'بتريكور (Petrichor)!', 'What is the official name for the lovely earthy smell after rain falls on dry ground?', 'Petrichor!'],
  [600, 'هل تصدق؟ لماذا يضع الطباخون 100 طيّة تقليدية في قبعة الشيف البيضاء العالية (Toque)؟', 'رمزاً لـ 100 طريقة مختلفة يستطيع الشيف طهي البيض بها!', 'What do the 100 pleats in a traditional tall chef’s hat symbolize?', '100 different ways to cook an egg!'],
  [600, 'هل تصدق؟ أيهما يحتوي على فيتامين C أكثر في نفس الوزن: الفلفل الحلو الأحمر أم البرتقال؟', 'الفلفل الحلو الأحمر (تقريباً 3 أضعاف البرتقال)!', 'Which has more Vitamin C per gram: red bell peppers or oranges?', 'Red bell peppers (almost 3× more)!'],
  [600, 'هل تصدق؟ ما هو رقم العام الذي وُلدت فيه أول "كاميرا" مقارنة بانتهاء آخر "ماموث صوفي"؟', 'آخر ماموث عاش وقت بناء أهرامات الجيزة (قبل ~4000 عام)!', 'What giant Ice Age animal was still alive when the Great Pyramid of Giza was built?', 'The Woolly Mammoth!'],
  [600, 'هل تصدق؟ ما اسم الطائر الذي يضطر لتقليب رأسه رأساً على عقب تماماً حتى يستطيع الأكل؟', 'طائر الفلامنغو (Flamingo)!', 'Which bird can only eat with its head completely upside down?', 'The Flamingo!'],
  [600, 'هل تصدق؟ ما هي الجائزة الساخرة التي تُمنح كل عام في جامعة هارفارد لأطرف الأبحاث العلمية الحقيقية؟', 'جائزة إيج نوبل (Ig Nobel Prize)!', 'What funny annual award at Harvard celebrates silly-sounding real science?', 'The Ig Nobel Prize!'],
  [600, 'هل تصدق؟ في أي مدينة أوروبية توجد كنيسة ومبانٍ أقدم من اكتشاف أمريكا، ولا توجد فيها إشارة مرور واحدة في مركزها المائي؟', 'البندقية (فينيسيا — Venice)!', 'Which famous Italian city has canals instead of roads and zero cars?', 'Venice!'],
  [600, 'هل تصدق؟ كم كلمة تقريباً يحتوي عليها اسم أطول تلة في نيوزيلندا (85 حرفاً)؟', '85 حرفاً في كلمة واحدة (Taumatawhakatangi...)!', 'In which country is the world’s longest place name (an 85-letter hill)?', 'New Zealand!'],
  [600, 'هل تصدق؟ ما هو الشيء المشترك المضحك بين الكوكاكولا الأصلية والبطاطا الشيبس والآيسكريم بالبسكويت؟', 'كلها اختُرعت بالصدفة أو الارتجال!', 'What do potato chips, popsicles, and microwave ovens all have in common?', 'They were all invented by accident!'],
  [600, 'هل تصدق؟ من اخترع "المصاصة المثلجة" (Popsicle) عام 1905 وهو طفل عمره 11 عاماً فقط؟', 'الطفل فرانك إيبرسون — نسي كوب عصير وفيه عود خشبي في البرد ليلاً فتجمّد!', 'How did an 11-year-old kid accidentally invent the Popsicle in 1905?', 'Frank Epperson left a cup of soda with a stir stick outside overnight in freezing weather!'],
  [600, 'هل تصدق؟ ما هي المساحة الإجمالية لجميع الأوعية الدموية في جسم الإنسان لو وُضعت في خط واحد؟', 'أكثر من 96,000 كيلومتر (تلف حول الأرض أكثر من مرتين)!', 'If you laid out all the blood vessels in one human body end-to-end, how far would they stretch?', 'Over 96,000 km — more than twice around Earth!'],
];

/* ============================================================================
 * 7. FUNNY SHAMI & ARAB FAMILY SITUATIONS (مواقف شامية وعائلية مضحكة) — 60 Qs!
 * ========================================================================== */
export const FUNNY_SITUATIONS_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'في كل بيت عربي وشامي: تفتح علبة البسكويت الزرقاء المعدنية بفرح فتكتشف بداخلها ماذا دائماً؟', 'إبر وخيطان ومقص وعلبة الخياطة!', 'In every Arab and Levantine home: you excitedly open the blue Danish butter cookie tin only to find what inside?', 'Sewing needles, thread, and scissors!'],
  [200, 'في القاموس العائلي المضحك: عندما تقول الأم "خمس دقايق ومنطلع!" كم تستغرق فعلياً؟', 'من 30 إلى 45 دقيقة على الأقل!', 'In family humor: when Mom says "5 minutes and we’re leaving!", how long does it really take?', 'At least 30 to 45 minutes!'],
  [200, 'عندما يطفئ الأب المكيّف في عز الصيف، ما هي الجملة الخالدة التي يقولها؟', '"البيت صاير فريزر / ثلاجة — رح تمرضوا!"', 'When Dad turns off the AC in midsummer, what classic line does he say?', '"The house is a freezer — you’ll catch a cold!"'],
  [200, 'عندما يتجمع الضيوف عند الباب لتوديع أهل البيت في الشام، كم تدوم "وقفة الوداع عند الباب"؟', 'أطول من الزيارة نفسها (ساعة إضافية من السواليف عند الباب)!', 'How long does the classic Levantine "goodbye at the front door" usually last?', 'Longer than the visit itself!'],
  [200, 'ما هي الصفة الكوميدية الأشهر التي أُطلقت على "الشبشب / الشحاطة" في ميمات الأمهات العربيات؟', '"الشحاطة الطائرة" (أدق من الرادار)!', 'What is the funniest nickname for Mom’s slipper in Arab family jokes?', 'The Flying Slipper (more accurate than radar)!'],
  [200, 'في الأول من شهر نيسان (أبريل)، ما المناسبة المضحكة التي يتبادل فيها الناس المقالب البريئة؟', 'كذبة أول نيسان (April Fools\' Day)', 'What playful prank day happens every year on April 1st?', 'April Fools’ Day'],
  [200, 'من هو الفنان السوري الأسطوري صاحب الشخصية الكوميدية الخالدة "غوار الطوشة"؟', 'دريد لحام', 'Who is the legendary Syrian actor behind the iconic comedy character Ghawar al-Tosheh?', 'Duraid Lahham'],
  [200, 'من هو الفنان المصري الكوميدي الكبير الملقب بـ "الزعيم" بطل مسرحية "شاهد ماشفش حاجة"؟', 'عادل إمام', 'Who is the legendary Egyptian comedy star nicknamed "Al-Zaeem" from "Shahed Mashafsh Haga"?', 'Adel Imam'],
  [200, 'ما اسم المسلسل الكوميدي السوري الشهير للنجم ياسر العظمة الذي انتقد مواقف الحياة بضحك ذكي؟', 'مسلسل مرايا (Maraya)', 'What is Yasser al-Azma’s iconic Syrian comedy sketch show?', 'Maraya'],
  [200, 'في العزائم الشامية، عندما يقول الضيف "والله شبعان ما بقدر آكل لقمة زيادة"، ماذا يفعل المضيف فوراً؟', 'يملأ صحنه من جديد ويحلف عليه يأكل كمان!', 'At a Levantine dinner, when a guest says "I’m completely full!", what does the host immediately do?', 'Piles even more food on their plate!'],
  [200, 'ما اسم القرية الساحلية المضحكة في المسلسل السوري الكوميدي الشهير "ضيعة ضايعة"؟', 'قرية أم الطنافس الفوقا!', 'What is the hilarious village name in the Syrian comedy series "Dayaa Dayaa"?', 'Umm al-Tanafes al-Fawqa!'],
  [200, 'في مواقف البيت المضحكة: عندما يضيع "ريموت التلفزيون"، أين يكون مختبئاً في 90% من الحالات؟', 'بين مخدات الكنبة (أو في يد الشخص الذي يبحث عنه)!', 'When the TV remote vanishes at home, where is it hiding 90% of the time?', 'Between the couch cushions (or in the searcher’s own hand)!'],
  [200, 'عندما يقول لك صديقك الشامي "لك شو عم تخبّص؟"، ماذا يقصد؟', 'أنك تخلط الأمور أو تقول كلاماً غير منطقي ومضحكاً!', 'In Levantine slang, what does "شو عم تخبّص؟" mean?', 'What nonsense are you messing up / mixing together?!'],
  [200, 'ما اسم المسرحية الكوميدية العربية الأشهر عن طلاب مشاغبين في فصل دراسي واحد؟', 'مدرسة المشاغبين', 'What is the most famous classic Arab comedy play about mischievous high-school students?', 'Madraset Al-Moshaghbeen'],
  [200, 'في القاموس الشامي المضحك: ماذا يعني المثل "اللي إيدو بالمي مو متل اللي إيدو بالنار"؟', 'من يعيش المشكلة ليس مثل من يتفرج عليها من بعيد!', 'What does the Levantine saying "hands in water vs. hands in fire" mean?', 'Watching a problem is much easier than living through it!'],
  [200, 'عندما تسأل أمك في البيت: "شو طابخة اليوم؟" ويكون الجواب "أكلة بتحبوها كتير"، ما الأكلة غالباً؟', 'بامية أو فاصولياء أو سبانخ (خضار صحية)!', 'When Mom says "I cooked your favorite!", what is it usually in family memes?', 'Okra, beans, or spinach!'],
  [200, 'في مطاردة النوم المضحكة: عندما يضبط شخص 7 منبهات كل 5 دقائق صباحاً، كم مرة يضغط "غفوة" (Snooze)؟', 'على الأقل 6 مرات ثم يستيقظ متأخراً ركضاً!', 'When someone sets 7 morning alarms 5 minutes apart, what always happens?', 'They hit snooze 6 times and wake up sprinting!'],
  [200, 'عندما يُكسر صحن في المطبخ بصوت عالٍ، ما أول جملة تُصرخ من الغرفة الثانية في كل بيت عربي؟', '"خير خير! إن شاء الله انكسر الشر!" (أو "مين كسره؟!")', 'When a plate shatters in the kitchen, what is the first thing shouted from the next room?', '"Inshallah it broke the bad luck!" (or "Who broke it?!")'],
  [200, 'ما اسم الشخصية الكوميدية السورية اللطيفة صديق "غوار" في مسلسل "صح النوم"؟', 'حسني البورظان (نهاد قلعي)', 'Who was Ghawar’s famous best friend in the classic Syrian comedy "Sah al-Nom"?', 'Hosni al-Borazan (Nihad Qal’i)'],
  [200, 'في الأعراس الشامية: من هو الشخص الذي يأخذ أهم مهمة استراتيجية عند توزيع الحلوى؟', 'الشخص الذي يعرف بالضبط أين صينية الكنافة الساخنة!', 'At a Levantine wedding, who has the most strategic radar in the room?', 'The guest who instantly spots the hot Kunafa tray!'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'في مسلسل "ضيعة ضايعة"، ما اسما الصديقين الجارين المشهورين بمواقفهما المضحكة الدائمة؟', 'جودة أبو خميس وأسعد خرشوف (باسم ياخور ونضال سيجري)', 'Who are the two hilarious bickering best friends in "Dayaa Dayaa"?', 'Joudeh Abu Khamis and Asaad Kharshouf'],
  [400, 'في مسرحية "كاسك يا وطن" لدريد لحام، من الشخصية التي يتكلم معها غوار بالهاتف في المشهد الأشهر؟', 'روح والده الشهيد (في مشهد كوميدي-مبكي شهير)', 'In Duraid Lahham’s famous play "Kassak Ya Watan", who does Ghawar call in the iconic phone scene?', 'His late father’s spirit'],
  [400, 'في مسلسل "عيلة 5 نجوم" الكوميدي السوري، من هي الممثلة القديرة التي لعبت دور "أم أحمد بلاليش"؟', 'سامية الجزائري (سيدة الكوميديا السورية)', 'Who starred as the iconic hilarious mom "Umm Ahmad" in "Aylet 5 Nojoum"?', 'Samia Al-Jazairi'],
  [400, 'ما اسم المسلسل الكوميدي السوري الشهير عن الشاب "جميل" وزوجته "هناء" الذي يثير غيرتها بمقالب مضحكة؟', 'جميل وهناء (أو يوميات جميل وهناء — أيمن زيدان ونورمان أسعد)', 'What is the famous Syrian comedy about a husband trying to make his wife jealous?', 'Yawmiyat Jamil wa Hanaa'],
  [400, 'في اللهجة الشامية المضحكة: عندما يقول أحدهم عن شخص بخيل "ما بتطلع منه التمرة"، ماذا يقصد؟', 'أنه بخيل جداً لا ينفق قرشاً بسهولة!', 'In Levantine humor, what does calling someone super stingy ("ما بتطلع منه التمرة") mean?', 'They won’t spend even a single penny!'],
  [400, 'عندما يضع أحدهم علبة "آيسكريم" في الفريزر وتفتحها بحماس في بيت شامي، ماذا قد تجد داخلها أحياناً؟', 'ورق عنب مفرّز أو بامية أو ملوخية!', 'When you open an ice cream tub in the freezer at home, what surprise might be inside?', 'Frozen grape leaves, okra, or molokhia!'],
  [400, 'ما اسم البرنامج الكوميدي اللبناني الشهير الذي جمع عادل كرم ونعيم حلاوي وعباس شاهين في اسكتشات ساخرة؟', 'ما في متلو (أو لا يمل)', 'What classic Lebanese sketch comedy show starred Adel Karam and Naim Halawi?', 'La Youmal / Ma Fi Metlo'],
  [400, 'في مسلسل "بقعة ضوء" الكوميدي السوري، ما الأسلوب المميز الذي اشتهر به المسلسل؟', 'لوحات كوميدية قصيرة منفصلة (اسكتشات) في كل حلقة', 'What signature format made the Syrian comedy "Buq’at Daw’" (Spotlight) so famous?', 'Short standalone comedy sketches every episode'],
  [400, 'عندما يتعطل الواي فاي في البيت لمدة 3 دقائق، ماذا يحدث فجأة في الصالون؟', 'يخرج جميع أفراد العائلة من غرفهم ويكتشفون أنهم يعيشون في نفس البيت!', 'What hilarious thing happens when the home Wi-Fi goes down for 3 minutes?', 'The whole family walks into the living room and remembers each other exists!'],
  [400, 'في المسرحية الكوميدية "العيال كبرت"، كم كان عدد الأبناء المشاغبين لعائلة رمضان السكري؟', '4 أبناء (كمال، سلطان، عاطف، وسحر)', 'In the classic comedy play "El-Eyal Kebret", how many mischievous kids were in the family?', '4 kids (Kamal, Sultan, Atef, and Sahar)'],
  [400, 'ما اسم المسلسل الكوميدي السوري الشهير من بطولة أيمن زيدان عن "أبو الهنا" الموظف البسيط المضحك؟', 'يوميات مدير عام (أو أبو الهنا)', 'Which beloved Syrian comedy starred Ayman Zeidan as a hilarious undercover boss?', 'Yawmiyat Moudir Aam (and Abu al-Hana)'],
  [400, 'عندما تطلب من الحلاق "خفّف شوي بس من الأطراف!" في النكات الشعبية، ماذا يفعل الحلاق غالباً؟', 'يقص نصف الشعر تقريباً ويسألك "نعيمة، حلو صح؟"', 'In barber jokes, when you say "just a tiny trim on the ends", what happens?', 'Half your hair disappears and they ask "Looks great, right?"'],
  [400, 'ما هي الجملة الشامية الساخرة التي تُقال عندما يعدك أحدهم بشيء مستحيل الحدوث؟', '"بالمشمش!" (أو "لما ينوّر الملح!")', 'What funny Levantine phrase means "when pigs fly" / "never gonna happen"?', '"Bil-mishmish!" (In apricot season!)'],
  [400, 'في مواقف الطفولة المضحكة: لماذا كنا نخاف عندما ينادي الوالدان علينا بـ "الاسم الثلاثي الكامل"؟', 'لأن الاسم الثلاثي يعني أننا في ورطة كبيرة جداً!', 'Why do kids instantly freeze when a parent calls them by their full three-part name?', 'Because the full name means serious trouble!'],
  [400, 'ما اسم الشخصية الكوميدية المحبوبة في "مرايا" التي تمثل الصديق الفضولي الذي يعرف أخبار الحارة كلها؟', 'أبو نجيب / شخصيات ياسر العظمة الساخرة المتنوعة', 'Who plays dozens of hilarious neighborhood characters in "Maraya"?', 'Yasser al-Azma'],
  [400, 'في ميمات المدارس المضحكة: متى تكتشف أنك نسيت "اللوحة الكرتونية للمشروع"؟', 'الساعة 11 ليلاً قبل يوم التسليم والمكتبات كلها مغلقة!', 'In school comedy memes, when do kids always remember they need poster board?', 'At 11 PM the night before it’s due, when every shop is closed!'],
  [400, 'عندما تسأل صديقك الشامي "وينك؟" وهو ما زال يلبس حذاءه في البيت، ماذا يجيبك على الهاتف؟', '"هيّاني عالطريق / 5 دقايق وبكون عندك!"', 'When your friend hasn’t even left the house yet, what do they say on the phone?', '"I’m literally on the way — 5 minutes away!"'],
  [400, 'ما اسم المسلسل الكوميدي الأردني الساخر الشهير لنبيل صوالحة وهشام يانس؟', 'أهلاً حكومة / نبيل وهشام', 'Who were the famous Jordanian comedy duo behind classic satirical stage and TV shows?', 'Nabil Sawalha and Hisham Yanis'],
  [400, 'في مواقف السفرة الرمضانية المضحكة: ما هو التحدي الأصعب خلال آخر 5 دقائق قبل أذان المغرب؟', 'الجلوس أمام الصحون الساخنة والتمثيل أنك غير جائع أبداً!', 'What is the funniest challenge in the final 5 minutes before Ramadan Iftar?', 'Staring at steaming hot food trying to act calm!'],
  [400, 'ماذا تعني الكلمة الشامية المضحكة "مُطَرطِق" أو "رايح فيها" عن شخص مضحك جداً؟', 'أنه غارق في الضحك أو غريب الأطوار بطريقة مسلية!', 'What does the funny Levantine expression about cracking up laughing mean?', 'Bursting with laughter / hilariously goofy!'],

  // ---- HARD (600) — 20 questions ----
  [600, 'في مسلسل "صح النوم" الكلاسيكي، ما اسم المقهى الشعبي الذي كانت تدور فيه مقالب غوار وحسني؟', 'حمام الهنا / مقهى أبو عنتر في حارة كل مين إيدو إلو', 'In classic Syrian comedy "Sah al-Nom", what was the name of the mischievous neighborhood?', 'Haret Kul Meen Eedo Elo'],
  [600, 'ما اسم الشخصية الكوميدية التي جسّدها الممثل الراحل ناجي جبر واشتهر بجملة "أنا أبو عنتر!"؟', 'أبو عنتر (صاحب الشوارب والقبضاي الكوميدي)', 'Which legendary Syrian comic tough-guy character was played by the late Naji Jabr?', 'Abu Antar'],
  [600, 'ما اسم الثلاثي الكوميدي الشهير في فيلم "الناظر" أو مسرحية "المتزوجون" مع سمير غانم؟', 'سمير غانم، جورج سيدهم، والضيف أحمد (ثلاثي أضواء المسرح)!', 'Who made up the legendary Egyptian comedy trio "Thulathi Adwaa El-Masrah"?', 'Samir Ghanem, George Sidhom, and El-Deif Ahmed'],
  [600, 'في مسلسل "الخربة" الكوميدي السوري، ما اسما العائلتين المتنافستين في القرية؟', 'عائلة بو نمر (بوقعدة) وعائلة بو مالحة', 'In the Syrian comedy "Al-Khirbeh", what are the two rival village families?', 'The Bu Nimr and Bu Malha families'],
  [600, 'من هو الكاتب السوري الساخر الشهير الذي كتب "ضيعة ضايعة" و"الخربة"؟', 'ممدوح حمادة', 'Who is the brilliant Syrian comedy writer behind "Dayaa Dayaa" and "Al-Khirbeh"?', 'Mamdouh Hamada'],
  [600, 'من هو الممثل السوري الكوميدي الراحل صاحب دور "ياسينو" البريء الطيب في أعمال دريد لحام؟', 'ياسين بقوش رحمه الله', 'Who played the beloved innocent comic character "Yassino" alongside Duraid Lahham?', 'Yassin Bakoush'],
  [600, 'ما اسم السلسلة الكوميدية السورية التي بدأت بـ "عيلة 5 نجوم" ووصلت لـ 6 و7 و8 نجوم؟', 'سلسلة عيلة النجوم (إخراج هشام شربتجي)', 'Who directed the beloved Syrian sitcom series "Aylet 5/6/7/8 Nojoum"?', 'Hisham Sharbatji'],
  [600, 'في مسلسل "يوميات مدير عام"، ماذا كان يفعل الدكتور أحمد عبد الحق لكشف الفساد بطريقة كوميدية؟', 'يتنكّر بشخصيات مختلفة مضحكة ويزور إدارته سراً!', 'In "Yawmiyat Moudir Aam", how did the general manager secretly inspect his own office?', 'By dressing up in hilarious disguises!'],
  [600, 'ما اسم المسلسل الكوميدي الأردني الخفيف الشهير للنجم موسى حجازين بشخصية "أبو صقر"؟', 'العلم نور (وشخصية سمعة / أبو صقر)', 'What iconic Jordanian comedy show starred Mousa Hijazin?', 'Al-Ilm Noor (and Abu Saqr / Sum’a)'],
  [600, 'في الثقافة الشعبية الشامية، ماذا يُقصد بعبارة "عمل من الحبة قبّة"؟', 'بالغ وضخّم موضوعاً صغيراً جداً حتى صار مشكلة ضخمة!', 'What does the Arabic idiom "turning a seed into a dome" mean?', 'Making a mountain out of a molehill!'],
  [600, 'ما اسم القصة الشعبية المضحكة عن "جحا" عندما سألوه "أين أذنك يا جحا؟" كيف أشار إليها؟', 'أدار يده اليمنى من فوق رأسه ليمسك أذنه اليسرى (بدل الطريق المباشر)!', 'In the famous Juha joke, when asked "Where is your ear?", what funny thing did he do?', 'Reached all the way over his head to point to the opposite ear!'],
  [600, 'في نوادر جحا الشهيرة: لماذا كان جحا يبحث عن مفتاحه تحت عمود النور في الشارع مع أنه أضاعه داخل البيت؟', 'قال: "لأن النور هنا أقوى من داخل البيت!"', 'In the classic Juha story, why did he look for his house key under the streetlamp instead of inside?', 'Because "the light is much better out here!"'],
  [600, 'في نوادر جحا: لماذا كان جحا يركب حماره بالمقلوب ووجهه نحو الذيل؟', 'قال ساخراً: حتى لا يُدير ظهره للناس الذين يمشون خلفه!', 'Why did Juha famously ride his donkey backwards in one story?', 'So he wouldn’t turn his back on the people walking behind him!'],
  [600, 'ما اسم الفيلم الكوميدي الشهير لـ "شارلي شابلن" ذي الشارب الصغير والقبعة المستديرة والعصا؟', 'شخصية المتشرد (The Tramp — مثل فيلم Modern Times وThe Kid)', 'What was Charlie Chaplin’s iconic silent comedy character called?', 'The Tramp'],
  [600, 'من هو الممثل البريطاني الكوميدي العبقري صاحب شخصية "مستر بين" (Mr. Bean) الذي يضحك العالم بلا كلام؟', 'روان أتكينسون (Rowan Atkinson)', 'Who is the brilliant British actor behind the almost-silent comedy legend Mr. Bean?', 'Rowan Atkinson'],
  [600, 'ما اسم الدمية المحشوة الصغيرة التي يُعدّها "مستر بين" أفضل صديق له في العالم؟', 'تيدي (Teddy — الدب البني)', 'What is the name of Mr. Bean’s beloved brown teddy bear?', 'Teddy'],
  [600, 'ما نوع ولون السيارة الصغيرة الشهيرة التي يقودها "مستر بين"؟', 'ميني كوبر صفراء مائلة للأخضر بغطاء محرك أسود!', 'What iconic little car does Mr. Bean drive?', 'A lime-green/yellow Mini with a black hood!'],
  [600, 'في نوادر "أشعب" التراثية المضحكة، بأي صفة اشتُهر في كتب الأدب العربي؟', 'الطمع الطريف والبحث عن الولائم والعزائم في كل مكان!', 'In classic Arab humorous folklore, what funny habit was "Ash’ab" famous for?', 'Showing up uninvited to every feast and banquet!'],
  [600, 'في نوادر جحا: عندما أخذ جحا يغمس خبزه في رائحة اللحم المشوي فطالبه البائع بالثمن، كيف دفع له جحا؟', 'أخرج نقوده وهزّها ليسمع البائع "رنين النقود" وقال: صوت النقود مقابل رائحة اللحم!', 'When a stingy cook demanded money for the smell of his roast, how did Juha pay him?', 'By jingling coins in his ear — the sound of money for the smell of food!'],
  [600, 'في مسلسل "الحدود" السينمائي الساخر لدريد لحام، أين علق البطل عبد الودود؟', 'في المنطقة المحايدة بين دولتين خياليتين (غربستان وشرقستان) بعد أن ضاع جواز سفره!', 'In Duraid Lahham’s satire "Al-Hudood" (The Borders), where did the hero get stuck?', 'In the no-man’s-land between two fictional borders after losing his passport!'],
];

/* ============================================================================
 * 8. FUNNY TRICK TRIVIA (فخاخ ذكية وأسئلة تضحّك) — 60 Hilarious Gotcha Questions!
 * ========================================================================== */
export const FUNNY_TRAPS_ROWS: BilingualRow[] = [
  // ---- EASY (200) — 20 questions ----
  [200, 'فخ سريع! أيهما أثقل وزناً: كيلو غرام من الحديد أم كيلو غرام من القطن؟', 'متساويان تماماً! كلاهما يزن كيلو غراماً واحداً!', 'Quick trap! Which weighs more: a kilogram of iron or a kilogram of cotton?', 'They weigh the exact same — both are 1 kilogram!'],
  [200, 'فخ سريع! أنت في سباق جري وتجاوزت المتسابق الذي في "المركز الثاني"، في أي مركز أصبحت الآن؟', 'المركز الثاني! (وليس الأول — أنت أخذت مكانه فقط!)', 'Quick trap! You’re running a race and you pass the person in 2nd place. What place are you in?', '2nd place! (Not 1st!)'],
  [200, 'فخ سريع! كم شهراً في السنة الميلادية يحتوي على 28 يوماً؟', 'جميع الأشهر الـ 12! (كل شهر فيه 28 يوماً على الأقل!)', 'Quick trap! How many months of the year have 28 days?', 'All 12 months!'],
  [200, 'فخ سريع! ما هو لون "الصندوق الأسود" الموجود داخل الطائرات؟', 'برتقالي فاقع! (ليسهل العثور عليه)', 'Quick trap! What color is an airplane’s "black box"?', 'Bright orange!'],
  [200, 'فخ سريع! في أي دولة تُصنع "قبعة بنما" (Panama Hat) الأصلية؟', 'الإكوادور (Ecuador) — وليس بنما!', 'Quick trap! Which country do Panama Hats actually come from?', 'Ecuador — not Panama!'],
  [200, 'فخ سريع! في أي دولة أوروبية اختُرعت "البطاطا الفرنسية المقلية" (French Fries)؟', 'بلجيكا (Belgium) — وليس فرنسا!', 'Quick trap! In which country were "French Fries" actually invented?', 'Belgium — not France!'],
  [200, 'فخ سريع! ما هو لون جسر "البوابة الذهبية" (Golden Gate Bridge) في سان فرانسيسكو؟', 'أحمر برتقالي (International Orange) — وليس ذهبياً!', 'Quick trap! What color is the Golden Gate Bridge?', 'Red-orange (International Orange) — not gold!'],
  [200, 'فخ سريع! كم سنة استمرت "حرب المائة عام" بين إنجلترا وفرنسا؟', '116 سنة (وليس 100 سنة)!', 'Quick trap! How many years did the "Hundred Years’ War" actually last?', '116 years!'],
  [200, 'فخ سريع! على اسم أي حيوان سُمّيت "جزر الكناري" (Canary Islands)؟', 'الكلاب (من اللاتينية Canis) — وليس طائر الكناري!', 'Quick trap! Which animal were the Canary Islands actually named after?', 'Dogs (from Latin "Canis") — not canary birds!'],
  [200, 'فخ سريع! ما اسم والدة "أبو سليم" إذا كان عنده 3 أبناء: ربيع، صيف، و...؟', 'أبو سليم له ابن اسمه "سليم" طبعاً!', 'Quick trap! Mary’s father has 3 kids: Spring, Summer, and...?', 'Mary! (In Arabic: Abu Salim’s 3rd son is Salim!)'],
  [200, 'فخ سريع! إذا نام شخص الساعة 8 مساءً وضبط ساعة المنبه القديمة (بعقارب) على الساعة 9 صباحاً، كم ساعة سينام؟', 'ساعة واحدة فقط! (الساعة ذات العقارب لا تفرق بين 9 مساءً و9 صباحاً!)', 'Quick trap! You go to bed at 8 PM and set a wind-up alarm clock for 9 AM. How much sleep do you get?', 'Only 1 hour — it’ll ring at 9 PM!'],
  [200, 'فخ سريع! في أي يوم من السنة يحتفل الناس بعيد ميلادهم أكثر: هل لليابان يوم "رابع من يوليو"؟', 'نعم! كل دولة في العالم فيها تاريخ 4 يوليو في التقويم!', 'Quick trap! Do they have a 4th of July in England?', 'Yes! Every country has July 4th on its calendar!'],
  [200, 'فخ سريع! ما هو الحيوان الذي يأكل بأذنيه؟', 'لا يوجد! كل الحيوانات تأكل بأفواهها!', 'Quick trap! Which animal eats with its ears?', 'None — they all eat with their mouths!'],
  [200, 'فخ سريع! كم مرة تستطيع أن تطرح الرقم 5 من الرقم 25؟', 'مرة واحدة فقط! (بعدها يصبح الرقم 20 وليس 25!)', 'Quick trap! How many times can you subtract 5 from 25?', 'Only once! After that you’re subtracting from 20!'],
  [200, 'فخ سريع! أي قارة لا تحتوي على ولا "دب قطبي" واحد في البرية: القطب الشمالي أم القطب الجنوبي؟', 'القطب الجنوبي (أنتاركتيكا) — الدببة القطبية في القطب الشمالي فقط والبطاريق في الجنوبي!', 'Quick trap! Why don’t polar bears eat penguins in the wild?', 'They live at opposite poles! Polar bears are north, penguins are south!'],
  [200, 'فخ سريع! إذا سقطت طائرة على الحدود تماماً بين سوريا والأردن، أين يُدفن "الناجون"؟', 'لا يُدفن "الناجون" أبداً — لأنهم أحياء!', 'Quick trap! A plane crashes right on the border of two countries. Where do you bury the survivors?', 'You don’t bury survivors — they’re alive!'],
  [200, 'فخ سريع! كم عدد أعياد الميلاد (Birthdays) التي يمر بها الشخص العادي في حياته؟', 'يوم ميلاد واحد حقيقي فقط (يوم ولادته — والباقي ذكرى سنوية)!', 'Quick trap! How many real birth-days does an average person actually have?', 'Just 1 — the day they were born!'],
  [200, 'فخ سريع! أي شهر في السنة يملك فيه الناس أقل ساعات نوم؟', 'فبراير (شباط) — لأنه أقل عدد أيام في السنة!', 'Quick trap! In which month do people sleep the fewest total hours?', 'February — it has the fewest days!'],
  [200, 'فخ سريع! إذا كنت تقود حافلة فيها 15 راكباً، نزل 4 وصعد 7، ثم نزل 3 وصعد 2، ما اسم سائق الحافلة؟', 'اسمك أنت! (السؤال قال: "إذا كنت أنت تقود الحافلة"!)', 'Quick trap! You’re driving a bus with 15 people; 4 get off and 7 get on. What’s the bus driver’s name?', 'Your own name! YOU are driving the bus!'],
  [200, 'فخ سريع! ما هو الحيوان الذي يُستخرج منه "سم العقرب" في السؤال الخادع — لا، ما لون الحليب الذي تشربه البقرة؟', 'البقرة البالغة تشرب الماء (وليس الحليب)!', 'Quick trap! What does a cow drink?', 'Water! (Not milk!)'],

  // ---- MEDIUM (400) — 20 questions ----
  [400, 'فخ ذكي! من هو أول ملك بريطاني اسمه "جورج السادس"؟ — ما هو الاسم الأول للملك جورج السادس الحقيقي؟', 'ألبرت (Albert) — اختار "جورج" كاسم ملكي فقط!', 'Clever trap! What was King George VI’s actual first name?', 'Albert!'],
  [400, 'فخ ذكي! إذا تجاوزت المتسابق الذي في "المركز الأخير" في سباق الجري، في أي مركز أصبحت؟', 'مستحيل أن تتجاوز صاحب المركز الأخير — فمن كان خلفه إذن؟!', 'Clever trap! If you pass the person in LAST place in a race, what place are you in?', 'Impossible! How could you be behind the person in last place?!'],
  [400, 'فخ ذكي! كم سنتيمتراً من التراب يوجد داخل حفرة عمقها متران وعرضها متران وطولها متران؟', 'صفر! الحفرة فارغة ولا يوجد فيها تراب!', 'Clever trap! How much dirt is in a hole 2 meters deep, 2 meters wide, and 2 meters long?', 'None! A hole is empty!'],
  [400, 'فخ ذكي! ما اسم لون "العصفور البنفسجي" (Purple Finch) الحقيقي في الطبيعة؟', 'أحمر توتي / قرمزي (وليس بنفسجياً)!', 'Clever trap! What color is a Purple Finch bird?', 'Crimson red (not purple)!'],
  [400, 'فخ ذكي! من أي حيوان تُصنع فرشاة "شعر الجمل" (Camel Hair Brush) الأصلية للرسم؟', 'من فراء السنجاب (والماعز أو المهر — وليس من الجمل)!', 'Clever trap! What animal does a traditional "camel hair" paintbrush come from?', 'Squirrels (not camels)!'],
  [400, 'فخ ذكي! في أي شهر وقعت "ثورة أكتوبر" الروسية الشهيرة حسب التقويم الميلادي الحديث؟', 'في شهر نوفمبر (7 نوفمبر)!', 'Clever trap! In which month did the Russian "October Revolution" happen on our modern calendar?', 'November!'],
  [400, 'فخ ذكي! ما هو أول شيء فعله "نيل أرمسترونغ" عندما عاد من القمر؟', 'أغلق الباب خلفه / خلع خوذته (أو وقّع ورقة الجمارك الأمريكية فعلياً عام 1969!)', 'Fun real trap! What hilarious airport form did Apollo 11 astronauts actually have to fill out upon returning from the Moon?', 'A US Customs form declaring "Moon rock and Moon dust samples"!'],
  [400, 'فخ ذكي! ما هي أعلى قمة جبلية في العالم قبل أن يكتشف الناس جبل إيفرست؟', 'جبل إيفرست نفسه! (كان موجوداً حتى قبل أن يكتشفوه!)', 'Clever trap! What was the tallest mountain on Earth before Mount Everest was discovered?', 'Mount Everest! It was still the tallest before it was discovered!'],
  [400, 'فخ ذكي! إذا كان 5 عمال يبنون جداراً في 10 ساعات، كم يحتاج 10 عمال لبناء "نفس" الجدار؟', 'صفر ساعة! الجدار مبني وجاهز أصلاً!', 'Clever trap! If 5 workers take 10 hours to build a wall, how long do 10 workers take to build the SAME wall?', 'Zero hours — the wall is already built!'],
  [400, 'فخ ذكي! كيف يمكن لشخص أن يمشي 10 أيام متواصلة بدون نوم أبداً؟', 'ينام في الليل (وليس في النهار)!', 'Clever trap! How can a person go 10 days without sleeping?', 'They sleep at night!'],
  [400, 'فخ ذكي! في غرفة واحدة يوجد 3 قطط: أمام كل قطة قطتان، وخلف كل قطة قطتان، وبجانب كل قطة قطتان — كم عدد القطط؟', '3 قطط فقط (جالسات على شكل مثلث أو دائرة)!', 'Clever trap! In front of each cat are 2 cats, and behind each cat are 2 cats. What’s the smallest number of cats?', '3 cats sitting in a circle!'],
  [400, 'فخ ذكي! ما هو لون "عنبر الثور" أو "الخنازير الغينية" (Guinea Pigs) — هل هي خنازير ومن غينيا؟', 'لا! ليست خنازير وليست من غينيا — هي قوارض من أمريكا الجنوبية!', 'Clever trap! Are Guinea Pigs pigs, and do they come from Guinea?', 'Neither! They’re rodents from South America!'],
  [400, 'فخ ذكي! إذا أعطاك الطبيب 3 حبات دواء وقال لك: خذ حبة كل نصف ساعة، كم تستغرق لتنهي الحبات الثلاث؟', 'ساعة واحدة فقط! (الحبة الأولى الآن، الثانية بعد نصف ساعة، الثالثة بعد ساعة!)', 'Clever trap! A doctor gives you 3 pills to take one every 30 minutes. How long until they’re gone?', 'Just 1 hour! (Now, 30 min, 60 min!)'],
  [400, 'فخ ذكي! أيهما أكبر مساحةً: غرينلاند أم أيسلندا، ولماذا اسماهما خادعان؟', 'غرينلاند مغطاة بالجليد الأبيض، بينما أيسلندا خضراء وجميلة!', 'Clever trap! Which is covered in ice and which is lush green: Greenland or Iceland?', 'Greenland is icy, while Iceland is green!'],
  [400, 'فخ ذكي! ما هما الشيئان اللذان لا يمكنك أبداً أن تأكلهما على وجبة "الفطور"؟', 'الغداء والعشاء!', 'Clever trap! What two things can you NEVER eat for breakfast?', 'Lunch and dinner!'],
  [400, 'فخ ذكي! أين تم اختراع "بسكويت الحظ" (Fortune Cookie) الذي يُقدّم في المطاعم الصينية؟', 'في الولايات المتحدة (كاليفورنيا) بتأثير ياباني — وليس في الصين!', 'Clever trap! Where were Chinese "Fortune Cookies" actually invented?', 'California, USA (inspired by Japanese crackers) — not China!'],
  [400, 'فخ ذكي! ما هو الاسم الحقيقي لـ "عنبر الكمان" (Catgut) الذي كانت تُصنع منه أوتار الكمان والعود قديماً؟', 'أمعاء الأغنام والماعز — وليس القطط أبداً!', 'Clever trap! Which animal did "catgut" violin strings actually come from?', 'Sheep and goats — never cats!'],
  [400, 'فخ ذكي! هل يُسمح لرجل في لبنان أو سوريا أن يتزوج من "أخت أرملته"؟', 'مستحيل! لأن له "أرملة" يعني أنه متوفى أصلاً!', 'Clever trap! Is it legal for a man to marry his widow’s sister?', 'No — if he has a widow, he’s already dead!'],
  [400, 'فخ ذكي! ما هو الشيء الذي يكتب الرقم "100" إذا أزلت منه شيئاً؟ — لا، كم ضلعاً للدائرة؟', 'ضلعان: الداخل والخارج! (أو هندسياً: صفر أضلاع)', 'Silly trap! How many sides does a circle have?', 'Two: an inside and an outside! (Geometrically: zero)'],
  [400, 'فخ ذكي! أيهما أرخص أن تدعو صديقك للسينما مرتين، أم تدعو صديقين في نفس الوقت؟', 'أن تدعو صديقين مرة واحدة (3 تذاكر بدل 4 تذاكر لأنك ستدفع تذكرتك مرتين)!', 'Clever trap! Is it cheaper to take one friend to the movies twice, or two friends at once?', 'Two friends at once (3 tickets instead of 4)!'],

  // ---- HARD (600) — 20 questions ----
  [600, 'فخ عبقري! لو اشتريت قميصاً بـ 10 دولارات وبعته بـ 12، ثم اشتريته مجدداً بـ 15 وبعته بـ 17، كم ربحت في النهاية؟', '4 دولارات! (ربحت 2 في المرة الأولى + 2 في المرة الثانية)', 'Brain trap! Buy a shirt for $10, sell for $12, buy it back for $15, sell for $17. Total profit?', '$4! ($2 profit + $2 profit)'],
  [600, 'فخ عبقري! ما هو "الموز" الأقدم — لا، ما هي الدولة التي يملك فيها "بابا الفاتيكان" رقماً قياسياً مضحكاً في عدد الباباوات لكل كم²؟', 'الفاتيكان — حوالي 2.27 بابا لكل كيلومتر مربع لأن مساحتها أقل من نصف كم²!', 'Funny math fact! Roughly how many Popes per square kilometer live in Vatican City?', 'About 2.27 Popes per km² (since Vatican City is under 0.5 km²)!'],
  [600, 'فخ عبقري! في مضرب وكرة تنس سعرهما معاً 110 قروش، المضرب أغلى من الكرة بـ 100 قرش، كم سعر الكرة؟', '5 قروش فقط! (وليس 10 — المضرب 105 + الكرة 5 = 110)', 'Classic trap! A bat and ball cost $1.10 total. The bat costs $1.00 more than the ball. How much is the ball?', '5 cents! ($1.05 + $0.05 = $1.10)'],
  [600, 'فخ عبقري! بحيرة فيها زهرة لوتس تتضاعف كل يوم، وتمتلئ البحيرة بالكامل في اليوم الـ 48، في أي يوم كانت نصف ممتلئة؟', 'في اليوم الـ 47! (وليس 24!)', 'Classic trap! Lily pads double every day and cover a lake on Day 48. What day was the lake HALF full?', 'Day 47! (Not Day 24!)'],
  [600, 'فخ عبقري! ما اسم عاصمة أستراليا (كثيرون يقعون في فخ "سيدني")؟', 'كانبيرا (Canberra) — وليست سيدني!', 'Geography trap! What is the real capital of Australia (not Sydney)?', 'Canberra!'],
  [600, 'فخ عبقري! ما اسم عاصمة البرازيل (كثيرون يقعون في فخ "ريو دي جانيرو")؟', 'برازيليا (Brasília) — وليست ريو!', 'Geography trap! What is the real capital of Brazil (not Rio)?', 'Brasília!'],
  [600, 'فخ عبقري! ما اسم عاصمة كندا (كثيرون يقعون في فخ "تورونتو")؟', 'أوتاوا (Ottawa) — وليست تورونتو!', 'Geography trap! What is the real capital of Canada (not Toronto)?', 'Ottawa!'],
  [600, 'فخ عبقري! ما اسم عاصمة سويسرا الفعلية (كثيرون يقعون في فخ "زيورخ" أو "جنيف")؟', 'برن (Bern) — وليست زيورخ ولا جنيف!', 'Geography trap! What is the de facto capital of Switzerland (not Zurich or Geneva)?', 'Bern!'],
  [600, 'فخ عبقري! ما اسم عاصمة المغرب (كثيرون يقعون في فخ "الدار البيضاء")؟', 'الرباط (Rabat) — وليست الدار البيضاء!', 'Geography trap! What is the capital of Morocco (not Casablanca)?', 'Rabat!'],
  [600, 'فخ عبقري! إذا كانت 5 آلات تصنع 5 ألعاب في 5 دقائق، كم دقيقة تحتاج 100 آلة لصنع 100 لعبة؟', '5 دقائق فقط! (كل آلة تصنع لعبة في 5 دقائق)', 'Logic trap! 5 machines make 5 toys in 5 minutes. How long do 100 machines take to make 100 toys?', 'Still 5 minutes!'],
  [600, 'فخ عبقري! أي بحر مشهور اسمه "البحر الميت" لكنه علمياً ليس بحراً أصلاً؟', 'هو بحيرة مالحة مغلقة (وليس بحراً متصلاً بالمحيط)!', 'Geography trap! What is the Dead Sea scientifically — a sea or a lake?', 'A landlocked salt lake!'],
  [600, 'فخ عبقري! كم ساعة يستغرق نبات الخيزران لينمو متراً؟ لا — كم عدد الحروف في كلمة "الأبجدية"؟', '8 حروف! (أ ل أ ب ج د ي ة — وليس 28 حرفاً!)', 'Word trap! How many letters are in "the alphabet"?', '11 letters (8 in Arabic "الأبجدية") — not 26/28!'],
  [600, 'فخ عبقري! أي كوكب هو الأقرب للأرض "في المتوسط" على مدار السنة (المفاجأة العلمية التي تصدم الجميع)؟', 'كوكب عطارد (Mercury)! (في المتوسط أقرب للأرض من الزهرة والمريخ!)', 'Science trap! On average across the whole year, which planet is actually closest to Earth?', 'Mercury! (Closer on average than Venus or Mars!)'],
  [600, 'فخ عبقري! أي صحراء هي فعلياً أكبر صحراء في العالم بالكامل (فخ الصحراء الكبرى)!', 'القارة القطبية الجنوبية (أنتاركتيكا — صحراء جليدية)!', 'Geography trap! What is actually the largest desert on Earth (not the Sahara)?', 'Antarctica (a polar desert)!'],
  [600, 'فخ عبقري! إذا قلبت الرقم 689 رأساً على عقب، ما الرقم الذي تقرأه؟', '689 نفسه! (يُقرأ مقلوباً بنفس الشكل!)', 'Number trap! Turn the number 689 upside down. What number do you read?', '689!'],
  [600, 'فخ عبقري! من هو الشخص الذي يبكي الجميع عند قصّه ويكون سعيداً عند طبخه — لا، ما الشيء الذي تقطعه فيبكيك؟', 'البصل!', 'Kitchen riddle! What makes you cry even though you’re the one cutting it?', 'An onion!'],
  [600, 'فخ عبقري! لو كانت عندك 10 شمعات مشتعلة وأطفأت الريح 3 منها، كم شمعة تبقى لديك في النهاية بعد ساعات؟', '3 شمعات فقط! (الـ 7 المشتعلة ذابت وانتهت، وبقيت الـ 3 التي انطفأت!)', 'Logic trap! 10 candles are lit and wind blows out 3. Hours later, how many candles remain?', 'Only 3 — the 7 lit ones melted away!'],
  [600, 'فخ عبقري! أيهما أكبر: 18% من 50 أم 50% من 18؟', 'متساويان تماماً! (كلاهما يساوي 9 — النسب المئوية قابلة للعكس!)', 'Math trap! Which is bigger: 18% of 50 or 50% of 18?', 'They’re equal — both are 9!'],
  [600, 'فخ عبقري! لو سألتك ما اسم المدينة التي تقع فيها "أهرامات الجيزة"، هل هي القاهرة؟', 'لا! تقع في مدينة الجيزة (بجوار القاهرة)!', 'Geography trap! Are the Great Pyramids in Cairo?', 'No — they’re in Giza (right next to Cairo)!'],
  [600, 'فخ عبقري! كم بيضة يستطيع العملاق أن يأكل على معدة فارغة تماماً؟', 'بيضة واحدة فقط! (بعد البيضة الأولى لن تعود معدته فارغة!)', 'Classic trap! How many eggs can a giant eat on a completely empty stomach?', 'Just 1! After the first egg, his stomach isn’t empty anymore!'],
];

export function generateSuperKittiesQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('sk', base, SUPERKITTIES_ROWS);
}
export function generateKidsDinosaursQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('kdino', base, KIDS_DINOSAURS_ROWS);
}
export function generateKidsSpaceQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('kspc2', base, KIDS_SPACE_ROWS);
}
export function generateKidsWeirdAnimalsQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('kwa', base, KIDS_WEIRD_ANIMALS_ROWS);
}
export function generateKidsFunnyRiddlesQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('kfr', base, KIDS_FUNNY_RIDDLES_ROWS);
}
export function generateFunnyFactsQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('ffct', base, FUNNY_FACTS_ROWS);
}
export function generateFunnySituationsQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('fsit', base, FUNNY_SITUATIONS_ROWS);
}
export function generateFunnyTrapsQuestions(base: QuestionItem[]): QuestionItem[] {
  return buildFromBilingual('ftrp', base, FUNNY_TRAPS_ROWS);
}
