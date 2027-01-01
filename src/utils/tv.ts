import { useEffect, useRef, useSyncExternalStore } from 'react';

/* TV mode: big text for the living room screen (the sizes are in index.css under [data-tv]),
   and moving around with the arrows of a TV remote or a keyboard. */

const KEY = 'sham_tv_v1';
/** Browsers inside TVs and TV boxes start in TV mode by themselves */
const TV_BROWSER = /smart-?tv|smarttv|web0s|webos.*tv|tizen.*tv|google ?tv|android ?tv|bravia|hbbtv|netcast|vidaa|crkey|\baft[a-z]{1,3}\b|roku/i;
const wide = window.matchMedia('(orientation: landscape) and (min-width: 900px) and (min-height: 480px)');

const read = (): string | null => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
let choice = read();
const listeners = new Set<() => void>();

const isOn = () => wide.matches && (choice ? choice === '1' : TV_BROWSER.test(navigator.userAgent));
const apply = () => {
  document.documentElement.toggleAttribute('data-tv', isOn());
  listeners.forEach((l) => l());
};
// Older TV browsers only know the first name of this
if (wide.addEventListener) wide.addEventListener('change', apply);
else wide.addListener(apply);
apply();

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export function setTv(on: boolean): void {
  choice = on ? '1' : '0';
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Works until the page is closed
  }
  apply();
  if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

/** `can`: this screen is big enough for TV mode. */
export const useTv = () => ({
  tv: useSyncExternalStore(subscribe, isOn),
  can: useSyncExternalStore(subscribe, () => wide.matches),
});

/* ---------- the remote ---------- */

type Dir = 'left' | 'right' | 'up' | 'down';
const ARROWS: Record<string, Dir> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
/** The back key of LG and Samsung remotes, and of keyboards made for TVs */
const BACK_CODES = [461, 10009];
const BACK_KEYS = ['GoBack', 'BrowserBack', 'XF86Back'];

const dialog = () => {
  const all = document.querySelectorAll<HTMLElement>('[role="dialog"]');
  return all[all.length - 1] || null;
};
const reachable = () =>
  [...(dialog() || document).querySelectorAll<HTMLElement>('button:not([disabled]), input:not([type="file"]), textarea, a[href]')].filter(
    (e) => e.offsetWidth > 0 && e.offsetHeight > 0
  );

/** The question that was opened last, so the highlight comes back to the same part of the board */
let lastTile = { x: 0, y: 0, set: false };

/** What the OK button should do first on each screen. */
const FIRST = ['.q-main .key-blue', 'footer .key-lamp:not([disabled])', '.key-lamp:not([disabled])', 'footer .key-big:not([disabled])', '.key:not(.key-round):not([disabled])', 'button:not([disabled])'];
function focusFirst(): void {
  const box = dialog();
  const tiles = box ? [] : [...document.querySelectorAll<HTMLElement>('[data-tile]')];
  let to: HTMLElement | null = null;
  if (tiles.length) {
    to = tiles[0];
    if (lastTile.set) {
      let best = Infinity;
      for (const t of tiles) {
        const r = t.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - lastTile.x, r.top + r.height / 2 - lastTile.y);
        if (d < best) [best, to] = [d, t];
      }
    }
  } else {
    for (const s of FIRST) if ((to = (box || document).querySelector<HTMLElement>(s))) break;
  }
  if (to) show(to);
}

function show(e: HTMLElement): void {
  e.focus({ preventScroll: true });
  // scroll-padding in index.css keeps it away from the bars at the top and bottom
  if (!e.closest('footer')) e.scrollIntoView({ block: dialog() ? 'center' : 'nearest', inline: 'nearest' });
}

/** The closest button in that direction; one straight ahead wins over one to the side. */
function neighbour(from: HTMLElement, dir: Dir): HTMLElement | null {
  const a = from.getBoundingClientRect();
  const across = dir === 'left' || dir === 'right';
  const sign = dir === 'right' || dir === 'down' ? 1 : -1;
  let best: HTMLElement | null = null;
  let score = Infinity;
  for (const e of reachable()) {
    if (e === from) continue;
    const b = e.getBoundingClientRect();
    const [a1, a2, b1, b2] = across ? [a.left, a.right, b.left, b.right] : [a.top, a.bottom, b.top, b.bottom];
    const [c1, c2, d1, d2] = across ? [a.top, a.bottom, b.top, b.bottom] : [a.left, a.right, b.left, b.right];
    const ahead = sign > 0 ? b1 - a2 : a1 - b2;
    // Behind, or beside: not in this direction
    if (ahead < -Math.min(a2 - a1, b2 - b1) / 2) continue;
    const aside = Math.max(0, d1 - c2, c1 - d2);
    if (across && aside > 0) continue;
    const s = Math.max(0, ahead) + aside * 2 + Math.abs((c1 + c2) / 2 - (d1 + d2) / 2) * 0.2;
    if (s < score) [score, best] = [s, e];
  }
  return best;
}

/** Arrows move, OK presses, Back closes the open sheet or goes home. Only in TV mode. */
export function useRemote(onBack: () => void): void {
  const back = useRef(onBack);
  back.current = onBack;
  useEffect(() => {
    let byKey = false;

    const onKey = (e: KeyboardEvent) => {
      if (!isOn() || e.altKey || e.ctrlKey || e.metaKey) return;
      const at = document.activeElement as HTMLElement | null;
      const typing = at instanceof HTMLInputElement || at instanceof HTMLTextAreaElement;

      if (BACK_CODES.includes(e.keyCode) || BACK_KEYS.includes(e.key)) {
        e.preventDefault();
        if (dialog()) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        else back.current();
        byKey = true;
        settle();
        return;
      }
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        byKey = true;
        if (!typing || e.key === 'Escape') settle();
        return;
      }
      const dir = ARROWS[e.key];
      if (!dir || (typing && (dir === 'left' || dir === 'right'))) return;
      e.preventDefault();
      byKey = true;
      if (!at || !reachable().includes(at)) focusFirst();
      else {
        const to = neighbour(at, dir);
        if (to) show(to);
        else if (dir === 'up' || dir === 'down') window.scrollBy({ top: (dir === 'down' ? 0.5 : -0.5) * window.innerHeight, behavior: 'smooth' });
      }
    };

    // A new screen or sheet opened: the highlight moves to its main button
    let timer = 0;
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const at = document.activeElement as HTMLElement | null;
        if (isOn() && byKey && (!at || !reachable().includes(at))) focusFirst();
      }, 90);
    };
    const onClick = (e: MouseEvent) => {
      const tile = (e.target as HTMLElement).closest?.('[data-tile]');
      if (tile) {
        const r = tile.getBoundingClientRect();
        lastTile = { x: r.left + r.width / 2, y: r.top + r.height / 2, set: true };
      }
      if (byKey) settle();
    };
    const onPointer = () => {
      byKey = false;
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, []);
}
