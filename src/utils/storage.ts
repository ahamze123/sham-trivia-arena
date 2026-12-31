import type { ActiveGameSession, CategoryDefinition, GameLevel, QuestionSeconds, TournamentState } from '../types/game';

const KEYS = {
  SAVED_GAMES: 'seen_jeem_saved_games_v1',
  FAVORITES: 'seen_jeem_favorite_categories_v1',
  CUSTOM_CATEGORIES: 'seen_jeem_custom_categories_v1',
  PLAYED_QUESTIONS: 'seen_jeem_played_question_ids_v1',
  TOURNAMENTS: 'seen_jeem_tournaments_v1',
  PREFS: 'seen_jeem_prefs_v1',
  REPORTED: 'sham_reported_questions_v1',
  TEAM_NAMES: 'sham_team_names_v1',
  LEVEL: 'sham_level_v1',
  ENGLISH: 'sham_english_v1',
  SECONDS: 'sham_seconds_v1',
  SHORT: 'sham_short_game_v1',
};

export interface UserPrefs {
  darkMode: boolean;
  muted: boolean;
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSeconds(): QuestionSeconds {
  const n = Number(localStorage.getItem(KEYS.SECONDS));
  return n === 30 || n === 90 ? n : 60;
}

export function saveSeconds(seconds: QuestionSeconds): void {
  localStorage.setItem(KEYS.SECONDS, String(seconds));
}

export function loadShortGame(): boolean {
  return localStorage.getItem(KEYS.SHORT) === '1';
}

export function saveShortGame(on: boolean): void {
  localStorage.setItem(KEYS.SHORT, on ? '1' : '0');
}

export function loadEnglish(): boolean {
  return localStorage.getItem(KEYS.ENGLISH) === '1';
}

export function saveEnglish(on: boolean): void {
  localStorage.setItem(KEYS.ENGLISH, on ? '1' : '0');
}

export function loadSavedGames(): ActiveGameSession[] {
  return safeParse<ActiveGameSession[]>(localStorage.getItem(KEYS.SAVED_GAMES), []).sort(
    (a, b) => b.updatedAt - a.updatedAt
  );
}

export function saveGameSession(session: ActiveGameSession): void {
  const existing = loadSavedGames();
  const updated = { ...session, updatedAt: Date.now() };
  const idx = existing.findIndex((g) => g.id === session.id);
  if (idx >= 0) {
    existing[idx] = updated;
  } else {
    existing.unshift(updated);
  }
  writeSavedGames(existing.slice(0, 30));
}

/** The category's whole question list is in the app already; a saved game only needs its name and picture. */
const slim = (g: ActiveGameSession): ActiveGameSession => ({
  ...g,
  categories: g.categories.map((c) => (c.questions.length ? { ...c, questions: [] } : c)),
});

/** When the phone has no room left, the oldest finished games go first. The first one is the game being played. */
function writeSavedGames(games: ActiveGameSession[]): void {
  const list = games.map(slim);
  for (;;) {
    try {
      localStorage.setItem(KEYS.SAVED_GAMES, JSON.stringify(list));
      return;
    } catch {
      if (list.length <= 1) return;
      const newest = list.reduce((a, b) => (b.updatedAt > a.updatedAt ? b : a));
      const oldest = [...list].filter((g) => g !== newest).sort((a, b) => Number(b.completed) - Number(a.completed) || a.updatedAt - b.updatedAt)[0];
      list.splice(list.indexOf(oldest), 1);
    }
  }
}

export function deleteSavedGame(gameId: string): ActiveGameSession[] {
  const remaining = loadSavedGames().filter((g) => g.id !== gameId);
  localStorage.setItem(KEYS.SAVED_GAMES, JSON.stringify(remaining));
  return remaining;
}

export function loadFavorites(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.FAVORITES), []);
}

export function toggleFavoriteCategory(catId: string): string[] {
  const favs = loadFavorites();
  const next = favs.includes(catId) ? favs.filter((id) => id !== catId) : [...favs, catId];
  localStorage.setItem(KEYS.FAVORITES, JSON.stringify(next));
  return next;
}

export function loadCustomCategories(): CategoryDefinition[] {
  return safeParse<CategoryDefinition[]>(localStorage.getItem(KEYS.CUSTOM_CATEGORIES), []);
}

export function saveCustomCategory(cat: CategoryDefinition): CategoryDefinition[] {
  const existing = loadCustomCategories();
  const idx = existing.findIndex((c) => c.id === cat.id);
  if (idx >= 0) existing[idx] = cat;
  else existing.unshift(cat);
  localStorage.setItem(KEYS.CUSTOM_CATEGORIES, JSON.stringify(existing));
  return existing;
}

export function deleteCustomCategory(catId: string): CategoryDefinition[] {
  const next = loadCustomCategories().filter((c) => c.id !== catId);
  localStorage.setItem(KEYS.CUSTOM_CATEGORIES, JSON.stringify(next));
  return next;
}

export function loadPlayedQuestionIds(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.PLAYED_QUESTIONS), []);
}

export function markQuestionsPlayed(ids: string[]): void {
  // Re-insert replayed IDs at the end so the list stays ordered from oldest to most recent
  const set = new Set(loadPlayedQuestionIds());
  ids.forEach((id) => {
    set.delete(id);
    set.add(id);
  });
  localStorage.setItem(KEYS.PLAYED_QUESTIONS, JSON.stringify(Array.from(set).slice(-30000)));
}

export function clearPlayedQuestions(): void {
  localStorage.removeItem(KEYS.PLAYED_QUESTIONS);
}

export function loadTournaments(): TournamentState[] {
  return safeParse<TournamentState[]>(localStorage.getItem(KEYS.TOURNAMENTS), []);
}

export function saveTournament(t: TournamentState): TournamentState[] {
  const all = loadTournaments();
  const idx = all.findIndex((x) => x.id === t.id);
  if (idx >= 0) all[idx] = t;
  else all.unshift(t);
  localStorage.setItem(KEYS.TOURNAMENTS, JSON.stringify(all.slice(0, 12)));
  return all;
}

export function deleteTournament(id: string): TournamentState[] {
  const next = loadTournaments().filter((x) => x.id !== id);
  localStorage.setItem(KEYS.TOURNAMENTS, JSON.stringify(next));
  return next;
}

export function loadPrefs(): UserPrefs {
  return safeParse<UserPrefs>(localStorage.getItem(KEYS.PREFS), { darkMode: false, muted: false });
}

export function savePrefs(prefs: UserPrefs): void {
  localStorage.setItem(KEYS.PREFS, JSON.stringify(prefs));
}

/** A question the player hid because something is wrong with it. */
export interface ReportedQuestion {
  id: string;
  category: string;
  points: number;
  question: string;
  answer: string;
  at: number;
}

export function loadReportedQuestions(): ReportedQuestion[] {
  return safeParse<ReportedQuestion[]>(localStorage.getItem(KEYS.REPORTED), []);
}

export function reportQuestion(item: ReportedQuestion): ReportedQuestion[] {
  const next = [item, ...loadReportedQuestions().filter((r) => r.id !== item.id)];
  localStorage.setItem(KEYS.REPORTED, JSON.stringify(next));
  return next;
}

export function restoreReportedQuestion(id: string): ReportedQuestion[] {
  const next = loadReportedQuestions().filter((r) => r.id !== id);
  localStorage.setItem(KEYS.REPORTED, JSON.stringify(next));
  return next;
}

/** Last team names, so a family does not type them again every night. */
/** The last chosen level. Easy until the players choose another one. */
export function loadLevel(): GameLevel {
  const saved = localStorage.getItem(KEYS.LEVEL);
  return saved === 'medium' || saved === 'hard' ? saved : 'easy';
}

export function saveLevel(level: GameLevel): void {
  localStorage.setItem(KEYS.LEVEL, level);
}

export function loadTeamNames(): [string, string] {
  const names = safeParse<string[]>(localStorage.getItem(KEYS.TEAM_NAMES), []);
  return [names[0] || '', names[1] || ''];
}

export function saveTeamNames(names: [string, string]): void {
  localStorage.setItem(KEYS.TEAM_NAMES, JSON.stringify(names));
}
