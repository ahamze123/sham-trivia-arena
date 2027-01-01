import type { PointValue, QuestionItem } from '../../types/game';

/**
 * "خمّن الصوت": REAL everyday recordings ONLY — animals, motions, machines, events, devices & nature.
 * ZERO music, ZERO songs, ZERO musical instruments, ZERO hints in the question text!
 * Every single question strictly asks: "ما هذا الصوت؟" ("What is this sound?")
 */
// [tier, sound file, answer, picture badge shown with the answer]
const SOUNDS: Array<[PointValue, string, string, string]> = [
  // ---- EASY (200) — 20 clear real-world sounds ----
  [200, 'rooster', 'صياح ديك', '🐓'],
  [200, 'crow', 'نعيق غراب', '🐦‍⬛'],
  [200, 'sheep', 'صوت خروف', '🐑'],
  [200, 'frog', 'نقيق ضفدع', '🐸'],
  [200, 'crickets', 'صرصور الليل', '🦗'],
  [200, 'snoring', 'شخير شخص نائم', '😴'],
  [200, 'sneezing', 'عطسة شخص', '🤧'],
  [200, 'brushing_teeth', 'تنظيف الأسنان بالفرشاة', '🪥'],
  [200, 'footsteps', 'خطوات مشي', '👣'],
  [200, 'clapping', 'تصفيق', '👏'],
  [200, 'siren', 'صفارة سيارة إسعاف أو شرطة', '🚨'],
  [200, 'helicopter', 'مروحية (هليكوبتر)', '🚁'],
  [200, 'train', 'قطار', '🚂'],
  [200, 'church_bells', 'قرع أجراس', '🔔'],
  [200, 'fireworks', 'ألعاب نارية', '🎆'],
  [200, 'thunderstorm', 'رعد وعاصفة', '⛈️'],
  [200, 'glass_breaking', 'تكسّر زجاج', '💥'],
  [200, 'keyboard_typing', 'كتابة على لوحة مفاتيح', '⌨️'],
  [200, 'toilet_flush', 'سيفون الحمام', '🚽'],
  [200, 'clock_alarm', 'منبّه الساعة', '⏰'],
  [200, 'car_horn', 'زمور سيارة', '🚗'],

  // ---- MEDIUM (400) — 18 devices, machines, motions & real events ----
  [400, 'hen', 'صوت دجاجة', '🐔'],
  [400, 'clock_tick', 'تكات ساعة', '🕰️'],
  [400, 'mouse_click', 'نقرات فأرة الكمبيوتر', '🖱️'],
  [400, 'can_opening', 'فتح علبة مشروب غازي', '🥫'],
  [400, 'washing_machine', 'غسالة ملابس', '🧺'],
  [400, 'vacuum_cleaner', 'مكنسة كهربائية', '🧹'],
  [400, 'chainsaw', 'منشار كهربائي', '🪵'],
  [400, 'hand_saw', 'منشار يدوي', '🪚'],
  [400, 'door_wood_creaks', 'صرير باب خشبي', '🚪'],
  [400, 'crackling_fire', 'نار مشتعلة بالحطب', '🔥'],
  [400, 'drinking_sipping', 'شخص يشرب برشفات', '🥤'],
  [400, 'water_drops', 'قطرات ماء تنقّط', '💧'],
  [400, 'pouring_water', 'صبّ ماء', '🫗'],
  [400, 'engine', 'محرّك سيارة', '🚘'],
  [400, 'airplane', 'طائرة', '✈️'],
  [400, 'sea_waves', 'أمواج البحر', '🌊'],
  [400, 'wind', 'رياح قوية', '💨'],
  [400, 'morse_sos', 'جهاز التلغراف — شفرة مورس (SOS)', '🆘'],

  // ---- HARD (600) — 18 layered & reversed real-world sounds (NO music/songs!) ----
  [600, 'mix_rain_baby', 'مطر وبكاء طفل (صوتان معاً)', '🌧️👶'],
  [600, 'mix_train_rooster', 'قطار وديك (صوتان معاً)', '🚂🐓'],
  [600, 'mix_heli_dog', 'مروحية وكلب (صوتان معاً)', '🚁🐶'],
  [600, 'mix_sea_bells', 'أمواج البحر وأجراس (صوتان معاً)', '🌊🔔'],
  [600, 'mix_thunder_cat_clock', 'رعد وقطة وساعة (3 أصوات معاً)', '⛈️🐱🕰️'],
  [600, 'mix_typing_snore_cough', 'كتابة كيبورد وشخير وسعال (3 أصوات معاً)', '⌨️😴🤧'],
  [600, 'mix_cow_sheep_hen', 'بقرة وخروف ودجاجة (3 أصوات معاً)', '🐄🐑🐔'],
  [600, 'mix_siren_horn_dog', 'صفارة إنذار وزمور وكلب (3 أصوات معاً)', '🚨🚗🐶'],
  [600, 'mix_fire_frog_crickets', 'نار وضفدع وصراصير الليل (3 أصوات معاً)', '🔥🐸🦗'],
  [600, 'mix_glass_laugh_vacuum', 'زجاج ينكسر وضحك ومكنسة كهربائية (3 أصوات معاً)', '💥😂🧹'],
  [600, 'rev_dog', 'نباح كلب (صوت مقلوب)', '🐶'],
  [600, 'rev_rooster', 'صياح ديك (صوت مقلوب)', '🐓'],
  [600, 'rev_cat', 'مواء قطة (صوت مقلوب)', '🐱'],
  [600, 'rev_laughing', 'ضحك (صوت مقلوب)', '😂'],
  [600, 'rev_glass_breaking', 'زجاج ينكسر (صوت مقلوب)', '💥'],
  [600, 'rev_door_wood_knock', 'طرق على الباب (صوت مقلوب)', '🚪'],
  [600, 'rev_cow', 'خوار بقرة (صوت مقلوب)', '🐄'],
  [600, 'rev_crow', 'نعيق غراب (صوت مقلوب)', '🐦‍⬛'],
];

export function generateSoundQuestions(): QuestionItem[] {
  return SOUNDS.map(([points, soundKey, answer, visualBadge]) => ({
    id: `snd-${soundKey}`,
    points,
    question: 'ما هذا الصوت؟',
    answer,
    soundKey,
    visualBadge,
  }));
}
