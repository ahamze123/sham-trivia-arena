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
  Crown,
  X,
  Zap,
  Square,
  Check,
} from 'lucide-react';
import type { ActiveGameSession, BoardTile, LifelineId } from '../types/game';
import { CategoryArt } from './CategoryArt';
import { QuestionAnswerPhoto, VisualChallengeCard, VisualGridCard } from './VisualClueRenderer';
import { getLifelineDef, LifelineIconSvg, ShamLogo } from './Icons';
import { resolveAnswerPhoto, resolveQuestionPhoto } from '../utils/questionMedia';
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
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [stealMode, setStealMode] = useState(false);
  const [stealRemaining, setStealRemaining] = useState(10);

  const [callFriendState, setCallFriendState] = useState<'idle' | 'ready' | 'running' | 'done'>('idle');
  const [callFriendTeam, setCallFriendTeam] = useState<0 | 1 | null>(null);
  const [callFriendSecs, setCallFriendSecs] = useState(60);

  const [restPromptTeam, setRestPromptTeam] = useState<0 | 1 | null>(null);
  const [restCustomPlayer, setRestCustomPlayer] = useState('');

  const [varOpen, setVarOpen] = useState(false);
  const [endConfirmOpen, setEndConfirmOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [scoreBurst, setScoreBurst] = useState<{ label: string; sub: string; tone: 'emerald' | 'terracotta' | 'gold' } | null>(null);
  const [soundPlaying, setSoundPlaying] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);
  const soundWaveTimerRef = useRef<number | null>(null);
  const confettiFiredRef = useRef(false);

  const triggerScoreBurst = (label: string, sub: string, tone: 'emerald' | 'terracotta' | 'gold') => {
    setScoreBurst({ label, sub, tone });
    if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = window.setTimeout(() => setScoreBurst(null), 2200);
  };

  const handlePlayInteractiveSound = (soundKey: string) => {
    soundEngine.playGuessSound(soundKey);
    setSoundPlaying(true);
    if (soundWaveTimerRef.current) window.clearTimeout(soundWaveTimerRef.current);
    soundWaveTimerRef.current = window.setTimeout(() => setSoundPlaying(false), 3200);
  };

  const handleStopInteractiveSound = () => {
    soundEngine.stopGuessSound();
    setSoundPlaying(false);
    if (soundWaveTimerRef.current) window.clearTimeout(soundWaveTimerRef.current);
  };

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

  useEffect(() => {
    soundEngine.stopGuessSound();
    setSoundPlaying(false);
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

  useEffect(() => {
    if (session.stage === 'results' && !confettiFiredRef.current) {
      confettiFiredRef.current = true;
      soundEngine.playVictory();
      const colors = ['#0f5132', '#c8922a', '#f5d78e', '#b84a39', '#1e6f8c'];
      confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 }, colors });
      window.setTimeout(() => {
        confetti({ particleCount: 65, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors });
        confetti({ particleCount: 65, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors });
      }, 350);
    } else if (session.stage !== 'results') {
      confettiFiredRef.current = false;
    }
  }, [session.stage]);

  const adjustScore = (teamIndex: 0 | 1, delta: number) => {
    soundEngine.playClick();
    const teams: [typeof session.teams[0], typeof session.teams[1]] = [
      { ...session.teams[0] },
      { ...session.teams[1] },
    ];
    teams[teamIndex].score = Math.max(0, teams[teamIndex].score + delta);
    onUpdateSession({ ...session, teams });
  };

  const toggleTurn = () => {
    soundEngine.playClick();
    onUpdateSession({
      ...session,
      currentTurn: session.currentTurn === 0 ? 1 : 0,
      armedPitTeam: null,
    });
  };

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

  const handleUseQuestionLifeline = (teamIndex: 0 | 1, lifelineId: LifelineId) => {
    if (lifelineId === 'pit') {
      showToast('الحفرة تُستخدم فقط من اللوحة قبل فتح السؤال!');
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

      if (ll && ll.lifeline === 'pit' && ll.teamIndex === winner) {
        const opp: 0 | 1 = winner === 0 ? 1 : 0;
        teams[opp].score = Math.max(0, teams[opp].score - pts);
        feedbackMsg = `الحفرة نجحت! +${pts} لـ ${teams[winner].name} وخصم -${pts} من ${teams[opp].name}!`;
        triggerScoreBurst(`⚡ +${pts} / -${pts}`, `الحفرة نجحت لـ ${teams[winner].name}!`, 'gold');
        confetti({ particleCount: 55, spread: 70, origin: { y: 0.55 }, colors: ['#c8922a', '#f5d78e', '#0f5132'] });
      } else {
        feedbackMsg = `+${pts} نقطة لـ ${teams[winner].name}!`;
        triggerScoreBurst(`+${pts}`, teams[winner].name, winner === 0 ? 'emerald' : 'terracotta');
        if (pts === 600) {
          confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 }, colors: ['#0f5132', '#e6b44c', '#b84a39'] });
        }
      }
    } else {
      soundEngine.playNoPoints();
      if (ll && ll.lifeline === 'trap') {
        const opp: 0 | 1 = ll.teamIndex === 0 ? 1 : 0;
        teams[opp].score = Math.max(0, teams[opp].score - pts);
        feedbackMsg = `الفخ نجح! أخطأ ${teams[opp].name} وخسر -${pts} نقطة!`;
        triggerScoreBurst(`💣 -${pts}`, `الفخ أصاب ${teams[opp].name}!`, 'gold');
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

  // ==================== SHAMI ROYAL CELEBRATION SCREEN ====================
  if (session.stage === 'results') {
    const t0 = session.teams[0];
    const t1 = session.teams[1];
    const isTie = t0.score === t1.score;
    const winnerIdx: 0 | 1 | null = isTie ? null : t0.score > t1.score ? 0 : 1;
    const winnerTeam = winnerIdx !== null ? session.teams[winnerIdx] : null;
    const playedCount = session.tiles.filter((t) => t.played).length;

    const base = import.meta.env.BASE_URL || './';
    return (
      <div className="min-h-screen bg-[#0a1d24] relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8 select-none">
        {/* Realistic Festive Levantine Terrace & Lanterns Photography Backdrop */}
        <img
          src={`${base}images/celebration-bg.jpg`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#071e16]/70 via-[#0b2a1e]/55 to-[#08171d]/85" />
        <button
          onClick={onToggleMute}
          className="fixed top-5 left-5 z-20 w-10 h-10 rounded-xl bg-[#0b3b28] border border-[#c8922a] text-[#f5d78e] flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 transition-transform"
          title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>

        {/* Warm Golden Ambient Halos */}
        <div className="pointer-events-none fixed -top-16 right-16 w-72 h-72 rounded-full bg-[#e6b44c]/25 blur-3xl animate-sham-glow" />
        <div className="pointer-events-none fixed -top-16 left-16 w-72 h-72 rounded-full bg-[#e6b44c]/25 blur-3xl animate-sham-glow" style={{ animationDelay: '1.5s' }} />

        <div className="relative z-10 max-w-2xl w-full text-center animate-sj-pop bg-[#fffdf8]/95 border-2 border-[#c8922a] rounded-[34px] p-6 sm:p-10 shadow-2xl">
          <div className="flex justify-center mb-4">
            <ShamLogo variant="emerald" size="md" />
          </div>

          <div className="inline-block px-10 sm:px-16 py-4 rounded-2xl sham-hero-courtyard text-[#f5d78e] shadow-lg border-2 border-[#c8922a] mb-5">
            <h1 className="font-sham-display text-4xl sm:text-5xl font-bold tracking-tight">
              {isTie ? 'تعادل مثير في الديوان!' : 'ألف مبروك الفوز!'}
            </h1>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#0b3b28] mb-8">
            {isTie ? `${t0.name} ⚖️ ${t1.name}` : `🏆 ${winnerTeam?.name}`}
          </h2>

          {/* Damascene Score Plaques */}
          <div className="flex flex-wrap items-end justify-center gap-6 sm:gap-10 mb-8">
            {[0, 1].map((idx) => {
              const team = session.teams[idx];
              const isWinner = winnerIdx === idx || isTie;
              return (
                <div key={idx} className="w-44 sm:w-52 flex flex-col items-center">
                  <div className="h-10 flex items-center justify-center mb-1">
                    {isWinner && (
                      <Crown className="w-10 h-10 text-[#e6b44c] fill-[#f5d78e] drop-shadow-md animate-sj-float" />
                    )}
                  </div>

                  <div className="w-full rounded-2xl overflow-hidden shadow-xl border-2 border-[#c8922a]">
                    <div className="bg-[#0e1e24] text-[#f5d78e] py-3 px-4 font-extrabold text-base sm:text-lg truncate">
                      {team.name}
                    </div>
                    <div
                      className={`py-4 px-4 text-white font-black text-3xl sm:text-4xl ${
                        isWinner ? 'sham-winner-plaque-win' : 'sham-winner-plaque-lose'
                      }`}
                    >
                      {team.score}
                    </div>
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#6b5f52]">
                    إجابات صحيحة: {team.correctCount} • وسائل: {team.usedLifelines.length}/3
                  </p>
                </div>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-bold text-[#6b5f52] mb-7">
            {session.name} • تم لعب {playedCount} من {session.tiles.length} سؤال
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            {session.tournamentMatchId && onTournamentComplete && (
              <button
                onClick={() =>
                  onTournamentComplete(session.tournamentMatchId!, t0.score, t1.score)
                }
                className="px-7 py-3 rounded-xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] font-black text-base shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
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
              className="px-7 py-3 rounded-xl bg-[#b84a39] hover:bg-[#943627] text-white font-black text-base shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <LogOut className="w-5 h-5" />
              <span>الخروج للديوان</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onPlayAgain();
              }}
              className="px-7 py-3 rounded-xl sham-cta-brass text-[#0b2a1e] font-black text-base shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <span>سهرة جديدة</span>
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== SHARED IN-GAME SHAMI SHELL ====================
  const bgMain = darkMode ? 'sham-pattern-dark text-[#faf6ee]' : 'sham-pattern-bg text-[#1e1b18]';
  const teamColors = [
    { bg: 'bg-[#0f5132]', hover: 'hover:bg-[#0b3b28]', text: darkMode ? 'text-emerald-300' : 'text-[#0b3b28]', hex: '#0f5132' },
    { bg: 'bg-[#b84a39]', hover: 'hover:bg-[#943627]', text: darkMode ? 'text-rose-300' : 'text-[#8f3426]', hex: '#b84a39' },
  ];

  const renderSidebarTeamBlock = (teamIdx: 0 | 1) => {
    const team = session.teams[teamIdx];
    const tc = teamColors[teamIdx];
    const isCurrentTurn = session.currentTurn === teamIdx;
    const isQuestionStage = session.stage === 'question';
    const activeLL =
      session.activeQuestionLifeline?.teamIndex === teamIdx
        ? session.activeQuestionLifeline
        : null;

    return (
      <div
        key={teamIdx}
        className={`text-center rounded-2xl p-3.5 border-2 transition-all ${
          darkMode
            ? 'bg-[#162b33] border-[#c8922a]/30'
            : 'bg-[#fffdf8] border-[#dfd1b4] shadow-2xs'
        } ${isCurrentTurn ? 'ring-2 ring-[#c8922a]' : ''}`}
      >
        <div
          className={`rounded-xl py-2 px-3 font-black text-sm sm:text-base text-[#faf6ee] shadow-sm mb-2 flex items-center justify-center gap-2 ${tc.bg}`}
        >
          <span className="truncate">{team.name}</span>
          {isCurrentTurn && <span className="w-2 h-2 rounded-full bg-[#f5d78e] animate-ping" />}
        </div>

        <div className={`text-3xl sm:text-4xl font-black mb-1 ${tc.text}`}>
          {team.score}
        </div>

        <p className={`text-[11px] font-extrabold mb-2 ${darkMode ? 'text-[#c9c0b1]' : 'text-[#6b5f52]'}`}>
          وسائل المساعدة
        </p>

        {activeLL && activeLL.lifeline !== 'call_friend' ? (
          <div className="bg-[#0e1e24] text-[#f5d78e] border border-[#c8922a] rounded-xl py-2 px-3 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md animate-sj-pop">
            <LifelineIconSvg id={activeLL.lifeline} className="w-5 h-5" color="#f5d78e" />
            <span>{getLifelineDef(activeLL.lifeline).name}</span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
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
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all ${
                    used
                      ? 'bg-gray-200/30 border-gray-400/40 opacity-30 grayscale cursor-not-allowed'
                      : canClick
                        ? 'bg-[#faf6ee] cursor-pointer hover:scale-110 shadow-sm border-[#c8922a]'
                        : 'bg-gray-100/50 border-gray-300/60 opacity-45 grayscale cursor-not-allowed'
                  }`}
                >
                  <LifelineIconSvg
                    id={llId}
                    className="w-5 h-5"
                    color={canClick ? tc.hex : '#888888'}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const cfRadius = 48;
  const cfCircumference = 2 * Math.PI * cfRadius;
  const cfDashOffset = cfCircumference * (1 - callFriendSecs / 60);

  return (
    <div className={`min-h-screen flex flex-col ${bgMain} transition-colors duration-300`}>
      {/* ==================== TOP SHAMI GAME BAR (Zero-Overlap Responsive Header!) ==================== */}
      <header
        className={`${
          darkMode ? 'sham-topbar-dark' : 'sham-topbar-light'
        } text-[#faf6ee] px-3 sm:px-6 py-2 shadow-md border-b-2 border-[#c8922a]/60 sticky top-0 z-30`}
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
          {/* Right: Logo + Desktop Turn Pill */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <ShamLogo variant="gold" size="sm" className="shrink-0" />
            <button
              onClick={toggleTurn}
              title="اضغط لتبديل الدور يدوياً"
              className={`hidden sm:flex px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black items-center gap-1.5 shadow-sm cursor-pointer transition-transform hover:scale-105 max-w-[230px] border border-[#f5d78e]/70 ${
                session.currentTurn === 0
                  ? 'bg-[#166a45] text-[#faf6ee]'
                  : 'bg-[#b84a39] text-[#faf6ee]'
              }`}
            >
              <span className="truncate">الدور: {session.teams[session.currentTurn].name}</span>
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0 opacity-90" />
            </button>
          </div>

          {/* Center: Game Name (lg+) */}
          <h1 className="hidden lg:block font-sham-display text-xl lg:text-2xl font-bold text-[#f5d78e] truncate max-w-xs lg:max-w-md">
            {session.name}
          </h1>

          {/* Left: Dark/Light Switch + Sound + Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Compact icon button on mobile (<sm), full pill switch on sm+ */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onToggleDarkMode();
              }}
              title={darkMode ? 'الوضع النهاري الشامي' : 'الوضع الليلي الشامي'}
              className="sm:hidden w-8 h-8 rounded-xl border border-[#e6b44c]/70 bg-black/25 text-[#f5d78e] flex items-center justify-center cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onToggleDarkMode();
              }}
              title={darkMode ? 'الوضع النهاري الشامي' : 'الوضع الليلي الشامي'}
              className="hidden sm:flex w-12 h-6 rounded-full border border-[#e6b44c]/80 bg-black/25 p-0.5 items-center cursor-pointer transition-all"
            >
              <span
                className={`w-5 h-5 rounded-full bg-[#f5d78e] text-[#0b2a1e] flex items-center justify-center transition-transform ${
                  darkMode ? '-translate-x-5' : 'translate-x-0'
                }`}
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </span>
            </button>

            <button
              onClick={onToggleMute}
              className="w-8 h-8 sm:w-auto sm:h-auto sm:p-1.5 rounded-xl hover:bg-white/15 text-[#f5d78e] flex items-center justify-center cursor-pointer"
              title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                setEndConfirmOpen(true);
              }}
              title="إنهاء السهرة"
              className="w-8 h-8 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1.5 rounded-xl hover:bg-white/15 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Flag className="w-4 h-4 text-[#f5d78e]" />
              <span className="hidden sm:inline">إنهاء</span>
            </button>

            {session.stage !== 'board' && (
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onUpdateSession({ ...session, stage: 'board', activeTileId: null });
                }}
                title="العودة للوحة"
                className="w-8 h-8 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1 cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4 text-[#f5d78e]" />
                <span className="hidden sm:inline">اللوحة</span>
              </button>
            )}

            <button
              onClick={() => {
                soundEngine.playClick();
                onExit();
              }}
              title="خروج"
              className="w-8 h-8 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1.5 rounded-xl hover:bg-white/15 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </div>

        {/* Dedicated Slim Turn Strip on Mobile (<sm) — Zero Collision With Top Controls! */}
        <div className="sm:hidden mt-2 pt-2 border-t border-white/15 flex items-center justify-center">
          <button
            onClick={toggleTurn}
            title="اضغط لتبديل الدور يدوياً"
            className={`w-full py-1.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-sm cursor-pointer border border-[#f5d78e]/70 ${
              session.currentTurn === 0
                ? 'bg-[#166a45] text-[#faf6ee]'
                : 'bg-[#b84a39] text-[#faf6ee]'
            }`}
          >
            <span className="truncate">الدور الحالي: {session.teams[session.currentTurn].name}</span>
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0 opacity-90" />
          </button>
        </div>
      </header>

      {/* Floating Score Burst VFX Overlay */}
      {scoreBurst && (
        <div className="pointer-events-none fixed top-1/2 left-1/2 z-50 animate-sham-score-burst text-center">
          <div
            className={`px-8 py-4 rounded-3xl border-2 border-[#f5d78e] shadow-2xl backdrop-blur-md ${
              scoreBurst.tone === 'emerald'
                ? 'bg-[#0b3b28]/95 text-[#f5d78e]'
                : scoreBurst.tone === 'terracotta'
                  ? 'bg-[#943627]/95 text-[#faf6ee]'
                  : 'bg-gradient-to-l from-[#b57e1f] to-[#e6b44c] text-[#0b2a1e]'
            }`}
          >
            <div className="text-4xl sm:text-5xl font-black tracking-tight">{scoreBurst.label}</div>
            <div className="text-sm sm:text-base font-extrabold mt-1 opacity-95">{scoreBurst.sub}</div>
          </div>
        </div>
      )}

      {/* Floating Toast */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#0e1e24] text-[#f5d78e] px-6 py-2.5 rounded-2xl font-extrabold text-sm shadow-2xl border-2 border-[#c8922a] animate-sj-pop text-center max-w-[92vw]">
          {toastMsg}
        </div>
      )}

      {/* ==================== STAGE 1: SHAMI DIWAN BOARD (VERTICAL ARCH CARDS!) ==================== */}
      {session.stage === 'board' && (
        <>
          <main className="flex-1 p-3 sm:p-5 flex flex-col justify-center max-w-[1480px] w-full mx-auto">
            {session.armedPitTeam !== null && (
              <div className="mb-4 px-5 py-2.5 rounded-2xl bg-[#0e1e24] text-[#f5d78e] flex flex-wrap items-center justify-between gap-2 shadow-md border-2 border-[#c8922a] animate-sj-pop">
                <div className="flex items-center gap-2 font-black text-sm">
                  <LifelineIconSvg id="pit" className="w-5 h-5" color="#f5d78e" />
                  <span>
                    الحفرة مفعّلة لفريق {session.teams[session.armedPitTeam].name}! اختر سؤالك الآن لخصم نقاطه من الفريق المنافس عند الإجابة الصحيحة.
                  </span>
                </div>
                <button
                  onClick={() => onUpdateSession({ ...session, armedPitTeam: null })}
                  className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                >
                  إلغاء الحفرة
                </button>
              </div>
            )}

            {/* CLASSIC 6-CATEGORY VERTICAL SHAMI DIWAN GRID (Distinct from Seen Jeem!) */}
            {session.boardType === 'classic' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {session.categories.map((cat) => {
                  const catTiles = session.tiles.filter((t) => t.categoryId === cat.id);
                  const rows: Array<{ pts: 200 | 400 | 600; label: string; tiles: BoardTile[] }> = [
                    { pts: 200, label: 'سهل', tiles: catTiles.filter((t) => t.points === 200) },
                    { pts: 400, label: 'متوسط', tiles: catTiles.filter((t) => t.points === 400) },
                    { pts: 600, label: 'صعب', tiles: catTiles.filter((t) => t.points === 600) },
                  ];

                  const ownerIdx = session.categoryOwners?.[cat.id];
                  const headerBg =
                    ownerIdx === 0
                      ? 'bg-[#0b3b28]'
                      : ownerIdx === 1
                        ? 'bg-[#8f3426]'
                        : 'bg-[#153b47]';

                  return (
                    <div
                      key={cat.id}
                      className={`rounded-t-[26px] rounded-b-[20px] overflow-hidden border-2 shadow-md flex flex-col transition-all ${
                        darkMode
                          ? 'bg-[#162b33] border-[#c8922a]/45'
                          : 'bg-[#fffdf8] border-[#d8c7a3]'
                      }`}
                    >
                      {/* Top Shami Category Header Strip with Artwork */}
                      <div className={`relative flex items-center gap-3 p-2.5 ${headerBg} text-[#faf6ee] border-b-2 border-[#c8922a]/70`}>
                        <div className="w-16 h-14 rounded-xl overflow-hidden border border-[#e6b44c]/70 shrink-0 bg-[#efe7d6] shadow-xs">
                          <CategoryArt artKey={cat.artKey} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1 text-right">
                          <h3 className="font-black text-sm sm:text-base leading-tight truncate text-[#f5d78e]">
                            {cat.flagEmoji ? `${cat.flagEmoji} ` : ''}{cat.name}
                          </h3>
                          {ownerIdx !== undefined && (
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-black/25 border border-white/15 text-[10px] font-bold text-[#faf6ee]/90">
                              اختيار: {session.teams[ownerIdx].name}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* 3×2 Ceramic Tile Grid Underneath */}
                      <div className="p-2.5 space-y-2 flex-1 flex flex-col justify-center">
                        {rows.map((row) => (
                          <div key={row.pts} className="grid grid-cols-2 gap-2">
                            {row.tiles.map((tile) => {
                              const tierStyle =
                                row.pts === 200
                                  ? darkMode
                                    ? 'bg-[#1d3f35] hover:bg-[#255446] text-emerald-200 border-[#2e6b58]'
                                    : 'bg-[#eef7f1] hover:bg-[#dcf0e3] text-[#0b3b28] border-[#b7dcc4]'
                                  : row.pts === 400
                                    ? darkMode
                                      ? 'bg-[#3d331d] hover:bg-[#524425] text-[#f5d78e] border-[#7a6128]'
                                      : 'bg-[#fbf4e2] hover:bg-[#f5e7c4] text-[#8a5d10] border-[#e2cb93]'
                                    : darkMode
                                      ? 'bg-[#452420] hover:bg-[#5c2f29] text-rose-200 border-[#7d3c34]'
                                      : 'bg-[#fdf0ed] hover:bg-[#f9ded8] text-[#8f3426] border-[#e7bcb4]';

                              return (
                                <button
                                  key={tile.tileId}
                                  disabled={tile.played}
                                  onClick={() => handleOpenTile(tile)}
                                  className={`sham-card-sheen py-2.5 px-3 rounded-xl border font-black transition-all flex items-center justify-between ${
                                    tile.played
                                      ? darkMode
                                        ? 'bg-[#0e1e24]/60 text-[#4f656e] border-white/5 cursor-default'
                                        : 'bg-[#f1ece1] text-[#bfb5a3] border-[#e5decb] cursor-default'
                                      : `${tierStyle} cursor-pointer hover:scale-[1.04] hover:shadow-md shadow-2xs`
                                  }`}
                                >
                                  <span className="text-xl sm:text-2xl leading-none">{tile.points}</span>
                                  {tile.played ? (
                                    <span className="flex items-center gap-1 text-[10px] font-bold">
                                      <Check className="w-3.5 h-3.5" />
                                      {tile.awardedTo === 0 ? 'ف١' : tile.awardedTo === 1 ? 'ف٢' : '—'}
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-extrabold opacity-80">{row.label}</span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* SPECIAL SINGLE-TOPIC 18-TILE SHAMI DIWAN BOARD */
              <div className="max-w-5xl w-full mx-auto space-y-5">
                <div
                  className="rounded-3xl overflow-hidden border-2 border-[#c8922a] shadow-lg flex flex-col sm:flex-row items-center gap-4 p-4 text-[#faf6ee]"
                  style={{ backgroundColor: '#0b3b28' }}
                >
                  <div className="w-28 h-24 rounded-2xl overflow-hidden border-2 border-[#e6b44c] shrink-0 bg-[#efe7d6]">
                    <CategoryArt
                      artKey={session.specialArtwork?.artKey || 'bilad_sham'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-right flex-1">
                    <span className="text-xs font-extrabold text-[#f5d78e]">✦ سهرة خاصة — ١٨ سؤالاً ✦</span>
                    <h2 className="font-sham-display text-2xl sm:text-3xl font-bold mt-0.5">{session.name}</h2>
                  </div>
                </div>

                <div className="space-y-3">
                  {([
                    { pts: 200 as const, label: 'سهل (٢٠٠)' },
                    { pts: 400 as const, label: 'متوسط (٤٠٠)' },
                    { pts: 600 as const, label: 'صعب (٦٠٠)' },
                  ]).map(({ pts, label }) => {
                    const rowTiles = session.tiles.filter((t) => t.points === pts);
                    return (
                      <div key={pts} className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                        {rowTiles.map((tile, idx) => (
                          <button
                            key={tile.tileId}
                            disabled={tile.played}
                            onClick={() => handleOpenTile(tile)}
                            className={`min-h-[76px] sm:min-h-[88px] rounded-2xl border-2 font-black transition-all flex flex-col items-center justify-center ${
                              tile.played
                                ? darkMode
                                  ? 'bg-[#0e1e24]/60 text-[#4f656e] border-white/5 cursor-default'
                                  : 'bg-[#f1ece1] text-[#bfb5a3] border-[#e5decb] cursor-default'
                                : darkMode
                                  ? 'bg-[#162b33] hover:bg-[#1f3d48] text-[#f5d78e] border-[#c8922a]/50 cursor-pointer hover:scale-[1.03]'
                                  : 'bg-[#fffdf8] hover:bg-[#fbf4e2] text-[#0b3b28] border-[#d8c7a3] hover:border-[#c8922a] cursor-pointer hover:scale-[1.03] shadow-xs'
                            }`}
                          >
                            <span className="text-2xl leading-none">{tile.points}</span>
                            <span className="text-[10px] font-bold opacity-75 mt-1">
                              {tile.played ? 'تم ✓' : `${label.split(' ')[0]} #${idx + 1}`}
                            </span>
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </main>

          {/* BOTTOM SHAMI SCOREBOARD DOCK */}
          <footer
            className={`${
              darkMode
                ? 'bg-[#0d1f26] border-[#c8922a]/40'
                : 'bg-[#f2ead8] border-[#c8922a]/50'
            } border-t-2 px-3 sm:px-6 py-3`}
          >
            <div className="max-w-[1480px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {[0, 1].map((idx) => {
                const teamIdx = idx as 0 | 1;
                const team = session.teams[teamIdx];
                const tc = teamColors[teamIdx];
                const isTurn = session.currentTurn === teamIdx;

                return (
                  <div
                    key={teamIdx}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 ${
                      teamIdx === 1 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    <div className="flex-1 min-w-[200px] max-w-[290px]">
                      <div
                        className={`rounded-xl py-1.5 px-4 text-center font-black text-sm sm:text-base text-[#faf6ee] mb-1.5 truncate ${tc.bg} ${
                          isTurn ? 'ring-2 ring-[#e6b44c]' : ''
                        }`}
                      >
                        {team.name}
                      </div>
                      <div
                        className={`rounded-xl px-1.5 py-1 flex items-center justify-between border ${
                          darkMode
                            ? 'bg-[#162b33] border-[#c8922a]/35'
                            : 'bg-[#fffdf8] border-[#d8c7a3]'
                        }`}
                      >
                        <button
                          onClick={() => adjustScore(teamIdx, 100)}
                          title="زيادة ١٠٠ نقطة"
                          className={`w-7 h-7 rounded-lg text-white font-black text-lg flex items-center justify-center cursor-pointer ${tc.bg} ${tc.hover}`}
                        >
                          +
                        </button>
                        <span className={`font-black text-xl sm:text-2xl ${tc.text}`}>
                          {team.score}
                        </span>
                        <button
                          onClick={() => adjustScore(teamIdx, -100)}
                          title="خصم ١٠٠ نقطة"
                          className={`w-7 h-7 rounded-lg text-white font-black text-lg flex items-center justify-center cursor-pointer ${tc.bg} ${tc.hover}`}
                        >
                          −
                        </button>
                      </div>
                    </div>

                    <div className="text-center">
                      <p
                        className={`text-xs font-extrabold mb-1.5 ${
                          darkMode ? 'text-[#f5d78e]' : 'text-[#5e5244]'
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
                              className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 transition-all ${
                                used
                                  ? 'bg-gray-300/30 border-gray-400/40 opacity-30 grayscale cursor-not-allowed'
                                  : isArmed
                                    ? 'bg-[#c8922a] border-[#faf6ee] animate-sj-pulse-ring cursor-pointer scale-110'
                                    : canArm
                                      ? 'bg-[#fffdf8] border-[#c8922a] cursor-pointer hover:scale-110 shadow-sm'
                                      : 'bg-[#efe7d6]/60 border-[#d6c299]/60 opacity-45 grayscale cursor-not-allowed'
                              }`}
                            >
                              <LifelineIconSvg
                                id={llId}
                                className="w-5 h-5"
                                color={isArmed ? '#0b2a1e' : canArm ? tc.hex : '#777777'}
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

      {/* ==================== STAGES 2, 3, 4: QUESTION / ANSWER / AWARD ==================== */}
      {session.stage !== 'board' && activeTile && (() => {
        const qPhoto = resolveQuestionPhoto(activeTile.question, activeCategory);
        const aPhoto = resolveAnswerPhoto(activeTile.question, activeCategory, qPhoto.relPath);
        const isFlagPhotoShownOnQuestion =
          (activeCategory?.id === 'flags' || activeCategory?.id === 'kids-flags') && qPhoto.isSpecific;

        return (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7 flex flex-col lg:flex-row gap-5 items-stretch">
          {/* Right Sidebar: Team Plaques + Lifelines OR Call-a-Friend */}
          <aside className="w-full lg:w-[270px] shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 content-start order-2 lg:order-1">
            {callFriendState !== 'idle' && session.stage === 'question' ? (
              <div
                className={`w-full sm:col-span-2 lg:col-span-1 rounded-3xl p-5 text-center shadow-md border-2 border-[#c8922a] animate-sj-pop ${
                  darkMode ? 'bg-[#162b33]' : 'bg-[#fffdf8]'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 text-[#166a45] dark:text-emerald-300 font-black text-lg mb-1">
                  <PhoneCall className="w-5 h-5" />
                  <span>اتصال بصديق</span>
                </div>
                <p className="text-xs font-bold text-[#6b5f52] dark:text-[#c9c0b1] leading-relaxed mb-4">
                  عندك دقيقة كاملة تتصل فيها على صديقك
                  {callFriendTeam !== null ? ` (${session.teams[callFriendTeam].name})` : ''}
                </p>

                {callFriendState === 'ready' ? (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      setCallFriendState('running');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] font-black text-base shadow-md cursor-pointer"
                  >
                    ابدأ الدقيقة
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
                          stroke={darkMode ? '#294854' : '#e5dcc9'}
                          strokeWidth="7"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r={cfRadius}
                          fill="none"
                          stroke={callFriendSecs <= 10 ? '#b84a39' : '#166a45'}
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
                      className="px-5 py-1.5 rounded-xl bg-[#0e1e24] text-[#f5d78e] text-xs font-bold cursor-pointer"
                    >
                      {callFriendState === 'done' ? 'انتهى الوقت — رجوع' : 'إنهاء الاتصال ومتابعة'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {renderSidebarTeamBlock(0)}
                {renderSidebarTeamBlock(1)}
              </>
            )}
          </aside>

          {/* Main Damascene Brass-Framed Stage Container — Clean 3-Zone In-Flow Layout (ZERO Overlaps!) */}
          <section
            className={`flex-1 rounded-[28px] border-2 border-[#c8922a] overflow-hidden flex flex-col justify-between order-1 lg:order-2 shadow-lg min-h-[480px] ${
              darkMode ? 'bg-[#13262e]' : 'bg-[#fffdf8]'
            }`}
          >
            {/* ZONE 1: IN-FLOW TOP HEADER STRIP */}
            <div
              className={`px-4 sm:px-6 py-3.5 border-b border-[#c8922a]/30 flex flex-wrap items-center justify-between gap-2.5 ${
                darkMode ? 'bg-[#0e1e24]/70' : 'bg-[#f7f1e3]/90'
              }`}
            >
              {/* Points + Category Badge */}
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm shadow-xs shrink-0">
                  {activeTile.points} نقطة
                </span>
                {activeCategory && (
                  <span className="bg-[#153b47] text-[#faf6ee] border border-[#c8922a]/45 px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-xs truncate max-w-[190px] sm:max-w-[260px]">
                    {activeCategory.name}
                  </span>
                )}
              </div>

              {/* Center: Damascene Brass Stopwatch (Question Stage) or Stage Pill */}
              {session.stage === 'question' ? (
                <div
                  className={`px-3 sm:px-4 py-1.5 rounded-2xl text-[#faf6ee] flex items-center gap-2.5 sm:gap-4 shadow-md border-2 ${
                    stealMode
                      ? 'bg-[#b84a39] border-[#f5d78e]'
                      : elapsedSeconds >= 50
                        ? 'bg-[#943627] border-[#f5d78e]'
                        : 'bg-[#0e1e24] border-[#c8922a]'
                  }`}
                >
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      setTimerPaused((p) => !p);
                    }}
                    className="w-7 h-7 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer text-[#f5d78e]"
                    title={timerPaused ? 'استئناف' : 'إيقاف مؤقت'}
                  >
                    {timerPaused ? (
                      <Play className="w-4 h-4 fill-current" />
                    ) : (
                      <Pause className="w-4 h-4 fill-current" />
                    )}
                  </button>

                  <div className="text-center min-w-[70px]">
                    <div className="text-lg sm:text-xl font-black tracking-wider leading-none text-[#f5d78e]">
                      {stealMode ? formatMMSS(stealRemaining) : formatMMSS(elapsedSeconds)}
                    </div>
                    <div className="text-[10px] font-bold text-[#faf6ee]/80 mt-0.5 leading-none">
                      {stealMode ? 'وقت المنافس' : 'دقيقة للإجابة'}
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
                    className="w-7 h-7 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer text-[#f5d78e]"
                    title="إعادة التايمر"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <span className="px-4 py-1.5 rounded-xl bg-[#0b3b28] text-[#f5d78e] border border-[#c8922a] text-xs sm:text-sm font-black shadow-xs">
                  {session.stage === 'answer' ? '✨ الإجابة الصحيحة' : '🏆 توزيع النقاط'}
                </span>
              )}

              {/* Left: VAR Button (Question Stage) */}
              {session.stage === 'question' ? (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setVarOpen(true);
                  }}
                  title="مراجعة VAR / تبديل أو إلغاء السؤال"
                  className="px-3.5 py-1.5 rounded-xl bg-[#0e1e24] hover:bg-[#b84a39] text-[#f5d78e] hover:text-white font-black text-xs tracking-wider shadow-xs border border-[#c8922a] cursor-pointer transition-colors shrink-0"
                >
                  VAR
                </button>
              ) : (
                <span className="text-xs font-extrabold text-[#6b5f52] dark:text-[#c9c0b1] shrink-0">
                  الدور: {session.teams[session.currentTurn].name}
                </span>
              )}
            </div>

            {/* ZONE 2: MAIN SCROLL-SAFE CONTENT BODY */}
            <div className="flex-1 px-4 sm:px-8 py-6 flex flex-col items-center justify-center">
              {/* ==================== QUESTION BODY ==================== */}
              {session.stage === 'question' && (
                <div className="w-full max-w-3xl text-center flex flex-col items-center gap-4 animate-sj-pop">
                  {session.activeQuestionLifeline && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0e1e24] text-[#f5d78e] border border-[#c8922a] text-xs sm:text-sm font-black shadow-sm">
                      <Zap className="w-4 h-4 shrink-0" />
                      {session.activeQuestionLifeline.lifeline === 'pit' && (
                        <span>
                          الحفرة مفعّلة لـ {session.teams[session.activeQuestionLifeline.teamIndex].name} — إجابة صحيحة تخصم {activeTile.points} من المنافس!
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

                  {activeTile.question.yearTolerance && (
                    <span className="inline-block px-4 py-1 rounded-xl bg-[#b84a39] text-white text-xs sm:text-sm font-black shadow-xs">
                      ← {activeTile.question.yearTolerance} →
                    </span>
                  )}

                  {/* Question Visual / Realistic Photo */}
                  {activeTile.question.visualChallenge ? (
                    <VisualChallengeCard
                      key={activeTile.tileId}
                      spec={activeTile.question.visualChallenge}
                      revealed={false}
                    />
                  ) : activeTile.question.visualGrid ? (
                    <VisualGridCard spec={activeTile.question.visualGrid} revealed={false} />
                  ) : activeTile.question.imageUrl ? (
                    <QuestionAnswerPhoto
                      absoluteUrl={activeTile.question.imageUrl}
                      caption={activeCategory?.name || 'صورة السؤال'}
                      variant="question"
                    />
                  ) : (
                    <QuestionAnswerPhoto
                      relPath={qPhoto.relPath}
                      caption={qPhoto.caption}
                      variant="question"
                    />
                  )}

                  {/* Emoji / Flag visual badge cleanly spaced (hidden if redundant with full waving flag photo) */}
                  {activeTile.question.visualBadge && !isFlagPhotoShownOnQuestion && (
                    <div className="px-5 py-2 rounded-2xl bg-[#f7f1e3] dark:bg-white/10 border border-[#dfd1b4] dark:border-white/15 text-5xl sm:text-6xl leading-none shadow-2xs">
                      {activeTile.question.visualBadge}
                    </div>
                  )}

                  {/* Interactive "خمّن الصوت" Audio Player with Live Equalizer VFX */}
                  {activeTile.question.soundKey && (
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => handlePlayInteractiveSound(activeTile.question.soundKey!)}
                          className="sham-card-sheen px-7 py-3 rounded-2xl bg-gradient-to-l from-[#0f5132] to-[#153b47] hover:brightness-110 text-[#f5d78e] border-2 border-[#c8922a] font-black text-base sm:text-lg shadow-xl flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-105 active:scale-95"
                        >
                          <Volume2 className={`w-6 h-6 ${soundPlaying ? 'animate-bounce' : 'animate-pulse'}`} />
                          <span>{soundPlaying ? 'جاري تشغيل الصوت...' : 'تشغيل / إعادة الصوت 🔊'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleStopInteractiveSound}
                          className={`px-4 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer border transition-colors ${
                            darkMode
                              ? 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                              : 'bg-[#efe7d6] hover:bg-[#e4d5b7] text-[#1e1b18] border-[#d6c299]'
                          }`}
                        >
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>إيقاف</span>
                        </button>
                      </div>
                      {soundPlaying && (
                        <div className="flex items-end justify-center gap-1.5 h-8 px-4 py-1.5 rounded-full bg-[#0b3b28]/90 border border-[#c8922a]/60 shadow-inner">
                          {[0, 0.12, 0.24, 0.08, 0.3, 0.16, 0.28, 0.05, 0.2].map((d, idx) => (
                            <span
                              key={idx}
                              className="sham-eq-bar w-1.5 h-full rounded-full bg-gradient-to-t from-[#c8922a] to-[#fef08a]"
                              style={{ animationDelay: `${d}s` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <h2
                    dir={activeTile.question.isEnglish ? 'ltr' : undefined}
                    className="text-xl sm:text-3xl font-black leading-relaxed max-w-2xl break-words"
                  >
                    {activeTile.question.question}
                  </h2>

                  {activeTile.question.quoteText && (
                    <div className="w-full max-w-2xl p-5 rounded-2xl bg-[#fbf5e6] text-[#1a1510] border-2 border-[#d6c299] font-bold text-lg sm:text-2xl leading-loose shadow-inner">
                      {activeTile.question.quoteText}
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-center gap-3">
                    {!stealMode ? (
                      <button
                        onClick={() => {
                          soundEngine.playClick();
                          setStealMode(true);
                          setStealRemaining(10);
                          setTimerPaused(false);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors cursor-pointer ${
                          elapsedSeconds >= 60
                            ? 'bg-[#b84a39] text-white border-[#f5d78e] animate-pulse'
                            : darkMode
                              ? 'bg-white/5 text-[#e5dfd2] border-white/20 hover:bg-white/15'
                              : 'bg-[#f2ead8] text-[#1e1b18] border-[#d6c299] hover:bg-[#e8dcc4]'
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
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-[#efe7d6] text-[#1e1b18] cursor-pointer"
                      >
                        العودة للتايمر الرئيسي
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ==================== ANSWER REVEAL BODY ==================== */}
              {session.stage === 'answer' && (
                <div className="w-full max-w-2xl text-center flex flex-col items-center gap-4 animate-sj-pop">
                  {/* Revealed Answer Realistic Photo */}
                  {activeTile.question.visualChallenge ? (
                    <VisualChallengeCard
                      key={`${activeTile.tileId}-ans`}
                      spec={activeTile.question.visualChallenge}
                      revealed={true}
                    />
                  ) : activeTile.question.visualGrid ? (
                    <VisualGridCard spec={activeTile.question.visualGrid} revealed={true} />
                  ) : activeTile.question.answerImageUrl ? (
                    <QuestionAnswerPhoto
                      absoluteUrl={activeTile.question.answerImageUrl}
                      caption={activeTile.question.answer}
                      variant="answer"
                    />
                  ) : (
                    <QuestionAnswerPhoto
                      relPath={aPhoto.relPath}
                      caption={aPhoto.caption}
                      variant="answer"
                    />
                  )}

                  {activeTile.question.soundKey && (
                    <button
                      type="button"
                      onClick={() => soundEngine.playGuessSound(activeTile.question.soundKey!)}
                      className="px-5 py-2 rounded-xl bg-[#153b47] text-[#f5d78e] border border-[#c8922a] font-black text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>أعد سماع الصوت</span>
                    </button>
                  )}

                  <div className="w-full max-w-xl px-5 py-4 rounded-2xl bg-[#eef7f1] dark:bg-[#0b3b28]/60 border-2 border-[#0f5132]/40 dark:border-[#e6b44c]/50 shadow-sm">
                    <p className="text-xs font-extrabold text-[#0f5132] dark:text-[#f5d78e] mb-1">
                      الإجابة الصحيحة ({activeTile.points} نقطة)
                    </p>
                    <h2
                      dir={activeTile.question.isEnglish ? 'ltr' : undefined}
                      className="text-2xl sm:text-4xl font-black leading-snug text-[#0b3b28] dark:text-white break-words"
                    >
                      {activeTile.question.answer}
                    </h2>
                  </div>

                  {activeTile.question.explanation && (
                    <div
                      className={`w-full max-w-xl p-4 rounded-2xl text-sm sm:text-base font-bold leading-relaxed border ${
                        darkMode
                          ? 'bg-white/10 text-[#e5dfd2] border-white/15'
                          : 'bg-[#f7f1e3] text-[#4a4035] border-[#dfd1b4]'
                      }`}
                    >
                      💡 {activeTile.question.explanation}
                    </div>
                  )}
                </div>
              )}

              {/* ==================== POINT AWARDING BODY ==================== */}
              {session.stage === 'award' && (
                <div className="w-full max-w-xl text-center flex flex-col items-center gap-4 animate-sj-pop">
                  <div>
                    <h2 className="font-sham-display text-3xl sm:text-4xl font-bold mb-1">
                      أي فريق جاوب صح؟
                    </h2>
                    <p className="text-sm font-bold text-[#6b5f52] dark:text-[#c9c0b1]">
                      قيمة السؤال: {activeTile.points} نقطة
                    </p>
                  </div>

                  {session.activeQuestionLifeline?.lifeline === 'pit' && (
                    <div className="w-full p-3.5 rounded-2xl bg-[#fbf4e2] border border-[#c8922a] text-[#5c3d0a] text-xs sm:text-sm font-extrabold">
                      ⚡ الحفرة مفعّلة: اختيار{' '}
                      <strong>{session.teams[session.activeQuestionLifeline.teamIndex].name}</strong>{' '}
                      سيضيف له +{activeTile.points} ويخصم -{activeTile.points} من الفريق المنافس تلقائياً!
                    </div>
                  )}

                  {session.activeQuestionLifeline?.lifeline === 'trap' && (
                    <div className="w-full p-3.5 rounded-2xl bg-[#fbf4e2] border border-[#c8922a] text-[#5c3d0a] text-xs sm:text-sm font-extrabold">
                      💣 الفخ مفعّل: إذا أخطأ{' '}
                      <strong>
                        {session.teams[session.activeQuestionLifeline.teamIndex === 0 ? 1 : 0].name}
                      </strong>{' '}
                      واخترت &quot;ولا أحد&quot; سيُخصم منه -{activeTile.points} نقطة تلقائياً!
                    </div>
                  )}

                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => handleResolveQuestion(0)}
                      className="py-4 px-6 rounded-2xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] border-2 border-[#c8922a] font-black text-xl shadow-lg cursor-pointer transition-transform hover:scale-105 truncate"
                    >
                      {session.teams[0].name}
                    </button>
                    <button
                      onClick={() => handleResolveQuestion(1)}
                      className="py-4 px-6 rounded-2xl bg-[#b84a39] hover:bg-[#943627] text-[#faf6ee] border-2 border-[#f5d78e]/70 font-black text-xl shadow-lg cursor-pointer transition-transform hover:scale-105 truncate"
                    >
                      {session.teams[1].name}
                    </button>
                  </div>

                  <button
                    onClick={() => handleResolveQuestion('none')}
                    className="w-full py-3.5 px-6 rounded-2xl bg-[#7a6d5c] hover:bg-[#615647] text-white font-black text-lg shadow-md cursor-pointer transition-transform hover:scale-[1.02]"
                  >
                    {session.activeQuestionLifeline?.lifeline === 'trap'
                      ? `ولا أحد (تفعيل خصم الفخ -${activeTile.points})`
                      : 'ولا أحد'}
                  </button>
                </div>
              )}
            </div>

            {/* ZONE 3: IN-FLOW BOTTOM ACTION FOOTER (ZERO OVERLAPS ON ANY SCREEN!) */}
            <div
              className={`px-4 sm:px-6 py-3.5 border-t border-[#c8922a]/30 flex flex-wrap items-center justify-between gap-3 ${
                darkMode ? 'bg-[#0e1e24]/70' : 'bg-[#f7f1e3]/90'
              }`}
            >
              {session.stage === 'question' && (
                <>
                  <span className="text-xs font-extrabold text-[#6b5f52] dark:text-[#c9c0b1]">
                    ✦ الدور الحالي: {session.teams[session.currentTurn].name}
                  </span>
                  <button
                    onClick={() => {
                      soundEngine.playRevealAnswer();
                      setTimerPaused(true);
                      onUpdateSession({ ...session, stage: 'answer' });
                    }}
                    className="w-full sm:w-auto px-9 py-2.5 rounded-2xl sham-cta-emerald text-[#f5d78e] font-black text-base sm:text-lg shadow-lg cursor-pointer transition-transform hover:scale-105"
                  >
                    كشف الإجابة
                  </button>
                </>
              )}

              {session.stage === 'answer' && (
                <>
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateSession({ ...session, stage: 'question' });
                    }}
                    className="flex-1 sm:flex-initial px-6 py-2.5 rounded-2xl bg-[#153b47] hover:bg-[#0e2a33] text-[#faf6ee] border border-[#c8922a] font-black text-sm sm:text-base shadow-md flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105"
                  >
                    <span>ارجع للسؤال</span>
                    <ChevronRight className="w-4 h-4 bg-[#f5d78e] text-[#0b2a1e] rounded-full p-0.5 shrink-0" />
                  </button>

                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateSession({ ...session, stage: 'award' });
                    }}
                    className="flex-1 sm:flex-initial px-8 py-2.5 rounded-2xl sham-cta-brass text-[#0b2a1e] font-black text-base sm:text-lg shadow-md cursor-pointer transition-transform hover:scale-105"
                  >
                    مين جاوب صح؟
                  </button>
                </>
              )}

              {session.stage === 'award' && (
                <>
                  <span className="text-xs font-extrabold text-[#6b5f52] dark:text-[#c9c0b1]">
                    اختر الفريق الفائز بنقاط هذا السؤال
                  </span>
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateSession({ ...session, stage: 'answer' });
                    }}
                    className="w-full sm:w-auto px-7 py-2.5 rounded-2xl bg-[#153b47] hover:bg-[#0e2a33] text-[#f5d78e] border border-[#c8922a] font-black text-sm sm:text-base shadow-md cursor-pointer transition-transform hover:scale-105"
                  >
                    العودة للإجابة
                  </button>
                </>
              )}
            </div>
          </section>
        </main>
        );
      })()}

      {/* ==================== REST (استريح) MODAL ==================== */}
      {restPromptTeam !== null && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fffdf8] text-[#1e1b18] rounded-3xl border-2 border-[#c8922a] max-w-md w-full p-6 shadow-2xl animate-sj-pop">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 font-black text-xl text-[#0b3b28]">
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
            <p className="text-sm font-bold text-[#5e5244] mb-4">
              اختر أكثر شخص مثقف في فريق{' '}
              <strong>{session.teams[restPromptTeam === 0 ? 1 : 0].name}</strong> ليرتاح عن المشاركة في إجابة هذا السؤال:
            </p>

            {session.teams[restPromptTeam === 0 ? 1 : 0].players.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {session.teams[restPromptTeam === 0 ? 1 : 0].players.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => confirmRestLifeline(p)}
                    className="px-4 py-2 rounded-xl bg-[#eef7f1] hover:bg-[#0f5132] hover:text-[#f5d78e] text-[#0b3b28] border border-[#0f5132]/30 font-extrabold text-sm cursor-pointer transition-colors"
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
              className="w-full py-2.5 px-4 rounded-xl border border-[#d6c299] bg-white font-bold text-sm mb-4 focus:outline-none focus:border-[#0f5132]"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRestPromptTeam(null)}
                className="px-5 py-2 rounded-xl bg-[#efe7d6] text-[#1e1b18] font-bold text-sm cursor-pointer"
              >
                إلغاء
              </button>
              <button
                onClick={() => confirmRestLifeline(restCustomPlayer)}
                className="px-6 py-2 rounded-xl bg-[#0f5132] hover:bg-[#0b3b28] text-[#f5d78e] font-black text-sm cursor-pointer"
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
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fffdf8] text-[#1e1b18] rounded-3xl border-2 border-[#c8922a] max-w-md w-full p-6 shadow-2xl animate-sj-pop"
          >
            <div className="flex items-center gap-2 text-[#0b3b28] font-black text-xl mb-2">
              <AlertTriangle className="w-6 h-6 text-[#c8922a]" />
              <span>مراجعة الـ VAR</span>
            </div>
            <p className="text-sm font-bold text-[#5e5244] mb-5 leading-relaxed">
              تقدر تراجع قانون السؤال، أو تتجاوز هذا السؤال بدون احتساب نقاط، أو ترجع للوحة الرئيسية في حال وجود التباس بين الفريقين.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setVarOpen(false);
                  onUpdateSession({ ...session, stage: 'board', activeTileId: null });
                  showToast('تم الرجوع للوحة بدون إغلاق السؤال');
                }}
                className="w-full py-2.5 rounded-xl bg-[#c8922a] hover:bg-[#b57e1f] text-[#0b2a1e] font-black text-sm cursor-pointer"
              >
                الرجوع للوحة (إبقاء السؤال مفتوحاً)
              </button>
              <button
                onClick={() => {
                  setVarOpen(false);
                  handleResolveQuestion('none');
                }}
                className="w-full py-2.5 rounded-xl bg-[#0e1e24] hover:bg-black text-[#f5d78e] font-black text-sm cursor-pointer"
              >
                إلغاء السؤال (بدون نقاط للطرفين)
              </button>
              <button
                onClick={() => setVarOpen(false)}
                className="w-full py-2.5 rounded-xl bg-[#efe7d6] hover:bg-[#e2d4b7] text-[#1e1b18] font-bold text-sm cursor-pointer"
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
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fffdf8] text-[#1e1b18] rounded-3xl border-2 border-[#c8922a] max-w-sm w-full p-6 text-center shadow-2xl animate-sj-pop"
          >
            <h3 className="font-sham-display text-2xl font-bold text-[#0b3b28] mb-2">
              هل تريد إنهاء السهرة؟
            </h3>
            <p className="text-sm font-bold text-[#5e5244] mb-6">
              سيتم إعلان النتيجة النهائية بناءً على النقاط الحالية ({session.teams[0].score} مقابل{' '}
              {session.teams[1].score}).
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setEndConfirmOpen(false);
                  onUpdateSession({ ...session, stage: 'results', completed: true });
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#b84a39] hover:bg-[#943627] text-white font-black cursor-pointer"
              >
                إنهاء وعرض النتيجة
              </button>
              <button
                onClick={() => setEndConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#efe7d6] hover:bg-[#e2d4b7] text-[#1e1b18] font-bold cursor-pointer"
              >
                متابعة اللعب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
