import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Copy, Menu, MoreHorizontal, Pause, Play, Share2, Square, Undo2 } from 'lucide-react';
import type { ActiveGameSession, BoardTile, LifelineId, TeamState } from '../types/game';
import { VisualChallengeCard, VisualGridCard, WordBoxes } from './VisualClueRenderer';
import { getLifelineDef } from '../data/lifelines';
import { CategoryPic, Pic, PictureView, Sheet } from './ui';
import { answerPicture, questionPicture } from '../utils/pictures';
import { createDecider, pickReplacementQuestion } from '../data/catalog';
import { markQuestionsPlayed, reportQuestion } from '../utils/storage';
import { soundEngine } from '../utils/sound';
import { LanguageSwitch, useEnglish } from '../utils/english';
import { drawResult, shareResult, type ShareResult } from '../utils/share';
import { useScreenOn } from '../utils/wakeLock';
import { setTv, useTv } from '../utils/tv';
import {
  buildInviteUrl,
  onlineRoom,
  type LiveSyncState,
  type OnlineRoomSnapshot,
  type RemoteAction,
} from '../utils/onlineRoom';

interface GamePlayViewProps {
  session: ActiveGameSession;
  darkMode: boolean;
  muted: boolean;
  onToggleDarkMode: () => void;
  onToggleMute: () => void;
  onUpdateSession: (next: ActiveGameSession) => void;
  onExit: () => void;
  onPlayAgain: () => void;
  /** Same teams and categories with new questions; missing for the ready games, whose questions are fixed */
  onRematch?: () => void;
  onTournamentComplete?: () => void;
  onlineSnap?: OnlineRoomSnapshot;
  remoteLive?: LiveSyncState | null;
  guestName?: string;
}

const STEAL_SECONDS = 10;

export const LIFELINE_PIC: Record<LifelineId, string> = {
  two_answers: '✌️',
  call_friend: '📞',
  pit: '🕳️',
  rest: '🛋️',
  trap: '🪤',
};

const LINK = 'min-h-12 text-lg font-bold underline underline-offset-4';

type Notice = { text: string; team?: 0 | 1 } | null;
const TEAM_KEY = ['key-t1', 'key-t2'] as const;
const TEAM_BG = ['bg-[var(--t1)]', 'bg-[var(--t2)]'] as const;
const other = (t: 0 | 1): 0 | 1 => (t === 0 ? 1 : 0);
/** How big the words can be on a TV */
const sizeOf = (text: string, short: number, medium: number) => (text.length <= short ? 'is-short' : text.length <= medium ? 'is-medium' : 'is-long');

export const GamePlayView: React.FC<GamePlayViewProps> = ({
  session,
  darkMode,
  muted,
  onToggleDarkMode,
  onToggleMute,
  onUpdateSession,
  onExit,
  onPlayAgain,
  onRematch,
  onTournamentComplete,
  onlineSnap,
  remoteLive,
  guestName = 'ضيف',
}) => {
  const isHost = onlineSnap?.role === 'host';
  const isGuest = onlineSnap?.role === 'guest';
  const allowGuestControl = onlineSnap?.allowGuestControl ?? true;
  useScreenOn();
  const { tv, can: canTv } = useTv();
  const seconds = session.seconds || 60;
  const { english, textOf, nameOf, tr, teamOf } = useEnglish();
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stealMode, setStealMode] = useState(false);
  const [stealLeft, setStealLeft] = useState(STEAL_SECONDS);

  const [callState, setCallState] = useState<'idle' | 'ready' | 'running' | 'done'>('idle');
  const [callLeft, setCallLeft] = useState(60);

  const [sheet, setSheet] = useState<null | 'menu' | 'help' | 'more' | 'end' | 'rest' | 'online'>(null);
  const [restTeam, setRestTeam] = useState<0 | 1>(0);
  const [restName, setRestName] = useState('');

  const [notice, setNotice] = useState<Notice>(null);
  const [buzzBanner, setBuzzBanner] = useState<LiveSyncState['buzz']>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [blurStep, setBlurStep] = useState(0);
  const [reportedId, setReportedId] = useState<string | null>(null);
  const noticeTimer = useRef<number | null>(null);
  const buzzTimer = useRef<number | null>(null);
  const lastBuzzAt = useRef<number>(0);
  const confettiFired = useRef(false);
  // A blurred question that comes back after an undo keeps the steps it already used
  const blurAfterUndo = useRef(0);

  const { teams, stage } = session;
  // Saved games from the older version could stop on a separate "award" screen
  const showAnswer = stage === 'answer' || stage === 'award';

  const tile: BoardTile | null = useMemo(
    () => session.tiles.find((t) => t.tileId === session.activeTileId) || null,
    [session.tiles, session.activeTileId]
  );
  const question = tile?.question || null;
  const decider = Boolean(tile?.decider);
  const category = useMemo(
    () => session.categories.find((c) => c.id === tile?.categoryId) || null,
    [session.categories, tile]
  );

  // "وضّح شوي" starts at 600 and loses 200 each time the picture is made clearer
  const points = !tile
    ? 0
    : question?.visualChallenge?.mode === 'blur'
      ? Math.max(200, 600 - blurStep * 200)
      : tile.points;

  const nm = (t: 0 | 1) => teamOf(teams[t].name);

  const say = (text: string, team?: 0 | 1) => {
    setNotice({ text, team });
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 3200);
  };

  const copyTeams = (): [TeamState, TeamState] => [
    { ...teams[0], usedLifelines: [...teams[0].usedLifelines] },
    { ...teams[1], usedLifelines: [...teams[1].usedLifelines] },
  ];

  /* ---------- screen changes ---------- */

  // Every screen starts from its top (a question opened from the bottom of the board used to open half way down)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [session.activeTileId, stage]);

  useEffect(() => {
    setBlurStep(blurAfterUndo.current);
    blurAfterUndo.current = 0;
    setReportedId(null);
  }, [question?.id, session.activeTileId]);

  useEffect(() => {
    soundEngine.stopGuessSound();
    setSoundPlaying(false);
    setSheet((s) => (s === 'online' ? s : null));
    setBuzzBanner(null);
    if (stage === 'question' && !isGuest) {
      setElapsed(0);
      setPaused(false);
      setStealMode(false);
      setStealLeft(STEAL_SECONDS);
    }
    // A call that was never started must not stay on the answer
    setCallState('idle');
    setCallLeft(60);
    return () => soundEngine.stopGuessSound();
  }, [session.activeTileId, question?.id, stage, isGuest]);

  /* ---------- cross-network online room sync ---------- */

  const buildLiveState = (): LiveSyncState => ({
    blurStep,
    paused,
    stealMode,
    stealLeft,
    elapsed,
    notice,
    buzz: buzzBanner,
    allowGuestControl,
  });

  // Host broadcasts authoritative state to all remote players across the internet
  useEffect(() => {
    if (!isHost) return;
    onlineRoom.broadcastState(session, {
      blurStep,
      paused,
      stealMode,
      stealLeft,
      elapsed,
      notice,
      buzz: buzzBanner,
      allowGuestControl,
    });
  }, [isHost, session, blurStep, paused, stealMode, stealLeft, elapsed, notice, buzzBanner, allowGuestControl]);

  // Guest mirrors live timer, blur step, notice & buzz alerts from Host
  useEffect(() => {
    if (!isGuest || !remoteLive) return;
    setBlurStep(remoteLive.blurStep);
    setPaused(remoteLive.paused);
    setStealMode(remoteLive.stealMode);
    setStealLeft(remoteLive.stealLeft);
    setElapsed(remoteLive.elapsed);
    setNotice(remoteLive.notice);
    setBuzzBanner(remoteLive.buzz);
    if (remoteLive.buzz && remoteLive.buzz.at !== lastBuzzAt.current) {
      lastBuzzAt.current = remoteLive.buzz.at;
      soundEngine.playBuzz();
    }
  }, [isGuest, remoteLive]);

  const remoteHandlerRef = useRef<(action: RemoteAction) => void>(() => {});
  remoteHandlerRef.current = (action: RemoteAction) => {
    if (!isHost) return;
    if (action.type === 'buzz') {
      const stamp = Date.now();
      lastBuzzAt.current = stamp;
      soundEngine.playBuzz();
      setPaused(true);
      setBuzzBanner({ team: action.team, by: action.by, at: stamp });
      if (buzzTimer.current) window.clearTimeout(buzzTimer.current);
      buzzTimer.current = window.setTimeout(() => setBuzzBanner(null), 5000);
      return;
    }
    if (!allowGuestControl) return;
    if (action.type === 'pick_tile' && session.stage === 'board') {
      const found = session.tiles.find((t) => t.tileId === action.tileId && !t.played);
      if (found) openTile(found);
    } else if (action.type === 'blur_clear' && session.stage === 'question') {
      soundEngine.playClick();
      setBlurStep((b) => Math.min(2, b + 1));
    } else if (action.type === 'reveal' && session.stage === 'question') {
      soundEngine.playRevealAnswer();
      onUpdateSession({ ...session, stage: 'answer' });
    } else if (action.type === 'toggle_pause' && session.stage === 'question') {
      setPaused((p) => !p);
    }
  };

  useEffect(() => {
    if (!isHost) return;
    return onlineRoom.subscribeActions((action) => remoteHandlerRef.current(action));
  }, [isHost]);

  const startOnlineHost = () => {
    soundEngine.playClick();
    onlineRoom.hostRoom(session, buildLiveState()).catch(() => {});
  };

  const copyInviteLink = async () => {
    if (!onlineSnap?.code) return;
    soundEngine.playClick();
    const url = buildInviteUrl(onlineSnap.code);
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      window.prompt(tr('نسخ الرابط'), url);
    }
  };

  const shareViaWhatsApp = () => {
    if (!onlineSnap?.code) return;
    soundEngine.playClick();
    const url = buildInviteUrl(onlineSnap.code);
    const msg = english
      ? `Join my Layali Al-Sham trivia game live! Room code: ${onlineSnap.code}\n${url}`
      : `انضم للعبة ليالي الشام أونلاين الآن! كود الغرفة: ${onlineSnap.code}\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  /* ---------- clocks ---------- */

  const clockStopped = isGuest || paused || callState === 'ready' || callState === 'running' || (sheet !== null && sheet !== 'online');
  useEffect(() => {
    if (stage !== 'question' || clockStopped) return;
    const id = window.setInterval(() => {
      if (stealMode) setStealLeft((s) => Math.max(0, s - 1));
      else setElapsed((s) => Math.min(seconds, s + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage, clockStopped, stealMode, seconds]);

  const left = stealMode ? stealLeft : seconds - elapsed;
  useEffect(() => {
    if (stage !== 'question') return;
    if (left === 0) {
      soundEngine.playTimeUp();
      setPaused(true);
    } else if (stealMode ? left <= 3 : left <= 10) {
      if (!(stealMode && left === STEAL_SECONDS)) soundEngine.playTick(true);
    }
  }, [left, stage, stealMode]);

  useEffect(() => {
    if (callState !== 'running') return;
    const id = window.setInterval(() => setCallLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [callState]);
  useEffect(() => {
    if (callState !== 'running') return;
    if (callLeft === 0) {
      soundEngine.playTimeUp();
      setCallState('done');
    } else if (callLeft <= 5) soundEngine.playTick(true);
  }, [callLeft, callState]);

  useEffect(() => {
    if (stage === 'results' && !confettiFired.current) {
      confettiFired.current = true;
      soundEngine.playVictory();
      const colors = ['#2456e6', '#12a66a', '#ffc233', '#e8365d'];
      confetti({ particleCount: 110, spread: 80, origin: { y: 0.55 }, colors, disableForReducedMotion: true });
    } else if (stage !== 'results') {
      confettiFired.current = false;
    }
  }, [stage]);

  /* ---------- sending the result ---------- */

  const [copied, setCopied] = useState(false);
  const picture = useRef<File | null>(null);
  const [scoreA, scoreB] = [teams[0].score, teams[1].score];
  const [nameA, nameB] = [teamOf(teams[0].name), teamOf(teams[1].name)];
  const result = useMemo<ShareResult | null>(
    () => (scoreA === scoreB ? null : { names: [nameA, nameB], scores: [scoreA, scoreB], winner: scoreA > scoreB ? 0 : 1, english }),
    [scoreA, scoreB, nameA, nameB, english]
  );
  // Drawn ahead of the tap: a phone only opens its share menu right after one
  useEffect(() => {
    picture.current = null;
    setCopied(false);
    if (stage !== 'results' || !result) return;
    let gone = false;
    drawResult(result).then((file) => {
      if (!gone) picture.current = file;
    });
    return () => {
      gone = true;
    };
  }, [stage, result]);
  const share = () => {
    if (!result) return;
    soundEngine.playClick();
    shareResult(result, picture.current).then((how) => setCopied(how === 'copied')).catch(() => {});
  };

  /* ---------- game rules ---------- */

  const adjustScore = (team: 0 | 1, delta: number) => {
    soundEngine.playClick();
    const next = copyTeams();
    next[team].score = Math.max(0, next[team].score + delta);
    // Fixed by hand, so there is nothing left to take back
    onUpdateSession({ ...session, teams: next, undo: undefined });
  };

  const toggleTurn = () => {
    soundEngine.playClick();
    onUpdateSession({ ...session, currentTurn: other(session.currentTurn), armedPitTeam: null });
  };

  const togglePit = () => {
    const team = session.currentTurn;
    if (session.armedPitTeam === team) {
      soundEngine.playClick();
      onUpdateSession({ ...session, armedPitTeam: null });
    } else {
      soundEngine.playLifeline('pit');
      onUpdateSession({ ...session, armedPitTeam: team });
    }
  };

  const openTile = (t: BoardTile) => {
    if (t.played) return;
    soundEngine.playSelectTile();
    setNotice(null);
    const next = copyTeams();
    const pit = session.armedPitTeam;
    if (pit !== null && !next[pit].usedLifelines.includes('pit')) next[pit].usedLifelines.push('pit');
    onUpdateSession({
      ...session,
      teams: next,
      stage: 'question',
      activeTileId: t.tileId,
      armedPitTeam: null,
      activeQuestionLifeline: pit !== null ? { teamIndex: pit, lifeline: 'pit' } : null,
    });
  };

  const applyLifeline = (team: 0 | 1, id: LifelineId, benchedPlayer?: string) => {
    if (id === 'pit' || teams[team].usedLifelines.includes(id) || session.activeQuestionLifeline) return;
    if (id === 'rest' && benchedPlayer === undefined) {
      setRestTeam(team);
      setRestName('');
      setSheet('rest');
      return;
    }
    soundEngine.playLifeline(id);
    setSheet(null);
    const next = copyTeams();
    next[team].usedLifelines.push(id);
    if (id === 'call_friend') {
      setCallState('ready');
      setCallLeft(60);
    }
    onUpdateSession({
      ...session,
      teams: next,
      activeQuestionLifeline: {
        teamIndex: team,
        lifeline: id,
        ...(id === 'rest' ? { benchedPlayer: benchedPlayer?.trim() || 'أشطر لاعب' } : {}),
      },
    });
  };

  const closeQuestion = (winner: 0 | 1 | 'none', nextTeams: [TeamState, TeamState]) => {
    if (!tile) return;
    const tiles = session.tiles.map((t) =>
      t.tileId === tile.tileId ? { ...t, played: true, awardedTo: winner } : t
    );
    const done = decider || tiles.every((t) => t.played);
    onUpdateSession({
      ...session,
      teams: nextTeams,
      tiles,
      currentTurn: other(session.currentTurn),
      activeTileId: null,
      activeQuestionLifeline: null,
      armedPitTeam: null,
      stage: done ? 'results' : 'board',
      completed: done,
      undo: { tileId: tile.tileId, teams: copyTeams(), turn: session.currentTurn, help: session.activeQuestionLifeline, shown: showAnswer, blurStep },
    });
  };

  /** Back to the last question as it was, with the points it gave taken back. */
  const undoLast = () => {
    const last = session.undo;
    if (!last) return;
    soundEngine.playClick();
    setNotice(null);
    blurAfterUndo.current = last.blurStep;
    onUpdateSession({
      ...session,
      teams: last.teams,
      tiles: session.tiles.map((t) => (t.tileId === last.tileId ? { ...t, played: false, awardedTo: null } : t)),
      currentTurn: last.turn,
      activeTileId: last.tileId,
      activeQuestionLifeline: last.help,
      armedPitTeam: null,
      stage: last.shown ? 'answer' : 'question',
      completed: false,
      undo: undefined,
    });
  };

  const playDecider = () => {
    const extra = createDecider(session);
    if (!extra) return;
    soundEngine.playSelectTile();
    onUpdateSession({
      ...session,
      tiles: [...session.tiles, extra],
      stage: 'question',
      activeTileId: extra.tileId,
      activeQuestionLifeline: null,
      completed: false,
      undo: undefined,
    });
  };

  const resolve = (winner: 0 | 1 | 'none') => {
    if (!tile) return;
    const next = copyTeams();
    const help = session.activeQuestionLifeline;
    if (winner !== 'none') {
      soundEngine.playAwardPoints();
      next[winner].score += points;
      next[winner].correctCount += 1;
      if (help?.lifeline === 'pit' && help.teamIndex === winner) {
        const opp = other(winner);
        next[opp].score = Math.max(0, next[opp].score - points);
        say(tr('الحفرة نجحت! ‎+{n} لـ{team} و‎-{n} من {other}', { n: points, team: nm(winner), other: nm(opp) }), winner);
      } else {
        say(tr('‎+{n} لـ{team}', { n: points, team: nm(winner) }), winner);
      }
      if (points === 600) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.4 }, colors: ['#2456e6', '#12a66a', '#ffc233', '#e8365d'], disableForReducedMotion: true });
      }
    } else {
      soundEngine.playNoPoints();
      if (help?.lifeline === 'trap') {
        const opp = other(help.teamIndex);
        next[opp].score = Math.max(0, next[opp].score - points);
        say(tr('الفخ نجح! ‎-{n} من {team}', { n: points, team: nm(opp) }), help.teamIndex);
      } else {
        say(tr('ما حدا أخد النقاط'));
      }
    }
    closeQuestion(winner, next);
  };

  const cancelQuestion = () => {
    soundEngine.playClick();
    say(tr('ألغينا السؤال بدون نقاط'));
    closeQuestion('none', copyTeams());
  };

  /** One tap: this question never comes back, and while it is still open another one takes its place. */
  const report = () => {
    if (!tile || !question) return;
    soundEngine.playClick();
    reportQuestion({
      id: question.id,
      category: category?.name || '',
      points: tile.points,
      question: question.question,
      answer: question.answer,
      at: Date.now(),
    });
    markQuestionsPlayed([question.id]);
    if (stage === 'question') {
      const fresh = pickReplacementQuestion(session, tile);
      if (fresh) {
        say(tr('خبّينا السؤال وجبنا غيره'));
        onUpdateSession({
          ...session,
          tiles: session.tiles.map((t) => (t.tileId === tile.tileId ? { ...t, question: fresh } : t)),
        });
        return;
      }
    }
    setReportedId(question.id);
  };

  const playSound = () => {
    if (!question?.soundKey) return;
    if (soundPlaying) {
      soundEngine.stopGuessSound();
      setSoundPlaying(false);
    } else {
      setSoundPlaying(true);
      soundEngine.playGuessSound(question.soundKey, () => setSoundPlaying(false));
    }
  };

  const toggleFullscreen = () => {
    setSheet(null);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => say(tr('المتصفح ما سمح بملء الشاشة')));
  };

  /* ---------- pieces ---------- */

  const theme = darkMode ? 'dark' : 'light';

  const noticeBar = notice && (
    <div
      role="status"
      className={`notice pop rounded-2xl px-4 py-2.5 text-center text-lg font-bold text-white ${
        notice.team === undefined ? 'bg-[var(--blue)]' : TEAM_BG[notice.team]
      }`}
    >
      {notice.text}
    </div>
  );

  const menuSheets = (
    <>
      {sheet === 'menu' && (
        <Sheet title={tr('الخيارات')} onClose={() => setSheet(null)}>
          <div className="menu-grid grid gap-3">
            {!isGuest && ([0, 1] as const).map((t) => (
              <div key={t} className="card flex items-center gap-2 p-3">
                <span className="flex-1 min-w-0 truncate text-lg font-bold">{nm(t)}</span>
                <button type="button" className={`key key-round ${TEAM_KEY[t]}`} onClick={() => adjustScore(t, -100)} aria-label={tr('نقّص 100 من {team}', { team: nm(t) })}>
                  <span dir="ltr">−</span>
                </button>
                <span className="w-16 text-center text-xl font-extrabold tabular-nums">{teams[t].score}</span>
                <button type="button" className={`key key-round ${TEAM_KEY[t]}`} onClick={() => adjustScore(t, 100)} aria-label={tr('زيد 100 لـ{team}', { team: nm(t) })}>
                  +
                </button>
              </div>
            ))}
            {!isGuest && (
              <button type="button" className="wide key justify-start" onClick={toggleTurn}>
                <Pic e="🔄" size={30} /> {tr('الدور على: {team}', { team: nm(session.currentTurn) })}
              </button>
            )}
            <button type="button" className={`wide key justify-start ${isHost || isGuest ? 'key-t1' : ''}`} onClick={() => setSheet('online')}>
              <Pic e="🌍" size={30} />{' '}
              {isHost || isGuest ? `${tr('غرفة اللعب أونلاين')} (${onlineSnap?.code})` : tr('دعوة أونلاين')}
            </button>
            <div className={`wide grid gap-3 ${canTv ? 'grid-cols-4' : 'grid-cols-3'}`}>
              <button type="button" className="key flex-col !gap-1 !px-2 text-base" onClick={onToggleMute}>
                <Pic e={muted ? '🔇' : '🔊'} size={34} /> {muted ? tr('بلا صوت') : tr('الصوت')}
              </button>
              <button type="button" className="key flex-col !gap-1 !px-2 text-base" onClick={onToggleDarkMode}>
                <Pic e={darkMode ? '☀️' : '🌙'} size={34} /> {darkMode ? tr('نهاري') : tr('ليلي')}
              </button>
              <button type="button" className="key flex-col !gap-1 !px-2 text-base" onClick={toggleFullscreen}>
                <Pic e="🖥️" size={34} /> {tr('كل الشاشة')}
              </button>
              {canTv && (
                <button type="button" aria-pressed={tv} className={`key flex-col !gap-1 !px-2 text-base ${tv ? 'key-blue' : ''}`} onClick={() => { soundEngine.playClick(); setTv(!tv); }}>
                  <Pic e="📺" size={34} /> {tr('تلفزيون')}
                </button>
              )}
            </div>
            <button type="button" className="key justify-start" onClick={() => { soundEngine.playClick(); onExit(); }}>
              <Pic e="🚪" size={30} /> {isGuest ? tr('مغادرة الغرفة') : tr('اطلع وكمّل بعدين')}
            </button>
            {!isGuest && (
              <button type="button" className="key key-t2 justify-start" onClick={() => setSheet('end')}>
                <Pic e="🏁" size={30} /> {tr('أنهِ اللعبة')}
              </button>
            )}
          </div>
        </Sheet>
      )}
      {sheet === 'online' && (
        <Sheet title={tr('غرفة اللعب أونلاين')} onClose={() => setSheet(null)}>
          <div className="grid gap-4">
            {(!onlineSnap || onlineSnap.role === 'offline') && (
              <>
                <p className="text-base font-medium leading-relaxed text-[var(--soft)]">
                  {tr('العب مع أصحابك أو أهلك من مكانين وشبكتين مختلفتين عبر الإنترنت! أنشئ غرفة وأرسل الرابط أو الكود لهم.')}
                </p>
                {onlineSnap?.error && (
                  <p role="alert" className="rounded-2xl bg-[var(--t2-soft)] px-4 py-2.5 text-center text-base font-bold text-[var(--t2-text)]">
                    {tr(onlineSnap.error)}
                  </p>
                )}
                <button type="button" className="key key-lamp key-big w-full" onClick={startOnlineHost}>
                  <Pic e="🌍" size={28} /> {tr('إنشاء غرفة أونلاين')}
                </button>
              </>
            )}

            {isHost && onlineSnap && (
              <>
                <div className="card p-4 text-center">
                  <p className="text-sm font-bold text-[var(--soft)]">
                    {onlineSnap.status === 'connected' ? `🟢 ${tr('الغرفة شغّالة')}` : `⏳ ${tr('جاري فتح الغرفة...')}`}
                  </p>
                  <p className="mt-1 text-xs font-bold text-[var(--soft)]">{tr('كود الغرفة')}</p>
                  <p dir="ltr" className="mt-1 font-mono text-4xl font-black tracking-[0.22em] text-[var(--blue)] select-all">
                    {onlineSnap.code}
                  </p>
                </div>

                {onlineSnap.error && (
                  <p role="alert" className="rounded-2xl bg-[var(--t2-soft)] px-4 py-2.5 text-center text-base font-bold text-[var(--t2-text)]">
                    {tr(onlineSnap.error)}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button type="button" className="key key-blue !px-3" onClick={copyInviteLink}>
                    <Copy className="h-5 w-5 shrink-0" />
                    <span>{linkCopied ? tr('تم النسخ') : tr('نسخ الرابط')}</span>
                  </button>
                  <button type="button" className="key key-t1 !px-3" onClick={shareViaWhatsApp}>
                    <Share2 className="h-5 w-5 shrink-0" />
                    <span>{tr('شارك واتساب')}</span>
                  </button>
                </div>

                <div className="card p-3 text-start">
                  <p className="mb-2 text-base font-extrabold">
                    {tr('اللاعبون المتصلون')} ({onlineSnap.peers.length})
                  </p>
                  {onlineSnap.peers.length === 0 ? (
                    <p className="text-sm font-medium text-[var(--soft)]">{tr('بانتظار انضمام الضيوف بالرابط أو الكود...')}</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {onlineSnap.peers.map((p) => (
                        <span
                          key={p.id}
                          className={`rounded-xl px-3 py-1 text-sm font-bold text-white ${
                            p.team === 0 ? 'bg-[var(--t1)]' : p.team === 1 ? 'bg-[var(--t2)]' : 'bg-[var(--blue)]'
                          }`}
                        >
                          {p.name} • {p.team === 'spectator' ? tr('مشاهد') : nm(p.team)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onlineRoom.setAllowGuestControl(!allowGuestControl);
                  }}
                  className={`key !justify-between !px-4 text-start text-base ${allowGuestControl ? 'key-blue' : ''}`}
                >
                  <span className="flex-1">{tr('السماح للضيوف بالتحكم (اختيار الأسئلة والتوضيح)')}</span>
                  <span className="font-extrabold">{allowGuestControl ? '✓' : '✕'}</span>
                </button>

                <button
                  type="button"
                  className="key key-t2 w-full"
                  onClick={() => {
                    soundEngine.playClick();
                    onlineRoom.leave();
                    setSheet(null);
                  }}
                >
                  {tr('إغلاق الغرفة')}
                </button>
              </>
            )}

            {isGuest && onlineSnap && (
              <>
                <div className="card p-4 text-center">
                  <p className="text-base font-extrabold text-[var(--t1-text)]">
                    {onlineSnap.status === 'connected' ? `🟢 ${tr('متصل بالغرفة')}` : `⚠️ ${tr(onlineSnap.error || 'انقطع الاتصال بغرفة المضيف.')}`}
                  </p>
                  <p dir="ltr" className="mt-1 font-mono text-3xl font-black tracking-[0.22em] text-[var(--blue)]">
                    {onlineSnap.code}
                  </p>
                </div>
                <button
                  type="button"
                  className="key key-t2 w-full"
                  onClick={() => {
                    soundEngine.playClick();
                    onlineRoom.leave();
                    setSheet(null);
                    onExit();
                  }}
                >
                  {tr('مغادرة الغرفة')}
                </button>
              </>
            )}
          </div>
        </Sheet>
      )}
      {sheet === 'end' && (
        <Sheet title={tr('ننهي اللعبة؟')} onClose={() => setSheet(null)}>
          <p className="text-lg mb-5">{tr('رح نعلن الفائز بالنقاط الحالية.')}</p>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="key" onClick={() => setSheet(null)}>{tr('كمّل اللعب')}</button>
            <button type="button" className="key key-t2" onClick={() => onUpdateSession({ ...session, stage: 'results', completed: true, activeTileId: null, activeQuestionLifeline: null })}>
              {tr('أنهِها')}
            </button>
          </div>
        </Sheet>
      )}
    </>
  );

  /* ==================== RESULTS ==================== */
  if (stage === 'results') {
    const tie = teams[0].score === teams[1].score;
    const win: 0 | 1 = teams[0].score > teams[1].score ? 0 : 1;
    const lastWasDecider = session.tiles.some((t) => t.decider && t.tileId === session.undo?.tileId);
    const boardLeft = session.tiles.some((t) => !t.played && !t.decider);
    const big = 'key key-lamp key-big';
    const shareButton = result && (
      <button type="button" className="key !px-3" onClick={share}>
        <Share2 className="h-5 w-5" /> {copied ? tr('انتسخت، الصقها') : tr('شارك النتيجة')}
      </button>
    );
    return (
      <div className="app night res flex flex-col items-center justify-center text-center p-5 safe-bottom" data-theme={theme}>
        <div className="res-top flex w-full flex-col items-center">
          <Pic e={tie ? '🤝' : '🏆'} size={tie ? 110 : 150} className="pop" />
          <h1 className="mt-3 text-4xl font-extrabold">{tie ? tr('تعادل!') : tr('مبروك {team}!', { team: nm(win) })}</h1>
          <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-4">
            {([0, 1] as const).map((t) => (
              <div key={t} className={`rounded-3xl p-4 ${TEAM_BG[t]} ${!tie && t !== win ? 'opacity-70' : ''}`}>
                <p className="truncate text-lg font-bold">{nm(t)}</p>
                <p className="text-5xl font-extrabold tabular-nums">{teams[t].score}</p>
                <p className="text-base">{tr('{n} جواب صح', { n: teams[t].correctCount })}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid w-full max-w-md gap-3">
          {tie && (
            <button type="button" className={big} onClick={playDecider}>
              <Pic e="⚡" size={32} /> {tr('سؤال حاسم')}
            </button>
          )}
          {session.tournamentMatchId && onTournamentComplete ? (
            // A tie has no winner to send to the next round, so the extra question comes first
            !tie && (
              <>
                <button type="button" className={big} onClick={onTournamentComplete}>
                  {tr('اعتمد النتيجة وارجع للبطولة')}
                </button>
                {shareButton}
              </>
            )
          ) : (
            <>
              {onRematch && (
                <button type="button" className={tie ? 'key' : big} onClick={() => { soundEngine.playAwardPoints(); onRematch(); }}>
                  {tr('نفس الفئات، أسئلة جديدة')}
                </button>
              )}
              {onRematch ? (
                <div className={`grid gap-3 ${shareButton ? 'grid-cols-2' : ''}`}>
                  <button type="button" className="key !px-3" onClick={() => { soundEngine.playClick(); onPlayAgain(); }}>{tr('فئات ثانية')}</button>
                  {shareButton}
                </div>
              ) : (
                <>
                  <button type="button" className={tie ? 'key' : big} onClick={() => { soundEngine.playClick(); onPlayAgain(); }}>{tr('العب مرة ثانية')}</button>
                  {shareButton}
                </>
              )}
            </>
          )}
          <div className="flex justify-center gap-7">
            {boardLeft && !lastWasDecider ? (
              <button type="button" className={LINK} onClick={() => { soundEngine.playClick(); onUpdateSession({ ...session, stage: 'board', activeTileId: null, completed: false }); }}>
                {tr('ارجع للّوحة')}
              </button>
            ) : session.undo ? (
              <button type="button" className={LINK} onClick={undoLast}>
                {tr('تراجع عن آخر جواب')}
              </button>
            ) : null}
            <button type="button" className={LINK} onClick={() => { soundEngine.playClick(); onExit(); }}>
              {tr('الصفحة الرئيسية')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==================== QUESTION AND ANSWER ==================== */
  if (tile && question && (stage === 'question' || showAnswer)) {
    const help = session.activeQuestionLifeline;
    const turn = session.currentTurn;
    const text = textOf(question);
    const dir = text.ltr ? 'ltr' : 'rtl';
    const pic = showAnswer ? answerPicture(question, category) : questionPicture(question, category);
    const calling = callState === 'ready' || callState === 'running';
    // On a TV the picture stands beside the words
    const sideBySide = Boolean(question.visualChallenge || question.visualGrid || (pic && !calling) || (question.soundKey && !showAnswer));
    const timeUp = left === 0;
    const answering: 0 | 1 = stealMode ? other(turn) : help?.lifeline === 'trap' ? other(help.teamIndex) : turn;
    const helpText = !help
      ? ''
      : help.lifeline === 'rest'
        ? tr('{name} يستريح بهالسؤال', { name: tr(help.benchedPlayer || '') })
        : help.lifeline === 'pit'
          ? tr('الحفرة: إذا {team} جاوب صح، بنخصم من الثاني', { team: nm(help.teamIndex) })
          : help.lifeline === 'trap'
            ? tr('الفخ: {team} لازم يجاوب، وإذا غلط بنخصم منه', { team: nm(other(help.teamIndex)) })
            : help.lifeline === 'two_answers'
              ? tr('{team} إله جوابين', { team: nm(help.teamIndex) })
              : tr('{team} استعان بصديق', { team: nm(help.teamIndex) });

    return (
      <div className="q-app app flex flex-col" data-theme={theme}>
        {/* points, category, clock */}
        <header className={`q-head ${decider ? 'bg-[var(--blue)]' : TEAM_BG[answering]} text-white safe-top`}>
          <div className="q-bar mx-auto flex max-w-3xl items-center gap-3 px-4 pb-3">
            <span className="q-points rounded-xl bg-white/20 px-3 py-1 text-2xl font-extrabold tabular-nums">{decider ? <Pic e="⚡" size={30} /> : points}</span>
            <span className="min-w-0 flex-1 leading-tight">
              <span dir="auto" className={`q-cat font-bold ${english ? 'line-clamp-2 text-left text-base leading-[1.15]' : 'block truncate text-right text-lg'}`}>{shortName(nameOf(category?.id || '', category?.name || ''))}</span>
              <span className="q-team block truncate text-base opacity-90">{decider ? tr('سؤال حاسم') : nm(answering)}</span>
            </span>
            {!showAnswer && (
              <button
                type="button"
                onClick={() => {
                  if (timeUp) return;
                  if (isGuest) {
                    if (allowGuestControl) onlineRoom.sendAction({ type: 'toggle_pause' });
                  } else {
                    setPaused((p) => !p);
                  }
                }}
                aria-label={paused ? tr('كمّل الوقت') : tr('وقّف الوقت')}
                className="q-clock flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/20 px-3 text-2xl font-extrabold tabular-nums"
              >
                {timeUp ? null : paused ? <Play className="h-5 w-5 fill-current" /> : <Pause className="h-5 w-5 fill-current" />}
                {left}
              </button>
            )}
            <button type="button" onClick={() => setSheet('more')} aria-label={tr('خيارات السؤال')} className="grid h-11 w-11 place-items-center rounded-xl bg-white/20">
              <MoreHorizontal className="h-6 w-6" />
            </button>
          </div>
          {!showAnswer && (
            <div className="q-time h-1.5 bg-black/20">
              <div
                className="h-full bg-[var(--lamp)] transition-[width] duration-1000 ease-linear"
                style={{ width: `${(left / (stealMode ? STEAL_SECONDS : seconds)) * 100}%` }}
              />
            </div>
          )}
        </header>

        <main className={`q-main ${sideBySide ? 'has-pic' : ''} mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-4 py-5 text-center`}>
          {buzzBanner && (
            <div
              role="alert"
              className={`pop w-full rounded-2xl px-4 py-3 text-center text-xl font-extrabold text-white shadow-lg ring-4 ring-[var(--lamp)] ${TEAM_BG[buzzBanner.team]}`}
            >
              <Pic e="🔔" size={28} className="inline-block align-middle" /> {buzzBanner.by} ({nm(buzzBanner.team)}) — {tr('ضغط الجرس!')}
            </div>
          )}
          {noticeBar && <div className="w-full">{noticeBar}</div>}
          {decider && !showAnswer && (
            <p className="rounded-2xl bg-[var(--card)] px-4 py-2 text-lg font-bold">{tr('أول فريق يجاوب صح بيفوز')}</p>
          )}
          {helpText && !showAnswer && (
            <p className="flex items-center gap-2 rounded-2xl bg-[var(--card)] px-4 py-2 text-lg font-bold">
              <Pic e={LIFELINE_PIC[help!.lifeline]} size={30} /> {helpText}
            </p>
          )}

          {callState === 'ready' || callState === 'running' ? (
            <div className="card flex w-full max-w-sm items-center gap-4 p-4">
              <Pic e="📞" size={56} />
              <span className="flex-1 text-start text-4xl font-extrabold tabular-nums">{callLeft}</span>
              {callState === 'ready' ? (
                <button type="button" className="key key-blue" onClick={() => setCallState('running')}>{tr('ابدأ المكالمة')}</button>
              ) : (
                <button type="button" className="key" onClick={() => setCallState('done')}>{tr('خلصت')}</button>
              )}
            </div>
          ) : null}

          {/* picture */}
          {question.visualChallenge && (
            <VisualChallengeCard
              spec={question.visualChallenge}
              revealed={showAnswer}
              blurStep={blurStep}
              onBlurStepChange={(next) => {
                if (isGuest) {
                  if (allowGuestControl) onlineRoom.sendAction({ type: 'blur_clear' });
                } else {
                  setBlurStep(next);
                }
              }}
            />
          )}
          {question.visualGrid && <VisualGridCard spec={question.visualGrid} revealed={showAnswer} />}
          {question.words && (
            <>
              <h1 dir={dir} className="text-3xl font-bold">{text.question}</h1>
              <WordBoxes words={question.words} revealed={showAnswer} english={text.words} />
              {!showAnswer && (
                <p dir={dir} className="text-lg text-[var(--soft)]">
                  {text.words ? 'Any word that fits the boxes counts' : tr('أي كلمة بتركب بالمربعات بتنحسب صح')}
                </p>
              )}
            </>
          )}
          {pic && !(callState === 'ready' || callState === 'running') && (
            <div key={showAnswer ? 'a' : 'q'} className="q-pic pop w-full">
              <PictureView picture={pic} big={showAnswer} />
            </div>
          )}

          {!showAnswer ? (
            <>
              {question.soundKey && (
                <button type="button" onClick={playSound} className="q-pic q-sound key key-blue key-big flex-col !gap-2 !px-10 !py-6 rounded-[32px]">
                  {soundPlaying ? (
                    <span className="flex h-16 items-center gap-1.5" aria-hidden>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span key={i} className="bar h-14 w-2.5 rounded-full bg-white" style={{ animationDelay: `${i * 110}ms` }} />
                      ))}
                    </span>
                  ) : (
                    <Pic e="🔊" size={72} />
                  )}
                  <span className="flex items-center gap-2">
                    {soundPlaying ? <Square className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
                    {soundPlaying ? tr('وقّف') : tr('اسمع الصوت')}
                  </span>
                </button>
              )}
              {!question.words && <h1
                dir={dir}
                className={`q-text ${sizeOf(text.question, 70, 130)} text-balance font-bold leading-snug ${text.question.length > 130 ? 'text-xl sm:text-2xl' : text.question.length > 70 ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}
              >
                {text.question}
              </h1>}
              {text.quoteText && (
                <blockquote dir={dir} className={`card ${sizeOf(text.quoteText, 26, 60)} w-full max-w-lg p-4 text-2xl font-bold leading-relaxed`}>
                  {text.quoteText}
                </blockquote>
              )}
              {question.clues && question.clues.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {question.clues.map((c, i) => (
                    <span key={i} className="rounded-xl bg-[var(--card)] px-3 py-1.5 text-lg font-semibold">{c}</span>
                  ))}
                </div>
              )}
              {text.yearTolerance && <p dir={dir} className="text-lg text-[var(--soft)]">{text.yearTolerance}</p>}
            </>
          ) : (
            <>
              {question.soundKey && (
                <button type="button" onClick={playSound} className="key">
                  {soundPlaying ? <Square className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
                  {soundPlaying ? tr('وقّف') : tr('اسمعه مرة ثانية')}
                </button>
              )}
              {!question.words && <p dir={dir} className="text-lg text-[var(--soft)]">{text.question}</p>}
              {!question.words && <p dir={dir} className={`q-text q-answer ${sizeOf(text.answer, 22, 50)} text-balance whitespace-pre-line font-extrabold leading-snug ${text.answer.length > 60 ? 'text-2xl sm:text-3xl' : text.answer.length > 28 ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'}`}>
                {text.answer}
              </p>}
              {text.explanation && <p dir={dir} className="max-w-lg text-lg text-[var(--soft)]">{text.explanation}</p>}
            </>
          )}

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <LanguageSwitch />
            {reportedId === question.id ? (
              <p role="status" className="text-lg font-bold text-[var(--t1-text)]">{tr('تمام، ما رح يطلع هالسؤال مرة ثانية')}</p>
            ) : (
              <button type="button" onClick={report} className="min-h-11 px-3 text-base text-[var(--soft)] underline underline-offset-4">
                {tr('السؤال فيه مشكلة؟')}
              </button>
            )}
          </div>
        </main>

        {/* actions */}
        <footer className="q-foot sticky bottom-0 z-10 bg-[var(--bg)] px-4 pt-3 safe-bottom">
          <div className="mx-auto grid max-w-3xl gap-3">
            {isGuest ? (
              !showAnswer ? (
                onlineSnap?.guestTeam === 'spectator' ? (
                  <p className="rounded-2xl bg-[var(--card)] px-4 py-3 text-center text-lg font-bold text-[var(--soft)]">
                    👀 {tr('وضع المشاهدة المباشرة')}
                  </p>
                ) : (
                  <button
                    type="button"
                    className={`key key-lamp key-big w-full`}
                    onClick={() => {
                      soundEngine.playBuzz();
                      const team = onlineSnap?.guestTeam === 0 ? 0 : 1;
                      onlineRoom.sendAction({ type: 'buzz', team, by: guestName || nm(team) });
                    }}
                  >
                    <Pic e="🔔" size={32} /> {tr('جرس الإجابة!')}
                  </button>
                )
              ) : (
                <p className="rounded-2xl bg-[var(--card)] px-4 py-3 text-center text-lg font-bold text-[var(--soft)]">
                  ⏳ {tr('بانتظار المضيف لاحتساب النقاط...')}
                </p>
              )
            ) : !showAnswer ? (
              <>
                {timeUp && !stealMode && <p className="text-center text-xl font-extrabold">{tr('خلص الوقت!')}</p>}
                {timeUp && stealMode && <p className="text-center text-xl font-extrabold">{tr('خلص وقت الفريق الثاني!')}</p>}
                {!decider && <div className="grid grid-cols-2 gap-3">
                  <button type="button" className="key" onClick={() => setSheet('help')} disabled={Boolean(help)}>
                    <Pic e="🛟" size={30} /> {tr('مساعدة')}
                  </button>
                  <button
                    type="button"
                    className={`key !px-2 ${timeUp && !stealMode ? TEAM_KEY[other(turn)] : ''}`}
                    disabled={stealMode}
                    onClick={() => {
                      soundEngine.playClick();
                      setStealMode(true);
                      setStealLeft(STEAL_SECONDS);
                      setPaused(false);
                      setCallState((s) => (s === 'idle' ? s : 'done'));
                    }}
                  >
                    {tr('غلط؟ دور الثاني')}
                  </button>
                </div>}
                <button
                  type="button"
                  className="key key-lamp key-big"
                  onClick={() => {
                    soundEngine.playRevealAnswer();
                    onUpdateSession({ ...session, stage: 'answer' });
                  }}
                >
                  {tr('شوف الجواب')}
                </button>
              </>
            ) : (
              <>
                <p className="text-center text-xl font-extrabold">{tr('مين جاوب صح؟')}</p>
                <div className="grid grid-cols-2 gap-3">
                  {([0, 1] as const).map((t) => (
                    <button key={t} type="button" className={`key key-big !px-3 ${TEAM_KEY[t]}`} onClick={() => resolve(t)}>
                      <span className="line-clamp-2">{nm(t)}</span>
                    </button>
                  ))}
                </div>
                <button type="button" className="key" onClick={() => resolve('none')}>{tr('ولا حدا')}</button>
              </>
            )}
          </div>
        </footer>

        {sheet === 'help' && (
          <Sheet title={tr('مين بدّه مساعدة؟')} onClose={() => setSheet(null)}>
            <div className="grid gap-5">
              {[turn, other(turn)].map((t) => (
                <section key={t}>
                  <h3 className={`mb-2 inline-block rounded-xl px-3 py-1 text-lg font-bold text-white ${TEAM_BG[t]}`}>{nm(t)}</h3>
                  <div className="grid gap-3">
                    {teams[t].lifelines.filter((id) => id !== 'pit').map((id) => {
                      const used = teams[t].usedLifelines.includes(id);
                      return (
                        <button key={id} type="button" disabled={used} className="key !justify-start !px-4 text-start" onClick={() => applyLifeline(t, id)}>
                          <Pic e={LIFELINE_PIC[id]} size={42} />
                          <span>
                            <span className="block">{tr(getLifelineDef(id).name)}{used ? tr(' (انتهت)') : ''}</span>
                            <span className="block text-base font-medium text-[var(--soft)]">{tr(SHORT_HELP[id])}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </Sheet>
        )}

        {sheet === 'rest' && (
          <Sheet title={tr('مين يستريح؟')} onClose={() => setSheet(null)}>
            <p className="mb-4 text-lg">{tr('اختاروا لاعب من {team} ما يجاوب هالسؤال.', { team: nm(other(restTeam)) })}</p>
            {teams[other(restTeam)].players.length > 0 && (
              <div className="mb-4 grid grid-cols-2 gap-3">
                {teams[other(restTeam)].players.map((p, i) => (
                  <button key={i} type="button" className="key" onClick={() => applyLifeline(restTeam, 'rest', p)}>{p}</button>
                ))}
              </div>
            )}
            <input className="field mb-4" value={restName} onChange={(e) => setRestName(e.target.value)} placeholder={tr('اسم اللاعب')} aria-label={tr('اسم اللاعب')} />
            <button type="button" className="key key-blue w-full" onClick={() => applyLifeline(restTeam, 'rest', restName)}>{tr('تمام')}</button>
          </Sheet>
        )}

        {sheet === 'more' && (
          <Sheet title={tr('خيارات السؤال')} onClose={() => setSheet(null)}>
            <div className="grid gap-3">
              {!isGuest && showAnswer && (
                <button type="button" className="key !justify-start" onClick={() => onUpdateSession({ ...session, stage: 'question' })}>
                  <Pic e="❓" size={30} /> {tr('ارجع للسؤال')}
                </button>
              )}
              {!isGuest && !decider && (
                <button type="button" className="key !justify-start" onClick={() => { soundEngine.playClick(); onUpdateSession({ ...session, stage: 'board', activeTileId: null, activeQuestionLifeline: null }); }}>
                  <Pic e="↩️" size={30} /> {tr('اتركوه وارجعوا للّوحة')}
                </button>
              )}
              {!isGuest && (
                <button type="button" className="key !justify-start" onClick={cancelQuestion}>
                  <Pic e="🚫" size={30} /> {tr('ألغِ السؤال بدون نقاط')}
                </button>
              )}
              <button type="button" className="key !justify-start" onClick={() => setSheet('online')}>
                <Pic e="🌍" size={30} /> {tr('غرفة اللعب أونلاين')}
              </button>
              <button type="button" className="key !justify-start" onClick={() => setSheet('menu')}>
                <Pic e="⚙️" size={30} /> {tr('خيارات اللعبة')}
              </button>
            </div>
          </Sheet>
        )}
        {menuSheets}
      </div>
    );
  }

  /* ==================== BOARD ==================== */
  const turn = session.currentTurn;
  const hasPit = teams[turn].lifelines.includes('pit') && !teams[turn].usedLifelines.includes('pit');
  const pitOn = session.armedPitTeam === turn;
  const special = session.boardType === 'special';

  const tileKey = (t: BoardTile, tall?: boolean) =>
    t.played ? (
      <span
        key={t.tileId}
        aria-label={tr('{n} انلعب', { n: t.points })}
        className={`grid board-tile place-items-center rounded-xl ${
          t.awardedTo === 0
            ? 'bg-[var(--t1-soft)] text-[var(--t1-text)]'
            : t.awardedTo === 1
              ? 'bg-[var(--t2-soft)] text-[var(--t2-text)]'
              : 'bg-[var(--bg)] text-[var(--soft)]'
        }`}
      >
        {t.awardedTo === 'none' || t.awardedTo === null ? '–' : <Check className="h-5 w-5" strokeWidth={4} />}
      </span>
    ) : (
      <button
        key={t.tileId}
        type="button"
        data-tile={t.tileId}
        disabled={isGuest && !allowGuestControl}
        onClick={() => {
          if (isGuest) {
            if (allowGuestControl) {
              soundEngine.playSelectTile();
              onlineRoom.sendAction({ type: 'pick_tile', tileId: t.tileId });
            }
          } else {
            openTile(t);
          }
        }}
        className={`key key-blue !rounded-xl !px-0 !py-1 text-lg tabular-nums board-tile ${tall && !tv ? '!text-xl' : ''}`}
      >
        {t.points}
      </button>
    );

  return (
    <div className="board-app app flex flex-col" data-theme={theme}>
      <header className="board-head mx-auto w-full max-w-5xl px-3 safe-top">
        <div className="flex items-stretch gap-2.5">
          {([0, 1] as const).map((t) => (
            <div
              key={t}
              className={`min-w-0 flex-1 rounded-2xl px-3 py-1.5 text-center text-white ${TEAM_BG[t]} ${turn === t ? 'ring-4 ring-[var(--lamp)]' : 'opacity-80'}`}
            >
              <p className="truncate text-base font-bold">{nm(t)}</p>
              <p key={teams[t].score} className="pop text-3xl font-extrabold leading-none tabular-nums" data-score={t}>{teams[t].score}</p>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setSheet('online')}
            aria-label={tr('غرفة اللعب أونلاين')}
            className={`key !min-h-0 !rounded-2xl !px-3 ${isHost || isGuest ? 'key-t1' : ''}`}
          >
            <Pic e="🌍" size={24} />
            {(isHost || isGuest) && (
              <span className="text-sm font-extrabold tabular-nums">
                {isHost ? onlineSnap?.peers.length ?? 0 : '●'}
              </span>
            )}
          </button>
          <button type="button" onClick={() => setSheet('menu')} aria-label={tr('الخيارات')} className="key !min-h-0 w-13 !rounded-2xl !px-3">
            <Menu className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-3 flex min-h-12 items-center justify-between gap-3">
          {noticeBar ? (
            <div className="flex-1">{noticeBar}</div>
          ) : (
            <p className="line-clamp-2 min-w-0 flex-1 text-xl font-bold leading-tight">
              {tr('دور')} <span className={turn === 0 ? 'text-[var(--t1-text)]' : 'text-[var(--t2-text)]'}>{nm(turn)}</span>
            </p>
          )}
          {!isGuest && hasPit && !noticeBar && (
            <button type="button" onClick={togglePit} aria-pressed={pitOn} className={`key !min-h-11 !py-1 !px-3 text-base ${pitOn ? 'key-lamp' : ''}`}>
              <Pic e="🕳️" size={26} /> {pitOn ? tr('الحفرة شغّالة') : tr('الحفرة')}
            </button>
          )}
          {!isGuest && session.undo && (
            <button type="button" onClick={undoLast} className="key !min-h-11 !py-1 !px-3 text-base">
              <Undo2 className="h-5 w-5" /> {tr('تراجع')}
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 p-3 safe-bottom">
        {special ? (
          <div className="special-board card p-4">
            <h2 className="mb-4 flex items-center justify-center gap-3 text-2xl font-extrabold">
              <CategoryPic category={session.categories[0]} size={48} /> {shortName(nameOf(session.categories[0]?.id || '', session.name))}
            </h2>
            <div className="grid gap-5">
              {[200, 400, 600].map((p) => (
                <div key={p} className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                  {session.tiles.filter((t) => t.points === p && !t.decider).map((t) => tileKey(t, true))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={`grid gap-3 ${session.categories.length === 3 ? 'short-board sm:grid-cols-3' : 'full-board grid-cols-2 lg:grid-cols-3'}`}>
            {session.categories.map((c) => {
              const tiles = session.tiles.filter((t) => t.categoryId === c.id && !t.decider);
              const right = tiles.filter((t) => t.side === 'right');
              const left2 = tiles.filter((t) => t.side === 'left');
              return (
                <section key={c.id} className="card p-2.5 pb-3.5" aria-label={nameOf(c.id, c.name)}>
                  <h2 className="cat-head flex items-center gap-2 lg:justify-center">
                    <CategoryPic category={c} size={42} className="shrink-0" />
                    <span dir="auto" className={`line-clamp-2 text-lg font-bold leading-tight ${english ? 'text-left' : 'text-right'}`}>{shortName(nameOf(c.id, c.name))}</span>
                  </h2>
                  <div className="grid grid-cols-3 gap-x-2 gap-y-2.5">
                    {right.map((t) => tileKey(t))}
                    {left2.map((t) => tileKey(t))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
      {menuSheets}
    </div>
  );
};

/** Category names carry a note in brackets that only clutters a small card. */
export const shortName = (name: string) =>
  name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s*\|\s*(١٨ سؤالاً|٢٠٢٦)\s*$/, '').trim() || name;

const SHORT_HELP: Record<LifelineId, string> = {
  two_answers: 'جاوبوا مرتين بدل مرة',
  call_friend: 'دقيقة مع صديق',
  pit: 'إذا جاوبتوا صح، بنخصم من الفريق الثاني',
  rest: 'لاعب من الفريق الثاني ما يجاوب',
  trap: 'السؤال للفريق الثاني، وإذا غلط بنخصم منه',
};
export { SHORT_HELP };
