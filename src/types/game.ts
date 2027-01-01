export type LifelineId = 'two_answers' | 'call_friend' | 'pit' | 'rest' | 'trap';

export type PointValue = 200 | 400 | 600;

export type CountryFilter =
  | 'ALL'
  | 'SHAM'
  | 'CHALLENGE'
  | 'ENTERTAINMENT'
  | 'BRAIN'
  | 'LANG'
  | 'SPORTS'
  | 'GAMING'
  | 'FUN'
  | 'WORLD'
  | 'ISLAMIC'
  | 'KIDS'
  | 'CUSTOM';

export type GameModeTab =
  | 'classic'
  | 'special'
  | 'ramadan'
  | 'tournament'
  | 'kids'
  | 'sham';

export type AppRoute =
  | 'home'
  | 'new'
  | 'kids'
  | 'sham'
  | 'ready'
  | 'tournament'
  | 'play'
  | 'my-games'
  | 'reports'
  | 'creator'
  | 'rules';

export interface VisualChallengeSpec {
  mode: 'zoom' | 'colorize' | 'blur' | 'find' | 'diff' | 'hide-logo';
  artId: string;
  /** Optional direct external image URL (for verified brand logos, products, cartoon characters) */
  imageUrl?: string;
  /** Zoom magnification factor (default 3.6) */
  zoomScale?: number;
  /** CSS transform-origin e.g. '65% 35%' */
  zoomOrigin?: string;
  /** Blur radius in px for 'blur' mode (default 28) */
  blurPx?: number;
  /** Hidden-object spotlight target coordinates (0..100%) for 'find' mode */
  targetX?: number;
  targetY?: number;
  /** Spotlight radius in % of image height (default 10) */
  targetRadius?: number;
  /** Multiple spotlight targets (0..100%) for 'diff' (Spot the Difference) mode */
  targets?: Array<{ x: number; y: number; r?: number }>;
  /** Opaque mask boxes (0..100% of natural image size) hiding the brand logo in 'hide-logo' mode */
  logoMasks?: Array<{ x: number; y: number; w: number; h: number }>;
}

export interface VisualGridSpec {
  cols: number;
  cells: string[];
  /** Indices highlighted on the Answer reveal screen */
  highlightIndices: number[];
}

export type WordKind = 'إنسان' | 'حيوان' | 'جماد' | 'نبات' | 'بلاد';

export interface WordPuzzleItem {
  kind: WordKind;
  word: string;
  /** Places of the letters that are visible before the answer */
  show: number[];
}

/** How hard the questions are: easy, medium or hard */
export type GameLevel = 'easy' | 'medium' | 'hard';

export interface QuestionItem {
  id: string;
  points: PointValue;
  question: string;
  answer: string;
  explanation?: string;
  /** Optional tolerance badge shown above question e.g. "سنة" or "3 سنوات" */
  yearTolerance?: string;
  /** Optional emoji/flag/visual clue rendered cleanly inside question card */
  visualBadge?: string;
  /** Optional image URL or base64 data URL (used in custom questions or media clues) */
  imageUrl?: string;
  /** Optional answer image URL */
  answerImageUrl?: string;
  /** Optional list of clue chips */
  clues?: string[];
  /** Optional verse / quote style display */
  quoteText?: string;
  /** Optional synthesized Web Audio sound cue for "خمّن الصوت" */
  soundKey?: string;
  /** Optional interactive visual challenge for "زوم" / "لوّن الصورة" / "وضّح شوي" */
  visualChallenge?: VisualChallengeSpec;
  /** Optional visual search grid for "ابحث شوي" */
  visualGrid?: VisualGridSpec;
  /** Words to complete in "إنسان حيوان جماد نبات" */
  words?: WordPuzzleItem[];
  /** Renders question/answer cleanly in LTR for English-only categories */
  isEnglish?: boolean;
  /** Very easy question, used only when the players choose the easy level */
  easyOnly?: boolean;
}

export interface CategoryDefinition {
  id: string;
  name: string;
  group: string;
  description: string;
  country?: Exclude<CountryFilter, 'ALL'>;
  flagEmoji?: string;
  artKey: string;
  accentColor?: 'orange' | 'gold' | 'teal' | 'emerald' | 'blue';
  badge?: string;
  isKids?: boolean;
  kidsAgeGroup?: '6 - 8 سنوات' | '9 - 10 سنوات' | '6 - 10 سنوات';
  isCustom?: boolean;
  questions: QuestionItem[];
}

export interface SpecialGameDefinition {
  id: string;
  title: string;
  subtitle: string;
  mode: 'special' | 'ramadan';
  tag: string;
  yearTag?: string;
  artKey: string;
  accentColor: string;
  questions: QuestionItem[]; // 18 questions: 6x200, 6x400, 6x600
}

export interface LifelineDefinition {
  id: LifelineId;
  name: string;
  timing: 'before' | 'after';
  timingLabel: string;
  description: string;
  color: string;
  ringColor: string;
  isNew?: boolean;
}

export interface TeamState {
  id: 0 | 1;
  name: string;
  score: number;
  players: string[];
  lifelines: LifelineId[]; // 3 selected lifelines
  usedLifelines: LifelineId[];
  correctCount: number;
}

export interface BoardTile {
  tileId: string;
  categoryId: string;
  side: 'right' | 'left';
  colIndex?: number; // used in 18-tile special board (0,1,2)
  points: PointValue;
  question: QuestionItem;
  played: boolean;
  awardedTo: 0 | 1 | 'none' | null;
  varFlagged?: boolean;
  /** The extra question after a tie; it is not on the board */
  decider?: boolean;
}

export type PlayStage = 'board' | 'question' | 'answer' | 'award' | 'results';

export interface ActiveLifelineState {
  teamIndex: 0 | 1;
  lifeline: LifelineId;
  benchedPlayer?: string;
}

export type QuestionSeconds = 30 | 60 | 90;

/** How things stood just before the last question was closed, so one tap can bring it back */
export interface UndoStep {
  tileId: string;
  teams: [TeamState, TeamState];
  turn: 0 | 1;
  help: ActiveLifelineState | null;
  /** The answer was already showing */
  shown: boolean;
  blurStep: number;
}

export interface ActiveGameSession {
  id: string;
  name: string;
  boardType: 'classic' | 'special';
  modeSource: GameModeTab;
  createdAt: number;
  updatedAt: number;
  categories: CategoryDefinition[]; // 6 for classic, 1 for special
  /** Maps categoryId -> 0 (Team 1) or 1 (Team 2) to show which team picked each of the 6 categories */
  categoryOwners?: Record<string, 0 | 1>;
  specialArtwork?: {
    title: string;
    artKey: string;
    accentColor: string;
  };
  tiles: BoardTile[];
  teams: [TeamState, TeamState];
  currentTurn: 0 | 1;
  stage: PlayStage;
  activeTileId: string | null;
  /** Pit (الحفرة) armed on the board before opening a question */
  armedPitTeam: 0 | 1 | null;
  /** Active lifeline currently in effect for the open question */
  activeQuestionLifeline: ActiveLifelineState | null;
  completed: boolean;
  tournamentMatchId?: string;
  tournamentId?: string;
  /** Time for each question; missing means 60 */
  seconds?: QuestionSeconds;
  undo?: UndoStep;
  /** Missing in games saved before levels existed; those count as hard */
  level?: GameLevel;
}

export interface TournamentMatch {
  id: string;
  round: number; // 0 = quarterfinal/semi, 1 = semi/final, etc.
  matchIndex: number;
  teamA: string | null;
  teamB: string | null;
  scoreA: number | null;
  scoreB: number | null;
  winner: string | null;
}

export interface TournamentState {
  id: string;
  name: string;
  size: 4 | 8;
  teams: string[];
  matches: TournamentMatch[];
  createdAt: number;
  /** Every match is the short game: 3 categories, 18 questions */
  short?: boolean;
}
