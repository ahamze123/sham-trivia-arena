import React, { useMemo, useRef, useState } from 'react';
import {
  Search,
  Shuffle,
  Heart,
  LayoutGrid,
  Rows3,
  X,
  ChevronDown,
  ChevronUp,
  ArrowDown,
  RefreshCw,
  Check,
  Minus,
  Plus,
  Sparkles,
  Play,
  Eye,
  Users,
  Volume2,
} from 'lucide-react';
import type { CategoryDefinition, CountryFilter, GameModeTab, LifelineId } from '../types/game';
import { CategoryArt } from './CategoryArt';
import { VisualChallengeCard, VisualGridCard } from './VisualClueRenderer';
import { LIFELINES, LifelineIconSvg } from './Icons';
import { getCategoryFreshStats, shuffle } from '../data/catalog';
import { loadPlayedQuestionIds } from '../utils/storage';
import { soundEngine } from '../utils/sound';

interface CategorySetupViewProps {
  mode: 'classic' | 'kids' | 'sham';
  categories: CategoryDefinition[];
  initialSelectedIds?: string[];
  favorites: string[];
  onToggleFavorite: (catId: string) => void;
  onStartGame: (params: {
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
  }) => void;
  preselectedTeamNames?: [string, string];
  defaultGameName?: string;
}

const COUNTRY_FILTERS: Array<{ id: CountryFilter; label: string; emoji: string }> = [
  { id: 'ALL', label: 'الكل', emoji: 'ALL' },
  { id: 'SHAM', label: 'بلاد الشام', emoji: '🌿' },
  { id: 'CHALLENGE', label: 'صوت وملاحظة', emoji: '🔊' },
  { id: 'ENTERTAINMENT', label: 'أفلام وفن', emoji: '🎬' },
  { id: 'BRAIN', label: 'ألغاز', emoji: '🧠' },
  { id: 'LANG', label: 'لغات وكلمات', emoji: '📖' },
  { id: 'SPORTS', label: 'رياضة', emoji: '⚽' },
  { id: 'GAMING', label: 'ألعاب وأنمي', emoji: '🎮' },
  { id: 'FUN', label: 'منوعات', emoji: '🔥' },
  { id: 'WORLD', label: 'سفر وعالم', emoji: '🌍' },
  { id: 'ISLAMIC', label: 'إسلامي', emoji: '🕌' },
  { id: 'CUSTOM', label: 'فئاتي', emoji: '✨' },
];

const DEFAULT_LIFELINES: LifelineId[] = ['two_answers', 'call_friend', 'pit'];

export const CategorySetupView: React.FC<CategorySetupViewProps> = ({
  mode,
  categories,
  initialSelectedIds,
  favorites,
  onToggleFavorite,
  onStartGame,
  preselectedTeamNames,
  defaultGameName,
}) => {
  // Explicit 2-Team 3 + 3 Category Selection!
  const [team1CatIds, setTeam1CatIds] = useState<string[]>(() => (initialSelectedIds ? initialSelectedIds.slice(0, 3) : []));
  const [team2CatIds, setTeam2CatIds] = useState<string[]>(() => (initialSelectedIds ? initialSelectedIds.slice(3, 6) : []));
  const [pickingTeam, setPickingTeam] = useState<0 | 1>(0);

  const [countryFilter, setCountryFilter] = useState<CountryFilter>('ALL');
  const [viewMode, setViewMode] = useState<'parent' | 'normal' | 'favorite'>('parent');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [infoPopoverCatId, setInfoPopoverCatId] = useState<string | null>(null);
  const [previewCat, setPreviewCat] = useState<CategoryDefinition | null>(null);
  const [previewShowAnswer, setPreviewShowAnswer] = useState(false);

  // Kids age bracket filter
  const [selectedKidsAge, setSelectedKidsAge] = useState<'ALL' | '6 - 8 سنوات' | '9 - 10 سنوات' | '6 - 10 سنوات'>('ALL');

  // Team setup state
  const [gameName, setGameName] = useState(
    defaultGameName || (mode === 'kids' ? 'لعبة سين كيدز' : mode === 'sham' ? 'سهرة بلاد الشام' : '')
  );
  const [team1Name, setTeam1Name] = useState(preselectedTeamNames?.[0] || '');
  const [team2Name, setTeam2Name] = useState(preselectedTeamNames?.[1] || '');
  const [team1Lifelines, setTeam1Lifelines] = useState<LifelineId[]>(DEFAULT_LIFELINES);
  const [team2Lifelines, setTeam2Lifelines] = useState<LifelineId[]>(DEFAULT_LIFELINES);

  // Team splitter (قسملي الفرق)
  const [splitterOpen, setSplitterOpen] = useState(false);
  const [playerCount, setPlayerCount] = useState(4);
  const [playerNames, setPlayerNames] = useState<string[]>(['', '', '', '']);
  const [splitResult, setSplitResult] = useState<[string[], string[]] | null>(null);

  const [validationError, setValidationError] = useState<string | null>(null);
  const teamsSectionRef = useRef<HTMLDivElement | null>(null);

  const playedSet = useMemo(() => new Set(loadPlayedQuestionIds()), []);

  const selectedIds = useMemo(() => [...team1CatIds, ...team2CatIds], [team1CatIds, team2CatIds]);
  const maxSelect = 6;
  const isFull = selectedIds.length >= maxSelect;

  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      if (viewMode === 'favorite' && !favorites.includes(cat.id)) return false;
      if (mode === 'classic' && countryFilter !== 'ALL') {
        if (countryFilter === 'CUSTOM') {
          if (!cat.isCustom) return false;
        } else if (cat.country !== countryFilter) {
          return false;
        }
      }
      if (mode === 'kids' && selectedKidsAge !== 'ALL') {
        if (cat.kidsAgeGroup !== selectedKidsAge) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          cat.name.toLowerCase().includes(q) ||
          cat.group.toLowerCase().includes(q) ||
          cat.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [categories, viewMode, favorites, mode, countryFilter, selectedKidsAge, searchQuery]);

  const groupedCategories = useMemo(() => {
    const map = new Map<string, CategoryDefinition[]>();
    filteredCategories.forEach((cat) => {
      const groupName =
        mode === 'kids' && cat.kidsAgeGroup
          ? cat.kidsAgeGroup
          : cat.isCustom
            ? 'فئاتي الخاصة ✨'
            : cat.group;
      const list = map.get(groupName) || [];
      list.push(cat);
      map.set(groupName, list);
    });
    return Array.from(map.entries());
  }, [filteredCategories, mode]);

  const selectedCategories = useMemo(
    () =>
      selectedIds
        .map((id) => categories.find((c) => c.id === id))
        .filter((c): c is CategoryDefinition => Boolean(c)),
    [selectedIds, categories]
  );

  const toggleSelectCategory = (catId: string) => {
    setValidationError(null);
    // If already chosen by Team 1 -> remove it and focus Team 1
    if (team1CatIds.includes(catId)) {
      soundEngine.playClick();
      setTeam1CatIds((prev) => prev.filter((id) => id !== catId));
      setPickingTeam(0);
      return;
    }
    // If already chosen by Team 2 -> remove it and focus Team 2
    if (team2CatIds.includes(catId)) {
      soundEngine.playClick();
      setTeam2CatIds((prev) => prev.filter((id) => id !== catId));
      setPickingTeam(1);
      return;
    }

    if (isFull) return;

    soundEngine.playSelectTile();
    // Add to active picking team (or fallback to whichever team still has < 3 slots)
    if (pickingTeam === 0 && team1CatIds.length < 3) {
      const nextT1 = [...team1CatIds, catId];
      setTeam1CatIds(nextT1);
      if (nextT1.length === 3 && team2CatIds.length < 3) setPickingTeam(1);
    } else if (team2CatIds.length < 3) {
      const nextT2 = [...team2CatIds, catId];
      setTeam2CatIds(nextT2);
      if (nextT2.length === 3 && team1CatIds.length < 3) setPickingTeam(0);
    } else if (team1CatIds.length < 3) {
      setTeam1CatIds((prev) => [...prev, catId]);
    }
  };

  const handleRandomPick = () => {
    soundEngine.playSelectTile();
    const pool = filteredCategories.length >= maxSelect ? filteredCategories : categories;
    const picked = shuffle(pool)
      .slice(0, maxSelect)
      .map((c) => c.id);
    setTeam1CatIds(picked.slice(0, 3));
    setTeam2CatIds(picked.slice(3, 6));
    setValidationError(null);
  };

  const handleClearAll = () => {
    soundEngine.playClick();
    setTeam1CatIds([]);
    setTeam2CatIds([]);
    setPickingTeam(0);
  };

  const toggleTeamLifeline = (team: 0 | 1, lifelineId: LifelineId) => {
    soundEngine.playClick();
    const setter = team === 0 ? setTeam1Lifelines : setTeam2Lifelines;
    setter((prev) => {
      if (prev.includes(lifelineId)) return prev.filter((id) => id !== lifelineId);
      if (prev.length >= 3) return [...prev.slice(1), lifelineId];
      return [...prev, lifelineId];
    });
  };

  const updatePlayerCount = (delta: number) => {
    const next = Math.max(2, Math.min(16, playerCount + delta));
    setPlayerCount(next);
    setPlayerNames((prev) => {
      const arr = [...prev];
      while (arr.length < next) arr.push('');
      return arr.slice(0, next);
    });
  };

  const handleSplitTeams = () => {
    soundEngine.playAwardPoints();
    const filled = playerNames.map((n, idx) => n.trim() || `لاعب ${idx + 1}`);
    const shuffled = shuffle(filled);
    const mid = Math.ceil(shuffled.length / 2);
    setSplitResult([shuffled.slice(0, mid), shuffled.slice(mid)]);
  };

  const handleLaunchGame = () => {
    if (selectedCategories.length < maxSelect) {
      setValidationError(
        `يرجى اختيار ٣ فئات للفريق الأول و٣ فئات للفريق الثاني (تم اختيار ${selectedCategories.length} من ${maxSelect}).`
      );
      return;
    }
    if (team1Lifelines.length !== 3 || team2Lifelines.length !== 3) {
      setValidationError('يرجى اختيار ٣ وسائل مساعدة لكل فريق.');
      return;
    }

    const categoryOwners: Record<string, 0 | 1> = {};
    team1CatIds.forEach((id) => {
      categoryOwners[id] = 0;
    });
    team2CatIds.forEach((id) => {
      categoryOwners[id] = 1;
    });

    soundEngine.playAwardPoints();
    onStartGame({
      gameName:
        gameName.trim() ||
        (mode === 'kids' ? 'لعبة سين كيدز' : mode === 'sham' ? 'سهرة بلاد الشام' : 'لعبة سين جيم'),
      categories: selectedCategories,
      categoryOwners,
      team1Name: team1Name.trim() || 'الفريق الأول',
      team2Name: team2Name.trim() || 'الفريق الثاني',
      team1Lifelines,
      team2Lifelines,
      team1Players: splitResult?.[0] || [],
      team2Players: splitResult?.[1] || [],
      modeSource: mode,
    });
  };

  const footerBarColor = (cat: CategoryDefinition) => {
    if (cat.isCustom || cat.accentColor === 'emerald') return 'bg-[#1b804e]';
    if (cat.accentColor === 'gold' || cat.isKids) return 'bg-[#fbb81d]';
    if (cat.accentColor === 'blue') return 'bg-[#1a5ffa]';
    if (cat.accentColor === 'teal') return 'bg-[#00b0c4]';
    return 'bg-[#ff7445]';
  };

  const renderCategoryCard = (cat: CategoryDefinition) => {
    const owner: 0 | 1 | null = team1CatIds.includes(cat.id)
      ? 0
      : team2CatIds.includes(cat.id)
        ? 1
        : null;
    const isSelected = owner !== null;
    const isGrayedOut = isFull && !isSelected;
    const isFav = favorites.includes(cat.id);
    const showPopover = infoPopoverCatId === cat.id;
    const stats = getCategoryFreshStats(cat, playedSet);

    return (
      <div key={cat.id} className="relative group">
        <div
          onClick={() => toggleSelectCategory(cat.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleSelectCategory(cat.id);
            }
          }}
          className={`relative rounded-[20px] overflow-hidden cursor-pointer select-none transition-all duration-200 border-[3px] ${
            owner === 0
              ? 'border-[#a90000] ring-4 ring-[#a90000]/25 -translate-y-1 shadow-lg'
              : owner === 1
                ? 'border-[#0f6fa8] ring-4 ring-[#0f6fa8]/25 -translate-y-1 shadow-lg'
                : 'border-transparent hover:-translate-y-1 hover:shadow-md shadow-xs'
          } ${isGrayedOut ? 'grayscale opacity-65 hover:opacity-80' : ''}`}
        >
          {/* Top artwork canvas */}
          <div className="aspect-[4/3.3] w-full bg-[#cfe2f3] relative overflow-hidden">
            <CategoryArt artKey={cat.artKey} className="w-full h-full object-cover" />

            {/* Top-left blue info button matching seenjeemkw.com */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                setInfoPopoverCatId(showPopover ? null : cat.id);
              }}
              className="absolute top-2 left-2 z-10 w-6 h-6 rounded-full bg-[#1a8cff] hover:bg-[#0d6efd] text-white font-black text-xs flex items-center justify-center shadow-sm cursor-pointer"
              title="معلومات وتجربة الفئة"
            >
              i
            </button>

            {/* Top-right compact question pool count pill */}
            <span
              className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full text-[10px] font-black bg-[#232333]/85 text-white shadow-xs"
              title={`${stats.total} سؤال (${stats.freshRounds} جولة جديدة بدون تكرار)`}
            >
              {stats.total} سؤال
            </span>

            {/* Selected owner badge overlay */}
            {isSelected && (
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center gap-1 ${
                  owner === 0 ? 'bg-[#a90000]/25' : 'bg-[#0f6fa8]/25'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full text-white flex items-center justify-center shadow-lg border-2 border-white animate-sj-pop ${
                    owner === 0 ? 'bg-[#a90000]' : 'bg-[#0f6fa8]'
                  }`}
                >
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black text-white shadow-sm ${
                    owner === 0 ? 'bg-[#a90000]' : 'bg-[#0f6fa8]'
                  }`}
                >
                  {owner === 0 ? team1Name.trim() || 'فريق ١' : team2Name.trim() || 'فريق ٢'}
                </span>
              </div>
            )}

            {/* Country Flag Badge centered on seam */}
            {cat.flagEmoji && (
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-10 w-7 h-7 rounded-full bg-white shadow-sm border border-gray-200 flex items-center justify-center text-sm">
                {cat.flagEmoji}
              </div>
            )}
          </div>

          {/* Bottom coral-orange / gold / blue title bar */}
          <div
            className={`${footerBarColor(
              cat
            )} text-white text-center py-2.5 px-2 font-extrabold text-xs sm:text-sm leading-tight truncate`}
          >
            {cat.name}
          </div>
        </div>

        {/* Dark Info Popover (تجربة الفئة + أضف للمفضلة + عدد الجولات الجديدة) */}
        {showPopover && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute z-30 top-10 left-0 right-0 sm:w-60 bg-[#232333] text-white rounded-2xl p-3.5 shadow-2xl border border-white/15 animate-sj-pop"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h4 className="font-black text-sm text-[#ffbe27]">{cat.name}</h4>
              <button
                onClick={() => setInfoPopoverCatId(null)}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-200 leading-relaxed mb-2">{cat.description}</p>
            <div className="bg-white/10 rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold text-[#6cafe5] mb-3 space-y-0.5">
              <div>📚 البنك: {stats.total} سؤال (سهل / متوسط / صعب)</div>
              <div className="text-emerald-300">
                🔄 متبقي {stats.freshRounds} جولة جديدة بدون تكرار
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => {
                  setInfoPopoverCatId(null);
                  setPreviewShowAnswer(false);
                  setPreviewCat(cat);
                }}
                className="w-full py-1.5 px-3 rounded-full bg-[#ff7445] hover:bg-[#e85d2d] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>تجربة الفئة</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onToggleFavorite(cat.id);
                }}
                className={`w-full py-1.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer border transition-colors ${
                  isFav
                    ? 'bg-pink-600/20 border-pink-400 text-pink-200'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-pink-400 text-pink-400' : ''}`} />
                <span>{isFav ? 'في المفضلة' : 'أضف إلى المفضلة'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16 relative">
      {/* Header Title */}
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-black text-[#100a0a] mb-2">
          {mode === 'sham' ? 'فئات سهرة بلاد الشام 🌿' : mode === 'kids' ? 'اختر فئات الأطفال ★' : 'اختر الفئات'}
        </h2>
        <p className="text-sm sm:text-base text-[#5a5555] max-w-2xl mx-auto font-semibold">
          كل فريق يختار ٣ فئات (المجموع ٦ فئات × ٦ أسئلة = ٣٦ سؤالاً: سؤالين ٢٠٠ سهل، سؤالين ٤٠٠ متوسط، سؤالين ٦٠٠ صعب) — وفي كل جولة جديدة تظهر أسئلة مختلفة تماماً بدون تكرار!
        </p>
      </div>

      {/* Explicit 2-Team 3 + 3 Category Selection Bar */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-7">
        {[
          {
            idx: 0 as const,
            label: team1Name.trim() || 'الفريق الأول',
            ids: team1CatIds,
            color: '#a90000',
            bgActive: 'bg-red-50/90 border-[#a90000] ring-2 ring-[#a90000]/20',
          },
          {
            idx: 1 as const,
            label: team2Name.trim() || 'الفريق الثاني',
            ids: team2CatIds,
            color: '#0f6fa8',
            bgActive: 'bg-sky-50/90 border-[#0f6fa8] ring-2 ring-[#0f6fa8]/20',
          },
        ].map((team) => {
          const isActivePicker = pickingTeam === team.idx && !isFull;
          return (
            <div
              key={team.idx}
              onClick={() => setPickingTeam(team.idx)}
              className={`rounded-3xl p-4 border-2 transition-all cursor-pointer ${
                isActivePicker ? team.bgActive : 'bg-[#f4f5f7] border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-full text-white flex items-center justify-center text-xs font-black"
                    style={{ backgroundColor: team.color }}
                  >
                    <Users className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-black text-sm sm:text-base text-[#100a0a]">
                    اختيارات {team.label} ({team.ids.length}/3)
                  </span>
                </div>
                {isActivePicker && (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-black text-white"
                    style={{ backgroundColor: team.color }}
                  >
                    يختار الآن
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((slot) => {
                  const cid = team.ids[slot];
                  const cat = cid ? categories.find((c) => c.id === cid) : null;
                  return (
                    <div
                      key={slot}
                      className={`h-11 rounded-2xl px-2.5 flex items-center justify-between text-xs font-extrabold transition-all ${
                        cat
                          ? 'bg-white border border-gray-200 text-[#100a0a] shadow-2xs'
                          : 'bg-white/60 border border-dashed border-gray-300 text-gray-400 justify-center'
                      }`}
                    >
                      {cat ? (
                        <>
                          <span className="truncate">{cat.name}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSelectCategory(cat.id);
                            }}
                            className="text-gray-400 hover:text-[#a90000] shrink-0 cursor-pointer"
                            title="إزالة"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <span>فئة {slot + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedIds.length > 0 && (
        <div className="text-center mb-5">
          <button
            onClick={handleClearAll}
            className="text-xs font-extrabold text-gray-500 hover:text-[#a90000] underline cursor-pointer"
          >
            مسح جميع الفئات المختارة ({selectedIds.length}/6)
          </button>
        </div>
      )}

      {/* Kids Age Bracket Filter Pills */}
      {mode === 'kids' && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {(['ALL', '6 - 8 سنوات', '9 - 10 سنوات', '6 - 10 سنوات'] as const).map((age) => (
            <button
              key={age}
              onClick={() => {
                soundEngine.playClick();
                setSelectedKidsAge(age);
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-black cursor-pointer transition-all ${
                selectedKidsAge === age
                  ? 'bg-[#fbb81d] text-[#100a0a] shadow-sm scale-105'
                  : 'bg-[#f4f5f7] text-[#241f1f] hover:bg-gray-200'
              }`}
            >
              {age === 'ALL' ? `جميع الأعمار (${categories.length} فئة)` : age}
            </button>
          ))}
        </div>
      )}

      {/* Quick Start Banner in Bilad al-Sham Mode */}
      {mode === 'sham' && (
        <div className="max-w-3xl mx-auto mb-6 p-4 rounded-3xl bg-emerald-50 border-2 border-emerald-200 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-extrabold text-emerald-900">
            🌿 الفئات الـ ٦ الأساسية لبلاد الشام محددة وجاهزة! يمكنك تعديلها أو النزول مباشرة لبدء السهرة.
          </p>
          <button
            type="button"
            onClick={() => teamsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2 rounded-full bg-[#1b804e] hover:bg-[#14653d] text-white font-black text-xs sm:text-sm cursor-pointer shadow-xs"
          >
            جاهز؟ ابدأ السهرة ↓
          </button>
        </div>
      )}

      {/* Country Filter Pill Bar + View Toggle Capsule */}
      <div className="flex flex-col items-center gap-2.5 mb-6">
        {mode === 'classic' && (
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#eaecf0] px-3 py-1.5 rounded-full">
            {COUNTRY_FILTERS.map((f) => {
              const active = countryFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setCountryFilter(f.id);
                  }}
                  title={f.label}
                  className={`px-2.5 py-1 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1 ${
                    active
                      ? 'bg-[#a90000] text-white shadow-xs scale-105'
                      : 'bg-white/90 text-[#241f1f] hover:bg-white'
                  }`}
                >
                  <span>{f.emoji}</span>
                  <span className="hidden sm:inline">{f.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Dark Slate View Mode Capsule */}
        <div className="inline-flex items-center gap-1 bg-[#2c2c3e] p-1 rounded-full shadow-xs">
          <button
            onClick={() => setViewMode('parent')}
            title="عرض بالمجموعات"
            className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              viewMode === 'parent' ? 'bg-[#ff7445] text-white' : 'text-gray-300 hover:text-white'
            }`}
          >
            <Rows3 className="w-3.5 h-3.5" />
            <span>مجموعات</span>
          </button>
          <button
            onClick={() => setViewMode('normal')}
            title="عرض شبكي"
            className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              viewMode === 'normal' ? 'bg-[#ff7445] text-white' : 'text-gray-300 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>شبكة</span>
          </button>
          <button
            onClick={() => setViewMode('favorite')}
            title="الفئات المفضلة"
            className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              viewMode === 'favorite' ? 'bg-[#ff7445] text-white' : 'text-gray-300 hover:text-white'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>المفضلة ({favorites.length})</span>
          </button>
        </div>
      </div>

      {/* Random Button + Search Input Row */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 max-w-2xl mx-auto">
        <button
          onClick={handleRandomPick}
          className="w-full sm:w-auto flex-1 py-3 px-6 rounded-full bg-[#ff7445] hover:bg-[#f25f2c] text-white font-black text-base flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Shuffle className="w-5 h-5" />
          <span>اختر ٦ فئات عشوائية</span>
        </button>

        <div className="w-full sm:w-auto flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="البحث باسم الفئة"
            className="w-full py-3 pr-5 pl-12 rounded-full border-2 border-[#ff7445] bg-white text-[#241f1f] placeholder:text-gray-400 font-bold text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#ff7445]/30"
          />
          <Search className="w-5 h-5 text-[#ff7445] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Categories Display */}
      {filteredCategories.length === 0 ? (
        <div className="text-center py-14 bg-[#f4f5f7] rounded-[28px] max-w-xl mx-auto px-6">
          <p className="text-lg font-extrabold text-[#241f1f] mb-2">لا توجد فئات مطابقة لبحثك</p>
          <p className="text-sm text-gray-500 mb-4">
            {viewMode === 'favorite'
              ? 'اضغط على زر (i) في أي فئة لإضافتها إلى المفضلة!'
              : 'جرّب تغيير الفلتر أو البحث بكلمة أخرى.'}
          </p>
          <button
            onClick={() => {
              setCountryFilter('ALL');
              setSelectedKidsAge('ALL');
              setViewMode('parent');
              setSearchQuery('');
            }}
            className="px-6 py-2 rounded-full bg-[#ff7445] text-white font-bold text-sm cursor-pointer"
          >
            عرض جميع الفئات
          </button>
        </div>
      ) : viewMode === 'normal' ? (
        <div className="bg-[#f4f5f7] rounded-[28px] p-5 sm:p-7">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredCategories.map(renderCategoryCard)}
          </div>
        </div>
      ) : (
        <div className="space-y-9">
          {groupedCategories.map(([groupName, groupCats]) => {
            const isCollapsed = collapsedGroups[groupName];
            return (
              <div
                key={groupName}
                className="relative bg-[#f4f5f7] rounded-[28px] pt-8 pb-6 px-4 sm:px-7 border border-gray-200/70"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff7445] text-white px-7 py-1.5 rounded-full font-black text-sm sm:text-base shadow-sm whitespace-nowrap">
                  {groupName}
                </div>

                <button
                  onClick={() =>
                    setCollapsedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }))
                  }
                  className="absolute top-3.5 left-4 w-7 h-7 rounded-full bg-gray-300/80 hover:bg-gray-400/80 text-white flex items-center justify-center cursor-pointer transition-colors"
                  title={isCollapsed ? 'إظهار المجموعة' : 'طي المجموعة'}
                >
                  {isCollapsed ? <Plus className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                </button>

                {!isCollapsed && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-2">
                    {groupCats.map(renderCategoryCard)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Floating Right-Side Selected Categories Dock */}
      {selectedCategories.length > 0 && (
        <aside className="fixed bottom-4 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-3 lg:top-1/2 lg:-translate-y-1/2 lg:bottom-auto z-30 bg-white/95 backdrop-blur-md border-2 border-[#ff7445]/40 rounded-3xl p-2 shadow-2xl flex lg:flex-col items-center gap-2 max-w-[95vw]">
          <button
            onClick={handleRandomPick}
            title="إعادة اختيار عشوائي"
            className="w-9 h-9 rounded-full bg-[#ff7445] hover:bg-[#e85d2d] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-xs"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <div className="flex lg:flex-col items-center gap-1.5 overflow-x-auto lg:overflow-visible py-0.5">
            {selectedCategories.map((cat) => {
              const isT1 = team1CatIds.includes(cat.id);
              return (
                <div
                  key={cat.id}
                  className={`relative shrink-0 w-12 h-12 rounded-xl overflow-hidden border-2 shadow-xs ${
                    isT1 ? 'border-[#a90000]' : 'border-[#0f6fa8]'
                  }`}
                >
                  <CategoryArt artKey={cat.artKey} className="w-full h-full object-cover" />
                  <button
                    onClick={() => toggleSelectCategory(cat.id)}
                    className="absolute -top-0.5 -left-0.5 w-4 h-4 rounded-full bg-[#232333] text-white flex items-center justify-center cursor-pointer"
                    title={`إزالة ${cat.name}`}
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => teamsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            title="الانتقال لإعداد الفرق"
            className="w-9 h-9 rounded-full bg-[#a90000] hover:bg-[#880000] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-xs animate-bounce"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        </aside>
      )}

      {/* ==================== TEAM SETUP SECTION (حدد معلومات الفرق) ==================== */}
      <div ref={teamsSectionRef} className="mt-16 pt-10 border-t border-gray-200 max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black text-center text-[#100a0a] mb-6">
          حدد معلومات الفرق
        </h2>

        <div className="max-w-sm mx-auto mb-8">
          <input
            type="text"
            value={gameName}
            onChange={(e) => setGameName(e.target.value)}
            placeholder="اسم اللعبة (مثلاً: سهرة التحدي)"
            className="w-full py-2.5 px-5 rounded-full border border-gray-300 text-center font-bold text-sm sm:text-base focus:outline-none focus:border-[#ff7445] focus:ring-2 focus:ring-[#ff7445]/20"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {[0, 1].map((teamIdx) => {
            const isFirst = teamIdx === 0;
            const tName = isFirst ? team1Name : team2Name;
            const setTName = isFirst ? setTeam1Name : setTeam2Name;
            const selectedLs = isFirst ? team1Lifelines : team2Lifelines;

            return (
              <div key={teamIdx} className="text-center">
                <h3 className="text-2xl font-black text-[#100a0a] mb-3">
                  {isFirst ? 'الفريق الأول' : 'الفريق الثاني'}
                </h3>
                <input
                  type="text"
                  value={tName}
                  onChange={(e) => setTName(e.target.value)}
                  placeholder={isFirst ? 'اسم الفريق الأول' : 'اسم الفريق الثاني'}
                  className="w-full py-2.5 px-5 rounded-full border border-gray-300 text-right font-bold text-sm sm:text-base mb-5 focus:outline-none focus:border-[#a90000] focus:ring-2 focus:ring-[#a90000]/20"
                />

                <p className="text-sm font-extrabold text-[#241f1f] mb-3">
                  {isFirst ? 'الفريق الأول' : 'الفريق الثاني'} : اختر ٣ وسائل مساعدة ({selectedLs.length}/3)
                </p>

                <div className="grid grid-cols-5 gap-2">
                  {LIFELINES.map((ll) => {
                    const active = selectedLs.includes(ll.id);
                    return (
                      <button
                        key={ll.id}
                        type="button"
                        onClick={() => toggleTeamLifeline(teamIdx as 0 | 1, ll.id)}
                        title={`${ll.name}: ${ll.description}`}
                        className={`relative rounded-2xl p-2 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                          active
                            ? 'bg-sky-50/70 border-[#3897f0] shadow-sm scale-[1.03]'
                            : 'bg-[#f6f6f7] border-transparent opacity-60 hover:opacity-90'
                        }`}
                      >
                        {ll.isNew && (
                          <span className="absolute -top-2 -right-1 bg-[#e61e25] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                            جديد
                          </span>
                        )}
                        <span className="text-[10px] sm:text-[11px] font-extrabold text-[#241f1f] leading-tight text-center">
                          {ll.name}
                        </span>
                        <div
                          className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2"
                          style={{ borderColor: ll.color }}
                        >
                          <LifelineIconSvg id={ll.id} className="w-5 h-5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Team Splitter Accordion (قسملي الفرق) */}
        <div className="mb-8 rounded-3xl border border-gray-200 overflow-hidden bg-white shadow-xs">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSplitterOpen((o) => !o);
            }}
            className="w-full px-6 py-4 bg-[#f2f3f5] hover:bg-[#e9eaee] flex items-center justify-between cursor-pointer transition-colors"
          >
            <span className="text-lg font-black text-[#100a0a] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#ff7445]" />
              <span>قسّم الفرق (توزيع عشوائي للاعبين)</span>
            </span>
            {splitterOpen ? (
              <ChevronUp className="w-5 h-5 text-[#a90000]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#a90000]" />
            )}
          </button>

          {splitterOpen && (
            <div className="p-6 text-center animate-sj-pop">
              <p className="text-base font-extrabold text-[#100a0a] mb-3">عدد اللاعبين</p>
              <div className="max-w-md mx-auto flex items-center justify-between border border-gray-300 rounded-full px-2 py-1.5 mb-5">
                <button
                  type="button"
                  onClick={() => updatePlayerCount(1)}
                  className="w-8 h-8 rounded-full bg-[#232333] text-white flex items-center justify-center cursor-pointer hover:bg-black"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="font-black text-lg">{playerCount}</span>
                <button
                  type="button"
                  onClick={() => updatePlayerCount(-1)}
                  className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center cursor-pointer hover:bg-gray-500"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto mb-5">
                {playerNames.map((name, i) => (
                  <input
                    key={i}
                    type="text"
                    value={name}
                    onChange={(e) => {
                      const next = [...playerNames];
                      next[i] = e.target.value;
                      setPlayerNames(next);
                    }}
                    placeholder={`اسم اللاعب ${i + 1}`}
                    className="py-2 px-4 rounded-full border border-gray-300 text-sm font-bold text-center focus:outline-none focus:border-[#ff7445]"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleSplitTeams}
                className="px-10 py-2.5 rounded-full bg-[#6ec47f] hover:bg-[#57b269] text-white font-black text-base shadow-sm cursor-pointer transition-all"
              >
                وزّع الفرق عشوائياً
              </button>

              {splitResult && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 text-right">
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                    <h4 className="font-black text-[#a90000] mb-2">
                      {team1Name || 'الفريق الأول'} ({splitResult[0].length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {splitResult[0].map((p, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#241f1f] shadow-xs">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
                    <h4 className="font-black text-[#0f6fa8] mb-2">
                      {team2Name || 'الفريق الثاني'} ({splitResult[1].length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {splitResult[1].map((p, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#241f1f] shadow-xs">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {validationError && (
          <div className="max-w-lg mx-auto mb-4 px-5 py-3 rounded-2xl bg-red-50 border border-red-200 text-[#a90000] font-bold text-sm text-center">
            {validationError}
          </div>
        )}

        <div className="text-center">
          <button
            type="button"
            onClick={handleLaunchGame}
            className={`px-14 py-4 rounded-full text-white font-black text-xl shadow-lg transition-all cursor-pointer inline-flex items-center gap-3 ${
              selectedCategories.length === maxSelect
                ? 'sj-cta-gradient hover:scale-105 hover:shadow-xl'
                : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            }`}
          >
            <Play className="w-6 h-6 fill-current" />
            <span>ابدأ اللعب</span>
          </button>
          {selectedCategories.length < maxSelect && (
            <p className="text-xs font-bold text-gray-500 mt-2">
              اختر {maxSelect - selectedCategories.length} فئات إضافية (أو اضغط &quot;اختر ٦ فئات عشوائية&quot;)
            </p>
          )}
        </div>
      </div>

      {/* Category Live Preview Modal (تجربة الفئة) */}
      {previewCat && (
        <div
          onClick={() => {
            soundEngine.stopGuessSound();
            setPreviewCat(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[30px] max-w-xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#e85538] p-6 sm:p-8 relative shadow-2xl animate-sj-pop"
          >
            <div className="absolute -top-4 right-6 bg-[#0d0d12] text-white px-4 py-1 rounded-full text-xs font-black">
              تجربة الفئة • {previewCat.name} ({previewCat.questions.length} سؤال)
            </div>
            <button
              onClick={() => {
                soundEngine.stopGuessSound();
                setPreviewCat(null);
              }}
              className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-[#a90000] text-white flex items-center justify-center cursor-pointer shadow-md"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center py-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#f4f5f7] text-[#a90000] text-xs font-black mb-3">
                مثال سؤال ({previewCat.questions[0]?.points || 200} نقطة)
              </span>
              {previewCat.questions[0]?.visualBadge && (
                <div className="text-6xl mb-3">{previewCat.questions[0].visualBadge}</div>
              )}
              {previewCat.questions[0]?.soundKey && (
                <div className="my-3 flex justify-center">
                  <button
                    type="button"
                    onClick={() => soundEngine.playGuessSound(previewCat.questions[0].soundKey!)}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-l from-[#7c3aed] to-[#ec4899] text-white font-black text-sm shadow-md flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>تشغيل الصوت التفاعلي 🔊</span>
                  </button>
                </div>
              )}
              {previewCat.questions[0]?.visualChallenge && (
                <VisualChallengeCard
                  key={`${previewCat.id}-${previewShowAnswer ? 'ans' : 'q'}`}
                  spec={previewCat.questions[0].visualChallenge}
                  revealed={previewShowAnswer}
                />
              )}
              {previewCat.questions[0]?.visualGrid && (
                <VisualGridCard
                  spec={previewCat.questions[0].visualGrid}
                  revealed={previewShowAnswer}
                />
              )}
              <p
                dir={previewCat.questions[0]?.isEnglish ? 'ltr' : undefined}
                className="text-xl sm:text-2xl font-black text-[#100a0a] leading-relaxed mb-4"
              >
                {previewCat.questions[0]?.question}
              </p>
              {previewCat.questions[0]?.quoteText && (
                <div className="my-3 p-4 rounded-2xl bg-[#fbf6e9] text-[#1a1510] border border-amber-200 font-black text-xl">
                  {previewCat.questions[0].quoteText}
                </div>
              )}

              {previewShowAnswer ? (
                <div className="bg-green-50 border-2 border-[#186a24] rounded-2xl p-4 mb-4 animate-sj-pop">
                  <p className="text-xs font-bold text-[#186a24] mb-1">الإجابة الصحيحة:</p>
                  <p
                    dir={previewCat.questions[0]?.isEnglish ? 'ltr' : undefined}
                    className="text-xl font-black text-[#100a0a]"
                  >
                    {previewCat.questions[0]?.answer}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => {
                    soundEngine.stopGuessSound();
                    soundEngine.playRevealAnswer();
                    setPreviewShowAnswer(true);
                  }}
                  className="px-8 py-2.5 rounded-full bg-[#186a24] hover:bg-[#13541c] text-white font-black text-base cursor-pointer shadow-md mt-2"
                >
                  الإجابة
                </button>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button
                onClick={() => {
                  soundEngine.stopGuessSound();
                  if (!selectedIds.includes(previewCat.id) && selectedIds.length < maxSelect) {
                    toggleSelectCategory(previewCat.id);
                  }
                  setPreviewCat(null);
                }}
                className="px-5 py-2 rounded-full bg-[#ff7445] hover:bg-[#e85d2d] text-white font-bold text-sm cursor-pointer"
              >
                {selectedIds.includes(previewCat.id) ? 'مختارة بالفعل ✓' : 'اختيار هذه الفئة'}
              </button>
              <button
                onClick={() => {
                  soundEngine.stopGuessSound();
                  setPreviewCat(null);
                }}
                className="px-5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
