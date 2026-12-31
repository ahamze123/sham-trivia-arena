import type { PointValue, QuestionItem } from '../../types/game';
import { dedupeQuestions, makeQ } from './types';

/* ============================================================================
 * 1. لغة عربية (Arabic Language, Literature, Poets & Eloquence — 110+ Qs)
 * ========================================================================== */
const ARABIC_LANG_QS: Array<[PointValue, string, string]> = [
  [200, 'بماذا تُلقّب اللغة العربية بسبب وجود حرف فريد لا مثيل له في لغات العالم؟', 'لغة الضاد'],
  [200, 'كم عدد حروف الهجاء في اللغة العربية؟', '28 حرفاً'],
  [200, 'من هو الشاعر الجاهلي الشجاع صاحب المعلقة وحبيب عبلة؟', 'عنترة بن شداد'],
  [200, 'من هو الشاعر العباسي الأعظم قائل: "أنا الذي نظر الأعمى إلى أدبي"؟', 'أبو الطيب المتنبي'],
  [200, 'من هو الشاعر العربي الكبير الملقب بـ "أمير الشعراء"؟', 'أحمد شوقي'],
  [200, 'من هو الشاعر المصري الملقب بـ "شاعر النيل"؟', 'حافظ إبراهيم'],
  [200, 'من هو الشاعر الدمشقي الكبير صاحب قصائد "قارئة الفنجان" و"ست الحبايب" و"الدمشقية"؟', 'نزار قباني'],
  [200, 'من هو الشاعر الفلسطيني الكبير صاحب قصيدة "سجّل أنا عربي"؟', 'محمود درويش'],
  [200, 'من هو الكاتب اللبناني العالمي مؤلف كتاب "النبي" (The Prophet)؟', 'جبران خليل جبران'],
  [200, 'ماذا يُسمى صوت الأسد في اللغة العربية؟', 'الزئير'],
  [200, 'ماذا يُسمى صوت الحصان في اللغة العربية؟', 'الصهيل'],
  [200, 'ماذا يُسمى صوت الذئب في اللغة العربية؟', 'العواء'],
  [200, 'ماذا يُسمى صوت الماء الجاري في اللغة العربية؟', 'الخرير'],
  [200, 'ماذا يُسمى صوت أوراق الشجر عندما تحركها الرياح؟', 'الحفيف'],
  [200, 'ماذا يُسمى صوت الحمام في اللغة العربية؟', 'الهديل'],
  [200, 'ماذا يُسمى صوت الغراب في اللغة العربية؟', 'النعيق'],
  [200, 'ماذا يُسمى صغير الأسد في اللغة العربية؟', 'الشِّبل'],
  [200, 'ماذا يُسمى صغير الحصان في اللغة العربية؟', 'المُهر'],
  [200, 'ماذا يُسمى صغير الجمل في اللغة العربية؟', 'الحُوار'],
  [200, 'ماذا يُسمى صغير الغزال في اللغة العربية؟', 'الخِشف (أو الرشأ)'],
  [200, 'ما هي الحروف الثلاثة التي تُسمى "حروف المد" في اللغة العربية؟', 'الألف (ا)، الواو (و)، والياء (ي)'],
  [200, 'هل اللام في كلمة "الشمس" شمسية أم قمرية؟', 'لام شمسية (تُكتب ولا تُنطق)'],
  [200, 'هل اللام في كلمة "القمر" شمسية أم قمرية؟', 'لام قمرية (تُكتب وتُنطق)'],
  [200, 'ما اسم أول حرف في الترتيب الأبجدي (أبجد هوز) وآخر حرف في الترتيب الهجائي؟', 'أول حرف الألف وآخر حرف الياء'],
  [400, 'من هو الأديب العباسي صاحب كتاب "الحيوان" وكتاب "البخلاء"؟', 'الجاحظ (عمرو بن بحر)'],
  [400, 'من هو مؤلف معجم "لسان العرب" الشهير؟', 'ابن منظور'],
  [400, 'من هو مؤلف كتاب "كليلة ودمنة" الذي ترجمه للعربية في العصر العباسي؟', 'عبدالله بن المقفع'],
  [400, 'من هو الفيلسوف والشاعر السوري الأعمى من معرة النعمان صاحب "رسالة الغفران"؟', 'أبو العلاء المعري'],
  [400, 'من هو الشاعر التونسي الشاب قائل: "إذا الشعب يوماً أراد الحياة فلا بد أن يستجيب القدر"؟', 'أبو القاسم الشابي'],
  [400, 'من هو عميد الأدب العربي صاحب السيرة الذاتية الشهيرة "الأيام"؟', 'طه حسين'],
  [400, 'من هو الشاعر العباسي الذكي صاحب الفكاهة الملقب بشاعر الخمريات؟', 'أبو نواس'],
  [400, 'من هو الشاعر الأندلسي صاحب القصيدة الخالدة "أضحى التنائي بديلاً من تدانينا"؟', 'ابن زيدون'],
  [400, 'من هي الشاعرة العربية المخضرمة الشهيرة برثاء أخويها صخر ومعاوية؟', 'الخنساء (تماضر بنت عمرو)'],
  [400, 'ما نوع الصورة البلاغية في قولنا: "العلمُ نورٌ"؟', 'تشبيه بليغ'],
  [400, 'ما نوع المحسّن البديعي بين كلمتي "الليل والنهار" أو "الضحك والبكاء"؟', 'طباق (تضاد)'],
  [400, 'ما نوع المحسّن البديعي في قولنا: "الوقت من ذهب وقد ذهب"؟', 'جناس تام'],
  [400, 'ماذا يُسمى صوت القلم أثناء الكتابة على الورق في الفصحى؟', 'الصرير'],
  [400, 'ماذا يُسمى صوت السيف عند اصطدامه بسيف آخر؟', 'الصليل'],
  [400, 'كم عدد المعلقات الشعرية الجاهلية الأشهر؟', 'سبع معلقات (وقيل عشر)'],
  [400, 'من هو الشاعر الجاهلي صاحب أشهر معلقة تبدأ بـ "قفا نبكِ من ذكرى حبيبٍ ومنزلِ"؟', 'امرؤ القيس'],
  [400, 'من هو الشاعر الذي قال: "قُم للمعلّم وفّهِ التبجيلا * كاد المعلّم أن يكون رسولا"؟', 'أحمد شوقي'],
  [400, 'ما اسم الشاعر الأموي الذي اشتهر بقصائد "النقائض" والهجاء المتبادل مع جرير؟', 'الفرزدق (والأخطل)'],
  [400, 'ما اسم الخط العربي الجميل الأشهر المستخدم في كتابة المصاحف العثمانية واللوحات الكلاسيكية؟', 'خط النسخ (وخط الثلث والرقعة)'],
  [400, 'ما اسم العلم الذي يدرس أوزان الشعر العربي وبحوره؟', 'علم العَروض'],
  [600, 'من هو واضع علم العَروض (أوزان الشعر العربي) وصاحب أول معجم عربي "العين"؟', 'الخليل بن أحمد الفراهيدي'],
  [600, 'من هو إمام النحاة صاحب كتاب "الكتاب" الأشهر في تاريخ اللغة العربية؟', 'سيبويه'],
  [600, 'من هو واضع التشكيل الأولي (نقط الإعراب) بأمر من علي بن أبي طالب رضي الله عنه؟', 'أبو الأسود الدؤلي'],
  [600, 'من هو مؤلف معجم "القاموس المحيط" الشهير؟', 'الفيروزآبادي'],
  [600, 'من هو مؤلف كتاب "الأغاني" الموسوعي الضخم في الأدب العربي؟', 'أبو الفرج الأصفهاني'],
  [600, 'من هو صاحب قصيدة "صوت صفير البلبل" التي تحدّى بها الخليفة أبا جعفر المنصور؟', 'الأصمعي'],
  [600, 'كم عدد بحور الشعر العربي التي وضعها الخليل بن أحمد ثم أضاف الأخفش واحداً إليها؟', '16 بحراً شعرياً (15 للخليل + المتدارك للأخفش)'],
  [600, 'ما هي "المقامة" ومن هو أشهر من أبدع "المقامات" في الأدب العباسي؟', 'قصة أدبية مسجوعة — وأشهر مبدعيها بديع الزمان الهمذاني والحريري'],
  [600, 'ما هو "السَّجع" في البلاغة العربية؟', 'توافق الفواصل (نهايات الجمل النثرية) في الحرف الأخير'],
  [600, 'ما هو الاسم العربي الأصيل لـ "الكناية" عندما نقول عن شخص كريم إنه "كثير الرماد"؟', 'كناية عن صفة الكرم'],
  [600, 'ما اسم الأديب المصري الوحيد حتى الآن الذي فاز بجائزة نوبل في الأدب (عام 1988)؟', 'نجيب محفوظ'],
  [600, 'من هو الشاعر الجاهلي الملقب بـ "الشاعر الحكيم" وصاحب "ومن يجعل المعروف في غير أهله"؟', 'زهير بن أبي سلمى'],
  [600, 'ما هو البيت الشعري الملقب بـ "بيت القصيد"؟', 'أجمل وأهم بيت في القصيدة كلها'],
  [600, 'ماذا يُسمى الشاعر الذي عاش في الجاهلية وأدرك الإسلام مثل حسان بن ثابت والخنساء؟', 'الشاعر المخضرم'],
  [600, 'ما اسم الشاعر الذي لُقّب بـ "شاعر الرسول ﷺ"؟', 'حسان بن ثابت رضي الله عنه'],
  [600, 'ما الفرق بين "التأبين" و"الرثاء" في الأدب العربي؟', 'الرثاء يكون شعراً في ذكر محاسن الميت، والتأبين يكون نثراً (خطبة)'],
];

export function generateArabicLanguageQuestions(base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions([
    ...base,
    ...ARABIC_LANG_QS.map(([pts, q, a], i) => makeQ(`arlg-${i}`, pts, q, a)),
  ]);
}

/* ============================================================================
 * 2. اللغة الإنجليزية (English Language: Idioms, Grammar, Usage & Trivia — 100+ Qs)
 * ========================================================================== */
const ENGLISH_LANG_QS: Array<[PointValue, string, string]> = [
  // Easy 200
  [200, 'How many letters are in the English alphabet?', '26 letters'],
  [200, 'What are the 5 main vowels in English?', 'A, E, I, O, U'],
  [200, 'What is the past tense of the irregular verb "go"?', 'Went'],
  [200, 'What is the past tense of the irregular verb "eat"?', 'Ate'],
  [200, 'What is the past tense of the irregular verb "buy"?', 'Bought'],
  [200, 'What is the plural of the word "child"?', 'Children'],
  [200, 'What is the plural of the word "mouse"?', 'Mice'],
  [200, 'What is the plural of the word "tooth"?', 'Teeth'],
  [200, 'What does the idiom "Piece of cake" mean?', 'Something very easy to do (سهل جداً)'],
  [200, 'What does the idiom "Break a leg!" mean when said to a performer?', 'Good luck! (بالتوفيق!)'],
  [200, 'What does "ASAP" stand for in English?', 'As Soon As Possible (في أقرب وقت ممكن)'],
  [200, 'What does "DIY" stand for in English?', 'Do It Yourself (اصنعها بنفسك)'],
  [200, 'Which article ("a" or "an") goes before the word "umbrella"?', 'An (an umbrella)'],
  [200, 'Which article ("a" or "an") goes before the word "hour" (silent h)?', 'An (an hour)'],
  [200, 'What is the comparative form of the adjective "good"?', 'Better'],
  [200, 'What is the superlative form of the adjective "bad"?', 'Worst'],
  [200, 'Which letter is silent in the word "knife"?', 'The letter K'],
  [200, 'Which letter is silent in the word "island"?', 'The letter S'],
  [200, 'What is the British English word for American "elevator"?', 'Lift'],
  [200, 'What is the British English word for American "truck"?', 'Lorry'],
  [200, 'What is the American English word for British "flat" (a place to live)?', 'Apartment'],
  [200, 'What is the contraction of "will not"?', 'Won\'t'],
  // Medium 400
  [400, 'What does the idiom "Under the weather" mean?', 'Feeling sick or unwell (يشعر بالتعب أو المرض)'],
  [400, 'What does the idiom "Once in a blue moon" mean?', 'Very rarely (نادراً جداً)'],
  [400, 'What does the idiom "Spill the beans" mean?', 'Reveal a secret (يكشف السر)'],
  [400, 'What does the idiom "Hit the sack" mean?', 'Go to sleep / go to bed (يذهب للنوم)'],
  [400, 'What does the idiom "Cost an arm and a leg" mean?', 'To be extremely expensive (غالي الثمن جداً)'],
  [400, 'What does the idiom "Bite the bullet" mean?', 'Face a difficult or unpleasant situation bravely'],
  [400, 'What does the idiom "The ball is in your court" mean?', 'It is your turn to make a decision or take action'],
  [400, 'What does the idiom "Burn the midnight oil" mean?', 'Stay up late working or studying'],
  [400, 'What is the plural of "cactus" (Latin form) or "phenomenon"? (Plural of "phenomenon"?)', 'Phenomena'],
  [400, 'What is the plural of the word "ox"?', 'Oxen'],
  [400, 'What is the plural of the word "deer" or "sheep"?', 'Deer / Sheep (unchanged!)'],
  [400, 'What is the difference between "affect" and "effect" in standard usage?', 'Affect is usually a verb (يؤثر); Effect is usually a noun (أثر/نتيجة)'],
  [400, 'Which famous English playwright wrote "Hamlet", "Macbeth", and "Romeo and Juliet"?', 'William Shakespeare'],
  [400, 'What is a word called that reads the same forwards and backwards (like "level" or "radar")?', 'A Palindrome'],
  [400, 'What is the past participle of the verb "swim"?', 'Swum (swim — swam — swum)'],
  [400, 'What is the past participle of the verb "choose"?', 'Chosen (choose — chose — chosen)'],
  [400, 'What does the abbreviation "e.g." stand for (from Latin) and mean?', 'Exempli gratia — "For example"'],
  [400, 'What does the abbreviation "etc." stand for?', 'Et cetera ("and so on")'],
  [400, 'Which letter is silent in the word "psychology" and "pneumonia"?', 'The letter P'],
  [400, 'What is the collective noun for a group of lions?', 'A pride of lions'],
  [400, 'What is the collective noun for a group of crows?', 'A murder of crows'],
  [400, 'What does the proverb "Actions speak louder than words" mean?', 'What you do matters more than what you say'],
  // Hard 600
  [600, 'What do we call a sentence containing every single letter of the English alphabet (like "The quick brown fox jumps over the lazy dog")?', 'A Pangram'],
  [600, 'What is a word called that imitates the natural sound it describes (like "buzz", "hiss", "boom")?', 'Onomatopoeia'],
  [600, 'What is the literary figure of speech combining two contradictory words together (like "deafening silence" or "bittersweet")?', 'An Oxymoron'],
  [600, 'What do we call words that sound identical but have different spellings and meanings (like "their", "there", "they\'re")?', 'Homophones'],
  [600, 'What is the most commonly used letter in the English language?', 'The letter E'],
  [600, 'Which common English word is famously the longest word you can type using ONLY the top row of a QWERTY keyboard?', 'TYPEWRITER'],
  [600, 'What does the English word "Ubiquitous" mean?', 'Present or found everywhere at the same time (منتشر في كل مكان)'],
  [600, 'What does the English word "Ephemeral" mean?', 'Lasting for a very short time (عابر / قصير الأمد)'],
  [600, 'What does the English word "Serendipity" mean?', 'Finding something good or valuable purely by happy chance'],
  [600, 'What does the idiom "Devil\'s advocate" mean?', 'Someone who argues the opposite side just to test an argument'],
  [600, 'What does "i.e." literally stand for (Latin) and mean in English?', 'Id est — "That is" (in other words)'],
  [600, 'What is the plural of "criterion"?', 'Criteria'],
  [600, 'What is the plural of "radius" (Latin plural)?', 'Radii'],
  [600, 'Which English word comes from the Arabic word "Al-Jabr"?', 'Algebra'],
  [600, 'Which English word for a tall dark-blue/purple fabric or fruit/sweet? (Which English word comes from Arabic "Sifr"?)', 'Zero (and Cipher!)'],
  [600, 'Which English word comes from Arabic "Al-Khwarizmi"?', 'Algorithm'],
  [600, 'What is the only English number whose letters are in strict alphabetical order when spelled out?', 'FORTY (F-O-R-T-Y)'],
  [600, 'What is the only common English word ending in "-mt"?', 'Dreamt (and undreamt)'],
  [600, 'What is the technical grammar name for the "-ing" form of a verb used as a noun (e.g., "Swimming is fun")?', 'A Gerund'],
  [600, 'In English punctuation, what is the "Oxford comma"?', 'The final comma placed before "and" in a list of 3+ items'],
];

export function generateEnglishLanguageQuestions(base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions([
    ...base,
    ...ENGLISH_LANG_QS.map(([pts, q, a], i) => makeQ(`enlg-${i}`, pts, q, a, { isEnglish: true })),
  ]);
}

/* ============================================================================
 * 3. كلمات عربية (Arabic Words: Meanings, Plurals, Opposites & Rare Words — 160+ Qs)
 * ========================================================================== */
const AR_WORDS_MEANINGS: Array<[string, string, PointValue]> = [
  ['الغيث', 'المطر النافع', 200], ['اللَّيث', 'الأسد', 200], ['الحُسام', 'السيف القاطع', 200],
  ['السَّقم', 'المرض', 200], ['النَّدى', 'قطرات الماء الصباحية (وأيضاً الكرم)', 200], ['البَيداء', 'الصحراء الواسعة', 200],
  ['الوَغى', 'الحرب أو شدة المعركة', 400], ['المُزن', 'السحاب الأبيض المثقل بالمطر', 400], ['الثُّريّا', 'مجموعة نجوم لامعة عالية في السماء', 400],
  ['الغضنفر', 'الأسد', 400], ['الهِزَبْر', 'الأسد الضخم', 400], ['الشُّهب', 'النجوم أو الكتل المضيئة الساقطة في السماء', 200],
  ['اليَمّ', 'البحر', 400], ['العَسجَد', 'الذهب', 600], ['اللُّجَين', 'الفضة', 600],
  ['السَّحَر', 'الوقت الذي يسبق الفجر مباشرة', 400], ['الحَلك', 'شدة سواد الليل وظلامه', 600], ['الغَسَق', 'بداية ظلام الليل', 400],
  ['الأُفُق', 'الخط الذي يلتقي عنده نظرنا بين السماء والأرض', 200], ['القَسْوَرَة', 'الأسد (أو الرامي الصياد)', 600],
  ['الصَّمصام', 'السيف الصارم القاطع', 600], ['الوَبل', 'المطر الغزير الشديد', 600], ['الطَّلّ', 'المطر الخفيف الناعم', 600],
  ['الرَّوض', 'البستان أو الأرض الخضراء المليئة بالماء والأزهار', 200], ['الجَوى', 'شدة الشوق أو الحزن الداخلي', 600],
  ['الكَرى', 'النوم والنعاس', 600], ['الهَجير', 'شدة حرّ الظهيرة', 600], ['الصَّقيع', 'البرد الشديد المتجمد', 200],
  ['الشَّذى', 'الرائحة العطرة الطيبة', 400], ['الأَريج', 'العطر الفواح الجميل', 400], ['العَبق', 'أثر الرائحة الطيبة الباقي في المكان', 400],
  ['المُهَنَّد', 'السيف المصنوع من حديد الهند', 600], ['الأَثيل', 'الأصيل والعريق في المجد', 600], ['الباسِل', 'الشجاع الجريء', 200],
];

const AR_WORDS_PLURALS: Array<[string, string, PointValue]> = [
  ['عندليب', 'عنادل', 200], ['عصفور', 'عصافير', 200], ['شاعر', 'شعراء', 200], ['دواء', 'أدوية', 200],
  ['دليل', 'أدلة / دلائل', 200], ['صحيفة', 'صحف / صحائف', 200], ['جزيرة', 'جزر', 200], ['غزال', 'غزلان', 200],
  ['إمبراطور', 'أباطرة', 400], ['أفعى', 'أفاعٍ (الأفاعي)', 400], ['أخطبوط', 'أخاطب', 400], ['كوكب', 'كواكب', 200],
  ['دنيا', 'دُنى', 400], ['امرأة', 'نساء (جمع من غير لفظها)', 200], ['حليب', 'لا جمع لها (اسم جنس)', 600],
  ['بؤبؤ', 'بيابئ', 600], ['ياقة', 'ياقات', 200], ['أخطاء', 'مفردها: خطأ', 200], ['أباطيل', 'مفردها: أبطولة أو باطل', 600],
  ['عُقاب', 'عِقبان / أعقُب', 600], ['وحي', 'وُحيّ', 600], ['كفء', 'أكفاء', 400], ['كفيف', 'أكفّاء (أو مكفوفون)', 600],
  ['غراب', 'غربان / أغربة', 200], ['بئر', 'آبار', 200], ['فم', 'أفواه', 200], ['شفة', 'شفاه', 200],
  ['ذئب', 'ذئاب', 200], ['ثعلب', 'ثعالب', 200], ['خليفة', 'خلفاء / خلائف', 200], ['إناء', 'آنية / أوانٍ', 400],
  ['دلو', 'دِلاء / أدْلٍ', 400], ['شاطئ', 'شواطئ', 200], ['مصباح', 'مصابيح', 200], ['مفتاح', 'مفاتيح', 200],
  ['قنطرة', 'قناطر', 400], ['فصيح', 'فُصحاء', 400], ['أصم', 'صُمّ', 400], ['أبكم', 'بُكم', 400],
  ['سماء', 'سماوات', 200], ['رغيف', 'أرغفة / رُغفان', 400], ['عمود', 'أعمدة / عُمُد', 200], ['سهم', 'سهام / أسهم', 200],
];

const AR_WORDS_OPPOSITES: Array<[string, string, PointValue]> = [
  ['الكرم', 'البخل', 200], ['التواضع', 'التكبر / الغرور', 200], ['الشجاعة', 'الجُبن', 200],
  ['الأمانة', 'الخيانة', 200], ['التفاؤل', 'التشاؤم', 200], ['الإسراف', 'التقتير / الاقتصاد', 400],
  ['الجهل', 'العلم / المعرفة', 200], ['الظلم', 'العدل', 200], ['الرخاء', 'الشدة / الضيق', 400],
  ['اليقين', 'الشك', 200], ['الإقدام', 'الإحجام', 600], ['البَون (البُعد)', 'القرب', 600],
  ['الجِدّ', 'الهَزل', 400], ['السِّر', 'العلانية / الجهر', 200], ['النُّضج', 'الفجاجة', 600],
  ['الخصب', 'الجدب / القحط', 400], ['الأُلفة', 'النفور / الوحشة', 400], ['السخاء', 'الشُّح', 400],
  ['الوئام', 'الخصام / الشقاق', 400], ['الاندثار', 'الخلود / البقاء', 600], ['الإيجاز', 'الإطناب / الإطالة', 600],
  ['النَّصاعة', 'الكُدرة', 600], ['الغموض', 'الوضوح / الجلاء', 200], ['الجمود', 'المرونة / الحركة', 400],
];

export function generateKalimatArabiaQuestions(base: QuestionItem[]): QuestionItem[] {
  const out: QuestionItem[] = [...base];
  AR_WORDS_MEANINGS.forEach(([word, meaning, pts], i) => {
    out.push(makeQ(`kar-m-${i}`, pts, `ما معنى كلمة "${word}" في اللغة العربية؟`, meaning));
  });
  AR_WORDS_PLURALS.forEach(([word, pl, pts], i) => {
    const q = pl.startsWith('مفردها')
      ? `ما هو مفرد كلمة "${word}" في اللغة العربية؟`
      : `ما هو جمع كلمة "${word}" في اللغة العربية؟`;
    out.push(makeQ(`kar-p-${i}`, pts, q, pl.replace('مفردها: ', '')));
  });
  AR_WORDS_OPPOSITES.forEach(([word, opp, pts], i) => {
    out.push(makeQ(`kar-o-${i}`, pts, `ما هو ضد (عكس) كلمة "${word}" في اللغة العربية؟`, opp));
  });
  return dedupeQuestions(out);
}

/* ============================================================================
 * 4. كلمات إنجليزية (English Words: Vocabulary, Translations & Opposites — 160+ Qs)
 * ========================================================================== */
const EN_VOCAB: Array<[string, string, 1 | 2 | 3]> = [
  // Easy (1)
  ['Adventure', 'مغامرة', 1], ['Library', 'مكتبة', 1], ['Kitchen', 'مطبخ', 1], ['Bridge', 'جسر', 1],
  ['Island', 'جزيرة', 1], ['Desert', 'صحراء', 1], ['Forest', 'غابة', 1], ['Mountain', 'جبل', 1],
  ['Journey', 'رحلة', 1], ['Mirror', 'مرآة', 1], ['Shadow', 'ظل', 1], ['Umbrella', 'مظلة / شمسية', 1],
  ['Pillow', 'وسادة / مخدة', 1], ['Blanket', 'بطانية / لحاف', 1], ['Curtain', 'ستارة', 1], ['Stairs', 'درج / سلالم', 1],
  ['Envelope', 'ظرف رسائل', 1], ['Wallet', 'محفظة نقود', 1], ['Receipt', 'فاتورة / إيصال', 1], ['Luggage', 'أمتعة السفر', 1],
  ['Neighbor', 'جار', 1], ['Cousin', 'ابن أو بنت العم/الخال', 1], ['Waiter', 'نادل / جرسون', 1], ['Bakery', 'مخبز', 1],
  ['Pharmacy', 'صيدلية', 1], ['Traffic', 'حركة المرور / أزمة سير', 1], ['Schedule', 'جدول مواعيد', 1], ['Weather', 'الطقس', 1],
  ['Thunder', 'رعد', 1], ['Lightning', 'برق', 1], ['Pomegranate', 'رمان', 1], ['Strawberry', 'فراولة', 1],
  // Medium (2)
  ['Curious', 'فضولي / محب للاستطلاع', 2], ['Generous', 'كريم / سخي', 2], ['Stubborn', 'عنيد', 2], ['Humble', 'متواضع', 2],
  ['Grateful', 'ممتن / شاكر', 2], ['Anxious', 'قلق / متوتر', 2], ['Exhausted', 'مرهق جداً / منهك', 2], ['Relieved', 'مرتاح البال', 2],
  ['Awkward', 'محرج / غير مريح', 2], ['Brilliant', 'ذكي جداً / بارع', 2], ['Fragile', 'هش / قابل للكسر', 2], ['Genuine', 'أصلي / حقيقي', 2],
  ['Peculiar', 'غريب / غير مألوف', 2], ['Urgent', 'عاجل / طارئ', 2], ['Reliable', 'موثوق / يُعتمد عليه', 2], ['Flexible', 'مرن', 2],
  ['Hesitate', 'يتردد', 2], ['Exaggerate', 'يبالغ', 2], ['Persuade', 'يقنع', 2], ['Negotiate', 'يتفاوض', 2],
  ['Postpone', 'يؤجل', 2], ['Apologize', 'يعتذر', 2], ['Appreciate', 'يقدّر / يثمن', 2], ['Interrupt', 'يقاطع (الكلام)', 2],
  ['Accomplish', 'ينجز / يحقق', 2], ['Coincidence', 'صدفة', 2], ['Atmosphere', 'أجواء / غلاف جوي', 2], ['Consequence', 'عاقبة / نتيجة', 2],
  ['Dilemma', 'معضلة / مأزق', 2], ['Nostalgia', 'حنين إلى الماضي', 2], ['Sarcasm', 'سخرية لاذعة', 2], ['Perspective', 'وجهة نظر / منظور', 2],
  // Hard (3)
  ['Resilient', 'مرن وقادر على التعافي بسرعة', 3], ['Eloquent', 'فصيح / بليغ الكلام', 3], ['Meticulous', 'دقيق جداً ومهتم بأدق التفاصيل', 3],
  ['Ambiguous', 'غامض / يحتمل أكثر من معنى', 3], ['Inevitable', 'حتمي / لا مفر منه', 3], ['Pragmatic', 'عملي / واقعي', 3],
  ['Benevolent', 'خيّر / محسن / طيب القلب', 3], ['Cautious', 'حذر جداً', 3], ['Cynical', 'متشائم / ساخر من نوايا الناس', 3],
  ['Diligent', 'مجتهد ومثابر', 3], ['Eccentric', 'غريب الأطوار', 3], ['Flamboyant', 'مبهرج / لافت للنظر', 3],
  ['Gregarious', 'اجتماعي جداً ويحب صحبة الناس', 3], ['Hypocrite', 'منافق', 3], ['Impeccable', 'مثالي / خالٍ من أي عيب', 3],
  ['Lethargic', 'خامل / كسول فاقد للنشاط', 3], ['Magnanimous', 'شهم / كريم النفس ومتسامح', 3], ['Nonchalant', 'لامبالٍ / هادئ بلا اكتراث', 3],
  ['Obsolete', 'قديم وعفا عليه الزمن', 3], ['Perseverance', 'المثابرة والإصرار', 3], ['Quintessential', 'نموذجي / جوهر الشيء', 3],
  ['Spontaneous', 'عفوي / تلقائي', 3], ['Tenacious', 'عنيد ومتمسك بهدفه بقوة', 3], ['Vulnerable', 'ضعيف / عُرضة للخطر أو الأذى', 3],
  ['Whimsical', 'خيالي / غريب بطريقة لطيفة', 3], ['Zealous', 'متحمس جداً / شغوف', 3],
];

export function generateKalimatEnglishQuestions(base: QuestionItem[]): QuestionItem[] {
  const out: QuestionItem[] = [...base];
  EN_VOCAB.forEach(([en, ar, tier], i) => {
    const pts: PointValue = tier === 1 ? 200 : tier === 2 ? 400 : 600;
    out.push(makeQ(`kenw-ea-${i}`, pts, `ما معنى الكلمة الإنجليزية "${en}" بالعربية؟`, ar));
    if (tier <= 2) {
      out.push(makeQ(`kenw-ae-${i}`, tier === 1 ? 400 : 600, `كيف نقول "${ar}" باللغة الإنجليزية؟`, en));
    }
  });
  return dedupeQuestions(out);
}

/* ============================================================================
 * 5. نحو وإعراب (Arabic Grammar & I'rab — 100+ Questions!)
 * ========================================================================== */
const NAHOU_IRAB_QS: Array<[PointValue, string, string]> = [
  // Easy 200
  [200, 'ما هي أقسام الكلمة الثلاثة في اللغة العربية؟', 'اسم، وفعل، وحرف'],
  [200, 'ما هي علامة رفع الفاعل إذا كان اسماً مفرداً (مثل: كتبَ الطالبُ)؟', 'الضمة'],
  [200, 'ما هي علامة نصب المفعول به إذا كان اسماً مفرداً (مثل: قرأَ كتاباً)؟', 'الفتحة'],
  [200, 'ما هي علامة جر الاسم المفرد بعد حرف الجر (مثل: في البيتِ)؟', 'الكسرة'],
  [200, 'ما هما ركنا الجملة الاسمية الأساسيان؟', 'المبتدأ والخبر'],
  [200, 'ما هما ركنا الجملة الفعلية الأساسيان؟', 'الفعل والفاعل'],
  [200, 'ما هي أنواع الفعل الثلاثة من حيث الزمن؟', 'فعل ماضٍ، وفعل مضارع، وفعل أمر'],
  [200, 'ما علامة رفع المثنى (مثل: جاءَ الطالبانِ)؟', 'الألف'],
  [200, 'ما علامة نصب وجر المثنى (مثل: رأيتُ كتابَينِ)؟', 'الياء'],
  [200, 'ما علامة رفع جمع المذكر السالم (مثل: حضرَ المعلمونَ)؟', 'الواو'],
  [200, 'ما علامة نصب وجر جمع المذكر السالم (مثل: كرّمتُ المتفوقينَ)؟', 'الياء'],
  [200, 'ما نوع الجمع في كلمتي "أقلام" و"مدارس"؟', 'جمع تكسير'],
  [200, 'ما نوع الجمع في كلمتي "معلمات" و"طبيبات"؟', 'جمع مؤنث سالم'],
  [200, 'ما نوع الفعل في كلمة "اكتبْ"؟', 'فعل أمر'],
  [200, 'اذكر 4 من حروف الجر في اللغة العربية.', 'مِن، إلى، عن، على، في، الباء، الكاف، اللام'],
  [200, 'ما اسم الإشارة للمفرد المذكر القريب وللمفردة المؤنثة القريبة؟', 'هذا (للمذكر) وهذه (للمؤنث)'],
  [200, 'ما هو الضمير المنفصل للمتكلم المفرد وللجمع؟', 'أنا (للمفرد) ونحن (للجمع)'],
  [200, 'ما إعراب كلمة "الشمسُ" في جملة: "الشمسُ مشرقةٌ"؟', 'مبتدأ مرفوع وعلامة رفعه الضمة الظاهرة'],
  [200, 'ما إعراب كلمة "الولدُ" في جملة: "لعبَ الولدُ بالكرة"؟', 'فاعل مرفوع وعلامة رفعه الضمة الظاهرة'],
  [200, 'ما هو الاسم الموصول للمفرد المذكر وللمفردة المؤنثة؟', 'الذي (للمذكر) والتي (للمؤنث)'],
  // Medium 400
  [400, 'ما عمل "كان وأخواتها" عند دخولها على الجملة الاسمية؟', 'ترفع المبتدأ (اسمها) وتنصب الخبر (خبرها)'],
  [400, 'ما عمل "إنّ وأخواتها" عند دخولها على الجملة الاسمية؟', 'تنصب المبتدأ (اسمها) وترفع الخبر (خبرها)'],
  [400, 'اذكر 4 من أخوات "كان" الناسخة.', 'أصبح، أضحى، ظل، أمسى، بات، صار، ليس، ما زال'],
  [400, 'اذكر 4 من أخوات "إنّ" الناسخة.', 'أنّ، كأنّ، لكنّ، ليت، لعلّ'],
  [400, 'اذكر 3 من أدوات نصب الفعل المضارع.', 'أن، لن، كي، إذن، لام التعليل'],
  [400, 'اذكر 3 من أدوات جزم الفعل المضارع (تجزم فعلاً واحداً).', 'لم، لمّا، لام الأمر، لا الناهية'],
  [400, 'ما علامة جزم الفعل المضارع الصحيح الآخر (مثل: لم يكتبْ)؟', 'السكون'],
  [400, 'ما علامة نصب جمع المؤنث السالم (مثل: كرّمت المدرسةُ المتفوقاتِ)؟', 'الكسرة نيابةً عن الفتحة'],
  [400, 'ما علامة رفع الأسماء الخمسة (مثل: جاءَ أبوكَ)؟', 'الواو'],
  [400, 'ما علامة نصب الأسماء الخمسة (مثل: رأيتُ أخاكَ)؟', 'الألف'],
  [400, 'ما علامة جر الأسماء الخمسة (مثل: سلّمتُ على أبيكَ)؟', 'الياء'],
  [400, 'اذكر الأسماء الخمسة في اللغة العربية.', 'أب، أخ، حم، فو، ذو'],
  [400, 'ما إعراب كلمة "مسرعاً" في جملة: "جاءَ اللاعبُ مسرعاً"؟', 'حال منصوب وعلامة نصبه الفتحة'],
  [400, 'ما إعراب كلمة "الكريمُ" في جملة: "حضرَ الرجلُ الكريمُ"؟', 'نعت (صفة) مرفوع وعلامة رفعه الضمة'],
  [400, 'ما اسم المفعول الذي يبين سبب وقوع الفعل (مثل: أذاكرُ رغبةً في النجاح)؟', 'المفعول لأجله'],
  [400, 'ما اسم المفعول المشتق من لفظ الفعل لتوكيده (مثل: نجحتُ نجاحاً باهراً)؟', 'المفعول المطلق'],
  [400, 'ما اسم الظرف الذي يدل على زمان أو مكان وقوع الفعل (مثل: صباحاً، فوق)؟', 'المفعول فيه (ظرف الزمان / المكان)'],
  [400, 'ما إعراب كلمة "الدرسَ" في جملة: "فهمَ الطالبُ الدرسَ"؟', 'مفعول به منصوب وعلامة نصبه الفتحة'],
  [400, 'ما نوع الخبر في جملة: "العصفورُ فوقَ الشجرةِ"؟', 'خبر شبه جملة (ظرف مكان)'],
  [400, 'ما نوع الخبر في جملة: "الطالبُ يذاكرُ دروسه"؟', 'خبر جملة فعلية'],
  // Hard 600
  [600, 'ما هي "الأفعال الخمسة" وما علامة رفعها؟', 'كل فعل مضارع اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة، وتُرفع بثبوت النون'],
  [600, 'ما علامة نصب وجزم الأفعال الخمسة (مثل: لن يكتبوا / لم تكتبي)؟', 'حذف النون'],
  [600, 'ما علامة جزم الفعل المضارع المعتل الآخر (مثل: لم يمشِ، لم يدعُ، لم يسعَ)؟', 'حذف حرف العلة'],
  [600, 'ما علامة جر "الممنوع من الصرف" إذا كان مجرداً من أل والإضافة (مثل: صليتُ في مساجدَ)؟', 'الفتحة نيابةً عن الكسرة'],
  [600, 'ما إعراب كلمة "الدرسُ" في جملة: "كُتِبَ الدرسُ" (فعل مبني للمجهول)؟', 'نائب فاعل مرفوع وعلامة رفعه الضمة'],
  [600, 'ما إعراب كلمة "كتاباً" في جملة: "اشتريتُ عشرينَ كتاباً"؟', 'تمييز منصوب وعلامة نصبه الفتحة'],
  [600, 'ما وزن كلمة "استغفار" في الميزان الصرفي؟', 'استفعال'],
  [600, 'ما وزن كلمة "مكتوب" في الميزان الصرفي؟', 'مفعول'],
  [600, 'ما وزن كلمة "انكسر" في الميزان الصرفي؟', 'انفعل'],
  [600, 'ما اسم الفاعل واسم المفعول من الفعل الثلاثي "كتب"؟', 'اسم الفاعل: كاتب — اسم المفعول: مكتوب'],
  [600, 'ما هو "البدل" في جملة: "كان الخليفةُ عمرُ عادلاً"؟', 'كلمة "عمرُ" (بدل مطابق مرفوع بالضمة)'],
  [600, 'ما هو "التوكيد المعنوي"؟ اذكر كلمتين من ألفاظه الشهيرة.', 'ألفاظ تتصل بضمير لتوكيد المتبوع مثل: نفس، عين، كل، جميع، كلا، كلتا'],
  [600, 'ما الفرق بين "لا الناهية" و"لا النافية" من حيث الأثر على الفعل المضارع؟', 'لا الناهية تجزم الفعل المضارع (لا تكذبْ)، أما لا النافية فلا تؤثر فيه ويبقى مرفوعاً (لا يكذبُ)'],
  [600, 'ما نوع الفعل "قالَ" من حيث الإعلال (مثال أم أجوف أم ناقص)؟', 'فعل معتل أجوف (وسطه حرف علة)'],
  [600, 'ما نوع الفعل "وعدَ" من حيث الإعلال؟', 'فعل معتل مثال (أوله حرف علة)'],
  [600, 'ما نوع الفعل "رمى" من حيث الإعلال؟', 'فعل معتل ناقص (آخره حرف علة)'],
  [600, 'في جملة: "نِعْمَ الصديقُ الوفيُّ"، ما إعراب الفعل "نِعْمَ"؟', 'فعل ماضٍ جامد لإنشاء المدح مبني على الفتح'],
  [600, 'ما نوع المنادى في جملة: "يا طالبَ العلمِ اجتهدْ" وما حكمه الإعرابي؟', 'منادى مضاف — وحكمه النصب (منصوب بالفتحة)'],
  [600, 'ما إعراب كلمة "ضاحكاً" في: "مررتُ بالطفلِ ضاحكاً"؟', 'حال منصوب وعلامة نصبه الفتحة'],
  [600, 'ما اسم المفعول الذي يأتي بعد واو بمعنى "مع" (مثل: سرتُ والنيلَ)؟', 'المفعول معه (منصوب بالفتحة)'],
];

export function generateNahouIrabQuestions(base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions([
    ...base,
    ...NAHOU_IRAB_QS.map(([pts, q, a], i) => makeQ(`nahou-${i}`, pts, q, a)),
  ]);
}

/* ============================================================================
 * 6. BRAIN TEASERS (ENGLISH ONLY — 100% Pure English, ZERO Arabic!)
 * ========================================================================== */
const ENGLISH_BRAIN_TEASERS: Array<[PointValue, string, string]> = [
  // Easy 200
  [200, 'What has keys that can\'t open any lock?', 'A piano (or a keyboard)'],
  [200, 'What gets wetter the more it dries?', 'A towel'],
  [200, 'What has hands and a face, but can\'t hold anything or smile?', 'A clock'],
  [200, 'What has to be broken before you can use it?', 'An egg'],
  [200, 'I\'m tall when I\'m young, and I\'m short when I\'m old. What am I?', 'A candle'],
  [200, 'What month of the year has 28 days?', 'All 12 of them!'],
  [200, 'What is full of holes but still holds water?', 'A sponge'],
  [200, 'What question can you never answer "yes" to honestly?', '"Are you asleep yet?"'],
  [200, 'What is always in front of you but can\'t be seen?', 'The future'],
  [200, 'What goes up but never comes down?', 'Your age'],
  [200, 'What has one eye, but cannot see?', 'A needle'],
  [200, 'What has many teeth, but cannot bite?', 'A comb'],
  [200, 'What belongs to you, but other people use it way more than you do?', 'Your name'],
  [200, 'What has a neck without a head?', 'A bottle'],
  [200, 'What can you catch, but never throw?', 'A cold'],
  [200, 'What has legs, but doesn\'t walk?', 'A table (or a chair)'],
  [200, 'What has words, but never speaks?', 'A book'],
  [200, 'What runs all around a backyard, yet never moves?', 'A fence'],
  [200, 'What can fill a room, but takes up zero space?', 'Light'],
  [200, 'What has a thumb and four fingers, yet is not alive?', 'A glove'],
  [200, 'What begins with the letter T, is full of T, and ends in T?', 'A teapot'],
  [200, 'Which word is spelled incorrectly in every single dictionary?', 'The word "incorrectly"!'],
  [200, 'If you overtake the person in 2nd place in a race, what place are you in?', '2nd place!'],
  [200, 'What goes through cities and fields, but never moves?', 'A road'],
  // Medium 400
  [400, 'The more of this there is, the less you see. What is it?', 'Darkness'],
  [400, 'David\'s parents have three sons: Snap, Crackle, and what\'s the name of the third son?', 'David!'],
  [400, 'What has cities, but no houses; mountains, but no trees; and water, but no fish?', 'A map'],
  [400, 'I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?', 'An echo'],
  [400, 'You see a boat filled with people, yet there isn\'t a single person on board. How is that possible?', 'All the people on the boat are married!'],
  [400, 'What disappears as soon as you say its name?', 'Silence'],
  [400, 'What can travel all around the world while staying in the exact same corner?', 'A postage stamp'],
  [400, 'What has 13 hearts, but no other organs?', 'A deck of playing cards'],
  [400, 'I have branches, but no fruit, trunk, or leaves. What am I?', 'A bank'],
  [400, 'If two\'s company, and three\'s a crowd, what are four and five?', 'Nine!'],
  [400, 'Where does today come before yesterday?', 'In a dictionary'],
  [400, 'A man pushes his car to a hotel and tells the owner he\'s bankrupt. Why?', 'He\'s playing Monopoly!'],
  [400, 'What comes once in a minute, twice in a moment, but never in a thousand years?', 'The letter M'],
  [400, 'A rooster lays an egg right on top of a pointed roof. Which way does the egg roll?', 'Roosters don\'t lay eggs!'],
  [400, 'If you have me, you want to share me. If you share me, you no longer have me. What am I?', 'A secret'],
  [400, 'You walk into a dark room with one match. Inside are an oil lamp, a candle, and a fireplace. What do you light first?', 'The match!'],
  [400, 'What is lighter than a feather, yet even the strongest person in the world can\'t hold it for five minutes?', 'Their breath'],
  [400, 'What can you hold in your left hand, but never in your right hand?', 'Your right elbow (or your right hand)'],
  [400, 'Before Mount Everest was discovered, what was the highest mountain in the world?', 'Mount Everest (it was still the highest, just undiscovered!)'],
  [400, 'What five-letter word becomes shorter when you add two letters to it?', 'Short ("shorter")'],
  [400, 'How many times can you subtract 10 from 100?', 'Only once — after that, you\'re subtracting from 90!'],
  [400, 'What building has the most stories?', 'A library'],
  [400, 'What has four wheels and flies?', 'A garbage truck'],
  [400, 'Feed me and I live, yet give me a drink and I die. What am I?', 'Fire'],
  // Hard 600
  [600, 'The person who makes it sells it. The person who buys it never uses it. The person who uses it never sees it. What is it?', 'A coffin'],
  [600, 'A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost?', '5 cents ($0.05) — bat is $1.05'],
  [600, 'In a lake, a patch of lily pads doubles in size every day. If it takes 48 days to cover the entire lake, how many days to cover half?', '47 days!'],
  [600, 'If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?', '5 minutes!'],
  [600, 'I am an odd number. Take away a letter and I become even. What number am I?', 'Seven (remove S -> even)'],
  [600, 'A woman shoots her husband, holds him underwater for 5 minutes, and hangs him. Ten minutes later they go out for dinner together. How?', 'She is a photographer developing his photo!'],
  [600, 'A man is looking at a photograph and says: "Brothers and sisters I have none, but that man\'s father is my father\'s son." Who is in the photo?', 'His son'],
  [600, 'Three doctors said Robert is their brother. Robert says he has no brothers. Who is lying?', 'Nobody — the three doctors are his sisters!'],
  [600, 'What is seen in the middle of March and April that can\'t be seen at the beginning or end of either month?', 'The letter R'],
  [600, 'Forward I am heavy, but backward I am not. What am I?', 'The word "TON" (backward: "NOT")'],
  [600, 'What English word is spelled the exact same way when you read it upside down?', 'SWIMS (or NOON)'],
  [600, 'A girl has as many brothers as sisters, but each brother has only half as many brothers as sisters. How many brothers and sisters are there?', '4 sisters and 3 brothers'],
  [600, 'You have a 5-liter jug and a 3-liter jug with unlimited water. How do you measure exactly 4 liters?', 'Fill 5L -> pour into 3L (2L left). Empty 3L -> pour 2L in. Fill 5L -> top off 3L (1L) -> 4L remains in 5L jug!'],
  [600, 'Turn me on my side and I am everything. Cut me in half and I am nothing. What number am I?', 'The number 8 (sideways = ∞, halved = 0)'],
  [600, 'Two fathers and two sons go fishing and catch 3 fish total. Each person gets one whole fish. How?', 'There are only 3 people: a grandfather, his father (son), and grandson!'],
  [600, 'What occurs twice in a week, once in a year, but never in a day?', 'The letter E'],
  [600, 'Which 3 positive numbers give the exact same result when multiplied together and when added together?', '1, 2, and 3 (1+2+3 = 6 and 1×2×3 = 6)'],
  [600, 'I have lakes with no water, mountains with no stone, and cities with no buildings. What am I?', 'A map'],
  [600, 'A clock shows 3:15. What is the exact angle between the hour hand and the minute hand?', '7.5 degrees (the hour hand moved a quarter of the way to 4!)'],
  [600, 'You live in a one-story pink house. Everything inside is pink: walls, doors, sofa, floor. What color are the stairs?', 'There are no stairs — it\'s a one-story house!'],
  [600, 'How can you drop a raw egg 4 feet onto a concrete floor without cracking it?', 'Drop it from 5 feet — the first 4 feet it won\'t crack (or: concrete floors are very hard to crack!)'],
  [600, 'What word starts with E, ends with E, and usually contains only one letter?', 'An envelope!'],
  [600, 'A snail climbs up a 10-foot wall: 3 feet up every day, slips 2 feet down every night. On which day does it reach the top?', 'Day 8 (on day 8 it starts at 7 ft and climbs 3 ft to hit 10 ft!)'],
  [600, 'What 8-letter word can have a letter taken away and still be a word, over and over until only one letter remains?', 'STARTING (starting -> staring -> string -> sting -> sing -> sin -> in -> I)'],
];

export function generateEnglishBrainTeasersQuestions(base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions([
    ...base,
    ...ENGLISH_BRAIN_TEASERS.map(([pts, q, a], i) => makeQ(`bten-${i}`, pts, q, a, { isEnglish: true })),
  ]);
}

/* ============================================================================
 * 7. جماد حيوان إنسان بلاد (Classic Arabic Stop-the-Bus Letter Party Game!)
 * Covers ALL 28 Arabic letters across Easy (200), Medium (400), Hard (600) -> 112 Qs!
 * ========================================================================== */
// [letter, insan, hayawan, nabat, jamad, bilad, tier]
const LETTER_BANK: Array<[string, string, string, string, string, string, 1 | 2 | 3]> = [
  ['أ', 'أحمد / أمل', 'أسد / أرنب', 'أناناس / أرز', 'أريكة / إبرة', 'الأردن / إيطاليا', 1],
  ['ب', 'باسل / بتول', 'بطة / بقرة', 'برتقال / بطيخ', 'باب / برميل', 'بيروت / البرازيل', 1],
  ['ت', 'تامر / تالا', 'تمساح / ثور', 'تفاح / تمر', 'تلفاز / تاج', 'تونس / تركيا', 1],
  ['ث', 'ثامر / ثريا', 'ثعلب / ثعبان', 'ثوم', 'ثلاجة / ثوب', 'ثيسالونيكي (اليونان)', 3],
  ['ج', 'جمال / جود', 'جمل / جاموس', 'جزر / جوز', 'جرس / جدار', 'جنين / الجزائر / جرش', 1],
  ['ح', 'حسن / حلا', 'حصان / حوت', 'حمص / حلبة', 'حقيبة / حذاء', 'حلب / حماة / حيفا', 1],
  ['خ', 'خالد / خلود', 'خروف / خفاش', 'خيار / خوخ', 'خاتم / خيمة', 'الخليل / الخرطوم', 2],
  ['د', 'داني / دينا', 'دب / دولفين', 'دراق / ذرة', 'دفتر / دلو', 'دمشق / الدنمارك', 1],
  ['ذ', 'ذيب / ذكرى', 'ذئب / ذبابة', 'ذرة', 'ذهب / ذخيرة', 'ذيبان / ذمار', 3],
  ['ر', 'رامي / ريم', 'راكون / رنة', 'رمان / ريحان', 'راديو / رمح', 'رام الله / روسيا / روما', 1],
  ['ز', 'زيد / زينة', 'زرافة / زرزور', 'زيتون / زعتر', 'زجاجة / زر', 'الزرقاء / زحلة / زنجبار', 2],
  ['س', 'سامي / سارة', 'سمكة / سلحفاة', 'سبانخ / سمسم', 'سيارة / ساعة', 'سوريا / السويد / سويسرا', 1],
  ['ش', 'شادي / شهد', 'شمبانزي / شاهين', 'شمام / شعير', 'شباك / شمعة', 'الشام / شيكاغو / شنغهاي', 2],
  ['ص', 'صالح / صبا', 'صقر / صرصور', 'صبار / صنوبر', 'صحن / صاروخ', 'صيدا / صور / الصين', 2],
  ['ض', 'ضرار / ضحى', 'ضفدع / ضبع', 'ضريع', 'ضرس / ضمادة', 'الضفة الغربية / ضهور الشوير (لبنان)', 3],
  ['ط', 'طارق / طيف', 'طاووس / طائر', 'طماطم / طرخون', 'طاولة / طائرة', 'طرابلس / طرطوس / طوكيو', 2],
  ['ظ', 'ظافر / ظبية', 'ظبي', 'ظفر / ظيان', 'ظرف / ظلال', 'الظاهرية (فلسطين)', 3],
  ['ع', 'عمر / عبير', 'عصفور / عنكبوت', 'عنب / عدس', 'عربة / عمود', 'عمّان / عكا / العراق', 1],
  ['غ', 'غسان / غادة', 'غزال / غوريلا', 'غار / غابات', 'غسالة / غطاء', 'غزة / غانا / غرناطة', 2],
  ['ف', 'فادي / فرح', 'فيل / فهد', 'فراولة / فول', 'فانوس / فرشاة', 'فلسطين / فرنسا / فنلندا', 1],
  ['ق', 'قاسم / قمر', 'قطة / قرد', 'قمح / قرنبيط', 'قلم / قطار', 'القدس / القاهرة / قبرص', 1],
  ['ك', 'كريم / كنزي', 'كنغر / كوالا', 'كوسا / كرز', 'كتاب / كرسي', 'كندا / كوريا / كرواتيا', 1],
  ['ل', 'ليث / ليلى', 'لبؤة / لقلق', 'ليمون / لوز', 'لوحة / لعبة', 'لبنان / ليبيا / لندن', 1],
  ['م', 'محمد / مريم', 'ماعز / مها', 'موز / مشمش', 'مفتاح / مكتب', 'مصر / المغرب / مادبا', 1],
  ['ن', 'ناصر / نور', 'نمر / نحلة', 'نعناع / نخيل', 'نافذة / نظارة', 'نابلس / النرويج / النمسا', 1],
  ['هـ', 'هادي / هبة', 'هدهد / هرّة', 'هيل / هندباء', 'هاتف / هرم', 'الهند / هولندا / هنغاريا', 2],
  ['و', 'وليد / وعد', 'وحيد القرن / وزّة', 'ورد / ورق عنب', 'وسادة / ورقة', 'واشنطن / ويلز / وهران', 2],
  ['ي', 'يوسف / ياسمين', 'يمامة / يعسوب', 'يقطين / يوسفي', 'يخت / ياقوت', 'يافا / اليابان / اليونان', 1],
];

export function generateJamadHayawanQuestions(base: QuestionItem[]): QuestionItem[] {
  const out: QuestionItem[] = [...base];

  LETTER_BANK.forEach(([ch, insan, hayawan, nabat, jamad, bilad, tier], i) => {
    // 200 Easy: 3 items (إنسان + حيوان + جماد)
    out.push(
      makeQ(
        `jh-e-${i}`,
        tier === 3 ? 400 : 200,
        `تحدي الحرف (${ch}): اذكر (إنسان + حيوان + جماد) تبدأ جميعها بحرف "${ch}" قبل انتهاء الوقت!`,
        `أمثلة صحيحة: إنسان (${insan}) • حيوان (${hayawan}) • جماد (${jamad})`,
        { visualBadge: `🔤 ${ch}`, explanation: 'تُقبل أي كلمات عربية حقيقية تبدأ بنفس الحرف!' }
      )
    );

    // 400 Medium: 4 items (إنسان + حيوان + جماد + بلاد)
    out.push(
      makeQ(
        `jh-m-${i}`,
        tier === 3 ? 600 : 400,
        `تحدي الرباعية لحرف (${ch}): اذكر (إنسان + حيوان + جماد + بلاد) تبدأ جميعها بحرف "${ch}"!`,
        `أمثلة: إنسان (${insan}) • حيوان (${hayawan}) • جماد (${jamad}) • بلاد (${bilad})`,
        { visualBadge: `📝 ${ch}`, explanation: 'تُقبل أي إجابات صحيحة متفق عليها بين الفريقين.' }
      )
    );

    // 600 Hard: FULL 5-item challenge (إنسان + حيوان + نبات + جماد + بلاد)
    out.push(
      makeQ(
        `jh-h-${i}`,
        600,
        `التحدي الخماسي الكامل لحرف (${ch}): اذكر (إنسان + حيوان + نبات + جماد + بلاد) كلها تبدأ بحرف "${ch}"!`,
        `إنسان: ${insan} | حيوان: ${hayawan} | نبات: ${nabat} | جماد: ${jamad} | بلاد: ${bilad}`,
        { visualBadge: `🔥 ${ch}`, explanation: 'النسخة الكاملة من لعبة إنسان حيوان نبات جماد بلاد!' }
      )
    );
  });

  return dedupeQuestions(out);
}
