import type { ActiveGameSession, CategoryDefinition, TournamentState } from '../types/game';

const KEYS = {
  SAVED_GAMES: 'seen_jeem_saved_games_v1',
  FAVORITES: 'seen_jeem_favorite_categories_v1',
  CUSTOM_CATEGORIES: 'seen_jeem_custom_categories_v1',
  PLAYED_QUESTIONS: 'seen_jeem_played_question_ids_v1',
  TOURNAMENTS: 'seen_jeem_tournaments_v1',
  PREFS: 'seen_jeem_prefs_v1',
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
  localStorage.setItem(KEYS.SAVED_GAMES, JSON.stringify(existing.slice(0, 30)));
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
