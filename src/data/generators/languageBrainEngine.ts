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
 * 2. اللغة الإنجليزية (English Language: Idioms, Grammar, Usage & Trivia — 64 Qs)
 * Arabic prompts when playing in Arabic; pure English in public/english.json!
 * ========================================================================== */
const ENGLISH_LANG_QS: Array<[PointValue, string, string]> = [
  // Easy 200
  [200, 'كم عدد حروف الأبجدية الإنجليزية؟', '26 حرفاً (26 letters)'],
  [200, 'ما هي حروف العلّة (Vowels) الخمسة الأساسية في اللغة الإنجليزية؟', 'A, E, I, O, U'],
  [200, 'ما هو الفعل الماضي (Past Tense) من الفعل الشاذ "go" بالإنجليزية؟', 'Went'],
  [200, 'ما هو الفعل الماضي (Past Tense) من الفعل الشاذ "eat" بالإنجليزية؟', 'Ate'],
  [200, 'ما هو الفعل الماضي (Past Tense) من الفعل الشاذ "buy" بالإنجليزية؟', 'Bought'],
  [200, 'ما هو جمع كلمة "child" (طفل) في اللغة الإنجليزية؟', 'Children'],
  [200, 'ما هو جمع كلمة "mouse" (فأر) في اللغة الإنجليزية؟', 'Mice'],
  [200, 'ما هو جمع كلمة "tooth" (سنّ) في اللغة الإنجليزية؟', 'Teeth'],
  [200, 'ماذا يعني التعبير الإنجليزي "Piece of cake"؟', 'شيء سهل جداً (Something very easy)'],
  [200, 'ماذا يعني التعبير الإنجليزي "Break a leg!" عندما يُقال لممثل قبل العرض؟', 'بالتوفيق! (Good luck!)'],
  [200, 'ما معنى الاختصار الإنجليزي "ASAP"؟', 'As Soon As Possible (في أقرب وقت ممكن)'],
  [200, 'ما معنى الاختصار الإنجليزي "DIY"؟', 'Do It Yourself (اصنعها بنفسك)'],
  [200, 'أي أداة نكرة ("a" أم "an") نضع قبل كلمة "umbrella" بالإنجليزية؟', 'An (an umbrella)'],
  [200, 'أي أداة نكرة ("a" أم "an") نضع قبل كلمة "hour" (لأن حرف h صامت)؟', 'An (an hour)'],
  [200, 'ما هي صيغة المقارنة (Comparative) من الصفة "good" بالإنجليزية؟', 'Better'],
  [200, 'ما هي صيغة التفضيل (Superlative) من الصفة "bad" بالإنجليزية؟', 'Worst'],
  [200, 'ما هو الحرف الصامت (Silent Letter) في كلمة "knife"؟', 'حرف K'],
  [200, 'ما هو الحرف الصامت (Silent Letter) في كلمة "island"؟', 'حرف S'],
  [200, 'ما هي الكلمة الإنجليزية البريطانية المقابلة لكلمة "elevator" (مصعد) الأمريكية؟', 'Lift'],
  [200, 'ما هي الكلمة الإنجليزية البريطانية المقابلة لكلمة "truck" (شاحنة) الأمريكية؟', 'Lorry'],
  [200, 'ما هي الكلمة الإنجليزية الأمريكية المقابلة لكلمة "flat" (شقة) البريطانية؟', 'Apartment'],
  [200, 'ما هو الاختصار الصحيح لعبارة "will not" في اللغة الإنجليزية؟', 'Won\'t'],
  // Medium 400
  [400, 'ماذا يعني التعبير الإنجليزي "Under the weather"؟', 'يشعر بالتعب أو المرض (Feeling unwell)'],
  [400, 'ماذا يعني التعبير الإنجليزي "Once in a blue moon"؟', 'نادراً جداً (Very rarely)'],
  [400, 'ماذا يعني التعبير الإنجليزي "Spill the beans"؟', 'يكشف السرّ (Reveal a secret)'],
  [400, 'ماذا يعني التعبير الإنجليزي "Hit the sack"؟', 'يذهب للنوم (Go to sleep)'],
  [400, 'ماذا يعني التعبير الإنجليزي "Cost an arm and a leg"؟', 'غالي الثمن جداً (Extremely expensive)'],
  [400, 'ماذا يعني التعبير الإنجليزي "Bite the bullet"؟', 'يواجه موقفاً صعباً بشجاعة (Face hardship bravely)'],
  [400, 'ماذا يعني التعبير الإنجليزي "The ball is in your court"؟', 'الكرة في ملعبك — دورك لاتخاذ القرار (Your turn to act)'],
  [400, 'ماذا يعني التعبير الإنجليزي "Burn the midnight oil"؟', 'يسهر حتى وقت متأخر للعمل أو الدراسة'],
  [400, 'ما هو الجمع الصحيح لكلمة "phenomenon" (ظاهرة) بالإنجليزية؟', 'Phenomena'],
  [400, 'ما هو الجمع الصحيح لكلمة "ox" (ثور) بالإنجليزية؟', 'Oxen'],
  [400, 'ما هو الجمع الصحيح لكلمة "sheep" (خروف) بالإنجليزية؟', 'Sheep (لا تتغير!)'],
  [400, 'ما الفرق في الاستخدام الشائع بين "affect" و"effect" بالإنجليزية؟', 'Affect فعل (يؤثر)؛ وEffect اسم (أثر أو نتيجة)'],
  [400, 'من هو الكاتب المسرحي الإنجليزي الشهير مؤلف "هاملت" و"ماكبث" و"روميو وجولييت"؟', 'ويليام شكسبير (William Shakespeare)'],
  [400, 'ماذا تُسمى الكلمة الإنجليزية التي تُقرأ من اليمين واليسار بنفس الشكل (مثل level وradar)؟', 'Palindrome (باليندروم)'],
  [400, 'ما هو التصريف الثالث (Past Participle) للفعل "swim" بالإنجليزية؟', 'Swum (swim — swam — swum)'],
  [400, 'ما هو التصريف الثالث (Past Participle) للفعل "choose" بالإنجليزية؟', 'Chosen (choose — chose — chosen)'],
  [400, 'ما معنى الاختصار اللاتيني "e.g." المستخدم كثيراً في اللغة الإنجليزية؟', 'على سبيل المثال (Exempli gratia — For example)'],
  [400, 'ما معنى الاختصار "etc." في اللغة الإنجليزية؟', 'إلى آخره (Et cetera — and so on)'],
  [400, 'ما هو الحرف الصامت في كلمتي "psychology" و"pneumonia"؟', 'حرف P'],
  [400, 'ما اسم المجموعة (Collective Noun) لمجموعة من الأسود بالإنجليزية؟', 'A pride (قطيع أسود)'],
  [400, 'ما اسم المجموعة (Collective Noun) لمجموعة من الغربان بالإنجليزية؟', 'A murder of crows'],
  [400, 'ماذا يعني المثل الإنجليزي "Actions speak louder than words"؟', 'الأفعال أبلغ من الأقوال'],
  // Hard 600
  [600, 'ماذا تُسمى الجملة الإنجليزية التي تحوي كل حروف الأبجدية الـ26 (مثل The quick brown fox...)؟', 'Pangram (بانغرام)'],
  [600, 'ماذا يُسمى الأسلوب اللغوي لكلمات تقلّد الصوت الطبيعي مثل "buzz" و"hiss" و"boom"؟', 'Onomatopoeia (المحاكاة الصوتية)'],
  [600, 'ماذا يُسمى الجمع بين كلمتين متضادتين في التعبير مثل "deafening silence" أو "bittersweet"؟', 'Oxymoron (طباق متناقض)'],
  [600, 'ماذا تُسمى الكلمات الإنجليزية التي تتشابه بالنطق وتختلف بالكتابة والمعنى مثل (their / there / they\'re)؟', 'Homophones (الجناس الصوتي)'],
  [600, 'ما هو أكثر حرف إنجليزي استخداماً وتكراراً في اللغة الإنجليزية؟', 'حرف E'],
  [600, 'ما هي أطول كلمة إنجليزية شائعة يمكن كتابتها باستخدام الصف العلوي فقط من لوحة المفاتيح QWERTY؟', 'TYPEWRITER (آلة كاتبة)'],
  [600, 'ما معنى الكلمة الإنجليزية "Ubiquitous"؟', 'منتشر وموجود في كل مكان في وقت واحد'],
  [600, 'ما معنى الكلمة الإنجليزية "Ephemeral"؟', 'عابر أو قصير الأمد (يزول سريعاً)'],
  [600, 'ما معنى الكلمة الإنجليزية "Serendipity"؟', 'اكتشاف شيء رائع بالصدفة السعيدة'],
  [600, 'ماذا يعني التعبير الإنجليزي "Devil\'s advocate"؟', 'محامي الشيطان — من يجادل بالرأي المعاكس لاختبار قوة الحجّة'],
  [600, 'ما معنى الاختصار اللاتيني "i.e." المستخدم في الإنجليزية؟', 'أي / بمعنى آخر (Id est — That is)'],
  [600, 'ما هو الجمع الصحيح لكلمة "criterion" (معيار) بالإنجليزية؟', 'Criteria'],
  [600, 'ما هو الجمع اللاتيني لكلمة "radius" (نصف القطر) بالإنجليزية؟', 'Radii'],
  [600, 'ما هي الكلمة الإنجليزية الشهيرة المشتقة من الكلمة العربية "الجبر"؟', 'Algebra'],
  [600, 'ما هي الكلمة الإنجليزية للرقم المشتقة من الكلمة العربية "صفر"؟', 'Zero (وأيضاً Cipher)'],
  [600, 'ما هي الكلمة الإنجليزية التقنية المشتقة من اسم العالم العربي "الخوارزمي"؟', 'Algorithm (خوارزمية)'],
  [600, 'ما هو الرقم الإنجليزي الوحيد الذي تترتب حروفه أبجدياً بالترتيب الصحيح عند كتابته؟', 'FORTY (F-O-R-T-Y)'],
  [600, 'ما هي الكلمة الإنجليزية الشائعة الوحيدة التي تنتهي بحرفَي "-mt"؟', 'Dreamt (ومشتقاتها)'],
  [600, 'ما هو المصطلح النحوي الإنجليزي للفعل المنتهي بـ "-ing" عند استخدامه كاسم (مثل Swimming is fun)؟', 'Gerund (المصدر الصريح)'],
  [600, 'في علامات الترقيم الإنجليزية، ما هي "فاصلة أكسفورد" (Oxford comma)؟', 'الفاصلة الأخيرة قبل كلمة "and" في قائمة من 3 عناصر أو أكثر'],
];

export function generateEnglishLanguageQuestions(base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions([
    ...base,
    ...ENGLISH_LANG_QS.map(([pts, q, a], i) => makeQ(`enlg-${i}`, pts, q, a)),
  ]);
}

/* ============================================================================
 * 3. كلمات عربية (Arabic Word by Definition + First Letter — 84 Qs across ALL 28 Arabic letters!)
 * Shows the starting letter + exact definition -> player guesses the Arabic word!
 * ========================================================================== */
// [points, firstLetter, definitionAr, answerWord, definitionEn, answerEn]
export const AR_LETTER_DEF_QS: Array<[PointValue, string, string, string, string, string]> = [
  // ---- EASY (200) — 28 crisp everyday Arabic words (A-Z / أ-ي) ----
  [200, 'أ', 'فاكهة استوائية صفراء ذات قشرة شائكة وتاج أخضر من الأعلى.', 'أناناس', 'Starts with "أ": A tropical fruit with spiky yellow skin and a green leafy crown.', 'أناناس (Pineapple)'],
  [200, 'ب', 'وسيلة نقل بحرية ضخمة تطفو وتبحر عبر المحيطات لنقل المسافرين والبضائع.', 'باخرة', 'Starts with "ب": A large ship that sails across seas and oceans.', 'باخرة (Ship)'],
  [200, 'ت', 'ثمرة حلوة داكنة تنمو في عناقيد عالية على شجرة النخيل وتُؤكل في رمضان.', 'تمر', 'Starts with "ت": A sweet fruit that grows in clusters on palm trees.', 'تمر (Dates)'],
  [200, 'ث', 'ماء متجمّد أبيض ناعم يتساقط من السماء في فصل الشتاء البارد.', 'ثلج', 'Starts with "ث": Soft white frozen ice crystals falling from winter clouds.', 'ثلج (Snow)'],
  [200, 'ج', 'تضاريس أرضية شاهقة الارتفاع لها قمة عالية فوق سطح الأرض.', 'جبل', 'Starts with "ج": A very tall natural landform rising to a high peak.', 'جبل (Mountain)'],
  [200, 'ح', 'أرض مزروعة بالأشجار والزهور والعشب الأخضر للتنزه والراحة.', 'حديقة', 'Starts with "ح": A piece of ground planted with flowers, grass, and trees.', 'حديقة (Garden)'],
  [200, 'خ', 'رسم مصغّر يوضح شكل القارات والدول والبحار والطرق على ورقة.', 'خريطة', 'Starts with "خ": A drawing showing countries, seas, cities, and roads.', 'خريطة (Map)'],
  [200, 'د', 'آلة نقل ذات عجلتين تُقاد بتحريك الدواسات بالقدمين بدون محرك.', 'دراجة', 'Starts with "د": A two-wheeled vehicle powered by pedaling with your feet.', 'دراجة (Bicycle)'],
  [200, 'ذ', 'معدن أصفر لامع ثمين جداً تُصنع منه المجوهرات والخواتم.', 'ذهب', 'Starts with "ذ": A precious shiny yellow metal used for jewelry.', 'ذهب (Gold)'],
  [200, 'ر', 'فصل السنة الذي تتفتح فيه الأزهار ويعتدل فيه الجو بعد الشتاء.', 'ربيع', 'Starts with "ر": The mild season after winter when flowers bloom.', 'ربيع (Spring)'],
  [200, 'ز', 'أطول حيوان بري على وجه الأرض، يتميز برقبة طويلة جداً ويأكل أوراق الأشجار العالية.', 'زرافة', 'Starts with "ز": The tallest wild land animal with a very long neck.', 'زرافة (Giraffe)'],
  [200, 'س', 'أداة نرتديها في المعصم أو نعلقها على الحائط لمعرفة الوقت.', 'ساعة', 'Starts with "س": A device worn on the wrist or hung on a wall to tell time.', 'ساعة (Clock / Watch)'],
  [200, 'ش', 'النجم المضيء الساخن الذي يمنح الأرض الضوء والدفء في النهار.', 'شمس', 'Starts with "ش": The bright glowing star that lights up the daytime sky.', 'شمس (Sun)'],
  [200, 'ص', 'أرض شاسعة مغطاة بالرمال قليلة المطر والنبات تعيش فيها الجمال.', 'صحراء', 'Starts with "ص": A vast dry sandy land with very little rain.', 'صحراء (Desert)'],
  [200, 'ض', 'الظاهرة الجوية التي تظهر كسحابة بيضاء كثيفة قريبة من الأرض تقلل الرؤية صباحاً.', 'ضباب', 'Starts with "ض": A thick cloud of tiny water drops close to the ground that limits visibility.', 'ضباب (Fog)'],
  [200, 'ط', 'الشخص المتخصص في فحص المرضى وعلاجهم ووصف الدواء المناسب لهم.', 'طبيب', 'Starts with "ط": A trained specialist who examines and treats sick people.', 'طبيب (Doctor)'],
  [200, 'ظ', 'البقعة المظلمة التي تتكون على الأرض عندما يحجب جسم ما ضوء الشمس.', 'ظل', 'Starts with "ظ": The dark shape cast on the ground when an object blocks light.', 'ظل (Shadow)'],
  [200, 'ع', 'مادة طبيعية حلوة وصحية جداً يصنعها النحل من رحيق الأزهار.', 'عسل', 'Starts with "ع": A thick sweet golden liquid produced by honeybees.', 'عسل (Honey)'],
  [200, 'غ', 'أرض واسعة مليئة بالأشجار الكثيفة والحيوانات البرية.', 'غابة', 'Starts with "غ": A large area thickly covered with trees and wildlife.', 'غابة (Forest)'],
  [200, 'ف', 'أضخم حيوان بري في العالم له خرطوم طويل وأذنان كبيرتان.', 'فيل', 'Starts with "ف": The largest land animal, with a long trunk and big ears.', 'فيل (Elephant)'],
  [200, 'ق', 'جرم سماوي يضيء السماء ليلاً ويدور حول كوكب الأرض.', 'قمر', 'Starts with "ق": The bright natural satellite orbiting Earth at night.', 'قمر (Moon)'],
  [200, 'ك', 'مجموعة أوراق مطبوعة ومجلدة نقرأ فيها القصص والمعلومات.', 'كتاب', 'Starts with "ك": Bound printed pages containing stories or information.', 'كتاب (Book)'],
  [200, 'ل', 'ثمرة حمضية صفراء حامضة الطعم غنية بفيتامين سي.', 'ليمون', 'Starts with "ل": A sour yellow citrus fruit rich in vitamin C.', 'ليمون (Lemon)'],
  [200, 'م', 'أداة نحملها فوق رؤوسنا لتحمينا من المطر أو أشعة الشمس.', 'مظلة', 'Starts with "م": A folding cover held overhead to protect from rain or sun.', 'مظلة (Umbrella)'],
  [200, 'ن', 'مجرى مائي طبيعي عذب طويل يجري نحو البحر أو البحيرة.', 'نهر', 'Starts with "ن": A long natural stream of fresh water flowing to the sea.', 'نهر (River)'],
  [200, 'ه', 'جهاز إلكتروني نستخدمه للاتصال بالآخرين وإرسال الرسائل.', 'هاتف', 'Starts with "ه": A device used to call and message people far away.', 'هاتف (Telephone)'],
  [200, 'و', 'بقعة خضراء خصبة فيها ماء وأشجار نخيل وسط الصحراء القاحلة.', 'واحة', 'Starts with "و": A fertile green spot with water and palms in the middle of a desert.', 'واحة (Oasis)'],
  [200, 'ي', 'زهرة بيضاء صغيرة ذات رائحة عطرية ساحرة تُعد رمز مدينة دمشق.', 'ياسمين', 'Starts with "ي": A fragrant small white flower iconic to Damascus.', 'ياسمين (Jasmine)'],

  // ---- MEDIUM (400) — 28 richer Arabic vocabulary words ----
  [400, 'أ', 'الخط الوهمي البعيد الذي يبدو فيه أن السماء تلتقي بالأرض أو البحر.', 'أُفُق', 'Starts with "أ": The distant line where the sky seems to meet the earth or sea.', 'أُفُق (Horizon)'],
  [400, 'ب', 'جبل له فوهة في قمته تخرج منها الحمم المنصهرة والرماد الساخن.', 'بركان', 'Starts with "ب": A mountain with an opening that erupts hot lava and ash.', 'بركان (Volcano)'],
  [400, 'ت', 'المقراب البصري الذي يستخدمه العلماء لرصد النجوم والكواكب البعيدة.', 'تلسكوب', 'Starts with "ت": An optical instrument used to observe distant stars and planets.', 'تلسكوب (Telescope)'],
  [400, 'ث', 'ثروة أو مجموعة من النجوم اللامعة العالية في السماء تُضرب بها الأمثال في العلو.', 'ثُريّا', 'Starts with "ث": The bright Pleiades star cluster, famous as a symbol of loftiness.', 'ثُريّا (Pleiades)'],
  [400, 'ج', 'أرض تحيط بها المياه من جميع الجهات الأربع.', 'جزيرة', 'Starts with "ج": A piece of land completely surrounded by water.', 'جزيرة (Island)'],
  [400, 'ح', 'اسم فصيح مشهور يُطلق على السيف القاطع الحاد.', 'حُسام', 'Starts with "ح": A classic Arabic word meaning a sharp cutting sword.', 'حُسام (Sharp sword)'],
  [400, 'خ', 'صوت جريان الماء العذب الصافي في الجداول والأنهار.', 'خرير', 'Starts with "خ": The gentle murmuring sound of flowing water.', 'خرير (Murmur of water)'],
  [400, 'د', 'حيوان بحري ثديي شديد الذكاء واللطف يُعرف بصداقته للإنسان وقفزاته في البحر.', 'دولفين', 'Starts with "د": A highly intelligent playful marine mammal.', 'دولفين (Dolphin)'],
  [400, 'ذ', 'القدرة العقلية على حفظ المعلومات وتذكّر الأحداث الماضية.', 'ذاكرة', 'Starts with "ذ": The mental ability to store and recall past information.', 'ذاكرة (Memory)'],
  [400, 'ر', 'بستان أخضر جميل مليء بالماء والورود والأشجار.', 'رَوض', 'Starts with "ر": A lush green garden filled with water and blossoms.', 'رَوض (Lush meadow/garden)'],
  [400, 'ز', 'اهتزاز مفاجئ وقوي في طبقات القشرة الأرضية.', 'زلزال', 'Starts with "ز": A sudden violent shaking of the Earth’s crust.', 'زلزال (Earthquake)'],
  [400, 'س', 'الوقت الهادئ المبارك الذي يسبق طلوع الفجر مباشرة.', 'سَحَر', 'Starts with "س": The quiet predawn hour just before daybreak.', 'سَحَر (Predawn)'],
  [400, 'ش', 'الرائحة العطرة الطيبة الزكية التي تفوح من الأزهار أو الطيب.', 'شَذى', 'Starts with "ش": A sweet, pleasant, lingering fragrance.', 'شَذى (Fragrance)'],
  [400, 'ص', 'الصوت العالي الذي يصدره الحصان.', 'صهيل', 'Starts with "ص": The neighing sound made by a horse.', 'صهيل (Neighing)'],
  [400, 'ض', 'شخص يحلّ عندك في البيت لتكرمه وتستقبله بالترحاب.', 'ضيف', 'Starts with "ض": A visitor welcomed and hosted in your home.', 'ضيف (Guest)'],
  [400, 'ط', 'حالة الجو اليومية من حرارة ورياح وأمطار ورطوبة في مكان معيّن.', 'طقس', 'Starts with "ط": The daily atmospheric conditions of temperature, wind, and rain.', 'طقس (Weather)'],
  [400, 'ظ', 'وعاء ورقي نضع بداخله الرسالة قبل إرسالها بالبريد.', 'ظرف', 'Starts with "ظ": A flat folded paper container used to mail a letter.', 'ظرف (Envelope)'],
  [400, 'ع', 'صوت الذئب الطويل الحزين الذي يُسمع ليلاً.', 'عواء', 'Starts with "ع": The long howling sound made by a wolf.', 'عواء (Howl)'],
  [400, 'غ', 'المطر النافع المبارك الذي ينزل بعد الجفاف فيروي الأرض.', 'غيث', 'Starts with "غ": Abundant life-giving rain after a dry spell.', 'غيث (Beneficial rain)'],
  [400, 'ف', 'أول ظهور لنور الصباح في الأفق قبل شروق الشمس.', 'فجر', 'Starts with "ف": The first light of morning appearing before sunrise.', 'فجر (Dawn)'],
  [400, 'ق', 'كتاب ضخم يضم معاني الكلمات وشرحها مرتبةً حسب الحروف.', 'قاموس', 'Starts with "ق": A reference book listing words and their meanings.', 'قاموس (Dictionary)'],
  [400, 'ك', 'ظاهرة فلكية يحجب فيها القمر ضوء الشمس عن الأرض في النهار.', 'كسوف', 'Starts with "ك": An astronomical event when the Moon blocks the Sun.', 'كسوف (Solar eclipse)'],
  [400, 'ل', 'اسم عربي فصيح شهير يُطلق على الأسد القوي الشجاع.', 'لَيث', 'Starts with "ل": A classic eloquent Arabic name for the lion.', 'لَيث (Lion)'],
  [400, 'م', 'السحاب الأبيض الكثيف المثقَل بقطرات المطر.', 'مُزن', 'Starts with "م": White rain-bearing clouds heavy with water.', 'مُزن (Rain clouds)'],
  [400, 'ن', 'قطرات الماء الصغيرة التي تتجمع على أوراق النباتات في الصباح الباكر.', 'نَدى', 'Starts with "ن": Tiny water droplets forming on leaves in the early morning.', 'نَدى (Dew)'],
  [400, 'ه', 'الصوت الدافئ اللطيف الذي يصدره طائر الحمام.', 'هديل', 'Starts with "ه": The soft cooing sound made by doves and pigeons.', 'هديل (Cooing)'],
  [400, 'و', 'كلمة فصيحة تعني الحرب أو شدة المعركة وجلبتها.', 'وَغى', 'Starts with "و": A classical Arabic word meaning battle or the clamor of war.', 'وَغى (Battle)'],
  [400, 'ي', 'كلمة عربية فصيحة وردت في القرآن الكريم وتعني البحر.', 'يَمّ', 'Starts with "ي": A classical Arabic word mentioned in the Quran meaning the sea.', 'يَمّ (The sea)'],

  // ---- HARD (600) — 28 eloquent & rare Arabic gems across all 28 letters ----
  [600, 'أ', 'أداة فلكية تاريخية قديمة طوّرها المسلمون لقياس ارتفاع النجوم وتحديد المواقع.', 'إسطرلاب', 'Starts with "أ/إ": An ancient astronomical instrument perfected by Islamic scholars to measure star altitudes.', 'إسطرلاب (Astrolabe)'],
  [600, 'ب', 'كلمة عربية فصيحة تُطلق على الصحراء الواسعة الفسيحة.', 'بَيداء', 'Starts with "ب": A classical Arabic word for a vast open desert.', 'بَيداء (Vast desert)'],
  [600, 'ت', 'النظر العميق الهادئ في الكون أو الأفكار للتدبّر والفهم.', 'تأمّل', 'Starts with "ت": Deep peaceful reflection or contemplation.', 'تأمّل (Contemplation)'],
  [600, 'ث', 'الجرأة في القلب والصمود وعدم التراجع عند الشدائد.', 'ثبات', 'Starts with "ث": Steadfastness and firm resilience in hard times.', 'ثبات (Steadfastness)'],
  [600, 'ج', 'شدة الشوق والعاطفة أو الحزن العميق داخل القلب في الفصحى.', 'جَوى', 'Starts with "ج": Classical Arabic for intense longing or deep heartache.', 'جَوى (Deep longing)'],
  [600, 'ح', 'شدة سواد الليل وظلامه الدامس.', 'حَلَك', 'Starts with "ح": Pitch-black darkness of the deepest night.', 'حَلَك (Pitch blackness)'],
  [600, 'خ', 'صغير الغزال في اللغة العربية الفصحى.', 'خِشف', 'Starts with "خ": The classical Arabic word for a young gazelle (fawn).', 'خِشف (Young gazelle)'],
  [600, 'د', 'الشخص شديد الذكاء والمهارة وواسع الحيلة والدهاء في المواقف الصعبة.', 'داهية', 'Starts with "د": A remarkably shrewd, clever, and resourceful person.', 'داهية (Shrewd genius)'],
  [600, 'ذ', 'قمة الشيء وأعلى موضع فيه (مثل أعلى قمة الجبل أو المجد).', 'ذِروة', 'Starts with "ذ": The very summit, peak, or climax of something.', 'ذِروة (Peak / Zenith)'],
  [600, 'ر', 'الشعر الحزين الذي يُقال في ذكر محاسن شخص راحل وتوديعه.', 'رِثاء', 'Starts with "ر": An elegy poem written in tribute to someone who passed away.', 'رِثاء (Elegy)'],
  [600, 'ز', 'معدن أخضر نفيس من أثمن الأحجار الكريمة في العالم.', 'زُمُرّد', 'Starts with "ز": A precious deep-green gemstone.', 'زُمُرّد (Emerald)'],
  [600, 'س', 'توافق أواخر الجمل النثرية في الحرف الأخير لإعطاء إيقاع موسيقي جميل.', 'سَجع', 'Starts with "س": Rhymed prose where clauses end with the same sound.', 'سَجع (Rhymed prose)'],
  [600, 'ش', 'الصفة الكريمة أو الخُلُق الحسن النبيل (وجمعها شمائل).', 'شَميلة', 'Starts with "ش": A noble moral trait or good character (plural: shama’il).', 'شَميلة (Noble trait)'],
  [600, 'ص', 'السيف الصارم القاطع الذي لا ينثني عند الضرب.', 'صَمصام', 'Starts with "ص": A sharp, unyielding sword in classical Arabic.', 'صَمصام (Unyielding sword)'],
  [600, 'ض', 'اسم عربي فصيح يُطلق على الأسد القوي الشجاع.', 'ضِرغام', 'Starts with "ض": A classical Arabic name for a fierce, brave lion.', 'ضِرغام (Fierce lion)'],
  [600, 'ط', 'المطر الخفيف الناعم جداً الذي لا يكاد يُسمع صوته.', 'طَلّ', 'Starts with "ط": Very light, gentle drizzle or fine mist.', 'طَلّ (Fine drizzle)'],
  [600, 'ظ', 'الانتصار والفوز بالشيء المطلوب بعد سعي وجهد.', 'ظَفَر', 'Starts with "ظ": Victory or triumph achieved through effort.', 'ظَفَر (Triumph)'],
  [600, 'ع', 'اسم عربي قديم وفصيح يُطلق على الذهب الخالص.', 'عَسجَد', 'Starts with "ع": An ancient classical Arabic word for pure gold.', 'عَسجَد (Gold)'],
  [600, 'غ', 'أول ظلام الليل عند اختفاء الشفق الأحمر بعد الغروب.', 'غَسَق', 'Starts with "غ": The onset of nightfall / twilight darkness.', 'غَسَق (Dusk / Nightfall)'],
  [600, 'ف', 'الفطنة والذكاء الحاد والقدرة على معرفة طبائع الناس من وجوههم.', 'فِراسة', 'Starts with "ف": Keen intuition and insight into character.', 'فِراسة (Insight / Intuition)'],
  [600, 'ق', 'اسم فصيح للأسد ورد في القرآن الكريم في سورة المدثر.', 'قَسوَرة', 'Starts with "ق": A Quranic Arabic word meaning a mighty lion.', 'قَسوَرة (Mighty lion)'],
  [600, 'ك', 'كلمة عربية فصيحة تعني النوم أو النعاس الشديد.', 'كَرى', 'Starts with "ك": Classical Arabic word meaning sleep or drowsiness.', 'كَرى (Slumber)'],
  [600, 'ل', 'اسم عربي فصيح قديم يُطلق على معدن الفضة.', 'لُجَين', 'Starts with "ل": A classical Arabic word meaning silver.', 'لُجَين (Silver)'],
  [600, 'م', 'السيف المصنوع من حديد الهند المشهور بصلابته وجودته.', 'مُهَنّد', 'Starts with "م": A finely forged sword made from Indian steel.', 'مُهَنّد (Indian-steel sword)'],
  [600, 'ن', 'الأدب المكتوب بكلام مرسل بلا وزن شعري ولا قافية مقيدة.', 'نَثر', 'Starts with "ن": Literary writing in ordinary form without poetic meter.', 'نَثر (Prose)'],
  [600, 'ه', 'شدة الحرّ في منتصف النهار وقت الظهيرة.', 'هَجير', 'Starts with "ه": Scorching midday heat in classical Arabic.', 'هَجير (Midday heat)'],
  [600, 'و', 'المطر الغزير الشديد ذو القطرات الضخمة.', 'وَبل', 'Starts with "و": A heavy downpour of large raindrops.', 'وَبل (Heavy downpour)'],
  [600, 'ي', 'العلم التام والثابت الذي لا يخالطه أي شك.', 'يَقين', 'Starts with "ي": Complete, unshakable certainty without doubt.', 'يَقين (Certainty)'],
];

export function generateKalimatArabiaQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    AR_LETTER_DEF_QS.map(([pts, letter, defAr, ans], i) =>
      makeQ(`kar-l-${i}`, pts, `كلمة تبدأ بحرف (${letter}): ${defAr}`, ans, {
        visualBadge: `✨ ${letter}`,
      })
    )
  );
}

/* ============================================================================
 * 4. كلمات إنجليزية (English Word by Definition + First Letter — 78 Qs across ALL 26 Letters A–Z!)
 * Shows the starting letter (A..Z) + English definition -> player guesses the English word!
 * ========================================================================== */
// [points, letter, definitionEn, answerWord, definitionAr, answerAr]
export const EN_LETTER_DEF_QS: Array<[PointValue, string, string, string, string, string]> = [
  // ---- EASY (200) — All 26 letters A–Z ----
  [200, 'A', 'Starts with "A": An exciting, unusual, or daring journey or experience.', 'Adventure', 'رحلة أو تجربة مثيرة وجريئة وغير معتادة.', 'مغامرة'],
  [200, 'B', 'Starts with "B": A shop where fresh bread, cakes, and pastries are baked and sold.', 'Bakery', 'متجر يُخبز ويُباع فيه الخبز الطازج والكيك والمعجنات.', 'مخبز'],
  [200, 'C', 'Starts with "C": A magnetic instrument with a needle that always points north.', 'Compass', 'أداة مغناطيسية لها إبرة تشير دائماً نحو الشمال.', 'بوصلة'],
  [200, 'D', 'Starts with "D": A vast dry area of land covered with sand and very little rainfall.', 'Desert', 'مساحة شاسعة جافة تغطيها الرمال وتندر فيها الأمطار.', 'صحراء'],
  [200, 'E', 'Starts with "E": A folded paper cover used to hold and send a letter by mail.', 'Envelope', 'غلاف ورقي مطوي تُوضع داخله الرسالة لإرسالها بالبريد.', 'ظرف بريدي'],
  [200, 'F', 'Starts with "F": A large area of land densely covered with trees and wildlife.', 'Forest', 'مساحة واسعة من الأرض تكسوها الأشجار الكثيفة والحيوانات البرية.', 'غابة'],
  [200, 'G', 'Starts with "G": The tallest wild land animal, famous for its long spotted neck.', 'Giraffe', 'أطول حيوان بري على اليابسة، يشتهر برقبته الطويلة المبقّعة.', 'زرافة'],
  [200, 'H', 'Starts with "H": A thick sweet golden food made by bees from flower nectar.', 'Honey', 'غذاء ذهبي كثيف وحلو يصنعه النحل من رحيق الأزهار.', 'عسل'],
  [200, 'I', 'Starts with "I": A piece of land completely surrounded on all sides by water.', 'Island', 'قطعة أرض محاطة بالمياه بالكامل من جميع الجهات.', 'جزيرة'],
  [200, 'J', 'Starts with "J": The act of traveling from one place to another, often over a long distance.', 'Journey', 'الانتقال والسفر من مكان إلى آخر، غالباً لمسافة طويلة.', 'رحلة'],
  [200, 'K', 'Starts with "K": The room in a home where meals are cooked and prepared.', 'Kitchen', 'الغرفة في المنزل التي يُطبخ ويُحضّر فيها الطعام.', 'مطبخ'],
  [200, 'L', 'Starts with "L": A quiet building filled with books that people can read or borrow.', 'Library', 'مبنى هادئ مليء بالكتب يستطيع الناس القراءة أو الاستعارة منه.', 'مكتبة'],
  [200, 'M', 'Starts with "M": A smooth glass surface that reflects a clear image of whoever looks into it.', 'Mirror', 'سطح زجاجي أملس يعكس صورة واضحة لمن ينظر إليه.', 'مرآة'],
  [200, 'N', 'Starts with "N": A person who lives in the house or apartment right next to yours.', 'Neighbor', 'الشخص الذي يسكن في المنزل أو الشقة المجاورة لك مباشرة.', 'جار'],
  [200, 'O', 'Starts with "O": A massive body of salt water covering most of the Earth’s surface.', 'Ocean', 'مسطح مائي مالح ضخم يغطي معظم سطح كوكب الأرض.', 'محيط'],
  [200, 'P', 'Starts with "P": A soft cushion you rest your head on while sleeping in bed.', 'Pillow', 'وسادة ناعمة تسند رأسك عليها أثناء النوم في السرير.', 'وسادة / مخدّة'],
  [200, 'Q', 'Starts with "Q": A female royal ruler of a kingdom, or the most powerful chess piece.', 'Queen', 'حاكمة ملكية لمملكة، أو أقوى قطعة في لعبة الشطرنج.', 'ملكة'],
  [200, 'R', 'Starts with "R": A colorful arc of seven colors that appears in the sky after rain.', 'Rainbow', 'قوس ملوّن من سبعة ألوان يظهر في السماء بعد سقوط المطر.', 'قوس قزح'],
  [200, 'S', 'Starts with "S": The dark shape cast on the ground when an object blocks sunlight.', 'Shadow', 'الشكل الداكن الذي يظهر على الأرض عندما يحجب جسمٌ ما ضوء الشمس.', 'ظلّ'],
  [200, 'T', 'Starts with "T": The loud booming sound heard in the sky during a lightning storm.', 'Thunder', 'الصوت المدوي القوي الذي يُسمع في السماء أثناء العاصفة الرعدية.', 'رعد'],
  [200, 'U', 'Starts with "U": A folding circular canopy carried overhead to keep off rain or sun.', 'Umbrella', 'مظلة دائرية قابلة للطي تُحمل فوق الرأس للوقاية من المطر أو الشمس.', 'مظلّة'],
  [200, 'V', 'Starts with "V": A mountain with a crater at the top that erupts hot lava and ash.', 'Volcano', 'جبل له فوهة في قمته تقذف الحمم المنصهرة والرماد الساخن.', 'بركان'],
  [200, 'W', 'Starts with "W": A small pocket case used to carry cash, ID cards, and credit cards.', 'Wallet', 'حافظة جيب صغيرة تُستخدم لحمل النقود والهوية والبطاقات البنكية.', 'محفظة'],
  [200, 'X', 'Starts with "X": A medical scan that uses radiation to see pictures of bones inside the body.', 'X-ray', 'تصوير طبي يستخدم الأشعة لرؤية صور العظام داخل جسم الإنسان.', 'أشعة سينية'],
  [200, 'Y', 'Starts with "Y": The color of ripe bananas, lemons, and bright sunflowers.', 'Yellow', 'لون الموز الناضج والليمون وزهرة دوّار الشمس المشرقة.', 'أصفر'],
  [200, 'Z', 'Starts with "Z": A wild African animal famous for its black-and-white striped coat.', 'Zebra', 'حيوان بري أفريقي يشتهر بمعطفه المخطّط باللونين الأبيض والأسود.', 'حمار وحشي'],

  // ---- MEDIUM (400) — All 26 letters A–Z ----
  [400, 'A', 'Starts with "A": Feeling worried, nervous, or uneasy about something uncertain.', 'Anxious', 'الشعور بالقلق أو التوتر أو عدم الارتياح تجاه أمر غير مؤكد.', 'قلِق / متوتر'],
  [400, 'B', 'Starts with "B": Exceptionally clever, bright, or shining very vividly.', 'Brilliant', 'ذكي جداً بشكل لافت، أو شديد السطوع واللمعان.', 'لامع / عبقري'],
  [400, 'C', 'Starts with "C": When two remarkable events happen at the same time purely by chance.', 'Coincidence', 'حدوث أمرين لافتين في الوقت نفسه بمحض الصدفة البحتة.', 'مصادفة'],
  [400, 'D', 'Starts with "D": A difficult situation where you must choose between two tough options.', 'Dilemma', 'موقف صعب يُجبرك على الاختيار بين خيارين شاقّين.', 'معضلة / مأزق'],
  [400, 'E', 'Starts with "E": To make something sound much bigger, better, or worse than it really is.', 'Exaggerate', 'جعل الشيء يبدو أكبر أو أفضل أو أسوأ بكثير مما هو عليه في الواقع.', 'يبالغ'],
  [400, 'F', 'Starts with "F": Easily broken, cracked, or damaged if dropped or handled roughly.', 'Fragile', 'سهل الكسر أو التشقق أو التلف عند سقوطه أو التعامل معه بخشونة.', 'هشّ / قابل للكسر'],
  [400, 'G', 'Starts with "G": Willing to give freely and share kindness or money with others.', 'Generous', 'مستعد للعطاء بسخاء ومشاركة الخير أو المال مع الآخرين.', 'كريم'],
  [400, 'H', 'Starts with "H": To pause in uncertainty before saying something or taking action.', 'Hesitate', 'التوقف في حيرة وتردد قبل قول شيء أو اتخاذ إجراء.', 'يتردد'],
  [400, 'I', 'Starts with "I": To stop someone in the middle of speaking or doing an activity.', 'Interrupt', 'إيقاف شخصٍ ما في منتصف حديثه أو أثناء قيامه بنشاط.', 'يقاطع'],
  [400, 'J', 'Starts with "J": Feeling envious or resentful of someone else’s success or possessions.', 'Jealous', 'الشعور بالغيرة أو الاستياء من نجاح شخص آخر أو ممتلكاته.', 'غيور'],
  [400, 'K', 'Starts with "K": Information, understanding, and skills gained through learning or experience.', 'Knowledge', 'المعلومات والفهم والمهارات المكتسبة بالتعلّم أو التجربة.', 'معرفة'],
  [400, 'L', 'Starts with "L": Bags, suitcases, and belongings packed for a trip.', 'Luggage', 'الحقائب والأمتعة والأغراض المُجهّزة للسفر.', 'أمتعة السفر'],
  [400, 'M', 'Starts with "M": A puzzling event or secret that is difficult to explain or solve.', 'Mystery', 'حدث محيّر أو سرّ يصعب تفسيره أو حلّه.', 'لغز / غموض'],
  [400, 'N', 'Starts with "N": A warm, bittersweet longing for happy memories from the past.', 'Nostalgia', 'حنين دافئ ممزوج بالشجن تجاه ذكريات جميلة من الماضي.', 'حنين للماضي'],
  [400, 'O', 'Starts with "O": A person who always expects good outcomes and looks on the bright side.', 'Optimist', 'شخص يتوقع دائماً النتائج الجيدة وينظر إلى الجانب المشرق.', 'متفائل'],
  [400, 'P', 'Starts with "P": To convince someone to agree or do something through reasoning.', 'Persuade', 'إقناع شخص ما بالموافقة أو فعل شيء باستخدام المنطق والحجّة.', 'يُقنع'],
  [400, 'Q', 'Starts with "Q": A state of isolation to stop the spread of an infectious disease.', 'Quarantine', 'حالة عزل لمنع انتشار مرضٍ مُعدٍ.', 'حجر صحي'],
  [400, 'R', 'Starts with "R": Dependable and trustworthy — someone you can always count on.', 'Reliable', 'جدير بالثقة ويمكن الاعتماد عليه دائماً.', 'موثوق / يُعتمد عليه'],
  [400, 'S', 'Starts with "S": Refusing to change your mind or attitude even when others try to convince you.', 'Stubborn', 'يرفض تغيير رأيه أو موقفه مهما حاول الآخرون إقناعه.', 'عنيد'],
  [400, 'T', 'Starts with "T": Clear enough to see straight through, like clean glass or pure water.', 'Transparent', 'صافٍ لدرجة تمكّنك من الرؤية من خلاله بوضوح، كالزجاج النظيف أو الماء النقي.', 'شفاف'],
  [400, 'U', 'Starts with "U": Requiring immediate attention or action right away.', 'Urgent', 'يتطلب اهتماماً أو تصرفاً فورياً بدون تأخير.', 'عاجل / طارئ'],
  [400, 'V', 'Starts with "V": A person who freely offers to help or work without being paid.', 'Volunteer', 'شخص يعرض المساعدة أو العمل بحرية من دون مقابل مادي.', 'متطوع'],
  [400, 'W', 'Starts with "W": Someone who saw an event or crime happen with their own eyes.', 'Witness', 'شخص رأى حدوث واقعة أو جريمة بأمّ عينه.', 'شاهد عيان'],
  [400, 'X', 'Starts with "X": A musical percussion instrument made of graduated wooden bars struck with mallets.', 'Xylophone', 'آلة موسيقية إيقاعية من ألواح خشبية متدرجة تُضرب بمطارق صغيرة.', 'زايلوفون / إكسيليفون'],
  [400, 'Y', 'Starts with "Y": To open your mouth wide and inhale deeply when tired or bored.', 'Yawn', 'فتح الفم واسعاً وأخذ نفس عميق عند الشعور بالتعب أو الملل.', 'يتثاءب'],
  [400, 'Z', 'Starts with "Z": A pattern or path that turns sharply back and forth in alternating angles.', 'Zigzag', 'نمط أو مسار ينعطف بحدّة ذهاباً وإياباً بزوايا متناوبة.', 'متعرّج'],

  // ---- HARD (600) — All 26 letters A–Z ----
  [600, 'A', 'Starts with "A": Unclear or open to more than one possible interpretation.', 'Ambiguous', 'غير واضح أو يحتمل أكثر من تفسير ومعنى.', 'غامض / ملتبس'],
  [600, 'B', 'Starts with "B": Kind-hearted, charitable, and wishing to do good for others.', 'Benevolent', 'طيب القلب وخَيِّر ويتمنى الخير ويقدّم العون للآخرين.', 'خَيّر / مُحسن'],
  [600, 'C', 'Starts with "C": Distrustful of human sincerity, assuming people act only out of self-interest.', 'Cynical', 'يرتاب في صدق الناس ويفترض أنهم يتصرفون فقط بدافع المصلحة الذاتية.', 'ساخر / متشكك'],
  [600, 'D', 'Starts with "D": Showing steady, careful, and hard-working effort in every task.', 'Diligent', 'يُظهر جهداً ثابتاً ودقيقاً ومجتهداً في كل مهمة.', 'مجتهد / دؤوب'],
  [600, 'E', 'Starts with "E": Lasting for only a very brief, fleeting period of time.', 'Ephemeral', 'يدوم لفترة قصيرة وعابرة جداً ثم يزول.', 'عابر / زائل سريعاً'],
  [600, 'F', 'Starts with "F": Flashy, colorful, and designed to attract dramatic attention.', 'Flamboyant', 'مبهرج وملوّن ومصمّم للفت الأنظار بشكل استعراضي.', 'استعراضي / مبهرج'],
  [600, 'G', 'Starts with "G": Very outgoing and fond of the company of other people.', 'Gregarious', 'اجتماعي جداً ومحبّ للجلوس وصحبة الآخرين.', 'اجتماعي / أنيس'],
  [600, 'H', 'Starts with "H": Someone who pretends to hold high morals while acting the exact opposite.', 'Hypocrite', 'شخص يدّعي التمسك بالمبادئ الرفيعة بينما يفعل العكس تماماً.', 'منافق'],
  [600, 'I', 'Starts with "I": Completely certain to happen and impossible to avoid.', 'Inevitable', 'مؤكد الحدوث تماماً ولا يمكن تفاديه أو تجنبه.', 'حتمي / لا مفر منه'],
  [600, 'J', 'Starts with "J": Placing two contrasting things side by side to highlight their differences.', 'Juxtapose', 'وضع شيئين متقابلين جنباً إلى جنب لإبراز التباين والفرق بينهما.', 'يجاور للمقارنة'],
  [600, 'K', 'Starts with "K": A tube with mirrors and colored glass that shows shifting symmetrical patterns.', 'Kaleidoscope', 'أنبوب فيه مرايا وزجاج ملوّن يعرض أنماطاً هندسية متماثلة متغيرة عند تدويره.', 'مشكال / كاليدوسكوب'],
  [600, 'L', 'Starts with "L": Sluggish, drowsy, and lacking energy or enthusiasm.', 'Lethargic', 'خامل ونعسان ويفتقر إلى الطاقة والحماس.', 'خامل / فاتر الهمّة'],
  [600, 'M', 'Starts with "M": Showing extreme care and precision about every single tiny detail.', 'Meticulous', 'يُبدي عناية ودقة فائقة بأصغر وأدق التفاصيل.', 'شديد الدقة'],
  [600, 'N', 'Starts with "N": Appearing casually calm, unconcerned, and relaxed in any situation.', 'Nonchalant', 'يبدو هادئاً وغير مبالٍ ومسترخياً بعفوية في أي موقف.', 'هادئ غير مبالٍ'],
  [600, 'O', 'Starts with "O": Out of date and no longer used because something newer replaced it.', 'Obsolete', 'قديم وعفا عليه الزمن ولم يعد يُستخدم بعد ظهور الأحدث.', 'مهجور / قديم الطراز'],
  [600, 'P', 'Starts with "P": Dealing with problems sensibly and realistically rather than theoretically.', 'Pragmatic', 'يتعامل مع المشكلات بطريقة عملية وواقعية بدلاً من التنظير.', 'عملي / براغماتي'],
  [600, 'Q', 'Starts with "Q": Representing the most perfect or typical example of a quality or class.', 'Quintessential', 'يمثّل النموذج الأمثل والأكثر كمالاً لصفة أو فئة معينة.', 'نموذجي بامتياز'],
  [600, 'R', 'Starts with "R": Able to bounce back and recover quickly from hardship or setbacks.', 'Resilient', 'قادر على النهوض والتعافي سريعاً بعد الشدائد والانتكاسات.', 'مرِن / سريع التعافي'],
  [600, 'S', 'Starts with "S": The happy accident of finding something wonderful when you weren’t looking for it.', 'Serendipity', 'المصادفة السعيدة بالعثور على شيء رائع من دون أن تبحث عنه.', 'صدفة سعيدة'],
  [600, 'T', 'Starts with "T": Holding firmly to a goal and refusing to give up easily.', 'Tenacious', 'متمسك بهدفه بقوة ويرفض الاستسلام بسهولة.', 'مثابر / صلب الإرادة'],
  [600, 'U', 'Starts with "U": Present, appearing, or found everywhere at the same time.', 'Ubiquitous', 'موجود ومنتشر في كل مكان في الوقت نفسه.', 'منتشر في كل مكان'],
  [600, 'V', 'Starts with "V": Open or exposed to possible physical or emotional harm.', 'Vulnerable', 'معرّض أو مكشوف لاحتمال الأذى الجسدي أو العاطفي.', 'معرّض للخطر / ضعيف التحصين'],
  [600, 'W', 'Starts with "W": Playfully quaint, fanciful, or delightfully unpredictable.', 'Whimsical', 'طريف وخيالي وممتع بتقلباته غير المتوقعة.', 'خيالي / طريف'],
  [600, 'X', 'Starts with "X": An intense dislike or fear of people from other countries or cultures.', 'Xenophobia', 'كره أو خوف شديد من الغرباء أو من الناس من بلدان وثقافات أخرى.', 'رهاب الأجانب'],
  [600, 'Y', 'Starts with "Y": A deep, intense feeling of longing or desire for something.', 'Yearning', 'شعور عميق وقوي بالشوق والتوق الشديد إلى شيء ما.', 'شوق عميق / توق'],
  [600, 'Z', 'Starts with "Z": Showing great energy, passion, and enthusiastic devotion to a cause.', 'Zealous', 'يُظهر حماساً كبيراً وطاقة عالية وإخلاصاً شديداً لقضية ما.', 'متحمس بشدة'],
];

export function generateKalimatEnglishQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    EN_LETTER_DEF_QS.map(([pts, letter, _defEn, ans, defAr, ansAr], i) =>
      makeQ(`kenw-l-${i}`, pts, `كلمة إنجليزية تبدأ بحرف (${letter}): ${defAr}`, `${ans} (${ansAr})`, {
        visualBadge: `🔤 ${letter}`,
      })
    )
  );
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
 * 6. BRAIN TEASERS (ENGLISH ONLY — ADULT "Extra Medium Games" STYLE!)
 * Crime Mysteries (Find the Killer), Clever Trick Equations, Sharp Lateral Riddles & Spot-the-Difference!
 * ========================================================================== */
const ENGLISH_BRAIN_TEASERS: Array<[PointValue, string, string]> = [
  // ---- CRIME MYSTERIES — FIND THE KILLER / LIAR! (18 Cases) ----
  [200, 'Crime Mystery: A millionaire was murdered on a Sunday morning. The maid said she was fetching the mail, the chef was making breakfast, and the butler was polishing silver. Who is lying?', 'The maid — there is no mail delivery on Sunday!'],
  [200, 'Crime Mystery: Two friends ordered identical iced teas. One drank quickly and survived; the other sipped slowly and died of poison. How?', 'The poison was frozen inside the ice cubes — they melted in the second glass!'],
  [200, 'Crime Mystery: A man was found dead inside a locked room with nothing except a puddle of water beneath him and a rope hanging from the ceiling. How did it happen?', 'He stood on a large block of ice until it melted!'],
  [200, 'Crime Mystery: A museum guard claimed he saw the thief sprint east in pitch darkness wearing a blue coat with green eyes. Why did the detective arrest the guard?', 'You cannot see exact coat or eye colors in pitch darkness — he was lying!'],
  [200, 'Crime Mystery: A store owner was murdered during a freezing snowstorm. A suspect claimed: "I wiped the frost off the outside of my window from inside my warm bedroom." Why is he lying?', 'Frost forms on the outside — you can’t wipe the outside of a closed window from inside!'],
  [400, 'Crime Mystery: A professor was killed on the very first day of the semester. Suspect A was cleaning halls, Suspect B was grading final exams, Suspect C was buying textbooks. Who lied?', 'Suspect B — there are no final exams to grade on the first day of class!'],
  [400, 'Crime Mystery: A diamond vanished aboard a cruise ship. The captain claimed he stepped out to fix an upside-down flag — the flag of Japan! Why is he the thief?', 'Japan’s flag is a centered red circle on white — it can never be upside down!'],
  [400, 'Crime Mystery: A dead author was found beside a tape recorder. The detective hit Play and heard "I can’t go on" followed by a gunshot, yet knew instantly it was murder. How?', 'The tape had been rewound back to the start — a dead man cannot rewind a tape!'],
  [400, 'Crime Mystery: A victim was shot inside a locked car with all windows rolled up, no gun inside, and zero bullet holes in the glass or doors. How was he shot?', 'It was a convertible with the roof down!'],
  [400, 'Crime Mystery: A robbery happened at midnight. Suspect 1 was watching a solar eclipse, Suspect 2 was walking his dog, Suspect 3 was asleep. Who is clearly lying?', 'Suspect 1 — solar eclipses never happen at midnight!'],
  [400, 'Crime Mystery: A victim wrote "7 - 8 - 9 - 10 - 11" in blood on a calendar before dying. The suspects are Jason, Mark, Eric, and Paul. Who is the killer?', 'JASON! First letters of months 7–11: July, August, September, October, November!'],
  [400, 'Crime Mystery: A stranger knocked on a hotel room door, saw the guest, yelled "Oops, thought it was my room!" and ran off. Why did the detective arrest him?', 'Nobody knocks on their own hotel room door!'],
  [600, 'Crime Mystery: A chemist left a dying note listing elements: Nickel, Carbon, Oxygen, Lanthanum, Sulfur (Ni-C-O-La-S). Who murdered him?', 'NICOLAS (from the periodic table symbols Ni + C + O + La + S)!'],
  [600, 'Crime Mystery: A suspect claimed he hid a stolen micro-chip between pages 45 and 46 of a hardcover book. Why did the detective immediately know he was lying?', 'Pages 45 and 46 are front and back of the exact same sheet of paper!'],
  [600, 'Crime Mystery: A kidnapper gave a hostage two identical pills (one allegedly poisoned) and a glass of water. No matter which pill the hostage picked, the hostage died while the kidnapper survived. How?', 'Both pills were harmless — the poison was in the hostage’s glass of water!'],
  [600, 'Crime Mystery: A man was found dead in the middle of an open desert wearing a closed backpack with zero footprints anywhere near him. How did he die?', 'His parachute failed to open after jumping from a plane!'],
  [600, 'Crime Mystery: A detective phoned a husband: "Your wife has been murdered — come to the crime scene immediately." He arrived in 10 minutes and was arrested on the spot. Why?', 'The detective never told him where the crime scene was!'],
  [600, 'Crime Mystery: A woman shoots her husband, holds him underwater for 5 minutes, and hangs him — yet 10 minutes later they have dinner together happily. How?', 'She is a photographer developing his photograph in a darkroom!'],

  // ---- CLEVER TRICK EQUATIONS & BRAIN-BURNERS (18 Puzzles) ----
  [200, 'Solve the viral order-of-operations trap:  8 ÷ 2 × (2 + 2) = ?', '16 (Parentheses first = 4, then left-to-right: 8 ÷ 2 = 4, then 4 × 4 = 16)'],
  [200, 'Solve carefully (PEMDAS trap):  3 + 3 × 3 − 3 ÷ 3 = ?', '11 (3×3 = 9, 3÷3 = 1 -> 3 + 9 − 1 = 11)'],
  [200, 'Equation Puzzle: 🍎+🍎+🍎 = 30, 🍎+🍌+🍌 = 18, 🍌−🥥 = 2. What is 🥥 + 🍎 × 🍌 = ?', '42 (Apple=10, Banana=4, Coconut=2 -> multiply first: 10×4 = 40, + 2 = 42!)'],
  [200, 'A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost?', '5 cents ($0.05 — the bat costs $1.05, difference is $1.00)'],
  [200, 'Divide 50 by half and add 20. What exact number do you get?', '120 (50 ÷ 0.5 = 100, then + 20 = 120!)'],
  [200, 'A doctor gives you 3 pills and says take one every 30 minutes. How long until all 3 pills are gone?', '60 minutes (1 hour: 0 min, 30 min, 60 min)'],
  [400, 'A clock shows 3:15. What is the exact angle in degrees between the hour hand and the minute hand?', '7.5 degrees (the hour hand moved a quarter of the 30° gap toward 4!)'],
  [400, 'If (A + B = 17) and (A − B = 5), what is the exact value of (A × B)?', '66 (A = 11, B = 6 -> 11 × 6 = 66)'],
  [400, 'A merchant buys a watch for $70, sells it for $80, buys it back for $90, and sells it for $100. Total profit?', '$20 ($10 profit on the first trade + $10 on the second)'],
  [400, 'If 5 machines take 5 minutes to make 5 widgets, how long do 100 machines take to make 100 widgets?', '5 minutes!'],
  [400, 'A stock rises 50% one day and drops 50% the next day. Are you back to 100%, higher, or lower — and at what percentage?', 'Lower — 75% of the original value (e.g., $100 -> $150 -> $75)!'],
  [400, 'How many times does the digit "9" appear when writing every integer from 1 to 100?', '20 times (don’t forget 90–99, and 99 has two 9s!)'],
  [600, 'A patch of lily pads doubles in size every day. If it covers the entire lake on Day 48, on which day did it cover ONE QUARTER of the lake?', 'Day 46 (Day 47 = half, Day 46 = quarter!)'],
  [600, 'You drive to a city at 60 km/h and drive the exact same route back at 120 km/h. What is your average speed for the whole round trip?', '80 km/h (NOT 90! Harmonic mean: 2×60×120 ÷ 180 = 80 km/h)'],
  [600, 'At a party with 10 people, everyone shakes hands with everyone else exactly once. How many handshakes happen in total?', '45 handshakes (10 × 9 ÷ 2 = 45)'],
  [600, 'What is the smallest positive integer that leaves a remainder of 1 when divided by 2, 3, 4, 5, and 6?', '61 (LCM of 2,3,4,5,6 is 60 -> 60 + 1 = 61)'],
  [600, 'How many total squares of ALL sizes (1×1, 2×2, 3×3, 4×4) exist inside a 4×4 grid?', '30 squares (16 + 9 + 4 + 1 = 30)'],
  [600, 'You have 9 identical coins, one is slightly lighter, and a balance scale. What is the minimum number of weighings guaranteed to find it?', '2 weighings (weigh 3 vs 3 to find the light group, then 1 vs 1!)'],

  // ---- ADULT LATERAL THINKING & LOGIC DEDUCTION (16 Puzzles) ----
  [200, 'You enter a dark room with one match, a candle, an oil lamp, and a fireplace. What do you light first?', 'The match!'],
  [200, 'A man looks at a portrait and says: "Brothers and sisters I have none, but that man’s father is my father’s son." Who is in the portrait?', 'His son!'],
  [200, 'You overtake the runner in 2nd place during a marathon. What place are you in right now?', '2nd place!'],
  [200, 'A woman has 6 daughters, and each daughter has 1 brother. How many children does she have in total?', '7 children (6 daughters + 1 shared brother)'],
  [400, 'Three switches outside a closed room control one bulb inside. You may enter the room ONCE. How do you know 100% which switch works?', 'Flip Switch 1 on for 5 min then off, flip Switch 2 on, and enter: Lit = #2, Off & warm = #1, Off & cold = #3!'],
  [400, 'Three boxes are labeled Apples, Oranges, and Mixed — ALL labels are 100% wrong. How many fruits must you pull to label all 3 correctly?', 'Just ONE fruit from the "Mixed" box! Since it’s mislabeled it holds only one kind, revealing all three immediately!'],
  [400, 'Two guards stand by two doors (Life & Death). One always lies, one always tells the truth. What single question guarantees escape?', 'Ask either guard: "Which door would the OTHER guard say leads to life?" — then take the opposite door!'],
  [400, 'Two uneven ropes each burn in exactly 60 minutes, but at inconsistent speeds. How do you measure exactly 45 minutes?', 'Light Rope 1 at both ends (30 min) and Rope 2 at one end; when Rope 1 finishes, light Rope 2’s other end (15 min -> 45 min total)!'],
  [400, 'You have a 5L jug and a 3L jug with unlimited water. How do you measure exactly 4 liters?', 'Fill 5L -> pour into 3L (2L left). Empty 3L -> pour 2L in. Fill 5L -> top off 3L (1L) -> 4L left in 5L jug!'],
  [400, 'A snail climbs a 10-foot wall: +3 ft every day, slips −2 ft every night. On which day does it reach the top?', 'Day 8 (starts Day 8 at 7 ft and climbs 3 ft to hit 10 ft!)'],
  [400, 'If the day after tomorrow is Thursday, what day was the day before yesterday?', 'Sunday! (Today is Tuesday -> two days ago was Sunday)'],
  [600, 'Four people cross a dark bridge with one flashlight (max 2 at a time), taking 1, 2, 5, and 10 min. How do all cross in 17 minutes?', '1&2 cross (2m) -> 1 returns (1m) -> 5&10 cross together (10m) -> 2 returns (2m) -> 1&2 cross (2m) = 17 min!'],
  [600, 'You have 1,000 bottles of juice, 1 is poisoned (fatal in 24h). What is the minimum number of test rats needed to find it in 24h?', '10 rats using binary encoding (2¹⁰ = 1024 — each rat drinks from bottles with a "1" in its bit position)!'],
  [600, 'Monty Hall Paradox: 3 doors (1 car, 2 goats). You pick #1; the host opens #3 showing a goat. Should you switch to #2, and what is your win chance?', 'Always switch — switching doubles your win probability to 2/3 (66.7%)!'],
  [600, 'A woman lives on the 20th floor. She rides the elevator down every morning, but coming up stops at Floor 10 and walks — EXCEPT on rainy days when she rides straight to 20. Why?', 'She is too short to reach button 20 — on rainy days she uses her umbrella to press it!'],
  [600, 'Two twins were born on the exact same day, month, and year to the same parents, yet they are NOT twins. How?', 'They are two of a set of triplets (or quadruplets)!'],
];

const ENGLISH_DIFF_PUZZLES: Array<[PointValue, string, string, string, Array<{ x: number; y: number; r?: number }>]> = [
  [200, 'diff_lab', 'Spot the 1 difference between Picture 1 and Picture 2 in the Science Lab!', 'The apple on the main lab table changed color (Red in 1 -> Green in 2)', [{ x: 68.4, y: 67, r: 8 }]],
  [200, 'diff_cafe', 'Spot the 1 difference between Picture 1 and Picture 2 in the Café!', 'The coffee cup on the front table changed color (Blue in 1 -> Red in 2)', [{ x: 78.6, y: 77.5, r: 8 }]],
  [400, 'diff_kitchen', 'Spot the 2 differences between Picture 1 and Picture 2 in the Kitchen!', '1) Bottom-right scissors (Red -> Green)  •  2) Ceramic frog on middle shelf (Green -> Blue)', [{ x: 91.8, y: 91, r: 8 }, { x: 73.5, y: 27, r: 7.5 }]],
  [400, 'diff_bedroom', 'Spot the 2 differences between Picture 1 and Picture 2 in the Bedroom!', '1) Bottom sneaker (Red -> Blue)  •  2) Frog on the rug (Green -> Purple)', [{ x: 88.1, y: 90.5, r: 8.5 }, { x: 82, y: 80.5, r: 8 }]],
  [400, 'diff_hospital', 'Spot the 2 differences between Picture 1 and Picture 2 in the Hospital Room!', '1) Toy car on the floor (Yellow -> Red)  •  2) Water bottle beside bed (Blue -> Red)', [{ x: 92.4, y: 89.5, r: 8.5 }, { x: 69.7, y: 89.5, r: 8 }]],
  [400, 'diff_classroom', 'Spot the 2 differences between Picture 1 and Picture 2 in the Classroom!', '1) Apple on student desk (Red -> Green)  •  2) Back beanbag chair (Orange -> Blue)', [{ x: 69.5, y: 66.5, r: 7.5 }, { x: 84.6, y: 53, r: 8.5 }]],
  [600, 'diff_park', 'Eagle-Eye Challenge! Spot the 2 differences in the Park!', '1) Kite in the upper-left tree (Red -> Blue)  •  2) Umbrella on bottom-right grass (Blue -> Red)', [{ x: 57.4, y: 16, r: 8.5 }, { x: 93.5, y: 91, r: 8.5 }]],
  [600, 'diff_beach', 'Eagle-Eye Challenge! Spot the 2 differences on the Beach!', '1) Crab on the sand (Red -> Blue)  •  2) Frisbee near the towel (Blue -> Red)', [{ x: 54.8, y: 66, r: 8.5 }, { x: 86.2, y: 89, r: 8.5 }]],
  [600, 'diff_camping', 'Eagle-Eye Challenge! Spot the 2 differences at the Campsite!', '1) Flashlight on the log (Yellow -> Blue)  •  2) Camping mug on the picnic table (Red -> Green)', [{ x: 67.2, y: 86.5, r: 8 }, { x: 86, y: 68.5, r: 7.5 }]],
  [600, 'diff_garden', 'Eagle-Eye Challenge! Spot the 2 differences in the Backyard Garden!', '1) Wheelbarrow (Red -> Blue)  •  2) Rain boots by the tree stump (Yellow -> Red)', [{ x: 62.7, y: 60, r: 9.5 }, { x: 67.3, y: 83.5, r: 8.5 }]],
];

export function generateEnglishBrainTeasersQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions([
    ...ENGLISH_BRAIN_TEASERS.map(([pts, q, a], i) => makeQ(`bten-${i}`, pts, q, a, { isEnglish: true })),
    ...ENGLISH_DIFF_PUZZLES.map(([pts, slug, q, a, targets], i) =>
      makeQ(`bten-diff-${i}`, pts, q, a, {
        isEnglish: true,
        visualChallenge: { mode: 'diff', artId: `diff/${slug}`, targets },
      })
    ),
  ]);
}
