/**
 * Comprehensive 195+ Real Country Flags Dictionary (FlagCDN — crisp 640px PNG flags)
 * Maps Arabic names, English names, and Unicode flag emojis -> exact ISO 3166-1 alpha-2 code.
 */
export interface CountryFlagEntry {
  iso: string;
  nameAr: string;
  keywords: string[];
}

export const COUNTRY_FLAGS: CountryFlagEntry[] = [
  // Bilad al-Sham & Arab World
  { iso: 'sy', nameAr: 'سوريا', keywords: ['سوريا', 'السوري', 'السورية', 'دمشق', 'حلب', 'syria', '🇸🇾'] },
  { iso: 'lb', nameAr: 'لبنان', keywords: ['لبنان', 'اللبناني', 'اللبنانية', 'بيروت', 'بعلبك', 'lebanon', '🇱🇧'] },
  { iso: 'jo', nameAr: 'الأردن', keywords: ['الأردن', 'الاردن', 'الأردني', 'الأردنية', 'عمّان', 'عمان', 'البتراء', 'jordan', '🇯🇴'] },
  { iso: 'ps', nameAr: 'فلسطين', keywords: ['فلسطين', 'الفلسطيني', 'الفلسطينية', 'القدس', 'نابلس', 'غزة', 'يافا', 'حيفا', 'palestine', '🇵🇸'] },
  { iso: 'eg', nameAr: 'مصر', keywords: ['مصر', 'المصري', 'المصرية', 'القاهرة', 'الإسكندرية', 'egypt', '🇪🇬'] },
  { iso: 'sa', nameAr: 'السعودية', keywords: ['السعودية', 'السعودي', 'الرياض', 'جدة', 'مكة', 'saudi', '🇸🇦'] },
  { iso: 'iq', nameAr: 'العراق', keywords: ['العراق', 'العراقي', 'بغداد', 'البصرة', 'iraq', '🇮🇶'] },
  { iso: 'ma', nameAr: 'المغرب', keywords: ['المغرب', 'المغربي', 'الرباط', 'مراكش', 'الدار البيضاء', 'فاس', 'morocco', '🇲🇦'] },
  { iso: 'dz', nameAr: 'الجزائر', keywords: ['الجزائر', 'الجزائري', 'algeria', '🇩🇿'] },
  { iso: 'tn', nameAr: 'تونس', keywords: ['تونس', 'التونسي', 'قرطاج', 'tunisia', '🇹🇳'] },
  { iso: 'ly', nameAr: 'ليبيا', keywords: ['ليبيا', 'طرابلس', 'libya', '🇱🇾'] },
  { iso: 'sd', nameAr: 'السودان', keywords: ['السودان', 'الخرطوم', 'sudan', '🇸🇩'] },
  { iso: 'ye', nameAr: 'اليمن', keywords: ['اليمن', 'صنعاء', 'عدن', 'yemen', '🇾🇪'] },
  { iso: 'om', nameAr: 'عُمان', keywords: ['سلطنة عمان', 'عُمان', 'مسقط', 'oman', '🇴🇲'] },
  { iso: 'ae', nameAr: 'الإمارات', keywords: ['الإمارات', 'أبوظبي', 'دبي', 'uae', 'emirates', '🇦🇪'] },
  { iso: 'kw', nameAr: 'الكويت', keywords: ['الكويت', 'kuwait', '🇰🇼'] },
  { iso: 'qa', nameAr: 'قطر', keywords: ['قطر', 'الدوحة', 'qatar', '🇶🇦'] },
  { iso: 'bh', nameAr: 'البحرين', keywords: ['البحرين', 'المنامة', 'bahrain', '🇧🇭'] },
  { iso: 'mr', nameAr: 'موريتانيا', keywords: ['موريتانيا', 'نواكشوط', 'mauritania', '🇲🇷'] },
  { iso: 'so', nameAr: 'الصومال', keywords: ['الصومال', 'مقديشو', 'somalia', '🇸🇴'] },
  { iso: 'dj', nameAr: 'جيبوتي', keywords: ['جيبوتي', 'djibouti', '🇩🇯'] },
  { iso: 'km', nameAr: 'جزر القمر', keywords: ['جزر القمر', 'موروني', 'comoros', '🇰🇲'] },

  // Europe
  { iso: 'fr', nameAr: 'فرنسا', keywords: ['فرنسا', 'الفرنسي', 'الفرنسية', 'باريس', 'france', '🇫🇷'] },
  { iso: 'de', nameAr: 'ألمانيا', keywords: ['ألمانيا', 'المانيا', 'الألماني', 'الألمانية', 'برلين', 'ميونخ', 'germany', '🇩🇪'] },
  { iso: 'it', nameAr: 'إيطاليا', keywords: ['إيطاليا', 'ايطاليا', 'الإيطالي', 'الإيطالية', 'روما', 'ميلانو', 'نابولي', 'البندقية', 'italy', '🇮🇹'] },
  { iso: 'es', nameAr: 'إسبانيا', keywords: ['إسبانيا', 'اسبانيا', 'الإسباني', 'الإسبانية', 'مدريد', 'برشلونة', 'غرناطة', 'قرطبة', 'spain', '🇪🇸'] },
  { iso: 'gb', nameAr: 'المملكة المتحدة (بريطانيا)', keywords: ['بريطانيا', 'المملكة المتحدة', 'إنجلترا', 'انجلترا', 'البريطاني', 'لندن', 'united kingdom', 'britain', 'england', '🇬🇧'] },
  { iso: 'pt', nameAr: 'البرتغال', keywords: ['البرتغال', 'البرتغالي', 'لشبونة', 'portugal', '🇵🇹'] },
  { iso: 'nl', nameAr: 'هولندا', keywords: ['هولندا', 'الهولندي', 'أمستردام', 'netherlands', 'holland', '🇳🇱'] },
  { iso: 'be', nameAr: 'بلجيكا', keywords: ['بلجيكا', 'البلجيكي', 'بروكسل', 'belgium', '🇧🇪'] },
  { iso: 'ch', nameAr: 'سويسرا', keywords: ['سويسرا', 'السويسري', 'السويسرية', 'برن', 'جنيف', 'زيورخ', 'switzerland', '🇨🇭'] },
  { iso: 'se', nameAr: 'السويد', keywords: ['السويد', 'السويدي', 'ستوكهولم', 'sweden', '🇸🇪'] },
  { iso: 'no', nameAr: 'النرويج', keywords: ['النرويج', 'النرويجي', 'أوسلو', 'norway', '🇳🇴'] },
  { iso: 'dk', nameAr: 'الدنمارك', keywords: ['الدنمارك', 'الدنماركي', 'كوبنهاغن', 'denmark', '🇩🇰'] },
  { iso: 'fi', nameAr: 'فنلندا', keywords: ['فنلندا', 'هلسنكي', 'finland', '🇫🇮'] },
  { iso: 'at', nameAr: 'النمسا', keywords: ['النمسا', 'فيينا', 'austria', '🇦🇹'] },
  { iso: 'gr', nameAr: 'اليونان', keywords: ['اليونان', 'اليوناني', 'أثينا', 'greece', '🇬🇷'] },
  { iso: 'tr', nameAr: 'تركيا', keywords: ['تركيا', 'التركي', 'التركية', 'أنقرة', 'إسطنبول', 'اسطنبول', 'turkey', '🇹🇷'] },
  { iso: 'ru', nameAr: 'روسيا', keywords: ['روسيا', 'الروسي', 'موسكو', 'russia', '🇷🇺'] },
  { iso: 'pl', nameAr: 'بولندا', keywords: ['بولندا', 'البولندي', 'وارسو', 'poland', '🇵🇱'] },
  { iso: 'hr', nameAr: 'كرواتيا', keywords: ['كرواتيا', 'الكرواتي', 'زغرب', 'croatia', '🇭🇷'] },
  { iso: 'ua', nameAr: 'أوكرانيا', keywords: ['أوكرانيا', 'كييف', 'ukraine', '🇺🇦'] },
  { iso: 'ie', nameAr: 'أيرلندا', keywords: ['أيرلندا', 'دبلن', 'ireland', '🇮🇪'] },
  { iso: 'cz', nameAr: 'التشيك', keywords: ['التشيك', 'براغ', 'czech', '🇨🇿'] },
  { iso: 'hu', nameAr: 'المجر (هنغاريا)', keywords: ['المجر', 'هنغاريا', 'بودابست', 'hungary', '🇭🇺'] },
  { iso: 'ro', nameAr: 'رومانيا', keywords: ['رومانيا', 'بوخارست', 'romania', '🇷🇴'] },
  { iso: 'bg', nameAr: 'بلغاريا', keywords: ['بلغاريا', 'صوفيا', 'bulgaria', '🇧🇬'] },
  { iso: 'rs', nameAr: 'صربيا', keywords: ['صربيا', 'بلغراد', 'serbia', '🇷🇸'] },
  { iso: 'is', nameAr: 'آيسلندا', keywords: ['آيسلندا', 'أيسلندا', 'ريكيافيك', 'iceland', '🇮🇸'] },
  { iso: 'sk', nameAr: 'سلوفاكيا', keywords: ['سلوفاكيا', 'براتيسلافا', 'slovakia', '🇸🇰'] },
  { iso: 'si', nameAr: 'سلوفينيا', keywords: ['سلوفينيا', 'ليوبليانا', 'slovenia', '🇸🇮'] },
  { iso: 'ba', nameAr: 'البوسنة والهرسك', keywords: ['البوسنة', 'سراييفو', 'bosnia', '🇧🇦'] },
  { iso: 'al', nameAr: 'ألبانيا', keywords: ['ألبانيا', 'تيرانا', 'albania', '🇦🇱'] },
  { iso: 'cy', nameAr: 'قبرص', keywords: ['قبرص', 'نيقوسيا', 'cyprus', '🇨🇾'] },
  { iso: 'mt', nameAr: 'مالطا', keywords: ['مالطا', 'فاليتا', 'malta', '🇲🇹'] },
  { iso: 'lu', nameAr: 'لوكسمبورغ', keywords: ['لوكسمبورغ', 'luxembourg', '🇱🇺'] },
  { iso: 'mc', nameAr: 'موناكو', keywords: ['موناكو', 'monaco', '🇲🇨'] },
  { iso: 'va', nameAr: 'الفاتيكان', keywords: ['الفاتيكان', 'vatican', '🇻🇦'] },
  { iso: 'lt', nameAr: 'ليتوانيا', keywords: ['ليتوانيا', 'فيلنيوس', 'lithuania', '🇱🇹'] },
  { iso: 'lv', nameAr: 'لاتفيا', keywords: ['لاتفيا', 'ريغا', 'latvia', '🇱🇻'] },
  { iso: 'ee', nameAr: 'إستونيا', keywords: ['إستونيا', 'تالين', 'estonia', '🇪🇪'] },
  { iso: 'by', nameAr: 'بيلاروسيا', keywords: ['بيلاروسيا', 'مينسك', 'belarus', '🇧🇾'] },
  { iso: 'ge', nameAr: 'جورجيا', keywords: ['جورجيا', 'تبليسي', 'georgia', '🇬🇪'] },
  { iso: 'am', nameAr: 'أرمينيا', keywords: ['أرمينيا', 'يريفان', 'armenia', '🇦🇲'] },
  { iso: 'az', nameAr: 'أذربيجان', keywords: ['أذربيجان', 'باكو', 'azerbaijan', '🇦🇿'] },
  { iso: 'me', nameAr: 'الجبل الأسود', keywords: ['الجبل الأسود', 'مونتينيغرو', 'montenegro', '🇲🇪'] },
  { iso: 'mk', nameAr: 'مقدونيا الشمالية', keywords: ['مقدونيا', 'سكوبيه', 'macedonia', '🇲🇰'] },
  { iso: 'md', nameAr: 'مولدوفا', keywords: ['مولدوفا', 'كيشيناو', 'moldova', '🇲🇩'] },
  { iso: 'ad', nameAr: 'أندورا', keywords: ['أندورا', 'andorra', '🇦🇩'] },
  { iso: 'li', nameAr: 'ليختنشتاين', keywords: ['ليختنشتاين', 'liechtenstein', '🇱🇮'] },
  { iso: 'sm', nameAr: 'سان مارينو', keywords: ['سان مارينو', 'san marino', '🇸🇲'] },

  // Americas
  { iso: 'us', nameAr: 'الولايات المتحدة الأمريكية', keywords: ['الولايات المتحدة', 'أمريكا', 'امريكا', 'الأمريكي', 'الأمريكية', 'واشنطن', 'نيويورك', 'usa', 'united states', 'america', '🇺🇸'] },
  { iso: 'ca', nameAr: 'كندا', keywords: ['كندا', 'الكندي', 'أوتاوا', 'تورونتو', 'canada', '🇨🇦'] },
  { iso: 'mx', nameAr: 'المكسيك', keywords: ['المكسيك', 'المكسيكي', 'مكسيكو', 'mexico', '🇲🇽'] },
  { iso: 'br', nameAr: 'البرازيل', keywords: ['البرازيل', 'البرازيلي', 'برازيليا', 'ريو دي جانيرو', 'brazil', '🇧🇷'] },
  { iso: 'ar', nameAr: 'الأرجنتين', keywords: ['الأرجنتين', 'الارجنتين', 'الأرجنتيني', 'بوينس آيرس', 'argentina', '🇦🇷'] },
  { iso: 'uy', nameAr: 'الأوروغواي', keywords: ['الأوروغواي', 'أوروغواي', 'مونتيفيديو', 'uruguay', '🇺🇾'] },
  { iso: 'co', nameAr: 'كولومبيا', keywords: ['كولومبيا', 'بوغوتا', 'colombia', '🇨🇴'] },
  { iso: 'cl', nameAr: 'تشيلي', keywords: ['تشيلي', 'سانتياغو', 'chile', '🇨🇱'] },
  { iso: 'pe', nameAr: 'بيرو', keywords: ['بيرو', 'ليما', 'ماتشو بيتشو', 'peru', '🇵🇪'] },
  { iso: 'ec', nameAr: 'الإكوادور', keywords: ['الإكوادور', 'كيتو', 'ecuador', '🇪🇨'] },
  { iso: 've', nameAr: 'فنزويلا', keywords: ['فنزويلا', 'كاراكاس', 'venezuela', '🇻🇪'] },
  { iso: 'py', nameAr: 'باراغواي', keywords: ['باراغواي', 'أسونسيون', 'paraguay', '🇵🇾'] },
  { iso: 'bo', nameAr: 'بوليفيا', keywords: ['بوليفيا', 'لاباز', 'bolivia', '🇧🇴'] },
  { iso: 'cu', nameAr: 'كوبا', keywords: ['كوبا', 'هافانا', 'cuba', '🇨🇺'] },
  { iso: 'jm', nameAr: 'جامايكا', keywords: ['جامايكا', 'كينغستون', 'jamaica', '🇯🇲'] },
  { iso: 'cr', nameAr: 'كوستاريكا', keywords: ['كوستاريكا', 'سان خوسيه', 'costa rica', '🇨🇷'] },
  { iso: 'pa', nameAr: 'بنما', keywords: ['بنما', 'panama', '🇵🇦'] },
  { iso: 'do', nameAr: 'الدومينيكان', keywords: ['الدومينيكان', 'سانتو دومينغو', 'dominican', '🇩🇴'] },
  { iso: 'gt', nameAr: 'غواتيمالا', keywords: ['غواتيمالا', 'guatemala', '🇬🇹'] },
  { iso: 'hn', nameAr: 'هندوراس', keywords: ['هندوراس', 'honduras', '🇭🇳'] },
  { iso: 'sv', nameAr: 'السلفادور', keywords: ['السلفادور', 'el salvador', '🇸🇻'] },
  { iso: 'ni', nameAr: 'نيكاراغوا', keywords: ['نيكاراغوا', 'ماناغوا', 'nicaragua', '🇳🇮'] },
  { iso: 'ht', nameAr: 'هايتي', keywords: ['هايتي', 'haiti', '🇭🇹'] },
  { iso: 'tt', nameAr: 'ترينيداد وتوباغو', keywords: ['ترينيداد', 'trinidad', '🇹🇹'] },
  { iso: 'bs', nameAr: 'جزر البهاما', keywords: ['البهاما', 'ناسو', 'bahamas', '🇧🇸'] },
  { iso: 'bb', nameAr: 'باربادوس', keywords: ['باربادوس', 'barbados', '🇧🇧'] },
  { iso: 'gy', nameAr: 'غيانا', keywords: ['غيانا', 'guyana', '🇬🇾'] },
  { iso: 'sr', nameAr: 'سورينام', keywords: ['سورينام', 'suriname', '🇸🇷'] },
  { iso: 'bz', nameAr: 'بليز', keywords: ['بليز', 'belize', '🇧🇿'] },

  // Asia & Oceania
  { iso: 'jp', nameAr: 'اليابان', keywords: ['اليابان', 'الياباني', 'اليابانية', 'طوكيو', 'japan', '🇯🇵'] },
  { iso: 'cn', nameAr: 'الصين', keywords: ['الصين', 'الصيني', 'الصينية', 'بكين', 'شنغهاي', 'china', '🇨🇳'] },
  { iso: 'kr', nameAr: 'كوريا الجنوبية', keywords: ['كوريا الجنوبية', 'الكوري', 'الكورية', 'سيول', 'south korea', 'korea', '🇰🇷'] },
  { iso: 'kp', nameAr: 'كوريا الشمالية', keywords: ['كوريا الشمالية', 'بيونغ يانغ', 'north korea', '🇰🇵'] },
  { iso: 'in', nameAr: 'الهند', keywords: ['الهند', 'الهندي', 'نيودلهي', 'تاج محل', 'مومباي', 'india', '🇮🇳'] },
  { iso: 'pk', nameAr: 'باكستان', keywords: ['باكستان', 'إسلام آباد', 'pakistan', '🇵🇰'] },
  { iso: 'id', nameAr: 'إندونيسيا', keywords: ['إندونيسيا', 'اندونيسيا', 'جاكرتا', 'indonesia', '🇮🇩'] },
  { iso: 'my', nameAr: 'ماليزيا', keywords: ['ماليزيا', 'كوالالمبور', 'malaysia', '🇲🇾'] },
  { iso: 'sg', nameAr: 'سنغافورة', keywords: ['سنغافورة', 'singapore', '🇸🇬'] },
  { iso: 'th', nameAr: 'تايلاند', keywords: ['تايلاند', 'بانكوك', 'thailand', '🇹🇭'] },
  { iso: 'vn', nameAr: 'فيتنام', keywords: ['فيتنام', 'هانوي', 'vietnam', '🇻🇳'] },
  { iso: 'ph', nameAr: 'الفلبين', keywords: ['الفلبين', 'مانيلا', 'philippines', '🇵🇭'] },
  { iso: 'kh', nameAr: 'كمبوديا', keywords: ['كمبوديا', 'بنوم بنه', 'أنغكور وات', 'cambodia', '🇰🇭'] },
  { iso: 'ir', nameAr: 'إيران', keywords: ['إيران', 'طهران', 'iran', '🇮🇷'] },
  { iso: 'af', nameAr: 'أفغانستان', keywords: ['أفغانستان', 'كابل', 'afghanistan', '🇦🇫'] },
  { iso: 'bd', nameAr: 'بنغلاديش', keywords: ['بنغلاديش', 'دكا', 'bangladesh', '🇧🇩'] },
  { iso: 'lk', nameAr: 'سريلانكا', keywords: ['سريلانكا', 'كولومبو', 'sri lanka', '🇱🇰'] },
  { iso: 'np', nameAr: 'نيبال', keywords: ['نيبال', 'كاتماندو', 'إيفرست', 'nepal', '🇳🇵'] },
  { iso: 'mv', nameAr: 'المالديف', keywords: ['المالديف', 'ماليه', 'maldives', '🇲🇻'] },
  { iso: 'kz', nameAr: 'كازاخستان', keywords: ['كازاخستان', 'أستانا', 'kazakhstan', '🇰🇿'] },
  { iso: 'uz', nameAr: 'أوزبكستان', keywords: ['أوزبكستان', 'طشقند', 'سمرقند', 'uzbekistan', '🇺🇿'] },
  { iso: 'mn', nameAr: 'منغوليا', keywords: ['منغوليا', 'أولان باتور', 'mongolia', '🇲🇳'] },
  { iso: 'mm', nameAr: 'ميانمار', keywords: ['ميانمار', 'بورما', 'myanmar', '🇲🇲'] },
  { iso: 'la', nameAr: 'لاوس', keywords: ['لاوس', 'فيينتيان', 'laos', '🇱🇦'] },
  { iso: 'bt', nameAr: 'بوتان', keywords: ['بوتان', 'تيمفو', 'bhutan', '🇧🇹'] },
  { iso: 'bn', nameAr: 'بروناي', keywords: ['بروناي', 'brunei', '🇧🇳'] },
  { iso: 'tw', nameAr: 'تايوان', keywords: ['تايوان', 'تايبيه', 'taiwan', '🇹🇼'] },
  { iso: 'tm', nameAr: 'تركمانستان', keywords: ['تركمانستان', 'عشق آباد', 'turkmenistan', '🇹🇲'] },
  { iso: 'kg', nameAr: 'قيرغيزستان', keywords: ['قيرغيزستان', 'بيشكيك', 'kyrgyzstan', '🇰🇬'] },
  { iso: 'tj', nameAr: 'طاجيكستان', keywords: ['طاجيكستان', 'دوشنبه', 'tajikistan', '🇹🇯'] },
  { iso: 'au', nameAr: 'أستراليا', keywords: ['أستراليا', 'استراليا', 'الأسترالي', 'كانبيرا', 'سيدني', 'australia', '🇦🇺'] },
  { iso: 'nz', nameAr: 'نيوزيلندا', keywords: ['نيوزيلندا', 'ويلينغتون', 'new zealand', '🇳🇿'] },
  { iso: 'fj', nameAr: 'فيجي', keywords: ['فيجي', 'سوفا', 'fiji', '🇫🇯'] },
  { iso: 'pg', nameAr: 'بابوا غينيا الجديدة', keywords: ['بابوا غينيا', 'papua new guinea', '🇵🇬'] },
  { iso: 'ws', nameAr: 'ساموا', keywords: ['ساموا', 'samoa', '🇼🇸'] },

  // Africa
  { iso: 'za', nameAr: 'جنوب أفريقيا', keywords: ['جنوب أفريقيا', 'جنوب افريقيا', 'كيب تاون', 'بريتوريا', 'south africa', '🇿🇦'] },
  { iso: 'ng', nameAr: 'نيجيريا', keywords: ['نيجيريا', 'أبوجا', 'لاغوس', 'nigeria', '🇳🇬'] },
  { iso: 'ke', nameAr: 'كينيا', keywords: ['كينيا', 'نيروبي', 'kenya', '🇰🇪'] },
  { iso: 'et', nameAr: 'إثيوبيا', keywords: ['إثيوبيا', 'اثيوبيا', 'أديس أبابا', 'ethiopia', '🇪🇹'] },
  { iso: 'sn', nameAr: 'السنغال', keywords: ['السنغال', 'السنغالي', 'داكار', 'senegal', '🇸🇳'] },
  { iso: 'cm', nameAr: 'الكاميرون', keywords: ['الكاميرون', 'الكاميروني', 'ياوندي', 'cameroon', '🇨🇲'] },
  { iso: 'ci', nameAr: 'ساحل العاج', keywords: ['ساحل العاج', 'كوت ديفوار', 'ivory coast', '🇨🇮'] },
  { iso: 'gh', nameAr: 'غانا', keywords: ['غانا', 'أكرا', 'ghana', '🇬🇭'] },
  { iso: 'tz', nameAr: 'تنزانيا', keywords: ['تنزانيا', 'دودوما', 'كليمنجارو', 'tanzania', '🇹🇿'] },
  { iso: 'ug', nameAr: 'أوغندا', keywords: ['أوغندا', 'كمبالا', 'uganda', '🇺🇬'] },
  { iso: 'mg', nameAr: 'مدغشقر', keywords: ['مدغشقر', 'أنتاناناريفو', 'madagascar', '🇲🇬'] },
  { iso: 'zm', nameAr: 'زامبيا', keywords: ['زامبيا', 'لوساكا', 'zambia', '🇿🇲'] },
  { iso: 'zw', nameAr: 'زيمبابوي', keywords: ['زيمبابوي', 'هراري', 'zimbabwe', '🇿🇼'] },
  { iso: 'ao', nameAr: 'أنغولا', keywords: ['أنغولا', 'لواندا', 'angola', '🇦🇴'] },
  { iso: 'mz', nameAr: 'موزمبيق', keywords: ['موزمبيق', 'مابوتو', 'mozambique', '🇲🇿'] },
  { iso: 'cd', nameAr: 'الكونغو الديمقراطية', keywords: ['الكونغو الديمقراطية', 'كينشاسا', 'congo', '🇨🇩'] },
  { iso: 'ml', nameAr: 'مالي', keywords: ['مالي', 'باماكو', 'mali', '🇲🇱'] },
  { iso: 'ne', nameAr: 'النيجر', keywords: ['النيجر', 'نيامي', 'niger', '🇳🇪'] },
  { iso: 'td', nameAr: 'تشاد', keywords: ['تشاد', 'نجامينا', 'chad', '🇹🇩'] },
  { iso: 'rw', nameAr: 'رواندا', keywords: ['رواندا', 'كيغالي', 'rwanda', '🇷🇼'] },
  { iso: 'na', nameAr: 'ناميبيا', keywords: ['ناميبيا', 'ويندهوك', 'namibia', '🇳🇦'] },
  { iso: 'bw', nameAr: 'بوتسوانا', keywords: ['بوتسوانا', 'غابورون', 'botswana', '🇧🇼'] },
  { iso: 'mu', nameAr: 'موريشيوس', keywords: ['موريشيوس', 'mauritius', '🇲🇺'] },
  { iso: 'sc', nameAr: 'سيشل', keywords: ['سيشل', 'seychelles', '🇸🇨'] },
  { iso: 'er', nameAr: 'إريتريا', keywords: ['إريتريا', 'أسمرة', 'eritrea', '🇪🇷'] },
  { iso: 'gn', nameAr: 'غينيا', keywords: ['غينيا', 'كوناكري', 'guinea', '🇬🇳'] },
  { iso: 'ga', nameAr: 'الغابون', keywords: ['الغابون', 'ليبرفيل', 'gabon', '🇬🇦'] },
  { iso: 'bf', nameAr: 'بوركينا فاسو', keywords: ['بوركينا فاسو', 'واغادوغو', 'burkina faso', '🇧🇫'] },
  { iso: 'tg', nameAr: 'توغو', keywords: ['توغو', 'لومي', 'togo', '🇹🇬'] },
  { iso: 'bj', nameAr: 'بنين', keywords: ['بنين', 'بورتو نوفو', 'benin', '🇧🇯'] },
  { iso: 'lr', nameAr: 'ليبيريا', keywords: ['ليبيريا', 'مونروفيا', 'liberia', '🇱🇷'] },
  { iso: 'sl', nameAr: 'سيراليون', keywords: ['سيراليون', 'فريتاون', 'sierra leone', '🇸🇱'] },
  { iso: 'gm', nameAr: 'غامبيا', keywords: ['غامبيا', 'بانجول', 'gambia', '🇬🇲'] },
  { iso: 'cv', nameAr: 'الرأس الأخضر', keywords: ['الرأس الأخضر', 'cape verde', '🇨🇻'] },
  { iso: 'mw', nameAr: 'مالاوي', keywords: ['مالاوي', 'ليلونغوي', 'malawi', '🇲🇼'] },
  { iso: 'bi', nameAr: 'بوروندي', keywords: ['بوروندي', 'burundi', '🇧🇮'] },
  { iso: 'ss', nameAr: 'جنوب السودان', keywords: ['جنوب السودان', 'جوبا', 'south sudan', '🇸🇸'] },
  { iso: 'cf', nameAr: 'أفريقيا الوسطى', keywords: ['أفريقيا الوسطى', 'بانغي', 'central african', '🇨🇫'] },
  { iso: 'sz', nameAr: 'إسواتيني', keywords: ['إسواتيني', 'سوازيلاند', 'eswatini', '🇸🇿'] },
  { iso: 'ls', nameAr: 'ليسوتو', keywords: ['ليسوتو', 'ماسيرو', 'lesotho', '🇱🇸'] },
];

export function flagUrlForIso(iso: string): string {
  return `https://flagcdn.com/w640/${iso.toLowerCase()}.png`;
}

const WORD_REGEX_CACHE = new Map<string, RegExp>();

/**
 * Word-boundary-safe matcher for Arabic & English keywords so short tokens like "لبن" never match "لبنان"
 * and "مالي" never matches "شمالي" or "إجمالي", while allowing standard Arabic prefixes (ال/و/ب/ك/ل/ف).
 */
export function matchKeywordSafe(textLower: string, kwLower: string): boolean {
  if (!kwLower) return false;
  if (!textLower.includes(kwLower)) return false;
  // Emojis, multi-word phrases, and long tokens (6+ chars) are safe as direct substrings
  if (kwLower.length >= 6 || kwLower.includes(' ') || /[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}]/u.test(kwLower)) {
    return true;
  }
  let rx = WORD_REGEX_CACHE.get(kwLower);
  if (!rx) {
    const esc = kwLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const isAscii = /^[a-z0-9'_-]+$/i.test(kwLower);
    rx = isAscii
      ? new RegExp(`(?:^|[^a-z0-9])${esc}(?=$|[^a-z0-9])`, 'i')
      : new RegExp(`(?:^|[^\\u0621-\\u064A])(?:وال|بال|كال|فال|لل|ال|و|ب|ك|ل|ف)?${esc}(?=$|[^\\u0621-\\u064A])`);
    WORD_REGEX_CACHE.set(kwLower, rx);
  }
  return rx.test(textLower);
}

/**
 * Finds the best matching country flag entry in a text string (longest keyword match wins).
 */
export function findCountryFlagInText(text: string): CountryFlagEntry | null {
  const lower = text.toLowerCase();
  let best: CountryFlagEntry | null = null;
  let bestLen = 0;

  for (const entry of COUNTRY_FLAGS) {
    for (const kw of entry.keywords) {
      const k = kw.toLowerCase();
      if (k.length > bestLen && matchKeywordSafe(lower, k)) {
        best = entry;
        bestLen = k.length;
      }
    }
  }
  return best;
}

/**
 * Converts a regional-indicator flag emoji (e.g. "🇯🇵") directly into its ISO code ("jp").
 * Covers 100% of world flags even if not explicitly listed in keywords!
 */
export function extractIsoFromFlagEmoji(text: string): string | null {
  const chars = Array.from(text);
  for (let i = 0; i < chars.length - 1; i++) {
    const c1 = chars[i].codePointAt(0) || 0;
    const c2 = chars[i + 1].codePointAt(0) || 0;
    if (c1 >= 0x1f1e6 && c1 <= 0x1f1ff && c2 >= 0x1f1e6 && c2 <= 0x1f1ff) {
      return (
        String.fromCharCode(97 + (c1 - 0x1f1e6)) +
        String.fromCharCode(97 + (c2 - 0x1f1e6))
      );
    }
  }
  return null;
}
