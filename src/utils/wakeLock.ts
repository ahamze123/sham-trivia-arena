import { useEffect } from 'react';

const IDLE_MINUTES = 10;

/**
 * Keeps the screen from going dark while a game is open. After ten minutes without a touch the phone
 * may sleep again, so a game that was left open does not empty the battery.
 */
export function useScreenOn(): void {
  useEffect(() => {
    if (!('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let asking = false;
    let over = false;
    let idle = 0;

    const release = () => {
      lock?.release().catch(() => {});
      lock = null;
    };
    const keepOn = async () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(release, IDLE_MINUTES * 60_000);
      if (document.visibilityState !== 'visible' || asking || (lock && !lock.released)) return;
      asking = true;
      try {
        const got = await navigator.wakeLock.request('screen');
        if (over) got.release().catch(() => {});
        else lock = got;
      } catch {
        // Battery saver can refuse; the next touch asks again
      }
      asking = false;
    };

    keepOn();
    document.addEventListener('visibilitychange', keepOn);
    document.addEventListener('pointerdown', keepOn);
    return () => {
      over = true;
      window.clearTimeout(idle);
      document.removeEventListener('visibilitychange', keepOn);
      document.removeEventListener('pointerdown', keepOn);
      release();
    };
  }, []);
}
