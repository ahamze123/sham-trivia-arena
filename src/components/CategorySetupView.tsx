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
import { QuestionAnswerPhoto, VisualChallengeCard, VisualGridCard } from './VisualClueRenderer';
import { LIFELINES, LifelineIconSvg } from './Icons';
import { getCategoryFreshStats, shuffle } from '../data/catalog';
import { resolveAnswerPhoto, resolveQuestionPhoto } from '../utils/questionMedia';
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
  { id: 'ALL', label: 'الكل', emoji: '✦' },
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
  { id: 'KIDS', label: 'فئات الصغار', emoji: '★' },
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

  const [selectedKidsAge, setSelectedKidsAge] = useState<'ALL' | '6 - 8 سنوات' | '9 - 10 سنوات' | '6 - 10 سنوات'>('ALL');

  const [gameName, setGameName] = useState(
    defaultGameName || (mode === 'kids' ? 'سهرة الصغار' : mode === 'sham' ? 'سهرة بلاد الشام' : '')
  );
  const [team1Name, setTeam1Name] = useState(preselectedTeamNames?.[0] || '');
  const [team2Name, setTeam2Name] = useState(preselectedTeamNames?.[1] || '');
  const [team1Lifelines, setTeam1Lifelines] = useState<LifelineId[]>(DEFAULT_LIFELINES);
  const [team2Lifelines, setTeam2Lifelines] = useState<LifelineId[]>(DEFAULT_LIFELINES);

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
      if ((mode === 'classic' || mode === 'sham') && countryFilter !== 'ALL') {
        if (countryFilter === 'CUSTOM') {
          if (!cat.isCustom) return false;
        } else if (countryFilter === 'KIDS') {
          if (!cat.isKids) return false;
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
    if (team1CatIds.includes(catId)) {
      soundEngine.playClick();
      setTeam1CatIds((prev) => prev.filter((id) => id !== catId));
      setPickingTeam(0);
      return;
    }
    if (team2CatIds.includes(catId)) {
      soundEngine.playClick();
      setTeam2CatIds((prev) => prev.filter((id) => id !== catId));
      setPickingTeam(1);
      return;
    }

    if (isFull) return;

    soundEngine.playSelectTile();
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
        (mode === 'kids' ? 'سهرة الصغار' : mode === 'sham' ? 'سهرة بلاد الشام' : 'سهرة ليالي الشام'),
      categories: selectedCategories,
      categoryOwners,
      team1Name: team1Name.trim() || 'فريق الياسمين',
      team2Name: team2Name.trim() || 'فريق الأرز',
      team1Lifelines,
      team2Lifelines,
      team1Players: splitResult?.[0] || [],
      team2Players: splitResult?.[1] || [],
      modeSource: mode,
    });
  };

  // Shami architectural footer palette by category family
  const footerBarColor = (cat: CategoryDefinition) => {
    if (cat.isCustom) return 'bg-[#0f5132]';
    if (cat.isKids) return 'bg-[#b7791f]';
    switch (cat.country) {
      case 'SHAM':
        return 'bg-[#0b3b28]';
      case 'CHALLENGE':
        return 'bg-[#153b47]';
      case 'ENTERTAINMENT':
        return 'bg-[#8f3426]';
      case 'BRAIN':
        return 'bg-[#7c4d12]';
      case 'LANG':
        return 'bg-[#1b4965]';
      case 'SPORTS':
        return 'bg-[#14532d]';
      case 'GAMING':
        return 'bg-[#3b2f63]';
      case 'ISLAMIC':
        return 'bg-[#0d4a3a]';
      default:
        return 'bg-[#2c4a3e]';
    }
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
          className={`sham-card-sheen relative rounded-t-[26px] rounded-b-[16px] overflow-hidden cursor-pointer select-none transition-all duration-300 bg-[#fffdf8] border-2 ${
            owner === 0
              ? 'border-[#0f5132] ring-4 ring-[#0f5132]/25 -translate-y-1.5 shadow-xl'
              : owner === 1
                ? 'border-[#b84a39] ring-4 ring-[#b84a39]/25 -translate-y-1.5 shadow-xl'
                : 'border-[#dfd1b4] hover:border-[#c8922a] hover:-translate-y-1.5 hover:shadow-xl shadow-xs'
          } ${isGrayedOut ? 'grayscale opacity-60 hover:opacity-80' : ''}`}
        >
          {/* Top realistic photo inset with smooth hover zoom VFX */}
          <div className="p-1.5 pb-0">
            <div className="aspect-[4/3.1] w-full rounded-t-[20px] rounded-b-[8px] bg-[#153b47] relative overflow-hidden border border-[#e6d8bd]">
              <CategoryArt
                artKey={cat.artKey}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
              />

              {/* Top-left brass info button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playClick();
                  setInfoPopoverCatId(showPopover ? null : cat.id);
                }}
                className="absolute top-2 left-2 z-10 w-6 h-6 rounded-lg bg-[#0b3b28]/90 hover:bg-[#c8922a] text-[#f5d78e] hover:text-[#0b2a1e] border border-[#e6b44c]/60 font-black text-xs flex items-center justify-center shadow-sm cursor-pointer transition-colors"
                title="معلومات وتجربة الفئة"
              >
                i
              </button>

              {/* Top-right warm brass question pool chip */}
              <span
                className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-lg text-[10px] font-black bg-[#153b47]/90 text-[#f5d78e] border border-[#e6b44c]/40 shadow-xs"
                title={`${stats.total} سؤال (${stats.freshRounds} جولة جديدة بدون تكرار)`}
              >
                {stats.total} سؤال
              </span>

              {/* Selected owner badge overlay */}
              {isSelected && (
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-1 backdrop-blur-[1px] ${
                    owner === 0 ? 'bg-[#0b3b28]/35' : 'bg-[#b84a39]/35'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl text-white flex items-center justify-center shadow-lg border-2 border-[#f5d78e] animate-sj-pop ${
                      owner === 0 ? 'bg-[#0f5132]' : 'bg-[#b84a39]'
                    }`}
                  >
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black text-[#faf6ee] border border-[#f5d78e]/70 shadow-sm ${
                      owner === 0 ? 'bg-[#0b3b28]' : 'bg-[#943627]'
                    }`}
                  >
                    {owner === 0 ? team1Name.trim() || 'فريق ١' : team2Name.trim() || 'فريق ٢'}
                  </span>
                </div>
              )}

              {/* Clean bottom-right emblem badge inside image bounds (never clipped!) */}
              {cat.flagEmoji && (
                <div className="absolute bottom-2 right-2 z-10 w-7 h-7 rounded-lg bg-[#fffdf8]/95 shadow-sm border border-[#d6c299] flex items-center justify-center text-sm">
                  {cat.flagEmoji}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Damascene nameplate */}
          <div
            className={`${footerBarColor(
              cat
            )} mt-1.5 text-[#faf6ee] text-center py-2.5 px-2 font-extrabold text-xs sm:text-sm leading-tight truncate border-t border-[#e6b44c]/40`}
          >
            {cat.name}
          </div>
        </div>

        {/* Damascene Midnight Info Popover */}
        {showPopover && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute z-30 top-10 left-0 right-0 sm:w-64 bg-[#0e1e24] text-[#faf6ee] rounded-2xl p-3.5 shadow-2xl border-2 border-[#c8922a]/70 animate-sj-pop"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h4 className="font-black text-sm text-[#f5d78e]">{cat.name}</h4>
              <button
                onClick={() => setInfoPopoverCatId(null)}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#e5dfd2] leading-relaxed mb-2">{cat.description}</p>
            <div className="bg-white/10 rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold text-[#f5d78e] mb-3 space-y-0.5 border border-white/10">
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
                className="w-full py-1.5 px-3 rounded-xl bg-[#c8922a] hover:bg-[#b57e1f] text-[#0b2a1e] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>تجربة الفئة</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onToggleFavorite(cat.id);
                }}
                className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer border transition-colors ${
                  isFav
                    ? 'bg-[#b84a39]/30 border-[#e07a68] text-[#ffd4cc]'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#e07a68] text-[#e07a68]' : ''}`} />
                <span>{isFav ? 'في المفضلة' : 'أضف إلى المفضلة'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-28 relative">
      {/* Header Title */}
      <div className="text-center mb-6">
        <h2 className="font-sham-display text-3xl sm:text-4xl font-bold text-[#0b3b28] mb-2">
          {mode === 'sham' ? 'فئات سهرة بلاد الشام 🌿' : mode === 'kids' ? 'اختر فئات ركن الصغار ★' : 'اختر فئات السهرة'}
        </h2>
        <p className="text-sm sm:text-base text-[#5e5244] max-w-2xl mx-auto font-semibold">
          كل فريق يختار ٣ فئات (المجموع ٦ فئات × ٦ أسئلة = ٣٦ سؤالاً: سؤالان ٢٠٠ سهل، سؤالان ٤٠٠ متوسط، سؤالان ٦٠٠ صعب) — بأسئلة جديدة تماماً كل مرة بدون تكرار!
        </p>
      </div>

      {/* Explicit 2-Team 3 + 3 Draft Panel (Cedar Emerald vs Petra Terracotta) */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {[
          {
            idx: 0 as const,
            label: team1Name.trim() || 'فريق الياسمين (١)',
            ids: team1CatIds,
            color: '#0f5132',
            bgActive: 'bg-[#eef7f1] border-[#0f5132] ring-2 ring-[#0f5132]/20',
          },
          {
            idx: 1 as const,
            label: team2Name.trim() || 'فريق الأرز (٢)',
            ids: team2CatIds,
            color: '#b84a39',
            bgActive: 'bg-[#fdf1ee] border-[#b84a39] ring-2 ring-[#b84a39]/20',
          },
        ].map((team) => {
          const isActivePicker = pickingTeam === team.idx && !isFull;
          return (
            <div
              key={team.idx}
              onClick={() => setPickingTeam(team.idx)}
              className={`rounded-2xl p-4 border-2 transition-all cursor-pointer shadow-2xs ${
                isActivePicker ? team.bgActive : 'bg-[#fffdf8] border-[#dfd1b4] hover:border-[#c8922a]'
              }`}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-xl text-[#f5d78e] flex items-center justify-center text-xs font-black"
                    style={{ backgroundColor: team.color }}
                  >
                    <Users className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-black text-sm sm:text-base text-[#1e1b18]">
                    {team.label} ({team.ids.length}/3)
                  </span>
                </div>
                {isActivePicker && (
                  <span
                    className="px-2.5 py-0.5 rounded-lg text-[11px] font-black text-[#faf6ee]"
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
                      className={`h-11 rounded-xl px-2.5 flex items-center justify-between text-xs font-extrabold transition-all ${
                        cat
                          ? 'bg-white border border-[#d6c299] text-[#1e1b18] shadow-2xs'
                          : 'bg-[#faf6ee] border border-dashed border-[#cdb891] text-[#9a8a74] justify-center'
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
                            className="text-[#9a8a74] hover:text-[#b84a39] shrink-0 cursor-pointer"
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
            className="text-xs font-extrabold text-[#6b5f52] hover:text-[#b84a39] underline cursor-pointer"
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
              className={`px-4 py-1.5 rounded-xl text-sm font-black cursor-pointer transition-all border ${
                selectedKidsAge === age
                  ? 'bg-[#c8922a] text-[#0b2a1e] border-[#9c6c18] shadow-sm'
                  : 'bg-[#fffdf8] text-[#1e1b18] border-[#dfd1b4] hover:border-[#c8922a]'
              }`}
            >
              {age === 'ALL' ? `جميع الأعمار (${categories.length} فئة)` : age}
            </button>
          ))}
        </div>
      )}

      {/* Quick Start Banner in Bilad al-Sham Mode */}
      {mode === 'sham' && (
        <div className="max-w-3xl mx-auto mb-6 p-4 rounded-2xl bg-[#eef7f1] border-2 border-[#0f5132]/30 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
          <p className="text-sm font-extrabold text-[#0b3b28]">
            🌿 الفئات الـ ٦ الأساسية لبلاد الشام محددة وجاهزة! يمكنك تعديلها أو النزول مباشرة لبدء السهرة.
          </p>
          <button
            type="button"
            onClick={() => teamsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2 rounded-xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] font-black text-xs sm:text-sm cursor-pointer shadow-xs border border-[#c8922a]/60"
          >
            جاهز؟ ابدأ السهرة ↓
          </button>
        </div>
      )}

      {/* Filter Bar + View Switcher + Search in One Sleek Shami Toolbar */}
      <div className="flex flex-col items-center gap-3 mb-7">
        {(mode === 'classic' || mode === 'sham') && (
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#f2ead8] border border-[#dfd1b4] px-3 py-2 rounded-2xl">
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
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1 ${
                    active
                      ? 'bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] shadow-xs'
                      : 'bg-[#fffdf8] text-[#1e1b18] border border-transparent hover:border-[#c8922a]/60'
                  }`}
                >
                  <span>{f.emoji}</span>
                  <span className="hidden sm:inline">{f.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="w-full max-w-3xl flex flex-col sm:flex-row items-center justify-center gap-2.5">
          {/* Random 6 Button */}
          <button
            onClick={handleRandomPick}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl sham-cta-brass text-[#0b2a1e] font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer shrink-0"
          >
            <Shuffle className="w-4 h-4" />
            <span>قرعة ٦ فئات عشوائية</span>
          </button>

          {/* Search Input */}
          <div className="w-full flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم الفئة (مثلاً: زوم، بلاد الشام، مارفل...)"
              className="w-full py-2.5 pr-4 pl-10 rounded-xl border-2 border-[#d6c299] bg-[#fffdf8] text-[#1e1b18] placeholder:text-[#8f7f6a] font-bold text-sm focus:outline-none focus:border-[#0f5132] focus:ring-2 focus:ring-[#0f5132]/15"
            />
            <Search className="w-4 h-4 text-[#0f5132] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* View Mode Capsule */}
          <div className="inline-flex items-center gap-1 bg-[#0e1e24] p-1 rounded-xl border border-[#c8922a]/40 shrink-0">
            <button
              onClick={() => setViewMode('parent')}
              title="عرض بالمجموعات"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                viewMode === 'parent' ? 'bg-[#c8922a] text-[#0b2a1e]' : 'text-[#e5dfd2] hover:text-white'
              }`}
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span>مجموعات</span>
            </button>
            <button
              onClick={() => setViewMode('normal')}
              title="عرض شبكي"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                viewMode === 'normal' ? 'bg-[#c8922a] text-[#0b2a1e]' : 'text-[#e5dfd2] hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>شبكة</span>
            </button>
            <button
              onClick={() => setViewMode('favorite')}
              title="الفئات المفضلة"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                viewMode === 'favorite' ? 'bg-[#c8922a] text-[#0b2a1e]' : 'text-[#e5dfd2] hover:text-white'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>({favorites.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Categories Display */}
      {filteredCategories.length === 0 ? (
        <div className="text-center py-14 bg-[#fffdf8] rounded-3xl border-2 border-[#dfd1b4] max-w-xl mx-auto px-6 shadow-xs">
          <p className="text-lg font-extrabold text-[#1e1b18] mb-2">لا توجد فئات مطابقة لبحثك</p>
          <p className="text-sm text-[#6b5f52] mb-4">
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
            className="px-6 py-2 rounded-xl bg-[#0f5132] text-[#f5d78e] font-bold text-sm cursor-pointer"
          >
            عرض جميع الفئات
          </button>
        </div>
      ) : viewMode === 'normal' ? (
        <div className="bg-[#fffdf8]/90 rounded-3xl border border-[#dfd1b4] p-5 sm:p-7 shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredCategories.map(renderCategoryCard)}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedCategories.map(([groupName, groupCats]) => {
            const isCollapsed = collapsedGroups[groupName];
            return (
              <div
                key={groupName}
                className="bg-[#fffdf8]/90 rounded-3xl p-4 sm:p-6 border-2 border-[#dfd1b4] shadow-xs"
              >
                {/* In-Flow Damascene Group Header Row (Zero Overlap on Any Screen Width!) */}
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#e6d8bd]">
                  <div className="inline-flex items-center gap-2 bg-[#0b3b28] text-[#f5d78e] border-2 border-[#c8922a] px-4 py-1.5 rounded-xl font-black text-xs sm:text-base shadow-xs min-w-0">
                    <span className="text-[10px] shrink-0">◆</span>
                    <span className="truncate">{groupName}</span>
                    <span className="text-[10px] shrink-0">◆</span>
                  </div>

                  <button
                    onClick={() =>
                      setCollapsedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }))
                    }
                    className="w-8 h-8 rounded-xl bg-[#efe7d6] hover:bg-[#c8922a] text-[#0b3b28] flex items-center justify-center cursor-pointer transition-colors shrink-0"
                    title={isCollapsed ? 'إظهار المجموعة' : 'طي المجموعة'}
                  >
                    {isCollapsed ? <Plus className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                  </button>
                </div>

                {!isCollapsed && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {groupCats.map(renderCategoryCard)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom-Centered Floating Selected Categories Bar (Never overlaps right-hand desktop cards!) */}
      {selectedCategories.length > 0 && (
        <aside className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 bg-[#0b3b28]/95 backdrop-blur-md border-2 border-[#c8922a] rounded-2xl p-2 shadow-2xl flex items-center gap-2 max-w-[95vw]">
          <button
            onClick={handleRandomPick}
            title="إعادة قرعة عشوائية"
            className="w-9 h-9 rounded-xl bg-[#c8922a] hover:bg-[#d49b35] text-[#0b2a1e] flex items-center justify-center shrink-0 cursor-pointer shadow-xs"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {selectedCategories.map((cat) => {
              const isT1 = team1CatIds.includes(cat.id);
              return (
                <div
                  key={cat.id}
                  className={`relative shrink-0 w-11 h-11 rounded-xl overflow-hidden border-2 shadow-xs ${
                    isT1 ? 'border-[#6ee7b7]' : 'border-[#fca5a5]'
                  }`}
                >
                  <CategoryArt artKey={cat.artKey} className="w-full h-full object-cover" />
                  <button
                    onClick={() => toggleSelectCategory(cat.id)}
                    className="absolute top-0 left-0 w-4 h-4 rounded-br-md bg-[#0e1e24]/90 text-[#f5d78e] flex items-center justify-center cursor-pointer"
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
            className="w-9 h-9 rounded-xl bg-[#b84a39] hover:bg-[#943627] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-xs animate-bounce"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        </aside>
      )}

      {/* ==================== TEAM SETUP SECTION (إعداد فرق السهرة) ==================== */}
      <div
        ref={teamsSectionRef}
        className="mt-14 bg-[#fffdf8] rounded-3xl border-2 border-[#dfd1b4] p-6 sm:p-10 max-w-4xl mx-auto shadow-sm"
      >
        <h2 className="font-sham-display text-3xl sm:text-4xl font-bold text-center text-[#0b3b28] mb-2">
          تجهيز فرق الديوان
        </h2>
        <p className="text-center text-xs sm:text-sm font-bold text-[#6b5f52] mb-6">
          سمِّ الفريقين واختر ٣ وسائل مساعدة لكل فريق ثم انطلق!
        </p>

        <div className="max-w-sm mx-auto mb-8">
          <input
            type="text"
            value={gameName}
            onChange={(e) => setGameName(e.target.value)}
            placeholder="اسم السهرة (مثلاً: سهرة الجمعة الشامية)"
            className="w-full py-2.5 px-5 rounded-xl border-2 border-[#dfd1b4] bg-[#faf6ee] text-center font-bold text-sm sm:text-base focus:outline-none focus:border-[#0f5132]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[0, 1].map((teamIdx) => {
            const isFirst = teamIdx === 0;
            const tName = isFirst ? team1Name : team2Name;
            const setTName = isFirst ? setTeam1Name : setTeam2Name;
            const selectedLs = isFirst ? team1Lifelines : team2Lifelines;

            return (
              <div
                key={teamIdx}
                className={`rounded-2xl p-5 border-2 text-center ${
                  isFirst
                    ? 'bg-[#eef7f1]/70 border-[#0f5132]/30'
                    : 'bg-[#fdf1ee]/70 border-[#b84a39]/30'
                }`}
              >
                <h3
                  className={`font-sham-display text-2xl font-bold mb-3 ${
                    isFirst ? 'text-[#0b3b28]' : 'text-[#8f3426]'
                  }`}
                >
                  {isFirst ? 'الفريق الأول (الياسمين)' : 'الفريق الثاني (الأرز)'}
                </h3>
                <input
                  type="text"
                  value={tName}
                  onChange={(e) => setTName(e.target.value)}
                  placeholder={isFirst ? 'اكتب اسم الفريق الأول' : 'اكتب اسم الفريق الثاني'}
                  className="w-full py-2.5 px-4 rounded-xl border border-[#d6c299] bg-white text-right font-bold text-sm sm:text-base mb-4 focus:outline-none focus:border-[#0f5132]"
                />

                <p className="text-xs sm:text-sm font-extrabold text-[#1e1b18] mb-3">
                  اختر ٣ وسائل مساعدة ({selectedLs.length}/3)
                </p>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-1">
                  {LIFELINES.map((ll) => {
                    const active = selectedLs.includes(ll.id);
                    return (
                      <button
                        key={ll.id}
                        type="button"
                        onClick={() => toggleTeamLifeline(teamIdx as 0 | 1, ll.id)}
                        title={`${ll.name}: ${ll.description}`}
                        className={`rounded-xl p-2 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                          active
                            ? 'bg-white border-[#c8922a] shadow-sm scale-[1.03]'
                            : 'bg-[#efe7d6]/60 border-transparent opacity-55 hover:opacity-90'
                        }`}
                      >
                        <span className="text-[10px] sm:text-[11px] font-extrabold text-[#1e1b18] leading-tight text-center">
                          {ll.name}
                          {ll.isNew && (
                            <span className="mr-1 inline-block bg-[#b84a39] text-white text-[8px] font-black px-1 py-0.5 rounded">
                              جديد
                            </span>
                          )}
                        </span>
                        <div
                          className="w-9 h-9 rounded-xl bg-[#faf6ee] flex items-center justify-center border-2"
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

        {/* Team Splitter Accordion */}
        <div className="mb-8 rounded-2xl border border-[#dfd1b4] overflow-hidden bg-[#faf6ee]">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSplitterOpen((o) => !o);
            }}
            className="w-full px-5 py-3.5 bg-[#f2ead8] hover:bg-[#eadfc7] flex items-center justify-between cursor-pointer transition-colors"
          >
            <span className="text-base sm:text-lg font-black text-[#0b3b28] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#c8922a]" />
              <span>قسّم اللاعبين عشوائياً على الفريقين</span>
            </span>
            {splitterOpen ? (
              <ChevronUp className="w-5 h-5 text-[#0f5132]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#0f5132]" />
            )}
          </button>

          {splitterOpen && (
            <div className="p-5 text-center animate-sj-pop">
              <p className="text-sm font-extrabold text-[#1e1b18] mb-3">عدد اللاعبين</p>
              <div className="max-w-xs mx-auto flex items-center justify-between border border-[#d6c299] bg-white rounded-xl px-2 py-1.5 mb-4">
                <button
                  type="button"
                  onClick={() => updatePlayerCount(1)}
                  className="w-8 h-8 rounded-lg bg-[#0b3b28] text-[#f5d78e] flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="font-black text-lg">{playerCount}</span>
                <button
                  type="button"
                  onClick={() => updatePlayerCount(-1)}
                  className="w-8 h-8 rounded-lg bg-[#dfd1b4] text-[#1e1b18] flex items-center justify-center cursor-pointer"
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
                    className="py-2 px-3 rounded-xl border border-[#d6c299] bg-white text-sm font-bold text-center focus:outline-none focus:border-[#0f5132]"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleSplitTeams}
                className="px-8 py-2.5 rounded-xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] font-black text-sm sm:text-base shadow-sm cursor-pointer transition-all"
              >
                وزّع الفرق بالقرعة
              </button>

              {splitResult && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 text-right">
                  <div className="bg-[#eef7f1] border border-[#0f5132]/30 rounded-2xl p-4">
                    <h4 className="font-black text-[#0b3b28] mb-2">
                      {team1Name || 'فريق الياسمين'} ({splitResult[0].length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {splitResult[0].map((p, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-lg bg-white text-xs font-extrabold text-[#1e1b18] shadow-2xs border border-[#dfd1b4]">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#fdf1ee] border border-[#b84a39]/30 rounded-2xl p-4">
                    <h4 className="font-black text-[#8f3426] mb-2">
                      {team2Name || 'فريق الأرز'} ({splitResult[1].length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {splitResult[1].map((p, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-lg bg-white text-xs font-extrabold text-[#1e1b18] shadow-2xs border border-[#dfd1b4]">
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
          <div className="max-w-lg mx-auto mb-4 px-5 py-3 rounded-xl bg-[#fdf1ee] border border-[#b84a39]/40 text-[#8f3426] font-bold text-sm text-center">
            {validationError}
          </div>
        )}

        <div className="text-center">
          <button
            type="button"
            onClick={handleLaunchGame}
            className={`px-14 py-4 rounded-2xl font-black text-xl shadow-lg transition-all cursor-pointer inline-flex items-center gap-3 ${
              selectedCategories.length === maxSelect
                ? 'sham-cta-emerald text-[#f5d78e] hover:scale-105 hover:shadow-xl'
                : 'bg-[#dfd1b4] text-[#7a6d5c] cursor-not-allowed'
            }`}
          >
            <Play className="w-6 h-6 fill-current" />
            <span>ابدأ السهرة</span>
          </button>
          {selectedCategories.length < maxSelect && (
            <p className="text-xs font-bold text-[#6b5f52] mt-2">
              اختر {maxSelect - selectedCategories.length} فئات إضافية (أو اضغط &quot;قرعة ٦ فئات عشوائية&quot;)
            </p>
          )}
        </div>
      </div>

      {/* Category Live Preview Modal (تجربة الفئة) — Clean In-Flow Header + Q&A Photos */}
      {previewCat && (() => {
        const sampleQ = previewCat.questions[0];
        const previewQPhoto = sampleQ ? resolveQuestionPhoto(sampleQ, previewCat) : null;
        const previewAPhoto = sampleQ
          ? resolveAnswerPhoto(sampleQ, previewCat, previewQPhoto?.relPath)
          : null;

        return (
        <div
          onClick={() => {
            soundEngine.stopGuessSound();
            setPreviewCat(null);
          }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fffdf8] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#c8922a] p-5 sm:p-7 shadow-2xl animate-sj-pop"
          >
            {/* Clean In-Flow Modal Header (never clipped!) */}
            <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#e6d8bd]">
              <div className="bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] px-3.5 py-1.5 rounded-xl text-xs font-black truncate">
                تجربة الفئة • {previewCat.name} ({previewCat.questions.length} سؤال)
              </div>
              <button
                onClick={() => {
                  soundEngine.stopGuessSound();
                  setPreviewCat(null);
                }}
                className="w-8 h-8 rounded-xl bg-[#b84a39] hover:bg-[#943627] text-white flex items-center justify-center cursor-pointer shadow-sm shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {sampleQ && (
            <div className="text-center flex flex-col items-center gap-3.5 pb-4">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#f2ead8] text-[#0b3b28] text-xs font-black">
                مثال سؤال ({sampleQ.points || 200} نقطة)
              </span>

              {sampleQ.visualChallenge ? (
                <VisualChallengeCard
                  key={`${previewCat.id}-${previewShowAnswer ? 'ans' : 'q'}`}
                  spec={sampleQ.visualChallenge}
                  revealed={previewShowAnswer}
                />
              ) : sampleQ.visualGrid ? (
                <VisualGridCard
                  spec={sampleQ.visualGrid}
                  revealed={previewShowAnswer}
                />
              ) : previewShowAnswer && previewAPhoto ? (
                <QuestionAnswerPhoto
                  relPath={previewAPhoto.relPath}
                  caption={previewAPhoto.caption}
                  variant="answer"
                />
              ) : previewQPhoto ? (
                <QuestionAnswerPhoto
                  relPath={previewQPhoto.relPath}
                  caption={previewQPhoto.caption}
                  variant="question"
                />
              ) : null}

              {sampleQ.visualBadge && (
                <div className="text-5xl leading-none">{sampleQ.visualBadge}</div>
              )}

              {sampleQ.soundKey && (
                <button
                  type="button"
                  onClick={() => soundEngine.playGuessSound(sampleQ.soundKey!)}
                  className="px-6 py-2.5 rounded-xl bg-[#153b47] hover:bg-[#0e2a33] text-[#f5d78e] border border-[#c8922a] font-black text-sm shadow-md flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>تشغيل الصوت التفاعلي 🔊</span>
                </button>
              )}

              <p
                dir={sampleQ.isEnglish ? 'ltr' : undefined}
                className="text-lg sm:text-2xl font-black text-[#1e1b18] leading-relaxed"
              >
                {sampleQ.question}
              </p>

              {sampleQ.quoteText && (
                <div className="w-full p-4 rounded-2xl bg-[#fbf5e6] text-[#1a1510] border border-[#d6c299] font-black text-lg">
                  {sampleQ.quoteText}
                </div>
              )}

              {previewShowAnswer ? (
                <div className="w-full bg-[#eef7f1] border-2 border-[#0f5132] rounded-2xl p-4 animate-sj-pop">
                  <p className="text-xs font-bold text-[#0f5132] mb-1">الإجابة الصحيحة:</p>
                  <p
                    dir={sampleQ.isEnglish ? 'ltr' : undefined}
                    className="text-xl font-black text-[#0b3b28]"
                  >
                    {sampleQ.answer}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => {
                    soundEngine.stopGuessSound();
                    soundEngine.playRevealAnswer();
                    setPreviewShowAnswer(true);
                  }}
                  className="px-8 py-2.5 rounded-xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] font-black text-base cursor-pointer shadow-md"
                >
                  كشف الإجابة
                </button>
              )}
            </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#efe7d6]">
              <button
                onClick={() => {
                  soundEngine.stopGuessSound();
                  if (!selectedIds.includes(previewCat.id) && selectedIds.length < maxSelect) {
                    toggleSelectCategory(previewCat.id);
                  }
                  setPreviewCat(null);
                }}
                className="px-5 py-2 rounded-xl bg-[#c8922a] hover:bg-[#b57e1f] text-[#0b2a1e] font-black text-sm cursor-pointer"
              >
                {selectedIds.includes(previewCat.id) ? 'مختارة بالفعل ✓' : 'اختيار هذه الفئة'}
              </button>
              <button
                onClick={() => {
                  soundEngine.stopGuessSound();
                  setPreviewCat(null);
                }}
                className="px-5 py-2 rounded-xl bg-[#efe7d6] hover:bg-[#e2d4b7] text-[#1e1b18] font-bold text-sm cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
};
