import React, { useState } from 'react';
import {
  Play,
  Trash2,
  Plus,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Image as ImageIcon,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import type { ActiveGameSession, CategoryDefinition, PointValue, QuestionItem } from '../types/game';
import { FAQ_ITEMS, TOTAL_BANK_QUESTIONS } from '../data/catalog';
import { clearPlayedQuestions, loadPlayedQuestionIds } from '../utils/storage';
import { LIFELINES, LifelineIconSvg } from './Icons';
import { CategoryArt } from './CategoryArt';
import { soundEngine } from '../utils/sound';

/* ============================================================================
 * 1. ألعابي (MY SAVED GAMES & HISTORY)
 * ========================================================================== */
interface MyGamesViewProps {
  games: ActiveGameSession[];
  onResumeGame: (game: ActiveGameSession) => void;
  onDeleteGame: (gameId: string) => void;
  onGoCreate: () => void;
}

export const MyGamesView: React.FC<MyGamesViewProps> = ({
  games,
  onResumeGame,
  onDeleteGame,
  onGoCreate,
}) => {
  const [playedCount, setPlayedCount] = useState<number>(() => loadPlayedQuestionIds().length);

  const handleResetHistory = () => {
    soundEngine.playClick();
    clearPlayedQuestions();
    setPlayedCount(0);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-black text-[#100a0a]">ألعابي المحفوظة</h1>
          <p className="text-sm text-[#707070] font-semibold mt-1">
            كل ألعابك تُحفظ تلقائياً على جهازك للعودة وإكمال التحدي في أي وقت
          </p>
        </div>
        <button
          onClick={onGoCreate}
          className="px-6 py-2.5 rounded-full sj-cta-gradient text-white font-black text-sm shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>إنشاء لعبة جديدة</span>
        </button>
      </div>

      {/* Non-Repeating Question Bank Stats Bar */}
      <div className="mb-8 p-4 sm:p-5 rounded-3xl bg-[#232333] text-white flex flex-wrap items-center justify-between gap-4 shadow-md">
        <div>
          <p className="text-xs font-bold text-[#ffbe27]">سجل منع تكرار الأسئلة التلقائي</p>
          <p className="text-base sm:text-lg font-black mt-0.5">
            تم لعب {playedCount.toLocaleString('ar-EG')} سؤال فريد من أصل{' '}
            {TOTAL_BANK_QUESTIONS.toLocaleString('ar-EG')} سؤال في البنك
          </p>
        </div>
        {playedCount > 0 && (
          <button
            onClick={handleResetHistory}
            className="px-4 py-2 rounded-full bg-white/15 hover:bg-[#a90000] text-white text-xs font-black cursor-pointer transition-colors"
          >
            تصفير سجل الأسئلة الملعبوة
          </button>
        )}
      </div>

      {games.length === 0 ? (
        <div className="bg-[#f4f5f7] rounded-[30px] p-12 text-center border border-gray-200">
          <div className="w-16 h-16 rounded-full bg-white mx-auto mb-4 flex items-center justify-center shadow-sm text-3xl">
            🎮
          </div>
          <h2 className="text-xl font-black text-[#100a0a] mb-2">لا توجد ألعاب محفوظة بعد</h2>
          <p className="text-sm text-[#707070] font-semibold mb-6">
            ابدأ أول لعبة لك الآن وستظهر هنا تلقائياً مع حفظ النقاط والفئات!
          </p>
          <button
            onClick={onGoCreate}
            className="px-8 py-3 rounded-full bg-[#ff7445] hover:bg-[#e55d2f] text-white font-black cursor-pointer"
          >
            ابدأ لعبتك الأولى
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {games.map((g) => {
            const played = g.tiles.filter((t) => t.played).length;
            const total = g.tiles.length;
            const pct = Math.round((played / Math.max(1, total)) * 100);
            const dateStr = new Date(g.updatedAt).toLocaleDateString('ar', {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={g.id}
                className="bg-white rounded-[26px] border-2 border-gray-200 hover:border-[#ff7445] p-5 shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black mb-1.5 ${
                          g.completed
                            ? 'bg-green-100 text-[#186a24]'
                            : 'bg-orange-100 text-[#ff7445]'
                        }`}
                      >
                        {g.completed ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> مكتملة
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" /> جارية ({played}/{total} سؤال)
                          </>
                        )}
                      </span>
                      <h3 className="text-xl font-black text-[#100a0a]">{g.name}</h3>
                      <p className="text-xs text-gray-400 font-bold mt-0.5">{dateStr}</p>
                    </div>

                    <button
                      onClick={() => onDeleteGame(g.id)}
                      className="p-2 rounded-full text-gray-400 hover:bg-red-50 hover:text-[#a90000] cursor-pointer"
                      title="حذف اللعبة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Teams Score Row */}
                  <div className="grid grid-cols-2 gap-2.5 my-4">
                    {g.teams.map((t) => (
                      <div
                        key={t.id}
                        className="bg-[#f4f5f7] rounded-2xl p-3 text-center border border-gray-200/70"
                      >
                        <p className="text-xs font-extrabold text-gray-600 truncate">{t.name}</p>
                        <p className="text-2xl font-black text-[#a90000] mt-0.5">{t.score}</p>
                      </div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden mb-4">
                    <div
                      className="h-full bg-gradient-to-l from-[#e61e25] to-[#ffbe27] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onResumeGame(g);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#a90000] hover:bg-[#880000] text-white font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{g.completed ? 'عرض النتيجة النهائية' : 'متابعة اللعب'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 2. صانع الأسئلة (CUSTOM CATEGORY & QUESTION CREATOR)
 * ========================================================================== */
interface CreatorViewProps {
  customCategories: CategoryDefinition[];
  onSaveCategory: (cat: CategoryDefinition) => void;
  onDeleteCategory: (catId: string) => void;
}

const ART_OPTIONS = [
  { key: 'custom', label: 'نجمة خاصة' },
  { key: 'bilad_sham', label: 'بلاد الشام' },
  { key: 'supermarket', label: 'سوبر ماركت' },
  { key: 'khammen_sot', label: 'خمّن الصوت' },
  { key: 'zoom', label: 'زوم' },
  { key: 'lawen', label: 'لوّن الصورة' },
  { key: 'waddeh', label: 'وضّح شوي' },
  { key: 'ibhas', label: 'ابحث شوي' },
  { key: 'jamad', label: 'جماد حيوان' },
  { key: 'lotr', label: 'سيد الخواتم' },
  { key: 'marvel', label: 'مارفل' },
  { key: 'arabic_lang', label: 'لغة عربية' },
  { key: 'english_lang', label: 'إنجليزي' },
  { key: 'football', label: 'كرة قدم' },
  { key: 'movies', label: 'أفلام' },
  { key: 'anime', label: 'أنمي' },
  { key: 'games', label: 'ألعاب' },
  { key: 'riddles', label: 'ألغاز' },
  { key: 'food', label: 'أكلات' },
];

function createEmptySixQuestions(): Array<{
  points: PointValue;
  question: string;
  answer: string;
  yearTolerance: string;
  imageUrl: string;
}> {
  return [
    { points: 200, question: '', answer: '', yearTolerance: '', imageUrl: '' },
    { points: 200, question: '', answer: '', yearTolerance: '', imageUrl: '' },
    { points: 400, question: '', answer: '', yearTolerance: '', imageUrl: '' },
    { points: 400, question: '', answer: '', yearTolerance: '', imageUrl: '' },
    { points: 600, question: '', answer: '', yearTolerance: '', imageUrl: '' },
    { points: 600, question: '', answer: '', yearTolerance: '', imageUrl: '' },
  ];
}

export const CustomCreatorView: React.FC<CreatorViewProps> = ({
  customCategories,
  onSaveCategory,
  onDeleteCategory,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [artKey, setArtKey] = useState('custom');
  const [drafts, setDrafts] = useState(createEmptySixQuestions);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (idx: number, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDrafts((prev) =>
          prev.map((d, i) => (i === idx ? { ...d, imageUrl: reader.result as string } : d))
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError('يرجى كتابة اسم الفئة.');
      return;
    }
    const invalid = drafts.find((d) => !d.question.trim() || !d.answer.trim());
    if (invalid) {
      setError('يرجى تعبئة جميع الأسئلة الستة وإجاباتها (٢٠٠، ٤٠٠، ٦٠٠ نقطة).');
      return;
    }

    const catId = `custom-${Date.now()}`;
    const questions: QuestionItem[] = drafts.map((d, idx) => ({
      id: `${catId}-q${idx}`,
      points: d.points,
      question: d.question.trim(),
      answer: d.answer.trim(),
      yearTolerance: d.yearTolerance.trim() || undefined,
      imageUrl: d.imageUrl || undefined,
    }));

    const cat: CategoryDefinition = {
      id: catId,
      name: name.trim(),
      group: 'فئاتي الخاصة ✨',
      description: description.trim() || 'فئة مخصصة من إنشاء اللاعبين',
      country: 'CUSTOM',
      artKey,
      accentColor: 'emerald',
      isCustom: true,
      questions,
    };

    soundEngine.playAwardPoints();
    onSaveCategory(cat);
    setName('');
    setDescription('');
    setDrafts(createEmptySixQuestions());
    setSavedBanner(`تم حفظ فئة "${cat.name}" بنجاح! يمكنك اختيارها الآن من صفحة "إنشاء لعبة".`);
    window.setTimeout(() => setSavedBanner(null), 5000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-green-100 text-[#1b804e] text-xs font-black mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>ميزة إضافية مجانية</span>
        </span>
        <h1 className="text-3xl font-black text-[#100a0a]">صانع الفئات والأسئلة الخاصة</h1>
        <p className="text-sm text-[#707070] font-semibold mt-1">
          اصنع فئة خاصة بأسئلة عائلتك أو أصدقائك في السهرة مع إمكانية إضافة صور!
        </p>
      </div>

      {savedBanner && (
        <div className="mb-6 p-4 rounded-2xl bg-green-50 border border-green-300 text-[#186a24] font-extrabold text-center animate-sj-pop">
          ✅ {savedBanner}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="bg-[#f4f5f7] rounded-[30px] p-6 sm:p-8 border border-gray-200 mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-black text-[#100a0a] mb-1.5">اسم الفئة *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثلاً: أسرار أصحابنا، ذكريات العائلة..."
              className="w-full py-2.5 px-4 rounded-full bg-white border border-gray-300 font-bold text-sm focus:outline-none focus:border-[#1b804e]"
            />
          </div>
          <div>
            <label className="block text-sm font-black text-[#100a0a] mb-1.5">وصف مختصر</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="وصف يظهر عند الضغط على زر (i)"
              className="w-full py-2.5 px-4 rounded-full bg-white border border-gray-300 font-bold text-sm focus:outline-none focus:border-[#1b804e]"
            />
          </div>
        </div>

        {/* Artwork Picker */}
        <div className="mb-6">
          <label className="block text-sm font-black text-[#100a0a] mb-2">اختر أيقونة الفئة</label>
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
            {ART_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setArtKey(opt.key)}
                className={`shrink-0 w-20 rounded-2xl overflow-hidden border-2 cursor-pointer transition-all ${
                  artKey === opt.key ? 'border-[#1b804e] scale-105 shadow-md' : 'border-transparent opacity-75'
                }`}
              >
                <div className="h-14 bg-[#cfe2f3]">
                  <CategoryArt artKey={opt.key} className="w-full h-full object-cover" />
                </div>
                <div className="bg-white py-1 text-[10px] font-extrabold text-center">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 6 Tiered Questions */}
        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-black text-[#100a0a]">الأسئلة الستة (٢×٢٠٠، ٢×٤٠٠، ٢×٦٠٠)</h3>
          {drafts.map((d, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#232333] text-white text-xs font-black">
                  سؤال #{idx + 1} • {d.points} نقطة
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={d.yearTolerance}
                    onChange={(e) =>
                      setDrafts((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, yearTolerance: e.target.value } : x))
                      )
                    }
                    placeholder="سماحية سنة (اختياري)"
                    className="py-1 px-3 rounded-full border border-gray-200 text-xs font-bold w-36 focus:outline-none focus:border-[#ff7445]"
                  />
                  <label className="px-3 py-1 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold flex items-center gap-1 cursor-pointer">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{d.imageUrl ? 'تغيير الصورة ✓' : 'إرفاق صورة'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(idx, e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={d.question}
                  onChange={(e) =>
                    setDrafts((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, question: e.target.value } : x))
                    )
                  }
                  placeholder="نص السؤال..."
                  className="py-2 px-4 rounded-xl border border-gray-300 font-bold text-sm focus:outline-none focus:border-[#ff7445]"
                />
                <input
                  type="text"
                  value={d.answer}
                  onChange={(e) =>
                    setDrafts((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, answer: e.target.value } : x))
                    )
                  }
                  placeholder="الإجابة الصحيحة..."
                  className="py-2 px-4 rounded-xl border border-gray-300 font-bold text-sm focus:outline-none focus:border-[#1b804e]"
                />
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-[#a90000] text-sm font-bold text-center">
            {error}
          </div>
        )}

        <div className="text-center">
          <button
            type="submit"
            className="px-12 py-3.5 rounded-full bg-[#1b804e] hover:bg-[#14653d] text-white font-black text-base shadow-lg cursor-pointer transition-transform hover:scale-105"
          >
            حفظ الفئة وإضافتها للعبة
          </button>
        </div>
      </form>

      {/* Saved Custom Categories List */}
      {customCategories.length > 0 && (
        <div>
          <h2 className="text-2xl font-black text-[#100a0a] mb-4">
            فئاتي المحفوظة ({customCategories.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {customCategories.map((cat) => (
              <div key={cat.id} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative">
                <div className="aspect-[4/3] bg-[#d1fae5]">
                  <CategoryArt artKey={cat.artKey} className="w-full h-full object-cover" />
                </div>
                <div className="bg-[#1b804e] text-white py-2 px-3 flex items-center justify-between">
                  <span className="font-black text-sm truncate">{cat.name}</span>
                  <button
                    onClick={() => onDeleteCategory(cat.id)}
                    className="text-white/80 hover:text-white cursor-pointer"
                    title="حذف الفئة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. طريقة اللعب ووسائل المساعدة والأسئلة الشائعة (RULES, LIFELINES & FAQ)
 * ========================================================================== */
export const RulesAndFaqView: React.FC<{ onStartPlay: () => void }> = ({ onStartPlay }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Intro Banner */}
      <section className="sj-hero-gradient rounded-[34px] p-8 sm:p-12 text-white text-center shadow-lg">
        <h1 className="text-3xl sm:text-5xl font-black mb-3">الجواب عليك، و السؤال علينا</h1>
        <p className="text-base sm:text-xl font-bold text-white/95 max-w-2xl mx-auto mb-6">
          لعبة أسئلة جماعية ممتعة لسهرات الأصدقاء والعائلة — ٦ فئات، ٣٦ سؤال بمستويات ٢٠٠ و٤٠٠ و٦٠٠ نقطة، مع ٣ وسائل مساعدة تزيد الحماس!
        </p>
        <button
          onClick={onStartPlay}
          className="px-10 py-3.5 rounded-full bg-white text-[#a90000] hover:bg-gray-100 font-black text-lg shadow-md cursor-pointer transition-transform hover:scale-105"
        >
          ابدأ لعبتك الآن
        </button>
      </section>

      {/* Official 5 Lifelines Showcase (Exact seenjeemkw.com Homepage Section!) */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-black text-[#100a0a] mb-2">وسائل المساعدة</h2>
          <p className="text-sm sm:text-base text-[#707070] font-semibold">
            يختار كل فريق ٣ من أصل ٥ وسائل مساعدة قبل بداية اللعبة لاستخدامها بذكاء في اللحظات الحاسمة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {LIFELINES.map((ll) => (
            <div
              key={ll.id}
              className="relative bg-[#f4f5f7] rounded-[26px] p-5 text-center flex flex-col items-center justify-between border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow"
            >
              {ll.isNew && (
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#e61e25] text-white text-[11px] font-black">
                  جديد
                </span>
              )}
              <div className="flex flex-col items-center">
                <div
                  className="w-16 h-16 rounded-full bg-white border-[3px] flex items-center justify-center shadow-sm mb-3 mt-2"
                  style={{ borderColor: ll.color }}
                >
                  <LifelineIconSvg id={ll.id} className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-[#100a0a] mb-2">{ll.name}</h3>
                <p className="text-xs sm:text-sm font-bold text-[#555050] leading-relaxed mb-4">
                  {ll.description}
                </p>
              </div>
              <span
                className={`w-full py-1.5 px-3 rounded-full text-[11px] font-extrabold text-white ${
                  ll.timing === 'before' ? 'bg-[#ff7445]' : 'bg-[#232333]'
                }`}
              >
                {ll.timingLabel}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Official FAQ Accordion */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-black text-center text-[#100a0a] mb-6">الأسئلة الشائعة</h2>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs"
              >
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setOpenFaq(isOpen ? null : idx);
                  }}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-right font-black text-sm sm:text-base text-[#100a0a] hover:bg-gray-50 cursor-pointer"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#a90000] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm font-bold text-[#555050] leading-relaxed border-t border-gray-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
