import type { PointValue, QuestionItem } from '../../types/game';
import { dedupeQuestions, makeQ } from './types';

/* ============================================================================
 * 1. زوم (Zoom — OBJECTS ONLY, ZERO HINTS!)
 * Strictly concrete objects (clues/ & real/) — ZERO animals, landmarks, flags, or landscapes!
 * Every single question prompt is strictly "ما هذا الشيء؟" with ZERO hints!
 * ========================================================================== */
// [artId, answerAr, answerEn, easyOrigin, hardOrigin]
export const ZOOM_OBJECT_SCENES: Array<[string, string, string, string, string]> = [
  // ---- Easy 200 (19 crisp iconic objects) ----
  ['watermelon', 'شريحة بطيخ', 'Watermelon slice', '60% 42%', '60% 42%'],
  ['pizza', 'قطعة بيتزا', 'Slice of pizza', '40% 32%', '40% 32%'],
  ['soccer_ball', 'كرة قدم', 'Soccer ball', '68% 42%', '68% 42%'],
  ['basketball', 'كرة سلة', 'Basketball', '32% 42%', '32% 42%'],
  ['apple_fruit', 'تفاحة حمراء', 'Red apple', '68% 32%', '68% 32%'],
  ['pineapple', 'أناناس', 'Pineapple', '60% 68%', '60% 68%'],
  ['donut', 'دونات', 'Donut', '32% 68%', '32% 68%'],
  ['traffic_light', 'إشارة مرور', 'Traffic light', '40% 42%', '40% 42%'],
  ['rubiks_cube', 'مكعب روبيك', 'Rubik’s Cube', '40% 32%', '40% 32%'],
  ['controller', 'يد تحكم ألعاب فيديو', 'Game controller', '60% 32%', '60% 32%'],
  ['piano_keys', 'مفاتيح بيانو', 'Piano keys', '40% 58%', '40% 58%'],
  ['trophy', 'كأس ذهبي', 'Golden trophy', '60% 32%', '60% 32%'],
  ['fanous', 'فانوس رمضان', 'Ramadan lantern (Fanous)', '40% 42%', '40% 42%'],
  ['dallah', 'دلّة قهوة عربية', 'Arabic coffee pot (Dallah)', '68% 42%', '68% 42%'],
  ['grocery_cart', 'عربة تسوق', 'Shopping cart', '32% 32%', '32% 32%'],
  ['real/bicycle', 'دراجة هوائية', 'Bicycle', '60% 58%', '60% 58%'],
  ['real/balloon', 'بالون', 'Balloon', '32% 42%', '32% 42%'],
  ['real/backpack', 'حقيبة ظهر', 'Backpack', '68% 68%', '68% 68%'],
  ['real/chocolate', 'ألواح شوكولاتة', 'Chocolate bars', '68% 32%', '68% 32%'],

  // ---- Medium 400 (19 concrete everyday objects) ----
  ['captain_shield', 'درع كابتن أمريكا', 'Captain America’s shield', '28% 38%', '28% 38%'],
  ['spiderman_mask', 'قناع سبايدرمان', 'Spider-Man mask', '64% 38%', '64% 38%'],
  ['ironman_mask', 'خوذة آيرون مان', 'Iron Man helmet', '28% 38%', '28% 38%'],
  ['pokeball', 'كرة بوكيبول', 'Poké Ball', '72% 38%', '72% 38%'],
  ['the_one_ring', 'خاتم ذهبي', 'Golden ring', '44% 62%', '44% 62%'],
  ['thor_hammer', 'مطرقة', 'Hammer', '28% 62%', '28% 62%'],
  ['chess_puzzle', 'رقعة وقطع شطرنج', 'Chessboard & pieces', '56% 38%', '56% 38%'],
  ['quran_book', 'كتاب / مصحف على حامل خشبي', 'Book on a wooden stand', '44% 28%', '44% 28%'],
  ['kunafa', 'صحن كنافة', 'Plate of Kunafa', '28% 38%', '28% 38%'],
  ['real/popcorn', 'فشار', 'Popcorn', '28% 38%', '28% 38%'],
  ['real/bread', 'خبز', 'Bread', '44% 38%', '44% 38%'],
  ['real/shawarma', 'ساندويتش شاورما', 'Shawarma', '64% 62%', '64% 62%'],
  ['real/orange_juice', 'كوب عصير برتقال', 'Glass of orange juice', '36% 72%', '36% 72%'],
  ['real/candy', 'حلوى ملونة', 'Colorful candy', '44% 62%', '44% 62%'],
  ['real/onion', 'بصلة', 'Onion', '36% 72%', '36% 72%'],
  ['real/microphone', 'ميكروفون', 'Microphone', '56% 62%', '56% 62%'],
  ['real/volleyball', 'كرة طائرة', 'Volleyball', '44% 38%', '44% 38%'],
  ['real/toy_bricks', 'مكعبات ليغو', 'Toy building bricks', '56% 62%', '56% 62%'],
  ['real/suitcase', 'حقيبة سفر', 'Suitcase', '44% 28%', '44% 28%'],

  // ---- Hard 600 (18 trickier close-up objects) ----
  ['real/hourglass', 'ساعة رملية', 'Hourglass', '34% 74%', '34% 74%'],
  ['real/pocket_watch', 'ساعة جيب', 'Pocket watch', '34% 74%', '34% 74%'],
  ['real/typewriter', 'آلة كاتبة قديمة', 'Vintage typewriter', '74% 36%', '74% 36%'],
  ['real/cards', 'أوراق لعب (شدّة)', 'Playing cards', '58% 74%', '58% 74%'],
  ['real/broom', 'مكنسة يدوية', 'Broom', '58% 36%', '58% 36%'],
  ['real/carpet', 'سجادة مزخرفة', 'Patterned carpet', '34% 26%', '34% 26%'],
  ['real/cauldron', 'قدر معدني قديم', 'Metal cauldron', '34% 64%', '34% 64%'],
  ['real/chainsaw', 'منشار كهربائي', 'Chainsaw', '26% 36%', '26% 36%'],
  ['real/crystal_ball', 'كرة بلورية', 'Crystal ball', '34% 64%', '34% 64%'],
  ['real/gold_coins', 'عملات ذهبية', 'Gold coins', '42% 64%', '42% 64%'],
  ['real/katana', 'سيف كاتانا ياباني', 'Katana sword', '74% 36%', '74% 36%'],
  ['real/lamp', 'مصباح قديم', 'Oil lamp', '26% 36%', '26% 36%'],
  ['real/masks', 'أقنعة مسرحية', 'Theater masks', '34% 26%', '34% 26%'],
  ['real/mirror', 'مرآة مزخرفة', 'Ornate mirror', '66% 64%', '66% 64%'],
  ['real/old_map', 'خريطة قديمة', 'Antique map', '66% 36%', '66% 36%'],
  ['real/retro_pad', 'يد تحكم ألعاب كلاسيكية', 'Retro game controller', '58% 74%', '58% 74%'],
  ['real/robot', 'روبوت', 'Robot', '42% 64%', '42% 64%'],
  ['real/spinning_tops', 'بلابل دوّارة', 'Spinning tops', '66% 74%', '66% 74%'],
];

export function generateZoomQuestions(_base: QuestionItem[]): QuestionItem[] {
  const out: QuestionItem[] = [];
  ZOOM_OBJECT_SCENES.forEach(([artId, labelAr, _labelEn, easyOrigin, hardOrigin], i) => {
    const tier: PointValue = i < 19 ? 200 : i < 38 ? 400 : 600;
    const scale = tier === 200 ? 7.5 : tier === 400 ? 10.5 : 14.0;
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
  // ---- 1. المطبخ (Kitchen) — 5 items ----
  [200, 'ibhas_kitchen', 'المطبخ', 'the kitchen', 'البطة المطاطية الصفراء', 'the yellow rubber duck', 'أعلى الرف الخشبي في الزاوية اليسرى العلوية', 'Top wooden shelf in the upper-left corner', 13.5, 12.5, 6.5],
  [200, 'ibhas_kitchen', 'المطبخ', 'the kitchen', 'المقص الأحمر', 'the red scissors', 'على الطاولة الخشبية في الزاوية اليمنى السفلية بجانب صحن الخضار', 'On the bottom-right wooden counter next to the veggie bowl', 84.5, 90.5, 8.5],
  [400, 'ibhas_kitchen', 'المطبخ', 'the kitchen', 'الضفدع الأخضر الصغير', 'the small green ceramic frog', 'على الرف الأوسط في الزاوية فوق الحوض بجانب الأكواب', 'Middle corner shelf above the sink beside the teacups', 54.5, 27, 7],
  [600, 'ibhas_kitchen', 'المطبخ', 'the kitchen', 'الساعة الرملية', 'the hourglass', 'على الرف السفلي الأوسط بين المرطبانات فوق الموقد', 'Lower-middle shelf between the spice jars above the stove', 43.8, 37, 6.5],
  [600, 'ibhas_kitchen', 'المطبخ', 'the kitchen', 'المفتاح الذهبي المعلّق', 'the hanging golden vintage key', 'معلّق على مقبض الخزانة الزجاجية في أقصى اليمين', 'Hanging on the glass cabinet handle on the far right', 89.2, 26, 6.5],

  // ---- 2. غرفة النوم (Bedroom) — 5 items ----
  [200, 'ibhas_bedroom', 'غرفة النوم', 'the bedroom', 'مكعب روبيك', 'the Rubik’s Cube', 'على السجادة في الزاوية اليسرى السفلية', 'On the rug in the bottom-left corner', 18, 90, 7.5],
  [200, 'ibhas_bedroom', 'غرفة النوم', 'the bedroom', 'العدسة المكبّرة', 'the magnifying glass', 'على السجادة أسفل السرير بجانب صندوق الألعاب', 'On the rug next to the toy chest at bottom center', 42.5, 90.5, 9],
  [400, 'ibhas_bedroom', 'غرفة النوم', 'the bedroom', 'الديناصور الأخضر الصغير', 'the small green toy dinosaur', 'على الرف العلوي من خزانة الكتب اليمنى', 'Top shelf of the tall right bookcase', 74, 18.5, 7.5],
  [400, 'ibhas_bedroom', 'غرفة النوم', 'the bedroom', 'النظارة الطبية الدائرية', 'the round eyeglasses', 'على المكتب في أقصى اليمين أسفل الكرة الأرضية', 'On the right desk right beneath the globe', 95.5, 59, 7],
  [600, 'ibhas_bedroom', 'غرفة النوم', 'the bedroom', 'حجر النرد الأبيض', 'the white dice', 'على الرف الأوسط من خزانة الكتب اليمنى أسفل المركب الشراعي', 'Middle shelf of the right bookcase right below the sailboat', 73.2, 42, 6],

  // ---- 3. مختبر العلوم (Science Lab) — 5 items ----
  [200, 'ibhas_lab', 'مختبر العلوم', 'the science lab', 'التفاحة الحمراء', 'the red apple', 'على طاولة المختبر الرئيسية في المنتصف بجانب النظارة الواقية', 'On the main center lab table next to the safety goggles', 40, 67.5, 7],
  [200, 'ibhas_lab', 'مختبر العلوم', 'the science lab', 'البوصلة الذهبية', 'the golden compass', 'على الطاولة الأمامية في الأسفل بجانب أنابيب الاختبار', 'On the foreground table at the bottom beside the test tubes', 59, 92, 7.5],
  [400, 'ibhas_lab', 'مختبر العلوم', 'the science lab', 'الروبوت الصغير', 'the small toy robot', 'على الرف العلوي من خزانة الكتب في الزاوية اليمنى العلوية', 'Top shelf of the tall right bookcase', 92, 18, 7],
  [600, 'ibhas_lab', 'مختبر العلوم', 'the science lab', 'الفراشة داخل المرطبان الزجاجي', 'the butterfly inside a glass jar', 'داخل مرطبان زجاجي على الرف الأوسط يسار السبورة الخضراء', 'Inside a jar on the middle bookshelf to the left of the chalkboard', 53.2, 32.5, 6.5],
  [600, 'ibhas_lab', 'مختبر العلوم', 'the science lab', 'القفل الذهبي المعلّق', 'the brass padlock', 'على باب الخزانة الخشبية المعلقة في أقصى اليسار العلوي', 'On the wall cabinet door in the far upper-left corner', 6.6, 26, 6.5],

  // ---- 4. غرفة المستشفى (Hospital Room) — 5 items ----
  [200, 'ibhas_hospital', 'غرفة المستشفى', 'the hospital room', 'البطة المطاطية الصفراء', 'the yellow rubber duck', 'على حافة النافذة اليمنى بجانب أصيص النبات', 'On the right windowsill beside the potted plant', 78.8, 46, 6.5],
  [200, 'ibhas_hospital', 'غرفة المستشفى', 'the hospital room', 'السيارة الصفراء اللعبة', 'the yellow toy car', 'على الأرض في الزاوية اليمنى السفلية', 'On the floor in the bottom-right corner', 87.5, 90, 8.5],
  [400, 'ibhas_hospital', 'غرفة المستشفى', 'the hospital room', 'الديناصور الأخضر الصغير', 'the small green toy dinosaur', 'فوق الخزانة الجدارية الملونة في الجهة اليمنى العلوية', 'On top of the colorful wall cabinet in the upper right', 68.2, 14.5, 7.5],
  [400, 'ibhas_hospital', 'غرفة المستشفى', 'the hospital room', 'النظارة الطبية', 'the eyeglasses', 'على المكتب الأيمن أمام علبة المناديل وبجانب اللوحة', 'On the right desk next to the tissue box and clipboard', 80.5, 59, 7],
  [600, 'ibhas_hospital', 'غرفة المستشفى', 'the hospital room', 'المعداد الخشبي الصغير', 'the small wooden abacus', 'فوق الخزانة الصغيرة أسفل الدواليب في الوسط الأيمن', 'On the counter beneath the wall cabinet at center-right', 61.5, 46, 7.5],

  // ---- 5. غرفة الصف (Classroom) — 5 items ----
  [200, 'ibhas_classroom', 'غرفة الصف', 'the classroom', 'كرة القدم', 'the soccer ball', 'على الأرض أسفل المقعد الأمامي في منتصف الغرفة', 'On the floor under a front-center student desk', 43.5, 91, 8],
  [200, 'ibhas_classroom', 'غرفة الصف', 'the classroom', 'التفاحة الحمراء', 'the red apple', 'فوق طاولة الطالب في منتصف الصف', 'Sitting on top of the center student desk', 47.8, 66.5, 6.5],
  [400, 'ibhas_classroom', 'غرفة الصف', 'the classroom', 'القارب الورقي الأبيض', 'the white paper boat', 'على الرف أسفل النافذة اليسرى بجانب الكرة الأرضية', 'On the low shelf under the left window beside the globe', 20.5, 44.5, 7.5],
  [400, 'ibhas_classroom', 'غرفة الصف', 'the classroom', 'الباص المدرسي الأصفر الصغير', 'the small yellow toy school bus', 'على الرف الأوسط من خزانة الأدوات الفنية في الجهة اليمنى', 'Middle shelf of the right-hand craft bookcase', 84, 68.5, 8.5],
  [600, 'ibhas_classroom', 'غرفة الصف', 'the classroom', 'الجرس النحاسي', 'the brass handbell', 'فوق أعلى خزانة الكتب في الزاوية اليسرى العلوية', 'Sitting on top of the far-left bookshelf near the ceiling', 8.2, 10.5, 7],

  // ---- 6. المقهى (Cozy Café) — 5 items ----
  [200, 'ibhas_cafe', 'المقهى', 'the café', 'القطة البرتقالية النائمة', 'the sleeping orange tabby cat', 'نائمة على الأرضية الخشبية في الزاوية اليمنى السفلية', 'Curled up sleeping on the bottom-right wooden floor', 84, 91.5, 9],
  [400, 'ibhas_cafe', 'المقهى', 'the café', 'النظارة الطبية', 'the eyeglasses', 'على الطاولة الوسطى الأمامية بجانب الوردة الحمراء وفنجان القهوة', 'On the front-center table next to the red rose', 55.5, 77, 7.5],
  [400, 'ibhas_cafe', 'المقهى', 'the café', 'الكاميرا القديمة', 'the vintage camera', 'على الرف العلوي من مكتبة الكتب في الزاوية اليمنى العلوية', 'Upper shelf of the tall bookcase in the top-right corner', 91.5, 22.5, 7.5],
  [600, 'ibhas_cafe', 'المقهى', 'the café', 'مجموعة المفاتيح الساقطة', 'the dropped bunch of keys', 'ساقطة على الأرض الخشبية في الأسفل بين الطاولات', 'Lying on the wooden floor near the bottom center', 43, 94.5, 7],
  [600, 'ibhas_cafe', 'المقهى', 'the café', 'قطعة الشطرنج (الحصان)', 'the wooden chess knight', 'على الطاولة الخشبية في الزاوية اليسرى السفلية بجانب فنجان القهوة', 'On the bottom-left table right beside the coffee cup', 16.2, 86, 6.5],

  // ---- 7. الحديقة العامة (Public Park) — 5 items ----
  [200, 'ibhas_park', 'الحديقة العامة', 'the public park', 'الطائرة الورقية الحمراء', 'the red kite', 'عالقة بأغصان الشجرة في الزاوية اليسرى العلوية', 'Tangled in the upper-left tree branches', 23, 12, 8.5],
  [200, 'ibhas_park', 'الحديقة العامة', 'the public park', 'السنجاب البني', 'the brown squirrel', 'جالس على غصن الشجرة في الزاوية اليمنى العلوية', 'Sitting on the tree branch in the upper-right corner', 88, 17.5, 7.5],
  [400, 'ibhas_park', 'الحديقة العامة', 'the public park', 'العدسة المكبّرة', 'the magnifying glass', 'على مفرش النزهة المربع بالأحمر والأبيض أسفل السلة', 'Lying on the red-and-white checkered picnic blanket', 48.5, 76.5, 6.5],
  [600, 'ibhas_park', 'الحديقة العامة', 'the public park', 'ساعة الجيب الذهبية', 'the golden pocket watch', 'فوق الصخرة بجانب البحيرة ومقعد الحديقة في الجهة اليسرى', 'Resting on the grey rock beside the pond and park bench', 27.3, 63.5, 6],
  [600, 'ibhas_park', 'الحديقة العامة', 'the public park', 'كرة التنس الصفراء', 'the yellow tennis ball', 'مخبّأة في تفرّع أغصان الشجرة اليسرى تحت العصفور الأزرق', 'Tucked in the left tree branch fork just below the bluebird', 11.4, 25, 5.5],

  // ---- 8. الشاطئ (Sunny Beach) — 5 items ----
  [200, 'ibhas_beach', 'الشاطئ', 'the beach', 'نجم البحر البرتقالي', 'the orange starfish', 'على الرمل في الزاوية اليسرى السفلية', 'On the wet sand in the bottom-left corner', 13.8, 90.5, 8.5],
  [200, 'ibhas_beach', 'الشاطئ', 'the beach', 'الرسالة داخل الزجاجة الخضراء', 'the message in a green bottle', 'على منشفة الشاطئ الملونة في الزاوية اليمنى السفلية', 'Lying on the striped beach towel at bottom right', 80.5, 91.5, 8.5],
  [400, 'ibhas_beach', 'الشاطئ', 'the beach', 'قارب اللعب الشراعي الأصفر', 'the small yellow toy sailboat', 'على الرمل في الجهة اليسرى السفلية بجانب الدلو الملون', 'On the lower-left sand near the striped bucket', 28, 76.5, 7.5],
  [400, 'ibhas_beach', 'الشاطئ', 'the beach', 'الآيس كريم الساقط على الرمل', 'the dropped ice cream cone', 'ساقط على الرمل في الجهة اليمنى بجانب سلة النزهة', 'Dropped in the sand on the right beside the picnic basket', 79.3, 68.5, 6.5],
  [600, 'ibhas_beach', 'الشاطئ', 'the beach', 'البطة الصفراء الصغيرة في الماء', 'the tiny yellow rubber duck in the waves', 'تطفو في أمواج البحر عند أقصى الحافة اليسرى', 'Floating in the breaking waves at the far left edge', 4.5, 37.5, 5.5],

  // ---- 9. المخيّم في الغابة (Forest Campsite) — 5 items ----
  [200, 'ibhas_camping', 'المخيّم', 'the campsite', 'البومة البنية', 'the brown owl', 'واقفة على غصن شجرة الصنوبر في الزاوية اليمنى العلوية', 'Perched on the upper-right pine tree branch', 86, 13, 8.5],
  [400, 'ibhas_camping', 'المخيّم', 'the campsite', 'المصباح اليدوي الأصفر', 'the yellow flashlight', 'فوق جذع الشجرة الساقط في أسفل المنتصف بجانب البوصلة', 'Resting on the mossy foreground log beside the compass', 44, 86.5, 8],
  [400, 'ibhas_camping', 'المخيّم', 'the campsite', 'الضفدع الأخضر الصغير', 'the small green frog', 'في بركة الماء الصغيرة أسفل نار المخيم', 'Sitting in the small puddle below the campfire', 62.5, 83.5, 6.5],
  [600, 'ibhas_camping', 'المخيّم', 'the campsite', 'طائر نقّار الخشب', 'the woodpecker', 'على جذع الشجرة في أقصى اليسار العلوي تحت بيت العصافير', 'Clinging to the far-left tree trunk under the birdhouse', 5.1, 32, 6],
  [600, 'ibhas_camping', 'المخيّم', 'the campsite', 'السكين السويسري الأحمر الصغير', 'the tiny red Swiss pocket knife', 'فوق الصخرة في أقصى اليسار بجانب صنارة الصيد', 'Lying on the grey rock at far left next to the fishing rod', 5.8, 53, 6],

  // ---- 10. السوق الشعبي (Old Souq Market) — 5 items ----
  [200, 'ibhas_market', 'السوق الشعبي', 'the market', 'حبة الأناناس', 'the pineapple', 'داخل صندوق الفواكه الخشبي في أسفل المنتصف الأيمن', 'Inside the wooden fruit crate at bottom center-right', 55.2, 83.5, 8],
  [200, 'ibhas_market', 'السوق الشعبي', 'the market', 'القطة البرتقالية النائمة', 'the sleeping orange cat', 'نائمة فوق صندوق خشبي في الجهة اليسرى بجانب أكياس التوابل', 'Sleeping on a wooden crate on the left beside the spice sacks', 27.5, 69, 7.5],
  [400, 'ibhas_market', 'السوق الشعبي', 'the market', 'الميزان النحاسي القديم', 'the antique brass balance scale', 'فوق طاولة التوابل في الزاوية اليسرى السفلية', 'On the spice counter in the bottom-left corner', 11.8, 78.5, 9.5],
  [400, 'ibhas_market', 'السوق الشعبي', 'the market', 'مجموعة المفاتيح الذهبية', 'the bunch of antique keys', 'على المفرش المطرّز في الزاوية اليمنى السفلية بجانب الإبريق الأزرق', 'On the woven cloth at bottom right beside the blue pitcher', 87, 90.5, 7.5],
  [600, 'ibhas_market', 'السوق الشعبي', 'the market', 'القبعة القشية', 'the woven straw sun hat', 'على الرف الخشبي المرتفع في الزاوية اليمنى العلوية', 'High up on the wooden shelf in the top-right corner', 85, 12.5, 8],

  // ---- 11. حديقة البيت (Backyard Garden) — 5 items ----
  [200, 'ibhas_garden', 'حديقة البيت', 'the backyard garden', 'السلحفاة', 'the tortoise', 'تمشي على الممر الحجري في أسفل المنتصف', 'Walking across the stone path near bottom center', 58.2, 90, 8],
  [400, 'ibhas_garden', 'حديقة البيت', 'the backyard garden', 'القزم ذو القبعة الحمراء', 'the garden gnome with a red hat', 'بين أزهار الأقحوان في الزاوية اليسرى السفلية', 'Standing among the white daisies in the bottom-left corner', 9, 82.5, 8],
  [400, 'ibhas_garden', 'حديقة البيت', 'the backyard garden', 'القطة النائمة', 'the sleeping calico cat', 'نائمة على الكرسي الخشبي أسفل طاولة الزراعة في الجهة اليمنى السفلية', 'Curled up on the stool under the potting bench at bottom right', 78.2, 88.5, 8],
  [600, 'ibhas_garden', 'حديقة البيت', 'the backyard garden', 'الأرنب الأبيض الصغير', 'the tiny white bunny', 'مختبئ بجانب أصيص الورد أمام باب البيت الزجاجي في منتصف الصورة', 'Peeking beside the flower pot in front of the greenhouse door', 50.2, 59, 5.5],
  [600, 'ibhas_garden', 'حديقة البيت', 'the backyard garden', 'الدعسوقة الحمراء الصغيرة', 'the tiny red ladybug', 'على العشب عند أسفل الحافة اليسرى بجانب كيس البذور والحذاء الأصفر', 'In the grass at the bottom left beside the seed packet', 27.3, 96.5, 5.5],

  // ---- 12. ملعب الأطفال (Kids Playground) — 5 items ----
  [200, 'ibhas_playground', 'ملعب الأطفال', 'the playground', 'علبة الفشار المخططة', 'the striped popcorn bucket', 'فوق طاولة النزهة الخشبية في الجهة اليمنى السفلية', 'Sitting on the wooden picnic table at lower right', 80.5, 67.5, 7],
  [200, 'ibhas_playground', 'ملعب الأطفال', 'the playground', 'الدبدوب الوردي', 'the pink teddy bear', 'جالس على المقعد الخشبي في الزاوية اليسرى السفلية', 'Sitting on the wooden park bench in the lower left', 22.5, 74.5, 7.5],
  [400, 'ibhas_playground', 'ملعب الأطفال', 'the playground', 'المنظار', 'the binoculars', 'على المقعد الخشبي في الزاوية اليسرى السفلية بجانب القبعة الحمراء', 'Lying on the lower-left wooden bench beside the red cap', 18.2, 80.5, 6.5],
  [400, 'ibhas_playground', 'ملعب الأطفال', 'the playground', 'العدسة المكبّرة', 'the magnifying glass', 'فوق جذع الشجرة المقطوع بجانب صندوق الرمل في الجهة اليسرى', 'Sitting on the tree stump next to the sandbox on the left', 34.2, 71.5, 6],
  [600, 'ibhas_playground', 'ملعب الأطفال', 'the playground', 'النظارة الشمسية الساقطة', 'the dropped sunglasses', 'ساقطة على العشب بجانب المقعد الخشبي وجذع الشجرة في الجهة اليسرى', 'Lying in the grass between the left bench and tree stump', 30.8, 81.5, 6],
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
