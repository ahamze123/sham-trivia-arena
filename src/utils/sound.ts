/**
 * Game effects (Web Audio) and the real recordings of "خمّن الصوت" (public/sounds).
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private activeNodes: AudioNode[] = [];
  private guessAudio: HTMLAudioElement | null = null;
  private morseTimer = 0;
  public muted = false;

  private getCtx(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public stopGuessSound() {
    window.clearTimeout(this.morseTimer);
    if (this.guessAudio) {
      this.guessAudio.pause();
      this.guessAudio = null;
    }
    this.activeNodes.forEach((n) => {
      try {
        if ('stop' in n && typeof (n as OscillatorNode).stop === 'function') {
          (n as OscillatorNode).stop();
        }
        n.disconnect();
      } catch {
        // already stopped
      }
    });
    this.activeNodes = [];
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0,
    track = false
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.03, duration));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
    if (track) this.activeNodes.push(osc, gain);
  }

  /* ==================== GAME UI SOUND EFFECTS ==================== */
  playClick() {
    this.playTone(540, 0.07, 'triangle', 0.1);
  }

  playSelectTile() {
    this.playTone(440, 0.09, 'sine', 0.12, 0);
    this.playTone(660, 0.13, 'sine', 0.12, 0.07);
  }

  playRevealAnswer() {
    this.playTone(523.25, 0.12, 'triangle', 0.13, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.13, 0.08);
    this.playTone(783.99, 0.2, 'triangle', 0.15, 0.16);
  }

  playAwardPoints() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playTone(n, 0.18, 'triangle', 0.15, idx * 0.07));
  }

  playNoPoints() {
    this.playTone(260, 0.18, 'sawtooth', 0.08, 0);
    this.playTone(190, 0.28, 'sawtooth', 0.08, 0.14);
  }

  playLifeline(type: 'pit' | 'trap' | 'call_friend' | 'two_answers' | 'rest') {
    if (type === 'pit' || type === 'trap') {
      this.playTone(320, 0.14, 'sawtooth', 0.1, 0);
      this.playTone(220, 0.18, 'sawtooth', 0.1, 0.12);
      this.playTone(150, 0.28, 'sawtooth', 0.12, 0.25);
    } else if (type === 'call_friend') {
      this.playTone(480, 0.22, 'sine', 0.1, 0);
      this.playTone(440, 0.22, 'sine', 0.1, 0);
      this.playTone(480, 0.22, 'sine', 0.1, 0.35);
      this.playTone(440, 0.22, 'sine', 0.1, 0.35);
    } else {
      this.playTone(587.33, 0.1, 'sine', 0.13, 0);
      this.playTone(880, 0.18, 'sine', 0.13, 0.09);
    }
  }

  playTick(urgent = false) {
    this.playTone(urgent ? 920 : 640, 0.05, 'square', urgent ? 0.08 : 0.04);
  }

  playBuzz() {
    this.playTone(784, 0.14, 'triangle', 0.18, 0);
    this.playTone(1046.5, 0.18, 'triangle', 0.18, 0.07);
    this.playTone(1318.5, 0.24, 'sine', 0.16, 0.14);
  }

  playTimeUp() {
    this.playTone(330, 0.2, 'sawtooth', 0.13, 0);
    this.playTone(277, 0.2, 'sawtooth', 0.13, 0.2);
    this.playTone(220, 0.45, 'sawtooth', 0.15, 0.4);
  }

  playVictory() {
    const fanfare = [
      { f: 523.25, t: 0, d: 0.15 },
      { f: 659.25, t: 0.14, d: 0.15 },
      { f: 783.99, t: 0.28, d: 0.15 },
      { f: 1046.5, t: 0.42, d: 0.35 },
      { f: 783.99, t: 0.78, d: 0.14 },
      { f: 1046.5, t: 0.94, d: 0.5 },
    ];
    fanfare.forEach((n) => this.playTone(n.f, n.d, 'triangle', 0.16, n.t));
  }

  /* ==================== "خمّن الصوت": REAL RECORDINGS ==================== */
  /**
   * Plays a recording from public/sounds. It plays even when game effects are muted,
   * because the player pressed the button and the sound IS the question.
   */
  playGuessSound(soundKey: string, onEnd?: () => void) {
    this.stopGuessSound();
    if (soundKey === 'morse_sos') {
      this.playMorse('...---...', onEnd);
      return;
    }
    const audio = new Audio(`${import.meta.env.BASE_URL}sounds/${soundKey}.mp3`);
    this.guessAudio = audio;
    const done = () => {
      if (this.guessAudio === audio) onEnd?.();
    };
    audio.onended = done;
    audio.onerror = done;
    audio.play().catch(done);
  }

  /** Morse code really is a plain beep, so this one is generated. */
  private playMorse(code: string, onEnd?: () => void) {
    const wasMuted = this.muted;
    this.muted = false;
    let t = 0.05;
    [...code].forEach((c, i) => {
      if (i > 0 && i % 3 === 0) t += 0.2;
      const d = c === '-' ? 0.33 : 0.11;
      this.playTone(700, d, 'sine', 0.2, t, true);
      t += d + 0.11;
    });
    this.muted = wasMuted;
    this.morseTimer = window.setTimeout(() => onEnd?.(), t * 1000 + 150);
  }
}

export const soundEngine = new SoundEngine();
