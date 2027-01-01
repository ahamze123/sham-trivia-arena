import React, { useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import type { ActiveGameSession, CategoryDefinition, PointValue } from '../types/game';
import { TOTAL_BANK_QUESTIONS } from '../data/catalog';
import {
  clearPlayedQuestions,
  loadPlayedQuestionIds,
  loadReportedQuestions,
  restoreReportedQuestion,
} from '../utils/storage';
import { useEnglish } from '../utils/english';
import { LIFELINES } from '../data/lifelines';
import { LIFELINE_PIC, SHORT_HELP } from './GamePlayView';
import { PageTop, Pic, Sheet } from './ui';
import { soundEngine } from '../utils/sound';

/* ==================== MY GAMES ==================== */
export const MyGamesView: React.FC<{
  games: ActiveGameSession[];
  onResumeGame: (g: ActiveGameSession) => void;
  onDeleteGame: (id: string) => void;
  onStart: () => void;
  onOpenReports: () => void;
  onBack: () => void;
}> = ({ games, onResumeGame, onDeleteGame, onStart, onOpenReports, onBack }) => {
  const { tr, teamOf, english } = useEnglish();
  const [played, setPlayed] = useState(() => loadPlayedQuestionIds().length);
  const [asking, setAsking] = useState(false);
  const reported = loadReportedQuestions().length;

  return (
    <div>
      <PageTop title={tr('ألعابي')} onBack={onBack} />
      <main className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 py-3 safe-bottom">
        {games.length === 0 && (
          <div className="card p-6 text-center">
            <p className="mb-4 text-xl">{tr('ما في ألعاب محفوظة لسا.')}</p>
            <button type="button" className="key key-lamp" onClick={onStart}>{tr('ابدأ اللعب')}</button>
          </div>
        )}
        {games.map((g) => (
          <div key={g.id} className="card flex items-center gap-3 p-4 max-[379px]:gap-1.5 max-[379px]:p-3">
            <div className="min-w-0 flex-1 text-lg font-bold leading-snug max-[379px]:text-base">
              {g.teams.map((t) => (
                <p key={t.id} className="flex justify-between gap-2">
                  <span className="truncate">{teamOf(t.name)}</span>
                  <span className="tabular-nums">{t.score}</span>
                </p>
              ))}
              <p className="text-base font-medium text-[var(--soft)]">
                {new Date(g.updatedAt).toLocaleDateString(english ? 'en-GB' : 'ar-u-nu-latn', { day: 'numeric', month: 'long' })}
              </p>
            </div>
            <button type="button" className={`key ${g.completed ? '' : 'key-lamp'}`} onClick={() => { soundEngine.playClick(); onResumeGame(g); }}>
              {g.completed ? tr('النتيجة') : tr('كمّل')}
            </button>
            <button type="button" aria-label={tr('احذف اللعبة')} className="grid h-11 w-11 place-items-center text-[var(--soft)]" onClick={() => onDeleteGame(g.id)}>
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        ))}

        <section className="mt-2 grid gap-3">
          <p className="text-lg">
            {tr('لعبتوا {n} سؤال من {all}. السؤال اللي لعبتوه ما بيرجع قبل ما يخلصوا الجداد.', {
              n: played.toLocaleString('en'),
              all: TOTAL_BANK_QUESTIONS.toLocaleString('en'),
            })}
          </p>
          <div className="flex flex-wrap gap-3">
            {reported > 0 && (
              <button type="button" className="key" onClick={onOpenReports}>{tr('أسئلة فيها مشكلة')} ({reported})</button>
            )}
            {played > 0 && <button type="button" className="key" onClick={() => setAsking(true)}>{tr('ابدأ العدّ من جديد')}</button>}
          </div>
        </section>
      </main>
      {asking && (
        <Sheet title={tr('نبدأ من جديد؟')} onClose={() => setAsking(false)}>
          <p className="mb-5 text-lg">{tr('الأسئلة اللي لعبتوها ممكن ترجع تطلع.')}</p>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="key" onClick={() => setAsking(false)}>{tr('لا')}</button>
            <button type="button" className="key key-t2" onClick={() => { clearPlayedQuestions(); setPlayed(0); setAsking(false); }}>{tr('نعم')}</button>
          </div>
        </Sheet>
      )}
    </div>
  );
};

/* ==================== REPORTED QUESTIONS ==================== */
export const ReportsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { textOf, nameOf, tr, english } = useEnglish();
  const [list, setList] = useState(loadReportedQuestions);
  const [copied, setCopied] = useState(false);

  const send = async () => {
    const text = `أسئلة فيها مشكلة في ليالي الشام (${list.length}):\n\n${list
      .map((r, i) => `${i + 1}. [${r.category} ${r.points}] ${r.question}\nالجواب: ${r.answer}\n(${r.id})`)
      .join('\n\n')}`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <div>
      <PageTop title={tr('أسئلة فيها مشكلة')} onBack={onBack} />
      <main className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 py-3 safe-bottom">
        {list.length === 0 ? (
          <p className="card p-6 text-center text-xl">{tr('ما في ولا سؤال. إذا شفتوا سؤال غلط، اضغطوا «السؤال فيه مشكلة؟» تحته.')}</p>
        ) : (
          <>
            <p className="text-lg">{tr('هالأسئلة ما عاد تطلع باللعب.')}</p>
            <button type="button" className="key key-lamp key-big" onClick={send}>{copied ? tr('انتسخت، الصقها وين بدك') : tr('ابعت القائمة')}</button>
            {list.map((r) => (
              <div key={r.id} className="card grid gap-1 p-4 text-lg">
                <p className="text-base text-[var(--soft)]">{nameOf(r.id.split(':')[0], r.category)}{english ? ',' : '،'} {r.points}</p>
                <p className="whitespace-pre-line font-bold">{textOf(r).question}</p>
                <p className="whitespace-pre-line">{textOf(r).answer}</p>
                <button type="button" className="min-h-11 justify-self-start text-base underline underline-offset-4" onClick={() => setList(restoreReportedQuestion(r.id))}>
                  {tr('رجّعه للّعب')}
                </button>
              </div>
            ))}
          </>
        )}
      </main>
    </div>
  );
};

/* ==================== MY OWN QUESTIONS ==================== */
type Draft = { points: PointValue; question: string; answer: string; imageUrl?: string };
const emptyDrafts = (): Draft[] => ([200, 200, 400, 400, 600, 600] as PointValue[]).map((points) => ({ points, question: '', answer: '' }));

/** Phone photos are huge; keep them small enough to be saved on the device. */
function shrinkPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export const CustomCreatorView: React.FC<{
  customCategories: CategoryDefinition[];
  onSaveCategory: (c: CategoryDefinition) => void;
  onDeleteCategory: (id: string) => void;
  onPlay: () => void;
  onBack: () => void;
}> = ({ customCategories, onSaveCategory, onDeleteCategory, onPlay, onBack }) => {
  const { tr } = useEnglish();
  const [name, setName] = useState('');
  const [drafts, setDrafts] = useState<Draft[]>(emptyDrafts);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const edit = (i: number, patch: Partial<Draft>) => setDrafts((p) => p.map((d, j) => (j === i ? { ...d, ...patch } : d)));

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setMessage({ ok: false, text: tr('اكتب اسم الفئة أول شي.') });
    const missing = drafts.findIndex((d) => !d.question.trim() || !d.answer.trim());
    if (missing >= 0) return setMessage({ ok: false, text: tr('السؤال {n} ناقصه سؤال أو جواب.', { n: missing + 1 }) });
    const id = `custom-${Date.now()}`;
    try {
      onSaveCategory({
        id,
        name: name.trim(),
        group: 'فئاتي',
        description: '',
        country: 'CUSTOM',
        artKey: 'custom',
        isCustom: true,
        questions: drafts.map((d, i) => ({
          id: `${id}-q${i}`,
          points: d.points,
          question: d.question.trim(),
          answer: d.answer.trim(),
          imageUrl: d.imageUrl,
        })),
      });
    } catch {
      return setMessage({ ok: false, text: tr('ما في مساحة كافية على الجهاز. جرّب صور أقل.') });
    }
    soundEngine.playAwardPoints();
    setMessage({ ok: true, text: tr('انحفظت فئة «{name}». رح تلاقيها بأول القائمة لما تبدأوا اللعب.', { name: name.trim() }) });
    setName('');
    setDrafts(emptyDrafts());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <PageTop title={tr('أسئلتي')} onBack={onBack} />
      <main className="mx-auto max-w-2xl px-4 py-3 safe-bottom">
        {message && (
          <div role="status" className={`mb-4 rounded-2xl p-4 text-lg font-bold ${message.ok ? 'bg-[var(--t1-soft)] text-[var(--t1-text)]' : 'bg-[var(--t2-soft)] text-[var(--t2-text)]'}`}>
            {message.text}
            {message.ok && <button type="button" className="key key-lamp mt-3 w-full" onClick={onPlay}>{tr('ابدأ اللعب')}</button>}
          </div>
        )}
        {customCategories.length > 0 && (
          <div className="mb-5 grid gap-3">
            {customCategories.map((c) => (
              <div key={c.id} className="card flex items-center gap-3 p-3 ps-4">
                <Pic e="⭐" size={36} />
                <span className="flex-1 truncate text-lg font-bold">{c.name}</span>
                <button type="button" aria-label={tr('احذف {name}', { name: c.name })} className="grid h-11 w-11 place-items-center text-[var(--soft)]" onClick={() => onDeleteCategory(c.id)}>
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        )}
        <form onSubmit={save} className="grid gap-4">
          <p className="text-lg">{tr('اعملوا فئة من 6 أسئلة عن العيلة أو الأصحاب.')}</p>
          <input className="field" value={name} maxLength={28} onChange={(e) => setName(e.target.value)} placeholder={tr('اسم الفئة، مثلاً: أسرار العيلة')} aria-label={tr('اسم الفئة')} />
          {drafts.map((d, i) => (
            <fieldset key={i} className="card grid gap-3 p-4">
              <legend className="sr-only">{tr('سؤال {n}', { n: i + 1 })}</legend>
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[var(--blue)] px-3 py-0.5 text-lg font-extrabold text-white">{d.points}</span>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-base font-bold text-[var(--soft)]">
                  {d.imageUrl ? <img src={d.imageUrl} alt="" className="h-11 w-11 rounded-lg object-cover" /> : <ImagePlus className="h-6 w-6" />}
                  {d.imageUrl ? tr('غيّر الصورة') : tr('صورة')}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) shrinkPhoto(f).then((imageUrl) => edit(i, { imageUrl })).catch(() => setMessage({ ok: false, text: tr('ما قدرنا نفتح هالصورة. جرّب صورة ثانية.') }));
                    }}
                  />
                </label>
              </div>
              <input className="field" value={d.question} onChange={(e) => edit(i, { question: e.target.value })} placeholder={tr('السؤال')} aria-label={tr('سؤال {n}', { n: i + 1 })} />
              <input className="field" value={d.answer} onChange={(e) => edit(i, { answer: e.target.value })} placeholder={tr('الجواب')} aria-label={tr('جواب السؤال {n}', { n: i + 1 })} />
            </fieldset>
          ))}
          {message && !message.ok && <p className="text-lg font-bold text-[var(--t2-text)]">{message.text}</p>}
          <button type="submit" className="key key-lamp key-big">{tr('احفظ الفئة')}</button>
        </form>
      </main>
    </div>
  );
};

/* ==================== HOW TO PLAY ==================== */
const STEPS: Array<[string, string]> = [
  ['👥', 'انقسموا فريقين، وكل فريق يختار 3 فئات. باللعبة القصيرة بتختاروا 3 فئات مع بعض.'],
  ['🎯', 'كل دور، اختاروا سؤال من اللوحة: 200 سهل، 400 وسط، 600 صعب.'],
  ['⏰', 'معكم دقيقة، أو 30 أو 90 ثانية إذا اخترتوا. إذا غلطتوا، الفريق الثاني معه 10 ثواني.'],
  ['✅', 'اضغطوا «شوف الجواب»، وبعدها مين جاوب صح.'],
  ['🏆', 'لما تخلص اللوحة، الفريق صاحب أكتر نقاط بيفوز.'],
  ['📺', 'على التلفزيون: افتحوا اللعبة من متصفح التلفزيون أو من لابتوب موصول فيه، واضغطوا «وضع التلفزيون». أو اعرضوا شاشة الموبايل على التلفزيون واقلبوه بالعرض.'],
];

export const RulesView: React.FC<{ onStart: () => void; onBack: () => void }> = ({ onStart, onBack }) => {
  const { tr } = useEnglish();
  return (
    <div>
      <PageTop title={tr('كيف نلعب')} onBack={onBack} />
      <main className="mx-auto grid max-w-2xl grid-cols-1 gap-4 px-4 py-3 safe-bottom">
        <ul className="grid gap-3">
          {STEPS.map(([e, text]) => (
            <li key={e} className="card flex items-center gap-4 p-4 text-lg font-semibold">
              <Pic e={e} size={52} className="shrink-0" /> {tr(text)}
            </li>
          ))}
        </ul>
        <h2 className="mt-3 text-2xl font-extrabold">{tr('المساعدات')}</h2>
        <ul className="grid gap-3">
          {LIFELINES.map((l) => (
            <li key={l.id} className="card flex items-center gap-4 p-4 text-lg">
              <Pic e={LIFELINE_PIC[l.id]} size={52} className="shrink-0" />
              <span>
                <b className="block">{tr(l.name)}</b>
                {tr(SHORT_HELP[l.id])}
                {l.id === 'pit' ? tr('. اضغطوها من اللوحة قبل ما تختاروا السؤال.') : ''}
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className="key key-lamp key-big mt-2" onClick={onStart}>{tr('ابدأ اللعب')}</button>
      </main>
    </div>
  );
};
