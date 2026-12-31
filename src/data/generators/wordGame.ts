import type { PointValue, QuestionItem, WordKind, WordPuzzleItem } from '../../types/game';

/**
 * "إنسان حيوان جماد نبات": a few letters of each word are shown and the team completes it.
 * 200 = one word, 400 = two words, 600 = three words, each of a different kind.
 * Lists run from well-known words to rarer ones; every word is used once.
 */
const WORDS: Record<WordKind, string> = {
  إنسان: `أحمد فاطمة يوسف مريم خالد إبراهيم سليمان خديجة عائشة مصطفى
    محمود زينب طارق سارة ليلى حمزة نادية كريم إسماعيل جميلة مروان سميرة بلال عثمان وليد سلمى رانيا
    هشام فيصل باسل شيماء عدنان غسان هيثم ميساء جمانة قتيبة أسامة رقية حليمة زكريا تيسير ثريا صهيب معاوية لبنى رشيد بشرى`,
  حيوان: `تمساح زرافة أرنب سلحفاة عصفور فراشة حصان بطريق عنكبوت ببغاء كنغر
    ضفدع ثعلب غزال نعامة دولفين خروف سنجاب طاووس غوريلا أخطبوط خفاش دجاجة حمامة عقرب باندا كوالا جاموس
    قنفذ حرباء سحلية جرادة هدهد لقلق نورس شمبانزي راكون حلزون دعسوقة بلبل لبؤة فلامنغو يعسوب قندس كسلان فقمة ظربان بعوضة زرزور وطواط صرصور`,
  جماد: `كرسي مفتاح طاولة ثلاجة سيارة تلفاز حقيبة طائرة مصباح ملعقة قميص
    نافذة إبريق مرآة مكنسة وسادة غسالة مظلة شمعة دراجة صندوق مطرقة سجادة فانوس نظارة خزانة سفينة
    مسمار مروحة مسطرة ممحاة طنجرة بطانية ستارة حاسوب ميزان منشار بوصلة مجهر قارورة محفظة مكواة تلسكوب ميكروفون ولاعة مقلاة مزهرية رافعة منظار سلسلة دبوس`,
  نبات: `تفاح برتقال بطيخ ليمون زيتون فراولة طماطم نخلة بطاطا وردة
    نعناع خيار رمان مشمش أناناس باذنجان سبانخ بقدونس زعتر صبار ياسمين فستق مانجو ريحان ملفوف
    كزبرة صنوبر نرجس قرنبيط زنجبيل كستناء بابونج خيزران سنديان بندق يقطين أفوكادو قرنفل خزامى زعفران شمندر هندباء سمسم كمون كراوية أوركيد حلبة بلوط كمثرى`,
  بلاد: `لبنان سوريا فلسطين الأردن تركيا فرنسا المغرب اليابان السعودية العراق
    تونس الكويت الجزائر ألمانيا إيطاليا إسبانيا البرازيل الصين الهند كندا روسيا السودان اليونان المكسيك ليبيا
    الأرجنتين هولندا بلجيكا سويسرا السويد النرويج البرتغال إندونيسيا ماليزيا باكستان أستراليا نيجيريا الصومال البحرين الدنمارك فنلندا بولندا النمسا رومانيا أوكرانيا كولومبيا فنزويلا تايلاند سنغافورة إثيوبيا موريتانيا مدغشقر أيسلندا كرواتيا كازاخستان أذربيجان`,
};

const KINDS = Object.keys(WORDS) as WordKind[];
const TITLE = ['', 'كمّل الكلمة', 'كمّل الكلمتين', 'كمّل الكلمات الثلاث'];

/** Letters to show. "ال" is always free. Any other word that fits the boxes counts as right too. */
function lettersToShow(word: string, points: PointValue, seed: number): number[] {
  const n = [...word].length;
  const show = new Set<number>(word.startsWith('ال') && n > 4 ? [0, 1] : []);
  const free = show.size;
  const inner = n - free;
  const want = points === 200 ? Math.ceil(inner / 2) : points === 400 ? Math.max(2, Math.round(inner * 0.4)) : inner >= 7 ? 3 : 2;
  // Start from the first letter (easy, medium) or from any place (hard), then spread out evenly
  const start = points === 600 ? seed % 2 : 0;
  for (let i = 0; i < want; i++) show.add(free + ((start + Math.round((i * inner) / want)) % inner));
  return [...show].sort((a, b) => a - b);
}

export function generateWordGameQuestions(): QuestionItem[] {
  const lists = Object.fromEntries(KINDS.map((k) => [k, WORDS[k].trim().split(/\s+/)])) as Record<WordKind, string[]>;
  const out: QuestionItem[] = [];
  const next: Record<string, number> = Object.fromEntries(KINDS.map((k) => [k, 0]));

  const add = (points: PointValue, count: number, howMany: number) => {
    for (let q = 0; q < howMany; q++) {
      const words: WordPuzzleItem[] = [];
      for (let w = 0; w < count; w++) {
        const kind = KINDS[(q * count + w) % KINDS.length];
        const word = lists[kind][next[kind]];
        if (!word) return;
        next[kind]++;
        words.push({ kind, word, show: lettersToShow(word, points, q + w) });
      }
      out.push({
        id: `word-${points}-${words[0].word}`,
        points,
        question: TITLE[count],
        answer: words.map((x) => `${x.kind}: ${x.word}`).join('\n'),
        words,
      });
    }
  };
  add(200, 1, 50);
  add(400, 2, 38);
  add(600, 3, 40);
  return out;
}
