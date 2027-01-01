import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  ActiveGameSession,
  AppRoute,
  CategoryDefinition,
  GameLevel,
  GameModeTab,
  LifelineId,
  QuestionSeconds,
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
  repairSavedSession,
  shuffle,
} from './data/catalog';
import {
  deleteCustomCategory,
  deleteSavedGame,
  deleteTournament,
  loadCustomCategories,
  loadFavorites,
  loadLevel,
  loadPrefs,
  loadSavedGames,
  loadSeconds,
  loadTournaments,
  markQuestionsPlayed,
  saveCustomCategory,
  saveGameSession,
  savePrefs,
  saveTournament,
  toggleFavoriteCategory,
} from './utils/storage';
import { soundEngine } from './utils/sound';
import { useRemote } from './utils/tv';
import { HomeView } from './components/HomeView';
import { NewGameView } from './components/NewGameView';
import { ReadyGamesView } from './components/ReadyGamesView';
import { TournamentView } from './components/TournamentView';
import { GamePlayView } from './components/GamePlayView';
import { CustomCreatorView, MyGamesView, ReportsView, RulesView } from './components/SecondaryPages';
import { Pic, Sheet } from './components/ui';
import { useEnglish } from './utils/english';
import {
  clearRoomCodeFromHash,
  normalizeRoomCode,
  onlineRoom,
  readRoomCodeFromHash,
  type LiveSyncState,
  type OnlineRoomSnapshot,
} from './utils/onlineRoom';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [route, setRoute] = useState<AppRoute>('home');

  const [savedGames, setSavedGames] = useState<ActiveGameSession[]>(() => loadSavedGames());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [customCategories, setCustomCategories] = useState<CategoryDefinition[]>(() =>
    loadCustomCategories()
  );
  const [tournaments, setTournaments] = useState<TournamentState[]>(() => loadTournaments());

  const [activeSession, setActiveSession] = useState<ActiveGameSession | null>(null);
  const [activeTournamentId, setActiveTournamentId] = useState<string | null>(null);

  // Cross-network online multiplayer state
  const { tr } = useEnglish();
  const [onlineSnap, setOnlineSnap] = useState<OnlineRoomSnapshot>(() => onlineRoom.getSnapshot());
  const [remoteLive, setRemoteLive] = useState<LiveSyncState | null>(null);
  const [joinSheetOpen, setJoinSheetOpen] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [joinName, setJoinName] = useState('');
  const [joinTeam, setJoinTeam] = useState<0 | 1 | 'spectator'>(1);

  useEffect(() => {
    const unsubState = onlineRoom.subscribeState(setOnlineSnap);
    const unsubSync = onlineRoom.subscribeSync((sess, live) => {
      setActiveSession(sess);
      setRemoteLive(live);
      setJoinSheetOpen(false);
      setRoute('play');
    });
    const checkHash = () => {
      const code = readRoomCodeFromHash();
      if (code) {
        setJoinCode(code);
        setJoinSheetOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => {
      unsubState();
      unsubSync();
      window.removeEventListener('hashchange', checkHash);
    };
  }, []);

  const handleJoinRoomSubmit = () => {
    soundEngine.playClick();
    const cleaned = normalizeRoomCode(joinCode);
    setJoinCode(cleaned);
    onlineRoom
      .joinRoom(cleaned, joinName.trim() || 'ضيف', joinTeam)
      .then(() => {
        clearRoomCodeFromHash();
      })
      .catch(() => {
        // Error message is surfaced via onlineSnap.error
      });
  };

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
    if (onlineRoom.getSnapshot().role === 'guest') return;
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
    level: GameLevel;
    seconds: QuestionSeconds;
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
    seconds: QuestionSeconds;
  }) => {
    const session = createSpecialGameSession(params);
    persistSession(session);
    setRoute('play');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  /** Same teams, categories and settings; only the questions are new. */
  const handleRematch = (g: ActiveGameSession) => {
    const spare = shuffle(allCategories.filter((c) => !g.categories.some((x) => x.id === c.id)));
    // A category the players deleted meanwhile gets another one in its place
    const categories = g.categories.map((c) => allCategories.find((x) => x.id === c.id) || spare.pop()!);
    persistSession(
      createClassicGameSession({
        gameName: g.name,
        categories,
        categoryOwners: g.categoryOwners,
        team1Name: g.teams[0].name,
        team2Name: g.teams[1].name,
        team1Lifelines: g.teams[0].lifelines,
        team2Lifelines: g.teams[1].lifelines,
        team1Players: g.teams[0].players,
        team2Players: g.teams[1].players,
        modeSource: g.modeSource,
        level: g.level,
        seconds: g.seconds,
      })
    );
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  /** Games saved before they knew their tournament are found by the names of the teams. */
  const belongsTo = (g: ActiveGameSession, t: TournamentState, m: TournamentMatch) =>
    g.tournamentMatchId === m.id &&
    (g.tournamentId
      ? g.tournamentId === t.id
      : g.createdAt >= t.createdAt && g.teams[0].name === m.teamA && g.teams[1].name === m.teamB);

  const handlePlayTournamentMatch = (tournamentId: string, match: TournamentMatch) => {
    if (!match.teamA || !match.teamB) return;
    const tournament = tournaments.find((t) => t.id === tournamentId);
    const started = tournament && savedGames.find((g) => belongsTo(g, tournament, match));
    if (started) {
      setActiveSession(repairSavedSession(started));
      go('play');
      return;
    }
    const session = createClassicGameSession({
      gameName: `${match.teamA} ضد ${match.teamB}`,
      categories: shuffle(allCategories).slice(0, tournament?.short ? 3 : 6),
      team1Name: match.teamA,
      team2Name: match.teamB,
      team1Lifelines: ['two_answers', 'call_friend', 'pit'],
      team2Lifelines: ['two_answers', 'call_friend', 'pit'],
      modeSource: 'tournament',
      tournamentMatchId: match.id,
      tournamentId,
      level: loadLevel(),
      seconds: loadSeconds(),
    });
    persistSession(session);
    setRoute('play');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleTournamentMatchComplete = (g: ActiveGameSession) => {
    const [scoreA, scoreB] = g.teams.map((t) => t.score);
    const tourn = tournaments.find((t) => t.matches.some((m) => belongsTo(g, t, m)));
    // The tournament was deleted meanwhile, or this result is already in it
    if (!tourn || scoreA === scoreB || tourn.matches.find((m) => m.id === g.tournamentMatchId)?.winner) {
      setActiveTournamentId(tourn?.id || null);
      setActiveSession(null);
      setRoute('tournament');
      return;
    }

    const updatedMatches = tourn.matches.map((m) => ({ ...m }));
    const target = updatedMatches.find((m) => m.id === g.tournamentMatchId);
    if (target && target.teamA && target.teamB) {
      const winner = scoreA > scoreB ? target.teamA : target.teamB;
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
    setActiveTournamentId(tourn.id);
    setActiveSession(null);
    setRoute('tournament');
  };

  const go = (r: AppRoute) => {
    soundEngine.playClick();
    setRoute(r);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const home = () => {
    if (onlineRoom.getSnapshot().role !== 'offline') {
      onlineRoom.leave();
      setRemoteLive(null);
    }
    go('home');
  };
  useRemote(() => {
    if (route === 'home') return;
    setActiveSession(null);
    home();
  });

  // The phone's back button goes to the home screen instead of leaving the app
  const pushed = useRef(false);
  useEffect(() => {
    const onPop = () => {
      if (!pushed.current) return;
      pushed.current = false;
      if (onlineRoom.getSnapshot().role !== 'offline') {
        onlineRoom.leave();
        setRemoteLive(null);
      }
      setActiveSession(null);
      setRoute('home');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    if (route !== 'home' && !pushed.current) {
      window.history.pushState({ sham: true }, '');
      pushed.current = true;
    } else if (route === 'home' && pushed.current) {
      pushed.current = false;
      window.history.back();
    }
  }, [route]);

  if (route === 'play' && activeSession) {
    const again: Record<string, AppRoute> = {
      kids: 'kids', sham: 'sham', special: 'ready', ramadan: 'ready', tournament: 'tournament',
    };
    return (
      <GamePlayView
        key={activeSession.id}
        session={activeSession}
        darkMode={darkMode}
        muted={muted}
        onToggleDarkMode={handleToggleDarkMode}
        onToggleMute={handleToggleMute}
        onUpdateSession={persistSession}
        onlineSnap={onlineSnap}
        remoteLive={remoteLive}
        guestName={joinName.trim() || 'ضيف'}
        onExit={() => {
          if (onlineRoom.getSnapshot().role !== 'offline') {
            onlineRoom.leave();
            setRemoteLive(null);
          }
          setActiveSession(null);
          setRoute('home');
        }}
        onPlayAgain={() => {
          if (onlineRoom.getSnapshot().role !== 'offline') {
            onlineRoom.leave();
            setRemoteLive(null);
          }
          setActiveSession(null);
          setRoute(again[activeSession.modeSource] || 'new');
        }}
        onRematch={activeSession.boardType === 'classic' && !activeSession.tournamentMatchId ? () => handleRematch(activeSession) : undefined}
        onTournamentComplete={() => handleTournamentMatchComplete(activeSession)}
      />
    );
  }

  const newGame = (mode: 'classic' | 'kids' | 'sham') => (
    <NewGameView
      key={mode}
      mode={mode}
      categories={mode === 'kids' ? KIDS_CATEGORIES : mode === 'sham' ? allShamModeCategories : allCategories}
      initialSelectedIds={
        mode === 'sham' ? ['bilad-al-sham', 'sham-drama', 'sham-slang', 'supermarket', 'food-world', 'jamad-hayawan'] : undefined
      }
      favorites={favorites}
      onToggleFavorite={(id) => setFavorites(toggleFavoriteCategory(id))}
      onStartGame={handleStartClassicGame}
      onBack={home}
    />
  );

  return (
    <div className="app" data-theme={darkMode ? 'dark' : 'light'}>
      {(route === 'home' || route === 'play') && (
        <HomeView
          lastGame={savedGames.find((g) => !g.completed) || null}
          muted={muted}
          darkMode={darkMode}
          onToggleMute={handleToggleMute}
          onToggleDarkMode={handleToggleDarkMode}
          onGo={go}
          onResume={(g) => {
            setActiveSession(repairSavedSession(g));
            go('play');
          }}
          onJoinOnline={() => {
            soundEngine.playClick();
            setJoinSheetOpen(true);
          }}
          canInstall={Boolean(deferredPrompt)}
          onInstall={handleInstallPwa}
        />
      )}
      {joinSheetOpen && (
        <Sheet
          title={tr('انضم لغرفة أونلاين')}
          onClose={() => {
            if (onlineSnap.status === 'connecting') onlineRoom.leave();
            setJoinSheetOpen(false);
            clearRoomCodeFromHash();
          }}
        >
          <div className="grid gap-4">
            <label className="grid gap-1.5 text-start">
              <span className="text-base font-bold text-[var(--soft)]">{tr('كود الغرفة أو رابط الدعوة')}</span>
              <input
                dir="ltr"
                className="field text-center font-mono text-2xl font-extrabold uppercase tracking-[0.22em]"
                value={joinCode}
                onChange={(e) => setJoinCode(normalizeRoomCode(e.target.value))}
                placeholder="ABC234"
                autoComplete="off"
              />
            </label>
            <label className="grid gap-1.5 text-start">
              <span className="text-base font-bold text-[var(--soft)]">{tr('اسمك')}</span>
              <input
                className="field"
                value={joinName}
                onChange={(e) => setJoinName(e.target.value)}
                placeholder={tr('مثال: أحمد')}
                maxLength={24}
              />
            </label>
            <div className="grid gap-1.5 text-start">
              <span className="text-base font-bold text-[var(--soft)]">{tr('اختر فريقك')}</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setJoinTeam(0)}
                  className={`key !min-h-12 !px-2 text-base ${joinTeam === 0 ? 'key-t1' : ''}`}
                >
                  {tr('الفريق الأول')}
                </button>
                <button
                  type="button"
                  onClick={() => setJoinTeam(1)}
                  className={`key !min-h-12 !px-2 text-base ${joinTeam === 1 ? 'key-t2' : ''}`}
                >
                  {tr('الفريق الثاني')}
                </button>
                <button
                  type="button"
                  onClick={() => setJoinTeam('spectator')}
                  className={`key !min-h-12 !px-2 text-base ${joinTeam === 'spectator' ? 'key-blue' : ''}`}
                >
                  {tr('مشاهد')}
                </button>
              </div>
            </div>
            {onlineSnap.error && (
              <p role="alert" className="rounded-2xl bg-[var(--t2-soft)] px-4 py-2.5 text-center text-base font-bold text-[var(--t2-text)]">
                {tr(onlineSnap.error)}
              </p>
            )}
            <button
              type="button"
              disabled={onlineSnap.status === 'connecting' || joinCode.length < 4}
              onClick={handleJoinRoomSubmit}
              className="key key-lamp key-big w-full"
            >
              <Pic e="🌍" size={28} />
              {onlineSnap.status === 'connecting' ? tr('جاري الاتصال...') : tr('اتصل بالغرفة')}
            </button>
          </div>
        </Sheet>
      )}
      {route === 'new' && newGame('classic')}
      {route === 'kids' && newGame('kids')}
      {route === 'sham' && newGame('sham')}
      {route === 'ready' && (
        <ReadyGamesView games={SPECIAL_GAMES} onStart={handleStartSpecialGame} onSham={() => go('sham')} onBack={home} />
      )}
      {route === 'tournament' && (
        <TournamentView
          tournaments={tournaments}
          onCreateTournament={(t) => setTournaments(saveTournament(t))}
          onDeleteTournament={(id) => setTournaments(deleteTournament(id))}
          onPlayMatch={handlePlayTournamentMatch}
          initialId={activeTournamentId}
          isStarted={(t, m) => savedGames.some((g) => belongsTo(g, t, m))}
          onBack={home}
        />
      )}
      {route === 'my-games' && (
        <MyGamesView
          games={savedGames}
          onResumeGame={(g) => {
            setActiveSession(repairSavedSession(g));
            setRoute('play');
          }}
          onDeleteGame={(id) => setSavedGames(deleteSavedGame(id))}
          onStart={() => go('new')}
          onOpenReports={() => go('reports')}
          onBack={home}
        />
      )}
      {route === 'reports' && <ReportsView onBack={() => go('my-games')} />}
      {route === 'creator' && (
        <CustomCreatorView
          customCategories={customCategories}
          onSaveCategory={(cat) => setCustomCategories(saveCustomCategory(cat))}
          onDeleteCategory={(id) => setCustomCategories(deleteCustomCategory(id))}
          onPlay={() => go('new')}
          onBack={home}
        />
      )}
      {route === 'rules' && <RulesView onStart={() => go('new')} onBack={home} />}
    </div>
  );
}

export default App;
