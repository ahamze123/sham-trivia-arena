import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Pause,
  Play,
  RotateCcw,
  Sun,
  Moon,
  LogOut,
  LayoutGrid,
  Flag,
  ArrowLeftRight,
  Volume2,
  VolumeX,
  PhoneCall,
  AlertTriangle,
  ChevronRight,
  Trophy,
  X,
  Zap,
  Square,
} from 'lucide-react';
import type { ActiveGameSession, BoardTile, LifelineId } from '../types/game';
import { CategoryArt } from './CategoryArt';
import { VisualChallengeCard, VisualGridCard } from './VisualClueRenderer';
import { getLifelineDef, LifelineIconSvg, SeenJeemLogo } from './Icons';
import { soundEngine } from '../utils/sound';

interface GamePlayViewProps {
  session: ActiveGameSession;
  darkMode: boolean;
  muted: boolean;
  onToggleDarkMode: () => void;
  onToggleMute: () => void;
  onUpdateSession: (next: ActiveGameSession) => void;
  onExit: () => void;
  onPlayAgain: () => void;
  onTournamentComplete?: (matchId: string, scoreA: number, scoreB: number) => void;
}

function formatMMSS(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const GamePlayView: React.FC<GamePlayViewProps> = ({
  session,
  darkMode,
  muted,
  onToggleDarkMode,
  onToggleMute,
  onUpdateSession,
  onExit,
  onPlayAgain,
  onTournamentComplete,
}) => {
  // Question timer (0..60s count-up matching seenjeemkw.com, plus 10s steal countdown)
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [stealMode, setStealMode] = useState(false);
  const [stealRemaining, setStealRemaining] = useState(10);

  // Call-a-friend 60s circular countdown state
  const [callFriendState, setCallFriendState] = useState<'idle' | 'ready' | 'running' | 'done'>('idle');
  const [callFriendTeam, setCallFriendTeam] = useState<0 | 1 | null>(null);
  const [callFriendSecs, setCallFriendSecs] = useState(60);

  // Rest lifeline (استريح) player bench modal
  const [restPromptTeam, setRestPromptTeam] = useState<0 | 1 | null>(null);
  const [restCustomPlayer, setRestCustomPlayer] = useState('');

  // VAR modal & End Game modal
  const [varOpen, setVarOpen] = useState(false);
  const [endConfirmOpen, setEndConfirmOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const confettiFiredRef = useRef(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 4200);
  };

  const activeTile: BoardTile | null = useMemo(
    () => session.tiles.find((t) => t.tileId === session.activeTileId) || null,
    [session.tiles, session.activeTileId]
  );

  const activeCategory = useMemo(
    () => session.categories.find((c) => c.id === activeTile?.categoryId) || null,
    [session.categories, activeTile]
  );

  // Reset timers & stop any active guess audio whenever stage or tile changes
  useEffect(() => {
    soundEngine.stopGuessSound();
    if (session.stage === 'question') {
      setElapsedSeconds(0);
      setTimerPaused(false);
      setStealMode(false);
      setStealRemaining(10);
      setCallFriendState('idle');
      setCallFriendTeam(null);
      setCallFriendSecs(60);
      setRestPromptTeam(null);
    }
    return () => {
      soundEngine.stopGuessSound();
    };
  }, [session.activeTileId, session.stage]);

  // Main Question Timer Effect
  useEffect(() => {
    if (session.stage !== 'question' || timerPaused || callFriendState === 'running') return;

    const id = window.setInterval(() => {
      if (stealMode) {
        setStealRemaining((prev) => {
          if (prev <= 1) {
            soundEngine.playTimeUp();
            setTimerPaused(true);
            return 0;
          }
          if (prev <= 4) soundEngine.playTick(true);
          return prev - 1;
        });
      } else {
        setElapsedSeconds((prev) => {
          const next = prev + 1;
          if (next === 60) {
            soundEngine.playTimeUp();
            setTimerPaused(true);
          } else if (next >= 50 && next < 60) {
            soundEngine.playTick(true);
          }
          return next;
        });
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, [session.stage, timerPaused, stealMode, callFriendState]);

  // Call-a-Friend 60s Circular Countdown Effect
  useEffect(() => {
    if (callFriendState !== 'running') return;
    const id = window.setInterval(() => {
      setCallFriendSecs((prev) => {
        if (prev <= 1) {
          soundEngine.playTimeUp();
          setCallFriendState('done');
          return 0;
        }
        if (prev <= 6) soundEngine.playTick(true);
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [callFriendState]);

  // Victory Confetti & Fanfare on results stage
  useEffect(() => {
    if (session.stage === 'results' && !confettiFiredRef.current) {
      confettiFiredRef.current = true;
      soundEngine.playVictory();
      const colors = ['#e61e25', '#ff7445', '#ffbe27', '#22a522', '#6cafe5'];
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 }, colors });
      window.setTimeout(() => {
        confetti({ particleCount: 65, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors });
        confetti({ particleCount: 65, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors });
      }, 350);
    } else if (session.stage !== 'results') {
      confettiFiredRef.current = false;
    }
  }, [session.stage]);

  // Manual ±100 score adjust
  const adjustScore = (teamIndex: 0 | 1, delta: number) => {
    soundEngine.playClick();
    const teams: [typeof session.teams[0], typeof session.teams[1]] = [
      { ...session.teams[0] },
      { ...session.teams[1] },
    ];
    teams[teamIndex].score = Math.max(0, teams[teamIndex].score + delta);
    onUpdateSession({ ...session, teams });
  };

  // Swap turn manually
  const toggleTurn = () => {
    soundEngine.playClick();
    onUpdateSession({
      ...session,
      currentTurn: session.currentTurn === 0 ? 1 : 0,
      armedPitTeam: null,
    });
  };

  // Pre-question Pit (الحفرة) activation on board
  const handleTogglePitOnBoard = (teamIndex: 0 | 1) => {
    const team = session.teams[teamIndex];
    if (!team.lifelines.includes('pit') || team.usedLifelines.includes('pit')) return;
    if (session.currentTurn !== teamIndex) {
      showToast(`الحفرة تُفعَّل فقط للفريق صاحب الدور (${session.teams[session.currentTurn].name})`);
      return;
    }
    if (session.armedPitTeam === teamIndex) {
      soundEngine.playClick();
      onUpdateSession({ ...session, armedPitTeam: null });
      showToast('تم إلغاء تفعيل الحفرة');
    } else {
      soundEngine.playLifeline('pit');
      onUpdateSession({ ...session, armedPitTeam: teamIndex });
      showToast(`تم تفعيل الحفرة لفريق ${team.name}! اختر سؤالك الآن`);
    }
  };

  // Open a tile from the board
  const handleOpenTile = (tile: BoardTile) => {
    if (tile.played) return;
    soundEngine.playSelectTile();

    const teams: [typeof session.teams[0], typeof session.teams[1]] = [
      { ...session.teams[0], usedLifelines: [...session.teams[0].usedLifelines] },
      { ...session.teams[1], usedLifelines: [...session.teams[1].usedLifelines] },
    ];

    let activeLifeline = null;
    if (session.armedPitTeam !== null) {
      const pitTeam = session.armedPitTeam;
      if (!teams[pitTeam].usedLifelines.includes('pit')) {
        teams[pitTeam].usedLifelines.push('pit');
      }
      activeLifeline = { teamIndex: pitTeam, lifeline: 'pit' as LifelineId };
    }

    onUpdateSession({
      ...session,
      teams,
      stage: 'question',
      activeTileId: tile.tileId,
      armedPitTeam: null,
      activeQuestionLifeline: activeLifeline,
    });
  };

  // Activate a post-question lifeline inside Question Stage
  const handleUseQuestionLifeline = (teamIndex: 0 | 1, lifelineId: LifelineId) => {
    if (lifelineId === 'pit') {
      showToast('الحفرة تُستخدم فقط من اللوحة قبل رؤية السؤال!');
      return;
    }
    const team = session.teams[teamIndex];
    if (team.usedLifelines.includes(lifelineId)) return;
    if (session.activeQuestionLifeline) {
      showToast('تم استخدام وسيلة مساعدة بالفعل في هذا السؤال.');
      return;
    }

    if (lifelineId === 'call_friend') {
      soundEngine.playLifeline('call_friend');
      setCallFriendTeam(teamIndex);
      setCallFriendState('ready');
      setCallFriendSecs(60);
      setTimerPaused(true);

      const teams: [typeof session.teams[0], typeof session.teams[1]] = [
        { ...session.teams[0], usedLifelines: [...session.teams[0].usedLifelines] },
        { ...session.teams[1], usedLifelines: [...session.teams[1].usedLifelines] },
      ];
      teams[teamIndex].usedLifelines.push('call_friend');
      onUpdateSession({
        ...session,
        teams,
        activeQuestionLifeline: { teamIndex, lifeline: 'call_friend' },
      });
      return;
    }

    if (lifelineId === 'rest') {
      soundEngine.playLifeline('rest');
      setRestPromptTeam(teamIndex);
      setRestCustomPlayer('');
      return;
    }

    // two_answers or trap
    soundEngine.playLifeline(lifelineId);
    const teams: [typeof session.teams[0], typeof session.teams[1]] = [
      { ...session.teams[0], usedLifelines: [...session.teams[0].usedLifelines] },
      { ...session.teams[1], usedLifelines: [...session.teams[1].usedLifelines] },
    ];
    teams[teamIndex].usedLifelines.push(lifelineId);
    onUpdateSession({
      ...session,
      teams,
      activeQuestionLifeline: { teamIndex, lifeline: lifelineId },
    });

    if (lifelineId === 'two_answers') {
      showToast(`جاوب جوابين مُفعّل لفريق ${team.name}! يحق لهم إجابتان.`);
    } else if (lifelineId === 'trap') {
      const oppName = session.teams[teamIndex === 0 ? 1 : 0].name;
      showToast(`الفخ مُفعّل! السؤال محوّل إلى ${oppName} — إذا أخطأ يُخصم منه النقاط!`);
    }
  };

  const confirmRestLifeline = (playerName: string) => {
    if (restPromptTeam === null) return;
    const teamIndex = restPromptTeam;
    const teams: [typeof session.teams[0], typeof session.teams[1]] = [
      { ...session.teams[0], usedLifelines: [...session.teams[0].usedLifelines] },
      { ...session.teams[1], usedLifelines: [...session.teams[1].usedLifelines] },
    ];
    teams[teamIndex].usedLifelines.push('rest');
    onUpdateSession({
      ...session,
      teams,
      activeQuestionLifeline: {
        teamIndex,
        lifeline: 'rest',
        benchedPlayer: playerName.trim() || 'أقوى لاعب في الفريق المنافس',
      },
    });
    setRestPromptTeam(null);
    showToast(`استريح مُفعّل! تم إبعاد "${playerName.trim() || 'اللاعب المختار'}" عن هذا السؤال.`);
  };

  // Award points & resolve question
  const handleResolveQuestion = (winner: 0 | 1 | 'none') => {
    if (!activeTile) return;
    const pts = activeTile.points;
    const teams: [typeof session.teams[0], typeof session.teams[1]] = [
      { ...session.teams[0] },
      { ...session.teams[1] },
    ];

    const ll = session.activeQuestionLifeline;
    let feedbackMsg = '';

    if (winner === 0 || winner === 1) {
      soundEngine.playAwardPoints();
      teams[winner].score += pts;
      teams[winner].correctCount += 1;

      // Official الحفرة rule: if the pit activator answered correctly, deduct same points from opponent!
      if (ll && ll.lifeline === 'pit' && ll.teamIndex === winner) {
        const opp: 0 | 1 = winner === 0 ? 1 : 0;
        teams[opp].score = Math.max(0, teams[opp].score - pts);
        feedbackMsg = `الحفرة نجحت! +${pts} لـ ${teams[winner].name} وخصم -${pts} من ${teams[opp].name}!`;
      } else {
        feedbackMsg = `+${pts} نقطة لـ ${teams[winner].name}!`;
      }
    } else {
      soundEngine.playNoPoints();
      // Official الفخ rule: if Trap was used by Team X to pass question to Opponent, and Opponent failed ("none"), deduct pts from Opponent!
      if (ll && ll.lifeline === 'trap') {
        const opp: 0 | 1 = ll.teamIndex === 0 ? 1 : 0;
        teams[opp].score = Math.max(0, teams[opp].score - pts);
        feedbackMsg = `الفخ نجح! أخطأ ${teams[opp].name} وخسر -${pts} نقطة!`;
      } else {
        feedbackMsg = 'لم يحصل أي فريق على النقاط.';
      }
    }

    const updatedTiles = session.tiles.map((t) =>
      t.tileId === activeTile.tileId ? { ...t, played: true, awardedTo: winner } : t
    );

    const allPlayed = updatedTiles.every((t) => t.played);
    const nextTurn: 0 | 1 = session.currentTurn === 0 ? 1 : 0;

    if (feedbackMsg) showToast(feedbackMsg);

    onUpdateSession({
      ...session,
      teams,
      tiles: updatedTiles,
      currentTurn: nextTurn,
      activeTileId: null,
      activeQuestionLifeline: null,
      armedPitTeam: null,
      stage: allPlayed ? 'results' : 'board',
      completed: allPlayed,
    });
  };

  // ==================== RESULTS / CELEBRATION SCREEN (Screenshot 379) ====================
  if (session.stage === 'results') {
    const t0 = session.teams[0];
    const t1 = session.teams[1];
    const isTie = t0.score === t1.score;
    const winnerIdx: 0 | 1 | null = isTie ? null : t0.score > t1.score ? 0 : 1;
    const winnerTeam = winnerIdx !== null ? session.teams[winnerIdx] : null;
    const playedCount = session.tiles.filter((t) => t.played).length;

    return (
      <div className="min-h-screen bg-[#f8f9fb] relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8 select-none">
        {/* Top-left mute button */}
        <button
          onClick={onToggleMute}
          className="fixed top-5 left-5 z-20 w-10 h-10 rounded-full bg-white border border-gray-200 text-[#e64427] flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 transition-transform"
          title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>

        {/* Left & Right Festive Party Poppers SVGs matching seenjeemkw.com */}
        <svg
          viewBox="0 0 220 260"
          className="pointer-events-none hidden md:block fixed bottom-0 left-0 w-48 lg:w-64 opacity-95"
          fill="none"
        >
          <path d="M0 260 L78 164 L132 216 Z" fill="#f97316" />
          <path d="M22 234 L88 174 M42 248 L106 190 M64 256 L120 206" stroke="#fbbf24" strokeWidth="8" />
          <ellipse cx="105" cy="190" rx="37" ry="12" transform="rotate(44 105 190)" fill="#a90000" />
          <path d="M106 176 Q140 120 110 85 Q148 92 150 40" stroke="#e61e25" strokeWidth="8" strokeLinecap="round" />
          <path d="M88 160 Q70 96 104 54" stroke="#ff7445" strokeWidth="6" strokeLinecap="round" />
          <circle cx="164" cy="130" r="24" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 6" />
          <circle cx="62" cy="96" r="18" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3 5" />
        </svg>

        <svg
          viewBox="0 0 220 260"
          className="pointer-events-none hidden md:block fixed bottom-0 right-0 w-48 lg:w-64 opacity-95 -scale-x-100"
          fill="none"
        >
          <path d="M0 260 L78 164 L132 216 Z" fill="#f97316" />
          <path d="M22 234 L88 174 M42 248 L106 190 M64 256 L120 206" stroke="#fbbf24" strokeWidth="8" />
          <ellipse cx="105" cy="190" rx="37" ry="12" transform="rotate(44 105 190)" fill="#a90000" />
          <path d="M106 176 Q140 120 110 85 Q148 92 150 40" stroke="#e61e25" strokeWidth="8" strokeLinecap="round" />
          <path d="M88 160 Q70 96 104 54" stroke="#ff7445" strokeWidth="6" strokeLinecap="round" />
          <circle cx="164" cy="130" r="24" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 6" />
          <circle cx="62" cy="96" r="18" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3 5" />
        </svg>

        <div className="relative z-10 max-w-2xl w-full text-center animate-sj-pop">
          {/* Crimson Logo Dome straddling top of arched orange banner */}
          <div className="relative inline-flex flex-col items-center mb-6">
            <div className="w-28 h-16 rounded-t-full bg-gradient-to-b from-[#e61e25] to-[#ff6a33] flex items-center justify-center pt-2 shadow-md -mb-3 relative z-10">
              <SeenJeemLogo variant="white" size="sm" />
            </div>
            <div className="px-12 sm:px-20 py-5 sm:py-6 rounded-full bg-gradient-to-b from-[#ff8b1f] to-[#ff6a13] text-white shadow-xl border-4 border-white/60">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight drop-shadow-sm">
                {isTie ? 'تعادل مثير!' : 'مبروك الفوز'}
              </h1>
            </div>
          </div>

          {/* Winner Name */}
          <h2 className="text-3xl sm:text-5xl font-black text-[#f05423] mb-8">
            {isTie ? `${t0.name} ⚖️ ${t1.name}` : winnerTeam?.name}
          </h2>

          {/* Score Shields (Exact Seen Jeem design with golden crown on winner!) */}
          <div className="flex flex-wrap items-end justify-center gap-6 sm:gap-10 mb-8">
            {[0, 1].map((idx) => {
              const team = session.teams[idx];
              const isWinner = winnerIdx === idx || isTie;
              return (
                <div key={idx} className="relative w-44 sm:w-52">
                  {/* Golden Crown on winner */}
                  {isWinner && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10 animate-sj-float">
                      <svg viewBox="0 0 64 44" className="w-14 h-10 drop-shadow-md">
                        <path
                          d="M6 36 L12 12 L25 23 L32 6 L39 23 L52 12 L58 36 Z"
                          fill="#fbbf24"
                          stroke="#d97706"
                          strokeWidth="3"
                          strokeLinejoin="round"
                        />
                        <circle cx="32" cy="6" r="4" fill="#fde047" />
                        <circle cx="12" cy="12" r="3.5" fill="#fde047" />
                        <circle cx="52" cy="12" r="3.5" fill="#fde047" />
                      </svg>
                    </div>
                  )}

                  <div className="rounded-[26px] overflow-hidden shadow-xl border-2 border-white">
                    <div className="bg-[#2a2a2d] text-white py-3 px-4 font-extrabold text-base sm:text-lg truncate">
                      {team.name}
                    </div>
                    <div
                      className={`py-4 px-4 text-white font-black text-3xl sm:text-4xl ${
                        isWinner ? 'sj-winner-shield-win' : 'sj-winner-shield-lose'
                      }`}
                    >
                      {team.score}
                    </div>
                  </div>
                  <p className="mt-2 text-xs font-bold text-gray-500">
                    إجابات صحيحة: {team.correctCount} • وسائل مستخدمة: {team.usedLifelines.length}/3
                  </p>
                </div>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-bold text-gray-500 mb-8">
            {session.name} • تم لعب {playedCount} من {session.tiles.length} سؤال
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {session.tournamentMatchId && onTournamentComplete && (
              <button
                onClick={() =>
                  onTournamentComplete(session.tournamentMatchId!, t0.score, t1.score)
                }
                className="px-8 py-3.5 rounded-full bg-[#1b804e] hover:bg-[#14653d] text-white font-black text-base sm:text-lg shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
              >
                <Trophy className="w-5 h-5" />
                <span>اعتماد النتيجة والعودة للبطولة</span>
              </button>
            )}

            <button
              onClick={() => {
                soundEngine.playClick();
                onExit();
              }}
              className="px-8 py-3.5 rounded-full bg-[#c60b16] hover:bg-[#a30811] text-white font-black text-base sm:text-lg shadow-lg flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-105"
            >
              <LogOut className="w-5 h-5" />
              <span>الخروج</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onPlayAgain();
              }}
              className="px-8 py-3.5 rounded-full bg-[#ff7e1a] hover:bg-[#ea6d0e] text-white font-black text-base sm:text-lg shadow-lg flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-105"
            >
              <span>العب مرة ثانية</span>
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== SHARED IN-GAME SHELL (TOP BAR + CONTENT) ====================
  const bgMain = darkMode ? 'bg-[#2b2b2d] text-white' : 'bg-[#ffffff] text-[#241f1f]';
  const accentBtn = darkMode ? 'bg-[#f26532] hover:bg-[#de5524]' : 'bg-[#a90000] hover:bg-[#8d0000]';
  const accentText = darkMode ? 'text-white' : 'text-[#a90000]';
  const accentRing = darkMode ? '#f26532' : '#a90000';

  const renderSidebarTeamBlock = (teamIdx: 0 | 1) => {
    const team = session.teams[teamIdx];
    const isCurrentTurn = session.currentTurn === teamIdx;
    const isQuestionStage = session.stage === 'question';
    const activeLL =
      session.activeQuestionLifeline?.teamIndex === teamIdx
        ? session.activeQuestionLifeline
        : null;

    return (
      <div key={teamIdx} className="text-center">
        <div
          className={`rounded-full py-2 px-4 font-black text-sm sm:text-base text-white shadow-sm mb-2 flex items-center justify-center gap-2 ${
            darkMode ? 'bg-[#f26532]' : 'bg-[#a90000]'
          } ${isCurrentTurn ? 'ring-2 ring-amber-300' : 'opacity-90'}`}
        >
          <span className="truncate">{team.name}</span>
          {isCurrentTurn && <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />}
        </div>

        <div className={`text-3xl sm:text-4xl font-black mb-1 ${darkMode ? 'text-white' : 'text-[#a90000]'}`}>
          {team.score}
        </div>

        <p className={`text-xs font-extrabold mb-2 ${darkMode ? 'text-gray-300' : 'text-[#241f1f]'}`}>
          وسائل المساعدة
        </p>

        {/* If this team has an active lifeline banner (e.g. الحفرة / جاوب جوابين / استريح / الفخ) */}
        {activeLL && activeLL.lifeline !== 'call_friend' ? (
          <div className="bg-[#232333] text-white rounded-full py-2 px-4 font-black text-sm flex items-center justify-center gap-2 shadow-md animate-sj-pop">
            <LifelineIconSvg id={activeLL.lifeline} className="w-5 h-5" />
            <span>{getLifelineDef(activeLL.lifeline).name}</span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2.5">
            {team.lifelines.map((llId) => {
              const def = getLifelineDef(llId);
              const used = team.usedLifelines.includes(llId);
              const isBeforeOnly = def.timing === 'before';
              const canClick =
                isQuestionStage && !used && !isBeforeOnly && !session.activeQuestionLifeline;

              return (
                <button
                  key={llId}
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && handleUseQuestionLifeline(teamIdx, llId)}
                  title={`${def.name} (${def.timingLabel})`}
                  className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all ${
                    used
                      ? 'bg-gray-200/40 border-gray-400/50 opacity-35 grayscale cursor-not-allowed line-through'
                      : canClick
                        ? 'bg-white cursor-pointer hover:scale-110 shadow-sm'
                        : 'bg-gray-100/70 border-gray-300 opacity-50 grayscale cursor-not-allowed'
                  }`}
                  style={canClick ? { borderColor: accentRing } : undefined}
                >
                  <LifelineIconSvg
                    id={llId}
                    className="w-5 h-5"
                    color={canClick ? accentRing : '#888888'}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // Call-a-friend SVG ring stroke calculations
  const cfRadius = 48;
  const cfCircumference = 2 * Math.PI * cfRadius;
  const cfDashOffset = cfCircumference * (1 - callFriendSecs / 60);

  return (
    <div className={`min-h-screen flex flex-col ${bgMain} transition-colors duration-300`}>
      {/* ==================== TOP GAME BAR (Screenshots 238 & 245) ==================== */}
      <header
        className={`${
          darkMode ? 'sj-topbar-dark-gradient' : 'sj-hero-gradient'
        } text-white px-3 sm:px-6 h-16 flex items-center justify-between gap-2 shadow-md sticky top-0 z-30`}
      >
        {/* Right: Logo + Turn Indicator Pill */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <SeenJeemLogo variant={darkMode ? 'orange' : 'white'} size="sm" className="shrink-0" />
          <button
            onClick={toggleTurn}
            title="اضغط لتبديل الدور يدوياً"
            className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-sm cursor-pointer transition-transform hover:scale-105 truncate ${
              darkMode ? 'bg-[#f26532] text-white' : 'bg-[#8f0000] text-white'
            }`}
          >
            <span className="truncate">دور فريق : {session.teams[session.currentTurn].name}</span>
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0 opacity-90" />
          </button>
        </div>

        {/* Center: Game Name */}
        <h1 className="hidden md:block text-lg lg:text-xl font-black tracking-tight truncate max-w-xs lg:max-w-md">
          {session.name}
        </h1>

        {/* Left: Dark/Light Switch + Sound + Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Seen Jeem Dark/Light Mode Switch */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onToggleDarkMode();
            }}
            title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
            className="w-12 h-6 rounded-full border border-white/70 bg-black/20 p-0.5 flex items-center cursor-pointer transition-all"
          >
            <span
              className={`w-5 h-5 rounded-full bg-white text-[#e64427] flex items-center justify-center transition-transform ${
                darkMode ? '-translate-x-5' : 'translate-x-0'
              }`}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </span>
          </button>

          <button
            onClick={onToggleMute}
            className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
            title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setEndConfirmOpen(true);
            }}
            className="px-2.5 py-1 rounded-full hover:bg-white/15 text-xs sm:text-sm font-extrabold flex items-center gap-1 cursor-pointer"
          >
            <Flag className="w-4 h-4" />
            <span className="hidden sm:inline">انتهاء اللعبة</span>
          </button>

          {session.stage !== 'board' && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onUpdateSession({ ...session, stage: 'board', activeTileId: null });
              }}
              className="px-2.5 py-1 rounded-full hover:bg-white/15 text-xs sm:text-sm font-extrabold flex items-center gap-1 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">الرجوع للوحة</span>
            </button>
          )}

          <button
            onClick={() => {
              soundEngine.playClick();
              onExit();
            }}
            className="px-2.5 py-1 rounded-full hover:bg-white/15 text-xs sm:text-sm font-extrabold flex items-center gap-1 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">الخروج</span>
          </button>
        </div>
      </header>

      {/* Floating Live Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#232333] text-white px-6 py-2.5 rounded-full font-extrabold text-sm shadow-2xl border border-[#ff7445]/60 animate-sj-pop text-center max-w-[92vw]">
          {toastMsg}
        </div>
      )}

      {/* ==================== STAGE 1: MAIN BOARD ==================== */}
      {session.stage === 'board' && (
        <>
          <main className="flex-1 p-3 sm:p-5 flex flex-col justify-center max-w-[1520px] w-full mx-auto">
            {/* Armed الحفرة Banner */}
            {session.armedPitTeam !== null && (
              <div className="mb-3 px-5 py-2.5 rounded-2xl bg-[#232333] text-white flex flex-wrap items-center justify-between gap-2 shadow-md border-2 border-[#a66a3c] animate-sj-pop">
                <div className="flex items-center gap-2 font-black text-sm">
                  <LifelineIconSvg id="pit" className="w-5 h-5" color="#fbbf24" />
                  <span>
                    الحفرة مُفعّلة لفريق {session.teams[session.armedPitTeam].name}! اختر سؤالك الآن لخصم نقاطه من الفريق المنافس عند الإجابة الصحيحة.
                  </span>
                </div>
                <button
                  onClick={() => onUpdateSession({ ...session, armedPitTeam: null })}
                  className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                >
                  إلغاء الحفرة
                </button>
              </div>
            )}

            {/* CLASSIC 6-CATEGORY BOARD (3 columns × 2 rows — Exact Screenshot 407) */}
            {session.boardType === 'classic' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {session.categories.map((cat) => {
                  const rightTiles = session.tiles
                    .filter((t) => t.categoryId === cat.id && t.side === 'right')
                    .sort((a, b) => a.points - b.points);
                  const leftTiles = session.tiles
                    .filter((t) => t.categoryId === cat.id && t.side === 'left')
                    .sort((a, b) => a.points - b.points);

                  const catBarColor =
                    cat.isCustom || cat.accentColor === 'emerald'
                      ? 'bg-[#1b804e]'
                      : cat.accentColor === 'gold' || cat.isKids
                        ? 'bg-[#fbb81d]'
                        : cat.accentColor === 'blue'
                          ? 'bg-[#1a5ffa]'
                          : 'bg-[#ff7445]';

                  const ownerIdx = session.categoryOwners?.[cat.id];
                  const diffLabel = (pts: number) =>
                    pts === 200 ? 'سهل' : pts === 400 ? 'متوسط' : 'صعب';

                  return (
                    <div
                      key={cat.id}
                      className="grid grid-cols-[1fr_1.45fr_1fr] gap-2 items-stretch"
                    >
                      {/* Right column of 3 point tiles (200 سهل, 400 متوسط, 600 صعب) */}
                      <div className="flex flex-col gap-2">
                        {rightTiles.map((tile) => (
                          <button
                            key={tile.tileId}
                            disabled={tile.played}
                            onClick={() => handleOpenTile(tile)}
                            className={`flex-1 min-h-[54px] sm:min-h-[62px] rounded-r-full rounded-l-xl font-black transition-all flex flex-col items-center justify-center leading-none relative ${
                              tile.played
                                ? darkMode
                                  ? 'bg-[#363638] text-[#5e5e62] cursor-default'
                                  : 'bg-[#f2f2f2] text-[#c7c7cc] cursor-default'
                                : darkMode
                                  ? 'bg-[#4a4a4d] hover:bg-[#5c5c60] text-white cursor-pointer hover:scale-[1.03] shadow-xs'
                                  : 'bg-[#d5d7da] hover:bg-[#c5c8ce] text-[#a90000] cursor-pointer hover:scale-[1.03] shadow-xs'
                            }`}
                          >
                            <span className="text-xl sm:text-2xl">{tile.points}</span>
                            <span className="text-[10px] font-bold opacity-70 mt-0.5">
                              {diffLabel(tile.points)}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Center Category Card */}
                      <div className="rounded-2xl overflow-hidden shadow-md flex flex-col border border-black/10 bg-[#cfe2f3]">
                        <div className="flex-1 min-h-[120px] relative">
                          <CategoryArt artKey={cat.artKey} className="w-full h-full object-cover" />
                          {cat.flagEmoji && (
                            <span className="absolute top-1.5 right-1.5 text-base drop-shadow-xs">
                              {cat.flagEmoji}
                            </span>
                          )}
                          {ownerIdx !== undefined && (
                            <span
                              className={`absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full text-[9px] font-black text-white shadow-xs ${
                                ownerIdx === 0 ? 'bg-[#a90000]/90' : 'bg-[#0f6fa8]/90'
                              }`}
                            >
                              {session.teams[ownerIdx].name}
                            </span>
                          )}
                        </div>
                        <div
                          className={`${catBarColor} text-white text-center py-2 px-1.5 font-black text-xs sm:text-sm leading-tight truncate`}
                        >
                          {cat.name}
                        </div>
                      </div>

                      {/* Left column of 3 point tiles (200 سهل, 400 متوسط, 600 صعب) */}
                      <div className="flex flex-col gap-2">
                        {leftTiles.map((tile) => (
                          <button
                            key={tile.tileId}
                            disabled={tile.played}
                            onClick={() => handleOpenTile(tile)}
                            className={`flex-1 min-h-[54px] sm:min-h-[62px] rounded-l-full rounded-r-xl font-black transition-all flex flex-col items-center justify-center leading-none ${
                              tile.played
                                ? darkMode
                                  ? 'bg-[#363638] text-[#5e5e62] cursor-default'
                                  : 'bg-[#f2f2f2] text-[#c7c7cc] cursor-default'
                                : darkMode
                                  ? 'bg-[#4a4a4d] hover:bg-[#5c5c60] text-white cursor-pointer hover:scale-[1.03] shadow-xs'
                                  : 'bg-[#d5d7da] hover:bg-[#c5c8ce] text-[#a90000] cursor-pointer hover:scale-[1.03] shadow-xs'
                            }`}
                          >
                            <span className="text-xl sm:text-2xl">{tile.points}</span>
                            <span className="text-[10px] font-bold opacity-70 mt-0.5">
                              {diffLabel(tile.points)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* SPECIAL SINGLE-TOPIC 18-TILE BOARD (Exact Screenshots 238 & 245!) */
              <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr_1.25fr] gap-3 sm:gap-4 items-stretch min-h-[56vh]">
                {/* Right 3x3 Tiles */}
                <div className="grid grid-cols-3 gap-2.5">
                  {([200, 400, 600] as const).flatMap((pts) =>
                    [0, 1, 2].map((col) => {
                      const tile = session.tiles.find(
                        (t) => t.side === 'right' && t.points === pts && t.colIndex === col
                      );
                      if (!tile) return null;
                      return (
                        <button
                          key={tile.tileId}
                          disabled={tile.played}
                          onClick={() => handleOpenTile(tile)}
                          className={`min-h-[82px] sm:min-h-[110px] rounded-2xl font-black text-2xl sm:text-3xl transition-all flex items-center justify-center ${
                            tile.played
                              ? darkMode
                                ? 'bg-[#363638] text-[#5e5e62] cursor-default'
                                : 'bg-[#f2f2f2] text-[#c7c7cc] cursor-default'
                              : darkMode
                                ? 'bg-[#4a4a4d] hover:bg-[#5a5a5e] text-white cursor-pointer hover:scale-[1.02] shadow-xs'
                                : 'bg-[#d5d7da] hover:bg-[#c5c8ce] text-[#a90000] cursor-pointer hover:scale-[1.02] shadow-xs'
                          }`}
                        >
                          {tile.points}
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Center Large Featured Artwork Panel */}
                <div className="rounded-2xl overflow-hidden bg-[#cfe2f3] border border-black/10 shadow-md flex flex-col min-h-[200px]">
                  <div className="flex-1">
                    <CategoryArt
                      artKey={session.specialArtwork?.artKey || 'quran'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="py-3 px-4 text-center text-white font-black text-lg"
                    style={{ backgroundColor: session.specialArtwork?.accentColor || '#00b0c4' }}
                  >
                    {session.name}
                  </div>
                </div>

                {/* Left 3x3 Tiles */}
                <div className="grid grid-cols-3 gap-2.5">
                  {([200, 400, 600] as const).flatMap((pts) =>
                    [0, 1, 2].map((col) => {
                      const tile = session.tiles.find(
                        (t) => t.side === 'left' && t.points === pts && t.colIndex === col
                      );
                      if (!tile) return null;
                      return (
                        <button
                          key={tile.tileId}
                          disabled={tile.played}
                          onClick={() => handleOpenTile(tile)}
                          className={`min-h-[82px] sm:min-h-[110px] rounded-2xl font-black text-2xl sm:text-3xl transition-all flex items-center justify-center ${
                            tile.played
                              ? darkMode
                                ? 'bg-[#363638] text-[#5e5e62] cursor-default'
                                : 'bg-[#f2f2f2] text-[#c7c7cc] cursor-default'
                              : darkMode
                                ? 'bg-[#4a4a4d] hover:bg-[#5a5a5e] text-white cursor-pointer hover:scale-[1.02] shadow-xs'
                                : 'bg-[#d5d7da] hover:bg-[#c5c8ce] text-[#a90000] cursor-pointer hover:scale-[1.02] shadow-xs'
                          }`}
                        >
                          {tile.points}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </main>

          {/* BOTTOM SCOREBOARD DOCK (Exact Screenshots 238 & 245) */}
          <footer
            className={`${
              darkMode ? 'bg-[#3a3a3d] border-white/10' : 'bg-[#e2e4e7] border-gray-300/60'
            } border-t px-3 sm:px-6 py-3`}
          >
            <div className="max-w-[1520px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {[0, 1].map((idx) => {
                const teamIdx = idx as 0 | 1;
                const team = session.teams[teamIdx];
                const isTurn = session.currentTurn === teamIdx;

                return (
                  <div
                    key={teamIdx}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 ${
                      teamIdx === 1 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Team Name Pill + Score Adjuster */}
                    <div className="flex-1 min-w-[200px] max-w-[280px]">
                      <div
                        className={`rounded-full py-1.5 px-4 text-center font-black text-sm sm:text-base text-white mb-1.5 truncate ${
                          darkMode ? 'bg-[#f26532]' : 'bg-[#a90000]'
                        } ${isTurn ? 'ring-2 ring-amber-400' : ''}`}
                      >
                        {team.name}
                      </div>
                      <div
                        className={`rounded-full px-1.5 py-1 flex items-center justify-between shadow-inner ${
                          darkMode ? 'bg-[#4f4f54]' : 'bg-white'
                        }`}
                      >
                        <button
                          onClick={() => adjustScore(teamIdx, 100)}
                          title="زيادة ١٠٠ نقطة"
                          className={`w-7 h-7 rounded-full text-white font-black text-lg flex items-center justify-center cursor-pointer ${accentBtn}`}
                        >
                          +
                        </button>
                        <span className={`font-black text-xl sm:text-2xl ${accentText}`}>
                          {team.score}
                        </span>
                        <button
                          onClick={() => adjustScore(teamIdx, -100)}
                          title="خصم ١٠٠ نقطة"
                          className={`w-7 h-7 rounded-full text-white font-black text-lg flex items-center justify-center cursor-pointer ${accentBtn}`}
                        >
                          −
                        </button>
                      </div>
                    </div>

                    {/* Lifelines Circle Dock (Pre-question: ONLY الحفرة is active!) */}
                    <div className="text-center">
                      <p
                        className={`text-xs font-extrabold mb-1.5 ${
                          darkMode ? 'text-gray-200' : 'text-[#241f1f]'
                        }`}
                      >
                        وسائل المساعدة
                      </p>
                      <div className="flex items-center gap-2">
                        {team.lifelines.map((llId) => {
                          const def = getLifelineDef(llId);
                          const used = team.usedLifelines.includes(llId);
                          const isPit = llId === 'pit';
                          const isArmed = isPit && session.armedPitTeam === teamIdx;
                          const canArm = isPit && !used && isTurn;

                          return (
                            <button
                              key={llId}
                              type="button"
                              disabled={!canArm}
                              onClick={() => canArm && handleTogglePitOnBoard(teamIdx)}
                              title={
                                used
                                  ? `${def.name} (تم استخدامها)`
                                  : isPit
                                    ? isTurn
                                      ? 'اضغط لتفعيل الحفرة قبل فتح السؤال!'
                                      : 'الحفرة تُفعَّل في دور فريقك فقط'
                                    : `${def.name}: ${def.timingLabel}`
                              }
                              className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all ${
                                used
                                  ? 'bg-gray-300/40 border-gray-400/50 opacity-30 grayscale cursor-not-allowed'
                                  : isArmed
                                    ? 'bg-[#a90000] border-white animate-sj-pulse-ring cursor-pointer scale-110'
                                    : canArm
                                      ? 'bg-white cursor-pointer hover:scale-110 shadow-sm'
                                      : 'bg-gray-200/70 border-gray-400/60 opacity-45 grayscale cursor-not-allowed'
                              }`}
                              style={canArm && !isArmed ? { borderColor: accentRing } : undefined}
                            >
                              <LifelineIconSvg
                                id={llId}
                                className="w-5 h-5"
                                color={isArmed ? '#ffffff' : canArm ? accentRing : '#777777'}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </footer>
        </>
      )}

      {/* ==================== STAGES 2, 3, 4: QUESTION / ANSWER / AWARD (Screenshots 270, 281, 289, 346) ==================== */}
      {session.stage !== 'board' && activeTile && (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-8 flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Right Sidebar (~250px): Scores + Lifelines OR Call-a-Friend Countdown */}
          <aside className="w-full lg:w-[250px] shrink-0 flex flex-row lg:flex-col justify-around lg:justify-start gap-6 order-2 lg:order-1">
            {callFriendState !== 'idle' && session.stage === 'question' ? (
              /* Exact Seen Jeem Call-a-Friend 60s Green Circular Countdown Panel (Screenshot 346) */
              <div
                className={`w-full rounded-[26px] p-5 text-center shadow-md border animate-sj-pop ${
                  darkMode ? 'bg-[#36363a] border-white/10' : 'bg-[#f1f2f4] border-gray-200'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 text-[#22a522] font-black text-lg mb-1">
                  <PhoneCall className="w-5 h-5" />
                  <span>اتصال بصديق</span>
                </div>
                <p className="text-xs font-bold text-gray-500 dark:text-gray-300 leading-relaxed mb-4">
                  عندك دقيقة وحدة تقدر تتصل فيها على شخص ممكن يكون عارف الإجابة
                  {callFriendTeam !== null ? ` (${session.teams[callFriendTeam].name})` : ''}
                </p>

                {callFriendState === 'ready' ? (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      setCallFriendState('running');
                    }}
                    className="w-full py-2.5 rounded-full bg-[#22a522] hover:bg-[#1a8a1a] text-white font-black text-base shadow-md cursor-pointer"
                  >
                    ابدأ
                  </button>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="relative w-28 h-28 mb-4">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 112 112">
                        <circle
                          cx="56"
                          cy="56"
                          r={cfRadius}
                          fill="none"
                          stroke={darkMode ? '#4b4b52' : '#d8dadf'}
                          strokeWidth="7"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r={cfRadius}
                          fill="none"
                          stroke={callFriendSecs <= 10 ? '#e61e25' : '#22a522'}
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={cfCircumference}
                          strokeDashoffset={cfDashOffset}
                          className="transition-all duration-1000 ease-linear"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center font-black text-xl">
                        {formatMMSS(callFriendSecs)}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setCallFriendState('idle');
                        setTimerPaused(false);
                      }}
                      className="px-5 py-1.5 rounded-full bg-[#232333] hover:bg-black text-white text-xs font-bold cursor-pointer"
                    >
                      {callFriendState === 'done' ? 'انتهى الوقت — رجوع' : 'إنهاء الاتصال ومتابعة'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {renderSidebarTeamBlock(0)}
                <div className="hidden lg:block h-px bg-gray-200/70 dark:bg-white/10" />
                {renderSidebarTeamBlock(1)}
              </>
            )}
          </aside>

          {/* Main Orange-Red Bordered Stage Container with Straddling Pills */}
          <section
            className={`flex-1 relative rounded-[30px] border-2 border-[#e85538] p-6 sm:p-10 min-h-[460px] sm:min-h-[540px] flex flex-col items-center justify-center order-1 lg:order-2 shadow-sm ${
              darkMode ? 'bg-[#222225]' : 'bg-white'
            }`}
          >
            {/* TOP STRADDLING PILLS (Shown on Question Stage) */}
            {session.stage === 'question' && (
              <>
                {/* Top-right: Black Points Pill */}
                <div className="absolute -top-5 right-6 sm:right-10 flex items-center gap-2">
                  <span className="bg-[#0d0d12] text-white px-5 py-1.5 rounded-xl font-black text-sm sm:text-base shadow-md">
                    {activeTile.points} نقطة
                  </span>
                  {activeCategory && (
                    <span className="hidden sm:inline-block bg-[#ff7445] text-white px-4 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-sm">
                      {activeCategory.name}
                    </span>
                  )}
                </div>

                {/* Top-center: Dark Navy Dual-Phase Stopwatch Pill (⏸ 00:00 ↺) */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                  <div
                    className={`px-4 sm:px-6 py-2 rounded-full text-white flex items-center gap-4 sm:gap-7 shadow-lg border-2 ${
                      stealMode
                        ? 'bg-[#b91c1c] border-amber-300'
                        : elapsedSeconds >= 50
                          ? 'bg-[#8f0000] border-red-300'
                          : 'bg-[#232333] border-white/20'
                    }`}
                  >
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        setTimerPaused((p) => !p);
                      }}
                      className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      title={timerPaused ? 'استئناف' : 'إيقاف مؤقت'}
                    >
                      {timerPaused ? (
                        <Play className="w-5 h-5 fill-current" />
                      ) : (
                        <Pause className="w-5 h-5 fill-current" />
                      )}
                    </button>

                    <div className="text-center min-w-[76px]">
                      <div className="text-xl sm:text-2xl font-black tracking-wider leading-none">
                        {stealMode ? formatMMSS(stealRemaining) : formatMMSS(elapsedSeconds)}
                      </div>
                      <div className="text-[10px] font-bold text-white/80 mt-0.5">
                        {stealMode ? 'وقت الفريق المنافس (١٠ث)' : 'دقيقة للإجابة'}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        if (stealMode) {
                          setStealRemaining(10);
                          setTimerPaused(false);
                        } else {
                          setElapsedSeconds(0);
                          setTimerPaused(false);
                        }
                      }}
                      className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      title="إعادة التايمر"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Top-left: VAR Badge */}
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setVarOpen(true);
                  }}
                  title="مراجعة VAR / تبديل أو الإبلاغ عن السؤال"
                  className="absolute -top-4 left-6 sm:left-10 px-3.5 py-1 rounded-lg bg-[#232333] hover:bg-[#a90000] text-white font-black text-xs tracking-wider shadow-md border border-white/30 cursor-pointer transition-colors"
                >
                  VAR
                </button>
              </>
            )}

            {/* ==================== QUESTION BODY ==================== */}
            {session.stage === 'question' && (
              <div className="w-full max-w-3xl text-center py-6 animate-sj-pop">
                {/* Active Lifeline Callout inside stage */}
                {session.activeQuestionLifeline && (
                  <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#232333] text-amber-300 text-xs sm:text-sm font-black shadow-sm">
                    <Zap className="w-4 h-4" />
                    {session.activeQuestionLifeline.lifeline === 'pit' && (
                      <span>
                        الحفرة مفعلة لـ {session.teams[session.activeQuestionLifeline.teamIndex].name} — إجابة صحيحة تخصم {activeTile.points} من المنافس!
                      </span>
                    )}
                    {session.activeQuestionLifeline.lifeline === 'two_answers' && (
                      <span>
                        جاوب جوابين مفعّل لـ {session.teams[session.activeQuestionLifeline.teamIndex].name} — يحق لهم إجابتان!
                      </span>
                    )}
                    {session.activeQuestionLifeline.lifeline === 'rest' && (
                      <span>
                        استريح مفعّل — اللاعب المستبعد: {session.activeQuestionLifeline.benchedPlayer}
                      </span>
                    )}
                    {session.activeQuestionLifeline.lifeline === 'trap' && (
                      <span>
                        الفخ مفعّل! السؤال محوّل إلى{' '}
                        {session.teams[session.activeQuestionLifeline.teamIndex === 0 ? 1 : 0].name} — خطأهم يخصم {activeTile.points} نقطة!
                      </span>
                    )}
                    {session.activeQuestionLifeline.lifeline === 'call_friend' && (
                      <span>تم استخدام اتصال بصديق</span>
                    )}
                  </div>
                )}

                {/* Official Year Tolerance Badge (← سنة →) */}
                {activeTile.question.yearTolerance && (
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1 rounded-full bg-[#a90000] text-white text-xs sm:text-sm font-black shadow-xs">
                      ← {activeTile.question.yearTolerance} →
                    </span>
                  </div>
                )}

                {/* Visual Emoji / Flag Clue */}
                {activeTile.question.visualBadge && (
                  <div className="text-7xl sm:text-8xl mb-5 drop-shadow-sm">
                    {activeTile.question.visualBadge}
                  </div>
                )}

                {/* Interactive "خمّن الصوت" Audio Player */}
                {activeTile.question.soundKey && (
                  <div className="my-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => soundEngine.playGuessSound(activeTile.question.soundKey!)}
                      className="px-7 py-3.5 rounded-full bg-gradient-to-l from-[#7c3aed] to-[#ec4899] hover:brightness-110 text-white font-black text-base sm:text-lg shadow-lg flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    >
                      <Volume2 className="w-6 h-6 animate-pulse" />
                      <span>تشغيل / إعادة الصوت 🔊</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => soundEngine.stopGuessSound()}
                      className={`px-4 py-3 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer border transition-colors ${
                        darkMode
                          ? 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                      }`}
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>إيقاف</span>
                    </button>
                  </div>
                )}

                {/* Interactive Zoom / Colorize / Blur Visual Clue */}
                {activeTile.question.visualChallenge && (
                  <VisualChallengeCard
                    key={activeTile.tileId}
                    spec={activeTile.question.visualChallenge}
                    revealed={false}
                  />
                )}

                {/* Interactive Visual Search Grid ("ابحث شوي") */}
                {activeTile.question.visualGrid && (
                  <VisualGridCard spec={activeTile.question.visualGrid} revealed={false} />
                )}

                {/* Question Text */}
                <h2
                  dir={activeTile.question.isEnglish ? 'ltr' : undefined}
                  className="text-2xl sm:text-4xl font-black leading-relaxed mb-6"
                >
                  {activeTile.question.question}
                </h2>

                {/* Quran / Quote Calligraphy Box */}
                {activeTile.question.quoteText && (
                  <div className="my-5 p-6 rounded-2xl bg-[#fbf6e9] text-[#1a1510] border border-amber-200 font-bold text-xl sm:text-2xl leading-loose shadow-inner">
                    {activeTile.question.quoteText}
                  </div>
                )}

                {/* Optional Custom Uploaded Image */}
                {activeTile.question.imageUrl && (
                  <div className="my-4 flex justify-center">
                    <img
                      src={activeTile.question.imageUrl}
                      alt="صورة السؤال"
                      className="max-h-64 rounded-2xl border border-gray-200 shadow-md object-contain"
                    />
                  </div>
                )}

                {/* Quick 10-Second Steal Timer Button */}
                <div className="mt-6 flex items-center justify-center gap-3">
                  {!stealMode ? (
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        setStealMode(true);
                        setStealRemaining(10);
                        setTimerPaused(false);
                      }}
                      className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border transition-colors cursor-pointer ${
                        elapsedSeconds >= 60
                          ? 'bg-[#ff7445] text-white border-[#ff7445] animate-pulse'
                          : darkMode
                            ? 'bg-white/5 text-gray-300 border-white/20 hover:bg-white/15'
                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      ⏱️ بدء ١٠ ثوانٍ للفريق المنافس
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setStealMode(false);
                        setTimerPaused(false);
                      }}
                      className="px-4 py-1.5 rounded-full text-xs font-bold bg-gray-200 text-gray-800 cursor-pointer"
                    >
                      العودة للتايمر الرئيسي
                    </button>
                  )}
                </div>

                {/* Bottom-Left Straddling Deep Green "الإجابة" Pill */}
                <button
                  onClick={() => {
                    soundEngine.playRevealAnswer();
                    setTimerPaused(true);
                    onUpdateSession({ ...session, stage: 'answer' });
                  }}
                  className="absolute -bottom-5 left-6 sm:left-10 px-9 py-2.5 rounded-full bg-[#186a24] hover:bg-[#12541c] text-white font-black text-base sm:text-lg shadow-lg cursor-pointer transition-transform hover:scale-105"
                >
                  الإجابة
                </button>
              </div>
            )}

            {/* ==================== ANSWER REVEAL BODY (Screenshot 281) ==================== */}
            {session.stage === 'answer' && (
              <div className="w-full max-w-2xl text-center py-8 animate-sj-pop">
                <span className="inline-block px-4 py-1 rounded-full bg-green-100 text-[#186a24] text-sm font-black mb-4">
                  الإجابة الصحيحة ({activeTile.points} نقطة)
                </span>

                {activeTile.question.visualBadge && (
                  <div className="text-6xl mb-4">{activeTile.question.visualBadge}</div>
                )}

                {/* Replay sound on Answer screen if audio question */}
                {activeTile.question.soundKey && (
                  <div className="mb-4 flex justify-center">
                    <button
                      type="button"
                      onClick={() => soundEngine.playGuessSound(activeTile.question.soundKey!)}
                      className="px-5 py-2 rounded-full bg-[#7c3aed]/15 hover:bg-[#7c3aed]/25 text-[#7c3aed] border border-[#7c3aed]/40 font-black text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>أعد سماع الصوت</span>
                    </button>
                  </div>
                )}

                {/* Full Revealed Visual (Zoomed-out / Full Color / Crisp Unblurred) */}
                {activeTile.question.visualChallenge && (
                  <VisualChallengeCard
                    key={`${activeTile.tileId}-ans`}
                    spec={activeTile.question.visualChallenge}
                    revealed={true}
                  />
                )}

                {/* Highlighted Target Cell(s) Grid Reveal */}
                {activeTile.question.visualGrid && (
                  <VisualGridCard spec={activeTile.question.visualGrid} revealed={true} />
                )}

                <h2
                  dir={activeTile.question.isEnglish ? 'ltr' : undefined}
                  className="text-3xl sm:text-5xl font-black leading-snug mb-5"
                >
                  {activeTile.question.answer}
                </h2>

                {activeTile.question.explanation && (
                  <div
                    className={`p-4 rounded-2xl text-sm sm:text-base font-bold leading-relaxed mb-4 ${
                      darkMode ? 'bg-white/10 text-gray-200' : 'bg-[#f4f5f7] text-[#4a4545]'
                    }`}
                  >
                    💡 {activeTile.question.explanation}
                  </div>
                )}

                {activeTile.question.answerImageUrl && (
                  <div className="my-4 flex justify-center">
                    <img
                      src={activeTile.question.answerImageUrl}
                      alt="صورة الإجابة"
                      className="max-h-56 rounded-2xl border border-gray-200 shadow-md object-contain"
                    />
                  </div>
                )}

                {/* Bottom-Right Straddling Crimson "ارجع للسؤال" Pill */}
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onUpdateSession({ ...session, stage: 'question' });
                  }}
                  className="absolute -bottom-5 right-6 sm:right-10 px-7 py-2.5 rounded-full bg-[#a90000] hover:bg-[#8a0000] text-white font-black text-sm sm:text-base shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
                >
                  <span>ارجع للسؤال</span>
                  <ChevronRight className="w-4 h-4 bg-white text-[#a90000] rounded-full p-0.5" />
                </button>

                {/* Bottom-Left Straddling Blue "مين جاوب؟" Pill */}
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onUpdateSession({ ...session, stage: 'award' });
                  }}
                  className="absolute -bottom-5 left-6 sm:left-10 px-9 py-2.5 rounded-full bg-[#0f6fa8] hover:bg-[#0b5a8a] text-white font-black text-base sm:text-lg shadow-lg cursor-pointer transition-transform hover:scale-105"
                >
                  مين جاوب؟
                </button>
              </div>
            )}

            {/* ==================== POINT AWARDING BODY (Screenshot 289) ==================== */}
            {session.stage === 'award' && (
              <div className="w-full max-w-xl text-center py-8 animate-sj-pop">
                <h2 className="text-3xl sm:text-4xl font-black mb-3">أي فريق جاوب صح ؟</h2>
                <p className="text-sm font-bold text-gray-500 dark:text-gray-300 mb-6">
                  قيمة السؤال: {activeTile.points} نقطة
                </p>

                {/* Show dynamic Pit / Trap math preview so hosts know exact effect */}
                {session.activeQuestionLifeline?.lifeline === 'pit' && (
                  <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm font-extrabold">
                    ⚡ الحفرة مفعّلة: اختيار{' '}
                    <strong>{session.teams[session.activeQuestionLifeline.teamIndex].name}</strong>{' '}
                    سيضيف له +{activeTile.points} ويخصم -{activeTile.points} من الفريق المنافس تلقائياً!
                  </div>
                )}

                {session.activeQuestionLifeline?.lifeline === 'trap' && (
                  <div className="mb-6 p-3.5 rounded-2xl bg-yellow-50 border border-yellow-300 text-yellow-950 text-xs sm:text-sm font-extrabold">
                    💣 الفخ مفعّل: إذا أخطأ{' '}
                    <strong>
                      {session.teams[session.activeQuestionLifeline.teamIndex === 0 ? 1 : 0].name}
                    </strong>{' '}
                    واخترت &quot;ولا أحد&quot; سيُخصم منه -{activeTile.points} نقطة تلقائياً!
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <button
                    onClick={() => handleResolveQuestion(0)}
                    className="py-4 px-6 rounded-full bg-[#a90000] hover:bg-[#8a0000] text-white font-black text-xl shadow-lg cursor-pointer transition-transform hover:scale-105 truncate"
                  >
                    {session.teams[0].name}
                  </button>
                  <button
                    onClick={() => handleResolveQuestion(1)}
                    className="py-4 px-6 rounded-full bg-[#a90000] hover:bg-[#8a0000] text-white font-black text-xl shadow-lg cursor-pointer transition-transform hover:scale-105 truncate"
                  >
                    {session.teams[1].name}
                  </button>
                </div>

                <button
                  onClick={() => handleResolveQuestion('none')}
                  className="w-full py-4 px-6 rounded-full bg-[#8f9195] hover:bg-[#77797d] text-white font-black text-xl shadow-md cursor-pointer transition-transform hover:scale-[1.02]"
                >
                  {session.activeQuestionLifeline?.lifeline === 'trap'
                    ? `ولا أحد (تفعيل خصم الفخ -${activeTile.points})`
                    : 'ولا أحد'}
                </button>

                {/* Bottom-Left Straddling Deep Green "العودة للإجابة" Pill */}
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onUpdateSession({ ...session, stage: 'answer' });
                  }}
                  className="absolute -bottom-5 left-6 sm:left-10 px-7 py-2.5 rounded-full bg-[#186a24] hover:bg-[#12541c] text-white font-black text-sm sm:text-base shadow-lg cursor-pointer transition-transform hover:scale-105"
                >
                  العودة للإجابة
                </button>
              </div>
            )}
          </section>
        </main>
      )}

      {/* ==================== REST (استريح) BENCH MODAL ==================== */}
      {restPromptTeam !== null && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-[#241f1f] rounded-[28px] max-w-md w-full p-6 shadow-2xl animate-sj-pop">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 font-black text-xl text-[#a90000]">
                <LifelineIconSvg id="rest" className="w-6 h-6" />
                <span>تفعيل وسيلة استريح</span>
              </div>
              <button
                onClick={() => setRestPromptTeam(null)}
                className="text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm font-bold text-gray-600 mb-4">
              اختر أكثر شخص مثقف في فريق{' '}
              <strong>{session.teams[restPromptTeam === 0 ? 1 : 0].name}</strong> ليرتاح عن المشاركة في إجابة هذا السؤال:
            </p>

            {session.teams[restPromptTeam === 0 ? 1 : 0].players.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {session.teams[restPromptTeam === 0 ? 1 : 0].players.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => confirmRestLifeline(p)}
                    className="px-4 py-2 rounded-full bg-red-50 hover:bg-[#a90000] hover:text-white text-[#a90000] border border-red-200 font-extrabold text-sm cursor-pointer transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            <input
              type="text"
              value={restCustomPlayer}
              onChange={(e) => setRestCustomPlayer(e.target.value)}
              placeholder="اكتب اسم اللاعب المستبعد..."
              className="w-full py-2.5 px-4 rounded-full border border-gray-300 font-bold text-sm mb-4 focus:outline-none focus:border-[#a90000]"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRestPromptTeam(null)}
                className="px-5 py-2 rounded-full bg-gray-100 text-gray-700 font-bold text-sm cursor-pointer"
              >
                إلغاء
              </button>
              <button
                onClick={() => confirmRestLifeline(restCustomPlayer)}
                className="px-6 py-2 rounded-full bg-[#a90000] hover:bg-[#880000] text-white font-black text-sm cursor-pointer"
              >
                تأكيد استريح
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== VAR MODAL ==================== */}
      {varOpen && activeTile && (
        <div
          onClick={() => setVarOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#241f1f] rounded-[28px] max-w-md w-full p-6 shadow-2xl animate-sj-pop"
          >
            <div className="flex items-center gap-2 text-[#a90000] font-black text-xl mb-2">
              <AlertTriangle className="w-6 h-6" />
              <span>مراجعة الـ VAR</span>
            </div>
            <p className="text-sm font-bold text-gray-600 mb-5 leading-relaxed">
              تقدر تراجع قانون السؤال، أو تتجاوز هذا السؤال بدون احتساب نقاط، أو ترجع للوحة الرئيسية في حال وجود التباس بين الفريقين.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setVarOpen(false);
                  onUpdateSession({ ...session, stage: 'board', activeTileId: null });
                  showToast('تم الرجوع للوحة بدون إغلاق السؤال');
                }}
                className="w-full py-2.5 rounded-full bg-[#ff7445] hover:bg-[#e55d2f] text-white font-black text-sm cursor-pointer"
              >
                الرجوع للوحة (إبقاء السؤال مفتوحاً)
              </button>
              <button
                onClick={() => {
                  setVarOpen(false);
                  handleResolveQuestion('none');
                }}
                className="w-full py-2.5 rounded-full bg-[#232333] hover:bg-black text-white font-black text-sm cursor-pointer"
              >
                إلغاء السؤال (بدون نقاط للطرفين)
              </button>
              <button
                onClick={() => setVarOpen(false)}
                className="w-full py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm cursor-pointer"
              >
                متابعة السؤال
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== END GAME CONFIRMATION MODAL ==================== */}
      {endConfirmOpen && (
        <div
          onClick={() => setEndConfirmOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#241f1f] rounded-[28px] max-w-sm w-full p-6 text-center shadow-2xl animate-sj-pop"
          >
            <h3 className="text-2xl font-black text-[#100a0a] mb-2">هل تريد إنهاء اللعبة؟</h3>
            <p className="text-sm font-bold text-gray-500 mb-6">
              سيتم إعلان النتيجة النهائية بناءً على النقاط الحالية ({session.teams[0].score} مقابل{' '}
              {session.teams[1].score}).
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setEndConfirmOpen(false);
                  onUpdateSession({ ...session, stage: 'results', completed: true });
                }}
                className="flex-1 py-2.5 rounded-full bg-[#a90000] hover:bg-[#880000] text-white font-black cursor-pointer"
              >
                إنهاء اللعبة
              </button>
              <button
                onClick={() => setEndConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-full bg-[#186a24] hover:bg-[#13541c] text-white font-black cursor-pointer"
              >
                تكملة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
