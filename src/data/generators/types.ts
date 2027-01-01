import type { PointValue, QuestionItem } from '../../types/game';

/**
 * Deterministic helper to create a verified QuestionItem with a stable unique ID
 * so localStorage played-question tracking works seamlessly across 50+ repeat games.
 */
export function makeQ(
  id: string,
  points: PointValue,
  question: string,
  answer: string,
  extra?: Partial<Omit<QuestionItem, 'id' | 'points' | 'question' | 'answer'>>
): QuestionItem {
  return {
    id,
    points,
    question,
    answer,
    ...extra,
  };
}

/**
 * Deterministic pseudo-random generator (Mulberry32) so procedurally generated
 * math/pattern banks always produce the exact same IDs across reloads.
 */
export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Ensures unique question text and IDs when combining static + generated pools.
 */
export function dedupeQuestions(items: QuestionItem[]): QuestionItem[] {
  const seenIds = new Set<string>();
  const seenQ = new Set<string>();
  const out: QuestionItem[] = [];
  for (const item of items) {
    const vcKey = item.visualChallenge
      ? `${item.visualChallenge.mode}:${item.visualChallenge.artId}:${item.visualChallenge.zoomOrigin || ''}:${item.visualChallenge.blurPx || ''}`
      : '';
    const vgKey = item.visualGrid
      ? `${item.visualGrid.cols}:${item.visualGrid.highlightIndices.join(',')}:${item.visualGrid.cells.slice(0, 6).join('')}`
      : '';
    const qKey = `${item.question.trim()}|${item.visualBadge || ''}|${item.quoteText || ''}|${item.soundKey || ''}|${item.imageUrl || ''}|${vcKey}|${vgKey}`;
    if (seenIds.has(item.id) || seenQ.has(qKey)) continue;
    seenIds.add(item.id);
    seenQ.add(qKey);
    out.push(item);
  }
  return out;
}
