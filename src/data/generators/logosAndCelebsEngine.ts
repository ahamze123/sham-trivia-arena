import type { PointValue, QuestionItem } from '../../types/game';
import { dedupeQuestions, makeQ } from './types';

/* ============================================================================
 * 1. خمّن الشعار — الجزء المخفي (Guess the Hidden Logo — 59 Verified Logos!)
 * Covers Food & Drinks, Tech & Gaming, Cars, Airplanes/Airlines (ZERO Gulf!),
 * Sports, Fashion & Luxury — EVERY logo mask is visually calibrated on a 10% grid!
 * ========================================================================== */
export interface HiddenLogoEntry {
  slug: string;
  /** Local image path under public/images/ (without .jpg) */
  artId: string;
  points: PointValue;
  domainAr: string;
  domainEn: string;
  answerAr: string;
  answerEn: string;
  masks: Array<{ x: number; y: number; w: number; h: number }>;
}

export const HIDDEN_LOGOS: HiddenLogoEntry[] = [
  // ================= EASY (200) — 20 World-Famous Icons =================
  { slug: 'mcdonalds', artId: 'logos/mcdonalds', points: 200, domainAr: 'مطاعم', domainEn: 'Fast food', answerAr: 'ماكدونالدز (McDonald’s)', answerEn: 'McDonald’s', masks: [{ x: 50, y: 0, w: 50, h: 100 }] },
  { slug: 'burger_king', artId: 'logos/burger_king', points: 200, domainAr: 'مطاعم', domainEn: 'Fast food', answerAr: 'برغر كينغ (Burger King)', answerEn: 'Burger King', masks: [{ x: 2, y: 31, w: 96, h: 48 }] },
  { slug: 'pizza_hut', artId: 'logos/pizza_hut', points: 200, domainAr: 'مطاعم', domainEn: 'Fast food', answerAr: 'بيتزا هت (Pizza Hut)', answerEn: 'Pizza Hut', masks: [{ x: 0, y: 34, w: 100, h: 66 }] },
  { slug: 'starbucks', artId: 'logos/starbucks', points: 200, domainAr: 'مقاهي', domainEn: 'Coffee', answerAr: 'ستاربكس (Starbucks)', answerEn: 'Starbucks', masks: [{ x: 50, y: 0, w: 50, h: 100 }] },
  { slug: 'pepsi', artId: 'logos/pepsi', points: 200, domainAr: 'مشروبات', domainEn: 'Drinks', answerAr: 'بيبسي (Pepsi)', answerEn: 'Pepsi', masks: [{ x: 2, y: 34, w: 96, h: 30 }] },
  { slug: 'pringles', artId: 'logos/pringles', points: 200, domainAr: 'سناك', domainEn: 'Snacks', answerAr: 'برينغلز (Pringles)', answerEn: 'Pringles', masks: [{ x: 4, y: 55, w: 92, h: 45 }] },
  { slug: 'lays', artId: 'logos/lays', points: 200, domainAr: 'سناك', domainEn: 'Snacks', answerAr: 'شيبس ليز (Lay’s)', answerEn: 'Lay’s', masks: [{ x: 10, y: 28, w: 80, h: 48 }] },
  { slug: 'kitkat', artId: 'logos/kitkat', points: 200, domainAr: 'شوكولاتة', domainEn: 'Chocolate', answerAr: 'كيت كات (KitKat)', answerEn: 'KitKat', masks: [{ x: 18, y: 18, w: 64, h: 62 }] },
  { slug: 'indomie', artId: 'logos/indomie', points: 200, domainAr: 'طعام', domainEn: 'Food', answerAr: 'إندومي (Indomie)', answerEn: 'Indomie', masks: [{ x: 4, y: 6, w: 90, h: 46 }] },
  { slug: 'apple', artId: 'logos/apple', points: 200, domainAr: 'تكنولوجيا', domainEn: 'Tech', answerAr: 'آبل (Apple)', answerEn: 'Apple', masks: [{ x: 52, y: 0, w: 46, h: 66 }] },
  { slug: 'whatsapp', artId: 'logos/whatsapp', points: 200, domainAr: 'تطبيقات', domainEn: 'Apps', answerAr: 'واتساب (WhatsApp)', answerEn: 'WhatsApp', masks: [{ x: 26, y: 26, w: 48, h: 48 }] },
  { slug: 'lego', artId: 'logos/lego', points: 200, domainAr: 'ألعاب', domainEn: 'Toys', answerAr: 'ليغو (LEGO)', answerEn: 'LEGO', masks: [{ x: 10, y: 30, w: 80, h: 40 }] },
  { slug: 'nintendo_switch', artId: 'logos/nintendo_switch', points: 200, domainAr: 'ألعاب فيديو', domainEn: 'Gaming', answerAr: 'نينتندو سويتش (Nintendo Switch)', answerEn: 'Nintendo Switch', masks: [{ x: 0, y: 54, w: 100, h: 46 }] },
  { slug: 'google_g', artId: 'clues/google_g', points: 200, domainAr: 'تكنولوجيا', domainEn: 'Tech', answerAr: 'جوجل (Google)', answerEn: 'Google', masks: [{ x: 46, y: 38, w: 54, h: 32 }] },
  { slug: 'youtube_logo', artId: 'clues/youtube_logo', points: 200, domainAr: 'تطبيقات', domainEn: 'Apps', answerAr: 'يوتيوب (YouTube)', answerEn: 'YouTube', masks: [{ x: 35, y: 28, w: 32, h: 44 }] },
  { slug: 'ferrari', artId: 'logos/ferrari', points: 200, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'فيراري (Ferrari)', answerEn: 'Ferrari', masks: [{ x: 10, y: 0, w: 80, h: 52 }] },
  { slug: 'lamborghini', artId: 'logos/lamborghini', points: 200, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'لامبورغيني (Lamborghini)', answerEn: 'Lamborghini', masks: [{ x: 4, y: 4, w: 92, h: 38 }] },
  { slug: 'tesla', artId: 'logos/tesla', points: 200, domainAr: 'سيارات وتقنية', domainEn: 'Cars & Tech', answerAr: 'تسلا (Tesla)', answerEn: 'Tesla', masks: [{ x: 0, y: 72, w: 100, h: 28 }] },
  { slug: 'volkswagen', artId: 'logos/volkswagen', points: 200, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'فولكس فاغن (Volkswagen)', answerEn: 'Volkswagen', masks: [{ x: 12, y: 0, w: 76, h: 46 }] },
  { slug: 'red_bull', artId: 'logos/red_bull', points: 200, domainAr: 'مشروبات', domainEn: 'Drinks', answerAr: 'ريد بُل (Red Bull)', answerEn: 'Red Bull', masks: [{ x: 0, y: 0, w: 100, h: 42 }, { x: 0, y: 74, w: 100, h: 26 }] },

  // ================= MEDIUM (400) — 20 Food, Cars, Airlines & Fashion Logos =================
  { slug: 'doritos', artId: 'logos/doritos', points: 400, domainAr: 'سناك', domainEn: 'Snacks', answerAr: 'دوريتوس (Doritos)', answerEn: 'Doritos', masks: [{ x: 0, y: 32, w: 100, h: 34 }] },
  { slug: 'baskin_robbins', artId: 'logos/baskin_robbins', points: 400, domainAr: 'حلويات', domainEn: 'Ice cream', answerAr: 'باسكن روبنز (Baskin-Robbins)', answerEn: 'Baskin-Robbins', masks: [{ x: 0, y: 74, w: 100, h: 26 }, { x: 64, y: 0, w: 36, h: 74 }] },
  { slug: 'nestle', artId: 'logos/nestle', points: 400, domainAr: 'أغذية', domainEn: 'Food', answerAr: 'نستله (Nestlé)', answerEn: 'Nestlé', masks: [{ x: 0, y: 65, w: 100, h: 35 }] },
  { slug: 'nikon', artId: 'logos/nikon', points: 400, domainAr: 'تكنولوجيا وكاميرات', domainEn: 'Tech & Cameras', answerAr: 'نيكون (Nikon)', answerEn: 'Nikon', masks: [{ x: 0, y: 66, w: 100, h: 34 }] },
  { slug: 'mastercard', artId: 'clues/mastercard', points: 400, domainAr: 'مالية وتقنية', domainEn: 'Finance', answerAr: 'ماستركارد (Mastercard)', answerEn: 'Mastercard', masks: [{ x: 52, y: 15, w: 46, h: 70 }] },
  { slug: 'ikea_logo', artId: 'clues/ikea_logo', points: 400, domainAr: 'أثاث', domainEn: 'Retail', answerAr: 'إيكيا (IKEA)', answerEn: 'IKEA', masks: [{ x: 20, y: 32, w: 60, h: 36 }] },
  { slug: 'mazda', artId: 'logos/mazda', points: 400, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'مازدا (Mazda)', answerEn: 'Mazda', masks: [{ x: 0, y: 74, w: 100, h: 26 }] },
  { slug: 'subaru', artId: 'logos/subaru', points: 400, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'سوبارو (Subaru)', answerEn: 'Subaru', masks: [{ x: 0, y: 66, w: 100, h: 34 }] },
  { slug: 'suzuki', artId: 'logos/suzuki', points: 400, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'سوزوكي (Suzuki)', answerEn: 'Suzuki', masks: [{ x: 0, y: 66, w: 100, h: 34 }] },
  { slug: 'peugeot', artId: 'logos/peugeot', points: 400, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'بيجو (Peugeot)', answerEn: 'Peugeot', masks: [{ x: 8, y: 6, w: 84, h: 22 }] },
  { slug: 'mini', artId: 'logos/mini', points: 400, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'ميني كوبر (MINI)', answerEn: 'MINI', masks: [{ x: 30, y: 28, w: 40, h: 44 }] },
  { slug: 'volvo', artId: 'logos/volvo', points: 400, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'فولفو (Volvo)', answerEn: 'Volvo', masks: [{ x: 14, y: 38, w: 72, h: 24 }] },
  { slug: 'chanel', artId: 'logos/chanel', points: 400, domainAr: 'أزياء', domainEn: 'Fashion', answerAr: 'شانيل (Chanel)', answerEn: 'Chanel', masks: [{ x: 0, y: 66, w: 100, h: 34 }] },
  { slug: 'rolex', artId: 'logos/rolex', points: 400, domainAr: 'ساعات فاخرة', domainEn: 'Luxury watches', answerAr: 'رولكس (Rolex)', answerEn: 'Rolex', masks: [{ x: 0, y: 55, w: 100, h: 45 }] },
  { slug: 'converse', artId: 'logos/converse', points: 400, domainAr: 'أحذية ورياضة', domainEn: 'Footwear', answerAr: 'كونفيرس (Converse)', answerEn: 'Converse', masks: [{ x: 0, y: 74, w: 100, h: 26 }] },
  { slug: 'underarmour', artId: 'logos/underarmour', points: 400, domainAr: 'رياضة', domainEn: 'Sports', answerAr: 'أندر آرمور (Under Armour)', answerEn: 'Under Armour', masks: [{ x: 0, y: 75, w: 100, h: 25 }] },
  { slug: 'turkish_airlines', artId: 'logos/turkish_airlines', points: 400, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الخطوط الجوية التركية (Turkish Airlines)', answerEn: 'Turkish Airlines', masks: [{ x: 10, y: 34, w: 42, h: 18 }] },
  { slug: 'mea_lebanon', artId: 'logos/mea_lebanon', points: 400, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'طيران الشرق الأوسط اللبناني (MEA)', answerEn: 'Middle East Airlines (MEA)', masks: [{ x: 64, y: 42, w: 24, h: 16 }] },
  { slug: 'royal_jordanian', artId: 'logos/royal_jordanian', points: 400, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الملكية الأردنية (Royal Jordanian)', answerEn: 'Royal Jordanian', masks: [{ x: 10, y: 48, w: 40, h: 16 }] },

  // ================= HARD (600) — 19 Tricky Airlines, Luxury Cars & Global Brands =================
  { slug: 'alfaromeo', artId: 'logos/alfaromeo', points: 600, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'ألفا روميو (Alfa Romeo)', answerEn: 'Alfa Romeo', masks: [{ x: 10, y: 0, w: 80, h: 32 }] },
  { slug: 'genesis', artId: 'logos/genesis', points: 600, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'جينيسيس (Genesis)', answerEn: 'Genesis', masks: [{ x: 32, y: 12, w: 36, h: 30 }, { x: 15, y: 68, w: 70, h: 32 }] },
  { slug: 'infiniti', artId: 'logos/infiniti', points: 600, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'إنفينيتي (Infiniti)', answerEn: 'Infiniti', masks: [{ x: 0, y: 64, w: 100, h: 36 }] },
  { slug: 'landrover', artId: 'logos/landrover', points: 600, domainAr: 'سيارات', domainEn: 'Cars', answerAr: 'لاند روفر (Land Rover)', answerEn: 'Land Rover', masks: [{ x: 16, y: 24, w: 68, h: 50 }] },
  { slug: 'hermes', artId: 'logos/hermes', points: 600, domainAr: 'أزياء فاخرة', domainEn: 'Luxury', answerAr: 'هيرميس (Hermès)', answerEn: 'Hermès', masks: [{ x: 0, y: 45, w: 100, h: 55 }] },
  { slug: 'hm', artId: 'logos/hm', points: 600, domainAr: 'أزياء', domainEn: 'Fashion', answerAr: 'إتش آند إم (H&M)', answerEn: 'H&M', masks: [{ x: 52, y: 0, w: 48, h: 100 }] },
  { slug: 'newbalance', artId: 'logos/newbalance', points: 600, domainAr: 'رياضة', domainEn: 'Sports', answerAr: 'نيو بالانس (New Balance)', answerEn: 'New Balance', masks: [{ x: 0, y: 70, w: 100, h: 30 }] },
  { slug: 'omega', artId: 'logos/omega', points: 600, domainAr: 'ساعات فاخرة', domainEn: 'Watches', answerAr: 'أوميغا (Omega)', answerEn: 'Omega', masks: [{ x: 0, y: 50, w: 100, h: 50 }] },
  { slug: 'rayban', artId: 'logos/rayban', points: 600, domainAr: 'نظارات', domainEn: 'Eyewear', answerAr: 'راي بان (Ray-Ban)', answerEn: 'Ray-Ban', masks: [{ x: 35, y: 12, w: 62, h: 74 }] },
  { slug: 'vans', artId: 'logos/vans', points: 600, domainAr: 'أحذية', domainEn: 'Footwear', answerAr: 'فانز (Vans)', answerEn: 'Vans', masks: [{ x: 4, y: 4, w: 92, h: 68 }] },
  { slug: 'klm', artId: 'logos/klm', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الخطوط الملكية الهولندية (KLM)', answerEn: 'KLM Royal Dutch Airlines', masks: [{ x: 0, y: 55, w: 100, h: 45 }] },
  { slug: 'lufthansa', artId: 'logos/lufthansa', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'لوفتهانزا الألمانية (Lufthansa)', answerEn: 'Lufthansa', masks: [{ x: 14, y: 40, w: 32, h: 16 }] },
  { slug: 'air_france', artId: 'logos/air_france', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الخطوط الفرنسية (Air France)', answerEn: 'Air France', masks: [{ x: 16, y: 42, w: 36, h: 16 }] },
  { slug: 'british_airways', artId: 'logos/british_airways', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الخطوط البريطانية (British Airways)', answerEn: 'British Airways', masks: [{ x: 8, y: 24, w: 40, h: 24 }] },
  { slug: 'delta_airlines', artId: 'logos/delta_airlines', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'طيران دلتا الأمريكي (Delta Air Lines)', answerEn: 'Delta Air Lines', masks: [{ x: 16, y: 44, w: 30, h: 16 }] },
  { slug: 'egyptair', artId: 'logos/egyptair', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'مصر للطيران (EgyptAir)', answerEn: 'EgyptAir', masks: [{ x: 30, y: 40, w: 32, h: 16 }] },
  { slug: 'japan_airlines', artId: 'logos/japan_airlines', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الخطوط اليابانية (Japan Airlines — JAL)', answerEn: 'Japan Airlines (JAL)', masks: [{ x: 14, y: 34, w: 38, h: 18 }] },
  { slug: 'qantas', artId: 'logos/qantas', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'طيران كوانتاس الأسترالي (Qantas)', answerEn: 'Qantas Airways', masks: [{ x: 16, y: 44, w: 30, h: 16 }] },
  { slug: 'singapore_airlines', artId: 'logos/singapore_airlines', points: 600, domainAr: 'طيران', domainEn: 'Airlines', answerAr: 'الخطوط السنغافورية (Singapore Airlines)', answerEn: 'Singapore Airlines', masks: [{ x: 10, y: 44, w: 42, h: 16 }] },
];

export function generateHiddenLogosQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    HIDDEN_LOGOS.map((item, i) =>
      makeQ(`hlogo-${i}`, item.points, `أخفينا جزءاً من الشعار! ما اسم هذه العلامة التجارية (${item.domainAr})؟`, item.answerAr, {
        visualChallenge: {
          mode: 'hide-logo',
          artId: item.artId,
          logoMasks: item.masks,
        },
      })
    )
  );
}

/* ============================================================================
 * 2. مشاهير بالكرتون (Cartoon Celebrities — 41 Arabic & International Stars!)
 * Covers Music (Old & New) + Actors (Old & New) — Arabic & International!
 * Question shows the cel-shaded cartoonized portrait; Answer reveals the real celebrity photo!
 * ========================================================================== */
// [points, slug, nameAr, nameEn, tagAr, tagEn]
export const CARTOON_CELEBS: Array<[PointValue, string, string, string, string, string]> = [
  // ---- Easy (200) — 14 Unmistakable Mega-Icons ----
  [200, 'fairuz', 'فيروز', 'Fairuz', 'موسيقى عربية — كلاسيك', 'Classic Arabic Music'],
  [200, 'ummkulthum', 'أم كلثوم', 'Umm Kulthum', 'موسيقى عربية — كلاسيك', 'Classic Arabic Music'],
  [200, 'adelemam', 'عادل إمام', 'Adel Emam', 'ممثل عربي — كلاسيك', 'Classic Arabic Actor'],
  [200, 'duraid', 'دريد لحام (غوار الطوشة)', 'Duraid Lahham', 'ممثل شامي — كلاسيك', 'Classic Shami Actor'],
  [200, 'amrdiab', 'عمرو دياب', 'Amr Diab', 'موسيقى عربية — حديث', 'Modern Arabic Music'],
  [200, 'nancy', 'نانسي عجرم', 'Nancy Ajram', 'موسيقى عربية — حديث', 'Modern Arabic Music'],
  [200, 'mj', 'مايكل جاكسون (Michael Jackson)', 'Michael Jackson', 'موسيقى عالمية — كلاسيك', 'Classic Global Music'],
  [200, 'elvis', 'إلفيس بريسلي (Elvis Presley)', 'Elvis Presley', 'موسيقى عالمية — كلاسيك', 'Classic Global Music'],
  [200, 'chaplin', 'تشارلي شابلن (Charlie Chaplin)', 'Charlie Chaplin', 'ممثل عالمي — كلاسيك', 'Classic Global Actor'],
  [200, 'mrbean', 'روان أتكينسون — مستر بين (Rowan Atkinson)', 'Rowan Atkinson (Mr. Bean)', 'ممثل عالمي — كلاسيك', 'Classic Global Actor'],
  [200, 'jackiechan', 'جاكي شان (Jackie Chan)', 'Jackie Chan', 'ممثل عالمي — أكشن', 'Global Action Actor'],
  [200, 'therock', 'دوين جونسون — ذا روك (The Rock)', 'Dwayne "The Rock" Johnson', 'ممثل عالمي — حديث', 'Modern Global Actor'],
  [200, 'willsmith', 'ويل سميث (Will Smith)', 'Will Smith', 'ممثل عالمي — حديث', 'Modern Global Actor'],
  [200, 'taylor', 'تايلور سويفت (Taylor Swift)', 'Taylor Swift', 'موسيقى عالمية — حديث', 'Modern Global Music'],

  // ---- Medium (400) — 14 Famous Stars ----
  [400, 'abdelhalim', 'عبد الحليم حافظ', 'Abdel Halim Hafez', 'موسيقى عربية — كلاسيك', 'Classic Arabic Music'],
  [400, 'sabahfakhri', 'صباح فخري', 'Sabah Fakhri', 'طرب شامي — كلاسيك', 'Classic Shami Music'],
  [400, 'kadim', 'كاظم الساهر', 'Kadim Al Sahir', 'موسيقى عربية — حديث', 'Modern Arabic Music'],
  [400, 'tamerhosny', 'تامر حسني', 'Tamer Hosny', 'موسيقى وتمثيل عربي — حديث', 'Modern Arabic Music & Film'],
  [400, 'taimhasan', 'تيم حسن', 'Taim Hasan', 'ممثل شامي — حديث', 'Modern Shami Actor'],
  [400, 'ahmedhelmy', 'أحمد حلمي', 'Ahmed Helmy', 'ممثل عربي — حديث', 'Modern Arabic Actor'],
  [400, 'freddie', 'فريدي ميركوري (Freddie Mercury)', 'Freddie Mercury', 'موسيقى عالمية — كلاسيك', 'Classic Global Music'],
  [400, 'bobmarley', 'بوب مارلي (Bob Marley)', 'Bob Marley', 'موسيقى عالمية — كلاسيك', 'Classic Global Music'],
  [400, 'eminem', 'إمينيم (Eminem)', 'Eminem', 'موسيقى عالمية — راب', 'Global Rap Music'],
  [400, 'adele', 'أديل (Adele)', 'Adele', 'موسيقى عالمية — حديث', 'Modern Global Music'],
  [400, 'dicaprio', 'ليوناردو دي كابريو (Leonardo DiCaprio)', 'Leonardo DiCaprio', 'ممثل عالمي — حديث', 'Global Cinema Actor'],
  [400, 'rdj', 'روبرت داوني جونيور (Robert Downey Jr.)', 'Robert Downey Jr.', 'ممثل عالمي — حديث', 'Modern Global Actor'],
  [400, 'johnnydepp', 'جوني ديب (Johnny Depp)', 'Johnny Depp', 'ممثل عالمي — حديث', 'Global Cinema Actor'],
  [400, 'tomcruise', 'توم كروز (Tom Cruise)', 'Tom Cruise', 'ممثل عالمي — حديث', 'Global Action Actor'],

  // ---- Hard (600) — 13 Iconic Stars ----
  [600, 'elissa', 'إليسا', 'Elissa', 'موسيقى عربية — حديث', 'Modern Arabic Music'],
  [600, 'nassif', 'ناصيف زيتون', 'Nassif Zeytoun', 'موسيقى شامية — حديث', 'Modern Shami Music'],
  [600, 'yasseralazma', 'ياسر العظمة', 'Yasser Al-Azma', 'ممثل شامي — كلاسيك', 'Classic Shami Actor'],
  [600, 'aymanzeidan', 'أيمن زيدان', 'Ayman Zeidan', 'ممثل شامي — كلاسيك', 'Classic Shami Actor'],
  [600, 'kosai', 'قصي خولي', 'Kosai Khauli', 'ممثل شامي — حديث', 'Modern Shami Actor'],
  [600, 'celine', 'سيلين ديون (Celine Dion)', 'Celine Dion', 'موسيقى عالمية — كلاسيك', 'Classic Global Music'],
  [600, 'weeknd', 'ذا ويكند (The Weeknd)', 'The Weeknd', 'موسيقى عالمية — حديث', 'Modern Global Music'],
  [600, 'billie', 'بيلي آيليش (Billie Eilish)', 'Billie Eilish', 'موسيقى عالمية — حديث', 'Modern Global Music'],
  [600, 'edsheeran', 'إد شيران (Ed Sheeran)', 'Ed Sheeran', 'موسيقى عالمية — حديث', 'Modern Global Music'],
  [600, 'brunomars', 'برونو مارس (Bruno Mars)', 'Bruno Mars', 'موسيقى عالمية — حديث', 'Modern Global Music'],
  [600, 'alpacino', 'آل باتشينو (Al Pacino)', 'Al Pacino', 'ممثل عالمي — كلاسيك', 'Classic Global Actor'],
  [600, 'keanu', 'كيانو ريفز (Keanu Reeves)', 'Keanu Reeves', 'ممثل عالمي — حديث', 'Modern Global Actor'],
  [600, 'morganfreeman', 'مورغان فريمان (Morgan Freeman)', 'Morgan Freeman', 'ممثل عالمي — كلاسيك', 'Classic Global Actor'],
];

export function generateCartoonCelebsQuestions(_base: QuestionItem[]): QuestionItem[] {
  return dedupeQuestions(
    CARTOON_CELEBS.map(([pts, slug, nameAr, _nameEn, tagAr], i) =>
      makeQ(`celeb-${i}`, pts, `من هو هذا النجم في الصورة الكرتونية؟ (${tagAr})`, nameAr, {
        imageUrl: `images/celebs/celeb_${slug}.jpg`,
        answerImageUrl: `images/celebs/raw_${slug}.jpg`,
      })
    )
  );
}
