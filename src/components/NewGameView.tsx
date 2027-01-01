import React, { useMemo, useState } from 'react';
import { ChevronDown, Heart, Search, X } from 'lucide-react';
import type { CategoryDefinition, CountryFilter, GameLevel, GameModeTab, LifelineId, QuestionSeconds } from '../types/game';
import { CategoryPic, PageTop, Pic, Sheet } from './ui';
import { useEnglish } from '../utils/english';
import { LIFELINES } from '../data/lifelines';
import { LIFELINE_PIC, SHORT_HELP, shortName } from './GamePlayView';
import { shuffle } from '../data/catalog';
import { loadLevel, loadSeconds, loadShortGame, loadTeamNames, saveLevel, saveSeconds, saveShortGame, saveTeamNames } from '../utils/storage';
import { soundEngine } from '../utils/sound';

export interface StartGameParams {
  gameName: string;
  categories: CategoryDefinition[];
  categoryOwners: Record<string, 0 | 1>;
  team1Name: string;
  team2Name: string;
  team1Lifelines: LifelineId[];
  team2Lifelines: LifelineId[];
  team1Players: string[];
  team2Players: string[];
  modeSource: GameModeTab;
  level: GameLevel;
  seconds: QuestionSeconds;
}

export const DEFAULT_TEAMS: [string, string] = ['فريق الياسمين', 'فريق الأرز'];
const DEFAULT_LIFELINES: LifelineId[] = ['two_answers', 'call_friend', 'pit'];
const PER_TEAM = 3;
const LEVELS: Array<{ id: GameLevel; label: string }> = [
  { id: 'easy', label: 'سهلة' },
  { id: 'medium', label: 'وسط' },
  { id: 'hard', label: 'صعبة' },
];
const SECONDS: QuestionSeconds[] = [30, 60, 90];

type Filter = CountryFilter | 'FAV';
const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'ALL', label: 'الكل' },
  { id: 'SHAM', label: 'بلاد الشام' },
  { id: 'CHALLENGE', label: 'صور وأصوات' },
  { id: 'ENTERTAINMENT', label: 'أفلام ومسلسلات' },
  { id: 'KIDS', label: 'للصغار' },
  { id: 'BRAIN', label: 'ألغاز' },
  { id: 'LANG', label: 'لغات' },
  { id: 'GAMING', label: 'ألعاب وأنمي' },
  { id: 'WORLD', label: 'دول وأعلام' },
  { id: 'ISLAMIC', label: 'إسلامي' },
  { id: 'FUN', label: 'منوعات' },
  { id: 'SPORTS', label: 'رياضة' },
];
const AGES = ['6 - 8 سنوات', '9 - 10 سنوات', '6 - 10 سنوات'] as const;

/** Team names and, tucked away, the helps and the player split. Shared by every kind of game. */
export const TeamsSheet: React.FC<{
  title: string;
  /** Ready-made games have fixed questions, so they show no level choice */
  withLevel?: boolean;
  onClose: () => void;
  onStart: (p: Pick<StartGameParams, 'team1Name' | 'team2Name' | 'team1Lifelines' | 'team2Lifelines' | 'team1Players' | 'team2Players' | 'level' | 'seconds'>) => void;
}> = ({ title, withLevel, onClose, onStart }) => {
  const { tr, teamOf, english } = useEnglish();
  const [level, setLevel] = useState<GameLevel>(loadLevel);
  const [seconds, setSeconds] = useState<QuestionSeconds>(loadSeconds);
  const [names, setNames] = useState<[string, string]>(loadTeamNames);
  const [helps, setHelps] = useState<[LifelineId[], LifelineId[]]>([DEFAULT_LIFELINES, DEFAULT_LIFELINES]);
  const [open, setOpen] = useState<null | 'helps' | 'players'>(null);
  const [players, setPlayers] = useState('');
  const [split, setSplit] = useState<[string[], string[]] | null>(null);

  const setName = (i: 0 | 1, v: string) => setNames((p) => (i === 0 ? [v, p[1]] : [p[0], v]));
  const toggleHelp = (team: 0 | 1, id: LifelineId) => {
    soundEngine.playClick();
    setHelps((prev) => {
      const next: [LifelineId[], LifelineId[]] = [[...prev[0]], [...prev[1]]];
      const list = next[team];
      if (list.includes(id)) next[team] = list.filter((x) => x !== id);
      else next[team] = [...list, id].slice(-3);
      return next;
    });
  };
  const splitPlayers = () => {
    const list = shuffle(players.split(/[\n،,]+/).map((n) => n.trim()).filter(Boolean));
    if (list.length < 2) return;
    soundEngine.playAwardPoints();
    const mid = Math.ceil(list.length / 2);
    setSplit([list.slice(0, mid), list.slice(mid)]);
  };
  const start = () => {
    soundEngine.playAwardPoints();
    saveTeamNames([names[0].trim(), names[1].trim()]);
    if (withLevel) saveLevel(level);
    saveSeconds(seconds);
    // Fewer than three picked: fill up with the usual ones
    const full = (l: LifelineId[]) => [...new Set([...l, ...DEFAULT_LIFELINES, ...LIFELINES.map((x) => x.id)])].slice(0, 3);
    onStart({
      team1Name: names[0].trim() || DEFAULT_TEAMS[0],
      team2Name: names[1].trim() || DEFAULT_TEAMS[1],
      team1Lifelines: full(helps[0]),
      team2Lifelines: full(helps[1]),
      team1Players: split?.[0] || [],
      team2Players: split?.[1] || [],
      level,
      seconds,
    });
  };

  return (
    <Sheet title={title} onClose={onClose}>
      <div className="teams-grid grid gap-4">
        {([0, 1] as const).map((i) => (
          <label key={i} className="block">
            <span className={`mb-1 inline-block rounded-xl px-3 py-0.5 text-base font-bold text-white ${i === 0 ? 'bg-[var(--t1)]' : 'bg-[var(--t2)]'}`}>
              {i === 0 ? tr('الفريق الأول') : tr('الفريق الثاني')}
            </span>
            <input className="field" value={names[i]} maxLength={22} onChange={(e) => setName(i, e.target.value)} placeholder={teamOf(DEFAULT_TEAMS[i])} />
            {split && <span className="mt-1 block text-base text-[var(--soft)]">{split[i].join(english ? ', ' : '، ')}</span>}
          </label>
        ))}

        {withLevel && (
          <div role="group" aria-label={tr('الأسئلة')} className="flex items-center gap-2">
            <span className="w-14 text-base font-bold">{tr('الأسئلة')}</span>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {LEVELS.map((l) => (
                <button key={l.id} type="button" className="chip level" aria-pressed={level === l.id} onClick={() => { soundEngine.playClick(); setLevel(l.id); }}>
                  {tr(l.label)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div role="group" aria-label={tr('وقت السؤال')} className={`flex items-center gap-2 ${withLevel ? '' : 'wide'}`}>
          <span className="w-14 text-base font-bold">{tr('الوقت')}</span>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {SECONDS.map((n) => (
              <button key={n} type="button" className="chip level" aria-pressed={seconds === n} onClick={() => { soundEngine.playClick(); setSeconds(n); }}>
                {tr('{n} ثانية', { n })}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="wide key key-lamp key-big" onClick={start}>{tr('يلا نبدأ')}</button>

        <div className="wide grid grid-cols-2 gap-3">
          {([['helps', tr('المساعدات')], ['players', tr('قسّم اللاعبين')]] as const).map(([id, label]) => (
            <button key={id} type="button" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)} className="flex min-h-11 items-center justify-center gap-1 text-base font-bold text-[var(--soft)]">
              {label} <ChevronDown className={`h-5 w-5 transition-transform ${open === id ? 'rotate-180' : ''}`} />
            </button>
          ))}
        </div>

        {open === 'helps' && (
          <div className="wide grid gap-3">
            <p className="text-base">{tr('كل فريق إله 3 مساعدات:')}</p>
            {LIFELINES.map((l) => (
              <div key={l.id} className="card flex items-center gap-3 p-3">
                <Pic e={LIFELINE_PIC[l.id]} size={38} />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block font-bold">{tr(l.name)}</span>
                  <span className="block text-sm text-[var(--soft)]">{tr(SHORT_HELP[l.id])}</span>
                </span>
                {([0, 1] as const).map((t) => {
                  const on = helps[t].includes(l.id);
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${tr(l.name)}: ${t === 0 ? tr('الفريق الأول') : tr('الفريق الثاني')}`}
                      onClick={() => toggleHelp(t, l.id)}
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 text-lg font-extrabold ${
                        t === 0 ? 'border-[var(--t1)]' : 'border-[var(--t2)]'
                      } ${on ? (t === 0 ? 'bg-[var(--t1)] text-white' : 'bg-[var(--t2)] text-white') : 'text-transparent'}`}
                    >
                      ✓
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {open === 'players' && (
          <div className="wide grid gap-3">
            <textarea className="field" rows={3} value={players} onChange={(e) => setPlayers(e.target.value)} placeholder={tr('اكتب الأسماء وبينها فاصلة: عمر، ليلى، سامي، رنا')} aria-label={tr('أسماء اللاعبين')} />
            <button type="button" className="key" onClick={splitPlayers}><Pic e="🎲" size={28} /> {tr('قسّمنا فريقين')}</button>
          </div>
        )}
      </div>
    </Sheet>
  );
};

export const NewGameView: React.FC<{
  mode: 'classic' | 'kids' | 'sham';
  categories: CategoryDefinition[];
  initialSelectedIds?: string[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onStartGame: (p: StartGameParams) => void;
  onBack: () => void;
}> = ({ mode, categories, initialSelectedIds = [], favorites, onToggleFavorite, onStartGame, onBack }) => {
  // The short game: 3 categories that both teams pick together, 18 questions
  const [short, setShort] = useState(() => initialSelectedIds.length === 0 && loadShortGame());
  const size = short ? 3 : PER_TEAM * 2;
  const [picked, setPicked] = useState<[string[], string[]]>([initialSelectedIds.slice(0, 3), initialSelectedIds.slice(3, 6)]);
  const { nameOf, tr, teamOf, english } = useEnglish();
  const [filter, setFilter] = useState<Filter>('ALL');
  const [age, setAge] = useState<string>('ALL');
  const [search, setSearch] = useState<string | null>(null);
  const [teamsOpen, setTeamsOpen] = useState(false);

  const count = picked[0].length + picked[1].length;
  const full = count === size;
  const team: 0 | 1 = short || picked[0].length < PER_TEAM ? 0 : 1;
  const names = useMemo(() => {
    const saved = loadTeamNames();
    return [saved[0] || DEFAULT_TEAMS[0], saved[1] || DEFAULT_TEAMS[1]];
  }, []);
  const byId = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);

  const shown = useMemo(() => {
    const q = (search || '').trim().toLowerCase();
    return categories.filter((c) => {
      if (q) return `${c.name} ${nameOf(c.id, c.name)} ${c.group}`.toLowerCase().includes(q);
      if (mode === 'kids') return age === 'ALL' || c.kidsAgeGroup === age;
      if (filter === 'ALL') return true;
      if (filter === 'FAV') return favorites.includes(c.id);
      if (filter === 'CUSTOM') return Boolean(c.isCustom);
      if (filter === 'KIDS') return Boolean(c.isKids);
      return c.country === filter;
    });
  }, [categories, search, mode, age, filter, favorites, nameOf]);

  const toggle = (id: string) => {
    const owner = picked[0].includes(id) ? 0 : picked[1].includes(id) ? 1 : null;
    if (owner !== null) {
      soundEngine.playClick();
      setPicked((p) => [p[0].filter((x) => x !== id), p[1].filter((x) => x !== id)]);
    } else if (!full) {
      soundEngine.playSelectTile();
      setPicked((p) => (team === 0 ? [[...p[0], id], p[1]] : [p[0], [...p[1], id]]));
    }
  };

  const changeLength = (toShort: boolean) => {
    if (toShort === short) return;
    soundEngine.playClick();
    setShort(toShort);
    saveShortGame(toShort);
    if (toShort) setPicked((p) => [[...p[0], ...p[1]].slice(0, 3), []]);
  };

  /** Fills the empty places only, so picks already made stay. */
  const surprise = () => {
    soundEngine.playAwardPoints();
    const taken = new Set([...picked[0], ...picked[1]]);
    const enOnly = new Set(['english-lang', 'kalimat-english', 'brain-teasers-en']);
    const free = (list: CategoryDefinition[]) =>
      list.filter((c) => !taken.has(c.id) && (english || !enOnly.has(c.id)));
    const pool = free(shown).length >= size - count ? free(shown) : free(categories);
    const extra = shuffle(pool).map((c) => c.id);
    const first = [...picked[0]];
    while (first.length < PER_TEAM && extra.length) first.push(extra.pop()!);
    const second = [...picked[1]];
    while (!short && second.length < PER_TEAM && extra.length) second.push(extra.pop()!);
    setPicked([first, second]);
  };

  const chips: Array<{ id: Filter; label: string }> = [
    ...FILTERS.slice(0, 1),
    ...(favorites.length ? [{ id: 'FAV' as const, label: 'المفضلة' }] : []),
    ...(categories.some((c) => c.isCustom) ? [{ id: 'CUSTOM' as const, label: 'فئاتي' }] : []),
    ...FILTERS.slice(1),
  ];

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <PageTop title={tr('اختاروا {n} فئات', { n: size })} onBack={onBack}>
        <button type="button" className="key key-round" aria-label={tr('ابحث')} onClick={() => setSearch(search === null ? '' : null)}>
          {search === null ? <Search className="h-6 w-6" /> : <X className="h-6 w-6" />}
        </button>
      </PageTop>
      <div role="group" aria-label={tr('طول اللعبة')} className="lang-switch mx-auto mb-2">
        <button type="button" aria-pressed={!short} onClick={() => changeLength(false)}>{tr('كاملة: 36 سؤال')}</button>
        <button type="button" aria-pressed={short} onClick={() => changeLength(true)}>{tr('قصيرة: 18 سؤال')}</button>
      </div>

      <div className="pick-top sticky top-0 z-20 bg-[var(--bg)] pb-3 pt-1">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 px-4">
          {(short ? [0 as const] : [0 as const, 1 as const]).map((t) => (
            <div
              key={t}
              className={`rounded-2xl p-2 text-center text-white ${short ? 'col-span-2 bg-[var(--blue)]' : t === 0 ? 'bg-[var(--t1)]' : 'bg-[var(--t2)]'} ${
                !full && team === t ? 'ring-4 ring-[var(--lamp)]' : full ? '' : 'opacity-60'
              }`}
            >
              <p className="truncate text-base font-bold">{short ? tr('اختاروا مع بعض') : teamOf(names[t])}</p>
              <div className="mt-1 flex justify-center gap-2">
                {[0, 1, 2].map((i) => {
                  const c = byId.get(picked[t][i] || '');
                  return c ? (
                    <button key={i} type="button" onClick={() => toggle(c.id)} aria-label={tr('شيل {name}', { name: nameOf(c.id, c.name) })} className="pop grid h-11 w-11 place-items-center rounded-xl bg-white">
                      <CategoryPic category={c} size={36} />
                    </button>
                  ) : (
                    <span key={i} className="h-11 w-11 rounded-xl border-2 border-dashed border-white/60" />
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {search !== null ? (
          <div className="mx-auto mt-3 max-w-4xl px-4">
            <input autoFocus className="field" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={tr('اسم الفئة')} aria-label={tr('ابحث عن فئة')} />
          </div>
        ) : (
          <div className="no-bar mx-auto mt-3 flex max-w-4xl gap-2 overflow-x-auto px-4">
            {mode === 'kids'
              ? ['ALL', ...AGES].map((a) => (
                  <button key={a} type="button" className="chip" aria-pressed={age === a} onClick={() => setAge(a)}>
                    {a === 'ALL' ? tr('الكل') : tr(a)}
                  </button>
                ))
              : chips.map((f) => (
                  <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                    {tr(f.label)}
                  </button>
                ))}
          </div>
        )}
      </div>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-4 pt-2">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {shown.map((c) => {
            const owner = picked[0].includes(c.id) ? 0 : picked[1].includes(c.id) ? 1 : null;
            const fav = favorites.includes(c.id);
            return (
              <div key={c.id} className="relative">
                <button
                  type="button"
                  data-cat={c.id}
                  aria-pressed={owner !== null}
                  disabled={full && owner === null}
                  onClick={() => toggle(c.id)}
                  className={`key !flex h-full w-full flex-col !justify-start !gap-1.5 !px-1.5 !pb-2.5 !pt-3.5 text-center ${owner === 0 ? (short ? 'key-blue' : 'key-t1') : owner === 1 ? 'key-t2' : ''}`}
                >
                  <CategoryPic category={c} size={62} />
                  <span className="grid min-h-11 place-items-center text-base font-bold leading-tight">{shortName(nameOf(c.id, c.name))}</span>
                </button>
                {(owner !== null || fav) && (
                  <button
                    type="button"
                    aria-label={tr(fav ? 'شيل {name} من المفضلة' : 'ضيف {name} للمفضلة', { name: nameOf(c.id, c.name) })}
                    aria-pressed={fav}
                    onClick={() => onToggleFavorite(c.id)}
                    className="absolute end-0 top-0 grid h-11 w-11 place-items-center"
                  >
                    <Heart className={`h-5 w-5 ${owner !== null ? 'text-white' : 'text-[var(--t2)]'} ${fav ? 'fill-current' : ''}`} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
        {shown.length === 0 && <p className="py-10 text-center text-xl">{tr('ما لقينا فئة بهالاسم. جرّب كلمة ثانية.')}</p>}
      </main>

      <footer className="sticky bottom-0 z-20 bg-[var(--bg)] px-4 pt-3 safe-bottom">
        <div className="mx-auto max-w-md">
          {full ? (
            <button type="button" className="key key-lamp key-big w-full" onClick={() => { soundEngine.playClick(); setTeamsOpen(true); }}>
              {tr('التالي')}
            </button>
          ) : (
            <button type="button" className="key w-full" onClick={surprise}>
              <Pic e="🎲" size={34} /> {count === 0 ? tr('اختر لنا') : tr('كمّل لنا (باقي {n})', { n: size - count })}
            </button>
          )}
        </div>
      </footer>

      {teamsOpen && (
        <TeamsSheet
          title={tr('أسماء الفرق')}
          withLevel
          onClose={() => setTeamsOpen(false)}
          onStart={(p) =>
            onStartGame({
              ...p,
              gameName: mode === 'kids' ? 'لعبة الصغار' : mode === 'sham' ? 'سهرة الشام' : 'ليالي الشام',
              categories: [...picked[0], ...picked[1]].map((id) => byId.get(id)!),
              categoryOwners: short ? {} : Object.fromEntries([
                ...picked[0].map((id) => [id, 0 as const]),
                ...picked[1].map((id) => [id, 1 as const]),
              ]),
              modeSource: mode,
            })
          }
        />
      )}
    </div>
  );
};
