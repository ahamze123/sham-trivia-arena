import React, { useEffect, useMemo, useState } from 'react';
import type {
  ActiveGameSession,
  AppRoute,
  CategoryDefinition,
  GameModeTab,
  LifelineId,
  SpecialGameDefinition,
  TournamentMatch,
  TournamentState,
} from './types/game';
import {
  CLASSIC_CATEGORIES,
  KIDS_CATEGORIES,
  SHAM_CATEGORIES,
  SPECIAL_GAMES,
  createClassicGameSession,
  createSpecialGameSession,
  shuffle,
} from './data/catalog';
import {
  deleteCustomCategory,
  deleteSavedGame,
  deleteTournament,
  loadCustomCategories,
  loadFavorites,
  loadPrefs,
  loadSavedGames,
  loadTournaments,
  markQuestionsPlayed,
  saveCustomCategory,
  saveGameSession,
  savePrefs,
  saveTournament,
  toggleFavoriteCategory,
} from './utils/storage';
import { soundEngine } from './utils/sound';
import { Navbar } from './components/Navbar';
import { HeroModeHeader } from './components/HeroModeHeader';
import { CategorySetupView } from './components/CategorySetupView';
import { SpecialModesView } from './components/SpecialModesView';
import { TournamentView } from './components/TournamentView';
import { GamePlayView } from './components/GamePlayView';
import { CustomCreatorView, MyGamesView, RulesAndFaqView } from './components/SecondaryPages';
import { ShamLogo } from './components/Icons';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [modeTab, setModeTab] = useState<GameModeTab>('classic');

  const [savedGames, setSavedGames] = useState<ActiveGameSession[]>(() => loadSavedGames());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [customCategories, setCustomCategories] = useState<CategoryDefinition[]>(() =>
    loadCustomCategories()
  );
  const [tournaments, setTournaments] = useState<TournamentState[]>(() => loadTournaments());

  const [activeSession, setActiveSession] = useState<ActiveGameSession | null>(null);
  const [activeTournamentId, setActiveTournamentId] = useState<string | null>(null);

  // User preferences
  const [darkMode, setDarkMode] = useState<boolean>(() => loadPrefs().darkMode);
  const [muted, setMuted] = useState<boolean>(() => {
    const m = loadPrefs().muted;
    soundEngine.muted = m;
    return m;
  });

  // PWA install prompt
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      savePrefs({ darkMode: next, muted });
      return next;
    });
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      savePrefs({ darkMode, muted: next });
      return next;
    });
  };

  // Unified ALL categories pool (35 Classic + 16 Kids + Custom = 51+ categories pickable together!)
  const allCategories = useMemo(
    () => [...customCategories, ...CLASSIC_CATEGORIES, ...KIDS_CATEGORIES],
    [customCategories]
  );

  // Shami quick-start mode: Shami favorites first, followed by ALL other categories so players can swap freely!
  const allShamModeCategories = useMemo(() => {
    const shamIds = new Set(SHAM_CATEGORIES.map((c) => c.id));
    const rest = allCategories.filter((c) => !shamIds.has(c.id));
    return [...SHAM_CATEGORIES, ...rest];
  }, [allCategories]);

  const persistSession = (session: ActiveGameSession) => {
    setActiveSession(session);
    saveGameSession(session);
    setSavedGames(loadSavedGames());
    const newlyPlayed = session.tiles.filter((t) => t.played).map((t) => t.question.id);
    if (newlyPlayed.length > 0) markQuestionsPlayed(newlyPlayed);
  };

  const handleStartClassicGame = (params: {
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
  }) => {
    const session = createClassicGameSession(params);
    persistSession(session);
    setRoute('play');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleStartSpecialGame = (params: {
    special: SpecialGameDefinition;
    team1Name: string;
    team2Name: string;
    team1Lifelines: LifelineId[];
    team2Lifelines: LifelineId[];
  }) => {
    const session = createSpecialGameSession(params);
    persistSession(session);
    setRoute('play');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handlePlayTournamentMatch = (tournamentId: string, match: TournamentMatch) => {
    if (!match.teamA || !match.teamB) return;
    setActiveTournamentId(tournamentId);
    const random6 = shuffle(allCategories).slice(0, 6);
    const session = createClassicGameSession({
      gameName: `${match.teamA} ضد ${match.teamB}`,
      categories: random6,
      team1Name: match.teamA,
      team2Name: match.teamB,
      team1Lifelines: ['two_answers', 'call_friend', 'pit'],
      team2Lifelines: ['two_answers', 'call_friend', 'pit'],
      modeSource: 'tournament',
      tournamentMatchId: match.id,
    });
    persistSession(session);
    setRoute('play');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleTournamentMatchComplete = (matchId: string, scoreA: number, scoreB: number) => {
    if (!activeTournamentId) {
      setRoute('home');
      setModeTab('tournament');
      return;
    }
    const tourn = tournaments.find((t) => t.id === activeTournamentId);
    if (!tourn) return;

    const updatedMatches = tourn.matches.map((m) => ({ ...m }));
    const target = updatedMatches.find((m) => m.id === matchId);
    if (target && target.teamA && target.teamB) {
      const winner = scoreA >= scoreB ? target.teamA : target.teamB;
      target.scoreA = scoreA;
      target.scoreB = scoreB;
      target.winner = winner;

      // Advance winner to next round match
      const nextRound = target.round + 1;
      const nextMatchIndex = Math.floor(target.matchIndex / 2);
      const nextMatch = updatedMatches.find(
        (m) => m.round === nextRound && m.matchIndex === nextMatchIndex
      );
      if (nextMatch) {
        if (target.matchIndex % 2 === 0) nextMatch.teamA = winner;
        else nextMatch.teamB = winner;
      }
    }

    const updatedTourn: TournamentState = { ...tourn, matches: updatedMatches };
    setTournaments(saveTournament(updatedTourn));
    setActiveSession(null);
    setRoute('home');
    setModeTab('tournament');
  };

  // Full-screen Gameplay Route
  if (route === 'play' && activeSession) {
    return (
      <GamePlayView
        session={activeSession}
        darkMode={darkMode}
        muted={muted}
        onToggleDarkMode={handleToggleDarkMode}
        onToggleMute={handleToggleMute}
        onUpdateSession={persistSession}
        onExit={() => {
          setActiveSession(null);
          setRoute('home');
        }}
        onPlayAgain={() => {
          setActiveSession(null);
          setRoute('home');
          // The World Cup mode was removed; older saved games can still point to it
          setModeTab((activeSession.modeSource as string) === 'worldcup' ? 'classic' : activeSession.modeSource);
        }}
        onTournamentComplete={handleTournamentMatchComplete}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col sham-pattern-bg text-[#1e1b18]">
      <Navbar
        route={route}
        onNavigate={(r) => {
          soundEngine.playClick();
          setRoute(r);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        savedGamesCount={savedGames.length}
        muted={muted}
        onToggleMute={handleToggleMute}
        canInstallPwa={Boolean(deferredPrompt)}
        onInstallPwa={handleInstallPwa}
      />

      <div className="flex-1">
        {route === 'home' && (
          <>
            <HeroModeHeader
              activeTab={modeTab}
              onSelectTab={(tab) => {
                soundEngine.playClick();
                setModeTab(tab);
              }}
            />

            {modeTab === 'classic' && (
              <CategorySetupView
                key="classic"
                mode="classic"
                categories={allCategories}
                favorites={favorites}
                onToggleFavorite={(id) => setFavorites(toggleFavoriteCategory(id))}
                onStartGame={handleStartClassicGame}
              />
            )}

            {modeTab === 'kids' && (
              <CategorySetupView
                key="kids"
                mode="kids"
                categories={KIDS_CATEGORIES}
                favorites={favorites}
                onToggleFavorite={(id) => setFavorites(toggleFavoriteCategory(id))}
                onStartGame={handleStartClassicGame}
              />
            )}

            {modeTab === 'sham' && (
              <CategorySetupView
                key="sham"
                mode="sham"
                categories={allShamModeCategories}
                initialSelectedIds={['bilad-al-sham', 'sham-drama', 'sham-slang', 'supermarket', 'food-world', 'jamad-hayawan']}
                favorites={favorites}
                onToggleFavorite={(id) => setFavorites(toggleFavoriteCategory(id))}
                onStartGame={handleStartClassicGame}
              />
            )}

            {(modeTab === 'special' || modeTab === 'ramadan') && (
              <SpecialModesView
                mode={modeTab}
                games={SPECIAL_GAMES}
                onStartSpecialGame={handleStartSpecialGame}
              />
            )}

            {modeTab === 'tournament' && (
              <TournamentView
                tournaments={tournaments}
                onCreateTournament={(t) => setTournaments(saveTournament(t))}
                onDeleteTournament={(id) => setTournaments(deleteTournament(id))}
                onPlayMatch={handlePlayTournamentMatch}
              />
            )}
          </>
        )}

        {route === 'my-games' && (
          <MyGamesView
            games={savedGames}
            onResumeGame={(g) => {
              setActiveSession(g);
              setRoute('play');
            }}
            onDeleteGame={(id) => setSavedGames(deleteSavedGame(id))}
            onGoCreate={() => {
              setRoute('home');
              setModeTab('classic');
            }}
          />
        )}

        {route === 'creator' && (
          <CustomCreatorView
            customCategories={customCategories}
            onSaveCategory={(cat) => setCustomCategories(saveCustomCategory(cat))}
            onDeleteCategory={(id) => setCustomCategories(deleteCustomCategory(id))}
          />
        )}

        {route === 'rules' && (
          <RulesAndFaqView
            onStartPlay={() => {
              setRoute('home');
              setModeTab('classic');
            }}
          />
        )}
      </div>

      {/* Clean 4-Color Footer */}
      <div className="sham-ablaq-strip w-full mt-auto" />
      <footer className="bg-[#0F172A] text-white pt-6 pb-24 px-4 sm:px-8 border-t border-[#2563EB]/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShamLogo variant="gold" size="sm" />
            <div className="text-right">
              <p className="text-sm font-black text-[#FBBF24]">ليالي الشام — ديوان المسابقات والتحدّي</p>
              <p className="text-xs text-slate-300 font-semibold">
                تطبيق ويب تفاعلي (PWA) بملء الشاشة للجوال والآيباد والكمبيوتر
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-[#FBBF24]">
            <button onClick={() => setRoute('home')} className="hover:underline cursor-pointer">
              الديوان
            </button>
            <button onClick={() => setRoute('my-games')} className="hover:underline cursor-pointer">
              سهراتي
            </button>
            <button onClick={() => setRoute('creator')} className="hover:underline cursor-pointer">
              صانع الفئات
            </button>
            <button onClick={() => setRoute('rules')} className="hover:underline cursor-pointer">
              قوانين السهرة
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
