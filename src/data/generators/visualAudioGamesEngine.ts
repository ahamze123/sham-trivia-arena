import type { PointValue, QuestionItem } from '../../types/game';
import { dedupeQuestions, makeQ } from './types';

/* ============================================================================
 * 1. زوم (Zoom — OBJECTS ONLY, ZERO HINTS!)
 * Strictly concrete objects (clues/ & real/) — ZERO animals, landmarks, flags, or landscapes!
 * Every single question prompt is strictly "ما هذا الشيء؟" with ZERO hints!
 * ========================================================================== */
// [artId, answerAr, answerEn, easyOrigin, hardOrigin]
export const ZOOM_OBJECT_SCENES: Array<[string, string, string, string, string]> = [
  // ---- Easy 200 (19 crisp iconic objects — 5.5x on-object macro!) ----
  ['watermelon', 'شريحة بطيخ', 'Watermelon slice', '56% 44%', '56% 44%'],
  ['pizza', 'قطعة بيتزا', 'Slice of pizza', '42% 34%', '42% 34%'],
  ['soccer_ball', 'كرة قدم', 'Soccer ball', '66% 42%', '66% 42%'],
  ['basketball', 'كرة سلة', 'Basketball', '36% 44%', '36% 44%'],
  ['apple_fruit', 'تفاحة حمراء', 'Red apple', '64% 36%', '64% 36%'],
  ['pineapple', 'أناناس', 'Pineapple', '56% 66%', '56% 66%'],
  ['donut', 'دونات', 'Donut', '78% 76%', '78% 76%'],
  ['traffic_light', 'إشارة مرور', 'Traffic light', '46% 44%', '46% 44%'],
  ['rubiks_cube', 'مكعب روبيك', 'Rubik’s Cube', '44% 36%', '44% 36%'],
  ['controller', 'يد تحكم ألعاب فيديو', 'Game controller', '58% 36%', '58% 36%'],
  ['piano_keys', 'مفاتيح بيانو', 'Piano keys', '84% 72%', '84% 72%'],
  ['trophy', 'كأس ذهبي', 'Golden trophy', '56% 34%', '56% 34%'],
  ['fanous', 'فانوس رمضان', 'Ramadan lantern (Fanous)', '26% 74%', '26% 74%'],
  ['dallah', 'دلّة قهوة عربية', 'Arabic coffee pot (Dallah)', '28% 60%', '28% 60%'],
  ['grocery_cart', 'عربة تسوق', 'Shopping cart', '52% 54%', '52% 54%'],
  ['real/bicycle', 'دراجة هوائية', 'Bicycle', '54% 62%', '54% 62%'],
  ['real/balloon', 'بالون', 'Balloon', '38% 42%', '38% 42%'],
  ['real/backpack', 'حقيبة ظهر', 'Backpack', '46% 52%', '46% 52%'],
  ['real/chocolate', 'ألواح شوكولاتة', 'Chocolate bars', '54% 48%', '54% 48%'],

  // ---- Medium 400 (19 concrete everyday objects — 7.2x on-object macro!) ----
  ['captain_shield', 'درع كابتن أمريكا', 'Captain America’s shield', '30% 42%', '30% 42%'],
  ['spiderman_mask', 'قناع سبايدرمان', 'Spider-Man mask', '62% 38%', '62% 38%'],
  ['ironman_mask', 'خوذة آيرون مان', 'Iron Man helmet', '34% 40%', '34% 40%'],
  ['pokeball', 'كرة بوكيبول', 'Poké Ball', '68% 40%', '68% 40%'],
  ['the_one_ring', 'خاتم ذهبي', 'Golden ring', '46% 62%', '46% 62%'],
  ['thor_hammer', 'مطرقة', 'Hammer', '45% 34%', '45% 34%'],
  ['chess_puzzle', 'قطعة شطرنج (حصان)', 'Chess knight piece', '38% 72%', '38% 72%'],
  ['quran_book', 'كتاب / مصحف على حامل خشبي', 'Book on a wooden stand', '54% 58%', '54% 58%'],
  ['kunafa', 'صحن كنافة', 'Plate of Kunafa', '56% 60%', '56% 60%'],
  ['real/popcorn', 'فشار', 'Popcorn', '36% 42%', '36% 42%'],
  ['real/bread', 'خبز', 'Bread', '46% 40%', '46% 40%'],
  ['real/shawarma', 'ساندويتش شاورما', 'Shawarma', '48% 44%', '48% 44%'],
  ['real/orange_juice', 'كوب عصير برتقال', 'Glass of orange juice', '56% 66%', '56% 66%'],
  ['real/candy', 'حلوى ملونة', 'Colorful candy', '46% 60%', '46% 60%'],
  ['real/onion', 'بصلة', 'Onion', '40% 70%', '40% 70%'],
  ['real/microphone', 'ميكروفون', 'Microphone', '52% 30%', '52% 30%'],
  ['real/volleyball', 'كرة طائرة', 'Volleyball', '26% 52%', '26% 52%'],
  ['real/toy_bricks', 'مكعبات ليغو', 'Toy building bricks', '54% 60%', '54% 60%'],
  ['real/suitcase', 'حقيبة سفر', 'Suitcase', '48% 42%', '48% 42%'],

  // ---- Hard 600 (18 trickier close-up objects — 9.0x on-object macro!) ----
  ['real/hourglass', 'ساعة رملية', 'Hourglass', '50% 50%', '50% 50%'],
  ['real/pocket_watch', 'ساعة جيب', 'Pocket watch', '42% 66%', '42% 66%'],
  ['real/typewriter', 'آلة كاتبة قديمة', 'Vintage typewriter', '64% 40%', '64% 40%'],
  ['real/cards', 'أوراق لعب (شدّة)', 'Playing cards', '56% 72%', '56% 72%'],
  ['real/broom', 'مكنسة يدوية', 'Broom', '54% 44%', '54% 44%'],
  ['real/carpet', 'سجادة مزخرفة', 'Patterned carpet', '42% 34%', '42% 34%'],
  ['real/cauldron', 'قدر معدني قديم', 'Metal cauldron', '30% 44%', '30% 44%'],
  ['real/chainsaw', 'منشار كهربائي', 'Chainsaw', '46% 52%', '46% 52%'],
  ['real/crystal_ball', 'كرة بلورية', 'Crystal ball', '52% 44%', '52% 44%'],
  ['real/gold_coins', 'عملات ذهبية', 'Gold coins', '46% 60%', '46% 60%'],
  ['real/katana', 'سيف كاتانا ياباني', 'Katana sword', '46% 38%', '46% 38%'],
  ['real/lamp', 'مصباح مكتب', 'Desk lamp', '34% 56%', '34% 56%'],
  ['real/masks', 'أقنعة مسرحية', 'Theater masks', '52% 48%', '52% 48%'],
  ['real/mirror', 'مرآة مزخرفة', 'Ornate mirror', '42% 28%', '42% 28%'],
  ['real/old_map', 'خريطة قديمة', 'Antique map', '62% 40%', '62% 40%'],
  ['real/retro_pad', 'يد تحكم ألعاب كلاسيكية', 'Retro game controller', '64% 44%', '64% 44%'],
  ['real/robot', 'روبوت', 'Robot', '50% 20%', '50% 20%'],
  ['real/spinning_tops', 'بلابل دوّارة', 'Spinning tops', '30% 72%', '30% 72%'],
];

export function generateZoomQuestions(_base: QuestionItem[]): QuestionItem[] {
  const out: QuestionItem[] = [];
  ZOOM_OBJECT_SCENES.forEach(([artId, labelAr, _labelEn, easyOrigin, hardOrigin], i) => {
    const tier: PointValue = i < 19 ? 200 : i < 38 ? 400 : 600;
    const scale = tier === 200 ? 5.5 : tier === 400 ? 7.2 : 9.0;
    out.push(
      makeQ(`zm-obj-${i}`, tier, 'ما هذا الشيء؟', labelAr, {
        visualChallenge: {
          mode: 'zoom',
          artId,
          zoomScale: scale,
          zoomOrigin: tier === 600 ? hardOrigin : easyOrigin,
        },
      })
    );
  });
  return dedupeQuestions(out);
}

/* ============================================================================
 * 2. لوّن الصورة (Colorize the Picture — Grayscale -> Full Color on Reveal!)
 * STRICTLY: Flags (non-Gulf!), Brand Logos, Everyday Products, and Cartoon Characters ONLY!
 * ZERO animals, ZERO nature, ZERO monuments! (66 verified items: 22 Easy / 22 Med / 22 Hard)
 * ========================================================================== */
// [points, artId, imageUrl (optional), questionAr, answerAr, questionEn, answerEn]
export const COLORIZE_ITEMS: Array<[PointValue, string, string | undefined, string, string, string, string]> = [
  // ---- EASY (200) — 22 Famous Flags, Logos, Products & Cartoon Characters ----
  [200, 'lebanon_flag', undefined, 'لوّن علم لبنان! ما لون الشريطين العلوي والسفلي، وما لون شجرة الأرز؟', 'الشريطان بالأحمر، الوسط أبيض، وشجرة الأرز خضراء', 'Color the flag of Lebanon! What color are the top/bottom stripes and the cedar tree?', 'Red top & bottom stripes, white middle, green cedar tree'],
  [200, 'palestine_flag', undefined, 'لوّن علم فلسطين! ما لون المثلث وما ترتيب الأشرطة الثلاثة من الأعلى للأسفل؟', 'المثلث أحمر، ومن الأعلى للأسفل: أسود، أبيض، أخضر', 'Color the flag of Palestine! What color is the triangle and the three stripes top-to-bottom?', 'Red triangle; stripes top-to-bottom: black, white, green'],
  [200, 'jordan_flag', undefined, 'لوّن علم الأردن! ما لون المثلث والنجمة السباعية داخله؟', 'المثلث أحمر والنجمة السباعية بيضاء (والأشرطة: أسود، أبيض، أخضر)', 'Color the flag of Jordan! What color are the triangle and the 7-pointed star?', 'Red triangle with white 7-pointed star (stripes: black, white, green)'],
  [200, 'syria_flag', undefined, 'لوّن العلم السوري! ما لون الشريط العلوي وما لون النجوم الثلاث في الوسط؟', 'الشريط العلوي أخضر والنجوم الثلاث باللون الأحمر (والسفلي أسود)', 'Color the Syrian flag! What color are the top stripe and the three stars?', 'Green top stripe, white middle with 3 red stars, black bottom'],
  [200, 'japan_flag', undefined, 'لوّن علم اليابان! ما لون الدائرة في الوسط وما لون الخلفية؟', 'دائرة حمراء على خلفية بيضاء', 'Color the flag of Japan! What color are the center circle and background?', 'Red circle on a white background'],
  [200, 'flag_de', undefined, 'لوّن علم ألمانيا! ما ألوان أشرطته الثلاثة من الأعلى إلى الأسفل؟', 'أسود، ثم أحمر، ثم أصفر ذهبي', 'Color the flag of Germany! What are its three stripes top-to-bottom?', 'Black, red, and gold (yellow)'],
  [200, 'flag_it', undefined, 'لوّن علم إيطاليا! ما ألوانه الثلاثة من اليسار إلى اليمين؟', 'أخضر، أبيض، أحمر', 'Color the flag of Italy! What are its three stripes left-to-right?', 'Green, white, and red'],
  [200, 'flag_fr', undefined, 'لوّن علم فرنسا! ما ألوانه الثلاثة من اليسار إلى اليمين؟', 'أزرق، أبيض، أحمر', 'Color the flag of France! What are its three stripes left-to-right?', 'Blue, white, and red'],
  [200, 'flag_tr', undefined, 'لوّن علم تركيا! ما لون الخلفية وما لون الهلال والنجمة؟', 'الخلفية حمراء والهلال والنجمة باللون الأبيض', 'Color the flag of Turkey! What color are the background and the crescent & star?', 'Red background with white crescent and star'],
  [200, 'flag_eg', undefined, 'لوّن علم مصر! ما ألوان الأشرطة الثلاثة من الأعلى إلى الأسفل؟', 'أحمر، أبيض، أسود (وفي الوسط نسر ذهبي)', 'Color the flag of Egypt! What are the three stripes top-to-bottom?', 'Red, white, and black (with a golden eagle)'],
  [200, 'flag_ma', undefined, 'لوّن علم المغرب! ما لون الخلفية وما لون النجمة الخماسية؟', 'الخلفية حمراء والنجمة خضراء', 'Color the flag of Morocco! What color are the background and the star?', 'Red background with a green star'],
  [200, 'flag_es', undefined, 'لوّن علم إسبانيا! ما هما لوناه الأساسيان؟', 'أحمر (فوق وتحت) وأصفر في الوسط', 'Color the flag of Spain! What are its two main colors?', 'Red (top & bottom) and yellow in the middle'],
  [200, 'youtube_logo', undefined, 'لوّن شعار يوتيوب! ما لون المستطيل وما لون مثلث التشغيل؟', 'المستطيل أحمر ومثلث التشغيل أبيض', 'Color the YouTube logo! What color are the rectangle and play triangle?', 'Red rectangle with a white play triangle'],
  [200, 'ikea_logo', undefined, 'لوّن شعار إيكيا (IKEA)! ما هما لوناه الأساسيان؟', 'خلفية زرقاء وشكل بيضاوي أصفر بحروف زرقاء', 'Color the IKEA logo! What are its two iconic colors?', 'Blue background with a yellow oval and blue letters'],
  [200, 'pokeball', undefined, 'لوّن كرة البوكيبول! ما لون النصف العلوي وما لون النصف السفلي؟', 'النصف العلوي أحمر والسفلي أبيض مع شريط أسود في الوسط', 'Color the Poké Ball! What color are the top half and bottom half?', 'Red top half, white bottom half, black band in the middle'],
  [200, 'spongebob', undefined, 'لوّن سبونج بوب! ما لون جسمه وربطة عنقه وسرواله؟', 'جسمه أصفر، ربطة عنقه حمراء، وسرواله بني', 'Color SpongeBob! What color are his body, tie, and pants?', 'Yellow body, red tie, and brown pants'],
  [200, 'pikachu', undefined, 'لوّن بيكاتشو! ما لون جسمه وخدّيه وأطراف أذنيه؟', 'جسمه أصفر، خدّاه أحمران، وأطراف أذنيه سوداء', 'Color Pikachu! What color are its body, cheeks, and ear tips?', 'Yellow body, red cheeks, and black ear tips'],
  [200, 'minion', undefined, 'لوّن شخصية المينيون! ما لون جسمه وما لون ملابسه؟', 'جسمه أصفر وملابسه زرقاء (جينز)', 'Color the Minion! What color are its body and overalls?', 'Yellow body and blue denim overalls'],
  [200, 'creeper', undefined, 'لوّن شخصية الكريبر في ماينكرافت! ما لون وجهه وعينيه؟', 'وجهه أخضر وعيناه وفمه باللون الأسود', 'Color the Minecraft Creeper! What color are its face and eyes?', 'Green face with black eyes and mouth'],
  [200, 'spiderman_mask', undefined, 'لوّن قناع سبايدرمان! ما لون القناع وما لون عينيه؟', 'القناع أحمر بشبكة سوداء وعيناه بيضاوان بإطار أسود', 'Color Spider-Man’s mask! What color are the mask and eyes?', 'Red mask with black webbing and white eyes'],
  [200, 'ironman_mask', undefined, 'لوّن خوذة آيرون مان! ما هما اللونان الرئيسيان للخوذة؟', 'أحمر وذهبي (أصفر) وعيناه زرقاوان مضيئتان', 'Color Iron Man’s helmet! What are its two main colors?', 'Red and gold, with glowing blue eyes'],
  [200, 'ferrari_car', undefined, 'لوّن هذه السيارة الرياضية من فيراري! ما لونها الكلاسيكي الأشهر؟', 'أحمر لامع (أحمر فيراري)', 'Color this Ferrari sports car! What is its most iconic classic color?', 'Bright Ferrari red'],

  // ---- MEDIUM (400) — 22 Flags, Brand Logos, Products & Cartoon Characters ----
  [400, 'brazil_flag', undefined, 'لوّن علم البرازيل! ما ألوان الخلفية والمعيّن والدائرة؟', 'خلفية خضراء، معيّن أصفر، دائرة زرقاء، وشريط أبيض', 'Color the flag of Brazil! What color are the background, diamond, and circle?', 'Green background, yellow diamond, blue circle, white band'],
  [400, 'flag_ie', undefined, 'لوّن علم أيرلندا! ما ألوانه الثلاثة من اليسار إلى اليمين؟', 'أخضر، أبيض، برتقالي', 'Color the flag of Ireland! What are its three stripes left-to-right?', 'Green, white, and orange'],
  [400, 'flag_be', undefined, 'لوّن علم بلجيكا! ما ألوانه الثلاثة من اليسار إلى اليمين؟', 'أسود، أصفر، أحمر', 'Color the flag of Belgium! What are its three stripes left-to-right?', 'Black, yellow, and red'],
  [400, 'flag_se', undefined, 'لوّن علم السويد! ما لون الخلفية وما لون الصليب؟', 'الخلفية زرقاء والصليب أصفر', 'Color the flag of Sweden! What color are the background and cross?', 'Blue background with a yellow cross'],
  [400, 'flag_ar', undefined, 'لوّن علم الأرجنتين! ما لون الشريطين وما لون الشمس في الوسط؟', 'الشريطان أزرق سماوي فاتح والوسط أبيض بشمس ذهبية', 'Color the flag of Argentina! What color are the stripes and the center sun?', 'Light sky-blue stripes, white center, and golden sun'],
  [400, 'flag_in', undefined, 'لوّن علم الهند! ما ألوان الأشرطة الثلاثة من الأعلى للأسفل؟', 'برتقالي (زعفراني)، أبيض، أخضر (مع عجلة زرقاء في الوسط)', 'Color the flag of India! What are its three stripes top-to-bottom?', 'Saffron orange, white, and green (with navy wheel)'],
  [400, 'flag_ua', undefined, 'لوّن علم أوكرانيا! ما اللون العلوي وما اللون السفلي؟', 'أزرق في الأعلى وأصفر في الأسفل', 'Color the flag of Ukraine! Which color is on top and which is on the bottom?', 'Blue on top, yellow on the bottom'],
  [400, 'google_g', undefined, 'لوّن شعار حرف G من جوجل! ما هي الألوان الأربعة في الشعار؟', 'الأحمر، الأصفر، الأخضر، والأزرق', 'Color the Google “G” logo! What four colors make up the logo?', 'Red, yellow, green, and blue'],
  [400, 'mastercard', undefined, 'لوّن شعار ماستركارد! ما لون الدائرة اليسرى واليمنى؟', 'اليسرى حمراء واليمنى صفراء وتتداخلان بالبرتقالي', 'Color the Mastercard logo! What color are the left and right circles?', 'Red on the left, yellow on the right (overlapping in orange)'],
  [400, 'bmw_logo', undefined, 'لوّن شعار BMW! ما لون الإطار وما هما لونا الدائرة الداخلية؟', 'الإطار أسود والداخل مقسّم إلى الأزرق السماوي والأبيض', 'Color the BMW logo! What color are the outer ring and inner quarters?', 'Black outer ring, sky-blue and white inner quarters'],
  [400, 'olympic_rings', undefined, 'لوّن الحلقات الأولمبية! ما هي ألوان الصف العلوي الثلاثة من اليسار لليمين؟', 'الأزرق، الأسود، والأحمر (والسفلي: الأصفر والأخضر)', 'Color the Olympic rings! What are the three top-row colors left-to-right?', 'Blue, black, and red (bottom row: yellow and green)'],
  [400, 'rubiks_cube', undefined, 'لوّن مكعب روبيك! ما هي الألوان الستة الكلاسيكية في المكعب؟', 'الأحمر، الأزرق، الأصفر، الأخضر، البرتقالي، والأبيض', 'Color the Rubik’s Cube! What are its six classic face colors?', 'Red, blue, yellow, green, orange, and white'],
  [400, 'captain_shield', undefined, 'لوّن درع كابتن أمريكا! ما ألوان حلقاته والدائرة الوسطى؟', 'حلقات أحمر وأبيض وأحمر، ووسط أزرق بنجمة بيضاء', 'Color Captain America’s shield! What are the colors of its rings and center?', 'Red, white, and red rings with a blue center and white star'],
  [400, 'fandoms/superkitties_ginny', undefined, 'لوّن القطة "جيني" قائدة SuperKitties! ما لون زيّها الخارق؟', 'الوردي (الفوشي) مع شعرها البرتقالي', 'Color Ginny from SuperKitties! What color is her superhero suit?', 'Bright pink suit with orange fur'],
  [400, 'fandoms/superkitties_sparks', undefined, 'لوّن القط "سباركس" من SuperKitties! ما لون زيّه الخارق؟', 'الأصفر اللامع (مع تفاصيل زرقاء)', 'Color Sparks from SuperKitties! What color is his superhero suit?', 'Bright yellow suit'],
  [400, 'fandoms/ninjago_kai_fire', undefined, 'لوّن "كاي" نينجا النار من Ninjago! ما لون بدلته الرئيسية؟', 'الأحمر (لون عنصر النار)', 'Color Kai from Ninjago! What is the main color of his ninja suit?', 'Red (Element of Fire)'],
  [400, 'fandoms/ninjago_jay_lightning', undefined, 'لوّن "جاي" نينجا البرق من Ninjago! ما لون بدلته الرئيسية؟', 'الأزرق (لون عنصر البرق)', 'Color Jay from Ninjago! What is the main color of his ninja suit?', 'Blue (Element of Lightning)'],
  [400, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/500px-Starbucks_Corporation_Logo_2011.svg.png', 'لوّن شعار ستاربكس (Starbucks)! ما هما اللونان الرئيسيان في الشعار؟', 'الأخضر الداكن والأبيض', 'Color the Starbucks logo! What are its two iconic colors?', 'Dark green and white'],
  [400, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/500px-McDonald%27s_Golden_Arches.svg.png', 'لوّن شعار ماكدونالدز (McDonald’s)! ما لون حرف M وما لون خلفيته الشهيرة؟', 'حرف M أصفر ذهبي على خلفية حمراء', 'Color the McDonald’s logo! What color are the arches and classic background?', 'Golden yellow arches on a red background'],
  [400, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/LEGO_logo.svg/500px-LEGO_logo.svg.png', 'لوّن شعار شركة ليغو (LEGO)! ما لون المربع وما لون الحروف وإطارها؟', 'مربع أحمر وحروف بيضاء بإطار أصفر وأسود', 'Color the LEGO logo! What color are the square box and lettering?', 'Red square with white letters outlined in black and yellow'],
  [400, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pepsi_2023.svg/500px-Pepsi_2023.svg.png', 'لوّن شعار بيبسي (Pepsi)! ما هي الألوان الثلاثة الأساسية في الكرة؟', 'أحمر في الأعلى، أبيض في الوسط، وأزرق في الأسفل', 'Color the Pepsi logo! What are the three main colors of the globe?', 'Red on top, white in the middle, blue on the bottom'],
  [400, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/b/bd/Doraemon_character.png/330px-Doraemon_character.png', 'لوّن شخصية الكرتون "دورايمون" (Doraemon)! ما لون جسمه وما لون أنفه وطوقه؟', 'جسمه أزرق وأبيض، وأنفه وطوقه أحمران مع جرس أصفر', 'Color Doraemon! What color are his body, nose, and collar?', 'Blue and white body, red nose and collar with a yellow bell'],

  // ---- HARD (600) — 22 Tricky Flags, Logos, Products & Cartoon Characters ----
  [600, 'flag_za', undefined, 'لوّن علم جنوب أفريقيا! اذكر ألوانه الستة كاملةً.', 'أحمر، أزرق، أخضر، أسود، أصفر، وأبيض', 'Color the flag of South Africa! Name all six of its colors.', 'Red, blue, green, black, yellow, and white'],
  [600, 'flag_jm', undefined, 'لوّن علم جامايكا! ما ألوانه الثلاثة؟', 'أخضر، أسود، وأصفر (ذهبي)', 'Color the flag of Jamaica! What are its three colors?', 'Green, black, and gold (yellow)'],
  [600, 'flag_co', undefined, 'لوّن علم كولومبيا! ما ألوانه الثلاثة من الأعلى للأسفل؟', 'أصفر (عريض في الأعلى)، ثم أزرق، ثم أحمر', 'Color the flag of Colombia! What are its three stripes top-to-bottom?', 'Yellow (wide top), blue, and red'],
  [600, 'flag_am', undefined, 'لوّن علم أرمينيا! ما ألوانه الثلاثة من الأعلى للأسفل؟', 'أحمر، أزرق، برتقالي', 'Color the flag of Armenia! What are its three stripes top-to-bottom?', 'Red, blue, and orange'],
  [600, 'flag_ee', undefined, 'لوّن علم إستونيا! ما ألوانه الثلاثة من الأعلى للأسفل؟', 'أزرق، أسود، أبيض', 'Color the flag of Estonia! What are its three stripes top-to-bottom?', 'Blue, black, and white'],
  [600, 'google_g', undefined, 'دقّق في شعار حرف G من جوجل! أي لون يقع في الأعلى وأي لون يشكّل الخط الأفقي الأيمن؟', 'الأحمر في الأعلى، والأزرق في اليمين والخط الأفقي (الأصفر يسار والأخضر أسفل)', 'Look closely at the Google “G”! Which color is on top, and which forms the right horizontal bar?', 'Red on top, blue on the right/bar (yellow left, green bottom)'],
  [600, 'bmw_logo', undefined, 'دقّق في شعار BMW! في أي ربعين يقع اللون الأزرق داخل الدائرة المركزية؟', 'الربع العلوي الأيسر والربع السفلي الأيمن', 'Look closely at the BMW logo! In which two quarters does the blue appear?', 'Top-left and bottom-right quarters'],
  [600, 'olympic_rings', undefined, 'في شعار الحلقات الأولمبية: ما لونا الحلقتين في الصف السفلي من اليسار لليمين؟', 'الأصفر (يسار) والأخضر (يمين)', 'In the Olympic rings, what are the two bottom-row colors left-to-right?', 'Yellow (left) and green (right)'],
  [600, 'lebanon_flag', undefined, 'في علم لبنان: كم نسبة عرض الشريط الأبيض مقارنة بكل شريط أحمر وما لون الأرزة؟', 'الشريط الأبيض ضعف كل شريط أحمر (1 : 2 : 1) والأرزة خضراء', 'In Lebanon’s flag, how wide is the white stripe vs each red stripe, and what color is the cedar?', 'White is twice as wide as each red stripe (1:2:1) with a green cedar'],
  [600, 'spongebob', undefined, 'دقّق في سبونج بوب! ما لون عينيه (القزحية) وما لون قميصه فوق السروال البني؟', 'عيناه زرقاوان سماويتان وقميصه أبيض', 'Look closely at SpongeBob! What color are his eyes and his shirt?', 'Light blue eyes and a white shirt'],
  [600, 'ironman_mask', undefined, 'في خوذة آيرون مان: هل الوجه الأمامي أحمر أم ذهبي؟ وما لون الخوذة من الجوانب؟', 'الوجه الأمامي ذهبي، بينما الخوذة والجوانب حمراء', 'On Iron Man’s helmet, is the faceplate red or gold, and what color are the sides?', 'Gold faceplate with red helmet sides'],
  [600, 'fandoms/superkitties_buddy', undefined, 'لوّن القط "بادي" من SuperKitties! ما لون زيّه الخارق؟', 'البرتقالي اللامع', 'Color Buddy from SuperKitties! What color is his superhero suit?', 'Bright orange suit'],
  [600, 'fandoms/superkitties_bitsy', undefined, 'لوّن القطة "بيتسي" من SuperKitties! ما لون زيّها الخارق؟', 'الفيروزي / الأزرق السماوي (مع فرو أبيض)', 'Color Bitsy from SuperKitties! What color is her superhero suit?', 'Teal / sky-blue suit (with white fur)'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Burger_King_2020.svg/500px-Burger_King_2020.svg.png', 'لوّن شعار برغر كينغ (Burger King)! ما لون خبز البرغر وما لون النص في الوسط؟', 'الخبز برتقالي ذهبي والنص أحمر (في النسخة الكلاسيكية الحديثة)', 'Color the Burger King logo! What color are the buns and the middle text?', 'Golden-orange buns with red lettering in the middle'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Pizza_Hut_%282019%29.svg/500px-Pizza_Hut_%282019%29.svg.png', 'لوّن شعار بيتزا هت (Pizza Hut)! ما لون القبعة (السقف) فوق الاسم؟', 'أحمر (والاسم أسود)', 'Color the Pizza Hut logo! What color is the iconic roof above the name?', 'Red roof (with black lettering)'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Nintendo_Switch_logo.svg/500px-Nintendo_Switch_logo.svg.png', 'لوّن شعار نينتندو سويتش (Nintendo Switch)! ما لون الخلفية وما لون اليدين في الشعار الرسمي؟', 'خلفية حمراء واليدان باللون الأبيض (وجهاز Joy-Con الشهير أحمر وأزرق نيون)', 'Color the Nintendo Switch logo! What color are the official logo background and icon?', 'Red background with white Joy-Con icon'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Baskin-Robbins_logo_2022.svg/500px-Baskin-Robbins_logo_2022.svg.png', 'لوّن شعار باسكن روبنز (Baskin-Robbins)! ما هما اللونان اللذان يظهران الرقم 31 المخفي؟', 'الوردي (للرقم 31) والبني (أو الأزرق في الشعار القديم)', 'Color the Baskin-Robbins logo! Which two colors highlight the hidden “31”?', 'Pink (forming the 31) and brown (previously blue)'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f5/RedBullEnergyDrink.svg/500px-RedBullEnergyDrink.svg.png', 'لوّن شعار ريد بُل (Red Bull)! ما لون الثورين وما لون الشمس خلفهما؟', 'الثوران باللون الأحمر والشمس خلفهما صفراء ذهبية', 'Color the Red Bull logo! What color are the two bulls and the sun behind them?', 'Two red bulls in front of a golden yellow sun'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4d/Shrek_%28character%29.png/330px-Shrek_%28character%29.png', 'لوّن شخصية "شريك" (Shrek)! ما لون بشرته وقميصه وسترته؟', 'بشرته خضراء، قميصه أبيض/بيج، وسترته بنية', 'Color Shrek! What color are his skin, shirt, and vest?', 'Green skin, off-white shirt, and brown vest'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/2/28/Patrick_Star_character.png/330px-Patrick_Star_character.png', 'لوّن "بسيط نجم" (Patrick Star) من سبونج بوب! ما لون جسمه وما ألوان سرواله؟', 'جسمه وردي وسرواله أخضر عليه أزهار بنفسجية', 'Color Patrick Star! What color are his body and his shorts?', 'Pink body and green shorts with purple flowers'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/1/10/Winniethepooh.png/330px-Winniethepooh.png', 'لوّن الدب "ويني ذا بوه" (Winnie the Pooh)! ما لون فروه وما لون قميصه القصير؟', 'فروه أصفر ذهبي وقميصه أحمر', 'Color Winnie the Pooh! What color are his fur and his short shirt?', 'Golden-yellow fur and a red shirt'],
  [600, 'clues/grocery_cart', 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f4/Sonic_modern_and_classic_designs.png/330px-Sonic_modern_and_classic_designs.png', 'لوّن القنفذ "سونيك" (Sonic)! ما لون جسمه وما لون حذائه الرياضي؟', 'جسمه أزرق وحذائه أحمر بشريط أبيض', 'Color Sonic the Hedgehog! What color are his body and sneakers?', 'Blue body and red sneakers with a white stripe'],
];

export function generateLawenSuraQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    COLORIZE_ITEMS.map(([pts, artId, imageUrl, q, a], i) =>
      makeQ(`lwn-c-${i}`, pts, q, a, {
        visualChallenge: { mode: 'colorize', artId, ...(imageUrl ? { imageUrl } : {}) },
      })
    )
  );
}

/* ============================================================================
 * 3. وضّح شوي (Unblur Challenge — EVERY question starts at 600 points!)
 * Stronger blur curve [28px -> 17px -> 7px] so Medium (400 pts) is genuinely challenging!
 * ZERO giveaway category hints in the question text!
 * ========================================================================== */
const WADDEH_SCENES: Array<[string, string, string]> = [
  ['watermelon', 'شريحة بطيخ', 'Watermelon slice'],
  ['pizza', 'قطعة بيتزا', 'Slice of pizza'],
  ['zebra', 'حمار وحشي', 'Zebra'],
  ['giraffe', 'زرافة', 'Giraffe'],
  ['soccer_ball', 'كرة قدم', 'Soccer ball'],
  ['basketball', 'كرة سلة', 'Basketball'],
  ['captain_shield', 'درع كابتن أمريكا', 'Captain America’s shield'],
  ['spiderman_mask', 'قناع سبايدرمان', 'Spider-Man mask'],
  ['ironman_mask', 'خوذة آيرون مان', 'Iron Man helmet'],
  ['eiffel_tower', 'برج إيفل', 'Eiffel Tower'],
  ['pyramids', 'أهرامات الجيزة', 'Pyramids of Giza'],
  ['petra', 'خزنة البتراء', 'The Treasury of Petra'],
  ['dome_rock', 'قبة الصخرة المشرفة', 'Dome of the Rock'],
  ['lebanon_flag', 'علم لبنان', 'Flag of Lebanon'],
  ['palestine_flag', 'علم فلسطين', 'Flag of Palestine'],
  ['jordan_flag', 'علم الأردن', 'Flag of Jordan'],
  ['syria_flag', 'علم سوريا', 'Flag of Syria'],
  ['brazil_flag', 'علم البرازيل', 'Flag of Brazil'],
  ['olympic_rings', 'الحلقات الأولمبية', 'Olympic rings'],
  ['traffic_light', 'إشارة المرور', 'Traffic light'],
  ['rubiks_cube', 'مكعب روبيك', 'Rubik’s Cube'],
  ['spongebob', 'سبونج بوب', 'SpongeBob'],
  ['minion', 'مينيون (Minion)', 'Minion'],
  ['pikachu', 'بيكاتشو', 'Pikachu'],
  ['creeper', 'الكريبر (ماينكرافت)', 'Minecraft Creeper'],
  ['pokeball', 'كرة بوكيبول', 'Poké Ball'],
  ['youtube_logo', 'شعار يوتيوب', 'YouTube logo'],
  ['google_g', 'شعار جوجل', 'Google logo'],
  ['ikea_logo', 'شعار إيكيا (IKEA)', 'IKEA logo'],
  ['mastercard', 'شعار ماستركارد', 'Mastercard logo'],
  ['audi_rings', 'شعار سيارات أودي', 'Audi logo'],
  ['bmw_logo', 'شعار BMW', 'BMW logo'],
  ['ferrari_car', 'سيارة فيراري حمراء', 'Red Ferrari'],
  ['apple_fruit', 'تفاحة حمراء', 'Red apple'],
  ['pineapple', 'أناناس', 'Pineapple'],
  ['panda', 'دب الباندا', 'Giant Panda'],
  ['chess_puzzle', 'رقعة شطرنج', 'Chessboard'],
  ['the_one_ring', 'خاتم القوة الأوحد', 'The One Ring'],
  ['thor_hammer', 'مطرقة ثور', 'Thor’s Hammer'],
  ['donut', 'دونات', 'Donut'],
  ['rocket', 'صاروخ فضائي', 'Space rocket'],
  ['kunafa', 'كنافة نابلسية', 'Kunafa'],
  ['controller', 'يد تحكم ألعاب فيديو', 'Game controller'],
  ['fanous', 'فانوس رمضان', 'Ramadan lantern'],
  ['trophy', 'كأس ذهبي', 'Golden trophy'],
  ['dallah', 'دلّة قهوة عربية', 'Arabic coffee pot'],
  ['real/bicycle', 'دراجة هوائية', 'Bicycle'],
  ['real/hourglass', 'ساعة رملية', 'Hourglass'],
  ['real/shawarma', 'شاورما', 'Shawarma'],
  ['real/popcorn', 'فشار', 'Popcorn'],
  ['real/typewriter', 'آلة كاتبة قديمة', 'Vintage typewriter'],
  ['real/pocket_watch', 'ساعة جيب', 'Pocket watch'],
  ['real/backpack', 'حقيبة ظهر', 'Backpack'],
  ['real/robot', 'روبوت', 'Robot'],
];

export const WADDEH_EXPORT = WADDEH_SCENES;

export function generateWaddehShwayQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    WADDEH_SCENES.map(([artId, labelAr], i) =>
      makeQ(
        `wdh-v2-${i}`,
        600,
        'الصورة مشوّشة جداً (600 نقطة)! خمّن ماذا في الصورة — وكل ضغطة "وضّح شوي" تخصم 200 نقطة!',
        labelAr,
        {
          visualChallenge: {
            mode: 'blur',
            artId,
            blurPx: 28,
          },
        }
      )
    )
  );
}

/* ============================================================================
 * 4. ابحث شوي (Hidden-Object Scene Search — 12 Generated Location Master Scenes × 5 Items = 60 Qs!)
 * Every coordinate (targetX, targetY, targetRadius) was visually grid-verified against the 960×540 scene!
 * On Reveal: glowing golden-red spotlight circle highlights the EXACT hidden item!
 * ========================================================================== */
// [points, sceneSlug, sceneAr, sceneEn, itemAr, itemEn, locHintAr, locHintEn, targetX, targetY, targetRadius]
export const IBHAS_HIDDEN_ITEMS: Array<
  [PointValue, string, string, string, string, string, string, string, number, number, number]
> = [
  // ---- المطبخ المزدحم (Cluttered Kitchen) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_kitchen', 'المطبخ المزدحم', 'Cluttered Kitchen', 'آلة الكمان الخشبية', 'Wooden violin', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 23.2, 38.3, 7],
  [200, 'ibhas_kitchen', 'المطبخ المزدحم', 'Cluttered Kitchen', 'النظارة الشمسية', 'Sunglasses', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 29.1, 52.1, 7],
  [400, 'ibhas_kitchen', 'المطبخ المزدحم', 'Cluttered Kitchen', 'البوصلة النحاسية', 'Brass compass', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 50.1, 38.3, 6],
  [400, 'ibhas_kitchen', 'المطبخ المزدحم', 'Cluttered Kitchen', 'مرطبان نسكافيه', 'Nescafe jar', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 62, 46, 6],
  [600, 'ibhas_kitchen', 'المطبخ المزدحم', 'Cluttered Kitchen', 'الكاميرا القديمة', 'Vintage camera', 'الجهة اليمنى العلوية من الصورة', 'upper-right area of the photo', 79, 23.1, 5.5],
  // ---- طاولة المكتب المزدحمة (Cluttered Study Desk) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_bedroom', 'طاولة المكتب المزدحمة', 'Cluttered Study Desk', 'الفليفلة الحمراء الحارة', 'Red chili pepper', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 44, 69.3, 7],
  [200, 'ibhas_bedroom', 'طاولة المكتب المزدحمة', 'Cluttered Study Desk', 'حبة الأناناس', 'Pineapple', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 62, 49.4, 7],
  [400, 'ibhas_bedroom', 'طاولة المكتب المزدحمة', 'Cluttered Study Desk', 'الموزة الصفراء', 'Yellow banana', 'الجهة اليمنى الوسطى من الصورة', 'middle-right area of the photo', 81, 63.2, 6],
  [400, 'ibhas_bedroom', 'طاولة المكتب المزدحمة', 'Cluttered Study Desk', 'حبة الفراولة الحمراء', 'Red strawberry', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 21.2, 46.4, 6],
  [600, 'ibhas_bedroom', 'طاولة المكتب المزدحمة', 'Cluttered Study Desk', 'كيس إندومي', 'Indomie noodles pack', 'الجهة اليسرى السفلية من الصورة', 'lower-left area of the photo', 31.1, 69.3, 5.5],
  // ---- المخبز والمقهى (Busy Bakery Café) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_cafe', 'المخبز والمقهى', 'Busy Bakery Café', 'المقص المعدني', 'Metal scissors', 'الجهة اليمنى العلوية من الصورة', 'upper-right area of the photo', 79, 32.2, 7],
  [200, 'ibhas_cafe', 'المخبز والمقهى', 'Busy Bakery Café', 'مرطبان نسكافيه', 'Nescafe jar', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 21.2, 43.9, 7],
  [400, 'ibhas_cafe', 'المخبز والمقهى', 'Busy Bakery Café', 'البوصلة النحاسية', 'Brass compass', 'المنتصف العلوية من الصورة', 'upper-center area of the photo', 35.2, 32.2, 6],
  [400, 'ibhas_cafe', 'المخبز والمقهى', 'Busy Bakery Café', 'آلة الكمان الخشبية', 'Wooden violin', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 54.1, 62.2, 6],
  [600, 'ibhas_cafe', 'المخبز والمقهى', 'Busy Bakery Café', 'النظارة الشمسية', 'Sunglasses', 'المنتصف العلوية من الصورة', 'upper-center area of the photo', 62, 29.2, 5.5],
  // ---- متجر الكتب المزدحم (Crowded Bookstore) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_classroom', 'متجر الكتب المزدحم', 'Crowded Bookstore', 'الفليفلة الحمراء الحارة', 'Red chili pepper', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 25, 60.3, 7],
  [200, 'ibhas_classroom', 'متجر الكتب المزدحم', 'Crowded Bookstore', 'الموزة الصفراء', 'Yellow banana', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 60.2, 48.6, 7],
  [400, 'ibhas_classroom', 'متجر الكتب المزدحم', 'Crowded Bookstore', 'علبة البيبسي', 'Pepsi can', 'الجهة اليمنى السفلية من الصورة', 'lower-right area of the photo', 72.1, 78.6, 6],
  [400, 'ibhas_classroom', 'متجر الكتب المزدحم', 'Crowded Bookstore', 'الكأس الذهبي', 'Golden trophy', 'الجهة اليمنى العلوية من الصورة', 'upper-right area of the photo', 81, 15, 6],
  [600, 'ibhas_classroom', 'متجر الكتب المزدحم', 'Crowded Bookstore', 'حبة الأناناس', 'Pineapple', 'الجهة اليسرى السفلية من الصورة', 'lower-left area of the photo', 15.1, 72.5, 5.5],
  // ---- الحديقة الزجاجية (Greenhouse Garden) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_garden', 'الحديقة الزجاجية', 'Greenhouse Garden', 'الكاميرا القديمة', 'Vintage camera', 'الجهة اليمنى العلوية من الصورة', 'upper-right area of the photo', 74.1, 34.3, 7],
  [200, 'ibhas_garden', 'الحديقة الزجاجية', 'Greenhouse Garden', 'علبة الكوكاكولا', 'Coca-Cola can', 'الجهة اليمنى الوسطى من الصورة', 'middle-right area of the photo', 81, 47.9, 7],
  [400, 'ibhas_garden', 'الحديقة الزجاجية', 'Greenhouse Garden', 'آلة الكمان الخشبية', 'Wooden violin', 'الجهة اليسرى العلوية من الصورة', 'upper-left area of the photo', 17.1, 31.2, 6],
  [400, 'ibhas_garden', 'الحديقة الزجاجية', 'Greenhouse Garden', 'علبة بسكويت أوريو', 'Oreo pack', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 39.2, 47.9, 6],
  [600, 'ibhas_garden', 'الحديقة الزجاجية', 'Greenhouse Garden', 'المقص المعدني', 'Metal scissors', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 58.2, 43.5, 5.5],
  // ---- الشاطئ المزدحم (Crowded Beach) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_beach', 'الشاطئ المزدحم', 'Crowded Beach', 'آلة الكمان الخشبية', 'Wooden violin', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 21.2, 58.9, 7],
  [200, 'ibhas_beach', 'الشاطئ المزدحم', 'Crowded Beach', 'مرطبان النوتيلا', 'Nutella jar', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 33.1, 53.2, 7],
  [400, 'ibhas_beach', 'الشاطئ المزدحم', 'Crowded Beach', 'المقص المعدني', 'Metal scissors', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 48, 80.3, 6],
  [400, 'ibhas_beach', 'الشاطئ المزدحم', 'Crowded Beach', 'الكاميرا القديمة', 'Vintage camera', 'الجهة اليمنى الوسطى من الصورة', 'middle-right area of the photo', 76.2, 44, 6],
  [600, 'ibhas_beach', 'الشاطئ المزدحم', 'Crowded Beach', 'مرطبان نسكافيه', 'Nescafe jar', 'الجهة اليمنى الوسطى من الصورة', 'middle-right area of the photo', 91.2, 61.9, 5.5],
  // ---- مخيّم الغابة (Forest Campsite) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_camping', 'مخيّم الغابة', 'Forest Campsite', 'الكأس الذهبي', 'Golden trophy', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 58.2, 51.9, 7],
  [200, 'ibhas_camping', 'مخيّم الغابة', 'Forest Campsite', 'التفاحة الحمراء', 'Red apple', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 62, 79.2, 7],
  [400, 'ibhas_camping', 'مخيّم الغابة', 'Forest Campsite', 'شوكولاتة سنيكرز', 'Snickers bar', 'الجهة اليمنى السفلية من الصورة', 'lower-right area of the photo', 89.1, 76.4, 6],
  [400, 'ibhas_camping', 'مخيّم الغابة', 'Forest Campsite', 'آلة الكمان الخشبية', 'Wooden violin', 'الجهة اليسرى السفلية من الصورة', 'lower-left area of the photo', 7, 82.2, 6],
  [600, 'ibhas_camping', 'مخيّم الغابة', 'Forest Campsite', 'حبة الفراولة الحمراء', 'Red strawberry', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 39.2, 51.9, 5.5],
  // ---- سوق التوابل المزدحم (Crowded Spice Bazaar) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_market', 'سوق التوابل المزدحم', 'Crowded Spice Bazaar', 'النظارة الشمسية', 'Sunglasses', 'الجهة اليمنى السفلية من الصورة', 'lower-right area of the photo', 79, 80.7, 7],
  [200, 'ibhas_market', 'سوق التوابل المزدحم', 'Crowded Spice Bazaar', 'الكاميرا القديمة', 'Vintage camera', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 17.1, 61.1, 7],
  [400, 'ibhas_market', 'سوق التوابل المزدحم', 'Crowded Spice Bazaar', 'علبة ريد بُل', 'Red Bull can', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 37.2, 77.6, 6],
  [400, 'ibhas_market', 'سوق التوابل المزدحم', 'Crowded Spice Bazaar', 'المقص المعدني', 'Metal scissors', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 60.2, 79.4, 6],
  [600, 'ibhas_market', 'سوق التوابل المزدحم', 'Crowded Spice Bazaar', 'مرطبان نسكافيه', 'Nescafe jar', 'الجهة اليمنى السفلية من الصورة', 'lower-right area of the photo', 70.1, 86.8, 5.5],
  // ---- نزهة الحديقة المزدحمة (Crowded Park Picnic) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_park', 'نزهة الحديقة المزدحمة', 'Crowded Park Picnic', 'البوصلة النحاسية', 'Brass compass', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 41.2, 43.1, 7],
  [200, 'ibhas_park', 'نزهة الحديقة المزدحمة', 'Crowded Park Picnic', 'المقص المعدني', 'Metal scissors', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 52.1, 88.5, 7],
  [400, 'ibhas_park', 'نزهة الحديقة المزدحمة', 'Crowded Park Picnic', 'الكأس الذهبي', 'Golden trophy', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 66, 58.3, 6],
  [400, 'ibhas_park', 'نزهة الحديقة المزدحمة', 'Crowded Park Picnic', 'آلة الكمان الخشبية', 'Wooden violin', 'الجهة اليمنى السفلية من الصورة', 'lower-right area of the photo', 87.1, 82.4, 6],
  [600, 'ibhas_park', 'نزهة الحديقة المزدحمة', 'Crowded Park Picnic', 'زجاجة فيمتو', 'Vimto bottle', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 11, 61.4, 5.5],
  // ---- ورشة النجارة المزدحمة (Cluttered Tool Workshop) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_playground', 'ورشة النجارة المزدحمة', 'Cluttered Tool Workshop', 'حبة الفراولة الحمراء', 'Red strawberry', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 62, 64.3, 7],
  [200, 'ibhas_playground', 'ورشة النجارة المزدحمة', 'Cluttered Tool Workshop', 'الموزة الصفراء', 'Yellow banana', 'الجهة اليمنى الوسطى من الصورة', 'middle-right area of the photo', 91.2, 53.6, 7],
  [400, 'ibhas_playground', 'ورشة النجارة المزدحمة', 'Cluttered Tool Workshop', 'حبة الأناناس', 'Pineapple', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 15.1, 46, 6],
  [400, 'ibhas_playground', 'ورشة النجارة المزدحمة', 'Cluttered Tool Workshop', 'شوكولاتة كيت كات', 'KitKat bar', 'المنتصف العلوية من الصورة', 'upper-center area of the photo', 37.2, 23.1, 6],
  [600, 'ibhas_playground', 'ورشة النجارة المزدحمة', 'Cluttered Tool Workshop', 'كيس شيبس ليز', 'Lays chips bag', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 50.1, 79.6, 5.5],
  // ---- طاولة العدد المعدنية (Metalwork Workbench) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_hospital', 'طاولة العدد المعدنية', 'Metalwork Workbench', 'التفاحة الحمراء', 'Red apple', 'الجهة اليسرى الوسطى من الصورة', 'middle-left area of the photo', 23.2, 51.5, 7],
  [200, 'ibhas_hospital', 'طاولة العدد المعدنية', 'Metalwork Workbench', 'الفليفلة الحمراء الحارة', 'Red chili pepper', 'الجهة اليسرى السفلية من الصورة', 'lower-left area of the photo', 29.1, 78.5, 7],
  [400, 'ibhas_hospital', 'طاولة العدد المعدنية', 'Metalwork Workbench', 'علبة عصير سن توب', 'Sun Top juice box', 'المنتصف العلوية من الصورة', 'upper-center area of the photo', 54.1, 33.2, 6],
  [400, 'ibhas_hospital', 'طاولة العدد المعدنية', 'Metalwork Workbench', 'علبة جبنة كيري', 'Kiri cheese box', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 62, 66.2, 6],
  [600, 'ibhas_hospital', 'طاولة العدد المعدنية', 'Metalwork Workbench', 'الكأس الذهبي', 'Golden trophy', 'الجهة اليمنى العلوية من الصورة', 'upper-right area of the photo', 79, 30.1, 5.5],
  // ---- المطبخ التراثي القديم (Historic Stone Kitchen) — 5 tiny out-of-place hidden items ----
  [200, 'ibhas_lab', 'المطبخ التراثي القديم', 'Historic Stone Kitchen', 'النظارة الشمسية', 'Sunglasses', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 60.2, 63.2, 7],
  [200, 'ibhas_lab', 'المطبخ التراثي القديم', 'Historic Stone Kitchen', 'الكاميرا القديمة', 'Vintage camera', 'المنتصف الوسطى من الصورة', 'middle-center area of the photo', 66, 48.5, 7],
  [400, 'ibhas_lab', 'المطبخ التراثي القديم', 'Historic Stone Kitchen', 'البوصلة النحاسية', 'Brass compass', 'الجهة اليمنى الوسطى من الصورة', 'middle-right area of the photo', 79, 66.2, 6],
  [400, 'ibhas_lab', 'المطبخ التراثي القديم', 'Historic Stone Kitchen', 'آلة الكمان الخشبية', 'Wooden violin', 'الجهة اليسرى العلوية من الصورة', 'upper-left area of the photo', 19.1, 27.1, 6],
  [600, 'ibhas_lab', 'المطبخ التراثي القديم', 'Historic Stone Kitchen', 'شوكولاتة سنيكرز', 'Snickers bar', 'المنتصف السفلية من الصورة', 'lower-center area of the photo', 41.2, 81.5, 5.5],
];

export function generateIbhasShwayQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    IBHAS_HIDDEN_ITEMS.map(([pts, sceneSlug, sceneAr, _sceneEn, itemAr, _itemEn, locHintAr, _locHintEn, tx, ty, tr], i) =>
      makeQ(
        `ibh-f-${i}`,
        pts,
        `ابحث في صورة ${sceneAr}! أين يختبئ: ${itemAr}؟`,
        `${itemAr} — ${locHintAr}`,
        {
          visualChallenge: {
            mode: 'find',
            artId: `ibhas/${sceneSlug}`,
            targetX: tx,
            targetY: ty,
            targetRadius: tr,
          },
          explanation: 'الدائرة الذهبية المضيئة تُظهر الموقع الصحيح تماماً داخل الصورة!',
        }
      )
    )
  );
}
